(() => {
  "use strict";
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = "css/phone-shell.css";
  document.head.append(stylesheet);
  const layer = document.createElement("aside");
  layer.id = "phone-call-layer";
  layer.hidden = true;
  const frame = document.createElement("iframe");
  frame.title = "FaceTime";
  frame.src = "facetime-native.html?v="+(window.PHONE_BUILD||"");
  frame.allow = "autoplay";
  layer.append(frame);
  document.body.append(layer);
  window.syncPhoneFaceTime = (mode) => {
    layer.dataset.mode = mode;
    layer.hidden = mode === "idle";
    window.dispatchEvent(new Event("phone-call-visibility"));
  };
  const ready = new Promise((resolve) =>
    frame.addEventListener("load", resolve, { once: true }),
  );
  window.PhoneCall = {
    ready,
    async incoming(...args) {
      await ready;
      const mode = window.PhoneRuntime.get("facetime", {}).mode;
      if (mode === "active" || mode === "ringing") return;
      frame.contentWindow.showFaceTimeIncoming(...args);
    },
    prime() {
      frame.contentWindow.primeMessageSounds?.();
    },
  };
})();
