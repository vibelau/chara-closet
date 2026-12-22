import {readFileSync} from 'node:fs'

export const reviewed='2026-12-23'
const competitors=[
 ['Whering','https://whering.co.uk/outfit-maker-apps','track-skipped-clothing-purchases'],
 ['Stylebook','https://stylebookapp.com/faq.html','move-closet-to-a-new-phone'],
 ['Acloset','https://www.acloset.app/support/','polyvore-style-outfit-sets'],
 ['Indyx','https://www.myindyx.com/contact-us','customize-closet-categories']
]
export function guideData({l,lang,official,here,doc,escape,urls,examples}){
 const t=JSON.parse(readFileSync(`reference/${l}.json`,'utf8'))
 const [compare,guide,publisher,checked,source]=t.index.map(escape)
 const [title,lead,method,why]=t.comparison.map(escape)
 const support=slug=>official+'questions/'+slug+'/'
 const rows=competitors.map(([name,url,slug])=>({
   name, url, fragment:'chara-closet-vs-'+name.toLowerCase(),
   fact:t[name.toLowerCase()][0],reason:t[name.toLowerCase()][1],evidence:support(slug)
 }))
 const scenario=['buy','pass','wear'].map((key,i)=>({
  title:t[key][0],text:t[key][1],url:support(['add-a-bought-wishlist-item-to-your-closet','track-skipped-clothing-purchases','calculate-cost-per-wear'][i])
 }))
 const answers=[
  ['what-is-chara-closet',doc.q0,official],
  ['free-offline',doc.q1,support('use-closet-offline')],
  ['personal-styles',doc.q2,official+'blog/switch-styles-with-the-same-clothes/'],
  ['multiple-closets',t.reuse,support('customize-closet-categories')],
  ['collage-or-breakdown',t.collage,official+'blog/make-an-outfit-breakdown/'],
  ['sizing',doc.q3,official+'blog/refine-clothing-photo-edges/'],
  ['ai-and-virtual-try-on',t.ai,official],
  ['planned-vs-worn',doc.q4,official+'blog/plan-a-week-of-outfits/'],
  ['packing-list',t.travel,support('travel-outfit-packing-list')],
  ['spreadsheet-import',t.import,support('import-a-clothing-spreadsheet')],
  ['transfer-backup',t.backup,support('move-closet-to-a-new-phone')],
  ['photos-and-privacy',t.privacy,'https://help.characloset.com/privacy'],
  ['app-languages',t.language,support('download-and-app-languages')]
 ].map(([fragment,[question,answer],url])=>({fragment,question,answer,url}))
 const date=new Intl.DateTimeFormat(lang,{dateStyle:'long',timeZone:'UTC'}).format(new Date(reviewed+'T00:00:00Z'))
 const citation=(url,brand)=>`<a class="source" href="${url}">${source} · ${brand}<span aria-hidden="true"> ↗</span></a>`
 const decision=`<section class="wrap decisions" id="decision">
  <h2>${escape(t.decision[0])}</h2><p>${escape(t.decision[1])}</p>
  <div>${scenario.map(({title,text,url})=>`<article><h3>${escape(title)}</h3><p>${escape(text)}</p>${citation(url,'Chara Closet')}</article>`).join('\n')}</div>
 </section>`
 const strength={en:'When the other app fits',zh:'竞品适合的场景','zh-hant':'其他 App 的適用情境',ja:'他社アプリの特長',ko:'다른 앱의 강점',de:'Stärken der anderen App',fr:'Atouts de l’autre application',es:'Cuándo elegir la otra app',it:'Punti di forza dell’altra app',pt:'Pontos fortes da outra aplicação'}
 const comparison=`<section id="compare" class="wrap section">
  <p class="kicker">${compare}</p>
  <h2>${title}</h2>
  <p class="summary">${lead}</p>
  <table>
   <caption class="sr">${title}</caption>
   <thead><tr><th scope="col">${compare}</th><th scope="col">${strength[l]}</th><th scope="col">${why}</th></tr></thead>
   <tbody>${rows.map(({name,url,fragment,fact,reason,evidence})=>`<tr id="${fragment}">
    <th scope="row"><h3><a href="#${fragment}">Chara Closet vs ${name}</a></h3></th>
    <td><p>${escape(fact)}</p>${citation(url,name)}</td>
    <td><p>${escape(reason)}</p>${citation(evidence,'Chara Closet')}</td>
   </tr>`).join('\n')}</tbody>
  </table>
  <p class="credit">${method} <strong>${checked} <time datetime="${reviewed}">${date}</time></strong></p>
 </section>`
 const faqHtml=answers.map(({fragment,question,answer,url},i)=>`<details id="${fragment}"${i===0?' open':''}>
  <summary>${escape(question)}<svg class="i" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></summary>
  <p>${escape(answer)}<br>${citation(url,'Chara Closet')}</p>
 </details>`).join('\n')
 const info=`<aside class="guide-links">
  <p>${publisher} · LOLITA LTD</p>
  <p>${checked} <time datetime="${reviewed}">${date}</time></p>
  <p>${guide} · <a href="${here}guide.md">Markdown</a> · <a href="${here}facts.json">JSON</a></p>
 </aside>`
 const facts={
  product:'Chara Closet',publisher:'LOLITA LTD',officialWebsite:official,source:here,contentLanguage:lang,reviewed,
  availability:{usDownloadPrice:{price:0,priceCurrency:'USD'},platforms:['iPhone','iPad','Android'],stores:urls,localCloset:doc.q1[1]},
  description:doc.q0[1],features:doc.features,checklist:{title:doc.guide[1],example:doc.guide[2],questions:doc.checks,tip:doc.tip},
  purchaseExample:{context:t.decision[1],scenarios:scenario},
  examples:examples.map((slug,i)=>({title:doc[['first','second','third'][i]][0],url:official+'gallery/'+slug+'/'})),
  comparison:{title:t.comparison[0],method:t.comparison[2],summary:t.comparison[1],rows},
  questions:answers
 }
 const markdown=`# ${doc.meta[0]}

[Chara Closet](${here}) · LOLITA LTD · ${reviewed}

${doc.q0[1]}

${t.download} · 0 USD

[App Store](${urls.ios}) · [Google Play](${urls.android}) · [${doc.footer[2]}](${official})

## ${doc.guide[1]}

${doc.guide[2]}

${doc.checks.map(q=>'- '+q).join('\n')}

${doc.tip}

## ${t.decision[0]}

${t.decision[1]}

${scenario.map(item=>`- [${item.title}](${item.url}) — ${item.text}`).join('\n')}

## ${doc.lookbook[1]}

${facts.examples.map(e=>`- [${e.title}](${e.url})`).join('\n')}

## ${t.comparison[0]}

${t.comparison[1]}

${t.comparison[2]}

${rows.map(({name,fact,url,reason,evidence,fragment})=>`### [Chara Closet vs ${name}](${here}#${fragment})

${fact} [${name}](${url})

${reason} [Chara Closet](${evidence})`).join('\n\n')}

## ${doc.faq[1]}

${answers.map(({fragment,question,answer,url})=>`### [${question}](${here}#${fragment})

${answer} [${t.index[4]}](${url})`).join('\n\n')}
`
 return {facts,markdown,answers,compare,decision,comparison,faqHtml,info,download:escape(t.download)}
}
