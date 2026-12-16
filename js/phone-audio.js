(() => {
  'use strict';
  function createPhoneAudio({config,AudioClass=globalThis.Audio}){
    const channels=new Map(),active=new Set(),primed=new Set();
    function ensure(name){
      const source=config()[name];if(!source||!AudioClass)return null;
      let entry=channels.get(name);
      if(!entry||entry.source!==source){entry?.audio.pause();const audio=new AudioClass(source);audio.preload='auto';audio.setAttribute?.('playsinline','');entry={source,audio};channels.set(name,entry);}
      return entry.audio;
    }
    const stop=name=>{active.delete(name);const audio=channels.get(name)?.audio;if(audio){audio.pause();try{audio.currentTime=0;}catch{}}};
    const play=(name,{loop=false}={})=>{
      const audio=ensure(name);if(!audio)return null;
      stop(name);active.add(name);audio.loop=loop;audio.volume=.65;
      try{audio.play()?.catch(()=>{});}catch{}
      return {stop:()=>stop(name)};
    };
    function prime(){
      for(const [name,source] of Object.entries(config())){
        const key=name+'|'+source;if(!source||primed.has(key)||active.has(name))continue;
        const audio=ensure(name);if(!audio)continue;primed.add(key);audio.volume=0;
        try{Promise.resolve(audio.play()).then(()=>{if(!active.has(name)){audio.pause();audio.currentTime=0;audio.volume=.65;}}).catch(()=>primed.delete(key));}catch{primed.delete(key);}
      }
    }
    return {play,stop,prime,stopAll:()=>[...channels.keys()].forEach(stop)};
  }
  globalThis.createPhoneAudio=createPhoneAudio;
  if(typeof window!=='undefined'&&window.CHAPTER){
    window.PhoneAudio=createPhoneAudio({config:()=>window.CHAPTER.media.sounds||{}});
    document.addEventListener('pointerdown',window.PhoneAudio.prime,{capture:true});
    document.addEventListener('keydown',window.PhoneAudio.prime,{capture:true});
    window.playPhoneNotificationSound = app => {
      const frame = document.getElementById('app')?.querySelector('iframe:not([hidden])');
      const messageOpen = frame?.title === '메시지';
      const kakaoRoomOpen = frame?.title === '카카오톡' && frame.contentDocument?.getElementById('room')?.hidden === false;
      if ((app === 'messages' && messageOpen) || (app === 'kakaotalk' && kakaoRoomOpen)) return;
      window.PhoneAudio.play(app === 'kakaotalk' ? 'kakaoReceived' : app === 'messages' ? 'messageReceived' : 'notification');
    };
    window.addEventListener('pagehide',()=>window.PhoneAudio.stopAll());
  }
})();
