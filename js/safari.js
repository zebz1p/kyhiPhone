(() => {
  "use strict";
  const config = parent.CHAPTER.safari;
  const state = parent.PhoneRuntime.get("safari", {
    title: config.title, body: config.body, postedAt: null,
    answers: [], votes: {}, view: "compose", commentDraft: "", addedComments: [],
  });
  state.answers = state.answers.filter((a) => config.answers.some((c) => c.id === a.id))
    .map((a) => ({ ...a, ...config.answers.find((c) => c.id === a.id) }));
  state.addedComments ||= [];
  state.commentDraft ||= "";
  const $ = (id) => document.getElementById(id), jobs = [];
  const escape = (value) => String(value ?? "").replace(/[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const symbol = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
  const binding = (...path) => `data-pe-path="${escape(JSON.stringify(["chapter", "safari", ...path]))}"`;
  function fitFields() {
    const title = $("titleInput"), body = $("bodyInput");
    title.style.height = "auto";
    title.style.height = Math.max(88, title.scrollHeight) + "px";
    body.style.height = "auto";
    const available = body.parentElement.clientHeight - parseFloat(getComputedStyle(body.parentElement).paddingTop);
    body.style.height = Math.max(240, available, body.scrollHeight + 2) + "px";
  }
  function updateGuide() {
    $("guide").hidden = !!state.body;
    fitFields();
  }
  function renderAnswers() {
    $("answerCount").textContent = state.answers.length;
    $("views").textContent = state.answers.length ? String(config.views || 1) : "0";
    $("emptyAnswer").hidden = !!state.answers.length;
    $("toTop").hidden = state.view !== "post" || !state.answers.length;
    $("answer-list").innerHTML = state.answers.map((answer, index) =>
      `<article class="answer" data-pe-context="kin-answer:${escape(answer.id)}"><div class="answer-profile"><div class="avatar-a">A</div><div><div class="answer-name">${escape(answer.name)} 답변</div><div class="answer-date" ${binding("answers", index, "date")}>${escape(answer.date || config.date)}</div></div><button class="icon-btn more" aria-label="답변 더보기">${symbol("more")}</button></div><p class="answer-body" ${binding("answers", index, "text")}>${escape(answer.text)}</p><div class="answer-actions"><button class="icon-btn muted-fill vote ${state.votes[answer.id] === "up" ? "voted" : ""}" data-vote="up" data-id="${escape(answer.id)}" aria-label="답변 추천" aria-pressed="${state.votes[answer.id] === "up"}">${symbol("thumb")}</button><button class="icon-btn muted-fill vote ${state.votes[answer.id] === "down" ? "voted" : ""}" data-vote="down" data-id="${escape(answer.id)}" aria-label="답변 비추천" aria-pressed="${state.votes[answer.id] === "down"}"><svg style="transform:rotate(180deg)" aria-hidden="true"><use href="#thumb"/></svg></button><button class="comment-count" data-open-comments aria-label="댓글 ${config.commentCount}개">${symbol("comment")}<span>${config.commentCount}</span></button></div></article>`
    ).join("");
  }
  function renderComments() {
    const comments = [...config.comments, ...state.addedComments].reverse();
    $("commentsCount").textContent = comments.length;
    $("commentsTotal").textContent = comments.length + " / " + comments.length;
    $("commentsList").innerHTML = comments.map((comment) => {
      const index = config.comments.findIndex((c) => c.id === comment.id);
      return `<article class="kin-comment" data-pe-context="kin-comment:${escape(comment.id)}"><div class="kin-comment-meta"><strong>${escape(comment.author)}</strong><time>${escape(comment.date)}</time><span class="comment-report">${comment.author === "비공개" ? "삭제" : "신고"}</span></div><p ${index >= 0 ? binding("comments", index, "text") : ""}>${escape(comment.text)}</p></article>`;
    }).join("");
    $("commentInput").value = state.commentDraft;
  }
  function render() {
    const composing = state.view === "compose", commenting = state.view === "comments";
    $("compose").hidden = !composing;
    $("posted").hidden = composing || commenting;
    $("commentsView").hidden = !commenting;
    $("nav").hidden = composing || commenting;
    $("titleInput").value = state.title;
    $("bodyInput").value = state.body;
    $("postedTitle").textContent = state.title;
    $("postedBody").textContent = state.body;
    $("posted").querySelector(".user").textContent = config.author;
    $("posted").querySelector(".date").textContent = config.date;
    updateGuide(); renderAnswers();
    if (commenting) renderComments();
    window.dispatchEvent(new CustomEvent("safari-view-change", {detail:state.view}));
  }
  function scheduleAnswers() {
    jobs.splice(0).forEach(clearTimeout);
    if (!state.postedAt) return;
    for (const answer of config.answers) {
      if (state.answers.some((saved) => saved.id === answer.id)) continue;
      jobs.push(setTimeout(() => {
        if (state.answers.some((saved) => saved.id === answer.id)) return;
        state.answers.push(answer); renderAnswers();
      }, Math.max(0, state.postedAt + answer.delay - Date.now())));
    }
  }
  $("titleInput").oninput = (event) => { state.title = event.target.value; updateGuide(); };
  $("bodyInput").oninput = (event) => { state.body = event.target.value; updateGuide(); };
  $("send").onclick = () => {
    if (!state.title.trim()) return $("titleInput").focus();
    if (!state.body.trim()) return $("bodyInput").focus();
    if (!state.postedAt) state.postedAt = Date.now();
    state.view = "post"; document.activeElement?.blur(); render(); scheduleAnswers(); $("scroll").scrollTop = 0;
  };
  $("closeCompose").onclick = () => { state.title = ""; state.body = ""; render(); };
  $("answer-list").onclick = (event) => {
    if (event.target.closest("[data-open-comments]")) {
      state.postScroll = $("scroll").scrollTop; state.view = "comments"; render(); $("scroll").scrollTop = 0; return;
    }
    const button = event.target.closest("[data-vote]");
    if (!button) return;
    const { id, vote } = button.dataset;
    state.votes[id] = state.votes[id] === vote ? null : vote; renderAnswers();
  };
  function closeComments() { state.view = "post"; render(); $("scroll").scrollTop = state.postScroll || 0; }
  $("closeComments").onclick = closeComments;
  $("browserBack").onclick = closeComments;
  $("writeComment").onclick = () => $("commentInput").focus();
  $("commentInput").oninput = (event) => { state.commentDraft = event.target.value; };
  $("commentForm").onsubmit = (event) => {
    event.preventDefault(); const text = state.commentDraft.trim(); if (!text) return;
    state.addedComments.push({ id: "own-" + Date.now(), author: config.author, text, date: parent.CHAPTER.phone.date.slice(2).replaceAll("-", ".") + ". " + parent.CHAPTER.phone.lockTime });
    state.commentDraft = ""; renderComments(); $("commentsList").scrollTop = 0;
  };
  $("toTop").onclick = () => $("scroll").scrollTo({ top: 0, behavior: "smooth" });
  window.gameBack = () => { if (state.view !== "comments") return false; closeComments(); return true; };
  parent.addEventListener("phone-content-change", ({ detail }) => {
    if (detail.path[1] !== "safari") return;
    if (detail.path[2] === "title" || detail.path[2] === "body") state[detail.path[2]] = detail.value;
    state.answers = state.answers.map((a) => ({ ...a, ...config.answers.find((c) => c.id === a.id) }));
    render();
  });
  window.addEventListener("safari-refresh", () => { render(); scheduleAnswers(); });
  window.addEventListener("resize", fitFields);
  window.addEventListener("pagehide", () => jobs.forEach(clearTimeout));
  render(); scheduleAnswers();
})();
