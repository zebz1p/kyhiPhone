(() => {
  "use strict";
  function createOrderDeck(
    groups,
    random = Math.random,
    state = { remaining: [] },
  ) {
    let remaining = state.remaining;
    return {
      next() {
        if (!remaining.length) {
          state.remaining = remaining = groups.map((_, i) => i);
          for (let i = remaining.length - 1; i > 0; i--) {
            const j = Math.floor(random() * (i + 1));
            [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
          }
        }
        const index = remaining.pop();
        return { index, lines: [...groups[index]] };
      },
    };
  }
  function createPhoneMessages(config, onReceive = () => {}, persisted = null) {
    const state = persisted || {
      chats: structuredClone(config.personalMessages),
      index: 0,
      phase: "main",
      declineIndex: 0,
      callQueued: false,
    };
    return {
      state,
      receive(text, sourcePath) {
        const chat = state.chats.find((c) => c.id === "dw");
        const message = {
          from: "them",
          text,
          at: config.phone.date + "T" + config.phone.lockTime + ":00",
          sourcePath,
        };
        chat.messages.push(message);
        onReceive({ chatId: chat.id, message });
        return message;
      },
    };
  }
  globalThis.createOrderDeck = createOrderDeck;
  globalThis.createPhoneMessages = createPhoneMessages;
  if (typeof window !== "undefined" && window.CHAPTER)
    window.PhoneMessages = createPhoneMessages(
      window.CHAPTER,
      (detail) =>
        window.dispatchEvent(new CustomEvent("phone-message", { detail })),
      window.PhoneRuntime?.get("messages", {
        chats: window.CHAPTER.personalMessages,
        index: 0,
        phase: "main",
        declineIndex: 0,
        callQueued: false,
      }),
    );
})();
