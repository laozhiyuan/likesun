import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import worker from './worker.mjs';
class D1 {
 constructor(){this.db=new DatabaseSync(':memory:');this.db.exec(fs.readFileSync('schema.sql','utf8'));}
 prepare(sql){const db=this.db;let params=[];return {bind(...p){params=p.map(x=>x instanceof ArrayBuffer?new Uint8Array(x):x);return this;},async first(){return db.prepare(sql).get(...params)||null;},async all(){return {results:db.prepare(sql).all(...params)};},async run(){db.prepare(sql).run(...params);return {success:true};}};}
 async batch(items){this.db.exec('BEGIN');try{const results=[];for(const s of items)results.push(await s.run());this.db.exec('COMMIT');return results;}catch(e){this.db.exec('ROLLBACK');throw e;}}
}
test('Cloudflare CMS login, persistence, uploads, password and origin protection',async()=>{
 const env={DB:new D1(),ASSETS:{fetch:async r=>{let p=new URL(r.url).pathname;if(p==='/')p='/index.html';try{return new Response(fs.readFileSync('public'+p),{headers:{'content-type':p.endsWith('.html')?'text/html':'application/octet-stream'}});}catch{return new Response('Not found',{status:404});}}}};
 let cookie='';async function request(path,method='GET',data,origin='https://example.test'){const headers={origin,cookie};if(data&&!(data instanceof FormData))headers['content-type']='application/json';return worker.fetch(new Request('https://example.test'+path,{method,headers,body:data instanceof FormData?data:data?JSON.stringify(data):undefined}),env);}
 assert.equal((await request('/api/content','POST',{})).status,401);
 assert.equal((await request('/api/login','POST',{username:'admin',password:'wrong'})).status,401);
 const login=await request('/api/login','POST',{username:'admin',password:'122333aa'});assert.equal(login.status,200);cookie=login.headers.get('set-cookie').split(';')[0];assert.match(login.headers.get('set-cookie'),/Secure/);
 assert.equal((await (await request('/api/session')).json()).authenticated,true);
 const content=await (await request('/api/content')).json();content.material.title='Persisted test';assert.equal((await request('/api/content','POST',content)).status,200);assert.equal((await (await request('/api/content')).json()).material.title,'Persisted test');
 assert.equal((await request('/api/content','POST',content,'https://attacker.test')).status,403);
 const bytes=new Uint8Array(600000);bytes.set([137,80,78,71]);const form=new FormData();form.set('image',new File([bytes],'test.png',{type:'image/png'}));const upload=await request('/api/upload','POST',form);assert.equal(upload.status,200);const imageUrl=(await upload.json()).url;const image=await request(imageUrl);assert.equal(image.status,200);assert.deepEqual(new Uint8Array(await image.arrayBuffer()),bytes);
 assert.equal((await request('/api/password','POST',{currentPassword:'122333aa',newPassword:'short',confirmPassword:'short'})).status,400);
 assert.equal((await request('/api/password','POST',{currentPassword:'122333aa',newPassword:'abcdefgh',confirmPassword:'abcdefgh'})).status,200);
 assert.equal((await request('/api/login','POST',{username:'admin',password:'122333aa'})).status,401);
 assert.equal((await request('/api/login','POST',{username:'admin',password:'abcdefgh'})).status,200);
 assert.equal((await request('/')).status,200);assert.equal((await request('/article.html?id=project-caofeidian-party-school')).status,200);
 await request('/api/logout','POST');assert.equal((await (await request('/api/session')).json()).authenticated,false);
});
