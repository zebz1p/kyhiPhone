(() => {
  "use strict";
  const mime = path => ({html:"text/html",js:"text/javascript",css:"text/css",json:"application/json",svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",woff:"font/woff",woff2:"font/woff2",mp4:"video/mp4",m4a:"audio/mp4",mp3:"audio/mpeg",wav:"audio/wav"}[path.split('.').pop().toLowerCase()] || "application/octet-stream");
  function pathFor(value,from="index.html") {
    if(!value || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(value)) return null;
    return decodeURIComponent(new URL(value,"https://phone.invalid/"+from).pathname.slice(1));
  }
  function asset(value,from,files) {
    const file=files[pathFor(value,from)];
    if(!file)return value;
    return file.base64!==undefined?`data:${file.type};base64,${file.base64}`:`data:${file.type};charset=utf-8,${encodeURIComponent(file.text)}`;
  }
  const css=(source,path,files)=>source.replace(/url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g,(_,q,value)=>`url("${asset(value,path,files)}")`);
  function inlineDocument(path,files) {
    const source=files[path]?.text;
    if(source===undefined)throw Error("화면 파일이 없습니다: "+path);
    const doc=new DOMParser().parseFromString(source,"text/html");
    doc.querySelectorAll('script[src]').forEach(script=>{
      const key=pathFor(script.getAttribute('src'),path),source=files[key]?.text;
      if(source===undefined)return;
      script.removeAttribute('src');script.textContent=source.replace(/<\/script/gi,"<\\/script");
    });
    doc.querySelectorAll('link[rel="stylesheet"]').forEach(link=>{
      const key=pathFor(link.getAttribute('href'),path),source=files[key]?.text;
      if(source===undefined)return;
      const style=doc.createElement('style');style.textContent=css(source,key,files);link.replaceWith(style);
    });
    doc.querySelectorAll('style').forEach(style=>{style.textContent=css(style.textContent,path,files)});
    doc.querySelectorAll('[src],[poster]').forEach(el=>{
      if(el.tagName==='SCRIPT'||el.tagName==='IFRAME')return;
      for(const attr of ['src','poster'])if(el.hasAttribute(attr)){
        const value=el.getAttribute(attr),key=pathFor(value,path);
        el.setAttribute(attr,asset(value,path,files));
      }
    });
    if(!doc.querySelector('base')){const base=doc.createElement('base');base.setAttribute('href','./');doc.head.prepend(base)}
    return '<!doctype html>\n'+doc.documentElement.outerHTML;
  }
  window.PhoneLocalDocuments={inlineDocument,pathFor,asset,mime};
})();
