// Run with Node.js 18+ from the repository root. No network or dependencies.
const fs=require('node:fs')
const site=require('./site.js')
const urls=[]
for(let l=0;l<site.languages.length;l++){
  for(let i=-1;i<site.data.length;i++){
    const {head,body,lang,root}=site.page(l,i)
    const dir=site.path(l,i)
    if(dir)fs.mkdirSync(dir,{recursive:true})
    const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
${head}
<link rel="stylesheet" href="${root}style.css">
${i<0?'':'<link rel="preload" as="script" href="'+root+'core.js">'}
<script defer src="${root}vendor/qrcode.js"></script>
<script defer src="${root}core.js"></script>
<script defer src="${root}catalog.js"></script>
<script defer src="${root}planners.js"></script>
<script defer src="${root}site.js"></script>
<script defer src="${root}app.js"></script>
</head>
<body data-lang="${l}" data-tool="${i}">
${body}
</body></html>
`
    fs.writeFileSync(dir+'index.html',html)
    urls.push(site.url(l,i))
  }
}
urls.push(site.url(0,-1)+'inspector/')
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(x=>'  <url><loc>'+x+'</loc></url>').join('\n')+'\n</urlset>\n')
fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+site.url(0,-1)+'sitemap.xml\n')
console.log(urls.length,'pages built')
