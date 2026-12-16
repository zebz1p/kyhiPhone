(() => {
  'use strict';
  function createTaxiCall({state,config,notify,render,ring=()=>null,schedule=setTimeout,clear=clearTimeout,now=Date.now}){
    let timer=null,ringTimer=null,sound=null;
    function drain(){
      if(timer!==null||!state.pending.length)return;
      const item=state.pending[0],ready=Math.max(item.at,state.lastNoticeAt===undefined?0:state.lastNoticeAt+(item.gapBefore||0));
      timer=schedule(()=>{timer=null;const next=state.pending.shift();state.lastNoticeAt=now();notify(next.text);drain();},Math.max(0,ready-now()));
    }
    function cancelRing(){if(ringTimer!==null)clear(ringTimer);ringTimer=null;sound?.stop();sound=null;}
    function decline(){
      if(!state.ringing)return;
      state.ringing=false;delete state.ringUntil;cancelRing();render(false);
      const c=config(),ended=now();
      c.messages.forEach((text,i)=>state.pending.push({text,at:ended+c.delays[i],gapBefore:i?c.delays[i]-c.delays[i-1]:0}));drain();
    }
    function resumeRing(){
      state.ringUntil ??= now()+Math.max(6000,Number(config().ringTimeout)||6000);
      if(state.ringUntil<=now()){decline();return;}
      render(true);sound=ring();ringTimer=schedule(()=>{ringTimer=null;decline();},state.ringUntil-now());
    }
    function start(){
      if(state.ringing)return;
      state.ringing=true;state.ringUntil=now()+Math.max(6000,Number(config().ringTimeout)||6000);resumeRing();
    }
    if(state.ringing)resumeRing();drain();
    return {start,decline,destroy:()=>{if(timer!==null)clear(timer);timer=null;cancelRing();}};
  }
  globalThis.createTaxiCall=createTaxiCall;
  if(typeof window==='undefined'||!window.PhoneRuntime)return;
  const layer=document.createElement('section');layer.id='taxi-incoming-call';layer.hidden=true;layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label','윤도운이 수신 전화');
  layer.innerHTML="<img class=\"taxi-call-background\" alt=\"\" hidden><div class=\"taxi-caller\"><h1></h1><p>휴대전화</p></div><div class=\"taxi-phone-actions\">\n<div class=\"taxi-phone-action\" aria-disabled=\"true\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18M11 7h2v6l4 2-1 2-5-3Z\"/></svg><span>나중에 보기</span></div>\n<div class=\"taxi-phone-action\" aria-disabled=\"true\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3C6 3 2 6.5 2 11c0 3 1.7 5.5 4.5 7L5 22l5-3h2c6 0 10-3.5 10-8S18 3 12 3\"/></svg><span>메시지</span></div>\n<div class=\"taxi-phone-action\"><button class=\"taxi-phone-circle\" id=\"taxi-decline\" aria-label=\"전화 거절\"><svg style=\"transform:rotate(135deg)\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.24 1Z\"/></svg></button><span>거절</span></div>\n<div class=\"taxi-phone-action\"><button class=\"taxi-phone-circle taxi-answer\" aria-label=\"전화 응답 불가\" disabled><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.24 1Z\"/></svg></button><span>응답</span></div>\n</div><div class=\"taxi-home-indicator\" aria-hidden=\"true\"></div>";
  document.body.append(layer);
  const state=window.PhoneRuntime.get('taxi-incoming',{ringing:false,pending:[]});
  const controller=createTaxiCall({state,config:()=>window.CHAPTER.taxiIncoming,notify:text=>window.showPhoneNotification({app:'messages',title:window.CHAPTER.taxiIncoming.name,text,dismissOnly:true}),render:visible=>{
    layer.hidden=!visible;layer.querySelector('h1').textContent=window.CHAPTER.taxiIncoming.name;
    const background=window.CHAPTER.media.incomingCall?.background||'',image=layer.querySelector('.taxi-call-background');
    image.hidden=!background;if(background)image.src=background;
    if(visible)layer.querySelector('button').focus({preventScroll:true});
    document.getElementById('app').inert=visible;
  },ring:()=>window.PhoneAudio?.play('ringtone',{loop:true})});
  layer.querySelector('button').onclick=controller.decline;
  window.TaxiIncoming=controller;
  document.addEventListener('keydown',e=>{if(state.ringing&&e.key==='Tab'){e.preventDefault();layer.querySelector('button').focus();}},true);
  window.addEventListener('pagehide',controller.destroy);
})();
