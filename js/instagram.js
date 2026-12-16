(function () {
  // 설정을 복사해 페이지 안에서의 좋아요/댓글/메시지 변경을 관리합니다.
  const data = JSON.parse(JSON.stringify(parent.CHAPTER.instagram));
  const account = (key) =>
    parent.CHAPTER.instagram.accounts[key] || { name: "", username: "", photo: "" };
  const me = account("me"),
    yh = account("peer");
  function resolveComment(c) {
    return {
      ...c,
      name: c.account ? account(c.account).username : c.name || "",
      photo: c.account ? account(c.account).photo : c.photo || "",
      replies: (c.replies || []).map(resolveComment),
    };
  }
  const initialPosts = data.posts.map((p) => ({
    ...p,
    likes: Number(p.likes) || 0,
    comments: (p.comments || []).map(resolveComment),
  }));
  const session = parent.PhoneRuntime.get("instagram", {
    posts: initialPosts,
    conversations: data.conversations.map((c) => ({
      ...c,
      name: c.account ? account(c.account).name : c.name || "",
      username: c.account ? account(c.account).username : c.username || "",
      photo: c.account ? account(c.account).photo : c.photo || "",
    })),
    seen: {},
    storyLikes: {},
  });
  const posts = session.posts;
  for(const conversation of session.conversations)if(conversation.account==='peer')conversation.unread=0;
  for(const p of posts){
    const seed=initialPosts.find(x=>x.id===p.id);
    if(seed)p.time=seed.time;
    if(seed&&p.likesBase!==seed.likes){p.likesBase=seed.likes;p.likes=seed.likes;p.liked=false;}
  }
  const peerPosts = posts.filter(p=>p.owner==='peer');
  const feedPosts = (data.feedPostIds || posts.filter(p=>p.showInFeed).map(p=>p.id)).map(id=>posts.find(p=>p.id===id)).filter(Boolean);
  const detailSettings = {
    myUsername: me.username,
    myName: me.name,
    myNote: me.note || "",
    followers: me.followers,
    following: me.following,
    logoPath: data.logo,
    stories: data.stories,
    myPosts: posts.filter((p) => p.owner === "me"),
    yhFollowers: yh.followers,
    yhFollowing: yh.following,
    feedComments: feedPosts.map((p) => p.comments),
    conversations: session.conversations,
  };
  const settings = {
    myProfilePhoto: me.photo,
    firstStoryPhoto: yh.photo,
    firstStoryName: yh.username,
    profilePhoto: yh.photo,
    username: yh.username,
  };
  const get = (id) => document.getElementById(id);

  const person = `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#F0F2F5"></circle>
      <circle cx="50" cy="38" r="18" fill="#99A0A8"></circle>
      <path
        d="M84.5 86.5C80 73 66 63 50 63C34 63 20 73 15.5 86.5C24.5 95 36.5 100 50 100C63.5 100 75.5 95 84.5 86.5Z"
        fill="#99A0A8">
      </path>
    </svg>
  `;

  function addPhoto(target, url, alt) {
    if (!url.trim()) return;

    const img = document.createElement("img");
    img.alt = alt;
    img.draggable = false;

    img.addEventListener(
      "error",
      function () {
        img.remove();
      },
      { once: true },
    );

    img.src = url;
    target.appendChild(img);
  }

  function avatar(target, url) {
    target.innerHTML = person;
    addPhoto(target, url, "프로필 사진");
  }

  /* 스토리 목록: 윤도운만 열기 가능 */
  const stories = [
    {
      name: "내 스토리",
      account: "me",
      photo: settings.myProfilePhoto,
      own: true,
      hasStory: false,
    },
    {
      name: settings.firstStoryName,
      account: "peer",
      photo: settings.firstStoryPhoto,
    },
    ...data.otherStories.map((key) => ({
      account: key,
      name: account(key).username,
      photo: account(key).photo,
    })),
  ];

  stories.forEach(function (story) {
    const item = document.createElement("div");
    item.className = "ig-story";
    item.dataset.peContext = "instagram-account:" + story.account;

    const ring = document.createElement("div");
    ring.className =
      "ig-ring" + (story.own && !story.hasStory ? " ig-own-ring" : "");

    const face = document.createElement("span");
    face.className = "ig-avatar";
    avatar(face, story.photo);
    ring.appendChild(face);

    if (story.own) {
      const plus = document.createElement("span");
      plus.className = "ig-plus";
      plus.innerHTML = `
        <svg viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14"></path>
        </svg>
      `;
      ring.appendChild(plus);
    }

    const label = document.createElement("span");
    label.className = "ig-story-label";
    label.textContent = story.name;
    if(!story.own)label.dataset.pePath=JSON.stringify(['chapter','instagram','accounts',story.account,'username']);
    label.dataset.account=story.account;

    item.append(ring, label);
    get("ig-stories").appendChild(item);
  });

  /* 하단 내 프로필 */
  avatar(get("ig-my-avatar"), settings.myProfilePhoto);

  const paths = {
    back: '<path d="m15 3-9 9 9 9"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    heart:
      '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    comment:
      '<path d="M21 11.5a9 9 0 1 0-4.4 7.8L22 21l-1.5-5A9 9 0 0 0 21 11.5Z"/>',
    send: '<path d="M21 3 3 9l7 4 4 8 7-18ZM10 13 21 3"/>',
    search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    more: '<circle cx="4" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="20" cy="12" r="1"/>',
    camera:
      '<path d="M3 7h5l2-3h4l2 3h5v13H3Z"/><circle cx="12" cy="13" r="4"/>',
    plus: '<path d="M12 3v18M3 12h18"/>',
    menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
    lock: '<rect x="6" y="10" width="12" height="11" rx="2"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
    chevron: '<path d="m8 5 7 7-7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    edit: '<path d="M13 4H4v17h17v-9M9 15l1-5L19 1l4 4-9 9-5 1Z"/>',
    image:
      '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 18 6-6 4 4 4-6 4 5"/>',
    mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/>',
    sticker:
      '<path d="M20 15V5a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h10l5-5ZM15 20v-5h5"/><path d="M7 11q4 5 8 0M7 7h.01M14 7h.01"/>',
    phone:
      '<path d="M6 3H3v3c0 8 7 15 15 15h3v-4l-5-2-2 2a15 15 0 0 1-7-7l2-2-3-5Z"/>',
    video:
      '<rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 9 6-3v12l-6-3"/>',
    grid: '<path d="M3 3h4v4H3ZM10 3h4v4h-4ZM17 3h4v4h-4ZM3 10h4v4H3ZM10 10h4v4h-4ZM17 10h4v4h-4ZM3 17h4v4H3ZM10 17h4v4h-4ZM17 17h4v4h-4Z" fill="currentColor" stroke="none"/>',
    repeat: '<path d="M5 11V7h13m-4-4 4 4-4 4M19 13v4H6m4-4-4 4 4 4"/>',
    user: '<g fill="currentColor" stroke="none"><circle cx="15" cy="7" r="4"/><path d="M8 20c0-8 14-8 14 0 0 3-14 3-14 0Z"/></g><path d="M5 8v6M2 11h6" stroke-width="2.2"/>',
    tagged:
      '<path d="M8 4 10 2h4l2 2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><circle cx="12" cy="10" r="3"/><path d="M6 21a6 6 0 0 1 12 0"/>',
    bookmark: '<path d="M5 3h14v19l-7-5-7 5V3Z"/>',
    pause: '<path d="M8 4v16M16 4v16"/>',
    play: '<path d="m8 4 12 8-12 8Z"/>',
  };
  const ico = (n) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[n] || ""}</svg>`;
  const esc = (t) =>
    String(t ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const face = (photo = "") =>
    `<span class="face">${person}${photo ? `<img src="${esc(photo)}" alt="" draggable="false" style="position:absolute;inset:0">` : ""}</span>`;
  const app = get("ig-app"),
    main = app.querySelector(".ig-main-scroll"),
    header = app.querySelector(".ig-header"),
    bottom = app.querySelector(".ig-bottom");
  const panel = document.createElement("section");
  panel.className = "detail-panel";
  panel.hidden = true;
  app.insertBefore(panel, bottom);
  const overlay = document.createElement("section");
  overlay.className = "overlay";
  overlay.hidden = true;
  app.append(overlay);
  let storyOwner = "peer",
    storyItems = [];
  let postOwner = "own",
    yhBack = "home";
  let route = "home",
    threadIndex = 0,
    selectedPost = 0,
    commentSource = 0,
    returnRoute = "home",
    replyTarget = null,
    storyIndex = 0,
    storyElapsed = 0,
    storyLast = 0,
    storyFrame = 0,
    storyPaused = false,
    storyHolding = false,
    toastTimer = null,
    storyLike = false;
  const placeholder =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#f1f2f4"/></svg>',
    );
  function photoHTML(url, cls = "") {
    return `<img class="${cls}" src="${esc(url || placeholder)}" alt="게시물 사진" draggable="false">`;
  }
  app.addEventListener(
    "error",
    (e) => {
      if (e.target.tagName === "IMG") {
        if (e.target.closest(".face")) e.target.remove();
        else if (
          !e.target.classList.contains("local-logo") &&
          e.target.src !== placeholder
        ) {
          e.target.src = placeholder;
        }
      }
    },
    true,
  );
  let carouselDrag=null,suppressCarouselClick=false;
  app.addEventListener('pointerdown',event=>{
    if(event.pointerType==='touch'||event.button!==0)return;
    const track=event.target.closest('.post-carousel');if(!track||track.children.length<2)return;
    carouselDrag={track,id:event.pointerId,x:event.clientX,y:event.clientY,left:track.scrollLeft,width:track.clientWidth,moved:false};
  });
  app.addEventListener('pointermove',event=>{
    const d=carouselDrag;if(!d||event.pointerId!==d.id)return;
    const dx=event.clientX-d.x,dy=event.clientY-d.y;
    if(!d.moved){if(Math.abs(dx)<8||Math.abs(dx)<=Math.abs(dy))return;d.moved=true;d.track.setPointerCapture(d.id);d.track.style.scrollSnapType='none';}
    event.preventDefault();d.track.scrollLeft=d.left-dx;
  });
  function endCarouselDrag(event){
    const d=carouselDrag;if(!d||event.pointerId!==d.id)return;carouselDrag=null;
    if(!d.moved)return;
    const dx=event.clientX-d.x,start=Math.round(d.left/d.width),change=event.type==='pointercancel'?0:Math.abs(dx)>Math.max(30,d.width*.12)?(dx<0?1:-1):0;
    const target=Math.max(0,Math.min(d.track.children.length-1,start+change));
    d.track.style.scrollSnapType='';d.track.scrollTo({left:target*d.width,behavior:'smooth'});suppressCarouselClick=true;
    setTimeout(()=>suppressCarouselClick=false,0);
  }
  app.addEventListener('pointerup',endCarouselDrag);app.addEventListener('pointercancel',endCarouselDrag);
  app.addEventListener('click',event=>{if(suppressCarouselClick){event.preventDefault();event.stopImmediatePropagation();}},true);
  const photos = (p) =>
    Array.isArray(p.photos) && p.photos.length ? p.photos : [p.photo || ""];
  const countComments = p => Number.isFinite(Number(p.commentCount)) ? Math.max(0, Math.floor(Number(p.commentCount))) : (p.comments || []).reduce((n,c)=>n+1+(c.replies||[]).length,0);
  const ago = (t) => String(t ?? "").trim();
  const binding=()=>'';
  const commentCore=window.InstagramComments;
  const userName=c=>commentCore.name(c,parent.CHAPTER.instagram.accounts);
  function carousel(p) {
    const a = photos(p);
    return `<div class="post-carousel">${a.map((url, i) => `<div class="photo-slide">${photoHTML(url).replace('class="',binding(p,"photos",i)+' class="')}${a.length > 1 ? `<span class="photo-number">${i + 1}/${a.length}</span>` : ""}</div>`).join("")}</div>`;
  }
  function currentPost() {
    return postOwner === "own"
      ? detailSettings.myPosts[selectedPost]
      : peerPosts[selectedPost];
  }
  function yhLink(text) {
    return `<button class="inline-user" data-yh-profile>${esc(text)}</button>`;
  }
  function profileLink(owner,text) {
    return owner === 'me' ? `<button class="inline-user" data-route="profile">${esc(text)}</button>` : yhLink(text);
  }
  function renderYHProfile() {
    panel.innerHTML =
      head(settings.username, yhBack) +
      `<div class="detail-body"><div class="profile-summary"><div class="profile-counts"><div class="profile-photo">${face(settings.profilePhoto)}</div><div class="profile-info"><b class="profile-real-name">${esc(yh.name)}</b><div class="profile-stats"><div class="profile-stat"><strong>${peerPosts.length}</strong>게시물</div><div class="profile-stat"><strong>${detailSettings.yhFollowers}</strong>팔로워</div><div class="profile-stat"><strong>${detailSettings.yhFollowing}</strong>팔로잉</div></div></div></div><div class="profile-buttons"><button disabled class="following-button"><span>팔로잉</span>${ico("down")}</button><button data-thread="${detailSettings.conversations.findIndex((c) => c.account === "peer")}">메시지 보내기</button><button disabled aria-label="친구 추가">${ico("user")}</button></div></div><div class="profile-tabs"><span>${ico("grid")}</span><span>${ico("tagged")}</span></div><div class="profile-grid">${peerPosts.map((p, i) => `<button data-feed-post="${i}" aria-label="게시물 보기">${photoHTML(photos(p)[0])}</button>`).join("")}</div></div>`;
  }
  function head(title, back = "home", right = "more") {
    return `<header class="detail-head"><button data-route="${back}" aria-label="뒤로">${ico("back")}</button><strong>${esc(title)}</strong><button disabled aria-label="더 보기">${ico(right)}</button></header>`;
  }
  function nav(to) {
    closeOverlay();
    route = to;
    header.hidden = to !== "home";
    main.hidden = to !== "home";
    panel.hidden = to === "home";
    bottom.hidden = to === "thread" || to === "post";
    if (to === "dm") renderDM();
    if (to === "profile") renderProfile();
    if (to === "yh-profile") renderYHProfile();
    if (to === "thread") renderThread();
    if (to === "post") renderOwnPost();
    app
      .querySelectorAll(".ig-nav-item")
      .forEach((n) => n.removeAttribute("aria-current"));
    const active =
      to === "home"
        ? app.querySelector('[aria-label="홈"]')
        : to === "dm"
          ? get("ig-dm")
          : get("ig-profile");
    active?.setAttribute("aria-current", "page");
  }
  function renderDM() {
    panel.innerHTML =
      head(detailSettings.myUsername, "home", "edit") +
      `<div class="detail-body"><div class="soft-search">${ico("search")}검색</div><div class="note"><div class="note-photo"><span class="note-bubble">${esc(detailSettings.myNote)}</span>${face(settings.myProfilePhoto)}</div>내 메모</div><div class="section-label">메시지<span>요청</span></div>${detailSettings.conversations.map((c, i) => `<button class="dm-row" data-thread="${i}">${face(c.photo)}<span class="dm-row-copy"><strong>${esc(c.name)}</strong><small>${esc(c.preview)}</small></span>${c.unread && c.account !== 'peer' ? '<i class="unread-dot"></i>' : ico("camera")}</button>`).join("")}<div class="section-label">추천 항목</div>${data.suggestedNames.map((n) => `<div class="dm-row">${face()}<span class="dm-row-copy"><strong>${esc(n)}</strong><small>눌러서 채팅하기</small></span></div>`).join("")}</div>`;
  }
  function renderProfile() {
    panel.innerHTML = `<header class="detail-head"><button disabled aria-label="만들기">${ico("plus")}</button><strong style="display:flex;align-items:center;justify-content:center;gap:5px">${esc(detailSettings.myUsername)}</strong><button disabled aria-label="메뉴">${ico("menu")}</button></header><div class="detail-body"><div class="profile-summary"><div class="profile-counts"><div class="profile-photo"><span class="note-bubble">${esc(detailSettings.myNote)}</span>${face(settings.myProfilePhoto)}</div><div class="profile-info"><b class="profile-real-name">${esc(detailSettings.myName)}</b><div class="profile-stats"><div class="profile-stat"><strong>${detailSettings.myPosts.length}</strong>게시물</div><div class="profile-stat"><strong>${detailSettings.followers}</strong>팔로워</div><div class="profile-stat"><strong>${detailSettings.following}</strong>팔로잉</div></div></div></div><div class="profile-buttons"><button disabled>프로필 편집</button><button disabled>프로필 공유</button><button disabled aria-label="친구 추가">${ico("user")}</button></div></div><div class="profile-tabs"><span>${ico("grid")}</span><span>${ico("tagged")}</span></div>${detailSettings.myPosts.length ? `<div class="profile-grid">${detailSettings.myPosts.map((p, i) => `<button data-post="${i}" aria-label="게시물 보기">${photoHTML(photos(p)[0])}</button>`).join("")}</div>` : '<div class="empty-profile"><h2>첫 번째 게시물을 만들어보세요</h2><p>나만의 시선으로 본 세상을 공유해보세요.</p></div>'}</div>`;
  }
  function renderOwnPost() {
    const p = currentPost(),
      own = postOwner === "own",
      username = own ? detailSettings.myUsername : settings.username;
    panel.innerHTML =
      head("게시물", own ? "profile" : "yh-profile").replace(
        'class="detail-head"',
        'class="detail-head post-title-head"',
      ) +
      `<div class="detail-body" data-pe-context="instagram-post:${esc(p.id)}"><div class="detail-head post-author-head">${own ? face(settings.myProfilePhoto) : `<button data-yh-profile>${face(settings.profilePhoto)}</button>`}<b>${own ? esc(username) : yhLink(username)}</b></div>${carousel(p)}<div class="post-detail-copy"><div class="post-detail-actions"><button disabled aria-label="좋아요" aria-pressed="${p.profileLiked===true}" class="${p.profileLiked===true ? "red" : ""}">${ico("heart")}<span class="action-count" ${binding(p,"likes")}>${(p.likes+(p.profileLiked&&!p.liked?1:0)).toLocaleString()}</span></button><button disabled aria-label="댓글">${ico("comment")}<span class="action-count" ${binding(p,"commentCount")}>${countComments(p)}</span></button><button disabled aria-label="공유">${ico("send")}</button><button disabled style="margin-left:auto" aria-label="저장">${ico("bookmark")}</button></div><div class="liked-by"><span>${own ? yhLink(settings.username) : `<b>${esc(detailSettings.myUsername)}</b>`}님 외 <b>여러 명</b>이 좋아합니다</span></div><b>${esc(username)}</b> <span ${binding(p,"caption")} data-pe-edit-value="${esc(p.caption)}">${esc(p.caption)||"내용을 입력하세요"}</span><div class="muted-time" data-instagram-post-date="${esc(p.id)}" ${binding(p,"time")}>${esc(ago(p.time))}</div></div></div>`;
  }
  function renderThread() {
    const c = detailSettings.conversations[threadIndex];
    c.unread = 0;
    const username = c.username?.trim() || "";
    const conversationIndex=data.conversations.findIndex(chat=>chat.id===c.id);
    const contactBinding=conversationIndex>=0?`data-pe-path="${esc(JSON.stringify(['chapter','instagram','conversations',conversationIndex,'name']))}"`:'';
    const blockedFooter=`<footer class="dm-blocked-footer"><strong>${esc(c.name)}님을 차단했습니다</strong><p>차단 해제하지 않는 한 이 프로필에 메시지를 보내거나 전화를 걸 수 없습니다</p><div><button disabled>차단 해제</button><button disabled class="blocked-delete">삭제</button></div></footer>`;
    panel.innerHTML = `<header class="detail-head thread-head"><button data-route="dm" aria-label="뒤로">${ico("back")}</button>${c.account === "peer" ? `<button data-yh-profile>${face(c.photo)}</button>` : face(c.photo)}<div class="head-title" ${c.account === "peer" ? 'data-yh-profile role="button" tabindex="0"' : ""}><span ${contactBinding}>${esc(c.name)}</span>${c.blocked || !username?'':` <small>${esc(username)}</small>`}</div><button disabled aria-label="전화">${ico("phone")}</button><button disabled aria-label="영상 통화">${ico("video")}</button></header><div class="detail-body" id="thread-body"><div class="thread-intro">${face(c.photo)}<h2 ${contactBinding}>${esc(c.name)}</h2>${c.blocked || !username?'':`<div class="thread-username">${esc(username)}</div>`}<button ${c.account === "peer" ? "data-yh-profile" : "disabled"}>프로필 보기</button></div><div id="thread-messages"></div></div>${c.blocked?blockedFooter:`<form class="dm-form" id="dm-form"><button type="button" disabled class="camera-button" aria-label="카메라">${ico("camera")}</button><input aria-label="메시지" placeholder="메시지 보내기..." autocomplete="off"><button type="button" disabled aria-label="음성">${ico("mic")}</button><button type="button" disabled aria-label="사진">${ico("image")}</button><button type="button" disabled aria-label="스티커">${ico("sticker")}</button><button class="submit" type="submit" hidden>보내기</button><button type="button" disabled class="dm-plus" aria-label="더 보기">${ico("plus")}</button></form>`}`;
    paintThread();
    if(c.blocked)return;
    const f = get("dm-form"),
      input = f.querySelector("input");
    input.oninput = () => {
      f.querySelector(".submit").hidden = !input.value.trim();
      f.querySelector(".dm-plus").hidden = !!input.value.trim();
    };
    f.onsubmit = (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      sendDM(threadIndex, text);
      input.value = "";
      input.oninput();
      paintThread();
      viewportBinding.focusInput(input);
      settleThread(true);
    };
    input.addEventListener("focus", () => settleThread(true));
    f.querySelector(".submit").addEventListener("pointerdown", (e) => {
      if (document.activeElement === input) e.preventDefault();
    });
    const body = get("thread-body");
    body.addEventListener(
      "scroll",
      () => {
        threadFollowBottom =
          body.scrollHeight - body.clientHeight - body.scrollTop < 64;
      },
      { passive: true },
    );
  }
  let threadFollowBottom = true,
    threadScrollFrame = 0;
  function settleThread(force = false) {
    if (force) threadFollowBottom = true;
    cancelAnimationFrame(threadScrollFrame);
    threadScrollFrame = requestAnimationFrame(() => {
      const body = get("thread-body");
      if (route === "thread" && body && threadFollowBottom)
        body.scrollTop = body.scrollHeight;
    });
  }
  function paintThread() {
    const c = detailSettings.conversations[threadIndex],
      list = get("thread-messages");
    if (!list) return;
    const from = Number(list.dataset.rendered || 0);
    const html = c.messages
      .slice(from)
      .map((m, offset) =>
        m.date
          ? `<div class="thread-date">${esc(m.date)}</div>`
          : `<div class="dm-message ${m.sender === "me" ? "me" : ""}" data-message-index="${from + offset}">${m.sender === "me" ? "" : face(c.photo)}${m.photo || m.type === "photo" ? `<div class="dm-shared">${photoHTML(m.photo)}<div><b>${esc(m.caption || c.username)}</b> ${esc(m.text)}</div></div>` : `<div class="dm-bubble">${esc(m.text)}</div>`}</div>`,
      )
      .join("");
    list.insertAdjacentHTML("beforeend", html);
    list.dataset.rendered = String(c.messages.length);
    groupThreadMessages(list, c.messages);
    settleThread(true);
  }
  // 같은 사람이 연속으로 보낸 말풍선은 맞닿은 모서리만 작게 마감합니다.
  // DOM을 새로 만들지 않아 이미 표시된 사진과 입력창 위치는 유지됩니다.
  function groupThreadMessages(list, messages) {
    const same = (a, b) =>
      a &&
      b &&
      !a.date &&
      !b.date &&
      !a.photo &&
      !b.photo &&
      a.type !== "photo" &&
      b.type !== "photo" &&
      a.sender === b.sender;
    list.querySelectorAll("[data-message-index]").forEach((row) => {
      const i = Number(row.dataset.messageIndex),
        m = messages[i];
      row.classList.toggle("group-prev", !!same(messages[i - 1], m));
      row.classList.toggle("group-next", !!same(m, messages[i + 1]));
    });
  }
  function sendDM(i, text) {
    if (i < 0) return;
    const conversation=detailSettings.conversations[i];
    if(conversation.blocked)return;
    if(conversation.account==='peer'&&!conversation.liveDate){conversation.messages.push({date:'7월 27일 13:44'});conversation.liveDate=true;}
    conversation.messages.push({ sender: "me", text });
    if(conversation.account==='peer'){
      const replies=window.InstagramDM.reply(text,conversation);
      conversation.pendingReplies ||= [];
      conversation.pendingReplies.push(...replies);
      conversation.nextReplyAt ||= Date.now()+850;
    }
    detailSettings.conversations[i].preview = "전송됨";
  }
  const replyTimer=setInterval(()=>{
    const c=detailSettings.conversations[threadIndex];
    if(route!=='thread'||document.hidden||!c?.pendingReplies?.length||Date.now()<c.nextReplyAt)return;
    const text=c.pendingReplies.shift();c.messages.push({sender:'them',text});c.preview=text;c.nextReplyAt=c.pendingReplies.length?Date.now()+850:0;
    paintThread();
  },200);
  window.addEventListener('pagehide',()=>clearInterval(replyTimer),{once:true});
  function commentPost(){return posts.find(p=>p.id===commentSource);}
  function comments(){return commentPost()?.comments || [];}
  function commentOwnerName(){
    const root=route==='post'?panel:get('feed-posts');
    const post=[...root.querySelectorAll('[data-pe-context]')].find(el=>el.dataset.peContext==='instagram-post:'+commentSource);
    const username=post?.querySelector(route==='post'?'.post-author-head > b':'.ig-name-row .inline-user');
    return username?.textContent??account(commentPost()?.owner).username;
  }
  function openComments(source) {
    if(route !== 'home' || !feedPosts.some(post=>post.id === source))return;
    commentSource = source;
    replyTarget = null;
    returnRoute = route;
    overlay.className = "overlay comment-overlay";
    overlay.hidden = false;
    panel.inert = true;
    main.inert = true;
    bottom.inert = true;
    overlay.innerHTML = `<section class="comment-sheet" role="dialog" aria-modal="true" aria-label="댓글 목록"><div class="comment-title">댓글<button data-close-overlay aria-label="댓글 닫기">${ico("close")}</button></div><div class="comment-list" id="comment-list"></div><div class="reaction-row">${["❤️", "🙌", "🔥", "👏", "😢", "😍", "😮", "😂"].map((e) => `<button data-emoji="${e}" type="button">${e}</button>`).join("")}</div><form class="comment-form" id="comment-form">${face(settings.myProfilePhoto)}<div class="comment-input-wrap"><input placeholder="댓글 달기..." aria-label="댓글" autocomplete="off"><button type="button" disabled aria-label="사진">${ico("image")}</button><button type="submit" class="post-comment">게시</button></div></form></section>`;
    paintComments();
    const commentInput = get("comment-form").querySelector("input");
    overlay.onpointerdown = (event) => {
      if (document.activeElement === commentInput && event.target.closest("[data-emoji], .post-comment")) event.preventDefault();
    };
    get("comment-form").onsubmit = (e) => {
      e.preventDefault();
      const inp = e.currentTarget.querySelector("input"),
        text = inp.value.trim();
      if (!text) return;
      const c = {
        id: "comment-"+Date.now(), account:"me", replyTo:replyTarget?.name, replyToId:replyTarget?.targetId,
        name: detailSettings.myUsername,
        text,
        time: "방금",
        replies: [],
      };
      if (replyTarget !== null) {
        c.parentCommentId=comments()[replyTarget.index].id;
        (comments()[replyTarget.index].replies ??= []).push(c);
      } else comments().push(c);
      replyTarget = null;
      e.currentTarget.querySelector(".post-comment").textContent = "게시";
      inp.value = "";
      inp.placeholder = "댓글 달기...";
      paintComments();
      get("comment-list").scrollTop = get("comment-list").scrollHeight;
    };
  }
  function replyMention(comment,index){
    return commentCore.mention(comment,comments()[index],commentPost(),parent.CHAPTER.instagram.accounts);
  }
  function paintComments() {
    const row = (c, i, reply = false, replyIndex = -1) => {
      const path=reply?['comments',i,'replies',replyIndex]:['comments',i];
      return `<div class="comment-row ${reply ? "reply" : ""}" data-pe-context="instagram-comment:${esc(commentSource)}:${esc(c.id||i+'-'+replyIndex)}" data-comment-index="${i}" data-comment-reply-index="${replyIndex}">${face(c.photo || (c.name === detailSettings.myUsername ? settings.myProfilePhoto : c.name === settings.username ? settings.profilePhoto : ""))}<div class="comment-text"><div class="comment-meta"><b class="comment-username" ${binding(commentPost(),...path,"displayName")} ${!c.displayName&&c.account==='peer'?'data-yh-profile':''}>${esc(userName(c))}</b><span class="comment-age" data-instagram-post-date="${esc(commentSource)}" ${binding(commentPost(),"time")}>${esc(ago(commentPost().time))}</span><span class="comment-author-badge" data-pe-frozen>${commentCore.isAuthor(c,commentPost(),parent.CHAPTER.instagram.accounts,commentOwnerName()) ? "· 작성자" : ""}</span></div><p>${reply ? `<span class="comment-mention">@${esc(replyMention(c,i))}</span> ` : ""}<span ${binding(commentPost(),...path,"text")}>${esc(reply?commentCore.body(c.text,replyMention(c,i)):c.text)}</span></p><div class="comment-options"><button data-reply="${i}" data-reply-index="${replyIndex}" data-reply-name="${esc(userName(c))}">답글 달기</button>${c.name === detailSettings.myUsername ? '<span class="comment-edit-label">수정</span>' : ""}</div></div><button class="comment-heart ${c.liked ? "red" : ""}" data-like-comment="${i}" data-reply-index="${replyIndex}" aria-pressed="${!!c.liked}" aria-label="댓글 좋아요">${ico("heart")}</button></div>`;
    };
    get("comment-list").innerHTML =
      '<div class="comment-sort">회원님을 위한 추천</div>' +
      comments()
        .map(
          (c, i) =>
            row(c, i) +
            (c.replies || []).map((r, j) => row(r, i, true, j)).join(""),
        )
        .join("");
  }
  function toast(text) {
    app.querySelector(".toast")?.remove();
    clearTimeout(toastTimer);
    const n = document.createElement("div");
    n.className = "toast";
    n.textContent = text;
    n.setAttribute("role", "status");
    app.append(n);
    toastTimer = setTimeout(() => n.remove(), 2200);
  }
  function closeOverlay() {
    parent.document.getElementById("app")?.classList.remove("instagram-story-open");
    document.activeElement?.blur?.();
    cancelAnimationFrame(storyFrame);
    overlay.hidden = true;
    overlay.innerHTML = "";
    main.inert = false;
    panel.inert = false;
    bottom.inert = false;
    if (route === "post") renderOwnPost();
    refreshFeed();
  }
  function openStory(owner = "peer") {
    if(owner==='me')return;
    storyOwner = owner;
    storyItems = owner === "me" ? data.ownStories || [] : data.stories;
    if (!storyItems.length) return;
    storyIndex = 0;
    storyElapsed = 0;
    storyPaused = false;
    storyHolding = false;
    storyLike = !!session.storyLikes[owner];
    main.inert = true;
    panel.inert = true;
    bottom.inert = true;
    parent.document.getElementById("app")?.classList.add("instagram-story-open");
    overlay.className = "overlay story-overlay";
    overlay.hidden = false;
    renderStory();
    app.querySelectorAll(".ig-story").forEach((n, i) => {
      if (i === (storyOwner === "me" ? 0 : 1)) {
        n.classList.add("seen");
        session.seen[storyOwner] = true;
      }
    });
    syncFeedStoryRings();
  }
  function renderStory() {
    cancelAnimationFrame(storyFrame);
    const s = storyItems[storyIndex],
      person = account(storyOwner);
    overlay.innerHTML = `<div class="story-stage"><img class="story-image" src="${esc(s.photo || placeholder)}" alt="${esc(person.username)} 스토리"><div class="story-bars">${storyItems.map((_, i) => `<span><i style="width:${i < storyIndex ? 100 : 0}%"></i></span>`).join("")}</div><div class="story-head"><button class="story-profile" data-story-profile aria-label="프로필 보기">${face(person.photo)}</button><b data-pe-path="${esc(JSON.stringify(['chapter','instagram','accounts',storyOwner,'username']))}">${esc(person.username)}</b><small>${esc(s.time)}</small><button data-story-pause aria-label="일시정지">${ico(storyPaused ? "play" : "pause")}</button><button data-close-overlay aria-label="스토리 닫기">${ico("close")}</button></div><button class="story-tap prev" data-story-step="-1" aria-label="이전 스토리"></button><button class="story-tap next" data-story-step="1" aria-label="다음 스토리"></button><div class="story-caption">${esc(s.text)}</div></div><form class="story-form" id="story-form" ${storyOwner === "me" ? "hidden" : ""}><input aria-label="스토리 메시지" placeholder="메시지 보내기..." autocomplete="off"><button type="button" data-story-like class="${storyLike ? "red" : ""}" aria-label="스토리 좋아요">${ico("heart")}</button><button type="submit" aria-label="메시지 보내기">${ico("send")}</button></form>`;
    storyLast = performance.now();
    storyFrame = requestAnimationFrame(tickStory);
    const form = get("story-form");
    form.onsubmit = (e) => {
      e.preventDefault();
      const input = form.querySelector("input"),
        text = input.value.trim();
      if (!text) return;
      sendDM(
        detailSettings.conversations.findIndex((c) => c.account === "peer"),
        text,
      );
      input.value = "";
      input.blur();
    };
    overlay.querySelectorAll(".story-tap").forEach((t) => {
      t.onpointerdown = () => (storyHolding = true);
      t.onpointerup = t.onpointercancel = () => (storyHolding = false);
    });
  }
  function tickStory(now) {
    if (overlay.hidden) return;
    const input = overlay.querySelector("input");
    if (
      !storyPaused &&
      !storyHolding &&
      document.activeElement !== input &&
      !document.hidden
    )
      storyElapsed += now - storyLast;
    storyLast = now;
    const duration = Math.max(1000, storyItems[storyIndex].duration || 7000);
    const bar = overlay.querySelectorAll(".story-bars i")[storyIndex];
    if (bar)
      bar.style.width = Math.min(100, (storyElapsed / duration) * 100) + "%";
    if (storyElapsed >= duration) {
      stepStory(1);
      return;
    }
    storyFrame = requestAnimationFrame(tickStory);
  }
  function stepStory(step) {
    const next = storyIndex + step;
    if (next >= storyItems.length) {
      closeOverlay();
      return;
    }
    storyIndex = Math.max(0, next);
    storyElapsed = 0;
    storyHolding = false;
    renderStory();
  }
  app.addEventListener("click", (e) => {
    const t = e.target.closest("button,[data-close-overlay],[data-yh-profile]");
    if (!t || t.disabled) return;
    if (t.hasAttribute("data-story-profile")) {
      if (storyOwner === "me") nav("profile");
      else {
        yhBack = "home";
        nav("yh-profile");
      }
      return;
    }
    if (t.hasAttribute("data-yh-profile")) {
      if (route !== "yh-profile")
        yhBack =
          route === "post" ? (postOwner === "own" ? "profile" : "home") : route;
      nav("yh-profile");
      return;
    }
    if (t.hasAttribute("data-feed-post")) {
      postOwner = "peer";
      selectedPost = +t.dataset.feedPost;
      nav("post");
    }
    if (t.hasAttribute("data-route")) nav(t.dataset.route);
    if (t.hasAttribute("data-thread")) {
      threadIndex = +t.dataset.thread;
      nav("thread");
    }
    if (t.hasAttribute("data-post")) {
      postOwner = "own";
      selectedPost = +t.dataset.post;
      nav("post");
    }
    if (t.hasAttribute("data-own-like")) {
      const p = currentPost();
      p.liked = p.liked === false;
      p.likes = Math.max(0, Number(p.likes || 0) + (p.liked ? 1 : -1));
      const body = panel.querySelector(".detail-body"),
        top = body.scrollTop;
      renderOwnPost();
      panel.querySelector(".detail-body").scrollTop = top;
    }
    if (t.hasAttribute("data-close-overlay")) closeOverlay();
    if (t.hasAttribute("data-reply")) {
      get("comment-form").querySelector(".post-comment").textContent = "게시";
      const parentComment=comments()[+t.dataset.reply];
      const selectedComment=+t.dataset.replyIndex>=0?parentComment.replies[+t.dataset.replyIndex]:parentComment;
      replyTarget = {index:+t.dataset.reply,name:userName(selectedComment),targetId:selectedComment.id};
      const input = get("comment-form").querySelector("input");
      input.placeholder = replyTarget.name + "님에게 답글";
      viewportBinding.focusInput(input);
    }
    if (t.hasAttribute("data-emoji")) {
      const input = get("comment-form").querySelector("input");
      input.value += t.dataset.emoji;
    }
    if (t.hasAttribute("data-like-comment")) {
      const parent = comments()[+t.dataset.likeComment],
        j = Number(t.dataset.replyIndex);
      const c = j >= 0 ? parent.replies[j] : parent;
      c.liked = !c.liked;
      const list = get("comment-list"),
        top = list.scrollTop;
      paintComments();
      list.scrollTop = top;
    }
    if (t.hasAttribute("data-story-step")) stepStory(+t.dataset.storyStep);
    if (t.hasAttribute("data-story-pause")) {
      storyPaused = !storyPaused;
      t.innerHTML = ico(storyPaused ? "play" : "pause");
      t.setAttribute("aria-label", storyPaused ? "재생" : "일시정지");
    }
    if (t.hasAttribute("data-story-like")) {
      storyLike = !storyLike;
      session.storyLikes[storyOwner] = storyLike;
      t.classList.toggle("red", storyLike);
    }
  });
  get("ig-dm").onclick = () => nav("dm");
  get("ig-profile").onclick = () => nav("profile");
  function feedActions(p, i) {
    return `<button class="ig-action ${p.liked ? "ig-liked" : ""}" data-feed-like="${i}" aria-label="좋아요" aria-pressed="${p.liked}">${ico("heart")}<span class="action-count" ${binding(p,"likes")}>${p.likes.toLocaleString()}</span></button><button class="ig-action" data-feed-comments="${i}" aria-label="댓글">${ico("comment")}<span class="action-count" ${binding(p,"commentCount")}>${countComments(p)}</span></button>`;
  }
  function syncFeedStoryRings() {
    app.querySelectorAll('.ig-post-header > .ig-ring[data-story-owner]').forEach(ring=>{
      const owner=ring.dataset.storyOwner;
      ring.classList.toggle('ig-story-seen',owner!=='me'&&!!session.seen[owner]);
    });
  }
  function renderFeed() {
    get("feed-posts").innerHTML = feedPosts.map((p,i)=>{
      const owner=account(p.owner),own=p.owner==='me';
      return `<article class="ig-post" data-pe-context="instagram-post:${esc(p.id)}"><div class="ig-post-header"><button class="ig-ring ${own?'ig-no-story':''}" data-story-owner="${esc(p.owner)}" ${own?'data-route="profile"':'data-yh-profile'} aria-label="${esc(owner.name)} 프로필 보기"><span class="ig-feed-face">${face(owner.photo)}</span></button><div class="ig-author"><div class="ig-name-row">${profileLink(p.owner,owner.username)}</div>${p.song?`<div class="ig-song">${esc(p.song)}</div>`:''}</div><span class="ig-more" aria-hidden="true">···</span></div><div class="ig-photo carousel-host">${carousel(p)}</div><div class="ig-post-footer"><div class="ig-actions">${feedActions(p,i)}</div><span class="ig-likes-text"><b>${esc(account(own?'peer':'me').username)}</b>님 외 <b>여러 명</b>이 좋아합니다</span><div class="ig-caption">${profileLink(p.owner,owner.username)} <span ${binding(p,'caption')}>${esc(p.caption)}</span></div><div class="muted-time" data-instagram-post-date="${esc(p.id)}" ${binding(p,'time')}>${esc(ago(p.time))}</div></div></article>`;
    }).join("");
    syncFeedStoryRings();
  }
  function refreshFeed() {
    app.querySelectorAll(".ig-post").forEach((article, i) => {
      const p = feedPosts[i];
      if (p) article.querySelector(".ig-actions").innerHTML = feedActions(p, i);
    });
    syncFeedStoryRings();
  }
  app.addEventListener("click", (e) => {
    const like = e.target.closest("[data-feed-like]"),
      comment = e.target.closest("[data-feed-comments]");
    if (like) {
      const p = feedPosts[+like.dataset.feedLike];
      p.liked = !p.liked;
      p.likes = Math.max(0, p.likes + (p.liked ? 1 : -1));
      refreshFeed();
    }
    if (comment) openComments(feedPosts[+comment.dataset.feedComments].id);
  });
  renderFeed();
  const home = app.querySelector('[aria-label="홈"]');
  home.setAttribute("role", "button");
  home.tabIndex = 0;
  home.onclick = () => nav("home");
  home.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      nav("home");
    }
  };
  app.querySelectorAll(".ig-story").forEach((n, i) => {
    if (i !== 1) return;
    const owner = i === 0 ? "me" : "peer";
    n.setAttribute("role", "button");
    n.setAttribute("aria-label", account(owner).username + " 스토리 보기");
    n.tabIndex = 0;
    n.onclick = () => openStory(owner);
    n.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openStory(owner);
      }
    };
  });
  const logo = app.querySelector(".ig-wordmark img");
  logo.classList.add("local-logo");
  logo.src = detailSettings.logoPath;
  logo.onerror = () => {
    logo.hidden = true;
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!overlay.hidden) closeOverlay();
      else if (route === "thread") nav("dm");
      else if (route === "post")
        nav(postOwner === "own" ? "profile" : "yh-profile");
      else nav("home");
    }
  });
  const viewportBinding = window.PhoneViewport.bind(app, settleThread, {anchoredInputs:"#comment-form input, #dm-form input"});
  panel.addEventListener(
    "load",
    (e) => {
      if (e.target.tagName === "IMG" && e.target.closest("#thread-body"))
        settleThread();
    },
    true,
  );
  if (window.ResizeObserver)
    new ResizeObserver(() => settleThread()).observe(panel);


  window.gameBack = () => {
    if (!overlay.hidden) {
      closeOverlay();
      return true;
    }
    if (route === "thread") nav("dm");
    else if (route === "post")
      nav(postOwner === "own" ? "profile" : "yh-profile");
    else if (route === "yh-profile") nav(yhBack);
    else if (route !== "home") nav("home");
    else return false;
    return true;
  };
  window.addEventListener("pagehide", () => {
    cancelAnimationFrame(storyFrame);
    viewportBinding.stop();
    cancelAnimationFrame(threadScrollFrame);
    clearTimeout(toastTimer);
  });
  app.querySelectorAll(".ig-story").forEach((n, i) => {
    if (i === 1 && session.seen.peer) n.classList.add("seen");
  });
  parent.PhoneRuntime.forms(
    document,
    "instagram",
    () => route + ":" + threadIndex + ":" + commentSource + ":" + selectedPost,
  );
})();
