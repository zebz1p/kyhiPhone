(() => {
  "use strict";
  const C = parent.CHAPTER,
    root = document.getElementById("app"),
    state = parent.PhoneMessages.state,
    T = C.messageTimings;
  let active = null,
    generation = 0,
    busy = false,
    typing = false,
    arrival = null;
  const timers = new Set();
  function canRun() {
    return (
      active === "dw" &&
      !window.frameElement.hidden &&
      !document.hidden &&
      !parent.document.hidden &&
      parent.document.getElementById("phone-call-layer")?.dataset.mode !==
        "active"
    );
  }
  function later(fn, delay) {
    const token = generation,
      id = setTimeout(() => {
        timers.delete(id);
        if (token === generation && canRun()) fn();
      }, delay);
    timers.add(id);
  }
  const decline = [
    { from: "them", text: "2분 지났어" },
    { from: "me", text: "아 안 될 것 같다 이따 하자" },
    { from: "them", text: "치사해" },
  ];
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
  const avatar = (name) =>
    `<span class="avatar" aria-hidden="true">${name && !/^(?:82\+|\+82|\d)/.test(name) ? esc(name.replace(/^\(/, "").slice(0, 1)) : personSVG}</span>`;
  const current = () => state.chats.find((c) => c.id === active);
  const step = () =>
    state.phase === "main"
      ? C.personalLiveScript[state.index]
      : state.phase === "decline"
        ? decline[state.declineIndex]
        : null;
  function stop() {
    generation++;
    for (const timer of timers) clearTimeout(timer);
    timers.clear();
    busy = false;
    typing = false;
    arrival = null;
  }
  function list() {
    stop();
    active = null;
    state.openThread = null;
    root.dataset.peContext = "message-list";
    root.classList.remove("is-compact");
    root.innerHTML = `<header class="top-bar"><div class="top-side"><button class="pill" id="home" aria-label="홈으로">${icon("back")}</button></div><div class="top-title">메시지</div><div class="top-side right"><button class="pill circle" disabled aria-label="필터">${icon("search")}</button></div></header><main class="scroll-region" id="inbox-scroll"><div class="list-scroll-content"><h1 class="large-title">메시지</h1>${state.chats.map((c) => `<button class="conversation-row" data-chat="${c.id}" data-pe-context="thread:${c.id}">${avatar(c.name)}<span class="row-core"><span class="row-line"><span class="contact-name" data-pe-path='${JSON.stringify(["chapter", "personalMessages", C.personalMessages.findIndex((x) => x.id === c.id), "name"])}'>${esc(c.name)}</span><span class="row-time">${c.messages.at(-1).at.startsWith("2027-08-25") ? "오늘" : c.messages.at(-1).at.startsWith("2027-08-24") ? "어제" : Number(c.messages.at(-1).at.slice(5, 7)) + "월 " + Number(c.messages.at(-1).at.slice(8, 10)) + "일"}</span><svg class="row-chevron" viewBox="0 0 12 18"><path d="m3 2 6 7-6 7"/></svg></span><span class="row-preview">${esc(c.messages.at(-1).text)}</span></span></button>`).join("")}</div></main><footer class="bottom-bar"><div class="search-pill">${icon("search")}<span>검색</span></div></footer>`;
    root.querySelector("#inbox-scroll").onscroll = (e) =>
      root.classList.toggle("is-compact", e.target.scrollTop > 45);
    root.querySelector("#home").onclick = () => parent.nativeExit?.();
    root.querySelectorAll("[data-chat]").forEach(
      (b) =>
        (b.onclick = () => {
          window.primeMessageSounds?.();
          chat(b.dataset.chat);
        }),
    );
  }
  function renderChat() {
    root.classList.remove("is-compact");
    root.dataset.peContext = "message:" + active;
    const c = current(),
      ci = C.personalMessages.findIndex((x) => x.id === active);
    let previous = "";
    root.innerHTML = `<header class="chat-head"><button class="chat-back" id="back" aria-label="메시지 목록으로">${icon("back")}</button><div class="chat-contact">${avatar(c.name)}<span class="chat-contact-name" data-pe-path='${JSON.stringify(["chapter", "personalMessages", ci, "name"])}'>${esc(c.name)}</span></div>${active === "dw" ? `<button class="chat-video" id="start-call" aria-label="윤도운이 FaceTime 영상 통화">${icon("video")}</button>` : `<span class="chat-video">${icon("video")}</span>`}</header><main class="chat-body" id="chat-scroll"><div class="chat-messages"><div class="chat-secure">${c.kind === "imessage" ? "iMessage<br>암호화됨" : "문자 메시지 · SMS"}</div>${c.messages
      .map((m, i) => {
        const date = m.at.slice(0, 10),
          mark =
            date !== previous
              ? `<div class="time-separator">${date.slice(0, 4)}년 ${Number(date.slice(5, 7))}월 ${Number(date.slice(8, 10))}일</div>`
              : "";
        previous = date;
        return (
          mark +
          `<div class="message-row ${m.from === "me" ? "sent" : "received"} tail ${arrival === i ? (m.from === "me" ? "sending" : "receiving") : ""}"><div class="bubble"><span ${m.sourcePath ? `data-pe-path='${JSON.stringify(m.sourcePath)}'` : i < C.personalMessages[ci].messages.length ? `data-pe-path='${JSON.stringify(["chapter", "personalMessages", ci, "messages", i, "text"])}'` : ""}>${esc(m.sourcePath ? (m.sourcePath.slice(1).reduce((value, key) => value?.[key], C) ?? m.text) : m.text)}</span><svg class="bubble-tail" viewBox="0 0 26 22"><path d="M0 0C6.8 -.2 10.7 2 13.4 5.4C15.6 8.2 16.2 11.1 17.8 13.5C19.3 15.8 21 17.2 23 18.6C24.2 19.5 23.6 21 22 20.8C18.7 20.3 15 17.4 11.2 14.5C8.2 12.2 4.6 9.2 0 8.7Z"/></svg></div></div>`
        );
      })
      .join(
        "",
      )}${typing ? `<div class="message-row received typing-row" aria-label="윤도운이 입력 중"><div class="bubble typing-dots"><i></i><i></i><i></i></div></div>` : ""}</div></main><footer class="chat-footer"><span class="chat-plus"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v12M6 12h12"/></svg></span><span class="chat-faux-input">${c.kind === "imessage" ? "iMessage" : "문자 메시지 · SMS"}</span><span class="chat-mic"><svg viewBox="0 0 24 24"><path d="M12 3v18M8.5 8v8M15.5 7v10M5 11v2M19 10v4"/></svg></span></footer>`;
    for (const row of root.querySelectorAll(".message-row")) {
      const next = row.nextElementSibling,
        same =
          next?.classList.contains("message-row") &&
          next.classList.contains(
            row.classList.contains("sent") ? "sent" : "received",
          );
      row.classList.toggle("tail", !same);
    }
    root.querySelector("#back").onclick = list;
    root.querySelector("#start-call")?.addEventListener("click", () => {
      window.primeMessageSounds?.();
      window.showFaceTimeIncoming?.();
    });
    scrollBottom();
    arrival = null;
  }

  function scrollBottom() {
    requestAnimationFrame(() => {
      const el = root.querySelector("#chat-scroll");
      if (el) el.scrollTop = el.scrollHeight;
      const sent = root.querySelector(".message-row.sending .bubble");
      const input = root.querySelector(".chat-faux-input");
      if (sent && input) {
        const from = input.getBoundingClientRect(),
          to = sent.getBoundingClientRect();
        sent.animate(
          [
            {
              transform: `translate(${Math.min(20, from.right - to.right)}px,${from.top - to.top}px) scale(.18,.3)`,
              opacity: 0.3,
            },
            {
              transform: `translate(${Math.min(10, from.right - to.right) * 0.25}px,${(from.top - to.top) * 0.35}px) scale(.72,.84)`,
              opacity: 0.95,
              offset: 0.6,
            },
            { transform: "translate(0,0) scale(1)", opacity: 1 },
          ],
          { duration: T.sent, easing: "cubic-bezier(.2,.6,.25,1)" },
        );
      }
    });
  }
  function append(m) {
    if(m.from === "me")parent.PhoneAudio?.play("messageSent");
    const c = state.chats.find((chat) => chat.id === "dw");
    if (!c) return;
    const sourcePath =
      state.phase === "main"
        ? ["chapter", "personalLiveScript", state.index, "text"]
        : undefined;
    c.messages.push({
      from: m.from,
      text: m.text,
      at: "2027-08-20T21:29:00",
      sourcePath,
    });
    arrival = c.messages.length - 1;
    if (m.from === "them" && (window.frameElement.hidden || active !== "dw"))
      parent.showPhoneNotification?.({
        app: "messages",
        title: c.name,
        text: m.text,
        target: "message",
        thread: c.id,
      });
  }
  function advance() {
    if (state.phase === "main") state.index++;
    else state.declineIndex++;
  }
  function refreshConversation() {
    if (active === "dw") renderChat();
    else if (active === null) list();
  }
  function pump() {
    if (!canRun() || busy) return;
    const next = step();
    if (!next) {
      if (
        state.phase === "main" &&
        (!state.callQueued ||
          !parent.PhoneRuntime.get("facetime", {}).offeredOnce)
      ) {
        state.callQueued = true;
        later(() => window.showFaceTimeIncoming?.(), 1200);
      } else if (state.phase === "decline") state.phase = "done";
      return;
    }
    if (next.from === "me") {
      busy = true;
      later(() => {
        append(next);
        advance();
        refreshConversation();
        later(() => {
          busy = false;
          pump();
        }, T.sent + T.followupDelay);
      }, T.replyPause);
      return;
    }
    busy = true;
    typing = true;
    refreshConversation();
    later(() => {
      typing = false;
      append(next);
      advance();
      refreshConversation();
      later(() => {
        busy = false;
        pump();
      }, T.received + T.replyPause);
    }, T.typing);
  }
  function chat(id) {
    stop();
    active = id;
    state.openThread = id;
    renderChat();
    if (id === "dw" && canRun()) {
      state.liveStarted = true;
      busy = true;
      later(() => {
        busy = false;
        pump();
      }, T.firstReplyDelay);
    }
  }
  parent.addEventListener("phone-facetime-declined", () => {
    if (
      !state.liveStarted ||
      state.phase === "decline" ||
      state.phase === "done"
    )
      return;
    stop();
    state.phase = "decline";
    state.declineIndex = 0;
    pump();
  });
  window.gameBack = () => {
    if (active !== null) {
      list();
      return true;
    }
    return false;
  };
  window.addEventListener("pagehide", () => {
    stop();
  });
  const receive = (event) => {
    if (event.detail.chatId === active) {
      renderChat();
    } else if (active === null) list();
  };
  parent.addEventListener("phone-message", receive);
  window.addEventListener("pagehide", () =>
    parent.removeEventListener("phone-message", receive),
  );
  const requested = parent.consumePersonalThread?.();
  if (requested) {
    chat(requested);
  } else if (parent.consumePersonalFaceTime?.()) {
    chat("dw");
    window.primeMessageSounds?.();
    window.showFaceTimeIncoming?.();
  } else if (state.openThread) chat(state.openThread);
  else list();
  window.onPhoneAppHide = stop;
  window.onPhoneAppShow = () => {
    const requested = parent.consumePersonalThread?.();
    if (requested) return chat(requested);
    if (parent.consumePersonalFaceTime?.()) {
      chat("dw");
      window.showFaceTimeIncoming();
      return;
    }
    if (canRun() && !busy) {
      renderChat();
      pump();
    }
  };
  function visibilityChanged() {
    if (canRun()) window.onPhoneAppShow();
    else stop();
  }
  document.addEventListener("visibilitychange", visibilityChanged);
  parent.document.addEventListener("visibilitychange", visibilityChanged);
  parent.addEventListener("phone-call-visibility", visibilityChanged);
})();
