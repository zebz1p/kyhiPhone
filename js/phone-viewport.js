(() => {
  "use strict";
  // Only the top accessible window reports keyboard viewport changes inside an iframe.
  function bind(element, onResize = () => {}, { anchoredInputs = "" } = {}) {
    const windows = [window];
    try {
      let host = window;
      while (host.parent !== host) {
        void host.parent.document;
        host = host.parent;
        windows.push(host);
      }
    } catch {}
    let frame = 0;
    const hasAnchoredFocus = () => anchoredInputs && document.activeElement?.matches(anchoredInputs);
    function keepPageStill() {
      if (!hasAnchoredFocus()) return;
      // iOS may scroll the iframe's document and its ancestors to reveal a caret.
      // Only the comment list scrolls; the surrounding phone page stays at its origin.
      for (const host of windows) {
        if (host.scrollX || host.scrollY) host.scrollTo(0, 0);
      }
    }
    function focusInput(input) {
      if (!input || document.activeElement === input) return;
      // Safari skips its automatic caret pan while the newly focused input is invisible.
      // The field keeps its layout and is restored on the next paint.
      const opacity = input.style.opacity;
      input.style.opacity = "0";
      input.focus({preventScroll:true});
      requestAnimationFrame(() => { input.style.opacity = opacity; keepPageStill(); });
    }
    function onPointerDown(event) {
      const input = anchoredInputs && event.target.closest(anchoredInputs);
      if (!input || document.activeElement === input) return;
      event.preventDefault();
      focusInput(input);
    }
    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        keepPageStill();
        const host = windows.at(-1);
        const height = Math.min(window.innerHeight, host.visualViewport?.height || host.innerHeight);
        // Keyboard panning is handled by the browser; applying offsetTop again shifts the app twice.
        element.style.height = Math.max(1, height) + "px";
        element.style.top = "0px";
        element.style.bottom = "auto";
        element.classList.toggle("keyboard-open", window.innerHeight - height > 100);
        onResize();
      });
    }
    for (const host of windows) {
      host.visualViewport?.addEventListener("resize", update);
      host.visualViewport?.addEventListener("scroll", update);
      host.addEventListener("resize", update);
      if (anchoredInputs) host.addEventListener("scroll", keepPageStill, {passive:true});
    }
    if (anchoredInputs) element.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", update);
    const stop = () => {
      cancelAnimationFrame(frame);
      for (const host of windows) {
        host.visualViewport?.removeEventListener("resize", update);
        host.visualViewport?.removeEventListener("scroll", update);
        host.removeEventListener("resize", update);
        if (anchoredInputs) host.removeEventListener("scroll", keepPageStill);
      }
      if (anchoredInputs) element.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", update);
    };
    window.addEventListener("pagehide", stop, {once:true});
    update();
    return {update, stop, focusInput};
  }
  window.PhoneViewport = {bind};
})();
