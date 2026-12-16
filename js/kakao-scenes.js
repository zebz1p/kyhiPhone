(() => {
  const basename=value=>{let name=String(value||'').split(/[?#]/)[0].split('/').pop();try{name=decodeURIComponent(name);}catch{}return name.normalize('NFC');};
  function create({scenes,state,append,resolvePhoto=key=>key,changed=()=>{},visible=()=>true,schedule=setTimeout,clear=clearTimeout,now=Date.now,timing={}}){
    let timer=null;
    const gap=Math.max(600,Number(timing.messageGap)||1300);
    const typingTime=message=>Math.max(Number(timing.typingMin)||1500,Math.min(Number(timing.typingMax)||3800,String(message?.text||'사진').length*(Number(timing.typingPerCharacter)||65)));
    const currentScene=()=>scenes.find(scene=>scene.id===state.current?.id);
    const match=payload=>scenes.find(scene=>scene.trigger.text!==undefined?payload.text===scene.trigger.text:payload.photo&&basename(payload.photo)===basename(scene.trigger.photo));
    function pause(){if(timer!==null)clear(timer);timer=null;}
    function arm(){pause();if(!state.current||!visible())return;timer=schedule(step,Math.max(0,state.current.dueAt-now()));}
    function deliver(message){
      const value={...message};if(value.photoKey){value.photo=resolvePhoto(value.photoKey);delete value.photoKey;value.text='사진';}
      append(value);state.current.index++;
      if(state.current.index>=currentScene().messages.length)state.current=null;
      else{state.current.phase='waiting';state.current.dueAt=now()+gap;}
      changed();arm();
    }
    function step(){timer=null;if(!state.current||!visible())return;
      const scene=currentScene(),message=scene?.messages[state.current.index];
      if(!message){state.current=null;changed();return;}
      if(state.current.phase==='waiting'&&message.sender==='them'){
        state.current.phase='typing';state.current.dueAt=now()+typingTime(message);changed();arm();
      }else deliver(message);
    }
    function start(scene,trigger){
      if(!scene||state.current)return false;
      append({date:scene.date});append({...trigger,time:scene.triggerTime});
      state.current={id:scene.id,index:0,phase:'waiting',dueAt:now()+gap};changed();arm();return true;
    }
    function resume(){if(state.current){state.current.dueAt=now()+(state.current.phase==='typing'?typingTime(currentScene()?.messages[state.current.index]):gap);changed();arm();}}
    return {match,start,pause,resume,get busy(){return !!state.current;},get typing(){return state.current?.phase==='typing'&&visible();},destroy:pause};
  }
  window.KakaoScenes={create,basename};
})();
