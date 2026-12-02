import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
const cli=process.execPath;
function run(args,capture=false){const r=spawnSync(cli,['node_modules/wrangler/bin/wrangler.js',...args],{stdio:capture?'pipe':'inherit',encoding:'utf8'});if(r.status!==0){if(capture)console.error(r.stderr||r.stdout);throw new Error('部署步骤未完成，请查看上方提示。');}return r.stdout;}
run(['login']);
const config=JSON.parse(fs.readFileSync('wrangler.jsonc','utf8'));
if(config.d1_databases[0].database_id==='REPLACE_ON_DEPLOY'){
 let result=run(['d1','list','--json'],true);let list=JSON.parse(result.slice(result.indexOf('[')));let db=list.find(d=>d.name==='likesun-building-cms');
 if(!db){const output=run(['d1','create','likesun-building-cms'],true);const match=output.match(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/i);if(!match)throw new Error(output);db={uuid:match[0]};}
 config.d1_databases[0].database_id=db.uuid;fs.writeFileSync('wrangler.jsonc',JSON.stringify(config,null,2));
}
run(['d1','execute','likesun-building-cms','--remote','--file=schema.sql','--yes']);
run(['deploy']);
console.log('部署完成。请使用上方网址访问网站，后台路径为 /admin.html。');
