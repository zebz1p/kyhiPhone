(() => {
  "use strict";
  const PATHS = {
    back: "m15 4-8 8 8 8",
    chevron: "m9 5 7 7-7 7",
    inbox: "M3 10 7 4h10l4 6v10H3ZM3 11h5l2 4h4l2-4h5",
    all: "M3 10 7 4h10l4 6v10H3ZM3 11h5l2 4h4l2-4h5M3 16h5l2 3h4l2-3h5",
    drafts: "M5 3h9l5 5v13H5ZM14 3v6h5",
    sent: "m3 10 19-8-8 20-3-9Zm8 3L22 2",
    junk: "M3 5h18v3H3ZM5 8l2 13h10l2-13M9 11l6 6m0-6-6 6",
    trash: "M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
    clip: "m9 15 8-8a3 3 0 0 0-4-4L4 12a5 5 0 0 0 7 7l9-9M7 14l8-8",
    compose: "M13 5H5v15h15v-8M10 14l1-4L20 1l3 3-9 9ZM18 3l3 3",
    search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0m-2 5 6 6",
    mic: "M9 4a3 3 0 0 1 6 0v8a3 3 0 0 1-6 0ZM6 10v2a6 6 0 0 0 12 0v-2M12 18v4m-4 0h8",
    filter: "M3 6h18M6 12h12m-9 6h6",
    up: "m5 15 7-7 7 7",
    down: "m5 9 7 7 7-7",
    folder: "M3 5h6l2 3h10v13H3Z",
    reply: "m10 5-8 7 8 7v-5c7 0 9 2 12 6-1-9-5-12-12-12Z",
    close: "m5 5 14 14M19 5 5 19",
    send: "M12 21V3m-7 7 7-7 7 7",
  };
  const icon = (name, cls = "") =>
    `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[name] || PATHS.inbox}"/></svg>`;
  const esc = (s) =>
    String(s ?? "").replace(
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
  const $ = (id) => document.getElementById(id),
    copy = (x) => JSON.parse(JSON.stringify(x));
  const ACCOUNTS = parent.CHAPTER.mail.accounts,
    INITIAL_MAILS = parent.CHAPTER.mail.mails;
  const FOLDERS = [
    ["inbox", "받은 편지함"],
    ["drafts", "임시 저장"],
    ["sent", "보낸 편지함"],
    ["junk", "정크"],
    ["trash", "휴지통"],
  ];
  const session = parent.PhoneMail;
  let mails = session.mails;
  const persist = () => parent.PhoneRuntime.flush();
  let view = "boxes",
    scope = null,
    selected = null,
    boxScroll = 0,
    listScroll = 0,
    opened = new Set(),
    draftId = null,
    composeReturnFocus = null;
  // 주소 비교는 대소문자를 구분하지 않습니다. 이전 파일의 clould 오타도 같은 계정으로 받습니다.
  function normalizeEmail(value) {
    const raw = String(value || "").trim();
    const address = raw.match(/<([^<>]+)>/)?.[1] || raw;
    return address
      .toLowerCase()
      .replace(/^imkyhiyo@doke\.clould\.com$/, "imkyhiyo@doke.cloud.com")
      .replace(/^imkyhiyo@dbs\.com$/, "kyhi@dbs.com")
      .replace(/^ydwdw@doke\.com$/, "imydwow@doke.cloud.com");
  }
  function accountForEmail(value) {
    const email = normalizeEmail(value);
    return ACCOUNTS.find((a) => normalizeEmail(a.email) === email);
  }
  function contactFor(value, name = "") {
    const email = normalizeEmail(value),
      account = accountForEmail(email);
    if (account) return { name: account.name, email: account.email };
    const contact = parent.CHAPTER.mail.contacts.find(
      (x) => normalizeEmail(x.email) === email,
    );
    if (contact) return contact;
    const known = [...INITIAL_MAILS, ...mails].find(
      (m) =>
        normalizeEmail(m.from) === email &&
        m.fromName &&
        !m.fromName.includes("@"),
    );
    const cleanName = String(name || "")
      .replace(/\s*[<(（].*?[>)）]\s*$/, "")
      .trim();
    return {
      name:
        cleanName && !cleanName.includes("@")
          ? cleanName
          : known?.fromName ||
            (email.includes("@")
              ? email.split("@")[0] || email.split("@")[1]
              : String(value || "")) ||
            "이름 없음",
      email: email.includes("@") ? email : "",
    };
  }
  function mailContact(m, recipient = false) {
    return recipient
      ? contactFor(m.to, m.toName)
      : contactFor(m.from, m.fromName);
  }
  function contactLines(m, recipient = false) {
    const c = mailContact(m, recipient);
    return `<details class="mail-contact${recipient ? " recipient" : " sender"}"><summary>${recipient ? "받는 사람" : "보낸 사람"}: <span class="blue contact-name" ${binding(m, recipient ? "toName" : "fromName")}>${esc(c.name)}</span>${icon("chevron", "contact-chevron")}</summary>${c.email ? `<div class="date contact-email" ${binding(m, recipient ? "to" : "from")}>${esc(c.email.toLowerCase())}</div>` : ""}</details>`;
  }
  // 한 번의 발송으로 발신 계정의 보낸 편지함과 수신 계정의 받은 편지함을 함께 기록합니다.
  function deliverMail(message) {
    session.deliver(message);
  }
  parent.PhoneRuntime.forms(
    document,
    "mail",
    () => view + ":" + (selected?.id || selected || "new"),
  );
  const isOutgoing = (m) => ["sent", "drafts"].includes(m.folder);
  function nextMailOrder() {
    return Math.max(0, ...mails.map((m) => Number(m.arrivalOrder) || 0)) + 1;
  }
  function filtered() {
    return mails
      .filter(
        (m) =>
          (!scope?.account || m.account === scope.account) &&
          (scope?.folder === "attachments"
            ? (m.attachments || []).length
            : m.folder === scope?.folder),
      )
      .sort(
        (a, b) =>
          (Number(b.arrivalOrder) || 0) - (Number(a.arrivalOrder) || 0) ||
          new Date(b.date) - new Date(a.date),
      );
  }
  function title() {
    return view === "boxes" ? "메일상자" : scope.title;
  }
  function subtitle() {
    return scope?.account
      ? `${ACCOUNTS.find((a) => a.id === scope.account).email} · 지금 업데이트됨`
      : "지금 업데이트됨";
  }
  function inertButton(html, cls = "circle", label = "") {
    return `<button type="button" class="${cls}" disabled aria-label="${label}">${html}</button>`;
  }
  function header() {
    $("header").classList.toggle("mail-list-header", view === "list");
    let left =
      view === "boxes"
        ? `<button class="pill back" onclick="parent.nativeExit()" aria-label="홈으로">${icon("back")}</button>`
        : `<button class="pill back" id="back" aria-label="뒤로">${icon("back")}</button>`;
    $("header").innerHTML =
      left +
      (view === "detail"
        ? ""
        : `<div class="compact"><strong>${esc(title())}</strong><small>지금 업데이트됨</small></div>`) +
      `<div class="bar-right">${view === "detail" ? inertButton(icon("up") + icon("down"), "pill", "이전·다음 메일") : inertButton(view === "boxes" ? "편집" : "선택", "pill") + (view === "list" && scope.folder === "inbox" ? inertButton("•••", "circle", "더 보기") : "")}</div>`;
    if ($("back"))
      $("back").onclick = () => {
        if (view === "detail") {
          view = "list";
          render(listScroll);
        } else {
          view = "boxes";
          render(boxScroll);
        }
      };
  }
  function footer() {
    const f = $("footer");
    f.className = "footer" + (view === "boxes" ? " home" : "");
    f.innerHTML =
      view === "boxes"
        ? `<button type="button" class="circle" data-footer-write aria-label="메일 작성">${icon("compose")}</button>`
        : view === "detail"
          ? `<div class="tools">${["trash", "folder", "reply"].map((k) => inertButton(icon(k), "", k)).join("")}</div>` +
            `<button type="button" class="circle" data-footer-write aria-label="메일 작성">${icon("compose")}</button>`
          : inertButton(icon("filter"), "circle", "필터") +
            `<div class="search" aria-disabled="true">${icon("search")}검색${icon("mic")}</div>` +
            `<button type="button" class="circle" data-footer-write aria-label="메일 작성">${icon("compose")}</button>`;
  }
  function folderRow(label, folder, account = null, symbol = folder) {
    const count = mails.filter(
      (m) =>
        (!account || m.account === account) &&
        (folder === "attachments"
          ? (m.attachments || []).length > 0
          : m.folder === folder),
    ).length;
    return `<button class="folder" data-folder="${folder}" data-account="${account || ""}" data-title="${label}">${icon(symbol)}<span class="folder-main">${label}<span class="count">${count}</span>${icon("chevron", "chev")}</span></button>`;
  }
  function boxes() {
    return `<div class="content"><h1>메일상자</h1><p class="subtitle">지금 업데이트됨</p><div class="group">${folderRow("모든 받은 편지함", "inbox", null, "all")}${folderRow("모든 보낸 메시지", "sent")}${folderRow("모든 휴지통", "trash")}${folderRow("모든 정크", "junk")}</div>${ACCOUNTS.map((a) => `<button class="account" data-toggle="${a.id}" aria-expanded="${opened.has(a.id)}"><span>${esc(a.email)}</span>${icon("chevron", "chev")}</button><div class="group" ${opened.has(a.id) ? "" : "hidden"}>${FOLDERS.map(([f, label]) => folderRow(label, f, a.id)).join("")}</div>`).join("")}</div>`;
  }
  function avatar(m) {
    return m.avatar
      ? `<div class="avatar"><img src="${esc(m.avatar)}" alt=""></div>`
      : m.iconText
        ? `<div class="avatar" style="background:${/^#[0-9a-f]{3,8}$/i.test(m.color) ? m.color : "#8ca9d3"}">${esc(m.iconText)}</div>`
        : '<div class="avatar person"><svg viewBox="0 0 44 44"><circle cx="22" cy="16" r="8"/><path d="M7 35c2-9 28-9 30 0-8 9-22 9-30 0"/></svg></div>';
  }
  function list() {
    return `<div class="content"><h1>${esc(title())}</h1><p class="subtitle">${esc(subtitle())}</p><div class="mail-list">${
      filtered()
        .map(
          (m) =>
            `<button class="mail-row" data-mail="${esc(m.id)}" data-pe-context="mail:${esc(m.id)}" ${session.canOpen(m) ? "" : "disabled"}>${avatar(m)}<div class="row-body"><div class="row-top"><span class="row-from" ${binding(m, isOutgoing(m) ? "toName" : "fromName")}>${esc(mailContact(m, isOutgoing(m)).name)}</span><span class="row-time">${esc(m.timeLabel)}</span>${icon("chevron", "chev")}</div><div class="row-subject" ${binding(m, "subject")}>${esc(m.subject || "제목 없음")}</div><div class="row-preview">${esc(preview(m))}</div></div></button>`,
        )
        .join("") || '<div class="empty">메일 없음</div>'
    }</div></div>`;
  }
  const binding = (m, key) => {
    const index = INITIAL_MAILS.findIndex((seed) => seed.id === m.id);
    return index < 0 ? "" : `data-pe-path="${esc(JSON.stringify(["chapter", "mail", "mails", index, key]))}"`;
  };
  const fullDate = (value) => {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "long", day: "numeric", weekday: "long", hour: "numeric", minute: "2-digit" }).format(d);
  };
  const preview = (m) => String(m.body || "")
    .split(/-----Original Message-----/i)[0].replace(/[─━]{2,}/g, " ").replace(/\s+/g, " ").trim();
  function bodySections(text) {
    return String(text || "").split(/\n\s*\n/).filter((p) => p.trim()).map((paragraph) => {
      const lines = paragraph.split("\n").filter((line) => !/^[─━]{3,}$/.test(line.trim()));
      let heading = "";
      if (/^\[.+\]$/.test(lines[0] || "")) heading = `<h3>${esc(lines.shift().slice(1, -1))}</h3>`;
      if (!lines.length) return heading;
      if (lines.every((line) => /^([^:：]{1,24})\s*[:：]\s*(.+)$/.test(line)))
        return heading + `<dl class="letter-facts">${lines.map((line) => {
          const [, label, value] = line.match(/^([^:：]{1,24})\s*[:：]\s*(.+)$/);
          return `<div><dt>${esc(label.trim())}</dt><dd>${esc(value)}</dd></div>`;
        }).join("")}</dl>`;
      if (lines.every((line) => /^[·•-]\s*/.test(line)))
        return heading + `<ul>${lines.map((line) => `<li>${esc(line.replace(/^[·•-]\s*/, ""))}</li>`).join("")}</ul>`;
      return heading + `<p>${lines.map(esc).join("<br>")}</p>`;
    }).join("");
  }
  function correspondence(m) {
    if (m.template === "plain")
      return `<div class="mail-body" data-pe-edit-value="${esc(m.body)}" ${binding(m, "body")}>${esc(m.body)}</div>`;
    const [body, ...quoted] = String(m.body || "").split(/-----Original Message-----/i);
    const content = `<div class="letter-copy" data-pe-edit-value="${esc(m.body)}" ${binding(m, "body")}>${bodySections(body)}${quoted.length ? `<blockquote><div class="quoted-label">이전 메시지</div>${bodySections(quoted.join("\n"))}</blockquote>` : ""}</div>`;
    if (m.template !== "notice") return `<section class="correspondence">${content}</section>`;
    return `<section class="mail-letter ${m.brand === "DBS" ? "recruitment-letter" : "reservation-letter"}"><header class="letter-brand"><strong ${binding(m, "brand")}>${esc(m.brand)}</strong><span ${binding(m, "department")}>${esc(m.department)}</span></header><div class="letter-main"><h2 ${binding(m, "heading")}>${esc(m.heading)}</h2>${content}</div><footer class="letter-footer">${esc(m.brand)} · ${esc(m.department)}<br>이 메일은 ${esc(mailContact(m, true).email)} 주소로 발송되었습니다.</footer></section>`;
  }
  function designedMail(m) {
    if (["plain", "letter", "notice"].includes(m.template)) return correspondence(m);
    if (m.template === "potion")
      return `<section class="campaign potion"><div class="campaign-brand">MOONLIGHT SECRET <small>PRIVATE COLLECTION</small></div><div class="campaign-hero"><div class="eyebrow">ONLY TONIGHT · SPECIAL OFFER</div><div class="potion-symbol">☾</div><h2>그 사람의 마음,<br>당신에게 머물도록.</h2><p>사랑하는 사람을 내 사람으로 만드는<br>마법 묘약, 러브 드롭.</p></div><div class="campaign-body"><span class="offer-label">보름달 한정 에디션</span><h3>망설이는 동안, 운명은 지나갑니다.</h3><p>수백 년 전해 내려온 비밀 레시피와 보름달의 기운을 한 병에 담았습니다. 눈이 마주치는 순간 시작되는 특별한 변화!</p><div class="offer-price"><del>129,000원</del><strong>오늘만 39,900원</strong></div><button disabled>나만의 사랑 주문하기</button></div><div class="campaign-footer">(광고) 문라이트 시크릿<br>수신 거부 · 고객센터</div></section>`;
    if (m.template === "books")
      return `<section class="campaign books"><div class="campaign-brand">DB <span>북스</span><small>당신의 취향을 읽습니다</small></div><div class="campaign-body"><div class="eyebrow">FAVORITES · NEW RELEASE</div><h2>좋아하는 이야기가<br>한 권 더 늘었어요.</h2><p>강영현 님, 즐겨찾는 <b>강아지</b> 카테고리의<br>새 책을 가장 먼저 만나보세요.</p><div class="book-display"><div class="book-cover"><span>함께 산다는 것에 대하여</span><strong>눈치 없는<br>강아지와<br>함께 사는 법</strong><div>●ᴥ●</div><small>DB BOOKS</small></div></div><span class="offer-label">NEW · 강아지</span><h3>눈치 없는 강아지와 함께 사는 법</h3><p>눈치는 조금 없어도 사랑은 넘치는 우리 집 강아지.<br>서로 다른 언어로 마음을 전하는 둘의 다정한 동거 안내서.</p><button disabled>신간 자세히 보기</button><p class="fineprint">즐겨찾는 카테고리 설정에 따라 보내드리는 신간 안내입니다.</p></div><div class="campaign-footer">DB 북스 · 취향에 맞는 책을 만나는 곳<br>알림 설정 · 수신 거부</div></section>`;
    return `<section class="campaign apple"><div class="campaign-brand">Apple <small>계정 보안 알림</small></div><div class="campaign-body"><h2>새로운 기기에서<br>계정에 로그인했습니다.</h2><p>강영현 님, 안녕하세요.</p><p>회원님의 Apple 계정이 새로운 환경에서 로그인에 사용되었습니다.</p><dl class="device-info"><dt>Apple 계정</dt><dd>${esc(m.to)}</dd><dt>기기</dt><dd>윤도운의 iPhone</dd><dt>로그인 일시</dt><dd>${esc(fullDate(m.date))} (대한민국 표준시)</dd></dl><p>본인이 윤도운의 iPhone에서 로그인하셨다면 별도의 조치가 필요하지 않습니다.</p><p>본인이 로그인한 것이 아니라면 계정 정보를 확인하고 비밀번호를 변경해 주세요.</p><button disabled>Apple 계정 확인하기</button></div><div class="campaign-footer">이 메일은 계정 보안을 위한 발신 전용 안내입니다.<br>Apple 계정 지원 · 개인정보 처리방침</div></section>`;
  }
  function detail() {
    const m = mails.find((x) => x.id === selected);
    return `<div class="detail-content" data-pe-context="mail:${esc(m.id)}"><div class="sender-card">${avatar(m)}<div class="sender-meta">${contactLines(m)}${contactLines(m, true)}<div class="date mail-date" ${binding(m, "dateLabel")}>${esc(m.dateLabel || fullDate(m.date))}</div></div></div><h1 class="detail-subject" ${binding(m, "subject")}>${esc(m.subject || "제목 없음")}</h1>${m.template ? designedMail(m) : correspondence(m)}${m.attachments?.length ? `<div class="attachments">첨부 파일<br>${m.attachments.map(esc).join("<br>")}</div>` : ""}<div class="detail-actions"><button class="write-inline" data-reply>${icon("reply")}답장</button></div></div>`;
  }
  parent.addEventListener("phone-content-change", ({ detail }) => {
    const [root, app, collection, index, key] = detail.path;
    if (root !== "chapter" || app !== "mail" || collection !== "mails") return;
    const seed = INITIAL_MAILS[index];
    const current = mails.find((m) => m.id === seed?.id);
    if (!current) return;
    current[key] = detail.value;
    render($("scroll").scrollTop);
  });
  function updateCompactTitle() {
    if (view === "detail") return;
    const compact = document.querySelector(".compact");
    const heading = $("scroll").querySelector("h1");
    if (!compact || !heading) return;
    const collapsed = heading.getBoundingClientRect().bottom <= $("header").getBoundingClientRect().bottom;
    compact.hidden = !collapsed;
    compact.style.opacity = collapsed ? "1" : "0";
    compact.style.transform = "none";
  }
  function render(scroll = 0) {
    $("app").style.background = view === "boxes" ? "#f2f2f7" : "#fff";
    header();
    footer();
    $("scroll").innerHTML =
      view === "boxes" ? boxes() : view === "list" ? list() : detail();
    $("scroll").scrollTop = scroll;
    updateCompactTitle();
  }
  $("scroll").addEventListener("scroll", updateCompactTitle, { passive: true });
  $("scroll").addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-toggle]"),
      row = e.target.closest("[data-folder]"),
      mail = e.target.closest("[data-mail]");
    if (toggle) {
      const y = $("scroll").scrollTop,
        id = toggle.dataset.toggle;
      opened.has(id) ? opened.delete(id) : opened.add(id);
      render(y);
    } else if (row) {
      boxScroll = $("scroll").scrollTop;
      scope = {
        account: row.dataset.account || null,
        folder: row.dataset.folder,
        title: row.dataset.title,
      };
      view = "list";
      render();
    } else if (mail) {
      const m = mails.find((x) => x.id === mail.dataset.mail);
      if (!session.canOpen(m)) return;
      if (m.folder === "drafts") {
        openCompose(m);
        return;
      }
      listScroll = $("scroll").scrollTop;
      selected = m.id;
      m.unread = false;
      persist();
      view = "detail";
      render();
    } else if (e.target.closest("[data-write]")) openCompose();
    else if (e.target.closest("[data-reply]")) {
      const m = mails.find((x) => x.id === selected);
      openCompose({
        account: m.account,
        to: m.from,
        subject: m.subject.startsWith("Re:") ? m.subject : "Re: " + m.subject,
        body: "\n\n나의 iPhone에서 보냄",
      });
    }
  });
  function openCompose(draft) {
    draftId = draft?.folder === "drafts" ? draft.id : null;
    composeReturnFocus = document.activeElement;
    const a =
      accountForEmail(draft?.from)?.id ||
      draft?.account ||
      scope?.account ||
      ACCOUNTS[0].id;
    $("compose").innerHTML =
      `<section class="sheet" role="dialog" aria-modal="true" aria-label="메일 작성"><div class="handle"></div><div class="compose-head"><button class="circle" id="close-compose" aria-label="닫고 임시 저장">${icon("close")}</button><button class="circle send" id="send-mail" aria-label="메일 보내기">${icon("send")}</button></div><form class="compose-scroll" id="compose-form"><h1>${draftId ? "임시 저장" : "새로운 메시지"}</h1><div class="field"><label for="to">받는 사람:</label><input id="to" type="email" required value="${esc(draft?.to ? normalizeEmail(draft.to) : "")}" autocomplete="off" autocapitalize="none" spellcheck="false"></div><div class="field"><label for="from">보낸 사람:</label><select id="from">${ACCOUNTS.map((x) => `<option value="${x.id}" ${x.id === a ? "selected" : ""}>${esc(x.email.toLowerCase())}</option>`).join("")}</select></div><div class="field"><label for="subject">제목:</label><input id="subject" value="${esc(draft?.subject || "")}"></div><textarea class="compose-body" id="body" aria-label="메일 내용">${esc(draft?.body ?? "\n\n나의 iPhone에서 보냄")}</textarea><div class="compose-error" id="compose-error" role="alert"></div><div class="draft-actions"><button type="button" id="save-draft">임시 저장</button><button type="button" id="discard">작성 취소</button></div></form></section>`;
    $("compose").hidden = false;
    $("app").inert = true;
    fitComposeBody();
    $("body").addEventListener("input", fitComposeBody);
    $("to").addEventListener("input", () => {
      $("to").value = $("to").value.toLowerCase();
    });
    $("to").focus();
    $("close-compose").onclick = saveDraft;
    $("save-draft").onclick = saveDraft;
    $("discard").onclick = closeCompose;
    $("send-mail").onclick = sendMail;
    $("compose-form").onsubmit = (e) => {
      e.preventDefault();
      sendMail();
    };
  }
  function fitComposeBody() {
    const body = $("body");
    if (!body || $("compose").hidden) return;
    body.style.height = "auto";
    body.style.height = Math.max(220, body.scrollHeight + 2) + "px";
  }
  window.addEventListener("resize", fitComposeBody);
  function fields() {
    return {
      account: $("from").value,
      to: normalizeEmail($("to").value),
      subject: $("subject").value.trim(),
      body: $("body").value,
      replyKey: mails.find((m) => m.id === draftId)?.replyKey,
    };
  }
  function closeCompose() {
    $("compose").hidden = true;
    $("app").inert = false;
    if (composeReturnFocus?.isConnected) composeReturnFocus.focus();
    draftId = null;
  }
  function stamp() {
    return session.stamp();
  }
  function uid() {
    return "mail-" + Date.now() + "-" + Math.random().toString(36).slice(2, 9);
  }
  function outgoing(f, folder) {
    const a = ACCOUNTS.find((x) => x.id === f.account);
    return {
      ...f,
      id: draftId || uid(),
      folder,
      fromName: a.name,
      from: a.email,
      unread: false,
      ...stamp(),
    };
  }
  function saveDraft() {
    const m = outgoing(fields(), "drafts");
    session.saveDraft(m);
    closeCompose();
    render($("scroll").scrollTop);
    notify("임시 저장되었습니다");
  }
  function sendMail() {
    if ($("compose").hidden) return;
    if (!$("to").checkValidity()) {
      $("compose-error").textContent = "받는 사람의 메일 주소를 확인해 주세요.";
      return;
    }
    session.send(outgoing(fields(), "sent"));
    closeCompose();
    render($("scroll").scrollTop);
  }
  let toastTimer;
  function notify(text) {
    $("toast").textContent = text;
    $("toast").hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($("toast").hidden = true), 2500);
  }
  document.addEventListener("keydown", (e) => {
    if (!$("compose").hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        saveDraft();
      }
      if (e.key === "Tab") {
        const items = [
            ...$("compose").querySelectorAll("button,input,select,textarea"),
          ],
          first = items[0],
          last = items.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });
  // 내부 화면 이동은 history를 쌓지 않습니다. 브라우저 뒤로가기는 이전 HTML로 이동합니다.
  render();

  $("footer").addEventListener("click", (e) => {
    if (e.target.closest("[data-footer-write]")) openCompose();
  });

  const unsubscribe = session.subscribe((reply) => {
    mails = session.mails;
    if ($("compose").hidden) render($("scroll").scrollTop);
  });
  window.addEventListener("pagehide", unsubscribe);
  window.gameBack = () => {
    if (!$("compose").hidden) {
      saveDraft();
      return true;
    }
    if (view === "detail") {
      view = "list";
      render(listScroll);
      return true;
    }
    if (view === "list") {
      view = "boxes";
      render(boxScroll);
      return true;
    }
    return false;
  };
})();
