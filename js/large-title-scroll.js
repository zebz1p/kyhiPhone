(() => {
  "use strict";
  const installed = new WeakMap();
  let queued = false;
  function install(scroller) {
    const heading = scroller.querySelector("h1:not(.readonly-title)");
    if (!heading) return;
    let content = scroller.firstElementChild;
    if (!content?.classList.contains("large-title-scroll-content")) {
      if (scroller.children.length !== 1 || !content.contains(heading)) {
        content = document.createElement("div");
        while (scroller.firstChild) content.append(scroller.firstChild);
        scroller.append(content);
      }
      content.classList.add("large-title-scroll-content");
      content.style.display = "flow-root";
    }
    let item = installed.get(scroller);
    if (!item) {
      item = {};
      installed.set(scroller, item);
      scroller.addEventListener("scroll", () => update(scroller), {passive:true});
      new ResizeObserver(() => size(scroller)).observe(scroller);
    }
    item.heading = heading;
    item.content = content;
    const header = document.querySelector(scroller.dataset.largeTitleHeader);
    if (header) {
      let label = header.querySelector(scroller.dataset.largeTitleCompact || ".large-title-compact-label");
      if (!label) {
        label = document.createElement("span");
        label.className = "large-title-compact-label";
        header.append(label);
      }
      if (label.textContent !== heading.textContent) label.textContent = heading.textContent;
      label.setAttribute("aria-hidden", "true");
      label.setAttribute("data-pe-frozen", "");
      header.style.position = "relative";
      const leading = header.dataset.titleAlignment === "leading";
      Object.assign(label.style, {
        position:"absolute",left:leading?"76px":"0px",right:leading?"145px":"0px",
        top:"50%",width:"auto",margin:"0",padding:"0",fontSize:"17px",
        fontWeight:"650",lineHeight:"1.25",letterSpacing:"normal",
        textAlign:leading?"left":"center",whiteSpace:"nowrap",overflow:"visible",
        textOverflow:"clip",pointerEvents:"none",zIndex:"4",visibility:"visible",
        transition:"opacity .12s ease, transform .12s ease",
      });
      item.label = label;
    }
    size(scroller);
  }
  function size(scroller) {
    const item = installed.get(scroller);
    if (!item?.heading?.isConnected || !item.content.isConnected || !scroller.clientHeight) return;
    const style = getComputedStyle(scroller);
    const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    const height = Math.ceil(scroller.clientHeight-padding+Math.max(70,item.heading.offsetHeight+30));
    if (item.content.style.minHeight !== height+"px") item.content.style.minHeight=height+"px";
    update(scroller);
  }
  function update(scroller) {
    const item = installed.get(scroller);
    if (!item?.label?.isConnected) return;
    // Identical threshold and small-title reveal to the message inbox.
    const compact = scroller.scrollTop > 45;
    item.label.style.opacity = compact ? "1" : "0";
    item.label.style.transform = compact ? "translateY(-50%)" : "translateY(calc(-50% + 9px))";
  }
  function scan() {
    queued=false;
    document.querySelectorAll("[data-large-title-scroll]").forEach(install);
  }
  new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(scan);}}).observe(document.body,{childList:true,subtree:true});
  window.addEventListener("resize",scan);
  scan();
})();
