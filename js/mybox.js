(() => {
  const config=parent.CHAPTER.mybox;
  const get=id=>document.getElementById(id),video=get('memory-video'),toggle=get('memory-toggle'),seek=get('memory-seek');
  get('memory-date').textContent=config.date;
  get('memory-time').textContent=config.time;
  if(config.poster)video.poster=config.poster;
  const contact=config.historicalKakao;
  let lastPaused=null;
  const player=window.MyboxPlayer.create({video,cues:contact.messages,
    render:state=>{
      get('memory-current').textContent=window.MyboxPlayer.clock(state.current);
      get('memory-duration').textContent=window.MyboxPlayer.clock(state.duration);
      seek.value=Math.round(state.progress*1000);seek.style.setProperty('--progress',(state.progress*100)+'%');seek.disabled=!state.duration;
      if(lastPaused!==state.paused){
        lastPaused=state.paused;
        toggle.setAttribute('aria-label',state.paused?'영상 재생':'영상 일시정지');toggle.classList.toggle('is-playing',!state.paused);
        toggle.innerHTML=state.paused?'<svg viewBox="0 0 32 32"><path d="m10 4 19 12-19 12Z"/></svg>':'<svg viewBox="0 0 32 32"><rect x="7" y="4" width="7" height="24" rx="1"/><rect x="19" y="4" width="7" height="24" rx="1"/></svg>';
      }
    },
    notify:cue=>parent.showPhoneNotification({app:'kakaotalk',profile:true,photo:contact.photo,title:contact.name,text:cue.text,dismissOnly:true})
  });
  if(config.video){
    video.src=config.video;toggle.disabled=false;video.autoplay=true;
    video.addEventListener('loadedmetadata',()=>video.play().catch(()=>{}),{once:true});
  }
  toggle.onclick=event=>{event.stopPropagation();player.toggle();};
  seek.oninput=()=>player.seek(Number(seek.value)/1000);
  get('memory-favorite').onclick=e=>{const active=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',String(active));e.currentTarget.querySelector('svg').style.fill=active?'#fff':'none';};
  get('memory-download').disabled=!config.video;
  get('memory-download').onclick=()=>{const link=document.createElement('a');link.href=config.video;link.download='2023-04-01.mp4';link.click();};
  get('mybox-back').onclick=()=>{video.pause();parent.nativeExit();};
  window.gameBack=()=>{get('mybox-back').click();return true;};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();});
  window.addEventListener('pagehide',()=>player.destroy(),{once:true});
})();
