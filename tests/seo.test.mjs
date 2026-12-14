import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {contentPages, englishPages, ncmNav, guideNav, renderContentPage} from '../src/content-pages.mjs';
import {seo, toolSchema} from '../src/seo.mjs';

test('every canonical page is listed once, with reciprocal language links and consistent structured data',()=>{
  const sitemap=readFileSync(new URL('../sitemap.xml', import.meta.url),'utf8');
  const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  const pages=new Map();
  for (const [lang,collection] of [['zh',contentPages],['en',englishPages]]) {
    const home=seo[lang].url;
    const app=JSON.parse(toolSchema(lang))['@graph'].find(i=>i['@type']==='WebApplication');
    assert.equal(app.url,home);
    assert.equal(app.description,seo[lang].description);
    pages.set(home,lang);
    for (const page of collection) {
      const html=renderContentPage(page,"default-src 'none'",lang==='en');
      const path=page.slug+'.html';
      const zh=seo.zh.url+path,en=seo.zh.url+'en/'+path;
      const canonical=lang==='en'?en:zh;
      assert.ok(html.includes('rel="canonical" href="'+canonical+'"'));
      for (const [key,url] of [['zh-CN',zh],['en',en],['x-default',zh]]) {
        assert.ok(html.includes('hreflang="'+key+'" href="'+url+'"'));
      }
      const crumbs=JSON.parse(html.match(/application\/ld\+json">([^<]+)/)[1]);
      assert.deepEqual(crumbs.itemListElement.map(e=>e.item),[home,canonical]);
      assert.ok(!pages.has(canonical));
      pages.set(canonical,lang);
    }
    for(const [,link] of (ncmNav(lang==='en')+guideNav(lang==='en')).matchAll(/href="([^"]+)"/g)){
      assert.equal(pages.get(new URL(link,home).href),lang);
    }
  }
  assert.deepEqual([...contentPages].map(p=>p.slug).sort(),englishPages.map(p=>p.slug).sort());
  assert.deepEqual(urls.sort(),[...pages.keys()].sort());
});
