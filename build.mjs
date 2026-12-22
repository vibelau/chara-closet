import {guideData,reviewed} from './reference.mjs'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {icon} from './icons.mjs'
const base = 'https://vibelau.github.io/chara-closet/'
const origin = 'https://characloset.com/'
const github = 'https://github.com/vibelau/chara-closet'
const locales = {
  en:['English','en','en_US'], zh:['简体中文','zh-Hans','zh_CN'],
  'zh-hant':['繁體中文','zh-Hant','zh_TW'], ja:['日本語','ja','ja_JP'], ko:['한국어','ko','ko_KR'],
  fr:['Français','fr','fr_FR'], de:['Deutsch','de','de_DE'], es:['Español','es','es_ES'],
  it:['Italiano','it','it_IT'], pt:['Português','pt','pt_PT']
}
const urls = {
  ios:'https://apps.apple.com/app/chara-closet/id6833483091',
  android:'https://play.google.com/store/apps/details?id=com.lolitafetch.app'
}
const examples = ['silk-skirt-outfit-ideas-red-or-black-jacket','black-velvet-evening-dress-details','green-christmas-day-dress-burgundy-bag']
const features = [
  ['hanger','switch-styles-with-the-same-clothes'],['layers','how-to-make-an-outfit-collage'],
  ['edit','refine-clothing-photo-edges'],['calendar','plan-a-week-of-outfits']
]
const dir = l=>l==='en'?'':l+'/'
const languages = Object.keys(locales)
const alternates = [...languages.map(l=>[locales[l][1],base+dir(l)]),['x-default',base]]
const escape = s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const menus = {en:'Language',zh:'语言','zh-hant':'語言',ja:'言語',ko:'언어',de:'Sprache',es:'Idioma',it:'Lingua',pt:'Idioma',fr:'Langue'}
const sections = {en:'Menu',zh:'导航','zh-hant':'導覽',ja:'メニュー',ko:'메뉴',de:'Menü',es:'Menú',it:'Menu',pt:'Menu',fr:'Menu'}
const id = value=>({'@id':value})
const brand = id(origin+'#organization')
const app = id(origin+'#app')
const web = id(base+'#website')
const pageStyle = l=>['zh','zh-hant','ja','ko'].includes(l)?'east':'west'
const write=(path,txt)=>writeFileSync('docs/'+path,txt.trim()+'\n')
for (const l of languages){
 const [language,lang,og]=locales[l]
 const doc=JSON.parse(readFileSync(`locales/${l}.json`,'utf8'))
 const {meta,nav,hero,labels,guide,checks,lookbook,faq,footer}=JSON.parse(JSON.stringify(doc,(k,v)=>typeof v==='string'?escape(v):v))
 const root=dir(l)?'../':'./', here=base+dir(l), official=origin+l+'/', assets=root+'assets/'
 const capture=({'zh-hant':'zh',pt:'en',it:'en'})[l]||l
 const screenshot=`wishlist-${capture}.webp`
 const share=`${base}assets/share-${l}.jpg`
 const data=guideData({l,lang,doc,official,here,escape,urls,examples})
 const {answers,facts}=data
 const looks=[doc.first,doc.second,doc.third]
 const schema={'@context':'https://schema.org','@graph':[
  {'@type':'Organization', ...brand,name:'LOLITA LTD',url:origin,logo:origin+'brand-icon.webp'},
  {'@type':'WebSite',...web,url:base,name:'Chara Closet',publisher:brand,inLanguage:languages.map(k=>locales[k][1])},
  {'@type':['SoftwareApplication','MobileApplication'],...app,name:'Chara Closet',url:official,publisher:brand,
   applicationCategory:'LifestyleApplication',operatingSystem:'iOS, iPadOS, Android',downloadUrl:Object.values(urls),
   description:doc.q0[1],isAccessibleForFree:true,sameAs:Object.values(urls),
   offers:Object.values(urls).map(url=>({'@type':'Offer',price:0,priceCurrency:'USD',eligibleRegion:'US',url})),
   screenshot:base+'assets/'+screenshot,featureList:doc.features},
  {'@type':'WebPage',...id(here+'#page'),url:here,name:doc.meta[0],description:doc.meta[1],inLanguage:lang,
   isPartOf:web,about:app,publisher:brand,author:brand,lastReviewed:reviewed,
   citation:facts.comparison.rows.flatMap(row=>[row.url,row.evidence]),primaryImageOfPage:id(here+'#share'),mainEntity:app,
   hasPart:['guide','decision','compare','faq'].map(fragment=>id(here+'#'+fragment)),mentions:id(here+'#lookbook')},
  {'@type':'ItemList',...id(here+'#lookbook'),name:doc.lookbook[1],itemListElement:looks.map(([name,description],i)=>({
   '@type':'ListItem',position:i+1,item:{'@type':'CreativeWork',name,description,url:official+'gallery/'+examples[i]+'/',image:base+'assets/'+examples[i]+'.webp'}
  }))},
  {'@type':'ImageObject',...id(here+'#share'),url:share,width:1200,height:630,caption:doc.labels[2]},
  {'@type':'WebPageElement',...id(here+'#guide'),name:doc.guide[1],description:doc.guide[2],inLanguage:lang,
   text:doc.checks.join(' ')},
  {'@type':'WebPageElement',...id(here+'#decision'),name:facts.purchaseExample.context,inLanguage:lang,
   text:facts.purchaseExample.scenarios.map(s=>s.text).join(' ')},
  {'@type':'WebPageElement',...id(here+'#compare'),name:facts.comparison.title,inLanguage:lang,
   description:facts.comparison.summary,author:brand,citation:facts.comparison.rows.map(row=>row.url)},
  {'@type':'FAQPage',...id(here+'#faq'),name:doc.faq[1],inLanguage:lang,about:app,
   mainEntity:answers.map(({fragment,question,answer,url})=>({'@type':'Question',...id(here+'#'+fragment),name:question,acceptedAnswer:{'@type':'Answer',text:answer,citation:url}}))}
 ]}
 const stores=`<div class="stores">
  <a href="${urls.ios}">${icon('apple')}<span><small>iPhone &amp; iPad</small>App Store</span></a>
  <a href="${urls.android}">${icon('play')}<span><small>Android</small>Google Play</span></a>
 </div>`
 const nameplate=`<a class="nameplate" href="#top"><img width="38" height="38" src="${assets}brand-icon.webp" alt="">Chara Closet</a>`
 const footerLink=`<a href="${official}">${footer[2]} ${icon('out')}</a>`
 mkdirSync('docs/'+dir(l),{recursive:true})
 write(dir(l)+'facts.json',JSON.stringify(facts,null,2))
 write(dir(l)+'guide.md',data.markdown)
 write(dir(l)+'index.html',`<!doctype html>
<html lang="${lang}" class="${pageStyle(l)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${meta[0]}</title>
<meta name="description" content="${meta[1]}">
<meta name="author" content="LOLITA LTD">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#fffaf6">
<link rel="canonical" href="${here}">
${alternates.map(([k,href])=>`<link rel="alternate" hreflang="${k}" href="${href}">`).join('\n')}
<link rel="sitemap" type="application/xml" href="${base}sitemap.xml">
<link rel="alternate" type="text/markdown" title="Chara Closet · Markdown" href="${here}guide.md">
<link rel="alternate" type="application/json" title="Chara Closet · JSON" href="${here}facts.json">
<link rel="icon" href="${assets}favicon.png">
<link rel="apple-touch-icon" href="${assets}apple-touch-icon.png">
<link rel="preload" href="${assets}dm.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${assets}fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets}style.css">
<meta property="og:site_name" content="Chara Closet">
<meta property="og:type" content="website">
<meta property="og:locale" content="${og}">
${languages.filter(k=>k!==l).map(k=>`<meta property="og:locale:alternate" content="${locales[k][2]}">`).join('\n')}
<meta property="og:url" content="${here}">
<meta property="og:title" content="${meta[0]}">
<meta property="og:description" content="${meta[1]}">
<meta property="og:image" content="${share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Chara Closet · ${labels[2]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${meta[0]}">
<meta name="twitter:description" content="${meta[1]}">
<meta name="twitter:image" content="${share}">
<meta name="twitter:image:alt" content="Chara Closet · ${labels[2]}">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
<script src="${assets}menu.js" defer></script>
</head>
<body id="top">
<a class="skip" href="#main">${footer[5]}</a>
<header class="wrap">
 ${nameplate}
 <nav><a href="#guide">${nav[0]}</a><a href="#lookbook">${nav[1]}</a><a href="#compare">${data.compare}</a><a href="#faq">${nav[2]}</a></nav>
 <div class="tools">
  <details class="language">
   <summary aria-label="${menus[l]} · ${language}">${icon('world')}<span>${language}</span>${icon('down')}</summary>
   <div>${languages.map(k=>`<a lang="${locales[k][1]}" hreflang="${locales[k][1]}" href="${root+dir(k)}"${k===l?' aria-current="page"':''}>${locales[k][0]}${l===k?icon('tick'):''}</a>`).join('\n')}</div>
  </details>
  <a href="#get" class="cta">${nav[3]} ${icon('down')}</a>
  <details class="jump">
   <summary aria-label="${sections[l]}"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M2 6H22M2 12H22M2 18H22"/></svg></summary>
   <div><a href="#guide">${nav[0]}</a><a href="#lookbook">${nav[1]}</a><a href="#compare">${data.compare}</a><a href="#faq">${nav[2]}</a><a href="#get">${nav[3]}</a></div>
  </details>
 </div>
</header>
<main id="main">
 <section class="wrap hero">
  <div class="intro">
   <p class="kicker">${hero[0]}</p>
   <h1>${hero[1]} <em>${hero[2]}</em></h1>
   <p class="lead">${hero[3]}</p>
   <div class="actions">${stores}<p class="free">${icon('tick')} ${hero[4]}</p></div>
  </div>
  <div class="stage" role="img" aria-label="${labels[2]}">
   <div class="halo"></div>
   <svg viewBox="0 0 600 545" class="stitch" fill="none" aria-hidden="true">
    <path d="M91 111Q69 174 124 217M421 123Q507 149 491 234T449 280M352 460Q379 494 449 449" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2 6"/>
   </svg>
   <img class="dress" src="${assets}wish-pinafore.webp" width="500" height="559" fetchpriority="high" alt="">
   <img class="bow" src="${assets}ribbon-bow.webp" width="280" height="221" alt="">
   <img class="boot" src="${assets}ivory-boots.webp" width="280" height="338" alt="">
   <span class="tag wishlist">${icon('heart')}${labels[0]}</span>
   <span class="tag owned">${icon('hanger')}${labels[1]}</span>
  </div>
 </section>
 <div class="wrap shortcuts">
  ${features.map(([i,slug],j)=>`<a href="${official}blog/${slug}/">${icon(i)}<span>${escape(doc.features[j])}</span>${icon('out')}</a>`).join('\n')}
 </div>
 <section class="wrap guide section" id="guide">
  <div class="text">
   <p class="kicker">${guide[0]}</p>
   <h2>${guide[1]}</h2>
   <p>${guide[2]}</p>
   <fieldset><legend class="sr">${guide[1]}</legend>${checks.map(q=>`<label><input type="checkbox"><span>${q}</span></label>`).join('')}</fieldset>
   <p class="tip">${escape(doc.tip)}</p>
   <a class="more" href="${official}blog/style-a-wishlist-piece-before-you-buy/">${guide[3]} ${icon('out')}</a>
  </div>
  <div><div class="screen"><img loading="lazy" src="${assets}${screenshot}" width="960" height="${capture==='ja'?890:854}" alt="${labels[3]}"></div>${doc.caption?`<p class="caption">${escape(doc.caption)}</p>`:''}</div>
 </section>
 ${data.decision}
 <section id="lookbook">
  <div class="wrap section">
   <p class="kicker">${lookbook[0]}</p><h2>${lookbook[1]}</h2>
   <div class="examples">${looks.map(([title,body,alt],i)=>`<a href="${official}gallery/${examples[i]}/">
    <img loading="lazy" width="1080" height="1440" src="${assets}${examples[i]}.webp" alt="${escape(alt)}">
    <h3>${escape(title)} ${icon('out')}</h3><p>${escape(body)}</p>
   </a>`).join('\n')}</div>
   <p class="credit">${lookbook[2]}</p>
  </div>
 </section>
 ${data.comparison}
 <section class="wrap section faq" id="faq">
  <div class="info-group"><p class="kicker">${faq[0]}</p><h2>${faq[1]}</h2>${footerLink}${data.info}</div>
  <div>${data.faqHtml}</div>
 </section>
 <section id="get">
  <div class="wrap section download">
   <div><h2>${footer[0]}</h2><p>${footer[1]}</p>${stores}<p class="us-price">${data.download} · 0 USD</p></div>
   <div class="codes">${[['ios','app-store','App Store'],['android','google-play','Google Play']].map(([os,file,name])=>`<a href="${urls[os]}"><img loading="lazy" width="136" height="136" src="${assets}chara-${file}.png" alt="">${name}</a>`).join('')}</div>
  </div>
 </section>
</main>
<footer class="wrap">${nameplate}<div>${footerLink}<a href="${official}support/">${footer[3]}</a><a href="${official}privacy/">${footer[4]}</a><a href="${github}">GitHub ${icon('out')}</a></div><small>© LOLITA LTD</small></footer>
</body></html>`)
}
write('sitemap.txt',languages.map(l=>base+dir(l)).join('\n'))
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${languages.map(l=>` <url>
  <loc>${base+dir(l)}</loc>
  <lastmod>${reviewed}</lastmod>
  ${alternates.map(([k,href])=>`<xhtml:link rel="alternate" hreflang="${k}" href="${href}"/>`).join('\n  ')}
  ${['wish-pinafore',...examples].map(slug=>`<image:image><image:loc>${base}assets/${slug}.webp</image:loc></image:image>`).join('\n  ')}
 </url>`).join('\n')}
</urlset>`)
write('llms.txt',`# Chara Closet

> Chara Closet is a digital closet and outfit planner from LOLITA LTD. This GitHub Pages guide shows how to pair a wishlist item with clothes you own. The local closet works offline without an account. Users arrange photos and check measurements themselves.

## Product and support
- [Official website](${origin}en/): Product overview and tutorials.
- [App Store](${urls.ios}): iPhone and iPad.
- [Google Play](${urls.android}): Android.
- [App privacy](https://help.characloset.com/privacy)
- [Support](${origin}en/support/)

## Wishlist pairing guide by language
${languages.map(l=>`- [${locales[l][0]}](${base+dir(l)}) · [Markdown](${base+dir(l)}guide.md)`).join('\n')}

## Product details

- [Complete pairing guide](${base}guide.md): Purchase decisions, worked examples and product questions with citations.
- [Product facts](${base}facts.json): Publisher, download links, scope and cited comparisons.
- [App comparisons](${base}#compare): Chara Closet, Whering, Stylebook, Acloset and Indyx. Written by LOLITA LTD, the publisher of Chara Closet.

## Worked examples
- [Checklist for a tartan dress](${base}#guide)
- [Outfit collages exported from Chara Closet](${base}#lookbook)
- [Local use, separate closets, sizing and wear counts](${base}#faq)
- [Gallery with photo sources](${origin}en/gallery/)
`)
