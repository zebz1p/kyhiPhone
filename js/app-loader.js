(async () => {
  "use strict";
  window.PHONE_BUILD="safari-20261216-10";
  async function loadScript(path) {
    const source=window.PhoneLocalFile?.text(path);
    await new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      if(source!==undefined){script.textContent=source;document.body.append(script);resolve();}
      else{script.src=path+"?v="+window.PHONE_BUILD;script.onload=resolve;script.onerror=reject;document.body.append(script);}
    });
  }
  for(const name of [
    'lmd-content','phone-runtime','phone-audio','camera-library','phone-message-core',
    'phone-notifications','phone-taxi-call','utility-apps','large-title-scroll',
    'mail-engine','app-access','phone-call','chapter'
  ])await loadScript('js/'+name+'.js');
})();
