(() => {
  "use strict";
  function createPhoneMail(
    config,
    {
      now = () => new Date(),
      date = "2027-08-25",
      time = "12:19",
      state = null,
    } = {},
  ) {
    state ||= {
      mails: structuredClone(config.mails),
      pending: [],
      order: 0,
      sequence: 0,
    };
    state.pending=[];
    const mails = state.mails,
      listeners = new Set();
    if(!state.mailAutomationRemoved){
      const initialIds=new Set(config.mails.map(mail=>mail.id));
      for(let i=mails.length-1;i>=0;i--){
        const mail=mails[i];
        const oldAutomaticReply=!initialIds.has(mail.id)&&/^mail-\d+-\d+$/.test(mail.id||'')&&mail.fromName==='윤도운'&&Number(mail.arrivalOrder)>0;
        if(mail.folder==='drafts'||oldAutomaticReply)mails.splice(i,1);
      }
      state.mailAutomationRemoved=true;
    }

    const normalize = (value) =>
      String(value || "")
        .trim()
        .toLowerCase()
        .replace(/^imkyhiyo@dbs\.com$/, "kyhi@dbs.com")
        .replace(/^ydwdw@doke\.com$/, "imydwow@doke.cloud.com");
    for (const record of [...mails, ...state.pending]) {
      record.from = normalize(record.from);
      record.to = normalize(record.to);
      for (const key of ["from", "to", "fromName", "toName", "subject", "body", "brand", "preview"]) {
        if (typeof record[key] !== "string") continue;
        record[key] = record[key].replaceAll("CLERVEON", "OOTB")
          .replaceAll("클레르베온", "OOTB").replaceAll("clerveon.com", "ootb.com");
      }
      if (record.body) record.body = record.body
        .replaceAll("imkyhiyo@dbs.com", "kyhi@dbs.com")
        .replaceAll("ydwdw@doke.com", "imydwow@doke.cloud.com");
    }
    const deletedIds = new Set(config.mails.filter((m) => m.deleted).map((m) => m.id));
    for (let i = mails.length - 1; i >= 0; i--) {
      const mail = mails[i];
      const oldPersonalOutgoing = !state.personalOutboxRemoved &&
        ["sent", "drafts"].includes(mail.folder) && mail.from === "imkyhiyo@doke.cloud.com";
      if (mail.deleted || deletedIds.has(mail.id) || oldPersonalOutgoing) mails.splice(i, 1);
    }
    state.personalOutboxRemoved = true;
    const accountFor = (email) =>
      config.accounts.find((a) => normalize(a.email) === normalize(email));
    const uid = () => `mail-${++state.sequence}-${now().getTime()}`;
    const started = now().getTime(),
      baseMinutes = time
        .split(":")
        .map(Number)
        .reduce((h, m) => h * 60 + m);
    const stamp = () => {
      const minutes =
        baseMinutes + Math.floor((now().getTime() - started) / 60000);
      const clock =
        String(Math.floor(minutes / 60) % 24).padStart(2, "0") +
        ":" +
        String(minutes % 60).padStart(2, "0");
      return {
        date: `${date}T${clock}:00+09:00`,
        timeLabel: clock,
        dateLabel: `${date.replaceAll("-", ". ")}. ${clock}`,
      };
    };
    function remove(id) {
      const index = mails.findIndex((m) => m.id === id);
      if (index >= 0) mails.splice(index, 1);
    }
    function emit(reply = null) {
      listeners.forEach((fn) => fn(reply));
    }
    function deliver(message) {
      const from = normalize(message.from),
        to = normalize(message.to),
        sender = accountFor(from),
        receiver = accountFor(to),
        common = { ...message, from, to, arrivalOrder: ++state.order };
      if (sender)
        mails.unshift({
          ...common,
          id: message.id || uid(),
          account: sender.id,
          folder: "sent",
          unread: false,
        });
      if (receiver)
        mails.unshift({
          ...common,
          id: sender ? uid() : message.id || uid(),
          account: receiver.id,
          folder: "inbox",
          unread: true,
        });
    }
    function saveDraft(message) {
      remove(message.id);
      mails.unshift({ ...message, folder: "drafts" });
      emit();
    }
    function send(message) {
      remove(message.id);
      deliver(message);
      emit();
    }

    return {
      mails,
      canOpen(message) {
        return !message.previewOnly && config.contacts.some((contact) =>
          [message.from, message.to].some((email) => normalize(email) === normalize(contact.email)),
        );
      },
      send,
      deliver,
      saveDraft,
      stamp,
      subscribe(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
    };
  }
  globalThis.createPhoneMail = createPhoneMail;
  if (typeof window !== "undefined" && window.CHAPTER)
    window.PhoneMail = createPhoneMail(window.CHAPTER.mail, {
      date: window.CHAPTER.phone.date,
      time: window.CHAPTER.phone.lockTime,
      state: window.PhoneRuntime?.get("mail", {
        mails: window.CHAPTER.mail.mails,
        pending: [],
        order: 0,
        sequence: 0,
      }),
    });
})();
