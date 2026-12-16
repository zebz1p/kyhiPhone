(() => {
  "use strict";
  const state = window.PhoneRuntime.get("delivery", {
    remaining: [],
    pending: [],
  });
  const deck = createOrderDeck(
      window.CHAPTER.delivery.messages,
      Math.random,
      state,
    ),
    pending = state.pending;
  let timer = null;
  const host = document.createElement("aside");
  host.id = "notice-stack";
  host.setAttribute("aria-live", "polite");
  document.body.append(host);
  const notices = window.PhoneRuntime.get("notifications", { active: [] });
  notices.active = notices.active.filter((n) => n.expiresAt > Date.now());
  function showNotice(record, restoring = false) {
    const entry = restoring
      ? record
      : {
          id: Date.now() + "-" + Math.random().toString(36).slice(2),
          expiresAt: Date.now() + 5000,
          ...record,
        };
    if (entry.expiresAt <= Date.now()) return;
    if (!restoring) {
      if(!entry.silent)window.playPhoneNotificationSound?.(entry.app);
      notices.active.unshift(entry);
      while (notices.active.length > 2) {
        const removed = notices.active.pop();
        host.querySelector(`[data-notice-id="${removed.id}"]`)?.remove();
      }
    }
    const button = document.createElement("button");
    button.className = "stack-notice";
    button.dataset.noticeId = entry.id;
    if (entry.path)
      button.dataset.peContext =
        "delivery:" + entry.path[3] + ":" + entry.path[4];
    const appIcon = document.createElement("span");
    appIcon.className = "notice-app-icon";
    const image = document.createElement("img");
    image.src = "imges/" + (entry.app || "messages") + ".svg";
    image.alt = "";
    if(entry.profile){
      appIcon.classList.add('notice-contact-avatar');
      image.src=entry.photo||'imges/default-profile.svg';
      const badge=document.createElement('img');
      badge.className='notice-contact-app';badge.src='imges/'+(entry.app||'kakaotalk')+'.svg';badge.alt='';
      appIcon.append(badge);
    }
    appIcon.append(image);
    const copy = document.createElement("span");
    copy.className = "notice-copy";
    const heading = document.createElement("span");
    heading.className = "notice-title";
    const title = document.createElement("strong"),
      time = document.createElement("small"),
      body = document.createElement("p");
    title.textContent = entry.title;
    time.textContent = "지금";
    body.textContent = entry.text;
    if (entry.path) body.dataset.pePath = JSON.stringify(entry.path);
    heading.append(title, time);
    copy.append(heading, body);
    button.append(appIcon, copy);
    const positions = new Map(
      [...host.children].map((el) => [el, el.getBoundingClientRect().top]),
    );
    host.prepend(button);
    while (host.children.length > 2) host.lastElementChild.remove();
    positions.forEach((top, el) => {
      if (el.isConnected)
        el.animate(
          [
            {
              transform: `translateY(${top - el.getBoundingClientRect().top}px)`,
            },
            { transform: "translateY(0)" },
          ],
          { duration: 260, easing: "ease-out" },
        );
    });
    const forget = () => {
      const index = notices.active.findIndex((n) => n.id === entry.id);
      if (index >= 0) notices.active.splice(index, 1);
    };
    const dismiss = () => {
      forget();
      button.classList.add("leaving");
      setTimeout(() => button.remove(), 280);
    };
    let startY = null,
      dragged = false;
    button.onpointerdown = (e) => {
      startY = e.clientY;
      dragged = false;
    };
    button.onpointerup = (e) => {
      if (startY - e.clientY > 20) {
        dragged = true;
        dismiss();
      }
    };
    button.onclick = () => {
      if (dragged) return;
      button.remove();
      forget();
      if(entry.dismissOnly)return;
      if (entry.target === "message")
        window.openPersonalThread?.(entry.thread || "dw");
      else if(entry.app === "mybox" && entry.target === "mybox") window.openMyboxMemory?.();
      else window.openPhoneApp?.(entry.target || "home");
    };
    setTimeout(dismiss, Math.max(0, entry.expiresAt - Date.now()));
  }
  window.showPhoneNotification = showNotice;
  for (const entry of [...notices.active].reverse()) showNotice(entry, true);
  function show(text, path) {
    showNotice({
      app: "messages",
      dismissOnly: true,
      title: window.CHAPTER.personalMessages.find((c) => c.id === "dw").name,
      text,
      path,
      target: "message",
      thread: "dw",
    });
  }
  function drain() {
    if (timer || !pending.length) return;
    const job = pending[0];
    timer = setTimeout(
      () => {
        timer = null;
        pending.shift();
        show(job.text, job.path);
        drain();
      },
      Math.max(0, job.dueAt - Date.now()),
    );
  }
  window.queueDeliveryMessages = () => {
    const { index, lines } = deck.next();
    let dueAt = Math.max(Date.now(), pending.at(-1)?.dueAt || 0);
    for (const [part, text] of lines.entries())
      pending.push({
        text,
        path: ["chapter", "delivery", "messages", index, part],
        dueAt: (dueAt += part ? 1300 : 450),
      });
    drain();
  };
  drain();
})();
