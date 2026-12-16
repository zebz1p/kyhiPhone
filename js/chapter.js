(() => {
  "use strict";
  const KEY = "younghyun-personal-phone-v2",
    C = window.CHAPTER,
    app = document.getElementById("app");
  const S = window.PhoneRuntime.get("shell", () => {
    return {
      simDate: C.phone.date,
      stage: 0,
      unlocked: true,
      glass: false,
      activeSeconds: 0,
      flash: false,
    };
  });
  let lockCleanup = null;
  const save = () => window.PhoneRuntime.flush();
  const esc = (x) =>
    String(x).replace(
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
  const ORIGINAL_ICON_FILES = {
    lmd: window.LMD_APP_ICON,
    photos: "imges/original/photos.svg",
    map: "imges/original/map.svg",
    voice: "imges/original/voice.svg",
    calendar: "imges/original/calendar.svg",
    camera: "imges/original/camera.svg",
    files: "imges/original/files.svg",
    weather: "imges/original/weather.svg",
    settings: "imges/original/settings.svg",
    diary: "imges/icon-faces/diary.png",
    gemini: "imges/icon-faces/gemini.svg",
    instagram: "imges/original/instagram.svg",
    delivery: "imges/icon-faces/delivery.svg",
    rail: "imges/icon-faces/rail.svg",
    wavve: "imges/icon-faces/wavve.svg",
  };
  const appIconPath = (key) => ORIGINAL_ICON_FILES[key] || `imges/${key}.svg`;
  const calendarOriginal =
    '<svg class="calendar-original" aria-hidden="true" width="1024px" height="1024px" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">\n    <!-- Generator: Sketch 63.1 (92452) - https://sketch.com -->\n    <title>App Icon / Apple / Calendar /@SVG</title>\n    <desc>Created with Sketch.</desc>\n    <g id="App-Icon-/-Apple-/-Calendar-/" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\n        <rect id="Origin-Color" fill="#FFFFFF" x="0" y="0" width="1024" height="1024"></rect>\n        <g id="Calendar" transform="translate(128.000000, 90.000000)">\n            <text id="29" font-family="SFProDisplay-Thin, SF Pro Display" font-size="678" font-weight="300" fill="#000000">\n                <tspan x="384" y="754" text-anchor="middle">29</tspan>\n            </text>\n            <text id="Friday" font-family="SFProDisplay-Medium, SF Pro Display" font-size="186" font-weight="400" fill="#FF3B30">\n                <tspan x="384" y="177" text-anchor="middle">Friday</tspan>\n            </text>\n        </g>\n    </g>\n</svg>';
  const calendarIcon = (date) =>
    calendarOriginal
      .replace(">29<", ">" + date.day + "<")
      .replace(">Friday<", ">" + date.week + "<");
  const shapes = {
    calendar:
      '<rect x="3" y="5" width="18" height="17" rx="3"/><path d="M7 2v6M17 2v6M3 11h18M7 15h2M12 15h2M7 19h2"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
    person:
      '<circle cx="12" cy="8" r="4"/><path d="M4 23v-3a8 8 0 0 1 16 0v3"/>',
    flash: '<path d="M7 3h10v5l-3 4v9h-4v-9L7 8Z"/><path d="M7 7h10m-5 7v3"/>',
    lock: '<rect x="5" y="10" width="14" height="12" rx="3"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/>',
    compose: '<path d="M12 4H5v16h15v-8M10 14l1-5 9-8 3 3-9 9Z"/>',
    video:
      '<rect x="2" y="6" width="13" height="12" rx="3"/><path d="m15 10 7-4v12l-7-4"/>',
  };
  const icon = (k) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true">${shapes[k] || shapes.person}</svg>`;
  const personSVG = `<svg class="person-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="17" r="9" fill="#fff"/><path d="M6.5 41c.7-12.1 34.3-12.1 35 0A24 24 0 0 1 6.5 41Z" fill="#fff"/></svg>`;
  const avatar = (name = "", story = false) =>
    `<span class="avatar" aria-hidden="true">${story ? "" : name && !/^(?:82\+|\+82|\d)/.test(name) ? esc(name.replace(/^\(/, "").slice(0, 1)) : personSVG}</span>`;
  const storyAvatar = (who) => avatar("", who === "y" || who === "d");
  const act = (name, arg = "") =>
    `data-action="${name}" data-arg="${esc(arg)}"`;
  const homebar = () =>
    `<button class="homebar" ${act("backBottom")} aria-label="뒤로가기"></button>`;
  const back = (action = "home", label = "") =>
    `<button class="back" ${act(action)} aria-label="${label || "뒤로"}">${icon("back")}${label}</button>`;
  const head = (title, action = "home", cls = "") =>
    `<header class="phone-section-header ${cls}">${back(action)}<strong>${title}</strong><span class="tool"></span></header>`;

  function base(cls, html) {
    lockCleanup?.();
    lockCleanup = null;
    app.onpointerdown = null;
    app.onpointerup = null;
    app.className = cls;
    for (const child of [...app.children]) {
      if (child.dataset.keepAlive) {
        child.contentWindow.onPhoneAppHide?.();
        child.hidden = true;
      } else child.remove();
    }
    app.insertAdjacentHTML("beforeend", html);
    app.dataset.editBeat = "";
    if (
      !["home", "lock", "passcode"].includes(cls) &&
      !cls.includes("personal-emergency") &&
      !app.querySelector(".homebar")
    )
      app.insertAdjacentHTML("beforeend", homebar());
    document.getElementById("thought").hidden = true;
  }
  function go(page) {
    save();
    try { history.replaceState(null, "", window.PhoneLocalFile ? "#" + page : page + ".html"); } catch {}
    renderPage(page);
  }
  function messages() {
    nativeApp("message");
  }
  const titles = {
    kakao: "카카오톡",
    memo: "메모",
    diary: "일기",
    mail: "메일",
    browser: "Safari",
    map: "지도",
    files: "파일",
    delivery: "배달의민족",
    taxi: "카카오 T",
    voice: "음성메모",
    gemini: "Gemini",
    instagram: "Instagram",
    rail: "코레일+",
    mybox: "네이버 MYBOX",
    bank: "DB카드",
    wavve: "Wavve",
  };
  let myboxTicket = false;
  window.openMyboxMemory = () => { myboxTicket = true; go("mybox"); };
  function launch(id) {
    if(id === "calendar"){if(!app.children.length)go("home");return;}
    if(id === "mybox"){if(!myboxTicket){if(!app.children.length)go("home");return;}myboxTicket=false;}
    if(id==='taxi'){window.TaxiIncoming.start();return;}
    if(id==='rail'){
      window.showPhoneNotification({app:'mybox',title:'네이버 MYBOX',text:C.mybox.notification,target:'mybox'});
      return;
    }
    S.currentApp = id;
    save();
    if (app.classList.contains("home")) {
      const pager = app.querySelector(".home-pager");
      S.homeReturn = {
        library:
          app.classList.contains("in-library") ||
          !!app.querySelector(".expanded-library,.app-search-screen"),
        folder: app.querySelector(".expanded-library h1")?.textContent || null,
        scroll: app.querySelector(".library-scroll")?.scrollTop || 0,
      };
      save();
    }
    if (id === "map") {
      const voice=window.PhoneRuntime.get("voice",{restored:false,discovered:false,favorite:false,positions:{}});
      voice.discovered=true;
      S.voiceEntry={page:voice.restored?"all":"deleted",id:voice.restored?null:C.utility.voice.find(r=>r.deleted)?.id,play:false};
      save();nativeApp("voice");return;
    }
    if (["diary", "files"].includes(id)) utilities.open(id);
    else if (id === "calendar") personalCalendar();
    else if (id === "settings") settings();
    else if (
      [
        "message",
        "call",
        "camera",
        "photos",
        "weather",
        "delivery",
        "mail",
        "kakao",
        "memo",
        "voice",
        "gemini",
        "lmd",
        "wavve",
        "instagram",
        "browser",
        "bank",
        "mybox",
      ].includes(id)
    )
      nativeApp(id);
    else
      base(
        "",
        `${head(titles[id] || id)}<div class="scroll empty">등록된 내용이 없습니다.</div>${homebar()}`,
      );
  }
  window.nativeExit = () => go("home");
  window.openPhoneApp = (id) => go(id);
  window.openDowoonMessages = (call = false) => {
    S.personalStartFaceTime = call;
    save();
    go("message");
  };
  window.consumePersonalFaceTime = () => {
    const call = !!S.personalStartFaceTime;
    delete S.personalStartFaceTime;
    save();
    return call;
  };
  window.storyDeliveryData = () => C.delivery;
  window.storyDeliveryOrder = () => window.queueDeliveryMessages();
  window.storyWeatherConfig = () => ({ simDate: C.phone.weatherDate });
  function home() {
    S.currentApp = "home";
    save();
    const epilogue = false;
    const apps = [
      ["kakao", "카톡"],
      ["camera", "카메라"],
      ["delivery", "배달의 민족"],
    ];
    const iconName = (route) =>
      ({
        kakao: "kakaotalk",
        taxi: "kakaot",
        memo: "notes",
        call: "phone",
        message: "messages",
        browser: "safari",
      })[route] || route;
    const tile = ([route, label], showLabel = false) =>
      `<div class="home-app-item"><button class="app-icon" ${act("launch", route)} ${window.canOpenPhoneApp(route, S) ? "" : 'disabled aria-disabled="true"'} aria-label="${label}" title="${label}"><span class="app-initial">${route === "calendar" ? `${calendarIcon(date)}` : `<img src="${appIconPath(iconName(route))}" alt="" draggable="false">`}</span></button>${showLabel ? `<span class="expanded-app-label">${label}</span>` : ""}</div>`;
    const groups = [
      [
        "제안",
        [
          ["files", "파일"],
          ["message", "메시지"],
          ["call", "전화"],
          ["memo", "메모"],
        ],
      ],
      [
        "최근 추가된 항목",
        [
          ["gemini", "Gemini"],
          ["rail", "코레일+"],
          ["diary", "일기"],
          ["lmd", "LMD"],
        ],
      ],
      [
        "소셜 미디어",
        [
          ["kakao", "카카오톡"],
          ["instagram", "인스타그램"],
          ["message", "메시지"],
          ["mail", "Mail"],
        ],
      ],
      [
        "유틸리티",
        [
          ["browser", "Safari"],
          ["settings", "설정"],
          ["voice", "음성메모"],
          ["mybox", "MYBOX"],
        ],
      ],
      [
        "생산성",
        [
          ["memo", "메모"],
          ["calendar", "캘린더"],
          ["files", "파일"],
          ["gemini", "Gemini"],
        ],
      ],
      [
        "사진 및 비디오",
        [
          ["photos", "사진"],
          ["camera", "카메라"],
        ],
      ],
      ["라이프스타일", [["diary", "일기"],["lmd", "LMD"]]],
      ["쇼핑 및 음식", [["delivery", "배달의 민족"]]],
      [
        "여행",
        [
          ["map", "지도"],
          ["taxi", "카카오 T"],
          ["rail", "코레일+"],
        ],
      ],
      ["금융", [["bank", "DB카드"]]],
      ["정보", [["weather", "날씨"]]],
      ["엔터테인먼트", [["wavve", "Wavve"]]],
    ];
    const dayNumber = Number(S.simDate.slice(-2));
    const date = {
      month: Number(S.simDate.slice(5, 7)),
      day: dayNumber,
      week:
        "일월화수목금토"[new Date(S.simDate + "T12:00:00Z").getUTCDay()] +
        "요일",
      offset: new Date(S.simDate.slice(0, 8) + "01T12:00:00Z").getUTCDay(),
      days: new Date(
        Date.UTC(
          Number(S.simDate.slice(0, 4)),
          Number(S.simDate.slice(5, 7)),
          0,
        ),
      ).getUTCDate(),
    };
    const calendar = `<button class="widget calendar-widget" disabled aria-disabled="true" aria-label="캘린더"><span class="widget-today"><small>${date.week}</small><strong>${date.day}</strong><em>${date.month}월</em></span><span class="widget-month"><strong>${date.month}월</strong><span class="mini-week">${"일월화수목금토"
      .split("")
      .map((x) => `<i>${x}</i>`)
      .join(
        "",
      )}</span><span class="mini-days">${"<i></i>".repeat(date.offset)}${Array.from({ length: date.days }, (_, i) => `<i class="${i + 1 === date.day ? "today" : ""}">${i + 1}</i>`).join("")}</span></span></button>`;
    base(
      "home" + (epilogue ? " epilogue-home" : ""),
      `${C.media.wallpaper?.home ? `<img class="home-wallpaper" src="${esc(C.media.wallpaper.home)}" alt="" aria-hidden="true" onerror="this.remove()">` : ""}<div class="home-pager"><section class="home-panel"><div class="home-space">${calendar}<div class="app-grid">${apps.map((a) => tile(a)).join("")}</div></div></section>${epilogue ? "" : `<section class="library-panel"><div class="library-search">${icon("search")}<input placeholder="앱 보관함" aria-label="앱 보관함 검색"></div><div class="library-scroll"><div class="library-groups">${groups.map(([label, items], i) => `<section class="library-category" data-folder="${i}" aria-label="${label}"><div class="library-icons">${items.map((a) => tile(a)).join("")}</div><p>${label}</p></section>`).join("")}</div></div></section>`}</div><button class="home-search" disabled aria-label="앱 검색">${icon("search")}<span>검색</span></button><nav class="dock">${[
        ["call", "전화"],
        ["message", "메시지"],
        ["mail", "메일"],
        ["browser", "사파리"],
      ]
        .map((a) => tile(a))
        .join("")}</nav>`,
    );
    const pager = app.querySelector(".home-pager");
    let x,
      y,
      drag = false,
      blockClickUntil = 0;
    const pageTo = (i) =>
      pager.scrollTo({
        left: Math.max(0, Math.min(epilogue ? 0 : 1, i)) * pager.clientWidth,
        behavior: "smooth",
      });
    pager.onpointerdown = (e) => {
      x = e.clientX;
      y = e.clientY;
      drag = false;
    };
    pager.onpointermove = (e) => {
      if (
        x !== undefined &&
        Math.abs(e.clientX - x) > 12 &&
        Math.abs(e.clientX - x) > Math.abs(e.clientY - y) * 1.4
      ) {
        drag = true;
        pager.setPointerCapture(e.pointerId);
      }
    };
    pager.onpointerup = (e) => {
      if (drag && Math.abs(e.clientX - x) > 45) {
        blockClickUntil = performance.now() + 500;
        pageTo(
          Math.round(pager.scrollLeft / pager.clientWidth) +
            (e.clientX < x ? 1 : -1),
        );
      }
      x = undefined;
      drag = false;
    };
    pager.addEventListener(
      "click",
      (e) => {
        if (performance.now() < blockClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true,
    );
    pager.onscroll = () => {
      const isLibrary = pager.scrollLeft > pager.clientWidth / 2;
      app.querySelector(".dock").hidden = isLibrary;
      app.querySelector(".home-search").hidden = isLibrary;
      app.classList.toggle("in-library", isLibrary);
    };
    const allApps = [
      ...new Map(
        groups.flatMap(([, items]) => items).map((a) => [a[0], a]),
      ).values(),
    ];
    const openSearch = () => {
      app.querySelector(".app-search-screen")?.remove();
      app.insertAdjacentHTML(
        "beforeend",
        `<section class="app-search-screen"><div><label>${icon("search")}<input aria-label="앱 찾기" placeholder="검색"></label><button data-action="closeSearch">취소</button></div><div class="app-search-results">${allApps.map((a) => tile(a, true)).join("")}</div></section>`,
      );
      const input = app.querySelector(".app-search-screen input");
      input.focus();
      input.oninput = () =>
        app
          .querySelectorAll(".app-search-results .home-app-item")
          .forEach(
            (item) => (item.hidden = !item.textContent.includes(input.value)),
          );
    };
    window.openAppSearch = openSearch;
    window.openLibraryFolder = (label) => {
      const group = groups.find(([l]) => l === label) || groups[Number(label)];
      if (!group) return;
      app.querySelector(".expanded-library")?.remove();
      app.insertAdjacentHTML(
        "beforeend",
        `<section class="expanded-library"><button class="folder-dismiss" data-action="closeFolder" aria-label="앱 보관함으로"></button><div class="expanded-library-content"><h1>${group[0]}</h1><div class="expanded-library-grid">${group[1].map((a) => tile(a, true)).join("")}</div></div></section>`,
      );
      app.querySelector(".expanded-library-content").onclick = (e) => {
        if (!e.target.closest("[data-action]")) e.stopPropagation();
      };
    };
    app.querySelectorAll(".library-category").forEach((group) =>
      group.addEventListener(
        "click",
        (e) => {
          e.preventDefault();
          e.stopPropagation();
          window.openLibraryFolder(group.dataset.folder);
        },
        true,
      ),
    );
    const libInput = app.querySelector(".library-search input");
    if (libInput)
      libInput.oninput = (e) => {
        const q = e.target.value.trim();
        app.querySelectorAll(".library-category").forEach((group) => {
          let any = false;
          group.querySelectorAll(".home-app-item").forEach((item) => {
            const match = item
              .querySelector("button")
              .getAttribute("aria-label")
              .includes(q);
            item.hidden = !match;
            any ||= match;
          });
          group.hidden = !any;
        });
      };
    if (S.homeReturn?.library) {
      pager.scrollLeft = pager.clientWidth;
      app.classList.add("in-library");
      app.querySelector(".dock").hidden = true;
      app.querySelector(".home-search").hidden = true;
      app.querySelector(".library-scroll").scrollTop = S.homeReturn.scroll || 0;
      if (S.homeReturn.folder) window.openLibraryFolder(S.homeReturn.folder);
    }
  }

  function lockCardProjection(top, height, boundary, previous) {
    const fold = Math.max(
      0,
      Math.min(1, (top + height - boundary) / (height * 0.7)),
    );
    const scale = Math.max(
      0.66,
      Math.min(1 - 0.08 * fold, (previous?.scale ?? 1) - 0.04 * fold),
    );
    const layers = fold > 0 ? (previous?.layers || 0) + 1 : 0;
    const stackedTop =
      (previous?.bottom ?? boundary - 8) +
      (layers <= 3 ? 6 : 0) -
      height * scale;
    return {
      top: top + (stackedTop - top) * fold,
      scale,
      layers,
      folded: fold > 0,
    };
  }
  function lock() {
    const day = C.phone.lockDate;
    const groups = C.lockNotifications;
    const shown = groups;
    const cards = shown
      .map(
        (n, index) =>
          `<div class="lock-note-slot"><article class="lock-note grouped-note ${n.count > 1 ? "has-stack" : ""}" style="--arrival:${index * 90}ms" aria-label="${esc(n.name || "빈 알림 " + (index + 1))}, ${n.count}개 알림">${n.count > 1 ? '<span class="notification-rear rear-one" aria-hidden="true"></span>' : ""}${n.count > 2 ? '<span class="notification-rear rear-two" aria-hidden="true"></span>' : ""}<span class="lock-note-surface" aria-hidden="true"></span><div class="lock-note-body"><div class="lock-note-face ${n.profile ? "contact-face" : ""}">${n.profile ? personSVG : `<img src="${appIconPath(n.app)}" alt="">`}${n.profile ? '<img class="notification-mini-logo" src="imges/kakaotalk.svg" alt="카카오톡">' : ""}${n.count > 1 ? `<span class="notification-count">${n.count}</span>` : ""}</div><div class="copy"><div class="lock-notice-heading"><strong>${esc(n.name.trim())}</strong><small>${n.time}</small></div><p>${esc(n.text.trim())}</p></div></div></article></div>`,
      )
      .join("");
    base(
      "lock",
      `${C.media.wallpaper?.lock ? `<img class="lock-wallpaper" src="${esc(C.media.wallpaper.lock)}" alt="" aria-hidden="true" onerror="this.remove()">` : ""}<div class="lock-scroll"><div class="lock-clock"><p>${day}</p><div class="clock">${C.phone.lockTime}</div></div><section class="lock-notifications" aria-label="알림 센터"><h2>알림 센터</h2>${cards}</section></div><div class="lock-bottom"><button class="flash" ${act("flash")} aria-label="손전등" aria-pressed="${S.flash}">${icon("flash")}</button></div><button class="unlock" ${act("pin")}>위로 쓸어올려서 잠금 해제</button><button class="homebar" ${act("pin")} aria-label="잠금 해제"></button>`,
    );
    // Preserve a real scroll track, then fold cards into rounded layers above the fixed controls.
    const scroll = app.querySelector(".lock-scroll"),
      slots = [...app.querySelectorAll(".lock-note-slot")];
    let frame = 0;
    function layout() {
      frame = 0;
      if (!app.classList.contains("lock")) return;
      const boundary = scroll.getBoundingClientRect().bottom - 28;
      let previous = null;
      slots.forEach((slot, index) => {
        const card = slot.firstElementChild,
          body = card.querySelector(".lock-note-body");
        const h = Math.ceil(body.scrollHeight),
          grouped = card.classList.contains("has-stack");
        slot.style.height = h + (grouped ? 22 : 12) + "px";
        const top = slot.getBoundingClientRect().top,
          p = lockCardProjection(top, h, boundary, previous);
        body.style.clipPath = "none";
        card.style.height = h + "px";
        card.style.transform = `translateY(${p.top - top}px) scale(${p.scale})`;
        card.style.zIndex = String(slots.length - index);
        card.classList.toggle("is-folded", p.folded);
        card.style.visibility = p.layers > 3 ? "hidden" : "visible";
        // Older cards sit behind the preceding card, shrinking toward its horizontal centre.
        const hideTop =
          p.folded && previous
            ? Math.max(0, (previous.top - p.top) / p.scale)
            : 0;
        card.style.clipPath = hideTop
          ? `inset(${hideTop}px -2px -18px -2px round 25px)`
          : "none";
        previous = {
          top: p.top,
          bottom: p.top + h * p.scale + (grouped && !p.folded ? 8 : 0),
          scale: p.scale,
          layers: p.layers,
        };
      });
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(layout);
    };
    scroll.addEventListener("scroll", schedule, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(scroll);
    slots.forEach((slot) =>
      resize.observe(slot.querySelector(".lock-note-body")),
    );
    layout();
    document.fonts?.ready.then(schedule);
    lockCleanup = () => {
      resize.disconnect();
      scroll.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
    let start;
    app.onpointerdown = (e) => {
      if (!e.target.closest(".flash,.lock-scroll")) start = e.clientY;
    };
    app.onpointerup = (e) => {
      if (start !== undefined && start - e.clientY > 45) pin();
      start = undefined;
    };
  }

  function personalCalendar() {
    const date = new Date(Date.UTC(2027, 7, 1));
    base(
      "personal-calendar",
      `${head("2027년 8월")}<div class="scroll"><div class="personal-calendar-heading"><span>수요일</span><strong>25</strong><p>2027년 8월 25일</p></div><div class="personal-month"><div class="personal-week">${"일월화수목금토"
        .split("")
        .map((x) => `<span>${x}</span>`)
        .join(
          "",
        )}</div><div class="personal-days">${"<span></span>".repeat(date.getUTCDay())}${Array.from({ length: 31 }, (_, i) => `<button class="${i === 24 ? "selected" : ""}" data-action="calendarDay" data-arg="${i + 1}">${i + 1}</button>`).join("")}</div></div><p class="personal-no-events">예정된 이벤트 없음</p></div>${homebar()}`,
    );
  }

  let digits = "";
  function showDisabled() {
    app.onpointerdown = null;
    app.onpointerup = null;
    base(
      "personal-disabled",
      `${C.media.wallpaper?.lock ? `<img class="lock-wallpaper" src="${esc(C.media.wallpaper.lock)}" alt="" aria-hidden="true" onerror="this.remove()">` : ""}<div class="personal-disabled-clock"><p>8월 25일 (수)</p><div class="clock">${C.phone.lockTime}</div></div><div class="personal-disabled-message"><h2>강영현(이)가<br>비활성화되었음</h2><p>긴급통화를 시도하십시오.</p></div><div class="personal-disabled-actions"><button data-action="personalEmergency">긴급통화</button><button data-action="personalHome">암호를 잊어버렸습니까?</button></div>`,
    );
  }
  function pin() {
    app.onpointerdown = null;
    app.onpointerup = null;
    if (!S.personalEmergencyComplete) {
      showDisabled();
      return;
    }
    digits = "";
    base(
      "passcode",
      `${C.media.wallpaper?.lock ? `<img class="lock-wallpaper" src="${esc(C.media.wallpaper.lock)}" alt="" aria-hidden="true" onerror="this.remove()">` : ""}${icon("lock")}<h2>암호 입력</h2><div class="dots">${"<i></i>".repeat(4)}</div><div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0].map((n, i) => (n === "" ? "<span></span>" : `<button class="key" ${act("digit", String(n))}><b>${n}</b><small>${["", "ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ"][i] || "&nbsp;"}</small></button>`)).join("")}</div><div class="pass-actions"><button ${act("lock")}>취소</button><button ${act("delete")}>지우기</button></div>`,
    );
  }
  function digit(n) {
    if (digits.length >= 4) return;
    digits += n;
    updateDots();
    if (digits.length === 4) {
      if (digits === C.phone.passcode) {
        S.unlocked = true;
        save();
        go("home");
      } else {
        digits = "";
        showDisabled();
      }
    }
  }
  function personalEmergency() {
    base(
      "native-app personal-emergency",
      `<iframe title="긴급통화" src="emergency-native.html?v=${window.PHONE_BUILD||''}"></iframe>`,
    );
  }
  window.personalEmergencyEnded = () => {
    if (!app.classList.contains("personal-emergency")) return;
    S.personalEmergencyComplete = true;
    save();
    lock();
  };
  window.personalEmergencyCancel = () => {
    if (app.classList.contains("personal-emergency")) showDisabled();
  };
  window.storyPhotoData = () => (C.media.photoLibrary || []).filter(photo => photo.src);

  function updateDots() {
    document
      .querySelectorAll(".dots i")
      .forEach((d, i) => d.classList.toggle("filled", i < digits.length));
  }
  function nativeApp(id) {
    const kept =
      id === "message"
        ? app.querySelector('iframe[data-keep-alive="message"]')
        : null;
    base(
      "native-app native-" +
        id +
        (id === "call-stage" ? " native-callstage" : "") +
        (id === "wavve"
          ? " native-wavve"
          : id === "camera"
            ? " native-camera"
            : id === "weather"
              ? " native-weather"
              : ""),
      `${kept ? "" : `<iframe title="${{ "call-stage": "전화", message: "메시지", mybox: "네이버 MYBOX", bank: "DB카드", browser: "Safari", memo: "메모", photos: "사진", camera: "카메라", instagram: "Instagram", kakao: "카카오톡", mail: "메일", call: "전화", voice: "음성메모", taxi: "택시", gemini: "Gemini", lmd: "LMD", wavve: "웨이브", delivery: "배달의 민족", weather: "날씨" }[id]}" src="${id}-native.html?v=${window.PHONE_BUILD||''}"></iframe>`}${homebar()}`,
    );
    const frame = kept || app.querySelector("iframe:not([hidden])");
    if (id === "message") frame.dataset.keepAlive = "message";
    frame.hidden = false;
    const sync = () => {
      const d = frame.contentDocument;
      if (!d?.body || !frame.isConnected || frame.hidden) return;
      let color;
      if (id === "weather")
        color = app.classList.contains("weather-list-mode")
          ? "rgb(18,20,34)"
          : "rgb(51,68,94)";
      else {
        let el = d.elementFromPoint(2, Math.max(0, frame.clientHeight - 2));
        while (el) {
          const bg = frame.contentWindow.getComputedStyle(el).backgroundColor;
          if (
            bg.startsWith("rgb(") ||
            /^rgba\([^,]+,[^,]+,[^,]+,\s*1\)/.test(bg)
          ) {
            color = bg;
            break;
          }
          el = el.parentElement;
        }
        color ||= "#fff";
      }
      app.style.setProperty("--native-bottom", color);
      const rgb = color.match(/[\d.]+/g)?.map(Number) || [255, 255, 255];
      app.style.setProperty(
        "--homebar-ink",
        rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 > 145
          ? "#000"
          : "#fff",
      );
    };
    if (kept) {
      frame.contentWindow.onPhoneAppShow?.();
      sync();
      return;
    }
    frame.phoneSync = sync;
    frame.addEventListener("load", () => {
      sync();
      const doc = frame.contentDocument;
      if (doc) {
        let pending = false;
        new MutationObserver(() => {
          if (!pending) {
            pending = true;
            requestAnimationFrame(() => {
              pending = false;
              sync();
            });
          }
        }).observe(doc.documentElement, {
          attributes: true,
          childList: true,
          subtree: true,
        });
      }
    });
  }
  const settingsGlyph = (kind) => {
    const paths = {
      airplane:
        '<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5Z" fill="currentColor" stroke="none"/>',
      wifi: '<path d="M3 9a15 15 0 0 1 18 0M6 12.5a10 10 0 0 1 12 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1.3" fill="currentColor" stroke="none"/>',
      bluetooth: '<path d="m7 7 10 10-5 4V3l5 4L7 17"/>',
      cell: '<path d="M12 12v9M8.5 7a6 6 0 0 0 0 8m7-8a6 6 0 0 1 0 8M5 3.5a11 11 0 0 0 0 15m14-15a11 11 0 0 1 0 15"/><circle cx="12" cy="10.5" r="1.5" fill="currentColor" stroke="none"/>',
      hotspot:
        '<g transform="rotate(-42 12 12)"><rect x="2.8" y="8.2" width="12" height="7.6" rx="3.8"/><rect x="9.2" y="8.2" width="12" height="7.6" rx="3.8"/></g>',
      battery:
        '<rect x="2" y="6.5" width="18" height="11" rx="2.5"/><path d="M22 10v4"/><rect x="5" y="9.5" width="12" height="5" rx=".7" fill="currentColor" stroke="none"/>',
      glass:
        '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="m13 3-3 6h4l-5 7h4l-1 5"/>',
      ending:
        '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18M8 3v5m8-5v5"/><path d="m10 11 6 4-6 4Z" stroke-linejoin="round"/>',
      restart: '<path d="M12 3v8M6.4 5.9a8.5 8.5 0 1 0 11.2 0"/>',
    };
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[kind] || paths.restart}</svg>`;
  };
  const settingsRow = (
    kind,
    label,
    detail = "",
    action = "",
    tail = "chevron",
  ) =>
    `<button class="ios-settings-row" ${action ? act(action) : "disabled"}><span class="settings-glyph glyph-${kind}">${settingsGlyph(kind)}</span><span class="settings-row-content"><span>${label}</span>${detail ? `<small>${detail}</small>` : ""}${tail === "toggle" ? '<i class="ios-switch" aria-hidden="true"></i>' : tail === "glass" ? `<i class="ios-switch ${S.glass ? "is-on" : ""}" aria-hidden="true"></i>` : '<i class="settings-chevron" aria-hidden="true">›</i>'}</span></button>`;
  function settings() {
    delete S.endingPreview;
    save();
    base(
      "ios-settings",
      `<header class="ios-settings-top">${back("home")}</header><div class="scroll ios-settings-content" data-large-title-scroll data-large-title-header=".ios-settings-top"><h1>설정</h1><section class="ios-settings-group settings-account-group"><div class="settings-profile"><span class="settings-profile-face">${personSVG}</span><div><strong>강영현</strong><p>Apple 계정, iCloud+ 등</p></div><i class="settings-chevron" aria-hidden="true">›</i></div><button class="settings-family-row" ${act("settingsFamily")}><span class="family-dowoon-avatar" aria-hidden="true">도운</span><span>가족</span><i class="settings-chevron" aria-hidden="true">›</i></button></section><section class="ios-settings-group">${settingsRow("airplane", "에어플레인 모드", "", "", "toggle")}${settingsRow("wifi", "Wi-Fi", "연결되지 않음")}${settingsRow("bluetooth", "Bluetooth", "켬")}${settingsRow("cell", "셀룰러")}${settingsRow("hotspot", "개인용 핫스팟", "끔")}${settingsRow("battery", "배터리")}</section><section class="ios-settings-group game-settings-group">${settingsRow("restart", "재시작", "", "relock")}</section><button class="settings-guide-link" ${act("settingsGuide")}>${esc(C.settings.answerGuide.linkLabel)}</button></div><footer class="settings-search-footer"><div class="settings-search-box">${icon("search")}<span>검색</span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11v2a7 7 0 0 0 14 0v-2M12 20v3m-4 0h8"/></svg></div></footer>`,
    );
  }

  function settingsFamily(){
    const family=C.settings.family;
    const owner=`<span class="family-owner-avatar" aria-hidden="true">${personSVG}</span>`;
    const member=`<span class="family-dowoon-avatar" aria-hidden="true">${esc(family.memberInitials)}</span>`;
    const chevron='<i class="settings-chevron" aria-hidden="true">›</i>';
    const personRow=(name,role,face)=>`<div class="family-member-row">${face}<div class="family-member-copy"><strong>${esc(name)}</strong><small>${esc(role)}</small></div>${chevron}</div>`;
    const glyphs={
      family:'<rect x="4" y="6" width="16" height="15" rx="3"/><path d="M7 3h10M9 1h6"/><circle cx="8.5" cy="11" r="1.4"/><circle cx="15.5" cy="11" r="1.4"/><circle cx="12" cy="15" r="1.35"/><path d="M6.5 17v-1.3a2 2 0 0 1 2-2h.5M17.5 17v-1.3a2 2 0 0 0-2-2H15M9.7 20v-1.4a2.3 2.3 0 0 1 4.6 0V20"/>',
      subscription:'<circle cx="12" cy="13.5" r="7.75"/><path d="M12 9.5v8M8 13.5h8M12 2v3.75M10 2h4"/>',
      purchase:'<path d="M8.5 20V6.7a4.2 4.2 0 0 1 8.4 0c0 2.4-1.9 4.1-4.3 6.5l-1.5 1.5M4 15.5 8.5 20l4.5-4.5"/>',
      location:'<path d="M20.4 3.6 13.8 20.4 10.5 13.5 3.6 10.2 20.4 3.6Z" fill="#fff" stroke="none"/>'
    };
    const vectorIcons={"family":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" style=\"width:100%;height:100%;overflow:hidden\" aria-hidden=\"true\"><rect width=\"64\" height=\"64\" rx=\"15\" fill=\"#7856f4\"/><g fill=\"#e5dcff\"><circle cx=\"22\" cy=\"21\" r=\"6.5\"/><circle cx=\"42\" cy=\"21\" r=\"6.5\"/><path d=\"M11 42v-4a11 11 0 0 1 22 0v4Zm20 0v-4a11 11 0 0 1 22 0v4Z\"/></g><g fill=\"#fff\"><circle cx=\"32\" cy=\"32\" r=\"6\"/><path d=\"M21 51v-4a11 11 0 0 1 22 0v4a2 2 0 0 1-2 2H23a2 2 0 0 1-2-2Z\"/></g></svg>","purchase":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" style=\"width:100%;height:100%;overflow:hidden\" aria-hidden=\"true\"><rect width=\"64\" height=\"64\" rx=\"15\" fill=\"#0abdb0\"/><g fill=\"none\" stroke=\"#fff\" stroke-width=\"3.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"15\" y=\"24\" width=\"34\" height=\"29\" rx=\"5\"/><path d=\"M24 26V18a8 8 0 0 1 16 0v8M24 39h16m-5-5 5 5-5 5\"/></g></svg>"};
    const feature=(title,detail,color,glyph)=>`<div class="family-feature-row"><span class="family-feature-icon" style="background:${vectorIcons[glyph]?'transparent':color}">${vectorIcons[glyph]||`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${glyphs[glyph]}</svg>`}</span><div class="family-feature-copy"><strong>${esc(title)}</strong><small>${esc(detail)}</small></div>${chevron}</div>`;
    const recommended=feature('가족을 위한 추천','모두 설정됨','#7657ff','family');
    const features=feature('구독',family.subscription,'#00c4d7','subscription')+feature('구입 항목 공유',family.purchaseSharing,'#0ac5b6','purchase')+feature('위치 공유',family.locationSharing,'#0799ef','location');
    base("settings-family",`<header class="family-header">${back("settings")}</header><div class="scroll family-content"><section class="family-hero"><div class="family-hero-avatars">${owner}${member}</div><h1>가족</h1></section><section class="family-members">${personRow(family.representative+'(사용자)','가족 대표',owner)}${personRow(family.member,'성인',member)}</section><p class="family-caption">가족 구성원이 접근하고 공유할 수 있는 항목을 확인합니다.</p><section class="family-features family-recommendation">${recommended}</section><section class="family-features">${features}</section><p class="family-privacy">Apple은 구독, 구입 항목 및 위치 공유를 활성화하고 가족 공유 기능을 제공하기 위해 사용자의 Apple 계정과 가족 그룹에 대한 정보를 사용합니다. <span>사용자의 데이터가 어떻게 관리되는지 보기...</span></p></div>`);
  }
  function settingsGuide(){
    const guide=C.settings.answerGuide;
    base("settings-guide",`<header><h1>${esc(guide.title)}</h1></header><article class="guide-content">${esc(guide.body)}</article>`);
  }

  const actions = {
    settings,
    settingsFamily,
    settingsGuide,
    launch,
    home: () => go("home"),
    backBottom: () => {
      if(app.classList.contains("settings-guide")||app.classList.contains("settings-family"))return settings();
      if (app.classList.contains("native-browser")) return go("home");
      const frame = app.querySelector("iframe:not([hidden])");
      if (frame?.contentWindow.gameBack?.()) return;
      go("home");
    },
    closeFolder: () => app.querySelector(".expanded-library")?.remove(),
    closeSearch: () => app.querySelector(".app-search-screen")?.remove(),
    appSearch: () => window.openAppSearch?.(),
    personalEmergency,
    personalHome: () => {
      delete S.homeReturn;
      go("home");
    },
    pin,
    lock,
    digit,
    delete: () => {
      digits = digits.slice(0, -1);
      updateDots();
    },
    flash: () => {
      S.flash = !S.flash;
      save();
      app
        .querySelector(".flash")
        ?.setAttribute("aria-pressed", String(S.flash));
    },
    relock: async () => {
      await window.PhoneRuntime.reset((album) =>
        window.CameraLibrary.clearAlbum(album).catch(() => {}),
      );
      if (window.PhoneLocalFile) window.PhoneLocalFile.restart();
      else location.replace("index.html");
    },
    calendarDay: (day) => {
      const n = Number(day);
      app
        .querySelectorAll(".personal-days button")
        .forEach((b) => b.classList.toggle("selected", +b.textContent === n));
      app.querySelector(".personal-calendar-heading strong").textContent = n;
      app.querySelector(".personal-calendar-heading span").textContent =
        "일월화수목금토"[new Date(Date.UTC(2027, 7, n)).getUTCDay()] + "요일";
      app.querySelector(".personal-calendar-heading p").textContent =
        "2027년 8월 " + n + "일";
    },
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-action]");
    if (b && !b.disabled) actions[b.dataset.action]?.(b.dataset.arg);
  });
  function renderPage(page) {
    S.page = page;
    save();
    if (page === "index") lock();
    else if (page === "home") home();
    else launch(page);
  }
  window.openPersonalThread = (id) => {
    S.personalOpenThread = id;
    save();
    go("message");
  };
  window.consumePersonalThread = () => {
    const id = S.personalOpenThread;
    delete S.personalOpenThread;
    save();
    return id;
  };
  window.storyVoiceData = () => C.utility.voice;
  window.storyCameraConfig = () => ({
    previewVideo: C.media.camera?.video || "",
    previewPoster: C.media.camera?.poster || "",
    albumId: window.PhoneRuntime.photoAlbum,
    simDate: C.phone.date,
    activeSeconds: S.activeSeconds,
  });
  window.storyCameraOpenPhotos = (id) => {
    S.photoSelection = id;
    nativeApp("photos");
  };
  window.consumePhotoSelection = () => {
    const id = S.photoSelection;
    delete S.photoSelection;
    return id;
  };
  window.consumeVoiceEntry = () => {
    const entry = S.voiceEntry;
    delete S.voiceEntry;
    save();
    return entry;
  };
  window.storyNoteConfig = () => ({ notes: [] });
  window.storyMemoPersist = () => {};
  window.memoExit = () => go("home");
  window.storyMemoDone = () => {};
  const utilities = window.createUtilityApps({
    C,
    S,
    save,
    base,
    esc,
    act,
    homebar,
    icon,
    app,
  });
  Object.assign(actions, utilities.actions);
  const requestedPage = (window.PhoneLocalFile && location.hash.slice(1)) || window.PhoneLocalFile?.entryPage ||
    location.pathname.split("/").pop().replace(".html", "") || "index";
  renderPage(
    requestedPage === "home" && S.currentApp && S.currentApp !== "index"
      ? S.currentApp
      : requestedPage,
  );
  window.addEventListener("keydown", (e) => {
    if (!app.classList.contains("passcode")) return;
    if (/^\d$/.test(e.key)) digit(e.key);
    if (e.key === "Backspace") actions.delete();
  });
})();
