(() => {
  "use strict";
  window.createUtilityApps = ({
    C,
    S,
    save,
    base,
    esc,
    act,
    homebar,
    icon,
    app,
  }) => {
    const data = window.PhoneRuntime.get("utility", C.utility);
    let entryObserver;
    let folder = 0,
      documentIndex = 0,
      entry = 0;
    const folderSvg = () =>
      '<svg viewBox="0 0 100 80" class="files-folder-icon"><path d="M4 16V9q0-5 5-5h25l8 8h49q6 0 6 6v54H4Z" fill="#46b6de"/><path d="M7 17h86v9H7Z" fill="#fff"/><rect x="3" y="23" width="94" height="53" rx="5" fill="#69cbed"/></svg>';
    const filesHeader = (title, action) =>
      `<header class="files-header"><span class="files-nav"><button ${act(action)} aria-label="뒤로">${icon("back")}</button><button disabled aria-label="앞으로">${icon("back")}</button></span><strong>${esc(title)}</strong><button class="files-more" disabled aria-label="더 보기">•••</button></header><div class="files-search">${icon("search")}<span>검색</span></div>`;
    const filesFooter = () =>
      `<footer class="files-tabs"><span>${icon("calendar")}<small>최근 항목</small></span><span>${icon("person")}<small>공유됨</small></span><span class="selected">${folderSvg()}<small>둘러보기</small></span></footer>`;
    function files() {
      base(
        "file-app",
        `${filesHeader("iCloud Drive", "home")}<div class="scroll files-content"><div class="files-section-title"><strong>폴더</strong><span>간략히 보기</span></div><div class="files-folder-grid">${data.files.map((f, i) => `<button class="files-folder" ${f.disabled ? "disabled" : act("utilityFolder", i)}>${folderSvg()}<strong data-pe-path='${JSON.stringify(["chapter", "utility", "files", i, "name"])}'>${esc(f.name || "새로운 폴더")}</strong><small data-pe-path='${JSON.stringify(["chapter","utility","files",i,"count"])}'>${f.count ?? f.items.length}개의 항목</small></button>`).join("")}</div></div>${filesFooter()}${homebar()}`,
      );
    }
    function openFolder(i) {
      if(data.files[+i]?.disabled)return;
      folder = +i;
      const f = data.files[folder];
      base(
        "file-app",
        `${filesHeader(f.name || "새로운 폴더", "utilityFiles")}<div class="scroll files-content"><div class="files-folder-grid">${f.items.map((item, j) => `<button class="files-folder" ${act("utilityDocument", j)}>${icon("compose")}<strong data-pe-path='${JSON.stringify(["chapter", "utility", "files", folder, "items", j, "name"])}'>${esc(item.name || "새로운 파일")}</strong></button>`).join("")}</div></div>${filesFooter()}${homebar()}`,
      );
    }
    function openDocument(i) {
      documentIndex = +i;
      const item = data.files[folder].items[documentIndex];
      base(
        "file-app",
        `${filesHeader(item.name || "새로운 파일", "utilityCurrentFolder")}<div class="scroll utility-editor"><input aria-label="파일 이름" placeholder="파일 이름" value="${esc(item.name)}"><textarea aria-label="파일 내용" placeholder="내용을 입력하세요">${esc(item.body)}</textarea></div>${homebar()}`,
      );
      app.querySelector("input").oninput = (e) => (item.name = e.target.value);
      app.querySelector("textarea").oninput = (e) =>
        (item.body = e.target.value);
    }
    const diaryHeader = (detail = false) =>
      `<header class="journal-header"><button class="journal-circle" ${act(detail ? "utilityDiary" : "home")} aria-label="뒤로">${icon("back")}</button><span class="journal-small-title">일기</span><div class="journal-tools"><button class="journal-circle" ${act("utilityNewDiary")} aria-label="새로운 일기">${'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5H5v15h15v-8M10 14l1-4L20 1l3 3-9 9-4 1ZM18 3l3 3"/></svg>'}</button></div></header>`;
    function diary() {
      entryObserver?.disconnect();
      base(
        "journal",
        `${diaryHeader()}<div class="scroll journal-list" data-large-title-scroll data-large-title-header=".journal-header" data-large-title-compact=".journal-small-title"><h1>일기</h1><p class="entry-count">${data.diary.length}개의 입력 항목</p><div class="journal-cards">${data.diary.map((item, i) => `<button class="journal-card" ${act("utilityEntry", i)}><div class="journal-preview"><strong data-pe-path='${JSON.stringify(["chapter", "utility", "diary", i, "title"])}'>${esc(item.title || "새로운 일기")}</strong><p data-pe-path='${JSON.stringify(["chapter", "utility", "diary", i, "body"])}'>${esc(item.body)}</p></div><footer><span>${esc(item.date)}</span><span>•••</span></footer></button>`).join("")}</div></div>${homebar()}`,
      );
    }
    function openEntry(i) {
      entryObserver?.disconnect();
      entry = +i;
      const item = data.diary[entry];
      base(
        "journal journal-detail",
        `${diaryHeader(true)}<div class="journal-entry-area"><p class="journal-date">${icon("calendar")}${esc(item.date)}</p><article class="journal-editor"><input aria-label="일기 제목" placeholder="제목" value="${esc(item.title)}"><textarea aria-label="일기 본문" placeholder="글쓰기 시작…">${esc(item.body)}</textarea></article></div>${homebar()}`,
      );
      app.querySelector("input").oninput = (e) => (item.title = e.target.value);
      const body=app.querySelector("textarea");
      const fit=()=>{
        if(!body.isConnected||!body.clientHeight)return;
        let lo=1,hi=17;
        body.style.fontSize=hi+"px";
        if(body.scrollHeight<=body.clientHeight)return;
        for(let n=0;n<12;n++){
          const size=(lo+hi)/2;body.style.fontSize=size+"px";
          if(body.scrollHeight>body.clientHeight)hi=size;else lo=size;
        }
        body.style.fontSize=lo+"px";body.scrollTop=0;
      };
      body.oninput=e=>{item.body=e.target.value;fit();};
      entryObserver=new ResizeObserver(fit);entryObserver.observe(body);
      requestAnimationFrame(fit);
    }
    return {
      open: (id) => (id === "files" ? files() : diary()),
      actions: {
        utilityFiles: files,
        utilityFolder: openFolder,
        utilityCurrentFolder: () => openFolder(folder),
        utilityDocument: openDocument,
        utilityDiary: diary,
        utilityEntry: openEntry,
        utilityNewDiary: () => {
          data.diary.push({ title: "", body: "", date: "2027년 8월 25일" });
          openEntry(data.diary.length - 1);
        },
      },
    };
  };
})();
