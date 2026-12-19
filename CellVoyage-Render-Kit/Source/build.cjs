const fs=require('fs'), esbuild=require('esbuild'),read=p=>fs.readFileSync(p,'utf8');
const src='main';
const js=esbuild.buildSync({entryPoints:['app/'+src+'.js'],bundle:true,minify:true,legalComments:'none',write:false,target:'es2020'}).outputFiles[0].text;
let html=read('app/'+src+'.html').replace('/*APP*/',()=>js.replace(/<\/script/gi,'<\\/script'));
if(src==="main"){
const lic=['Inter','Three'].map(n=>read('app/'+n+'-LICENSE.txt')).join('\n');
const base64=f=>fs.readFileSync(f).toString('base64');
html=html.replace('/*CSS*/',()=>read('app/style.css').replace('_INTER_',base64('app/inter.woff2'))).replace('/*LIC*/',()=>lic.replace(/-->/g,'-- >'));
html=html.replace(/_IMG([0-6])_/g,(_,i)=>base64('thumbs/'+i+'.jpg'));
html=html.replace(/_STILL([0-6])_/g,(_,i)=>base64('thumbs/full'+i+'.jpg'));
}
fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/CellVoyage-Explorer.html',html);
