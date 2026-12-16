(() => {
  "use strict";
  const files=window.PHONE_LOCAL_FILES;
  if(!files||window.PhoneLocalFile)return;
  const root=new URL('./',document.baseURI);
  const pathFor=value=>{const url=new URL(value,document.baseURI);return url.protocol===root.protocol&&url.host===root.host&&url.pathname.startsWith(root.pathname)?decodeURIComponent(url.pathname.slice(root.pathname.length)):null};
  const originalFetch=window.fetch.bind(window);
  window.fetch=async(input,options)=>{
    const value=typeof input==='string'?input:input.url,file=files[pathFor(value)];
    if(file)return new Response(file.text!==undefined?file.text:Uint8Array.from(atob(file.base64),c=>c.charCodeAt(0)),{headers:{'Content-Type':file.type}});
    return originalFetch(input,options);
  };
  function patch(doc){
    doc.querySelectorAll('iframe[src]').forEach(frame=>{
      const path=pathFor(frame.getAttribute('src'));if(!files[path]?.text)return;
      frame.removeAttribute('src');
      frame.srcdoc=window.PhoneLocalDocuments.inlineDocument(path,files).replace(/<head([^>]*)>/i,(_,attrs)=>'<head'+attrs+'><script>window.PhoneLocalFile=parent.PhoneLocalFile;window.PhoneLocalFile.bindDocument(window);</script>');
    });
    doc.querySelectorAll('img[src],audio[src],video[src],source[src],video[poster]').forEach(el=>{
      for(const attr of ['src','poster'])if(el.hasAttribute(attr)){
        const path=pathFor(el.getAttribute(attr));if(!files[path])continue;
        el.setAttribute(attr,window.PhoneLocalDocuments.asset(path,'index.html',files));
      }
    });
    doc.querySelectorAll('link[rel="stylesheet"]').forEach(link=>{const path=pathFor(link.getAttribute('href'));if(files[path])link.href=window.PhoneLocalDocuments.asset(path,'index.html',files)});
  }
  function bindDocument(target){const doc=target.document;new target.MutationObserver(()=>patch(doc)).observe(doc.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','poster','href']});patch(doc)}
  const OriginalAudio=window.Audio;
  window.Audio=function(src){const path=src&&pathFor(src);return new OriginalAudio(files[path]?window.PhoneLocalDocuments.asset(path,'index.html',files):src)};
  window.Audio.prototype=OriginalAudio.prototype;
  window.PhoneLocalFile={text:path=>files[path]?.text,bindDocument,entryPage:window.PHONE_LOCAL_ENTRY||location.pathname.split('/').pop().replace(/\.html$/,''),restart(){location.hash='index';location.reload()}};
  bindDocument(window);
})();
