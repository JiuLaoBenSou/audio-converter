// Codex, 2026-10-28. One metadata source for static pages and in-place language changes.
const origin='https://zhuanmp3.com';
export const seo={
  zh:{url:origin+'/',title:'在线音频转 MP3｜OGG、FLAC、WAV、M4A 批量转换与 NCM/QMC 恢复',description:'免费将 OGG、FLAC、WAV、M4A 批量转为 192 kbps MP3，支持单曲和 ZIP 下载。音频在浏览器本地处理，无需注册。受支持的 NCM、QMC 文件按原编码恢复。',locale:'zh_CN'},
  en:{url:origin+'/en.html',title:'Free MP3 Converter for OGG, FLAC, WAV & M4A | ZhuanMP3',description:'Convert OGG, FLAC, WAV and M4A to MP3 in your browser. Download tracks or a ZIP without uploading audio. Recover supported NCM and QMC files in their original format.',locale:'en_US'}
};
export function toolSchema(lang) {
  const {url,description}=seo[lang];
  return JSON.stringify({'@context':'https://schema.org','@graph':[
    {'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'ZhuanMP3',alternateName:'转MP3'},
    {'@type':'WebApplication',url,name:lang==='en'?'ZhuanMP3 Audio Converter':'转MP3 音频转换工具',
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
