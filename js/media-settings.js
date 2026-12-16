// 사진·영상·효과음 경로를 이 파일 한곳에서 수정하세요.
// 배경화면: wallpaper.lock=잠금화면, wallpaper.home=홈화면 (서로 다른 사진 가능)
// incomingCall.background=택시를 눌렀을 때 수신 전화 배경 사진
// instagramPosts["dowoon-3"]=윤도운 3번 게시글 사진 (여러 장은 배열에 추가)
// kakao.scenePhotos=자동 대화에서 윤도운이 보내는 사진
// 블로그: younghyun=강영현, dowoon=윤도운
// 인스타: me=강영현, peer=윤도운, 그 밖의 키=스토리 목록의 다른 계정
// 효과음: messageReceived=문자 수신, messageSent=문자 발신, ringtone=수신 전화,
// faceTime=영상통화 수신, cameraShutter=촬영, callConnecting=전화 연결,
// kakaoConnecting=보이스톡 연결, notification=그 밖의 앱 알림
// kakaoReceived=카톡 수신 알림, kakaoSent=카톡 발신 효과음 (문자 소리와 별개)
// camera.video=카메라 미리보기 영상, camera.poster=재생 전 이미지
// photoLibrary=[{id:"photo-1",src:"imges/photo.jpg",createdAt:"2027-08-25T12:19:00+09:00"}]
// videoCall은 메시지 앱에서 연결되는 영상통화의 양쪽 영상입니다.
window.PHONE_MEDIA = {
  "wallpaper": {
    "lock": "imges/잠금.JPEG",
    "home": "imges/배경.JPG"
  },
  "blogProfiles": {
    "younghyun": "imges/영현블로그프사.JPEG",
    "dowoon": "imges/도운블로그프사.JPG"
  },
  "instagramProfiles": {
    "me": "imges/영현인스타프사.JPG",
    "peer": "imges/도운인스타프사.JPG",
    "friend": "",
    "minjae": "",
    "junseo": "",
    "yujin": "",
    "haneul": ""
  },
  "instagramStories": [
    "imges/인스스1.JPG",
    "imges/인스스2.JPG"
  ],
  "sounds": {
    "messageReceived": "sound/bell.mp3",
    "messageSent": "",
    "ringtone": "sound/callcoming.mp3",
    "faceTime": "sound/facetime.mp3",
    "cameraShutter": "sound/camera.mp3",
    "callConnecting": "sound/call.mp3",
    "kakaoConnecting": "sound/voicetalk.mp3",
    "notification": "sound/chord.mp3",
    "kakaoReceived": "sound/카톡.mp3",
    "kakaoSent": ""
  },
  "videoCall": {
    "dowoon": "vid/dwfacetime.mp4",
    "younghyun": "vid/ykfacetime.mp4"
  },
  "mybox": {
    "video": "vid/군견.mov",
    "historicalKakaoPhoto": "imges/프사군견.JPG"
  },
  "kakao": {
    "selfPhoto": "imges/카톡영현프사.jpg",
    "partnerPhoto": "imges/카톡도운프사.JPG",
    "voice": "",
    "recentPhotos": [
      "imges/카톡최근1.JPG",
      "imges/카톡최근2.JPG"
    ],
    "scenePhotos": {
      "spider1": "imges/스파이더맨.JPG",
      "spider2": "imges/스파이더맨2.JPG",
      "thief1": "imges/도둑.JPG",
      "thief2": "imges/도둑2.JPG",
      "darling": "imges/자기.JPG"
    }
  },
  "camera": {
    "video": "vid/카메라도운.mp4",
    "poster": ""
  },
  "photoLibrary": [ { "id": "photo-1", "src": "imges/도운.JPG", "createdAt": "2027-06-25T12:19:00+09:00" },],
  "medicalProfile": "imges/긴급.jpg",
  "incomingCall": {
    "background": "imges/전화도운.JPG"
  },
  "instagramPosts": {
    "dowoon-1": [
      "imges/피크닉3.jpg",
      "imges/피크닉2.jpg",
      "imges/피크닉1.jpg"
    ],
    "dowoon-2": [
      "imges/도운인스타2.JPG"
    ],
    "dowoon-3": [
      "imges/도운인스타3.jpg"
    ],
    "younghyun-1": [
      "imges/영현인스타7.JPEG",
      "imges/영현인스타72.JPEG"
    ],
    "younghyun-2": [
      "imges/영현인스타6.JPEG"
    ],
    "younghyun-3": [
      "imges/영현인스타5.JPEG"
    ],
    "younghyun-4": [
      "imges/영현인스타4.JPEG",
      "imges/영현인스타42.JPEG",
      "imges/영현인스타43.JPEG",
      "imges/영현인스타45.JPEG",
      "imges/영현인스타46.JPEG",
      "imges/영현인스타47.JPEG",
      "imges/영현인스타48.JPEG"
    ],
    "younghyun-5": [
      "imges/영현인스타3.JPEG",
      "imges/영현인스타32.JPEG",
      "imges/영현인스타33.JPEG"
    ],
    "younghyun-6": [
      "imges/영현인스타2.JPEG"
    ],
    "younghyun-7": [
      "imges/영현인스타1.JPEG"
    ]
  }
};
window.applyPhoneMedia = function(C){
 const M=window.PHONE_MEDIA;
 for(const [key,photo]of Object.entries(M.blogProfiles))C.safari.tabs.profiles[key].photo=photo;
 for(const [key,photo]of Object.entries(M.instagramProfiles))if(C.instagram.accounts[key])C.instagram.accounts[key].photo=photo;
 C.instagram.stories.forEach((story,i)=>story.photo=M.instagramStories[i]||'');
 C.media.medicalProfile=M.medicalProfile||"";
 C.media.wallpaper={...M.wallpaper};C.media.incomingCall={...M.incomingCall};
 for(const post of C.instagram.posts)post.photos=[...(M.instagramPosts[post.id]||[''])];
 C.media.sounds={...M.sounds};
 C.media.camera={...M.camera};C.media.photoLibrary=(M.photoLibrary||[]).map(photo=>({...photo}));
 C.media.faceTime.dowoon=M.videoCall.dowoon;C.media.faceTime.yeonghyeon=M.videoCall.younghyun;
 C.mybox.video=M.mybox.video;C.mybox.historicalKakao.photo=M.mybox.historicalKakaoPhoto;
 C.kakao.recentPhotos=[...M.kakao.recentPhotos];C.kakao.scenePhotos={...M.kakao.scenePhotos};
 C.kakao.selfPhoto=M.kakao.selfPhoto;C.kakao.partnerPhoto=M.kakao.partnerPhoto;C.media.kakao.voice=M.kakao.voice;
 return C;
};

// Match the supplied asset filenames exactly, including decomposed Korean names.
(() => {
 const files=["imges/bank.svg","imges/default-profile.svg","imges/gemini.svg","imges/icon-faces/delivery.svg","imges/icon-faces/diary.png","imges/icon-faces/gemini.svg","imges/icon-faces/rail.svg","imges/icon-faces/wavve.svg","imges/kakaot.svg","imges/kakaotalk.svg","imges/mail.svg","imges/message.svg","imges/messages.svg","imges/missing-alert.svg","imges/mybox.svg","imges/naver-kin-wordmark.png","imges/notes.svg","imges/original/calendar.svg","imges/original/camera.svg","imges/original/files.svg","imges/original/instagram-wordmark.svg","imges/original/instagram.svg","imges/original/map.svg","imges/original/photos.svg","imges/original/settings.svg","imges/original/voice.svg","imges/original/weather.svg","imges/paper-white.svg","imges/phone.svg","imges/safari.svg","imges/긴급.jpg","imges/까불지마썸네일.jpeg","imges/데프라썸네일.jpeg","imges/도둑.JPG","imges/도둑2.JPG","imges/도운.JPG","imges/도운블로그프사.JPG","imges/도운쌤.JPG","imges/도운인스타2.JPG","imges/도운인스타3.jpg","imges/도운인스타프사.JPG","imges/메리포핀스.jpeg","imges/문득썸네일.jpeg","imges/미비포유.jpeg","imges/배경.JPG","imges/보스베이비.jpeg","imges/셋로그운.jpeg","imges/셋로그현.jpeg","imges/스파이더맨.JPG","imges/스파이더맨2.JPG","imges/식스데이즈.jpeg","imges/알럽듀썸네일.jpeg","imges/얼간아이돌썸네일.jpeg","imges/영현블로그프사.JPEG","imges/영현인스타1.JPEG","imges/영현인스타2.JPEG","imges/영현인스타3.JPEG","imges/영현인스타32.JPEG","imges/영현인스타33.JPEG","imges/영현인스타4.JPEG","imges/영현인스타42.JPEG","imges/영현인스타43.JPEG","imges/영현인스타45.JPEG","imges/영현인스타46.JPEG","imges/영현인스타47.JPEG","imges/영현인스타48.JPEG","imges/영현인스타5.JPEG","imges/영현인스타6.JPEG","imges/영현인스타7.JPEG","imges/영현인스타72.JPEG","imges/영현인스타프사.JPG","imges/이터널선샤인.jpeg","imges/인스스1.JPG","imges/인스스2.JPG","imges/자기.JPG","imges/잠금.JPEG","imges/재능과센스.jpeg","imges/전화도운.JPG","imges/찬양팀합주.jpg","imges/카톡도운프사.JPG","imges/카톡영현프사.jpg","imges/카톡최근1.JPG","imges/카톡최근2.JPG","imges/프사군견.JPG","imges/피크닉1.jpg","imges/피크닉2.jpg","imges/피크닉3.jpg","sound/bell.mp3","sound/call.mp3","sound/callcoming.mp3","sound/camera.mp3","sound/chord.mp3","sound/facetime.mp3","sound/voicetalk.mp3","sound/지도.mp3","sound/카톡.mp3","sound/클투.mp3","vid/dwfacetime.mp4","vid/ykfacetime.mp4","vid/군견.mov","vid/데프라.mp4","vid/문득.mp4","vid/숏폼전쟁.MP4","vid/알럽듀.mov","vid/얼간아이돌.MP4","vid/카메라도운.mp4","imges/영현블로그추가1.JPG"];
 const key=s=>s.normalize('NFC').toLowerCase();
 const lookup=new Map(files.map(s=>[key(s),s]));
 function resolve(value){
  if(typeof value!=='string'||! /^(?:imges|vid|sound)\//.test(value))return value;
  const match=value.match(/^([^?#]*)([?#].*)?$/);
  return (lookup.get(key(match[1]))||match[1])+(match[2]||'');
 }
 function apply(obj){
  if(!obj||typeof obj!=='object')return obj;
  for(const name of Object.keys(obj))obj[name]=typeof obj[name]==='string'?resolve(obj[name]):apply(obj[name]);
  return obj;
 }
 window.PhoneMediaPaths={resolve,apply,files};
 apply(window.PHONE_MEDIA);
})();
window.applyPhoneMedia(window.CHAPTER);
window.PhoneMediaPaths.apply(window.CHAPTER);
