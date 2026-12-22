import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'

const base='https://vibelau.github.io/chara-closet/'
const read=path=>readFileSync(path,'utf8')
const sitemap=read('docs/sitemap.xml')
const locales=readdirSync('locales').filter(f=>f.endsWith('.json')).map(f=>f.slice(0,-5))
const titles=new Set(), descriptions=new Set()
assert.equal(locales.length,10)
const expect=new Set(locales.map(k=>base+(k==='en'?'':k+'/')))
assert.deepEqual(new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])),expect)
for(const k of locales){
 const relative=k==='en'?'':k+'/'
 const dir='docs/'+relative, url=base+relative
 const m=JSON.parse(read('locales/'+k+'.json'))
 const page=read(dir+'index.html')
 assert.equal((page.match(/<h1>/g)||[]).length,1)
 assert.equal((page.match(/<link rel="alternate" hreflang="/g)||[]).length,11)
 assert(page.includes('<link rel="canonical" href="'+url+'">'))
 assert(!page.includes('noindex'))
 assert(!/wardrobe|undefined|localhost|127\.0\.0\.1|\/Users\//i.test(page))
 for(const u of expect) assert(page.includes('hreflang=') && page.includes('href="'+u+'"'))
 const graph=JSON.parse(page.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph']
 const entity=type=>graph.find(g=>[g['@type']].flat().includes(type))
 assert.equal(entity('WebPage').url,url)
 assert.equal(entity('WebPage').name,m.meta[0])
 titles.add(m.meta[0]);descriptions.add(m.meta[1])
 assert.equal(entity('ItemList').itemListElement.length,3)
 assert.equal(entity('FAQPage').mainEntity.length,13)
 const body=page.split('<body')[1]
 for(const q of entity('FAQPage').mainEntity) for(const text of [q.name,q.acceptedAnswer.text]){
  assert(body.includes(text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')),text)
 }
 for(const link of entity('SoftwareApplication').downloadUrl) assert(body.includes('href="'+link+'"'))
 for(const [,target] of page.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(target.startsWith('#'))assert(body.includes('id="'+target.slice(1)+'"'),target)
  else if(!target.startsWith('https://'))assert(existsSync(resolve(dir,target)),target)
 }
 assert(page.includes('content="'+base+'assets/share-'+k+'.jpg"'))
 assert(existsSync('docs/assets/share-'+k+'.jpg'))
 assert(read('docs/llms.txt').includes('('+url+')'))
}
assert.equal(titles.size,10)
assert.equal(descriptions.size,10)
console.log('Verified 10 distinct static pages, links, FAQ, app identity, sharing images, sitemap and translated metadata.')
for (const k of locales){
 const prefix=k==='en'?'':k+'/'
 const folder='docs/'+prefix
 const facts=JSON.parse(read(folder+'facts.json'))
 const guide=read(folder+'guide.md')
 const page=read(folder+'index.html').split('<body')[1]
 assert.equal(facts.source,base+prefix)
 assert.equal(facts.comparison.rows.length,4)
 assert.equal(facts.questions.length,13)
 for(const item of [...facts.questions,...facts.comparison.rows]){
  assert(page.includes('id="'+item.fragment+'"') && page.includes('href="'+item.url+'"'))
  assert(guide.includes(item.url))
  for(const str of [item.answer,item.fact,item.reason].filter(Boolean)){
   assert(guide.includes(str) && page.includes(str.replaceAll('&','&amp;')))
  }
 }
}
console.log('Verified 130 answers, 40 cited comparisons, HTML, Markdown and JSON parity.')
assert.deepEqual(new Set(read('docs/sitemap.txt').trim().split('\n')),expect)
