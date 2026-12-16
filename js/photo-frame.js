(() => {
  function freeze(video,photo){
    const src=photo.videoSrc,time=Math.max(0,Number(photo.frameTime)||0);
    video.muted=true;video.playsInline=true;video.preload='auto';video.controls=false;
    video.disablePictureInPicture=true;video.setAttribute('playsinline','');
    const finish=()=>video.pause();
    const seek=()=>{video.pause();if(Math.abs(video.currentTime-time)>.02)video.currentTime=Math.min(time,Math.max(0,(video.duration||time+.1)-.01));};
    video.onloadeddata=seek;video.onseeked=finish;
    if(video.getAttribute('src')!==src)video.src=src;else if(video.readyState>=2)seek();
    return video;
  }
  window.PhotoFrame={freeze};
})();
