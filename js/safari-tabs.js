(() => {
  "use strict";
  const config = parent.CHAPTER.safari.tabs;
  const state = parent.PhoneRuntime.get("safari-tabs", { active: "kin", overview: false, blogComments: false, scrolls: {}, blogDraft: "", addedComments: [], blogLikes: {} });
  state.blogLikes ||= {};
  const $ = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const bind = (...path) => `data-pe-path="${esc(JSON.stringify(["chapter", "safari", "tabs", ...path]))}"`;
  const icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6c-2.4-2.3-6.2-1.5-8.8 1.2-2.6-2.7-6.4-3.5-8.8-1.2C-1.5 9.2 4.4 15.5 12 21c7.6-5.5 13.5-11.8 8.8-16.4Z"/></svg>';
  const secretLock = '<svg class="blog-secret-lock" viewBox="0 0 20 26" role="img" aria-label="비밀댓글"><path d="M4.5 11V7a5.5 5.5 0 0 1 11 0v4" fill="none" stroke="currentColor" stroke-width="3.2"/><rect x="1" y="10" width="18" height="15" rx="2" fill="currentColor"/><circle cx="10" cy="16.2" r="2" fill="#fff"/><path d="M10 17v4" stroke="#fff" stroke-width="2"/></svg>';
  function blogAvatar(name, own = false) {
    const key = own || name === "강영현" ? "younghyun" : name === "윤도운" ? "dowoon" : null;
    if (!key) return '<span class="blog-avatar"><img src="imges/default-profile.svg" alt="기본 프로필"></span>';
    const profile = config.profiles[key];
    return `<span class="blog-avatar blog-photo-avatar" data-profile="${key}">${profile.photo ? `<img src="${esc(profile.photo)}" alt="${esc(profile.name)} 프로필 사진">` : ""}</span>`;
  }

  const tabs = [
    {id:"kin", title:"지식iN", domain:"kin.naver.com", mark:"N"},
    {id:"ring", title:"이십대 후반 남자 커플링 추천 - Google 검색", domain:"google.com", mark:"G"},
    {id:"drum", title:"햇님드럼학원 : 네이버 블로그", domain:"blog.naver.com", mark:"b"},
    {id:"younghyun", title:"강영현의 블로그 : 네이버 블로그", domain:"blog.naver.com", mark:"b"}
  ];
  function google() {
    const ring = config.ring;
    $("ring-page").innerHTML = `<div class="google-results" data-pe-context="safari-google"><div class="search-account"><span class="google-menu-grid" aria-label="Google 앱">${'<i></i>'.repeat(9)}</span><b class="google-profile">영</b></div><div class="google-wordmark" aria-label="Google">${[..."Google"].map((letter)=>`<span>${letter}</span>`).join("")}</div><div class="google-search-box">${icon("search")}<span class="general-query" ${bind("ring","query")}>${esc(ring.query)}</span><svg class="search-mic" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3" fill="#4285f4" stroke="none"/><path d="M5 11v1a7 7 0 0 0 14 0" stroke="#ea4335" stroke-width="2"/><path d="M12 19v3" stroke="#34a853" stroke-width="2"/></svg></div><nav class="google-tabs" aria-label="검색 카테고리"><span>AI 모드</span><strong>전체</strong><span>이미지</span><span>동영상</span><span>쇼핑</span><span>뉴스</span><span>짧은 동영상</span><span>웹</span><span>도서</span><span>지도</span><span>금융</span><span class="google-tab-tool">검색 도구</span><span>의견</span></nav>${ring.results.map((result,i)=>`<article class="google-result general-result" data-pe-context="safari-google:${esc(result.id)}"><div class="result-source"><span class="result-favicon ${result.site.includes("OOTB")?"jewelry-favicon":""}" aria-hidden="true">${result.site.includes("네이버")?"N":"O"}</span><div><strong ${bind("ring","results",i,"site")}>${esc(result.site)}</strong><small ${bind("ring","results",i,"url")}>${esc(result.url)}</small></div><span class="result-menu">⋮</span></div><h2 ${bind("ring","results",i,"title")}>${esc(result.title)}</h2><p ${bind("ring","results",i,"preview")}>${esc(result.preview)}</p><span ${bind("ring","results",i,"date")}>${esc(result.date)}</span></article>`).join("")}<div class="google-results-end">${icon("search")}<span>검색 결과 더보기</span></div></div>`;
  }
  function blog(index) {
    const data = config.blogs[index], b = (...path) => bind("blogs", index, ...path);
    const own = data.owned;
    const comments = [...data.comments, ...state.addedComments];
    const isComments = own && state.blogComments;
    const liked = state.blogLikes[data.id] !== false;
    const likes = Math.max(0, Number(data.likes) - (liked ? 0 : 1));
    const savedScroll = state.scrolls[data.id] || 0;
    const intro = data.introPhoto || data.introBody
      ? `${data.introPhoto ? `<div class="blog-photo" data-pe-context="blog-intro-photo:${esc(data.id)}"><img src="${esc(data.introPhoto)}" alt="주일 예배 사진"></div>` : ""}${data.introBody ? `<p class="blog-caption" ${b("introBody")}>${esc(data.introBody)}</p>` : ""}`
      : "";
    const header = `<header class="blog-header"><span class="blog-service">blog</span><div class="blog-header-name"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h1m3 0h5M8 12h1m3 0h5M8 16h1m3 0h5"/></svg><strong ${b("name")}>${esc(data.name)}</strong></div><span class="blog-header-search" aria-hidden="true">${icon("search")}</span><span class="blog-header-menu" aria-hidden="true">${icon("menu")}</span></header>`;
    $("blog-page").innerHTML = `<div class="naver-blog ${own ? "blog-owned" : "blog-centered"}" data-pe-context="blog:${esc(data.id)}"><div class="blog-scroll">${header}<article class="blog-post"><div class="blog-post-heading"><span class="blog-category" ${b("category")}>${esc(data.category)}</span><h1 ${b("title")}>${esc(data.title)}</h1><div class="blog-author">${blogAvatar(data.author, own)}<div><strong ${b("author")}>${esc(data.author)}</strong><time ${b("date")}>${esc(data.date)}</time></div>${own ? '<span class="blog-manage">수정 · 삭제</span>' : '<span class="blog-neighbor">서로이웃</span>'}</div></div><div class="blog-post-body">${intro}<div class="blog-photo" data-pe-context="blog-photo:${esc(data.id)}">${data.photo ? `<img src="${esc(data.photo)}" alt="게시글 사진">` : ""}</div><p class="blog-caption ${data.body ? "" : "empty-caption"}" ${b("body")} ${data.body ? "" : 'data-pe-edit-value=""'}>${esc(data.body) || '<span class="blog-empty-text">내용을 입력하세요</span>'}</p></div></article></div><footer class="blog-reactions"><button class="blog-like ${liked ? "is-liked" : ""}" data-blog-like aria-label="공감" aria-pressed="${liked}">${heart}<span class="blog-small-heart">♥</span><b ${b("likes")}>${likes}</b></button><button ${own ? "data-blog-comments" : "disabled"} aria-label="블로그 댓글 ${own ? comments.length : esc(data.commentCount)}개">${icon("comment")}<b>${own ? comments.length : esc(data.commentCount)}</b></button><span class="blog-share" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m2 10 20-8-8 20-3-9-9-3Zm9 3L22 2"/></svg></span></footer>${isComments ? `<div class="blog-comments-overlay"><section class="blog-comments-sheet" role="dialog" aria-modal="true" aria-label="블로그 댓글 목록"><header class="blog-comments-title"><button data-blog-back aria-label="댓글 닫기">${icon("back")}</button><strong>댓글 <b>${comments.length}</b></strong></header><div class="blog-comments-scroll">${comments.map((comment) => {
      const i = data.comments.findIndex((c) => c.id === comment.id);
      const cb = (key) => i >= 0 ? b("comments", i, key) : "";
      return `<article class="blog-comment ${comment.reply ? "is-reply" : ""} ${comment.owner ? "by-blog-owner" : ""}" data-pe-context="blog-comment:${esc(comment.id)}">${blogAvatar(comment.author, comment.owner)}<div class="blog-comment-copy"><div class="blog-comment-name"><strong ${cb("author")}>${esc(comment.author)}</strong>${comment.owner ? '<span class="blog-owner-badge">블로그주인</span>' : ""}${comment.secret ? secretLock : ""}<span class="blog-comment-more" aria-hidden="true">⋮</span></div><p ${cb("text")}>${esc(comment.text)}</p><div class="blog-comment-date"><time ${cb("date")}>${esc(comment.date)}</time>${!comment.owner ? '<span>│ 신고</span>' : ""}</div><div class="blog-comment-actions"><span class="reply-label">${icon("comment")} 답글</span><span class="blog-comment-like">${heart} 0</span></div></div></article>`;
    }).join("")}</div><form id="blog-comment-form"><input id="blog-comment-draft" aria-label="블로그 댓글 입력" placeholder="댓글을 입력해주세요." value="${esc(state.blogDraft)}"><button>등록</button></form></section></div>` : ""}</div>`;
    const likeButton = $("blog-page").querySelector("[data-blog-like]");
    likeButton.onclick = () => {
      const next = likeButton.getAttribute("aria-pressed") !== "true";
      state.blogLikes[data.id] = next;
      likeButton.classList.toggle("is-liked", next);
      likeButton.setAttribute("aria-pressed", String(next));
      likeButton.querySelector("b").textContent = Math.max(0, Number(data.likes) - (next ? 0 : 1));
    };
    const scroller = $("blog-page").querySelector(".blog-scroll");
    scroller.inert = isComments;
    $("blog-page").querySelector(".blog-reactions").inert = isComments;
    scroller.scrollTop = savedScroll;
    scroller.onscroll = () => { state.scrolls[data.id] = scroller.scrollTop; };
    $("blog-page").querySelectorAll("[data-blog-back]").forEach((button) => button.onclick = back);
    $("blog-page").querySelector("[data-blog-comments]")?.addEventListener("click", () => {
      state.scrolls[data.id] = scroller.scrollTop;
      state.blogComments = true;
      blog(index);
      updateChrome();
    });
    const form = $("blog-comment-form");
    if (form) {
      $("blog-comment-draft").oninput = (event) => { state.blogDraft = event.target.value; };
      form.onsubmit = (event) => {
        event.preventDefault();
        if (!state.blogDraft.trim()) return;
        state.addedComments.push({id: "blog-own-" + Date.now(), author: data.author, text: state.blogDraft.trim(), date: "2027. 8. 25. 12:19", owner: true});
        state.blogDraft = "";
        blog(index);
        const list = $("blog-page").querySelector(".blog-comments-scroll");
        list.scrollTop = list.scrollHeight;
      };
    }
  }
  function activeScroll() { return state.active === "kin" ? $("scroll") : state.active === "ring" ? $("ring-page") : null; }
  function rememberScroll() { const element=activeScroll(); if(element)state.scrolls[state.active]=element.scrollTop; }
  function paint() {
    if(!tabs.some(tab=>tab.id===state.active))state.active="kin";
    $("kin-page").hidden=state.active!=="kin";
    $("ring-page").hidden=state.active!=="ring";
    $("blog-page").hidden=!["drum","younghyun"].includes(state.active);
    if(state.active==="ring")google();
    if(state.active==="drum"||state.active==="younghyun")blog(state.active==="drum"?0:1);
    $("safari-domain").textContent=tabs.find(tab=>tab.id===state.active).domain;
    $("safari-content").hidden=state.overview;
    updateChrome();
    $("safari-tab-overview").hidden=!state.overview;
    if(state.overview)overview();
    else requestAnimationFrame(()=>{const element=activeScroll();if(element)element.scrollTop=state.scrolls[state.active]||0;});
  }
  function updateChrome() {
    const compose = state.active === "kin" && !$("compose").hidden;
    const comments = state.active === "younghyun" && state.blogComments;
    const noChrome = compose || comments;
    $("safari-toolbar").hidden = state.overview || noChrome;
    document.body.classList.toggle("safari-without-toolbar", noChrome);
  }
  window.addEventListener("safari-view-change", updateChrome);
  function choose(id) { rememberScroll();state.active=id;state.overview=false;paint(); }
  function overview() {
    // Previews reuse the actual page markup; no remote images or separate page state.
    google();
    $("safari-tab-grid").replaceChildren();
    for(const tab of tabs){
      if(tab.id==="drum"||tab.id==="younghyun") {const saved=state.blogComments;state.blogComments=false;blog(tab.id==="drum"?0:1);state.blogComments=saved;}
      const source=$(tab.id==="kin"?"kin-page":tab.id==="ring"?"ring-page":"blog-page");
      const card=document.createElement("button");card.className="safari-tab-card";card.setAttribute("aria-label",tab.title);card.dataset.tab=tab.id;
      card.innerHTML=`<div class="safari-tab-preview"><div class="safari-mini-page"></div><span class="tab-preview-close" aria-hidden="true">×</span></div><div class="safari-tab-label"><span class="tab-favicon ${tab.id}">${tab.mark}</span><strong>${esc(tab.title)}</strong></div>`;
      const clone=source.cloneNode(true);clone.hidden=false;clone.removeAttribute("id");clone.inert=true;clone.querySelectorAll("[id],[data-pe-path],[data-pe-context]").forEach(el=>{el.removeAttribute("id");el.removeAttribute("data-pe-path");el.removeAttribute("data-pe-context");});
      const scroller=clone.querySelector(".scroll");if(scroller)scroller.style.position="static";
      card.querySelector(".safari-mini-page").append(clone);card.onclick=()=>choose(tab.id);$("safari-tab-grid").append(card);
    }
    resizePreviews();
  }
  function resizePreviews(){document.querySelectorAll(".safari-tab-preview").forEach(preview=>preview.style.setProperty("--preview-scale",String(preview.clientWidth/390)));}
  function back(){
    if(state.overview){state.overview=false;paint();return true;}
    if(state.active==="younghyun"&&state.blogComments){state.blogComments=false;blog(1);updateChrome();return true;}
    if(state.active==="kin")return kinBack?.()||false;
    state.overview=true;paint();return true;
  }
  const kinBack=window.gameBack;
  window.gameBack=back;
  $("safari-tabs").onclick=()=>{rememberScroll();state.overview=true;paint();};
  $("close-tab-overview").onclick=()=>{state.overview=false;paint();};
  $("safari-back").onclick=()=>{if(!back()) {rememberScroll();state.overview=true;paint();}};
  $("safari-reload").onclick=()=>{rememberScroll();if(state.active==="kin")window.dispatchEvent(new Event("safari-refresh"));paint();};
  window.addEventListener("resize",resizePreviews);
  window.addEventListener("pagehide",rememberScroll);
  parent.addEventListener("phone-content-change",({detail})=>{if(detail.path[1]==="safari"&&detail.path[2]==="tabs"){rememberScroll();paint();}});
  window.PhoneViewport.bind(document.body, undefined, {anchoredInputs:"#blog-comment-draft"});
  paint();
})();
