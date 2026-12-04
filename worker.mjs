import initial from './initial-content.json' with {type:'json'};
import managed from './managed-articles.cjs';
import {injectIndex,safeJsonForHtml} from './render.mjs';
const json=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...headers}});
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
async function hash(password,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:100000},key,256));}
const get=async(db,key)=>{const row=await db.prepare('SELECT value FROM settings WHERE key=?').bind(key).first();return row?JSON.parse(row.value):null;};
const put=(db,key,value)=>db.prepare('INSERT INTO settings(key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(key,JSON.stringify(value)).run();
async function verify(db,password){if(typeof password!=='string')return false;const c=await get(db,'credential');if(!c)throw new Error('Initialize the database before use.');const actual=await hash(password,c.salt);let diff=actual.length^c.hash.length;for(let i=0;i<actual.length;i++)diff|=actual.charCodeAt(i)^c.hash.charCodeAt(i);return diff===0;}
async function body(req){const text=await req.text();if(new TextEncoder().encode(text).length>1024*1024)throw new Error('Content is too large');return JSON.parse(text);}
function cookie(token,max=86400){return `admin_session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${max}`;}
export default {async fetch(req,env){
 try {
 const url=new URL(req.url),path=url.pathname,db=env.DB;
 const token=(req.headers.get('cookie')||'').match(/(?:^|;\s*)admin_session=([a-f0-9]+)/)?.[1]||'';
 const auth=async()=>!!(token&&await db.prepare('SELECT token FROM sessions WHERE token=? AND expires>?').bind(token,Date.now()).first());
 const content=async()=>{const saved=await get(db,'content');return saved?{...saved,studio:saved.studio||initial.studio}:initial;};
 if(req.method==='POST'&&path.startsWith('/api/')){
  if(req.headers.get('origin')!==url.origin)return json({error:'Invalid request origin'},403);
 }
 if(path==='/api/session'&&req.method==='GET')return json({authenticated:await auth()});
 if(path==='/api/login'&&req.method==='POST'){
  const ip=req.headers.get('cf-connecting-ip')||'local';const now=Date.now();
  const attempt=await db.prepare('SELECT attempts,expires FROM login_attempts WHERE ip=?').bind(ip).first();
  if(attempt&&attempt.expires>now&&attempt.attempts>=10)return json({error:'Too many login attempts. Try again in 15 minutes.'},429);
  const b=await body(req);
  if(b.username!=='admin'||!await verify(db,b.password)){
   await db.prepare('INSERT INTO login_attempts(ip,attempts,expires) VALUES (?,?,?) ON CONFLICT(ip) DO UPDATE SET attempts=excluded.attempts,expires=excluded.expires').bind(ip,attempt&&attempt.expires>now?attempt.attempts+1:1,now+900000).run();return json({error:'Invalid username or password'},401);
  }
  const t=hex(crypto.getRandomValues(new Uint8Array(32)));await db.batch([db.prepare('DELETE FROM login_attempts WHERE ip=?').bind(ip),db.prepare('DELETE FROM sessions WHERE expires<?').bind(now),db.prepare('INSERT INTO sessions(token,expires) VALUES (?,?)').bind(t,now+86400000)]);return json({ok:true},200,{'set-cookie':cookie(t)});
 }
 if(path==='/api/content'&&req.method==='GET')return json(await content());
 if(path.startsWith('/api/')){
  if(!await auth())return json({error:'Unauthorized'},401);
  if(path==='/api/logout'&&req.method==='POST'){await db.prepare('DELETE FROM sessions WHERE token=?').bind(token).run();return new Response(null,{status:204,headers:{'set-cookie':cookie('',0)}});}
  if(path==='/api/password'&&req.method==='POST'){
   const b=await body(req);if(!await verify(db,b.currentPassword))return json({error:'Current password is incorrect.'},400);
   if(typeof b.newPassword!=='string'||b.newPassword.length<8)return json({error:'Use at least 8 characters for the new password.'},400);
   if(b.newPassword!==b.confirmPassword)return json({error:'New passwords do not match.'},400);
   const salt=hex(crypto.getRandomValues(new Uint8Array(16)));await put(db,'credential',{salt,hash:await hash(b.newPassword,salt)});await db.prepare('DELETE FROM sessions WHERE token<>?').bind(token).run();return json({ok:true});
  }
  if(path==='/api/content'&&req.method==='POST'){const b=await body(req);if(!b||typeof b!=='object'||Array.isArray(b))throw new Error('Content must be an object');managed.validate(b);await put(db,'content',b);return json({ok:true});}
  if(path==='/api/upload'&&req.method==='POST'){
   if(Number(req.headers.get('content-length'))>9*1024*1024)throw new Error('Maximum image size is 8 MB');
   const form=await req.formData(),file=form.get('image');if(!file||typeof file.arrayBuffer!=='function'||file.size>8*1024*1024)throw new Error('Choose an image up to 8 MB');
   const bytes=new Uint8Array(await file.arrayBuffer());let mime,ext;
   if(bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71){mime='image/png';ext='png';}
   else if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255){mime='image/jpeg';ext='jpg';}
   else if(new TextDecoder().decode(bytes.slice(0,6)).match(/^GIF8[79]a$/)){mime='image/gif';ext='gif';}
   else if(new TextDecoder().decode(bytes.slice(0,4))==='RIFF'&&new TextDecoder().decode(bytes.slice(8,12))==='WEBP'){mime='image/webp';ext='webp';}
   else throw new Error('Use a PNG, JPEG, GIF or WebP image');
   const id=crypto.randomUUID()+'.'+ext,parts=Math.ceil(bytes.length/262144),statements=[];
   for(let i=0;i<parts;i++)statements.push(db.prepare('INSERT INTO image_chunks(id,part,data) VALUES (?,?,?)').bind(id,i,bytes.slice(i*262144,(i+1)*262144).buffer));
   statements.push(db.prepare('INSERT INTO images(id,mime,parts) VALUES (?,?,?)').bind(id,mime,parts));await db.batch(statements);return json({url:'/uploads/'+id});
  }
  return json({error:'Not found'},404);
 }
 if(path.startsWith('/uploads/')){
  const id=path.slice(9);const image=await db.prepare('SELECT mime,parts FROM images WHERE id=?').bind(id).first();
  if(image){const chunks=await db.prepare('SELECT data FROM image_chunks WHERE id=? ORDER BY part').bind(id).all();if(chunks.results.length!==image.parts)throw new Error('Incomplete image');return new Response(new Blob(chunks.results.map(r=>new Uint8Array(r.data))),{headers:{'content-type':image.mime,'cache-control':'public,max-age=31536000,immutable','x-content-type-options':'nosniff'}});}
 }
 const target=new URL(req.url); // Let Cloudflare resolve extensionless HTML URLs without rewriting them back to .html.
 const res=await env.ASSETS.fetch(new Request(target,req));
 if(res.headers.get('content-type')?.includes('text/html')){
  let html=await res.text();if(path==='/'||path==='/index.html'||path==='/index')html=injectIndex(html,await content());
  if(path==='/article.html'||path==='/article'){const id=url.searchParams.get('id')||'';if(/^(project-|news-)/.test(id)){const c=await content();const a=[...(c.projectArticles||[]),...(c.newsArticles||[])].find(a=>a.id===id)||null;html=html.replace('</head>',`<script>window.__MANAGED_ARTICLE__=${safeJsonForHtml(a)};</script></head>`);}}
  return new Response(html,{status:res.status,headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
 }
 return res;
 }catch(error){console.error(error);return json({error:'Request failed. '+(error.message||'Please try again.')},400);}
}};
