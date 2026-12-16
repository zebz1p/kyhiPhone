(() => {
  const clock = seconds => {
    const value=Math.max(0,Math.floor(Number.isFinite(Number(seconds))?Number(seconds):0));
    return String(Math.floor(value/60)).padStart(2,'0')+':'+String(value%60).padStart(2,'0');
  };
  function create({video,cues=[],render=()=>{},notify=()=>{},frame=globalThis.requestAnimationFrame,cancelFrame=globalThis.cancelAnimationFrame}){
    const shown=new Set();let animation=null,destroyed=false;
    const duration=()=>Number.isFinite(video.duration)&&video.duration>0?video.duration:0;
    function update(){
      if(destroyed)return;
      const total=duration(),current=Math.max(0,Number(video.currentTime)||0);
      render({current,duration:total,progress:total?Math.min(1,current/total):0,paused:video.paused||video.ended});
      if(!video.paused&&total)for(const [i,cue] of cues.entries()){
        if(!shown.has(i)&&current>=total*cue.fraction){shown.add(i);notify(cue,i);}
      }
    }
    function stop(){if(animation!==null&&cancelFrame)cancelFrame(animation);animation=null;}
    function tick(){animation=null;update();if(!destroyed&&!video.paused&&frame)animation=frame(tick);}
    function sync(){update();if(video.paused||video.ended)stop();else if(animation===null&&frame)animation=frame(tick);}
    const events=['loadedmetadata','durationchange','timeupdate','seeked','play','pause','ended'];
    for(const event of events)video.addEventListener(event,sync);
    update();
    return {
      toggle:()=>video.paused||video.ended?Promise.resolve(video.play()).catch(()=>sync()):video.pause(),
      seek:fraction=>{const total=duration();if(total){video.currentTime=total*Math.min(1,Math.max(0,Number(fraction)||0));update();}},
      destroy:()=>{destroyed=true;stop();for(const event of events)video.removeEventListener(event,sync);video.pause();}
    };
  }
  window.MyboxPlayer={clock,create};
})();
