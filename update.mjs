import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
function run(args,capture=false){const p=spawnSync(process.execPath,['node_modules/wrangler/bin/wrangler.js',...args],{stdio:capture?'pipe':'inherit',encoding:'utf8'});if(p.status!==0){if(capture)console.error(p.stderr||p.stdout);throw new Error('更新未完成，请查看上方提示。');}return p.stdout;}
const config=JSON.parse(fs.readFileSync('wrangler.jsonc','utf8'));
if(config.d1_databases[0].database_id==='REPLACE_ON_DEPLOY'){
 const output=run(['d1','list','--json'],true);const list=JSON.parse(output.slice(output.indexOf('[')));const db=list.find(d=>d.name==='likesun-building-cms');
 if(!db)throw new Error('未找到已部署网站的数据库，请确认登录的是原 Cloudflare 账号。本程序不会新建数据库。');
 config.d1_databases[0].database_id=db.uuid;fs.writeFileSync('wrangler.jsonc',JSON.stringify(config,null,2));
}
run(['deploy']);console.log('更新完成。线上数据库内容、图片和密码保留。');
