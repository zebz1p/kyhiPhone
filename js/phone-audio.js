(() => {
  'use strict';
  function createPhoneAudio({config, AudioClass=globalThis.Audio,
    AudioContextClass=globalThis.AudioContext||globalThis.webkitAudioContext,
    fetchAudio=globalThis.location?.protocol==='file:'?null:globalThis.fetch?.bind(globalThis), now=Date.now}) {
    const channels=new Map(), buffers=new Map();
    let context=null, unlocked=false, ready=Promise.resolve();
    function getContext(){
      if(!context&&AudioContextClass)try{context=new AudioContextClass();}catch{}
      return context;
    }
    function stop(name){
      const entry=channels.get(name);
      if(!entry)return;
      channels.delete(name);
      try{entry.node?.stop();}catch{}
      entry.node?.disconnect?.();entry.gain?.disconnect?.();
      if(entry.audio){entry.audio.pause();try{entry.audio.currentTime=0;}catch{}}
    }
    function load(source){
      if(!buffers.has(source)){
        const task=fetchAudio(source).then(r=>{
          if(!r.ok)throw new Error('Sound unavailable');
          return r.arrayBuffer();
        }).then(bytes=>context.decodeAudioData(bytes));
        buffers.set(source,task);
        task.catch(()=>{if(buffers.get(source)===task)buffers.delete(source);});
      }
      return buffers.get(source);
    }
    // Unlock a silent context; never play effect files to initialize them.
    // iPhone Safari does not reliably honor HTMLMediaElement.volume = 0.
    function prime(){
      unlocked=true;
      const ctx=getContext();
      if(!ctx)return;
      try{
        if(ctx.state==='running')return;
        ready=Promise.resolve(ctx.resume()).catch(()=>{});
        const silence=ctx.createBufferSource();
        silence.buffer=ctx.createBuffer(1,1,ctx.sampleRate);
        silence.connect(ctx.destination);silence.onended=()=>silence.disconnect();silence.start(0);
      }catch{}
    }
    function play(name,{loop=false}={}){
      const source=config()[name];
      if(!source)return null;
      stop(name);
      const entry={source,started:now()};channels.set(name,entry);
      const handle={stop:()=>{if(channels.get(name)===entry)stop(name);}};
      const ctx=getContext();
      if(ctx&&fetchAudio){
        if(!unlocked){stop(name);return handle;}
        Promise.all([load(source),ready]).then(([buffer])=>{
          if(channels.get(name)!==entry)return;
          if(ctx.state!=='running'){stop(name);return;}
          // Late network responses must not replay old notification sounds.
          if(!loop&&now()-entry.started>2000){stop(name);return;}
          const node=ctx.createBufferSource(),gain=ctx.createGain();
          entry.node=node;entry.gain=gain;node.buffer=buffer;node.loop=loop;
          gain.gain.value=.65;node.connect(gain);gain.connect(ctx.destination);
          node.onended=()=>{if(channels.get(name)===entry)stop(name);};node.start(0);
        }).catch(()=>{if(channels.get(name)===entry)stop(name);});
      }else if(AudioClass){
        const audio=new AudioClass(source);entry.audio=audio;
        audio.preload='auto';audio.setAttribute?.('playsinline','');
        audio.muted=false;audio.loop=loop;audio.volume=.65;
        try{audio.play()?.catch(()=>{if(channels.get(name)===entry)stop(name);});}catch{stop(name);}
      }
      return handle;
    }
    return {play,stop,prime,stopAll:()=>[...channels.keys()].forEach(stop)};
  }
  globalThis.createPhoneAudio=createPhoneAudio;
  if(typeof window!=='undefined'&&window.CHAPTER){
    window.PhoneAudio=createPhoneAudio({config:()=>window.CHAPTER.media.sounds||{}});
    document.addEventListener('pointerdown',window.PhoneAudio.prime,{capture:true});
    document.addEventListener('keydown',window.PhoneAudio.prime,{capture:true});
    window.playPhoneNotificationSound=app=>{
      const frame=document.getElementById('app')?.querySelector('iframe:not([hidden])');
      const messageOpen=frame?.title==='메시지';
      const kakaoRoomOpen=frame?.title==='카카오톡'&&frame.contentDocument?.getElementById('room')?.hidden===false;
      if((app==='messages'&&messageOpen)||(app==='kakaotalk'&&kakaoRoomOpen))return;
      window.PhoneAudio.play(app==='kakaotalk'?'kakaoReceived':app==='messages'?'messageReceived':'notification');
    };
    window.addEventListener('pagehide',()=>window.PhoneAudio.stopAll());
  }
})();
