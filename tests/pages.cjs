// Run from the repository root after node build.cjs.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const site = require('../site')
const read = file => fs.readFileSync(file,'utf8')
const urls = new Set(), titles = new Set()
for (const [l, name] of ['README.md','README.zh-CN.md','README.zh-TW.md'].entries()) {
  const doc = read(name)
  for (let i=-1; i<site.data.length; i++) {
    const url = site.url(l,i)
    const html = read(site.path(l,i)+'index.html')
    urls.add(url)
    titles.add(html.match(/<title>(.+?)<\/title>/)[1])
    assert.ok(html.includes('rel="canonical" href="'+url+'"'),url)
    assert.equal((html.match(/<h1\b/g)||[]).length,1,url)
    for (const [j,lang] of [...site.languages,'x-default'].entries())
      assert.ok(html.includes('hreflang="'+lang+'" href="'+site.url(j%3,i)+'"'),lang)
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    assert.ok(schemas.length)
    for (const [,json] of schemas) JSON.parse(json)
    for (const [,href] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      const target = new URL(href,url).href.split(/[?#]/)[0]
      const root = site.url(0,-1)
      if (target.startsWith(root))
        assert.ok(fs.existsSync(target.slice(root.length)+(target.endsWith('/')?'index.html':'')),target)
    }
    if (i>=0) assert.ok(doc.includes(url),name+' '+url)
  }
}
assert.equal(titles.size,51)
assert.equal(urls.size,51)
const inspector=site.url(0,-1)+'inspector/'
assert.ok(read('inspector/index.html').includes('rel="canonical" href="'+inspector+'"'))
urls.add(inspector)
assert.deepEqual([...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]).sort(),[...urls].sort())
assert.ok(fs.existsSync('share.png'))
console.log('51 pages, metadata, internal links, READMEs and sitemap OK')
