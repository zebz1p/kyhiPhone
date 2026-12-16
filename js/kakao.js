(function () {
  const K = parent.CHAPTER.kakao;
  const SETTINGS = {
    partnerPhoto: K.partnerPhoto,
    recentPhotos: K.recentPhotos,
  };
  const chats =
    parent.personalKakaoChats ||
    (parent.personalKakaoChats = parent.PhoneRuntime.get(
      "kakao-chats",
      K.chats,
    ));
  const GIFT_MEMORY = K.gift;
  const colors = ["#a6c9f1", "#a2d9d6", "#bdb6f0"];
  const person =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg>';
  const $ = (id) => document.getElementById(id);
  $("gift-date-label").textContent = GIFT_MEMORY.dateLabel;
  $("gift-sent-at").textContent = GIFT_MEMORY.sentAt;
  $("gift-self-avatar").innerHTML = person;
  // 공통 아이콘: 같은 종류는 어느 화면에서도 이 SVG만 사용합니다.
  const icons = {
    search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
    add: '<circle cx="9" cy="7.5" r="3.5"/><path d="M2.5 20v-1.5a5 5 0 0 1 5-5h3a5 5 0 0 1 3 1M19 12v8M15 16h8"/>',
    gift: '<path d="m4 9 8 4 8-4-8-4-8 4ZM4 9v10l8 4 8-4V9M12 13v10" transform="translate(0 -1)"/><path d="M12 5C8 5 6 2 8 1.5c2-.5 4 3.5 4 3.5Zm0 0c4 0 6-3 4-3.5-2-.5-4 3.5-4 3.5Z"/>',
    settings:
      '<path d="M9.5 2.5h5l.5 2.4 2 1.2 2.3-.8 2.5 4.4-1.8 1.6v2.4l1.8 1.6-2.5 4.4-2.3-.8-2 1.2-.5 2.4h-5L9 20.1l-2-1.2-2.3.8-2.5-4.4L4 13.7v-2.4L2.2 9.7l2.5-4.4 2.3.8 2-1.2.5-2.4Z" transform="translate(.6 0) scale(.95)"/><circle cx="12" cy="12" r="3.5"/>',
    chat: '<path d="M14 4H7a4.5 4.5 0 0 0-4.5 4.5v6A4.5 4.5 0 0 0 7 19h1v3l5-3h3.5a4.5 4.5 0 0 0 4.5-4.5V12M19 2v7M15.5 5.5h7"/>',
    phone:
      '<path d="M5 3 2.5 5.5c-.5 6.5 9.5 16.5 16 16l3-3-5-4-2.5 2.5c-3-1.5-5.5-4-7-7L9.5 7 5 3Z"/>',
    muted:
      '<defs><mask id="muted-cut"><rect width="24" height="24" fill="white"/><path d="M3 21 21 3" stroke="black" stroke-width="5"/></mask></defs><g mask="url(#muted-cut)" fill="currentColor" stroke="none"><path d="M5 16V9a7 7 0 0 1 14 0v7l2 3H3l2-3Z"/><path d="M9 20a3 3 0 0 0 6 0Z"/></g><path d="M3 21 21 3" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    more: '<circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/>',
    heart:
      '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    comment:
      '<path d="M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4-.9L3 21l1.4-4.7A9 9 0 1 1 21 11.5Z"/>',
  };
  const svg = (key) =>
    '<svg class="ui-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    icons[key] +
    "</svg>";
  function setHeader(chat) {
    $("page-title").classList.toggle("chat-category-title", chat);
    $("page-title").replaceChildren();
    if (!chat) {
      const a = el("div", "profile-img-default");
      a.style.background = "#a2d9d6";
      a.innerHTML = person;
      const selfImage = el("img");
      if (K.selfPhoto) selfImage.src = K.selfPhoto;
      else selfImage.hidden = true;
      selfImage.alt = K.selfName;
      a.append(selfImage);
      const trigger = el("button", "self-profile-trigger");
      trigger.type = "button";
      trigger.setAttribute("aria-label", "강영현 프로필 열기");
      trigger.append(a, document.createTextNode(K.selfName));
      trigger.onclick = openSelfProfile;
      $("page-title").append(trigger);
    } else $("page-title").textContent = "채팅";
    $("header-icons").innerHTML = (
      chat ? ["search", "chat", "settings"] : ["search", "add", "settings"]
    )
      .map(
        (key) =>
          '<button type="button" disabled aria-label="' +
          {
            search: "검색",
            chat: "새로운 채팅",
            settings: "설정",
            add: "친구추천",
            gift: "선물",
          }[key] +
          '">' +
          svg(key) +
          "</button>",
      )
      .join("");
  }
  document.querySelector(".search-field>svg").outerHTML = svg("search");

  $("room-search-toggle").innerHTML = svg("search");
  $("room-call").innerHTML = svg("phone");
  $("room-menu").innerHTML = svg("menu");
  $("room-back")
    .querySelector(".back-content")
    .append(el("span", "back-count", ""));
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function avatar(i) {
    const a = el("div", "profile-img-default");
    a.style.backgroundColor = colors[i % colors.length];
    if (chats[i]?.group) {
      a.classList.add("group-avatar");
      a.setAttribute("aria-label", "단체 채팅 프로필");
      for (let n = 0; n < 4; n++) {
        const tile = el("div", "group-person");
        tile.style.background = colors[(i + n) % colors.length];
        tile.innerHTML = person;
        a.append(tile);
      }
      return a;
    }
    if (i === 0) {
      a.classList.add("partner-avatar");
      a.innerHTML = person;
      const img = document.createElement("img");
      if (SETTINGS.partnerPhoto) img.src = SETTINGS.partnerPhoto;
      else img.hidden = true;
      img.addEventListener("error", () => (img.hidden = true));
      img.alt = chats[i].name;
      a.append(img);
    } else a.innerHTML = person;
    return a;
  }
  function switchTab(tab) {
    const isChat = tab === "chats",
      isSettings = tab === "settings";
    $("friends-view").hidden = tab !== "friends";
    $("chats-view").hidden = !isChat;
    $("settings-view").hidden = !isSettings;
    document
      .querySelector(".app-header")
      .classList.toggle("settings-header", isSettings);
    if (isSettings) {
      $("page-title").classList.remove("chat-category-title");
      $("page-title").textContent = "설정";
      $("header-icons").innerHTML =
        '<button disabled aria-label="검색">' + svg("search") + "</button>";
    } else setHeader(isChat);
    $("alphabet-nav").classList.remove("visible");
    document.querySelector(".main-content").scrollTop = 0;
    ["friends", "chats", "settings"].forEach((t) => {
      const button = $(t + "-tab");
      button.classList.toggle("active", t === tab);
      if (t === tab) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  }
  // 새로 주고받는 대화의 날짜선. 처음 메시지가 추가될 때만 표시합니다.
  const NEW_CHAT_DATE = K.chats[0].date;
  function appendNewChatMessage(chatIndex, message) {
    const chat = chats[chatIndex];
    const lastDate =
      chat.messages.filter((item) => item.date).at(-1)?.date || chat.date;
    if (lastDate !== NEW_CHAT_DATE) chat.messages.push({ date: NEW_CHAT_DATE });
    chat.messages.push(message);
  }
  function renderList() {
    const total = chats.reduce((sum, c) => sum + (Number(c.unread) || 0), 0);
    $("unread-count").textContent = total ? String(total) : "";
    const backCount = $("room-back").querySelector(".back-count");
    backCount.textContent = total ? String(total) : "";
    backCount.hidden = total === 0;
    $("room-back").setAttribute(
      "aria-label",
      total ? "전체 목록으로, 안 읽은 메시지 " + total + "개" : "전체 목록으로",
    );
    $("chat-list").replaceChildren();
    chats.forEach((chat, i) => {
      const last = chat.messages.filter((m) => !m.date).at(-1) || {
        text: "",
        time: "",
      };
      const row = el("button", "chat-row");
      row.type = "button";
      row.disabled = i !== 0;
      const copy = el("div", "chat-copy");
      copy.append(
        el("div", "chat-name", chat.name),
        el("div", "chat-preview", chat.preview ?? last.text),
      );
      copy.firstChild.dataset.pePath=JSON.stringify(["chapter","kakao","chats",i,"name"]);
      copy.lastChild.dataset.pePath=JSON.stringify(["chapter","kakao","chats",i,"preview"]);
      const side = el("div", "chat-side");
      side.append(el("time", "chat-time", chat.listTime ?? last.time));
      side.querySelector("time").dataset.pePath=JSON.stringify(["chapter","kakao","chats",i,"listTime"]);
      if (chat.unread) {
        const badge = el("span", "unread-badge", String(chat.unread));
        badge.setAttribute("aria-label", "안 읽음 " + chat.unread + "개");
        side.append(badge);
      }
      if (chat.muted) {
        const mute = el("span", "chat-muted");
        mute.setAttribute("aria-label", "알림 꺼짐");
        mute.innerHTML = svg("muted").replaceAll("muted-cut", "muted-cut-" + i);
        copy.firstChild.append(mute);
      }
      if (i === 0) {
        const pin = el("span", "pin");
        pin.setAttribute("aria-label", "고정");
        pin.innerHTML =
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h10a1.5 1.5 0 0 1 1.1 2.5L16 7v4l3 3v3h-5v5h-4v-5H5v-3l3-3V7L5.9 4.5A1.5 1.5 0 0 1 7 2Z"/></svg>';
        copy.firstChild.append(pin);
      }
      row.append(avatar(i), copy, side);
      if (i === 0) row.addEventListener("click", () => openRoom(i));
      $("chat-list").append(row);
    });
  }
  let selected = 0;
  const drafts = chats.map(() => "");
  const automatic=window.KakaoScenes.create({
    scenes:K.automaticScenes||[],timing:K.automaticTiming,state:parent.PhoneRuntime.get('kakao-automatic-scenes',{current:null}),
    append:message=>{chats[0].messages.push(message);if(!message.date){delete chats[0].preview;chats[0].listTime=message.time;}},
    resolvePhoto:key=>K.scenePhotos[key],
    visible:()=>!$("room").hidden&&!document.hidden&&!window.frameElement.hidden,
    changed:()=>{if(selected===0&&!$("room").hidden)renderMessages();renderList();updateAutomaticControls();}
  });
  function updateAutomaticControls(){
    $("message-input").disabled=automatic.busy;
    $("photo-open").disabled=automatic.busy;
    $("send-button").disabled=automatic.busy||!$("message-input").value.trim();
  }

  // 자동 메시지 렌더링·모바일 키보드 리사이즈 후에도 입력창 위에 마지막 말풍선 유지
  let roomScrollFrame = 0;
  function keepRoomAtBottom() {
    if ($("room").hidden || !$("room-search").hidden) return;
    const body = $("room-content");
    body.scrollTop = body.scrollHeight;
    cancelAnimationFrame(roomScrollFrame);
    roomScrollFrame = requestAnimationFrame(() => {
      if (!$("room").hidden && $("room-search").hidden)
        body.scrollTop = body.scrollHeight;
    });
  }
  function renderMessages() {
    const chat = chats[selected];
    const body = $("room-content");
    body.replaceChildren();
    if (chat.date) {
      const date = el("div", "room-date");
      date.append(el("span", "", chat.date));
      body.append(date);
    }
    chat.messages.forEach((msg, i) => {
      if (msg.date) {
        const d = el("div", "room-date");
        d.append(el("span", "", msg.date));
        body.append(d);
        return;
      }
      const prev = chat.messages[i - 1],
        next = chat.messages[i + 1];
      const same = (m) =>
        m && !m.date && m.sender === msg.sender && m.time === msg.time;
      const joinedPrev = !!same(prev),
        joinedNext = !!same(next);
      const row = el(
        "div",
        "room-message" +
          (msg.sender === "me" ? " me" : "") +
          (joinedPrev ? " group-prev" : "") +
          (joinedNext ? " group-next" : ""),
      );
      const bubble = el("div", "bubble", msg.text);
      const authoredIndex=K.chats[selected]?.messages.findIndex(m=>m.id&&m.id===msg.id);
      if(authoredIndex>=0)bubble.dataset.pePath=JSON.stringify(["chapter","kakao","chats",selected,"messages",authoredIndex,"text"]);
      if (msg.photo) {
        bubble.textContent = "";
        const image = document.createElement("img");
        image.src = msg.photo;
        image.className = "bubble-photo";
        image.alt = "전송한 사진";
        bubble.append(image);
      }
      const time = !joinedNext ? el("time", "bubble-time", msg.time) : null;
      if(time&&authoredIndex>=0)time.dataset.pePath=JSON.stringify(["chapter","kakao","chats",selected,"messages",authoredIndex,"time"]);
      if (msg.sender === "me") {
        const meta = el("div", "message-meta");
        if (msg.unread && !msg.photo) {
          const unread = el("span", "message-unread", "1");
          unread.setAttribute("aria-label", "안 읽음 1");
          meta.append(unread);
        }
        if (time) meta.append(time);
        row.append(meta, bubble);
      } else {
        const copy = el("div", "chat-copy");
        const line = el("div", "bubble-line");
        line.append(bubble);
        if (time) line.append(time);
        if (!joinedPrev) copy.append(el("div", "room-sender", chat.name));
        copy.append(line);
        row.append(
          joinedPrev ? el("div", "avatar-spacer") : avatar(selected),
          copy,
        );
      }
      body.append(row);
    });
    if(automatic.typing&&selected===0){
      const row=el('div','room-message');row.setAttribute('aria-label','윤도운 작성 중');
      const copy=el('div','chat-copy'),line=el('div','bubble-line'),bubble=el('div','bubble typing-bubble');
      bubble.innerHTML='<i class="typing-dot"></i><i class="typing-dot"></i><i class="typing-dot"></i>';
      copy.append(el('div','room-sender',chat.name));line.append(bubble);copy.append(line);row.append(avatar(selected),copy);body.append(row);
    }
    keepRoomAtBottom();
    if (!$("room-search").hidden) searchMessages();
  }
  let roomOrigin = null;
  function openRoom(i) {
    if (i !== 0 || !chats[i] || chats[i].group) return;
    $("room-call").hidden = i !== 0;
    roomOrigin = document.activeElement;
    selected = i;
    chats[i].unread = 0;
    renderList();
    $("room-title").textContent = chats[i].name;
    $("dowoon-profile").hidden = true;
    $("room").hidden = false;
    $("message-input").value = drafts[i];
    $("send-button").disabled = !drafts[i].trim();
    renderMessages();
    $("room-back").focus();
    automatic.resume();updateAutomaticControls();
  }
  $("room-back").addEventListener("click", () => {
    $("message-input").blur();
    $("room").hidden = true;
    automatic.pause();
    closeSearch();
    closePhotos();
    if (roomOrigin?.id === "profile-chat") $("dowoon-profile").hidden = false;
    roomOrigin?.focus();
  });
  $("message-input").addEventListener("input", () => {
    drafts[selected] = $("message-input").value;
    $("send-button").disabled = !drafts[selected].trim();
  });
  // 키보드가 펼쳐지는 동안 화면 높이가 변해도 입력란/마지막 메시지가 가려지지 않게 함
  $("message-input").addEventListener("focus", () => {
    keepRoomAtBottom();
    setTimeout(() => {
      if (document.activeElement === $("message-input")) keepRoomAtBottom();
    }, 300);
  });
  new ResizeObserver(() => {
    if (document.activeElement === $("message-input")) keepRoomAtBottom();
  }).observe($("room-content"));
  // 이전 이미지가 다시 렌더링되거나 늦게 로드될 때 생기는 스크롤 높이 변화 보정
  $("room-content").addEventListener(
    "load",
    (event) => {
      if (event.target.matches(".bubble-photo")) keepRoomAtBottom();
    },
    true,
  );
  $("message-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("message-input");
    const text = input.value.trim();
    if (!text||automatic.busy) return;
    parent.PhoneAudio?.play("kakaoSent");
    const time = new Intl.DateTimeFormat("ko-KR", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Seoul",
    }).format(new Date());
    const scene=selected===0?automatic.match({text}):null;
    if(!scene||!automatic.start(scene,{sender:'me',text,unread:false}))appendNewChatMessage(selected,{sender:'me',text,time,unread:true});
    delete chats[selected].preview;
    if(!scene)chats[selected].listTime = time;
    drafts[selected] = "";
    input.value = "";
    $("send-button").disabled = true;
    renderMessages();
    renderList();
    input.focus();
  });
  renderList();
  let profileOrigin = null,
    giftOrigin = null,
    selfProfileOrigin = null;
  $("self-profile-avatar").innerHTML = person;
  function openSelfProfile() {
    selfProfileOrigin = document.activeElement;
    $("self-profile").hidden = false;
    $("self-profile").scrollTop = 0;
    $("self-profile-close").focus();
  }
  $("self-profile-close").onclick = () => {
    $("self-profile").hidden = true;
    selfProfileOrigin?.focus();
  };
  function openProfile() {
    profileOrigin = document.activeElement;
    $("dowoon-profile").hidden = false;
    $("profile-close").focus();
  }
  function openGift() {
    giftOrigin = document.activeElement;
    $("gift-page").hidden = false;
    document.querySelector("#gift-page .dw-gift-scroll").scrollTop = 0;
    $("gift-back").focus();
  }
  function closeGift() {
    $("gift-page").hidden = true;
    giftOrigin?.focus();
  }
  $("favorite-dowoon").addEventListener("click", openProfile);
  $("updated-profile").addEventListener("click", openProfile);
  $("birthday-dowoon").addEventListener("click", openProfile);
  $("profile-close").addEventListener("click", () => {
    $("dowoon-profile").hidden = true;
    profileOrigin?.focus();
  });
  $("profile-chat").addEventListener("click", () => openRoom(0));

  $("birthday-gift").addEventListener("click", openGift);
  $("gift-back").addEventListener("click", closeGift);
  $("gift-close").addEventListener("click", closeGift);
  $("friends-tab").addEventListener("click", () => switchTab("friends"));
  $("chats-tab").addEventListener("click", () => switchTab("chats"));
  $("settings-tab").addEventListener("click", () => switchTab("settings"));

  // 기본 프사와 상대 사진 (파일이 없으면 기본 아이콘 표시)
  document.querySelectorAll(".partner-avatar").forEach((a) => {
    a.innerHTML = person;
    const img = document.createElement("img");
    if (SETTINGS.partnerPhoto) img.src = SETTINGS.partnerPhoto;
    else img.hidden = true;
    img.alt = K.partnerName;
    img.onerror = () => (img.hidden = true);
    a.append(img);
  });
  const friendNames = [...new Set([...chats.filter(c => !c.group).map(c => c.name),...(K.friendExtras || [])])].filter(name => name !== K.partnerName);
  const initials = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
  const initial = (name) =>
    initials[Math.floor((name.charCodeAt(0) - 44032) / 588)] || "#";
  let lastInitial = "";
  friendNames
    .sort((a, b) => a.localeCompare(b, "ko"))
    .forEach((name, i) => {
      const key = initial(name);
      if (key !== lastInitial) {
        const heading = el("div", "initial-label", key);
        heading.id = "initial-" + key;
        $("friend-list").append(heading);
        lastInitial = key;
      }
      const isPartner = name === chats[0].name;
      const row = el(isPartner ? "button" : "div", "list-profile person-row"),
        a = isPartner ? avatar(0) : el("div", "profile-img-default");
      if (!isPartner) {
        a.style.background = colors[i % 3];
        a.innerHTML = person;
      } else {
        row.type = "button";
        row.addEventListener("click", openProfile);
      }
      row.append(a, el("span", "list-name", name));
      $("friend-list").append(row);
    });
  const alphabet = $("alphabet-nav"),
    main = document.querySelector(".main-content");
  let alphabetTimer;
  function showAlphabet() {
    if (
      $("friends-view").hidden ||
      $("friend-panels").hidden ||
      $("all-friends").hidden
    )
      return;
    alphabet.classList.add("visible");
    clearTimeout(alphabetTimer);
    alphabetTimer = setTimeout(() => alphabet.classList.remove("visible"), 800);
  }
  function goInitial(key) {
    const keys = [...document.querySelectorAll(".initial-label")];
    const target =
      document.getElementById("initial-" + key) ||
      keys.find(
        (e) => initials.indexOf(e.textContent) >= initials.indexOf(key),
      ) ||
      keys.at(-1);
    if (target)
      main.scrollTop +=
        target.getBoundingClientRect().top - main.getBoundingClientRect().top;
    showAlphabet();
  }
  [..."ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"].forEach((key) => {
    const b = el("button", "", key);
    b.type = "button";
    b.addEventListener("click", () => goInitial(key));
    alphabet.append(b);
  });
  main.addEventListener("scroll", showAlphabet, { passive: true });
  alphabet.addEventListener("pointerdown", (e) => {
    alphabet.setPointerCapture(e.pointerId);
    if (e.target.tagName === "BUTTON") goInitial(e.target.textContent);
  });
  alphabet.addEventListener("pointermove", (e) => {
    if (!alphabet.hasPointerCapture(e.pointerId)) return;
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    if (hit?.parentElement === alphabet) goInitial(hit.textContent);
  });
  $("friends-toggle").onclick = () => {
    const collapsed = !$("all-friends").hidden;
    $("all-friends").hidden = collapsed;
    $("friends-toggle").setAttribute("aria-expanded", String(!collapsed));
    $("friends-chevron").textContent = collapsed ? "⌄" : "⌃";
    if (collapsed) alphabet.classList.remove("visible");
  };
  // 실제 대화 검색: 일치한 말풍선 표시, 이전/다음 이동
  let matches = [],
    matchIndex = 0;
  function showMatch() {
    matches.forEach((e, i) =>
      e.classList.toggle("search-current", i === matchIndex),
    );
    $("search-count").replaceChildren(
      el("strong", "", String(matches.length ? matchIndex + 1 : 0)),
      document.createTextNode("/" + matches.length),
    );
    $("search-prev").disabled = !matches.length || matchIndex <= 0;
    $("search-next").disabled =
      !matches.length || matchIndex >= matches.length - 1;
    const target = matches[matchIndex];
    if (target) {
      const box = $("room-content");
      box.scrollTop +=
        target.getBoundingClientRect().top -
        box.getBoundingClientRect().top -
        box.clientHeight / 2;
    }
  }
  function searchMessages() {
    $("search-clear").hidden = !$("search-input").value.length;
    const query = $("search-input").value.trim(),
      needle = query.toLocaleLowerCase();
    matches = [];
    document.querySelectorAll("#room-content .bubble").forEach((b) => {
      b.classList.remove("search-match", "search-current");
      if (b.querySelector("img") || b.classList.contains("typing-bubble"))
        return;
      const text = b.textContent;
      b.replaceChildren();
      if (!needle) {
        b.textContent = text;
        return;
      }
      const lower = text.toLocaleLowerCase();
      let start = 0,
        index;
      while ((index = lower.indexOf(needle, start)) !== -1) {
        b.append(document.createTextNode(text.slice(start, index)));
        const mark = el(
          "mark",
          "search-word",
          text.slice(index, index + query.length),
        );
        b.append(mark);
        matches.push(mark);
        start = index + query.length;
      }
      b.append(document.createTextNode(text.slice(start)));
    });
    matchIndex = matches.length - 1;
    showMatch();
  }
  function closeSearch() {
    $("room-search").hidden = true;
    $("search-footer").hidden = true;
    $("room").classList.remove("searching");
    $("search-input").blur();
    $("search-input").value = "";
    searchMessages();
  }
  $("room-search-toggle").onclick = () => {
    if (!$("room-search").hidden) {
      closeSearch();
      return;
    }
    $("room-search").hidden = false;
    $("search-footer").hidden = false;
    $("room").classList.add("searching");
    $("search-clear").hidden = !$("search-input").value.length;
    showMatch();
    $("search-input").focus();
  };
  $("search-clear").onclick = () => {
    $("search-input").value = "";
    searchMessages();
    $("search-input").focus();
  };
  $("search-input").oninput = searchMessages;
  $("search-close").onclick = closeSearch;
  $("search-prev").onclick = () => {
    if (matchIndex > 0) {
      matchIndex--;
      showMatch();
    }
  };
  $("search-next").onclick = () => {
    if (matchIndex < matches.length - 1) {
      matchIndex++;
      showMatch();
    }
  };
  $("search-input").onkeydown = (e) => {
    if (e.key === "Enter") {
      $("search-next").click();
      e.preventDefault();
    }
  };
  // 최근 사진 6칸: 코드에 등록된 사진만 전송 가능. 카메라는 표시 전용입니다.
  const chosenPhotos = new Set();
  function refreshPhotos() {
    const strip = $("photo-strip");
    strip.replaceChildren();
    const camera = el("button", "photo-tile camera");
    camera.type = "button";
    camera.setAttribute("aria-label", "카메라");
    camera.innerHTML =
      '<svg viewBox="0 0 24 24"><path d="M3 6h4l2-3h6l2 3h4v15H3Z"/><circle cx="12" cy="13" r="4"/></svg>';
    camera.disabled = true;
    strip.append(camera);
    const photos = [...SETTINGS.recentPhotos];
    photos.forEach((src, i) => {
      const tile = el("button", "photo-tile");
      tile.type = "button";
      tile.disabled = !src;
      tile.setAttribute("aria-label", "사진 " + (i + 1));
      tile.setAttribute("aria-pressed", String(chosenPhotos.has(src)));
      if (src) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "최근 사진 " + (i + 1);
        tile.append(img);
        img.onerror = () => {
          tile.disabled = true;
          chosenPhotos.delete(src);
          tile.replaceChildren(el("small", "", "사진을 불러올 수 없음"));
          updatePhotoButton();
        };
        tile.append(el("span", "check", chosenPhotos.has(src) ? "✓" : ""));
        tile.onclick = () => {
          if (chosenPhotos.has(src)) chosenPhotos.delete(src);
          else {
            chosenPhotos.clear();
            chosenPhotos.add(src);
          }
          refreshPhotos();
        };
      } else tile.append(el("small", "", "사진 " + (i + 1)));
      strip.append(tile);
    });
    updatePhotoButton();
  }
  function updatePhotoButton() {
    $("photo-send").disabled = !chosenPhotos.size;
    $("photo-send").textContent = chosenPhotos.size
      ? "전송 " + chosenPhotos.size
      : "전송";
  }
  function closePhotos() {
    $("photo-overlay").hidden = true;
    $("photo-open").setAttribute("aria-expanded", "false");
    chosenPhotos.clear();
  }
  $("photo-open").onclick = () => {
    $("message-input").blur();
    chosenPhotos.clear();
    refreshPhotos();
    $("photo-overlay").hidden = false;
    $("photo-open").setAttribute("aria-expanded", "true");
    $("photo-send").disabled = true;
  };
  $("photo-dismiss").onclick = closePhotos;
  $("photo-send").onclick = () => {
    if (!chosenPhotos.size||automatic.busy) return;
    parent.PhoneAudio?.play("kakaoSent");
    const time = new Intl.DateTimeFormat("ko-KR", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Seoul",
    }).format(new Date());
    const sentPhotos = SETTINGS.recentPhotos
      .filter((photo) => chosenPhotos.has(photo))
      .slice(0, 1);
    sentPhotos.forEach(photo=>{
      const scene=selected===0?automatic.match({photo}):null;
      if(!scene||!automatic.start(scene,{sender:'me',text:'사진',photo}))appendNewChatMessage(selected,{sender:'me',text:'사진',photo,time});
    });
    delete chats[selected].preview;
    chats[selected].listTime = chats[selected].messages.at(-1)?.time || time;
    closePhotos();
    renderMessages();
    renderList();
  };
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("photo-overlay").hidden) closePhotos();
    else if (!$("room-search").hidden) closeSearch();
    else if (!$("room").hidden && $("vt-screen").hidden) $("room-back").click();
  });
  document.addEventListener('visibilitychange',()=>document.hidden?automatic.pause():automatic.resume());
  window.addEventListener('pagehide',automatic.destroy,{once:true});
  // 모바일 키보드가 떠도 헤더/입력창을 가시 영역 안에 유지
  function resizeViewport() {
    if (!window.visualViewport) return;
    const v = visualViewport,
      app = document.querySelector(".kakao-app-wrapper");
    app.style.height = v.height + "px";
    app.style.top = v.offsetTop + "px";
    app.style.bottom = "auto";
    if (document.activeElement === $("message-input")) keepRoomAtBottom();
  }
  window.visualViewport?.addEventListener("resize", resizeViewport);
  window.visualViewport?.addEventListener("scroll", resizeViewport);
  resizeViewport();

  document.querySelector("#self-profile h2").textContent = K.selfName;
  const music=K.selfMusic;
  $("self-profile-music").hidden=!music;
  if(music){
    $("self-profile-music").href=music.url;
    $("self-profile-music").setAttribute("aria-label",music.title+" - "+music.artist+", YouTube에서 재생");
    $("self-music-title").textContent=music.title;
    $("self-music-artist").textContent=music.artist;
  }
  for (const id of ["self-profile-avatar", "gift-self-avatar"]) {
    const image = document.createElement("img");
    if (K.selfPhoto) image.src = K.selfPhoto;
    image.alt = K.selfName;
    $(id).innerHTML = person;
    if (K.selfPhoto) $(id).append(image);
  }
  for (const e of document.querySelectorAll(
    ".profile-hero-details h2,.birthday-name,.list-profile .list-name",
  )) {
    if (/영현|윤도운/.test(e.textContent)) e.textContent = K.partnerName;
  }
  const partnerImage = document.querySelector(
    "#dowoon-profile .profile-img-default img",
  );
  if (K.partnerPhoto) partnerImage.src = K.partnerPhoto;
  else {
    partnerImage.removeAttribute("src");
    partnerImage.parentElement.insertAdjacentHTML("afterbegin", person);
  }
  document.querySelector("#dowoon-profile .dw-profile-gallery").replaceChildren(
    ...K.profilePhotos.map((src) => {
      const box = el("div", "dw-profile-gallery-item"),
        image = el("img");
      if (src) image.src = src;
      image.alt = K.partnerName + " 게시물";
      box.append(image);
      return box;
    }),
  );
  $("gift-date-label").textContent = GIFT_MEMORY.dateLabel;
  $("gift-sent-at").textContent = GIFT_MEMORY.sentAt;
  document.querySelector(".gift-sender-name").textContent = K.partnerName;
  const giftTitle = document.querySelector(".gift-memory-intro h2");
  giftTitle.replaceChildren(
    document.createTextNode("나와 "),
    el("strong", "", K.partnerName),
    document.createTextNode("님과"),
    document.createElement("br"),
    document.createTextNode("주고받은 선물 추억"),
  );
  document.querySelector(".gift-card-message").textContent =
    GIFT_MEMORY.message;
  document.querySelector(".gift-product-brand").textContent = GIFT_MEMORY.brand;
  document.querySelector(".gift-product-name").textContent =
    GIFT_MEMORY.name + " " + GIFT_MEMORY.detail;
  $("friend-mode").onclick = () => {};
  $("news-mode").disabled = true;
  const settingsProfile = el("div", "settings-profile"),
    selfAvatar = el("div", "profile-img-default");
  selfAvatar.style.background = "#a2d9d6";
  selfAvatar.innerHTML = person;
  const selfCopy = el("div", "settings-self");
  selfCopy.append(
    el("strong", "", K.selfName),
    el("span", "settings-number", "+82 10-1993-1219"),
  );
  settingsProfile.append(
    selfAvatar,
    selfCopy,
    el("span", "settings-manage", "관리"),
  );
  $("settings-view").append(settingsProfile);
  const settingGroups = [
    [
      ["카카오멤버십", "card", ""],
      ["카카오계정", "account", "imkyhiyo@doke.cloud.com"],
      ["패밀리계정", "people", ""],
    ],
    [
      ["개인/보안", "lock", ""],
      ["친구", "person", ""],
      ["채팅", "comment", ""],
      ["알림", "bell", ""],
      ["백업", "backup", ""],
      ["데이터 및 저장공간", "storage", ""],
      ["화면", "sun", ""],
      ["테마", "brush", "시스템 설정 모드"],
      ["이모티콘", "smile", ""],
      ["통화", "phone", ""],
      ["카나나", "circle", ""],
      ["실험실", "flask", ""],
      ["기타", "more", ""],
    ],
    [
      ["공지사항", "notice", ""],
      ["카톡설명서", "guide", ""],
      ["고객센터/운영정책", "help", ""],
      ["앱 관리", "info", "최신 버전"],
    ],
  ];
  const settingsPaths = {
    card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
    account:
      '<circle cx="9" cy="7" r="3.5"/><path d="M2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 4 2"/><circle cx="18" cy="18" r="3"/><path d="M18 15v-4h3"/>',
    people:
      '<circle cx="8" cy="7" r="3.5"/><path d="M1.5 20v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2M16 4a3 3 0 0 1 0 6M17 13a5 5 0 0 1 5 5v2"/>',
    person:
      '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4M12 14v3"/>',
    bell: '<path d="M6 16V9a6 6 0 0 1 12 0v7l2 3H4l2-3ZM10 22h4"/>',
    backup:
      '<path d="M8 18H6a4 4 0 0 1-.4-8 6.5 6.5 0 0 1 12.6-1.5M15 16l3-3 3 3M18 13v8"/>',
    storage:
      '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
    brush:
      '<path d="M9 9V5a3 3 0 0 1 6 0v4h5v12H4V9h5ZM4 16h16M10 16v5M15 16v5"/>',
    smile:
      '<circle cx="12" cy="12" r="9"/><path d="M8 14a4.5 4.5 0 0 0 8 0"/><circle cx="8.5" cy="9" r=".7" fill="currentColor" stroke="none"/><circle cx="15.5" cy="9" r=".7" fill="currentColor" stroke="none"/>',
    circle:
      '<circle cx="12" cy="12" r="9"/><rect x="6" y="6" width="12" height="12" rx="5"/>',
    flask:
      '<path d="M9 3h6M10 3v7L4 19a1.5 1.5 0 0 0 1.2 2h13.6a1.5 1.5 0 0 0 1.2-2l-6-9V3M7 16h10"/>',
    notice: '<path d="M4 9h5l11-5v16L9 15H4V9ZM8 15l2 6h4l-2-5"/>',
    guide:
      '<path d="M12 5C9 3 5 3 2 4v16c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1ZM12 5v16M5 8h4M5 12h4M15 8h4M15 12h4"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9 8a3 3 0 0 1 6 0c0 2-3 2-3 5"/><circle cx="12" cy="17" r=".7" fill="currentColor" stroke="none"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7" r=".7" fill="currentColor" stroke="none"/>',
    phone:
      '<path d="M6 3H3v3c0 8.3 6.7 15 15 15h3v-4l-5-2-2 2a13 13 0 0 1-7-7l2-2-3-5Z"/>',
    comment:
      '<path d="M12 3a9 8 0 0 0-9 8 8 8 0 0 0 3 6l-1 4 5-2h2a9 8 0 0 0 0-16Z"/>',
    more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  };
  settingGroups.forEach((group) => {
    const section = el("div", "settings-group");
    group.forEach(([label, icon, value]) => {
      const row = el("div", "settings-row"),
        image = el("span", "settings-icon");
      image.innerHTML =
        '<svg width="24" height="24" preserveAspectRatio="xMidYMid meet" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        (settingsPaths[icon] || icons[icon]) +
        "</svg>";
      row.append(image, el("span", "settings-label", label));
      if (value) row.append(el("span", "settings-value", value));
      section.append(row);
    });
    $("settings-view").append(section);
  });
  window.gameBack = () => {
    if (!$("gift-page").hidden) {
      closeGift();
      return true;
    }
    if (!$("dowoon-profile").hidden) {
      $("dowoon-profile").hidden = true;
      return true;
    }
    if (!$("self-profile").hidden) {
      $("self-profile").hidden = true;
      return true;
    }
    if (!$("room").hidden) {
      $("room-back").click();
      return true;
    }
    return false;
  };
  document.querySelector("#friends-toggle").childNodes[0].textContent =
    "친구 " + friendNames.length;
  document
    .querySelector("#self-profile")
    .setAttribute("aria-label", K.selfName + " 프로필");
  switchTab("friends");
})();
