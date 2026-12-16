(() => {
  "use strict";
  const C = parent.CHAPTER.card;
  const state = parent.PhoneRuntime.get("card", { scroll: 0 });
  const $ = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bind = (...path) => `data-pe-path="${esc(JSON.stringify(["chapter", "card", ...path]))}"`;
  const paths = {
    back: '<path d="m15 4-8 8 8 8"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    filter: '<path d="M3 4h18M3 11h5M3 18h12m3-4 4 4"/><circle cx="14" cy="10" r="4"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="3" fill="currentColor" stroke="none"/><rect x="6" y="10" width="4" height="4" rx="1" fill="var(--tile)" stroke="none"/>',
    coffee: '<path d="M4 8h12v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm12 2h2a3 3 0 0 1 0 6h-2M3 23h16M8 2v3m4-3v3"/>',
    transport: '<rect x="4" y="2" width="16" height="18" rx="4"/><path d="M4 12h16M7 20v2m10-2v2M8 5h8M8 16h1m6 0h1"/>',
    food: '<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v19M20 22V3c-4 2-5 5-5 10h5"/>',
    store: '<path d="M4 9h16v12H4ZM3 9l2-6h14l2 6M8 3v6m8-6v6M8 21v-7h8v7"/>',
    book: '<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1Zm0 0v15"/>',
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.card}</svg>`;
  $("card-back").innerHTML = icon("back");
  $("card-close").innerHTML = icon("close");
  $("card-filter").innerHTML = icon("filter");
  $("payment-chevron").innerHTML = icon("chevron");
  $("card-to-top").innerHTML = icon("up");
  $("card-back").onclick = $("card-close").onclick = () => parent.nativeExit();
  $("card-to-top").onclick = () => $("card-scroll").scrollTo({ top: 0, behavior: "smooth" });
  function updateTopButton() {
    $("card-to-top").hidden = $("card-scroll").scrollTop < 100;
  }
  function render() {
    $("card-title").textContent = C.title;
    $("card-title").setAttribute("data-pe-path", JSON.stringify(["chapter", "card", "title"]));
    $("payment-details").innerHTML = `<div class="account-row"><dt>납부 계좌</dt><dd><span ${bind("bank")}>${esc(C.bank)}</span><small ${bind("accountNumber")}>${esc(C.accountNumber)}</small></dd></div><div><dt>납부일</dt><dd ${bind("paymentDay")}>${esc(C.paymentDay)}</dd></div>`;
    const items = C.transactions.map((item, index) => ({ item, index, date: item.date || C.date }))
      .sort((a, b) => b.date.localeCompare(a.date) || a.index - b.index);
    $("transaction-date").hidden = true;
    let date = "";
    $("transactions").innerHTML = items.map(({ item, index, date: current }) => {
      const heading = date !== current ? `<p class="transaction-date" ${current === C.date ? bind("date") : bind("transactions", index, "date")}>${esc(current)}</p>` : "";
      date = current;
      return `${heading}<article class="transaction" data-pe-context="card:${esc(item.id)}"><span class="merchant-icon ${esc(item.category)}">${icon(item.category)}</span><div class="transaction-copy"><div class="transaction-main"><span class="merchant" ${bind("transactions", index, "merchant")}>${esc(item.merchant)}</span><span class="amount" data-pe-format="money" ${bind("transactions", index, "amount")}>${Number(item.amount).toLocaleString("ko-KR")} 원</span></div><div class="transaction-meta"><span ${bind("holder")}>${esc(C.holder)}</span> <span ${bind("cardNumber")}>${esc(C.cardNumber)}</span><i aria-hidden="true"></i><span ${bind("cardType")}>${esc(C.cardType)}</span></div></div></article>`;
    }).join("");
    updateTopButton();
  }
  $("card-scroll").addEventListener("scroll", () => { state.scroll = $("card-scroll").scrollTop; updateTopButton(); }, { passive: true });
  parent.addEventListener("phone-content-change", ({ detail }) => {
    if (detail.path[1] === "card") render();
  });
  render();
  $("card-scroll").scrollTop = state.scroll;
  updateTopButton();
})();
