(() => {
  "use strict";
  const timestamp = (item) => {
    const explicit = Date.parse(
      item.createdAt || item.capturedAt || item.isoDate || "",
    );
    if (Number.isFinite(explicit)) return explicit;
    const m = String(item.date || "").match(/(\d+)월\s*(\d+)일/);
    if (m)
      return Date.parse(
        `2026-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}T14:19:00+09:00`,
      );
    return 0;
  };
  function merge(existing, captured) {
    return [...existing, ...captured]
      .map((item, i) => ({ item, i }))
      .sort((a, b) => timestamp(a.item) - timestamp(b.item) || a.i - b.i)
      .map((x) => x.item);
  }
  function scope(config) {
    return config.simDate + "|" + (config.latestEpisodeAt || "");
  }
  function nextStamp(config, records = []) {
    const date = /^\d{4}-\d{2}-\d{2}$/.test(config.simDate)
      ? config.simDate
      : "2026-08-04";
    const base =
      Date.parse(date + "T12:19:00+09:00") +
      Math.min(11 * 3600, Math.max(0, Number(config.activeSeconds) || 0)) *
        1000;
    const episode = Date.parse(config.latestEpisodeAt || "") || 0;
    const last = records
      .filter((r) => r.captureScope === scope(config))
      .reduce((n, r) => Math.max(n, timestamp(r)), 0);
    return new Date(Math.max(base, episode + 1000, last + 1000)).toISOString();
  }
  function crop(sourceWidth, sourceHeight, width, height) {
    const ratio = width / height,
      source = sourceWidth / sourceHeight;
    return source > ratio
      ? {
          sx: (sourceWidth - sourceHeight * ratio) / 2,
          sy: 0,
          sw: sourceHeight * ratio,
          sh: sourceHeight,
        }
      : {
          sx: 0,
          sy: (sourceHeight - sourceWidth / ratio) / 2,
          sw: sourceWidth,
          sh: sourceWidth / ratio,
        };
  }
  window.PhotoTimeline = { timestamp, merge, scope, nextStamp, crop };
  function createCameraLibrary({indexedDB,storage,namespace="phone",openTimeout=1500}) {
    const cache=new Map(),backup=new Map(),cleared=new Set();
    const key="younghyun-camera-backup-v1:"+namespace;
    let opened,loaded=false,writing=Promise.resolve();
    function loadBackup(){
      if(loaded)return;loaded=true;
      try{
        for(const saved of JSON.parse(storage?.getItem(key)||"[]")){
          const {data,...photo}=saved;if(!photo.id)continue;
          if(photo.videoSrc||photo.src){cache.set(photo.id,photo);backup.set(photo.id,saved);continue;}
          if(!data)continue;
          const raw=atob(data),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));
          const record={...photo,blob:new Blob([bytes],{type:photo.type||"image/jpeg"})};
          cache.set(photo.id,record);backup.set(photo.id,saved);
        }
      }catch{}
    }
    function writeBackup(){try{storage?.setItem(key,JSON.stringify([...backup.values()]));}catch{}}
    function db(){
      if(!opened)opened=new Promise((resolve,reject)=>{
        if(!indexedDB){reject(Error("사진 저장소 없음"));return;}
        let settled=false,request;
        const fail=error=>{if(!settled){settled=true;clearTimeout(timer);reject(error);}};
        const timer=setTimeout(()=>fail(Error("사진 저장소 응답 지연")),openTimeout);
        try{request=indexedDB.open("remaining-name-camera",1);}catch(error){fail(error);return;}
        request.onupgradeneeded=()=>{const store=request.result.createObjectStore("photos",{keyPath:"id"});store.createIndex("albumId","albumId");};
        request.onerror=()=>fail(request.error||Error("사진 저장소 오류"));
        request.onblocked=()=>fail(Error("사진 저장소 사용 중"));
        request.onsuccess=()=>{
          if(settled){request.result.close();return;}
          settled=true;clearTimeout(timer);request.result.onversionchange=()=>request.result.close();resolve(request.result);
        };
      });
      return opened;
    }
    async function list(albumId){
      await writing;loadBackup();
      try{
        const database=await db();
        const records=await new Promise((resolve,reject)=>{
          const request=database.transaction("photos","readonly").objectStore("photos").index("albumId").getAll(albumId);
          request.onsuccess=()=>resolve(request.result||[]);request.onerror=()=>reject(request.error);
        });
        if(!cleared.has(albumId))for(const photo of records)if(!cache.has(photo.id))cache.set(photo.id,photo);
      }catch{}
      return [...cache.values()].filter(photo=>photo.albumId===albumId);
    }
    function serial(task){const result=writing.then(task);writing=result.catch(()=>{});return result;}
    function save(photo){return serial(async()=>{
      if(!photo?.id||!photo.albumId||(!photo.blob?.size&&!photo.videoSrc&&!photo.src))throw Error("촬영 이미지가 없습니다.");
      loadBackup();cache.set(photo.id,photo);
      try{
        const database=await db();
        await new Promise((resolve,reject)=>{
          const transaction=database.transaction("photos","readwrite");transaction.objectStore("photos").put(photo);
          transaction.oncomplete=resolve;transaction.onabort=transaction.onerror=()=>reject(transaction.error||Error("사진 저장 오류"));
        });
      }catch{
        try{
          if(photo.videoSrc||photo.src){backup.set(photo.id,{...photo});writeBackup();return photo;}
          const bytes=new Uint8Array(await photo.blob.arrayBuffer());let data="";
          for(let i=0;i<bytes.length;i+=32768)data+=String.fromCharCode(...bytes.subarray(i,i+32768));
          const {blob,...fields}=photo;backup.set(photo.id,{...fields,type:blob.type,data:btoa(data)});writeBackup();
        }catch{}
      }
      return photo;
    });}
    function clearAlbum(albumId){return serial(async()=>{
      loadBackup();cleared.add(albumId);
      for(const [id,photo]of cache)if(photo.albumId===albumId)cache.delete(id);
      for(const [id,photo]of backup)if(photo.albumId===albumId)backup.delete(id);
      writeBackup();
      try{
        const database=await db();
        await new Promise((resolve,reject)=>{
          const transaction=database.transaction("photos","readwrite"),store=transaction.objectStore("photos"),request=store.index("albumId").openCursor(albumId);
          request.onsuccess=()=>{const cursor=request.result;if(cursor){cursor.delete();cursor.continue();}};
          transaction.oncomplete=resolve;transaction.onerror=transaction.onabort=()=>reject(transaction.error);
        });
      }catch{}
    });}
    return {list,save,clearAlbum};
  }
  window.createCameraLibrary=createCameraLibrary;
  try{if(window.parent!==window&&window.parent.CameraLibrary){window.CameraLibrary=window.parent.CameraLibrary;return;}}catch{}
  let indexedDB,storage;
  try{indexedDB=window.indexedDB;}catch{}
  try{storage=window.localStorage;}catch{}
  window.CameraLibrary=createCameraLibrary({indexedDB,storage,namespace:new URL("./",document.baseURI).pathname});
})();
