// Codex, 2026-10-28. One metadata source for static pages and in-place language changes.
const origin='https://zhuanmp3.com';
export const seo={
  zh:{url:origin+'/',title:'NCM 转 MP3 在线转换器｜网易云音乐批量转换',description:'网易云音乐下载的 NCM 文件无法导入剪映或在车里播放？免费在浏览器批量恢复支持的 NCM 文件。MP3 可直接下载，FLAC 或 OGG 可再选一次转为 MP3。无需注册，音频不上传。',locale:'zh_CN'},
  en:{url:origin+'/en.html',title:'NCM to MP3 Converter for NetEase Cloud Music | ZhuanMP3',description:'Recover supported NetEase Cloud Music NCM files in your browser for free. Download MP3 directly or select a recovered FLAC or OGG again to convert it to MP3.',locale:'en_US'}
};
export function toolSchema(lang) {
  const {url,description}=seo[lang];
  return JSON.stringify({'@context':'https://schema.org','@graph':[
    {'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'ZhuanMP3',alternateName:'转MP3'},
    {'@type':'WebApplication',url,name:lang==='en'?'ZhuanMP3 NCM to MP3 Converter':'转MP3 NCM 转 MP3 在线转换器',
      description,inLanguage:lang==='en'?'en':'zh-CN',applicationCategory:'MultimediaApplication',
      operatingSystem:'Any',isAccessibleForFree:true,isPartOf:{'@id':origin+'/#website'}}
  ]}).replaceAll('<','\\u003c');
}
export function updateSeo(lang){
  const schema=document.getElementById('tool-schema');
  if(schema)schema.textContent=toolSchema(lang);
  document.querySelector('.brand')?.setAttribute('href',lang==='en'?'./en.html':'./');
  const entry=seo[lang];document.title=entry.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content',entry.description);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href',entry.url);
  for(const [key,value] of Object.entries({'og:title':entry.title,'og:description':entry.description,'og:url':entry.url,'og:locale':entry.locale}))document.querySelector(`meta[property="${key}"]`)?.setAttribute('content',value);
  for(const [key,value] of Object.entries({'twitter:title':entry.title,'twitter:description':entry.description}))document.querySelector(`meta[name="${key}"]`)?.setAttribute('content',value);
}
