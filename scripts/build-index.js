// Junta content/blog/*.json en content/generated/posts.json (el sitio lee ese archivo).
const fs=require('fs'),path=require('path');
const dir='content/blog';let names=[];
try{names=fs.readdirSync(dir).filter(f=>f.endsWith('.json'))}catch(e){}
const posts=names.map(f=>{const o=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));o.slug=f.replace(/\.json$/,'');return o});
fs.mkdirSync('content/generated',{recursive:true});
fs.writeFileSync('content/generated/posts.json',JSON.stringify(posts));
console.log('posts:',posts.length);
