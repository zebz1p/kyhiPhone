(() => {
  "use strict";
  /* 미디어 경로: 아래 URL만 바꾸면 영상·벨소리를 교체할 수 있어요. */
  const FACE_TIME = {...parent.CHAPTER.media.faceTime};
  FACE_TIME.ringtone ||= parent.CHAPTER.media.sounds?.faceTime || "";
  const memory = parent.PhoneRuntime.get("facetime", {
    mode: "idle",
    offeredOnce: false,
    offeredAt: 0,
    startedAt: 0,
    position: 0,
  });
  const $ = (id) => document.getElementById(id);
  const banner = $("ft-mini-call"),
    screen = $("ft-video-call"),
    ring = $("ft-ring");
  const dw = $("ft-dowoon-video"),
    yh = $("ft-yeonghyeon-video");
  let mode = "idle",
    ringTimer = null,
    callTimer = null,
    callStart = 0,
    cameraOff = false,
    soundOff = false,
    speakerOn = true;
  /* 손가락·마우스 드래그: 작은 영현 영상은 현재 화면 안에서만 이동합니다. */
  const pip = $("ft-yeonghyeon-pip");
  let drag = null;
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  function movePip(left, top) {
    const margin = 10;
    const maxX = Math.max(
      margin,
      screen.clientWidth - pip.offsetWidth - margin,
    );
    const maxY = Math.max(
      margin,
      screen.clientHeight - pip.offsetHeight - margin,
    );
    pip.style.left = clamp(left, margin, maxX) + "px";
    pip.style.top = clamp(top, margin, maxY) + "px";
    pip.style.right = "auto";
  }
  function resetPipPosition() {
    pip.style.left = "";
    pip.style.top = "";
    pip.style.right = "15px";
    requestAnimationFrame(() => {
      if (mode !== "active") return;
      movePip(
        screen.clientWidth - pip.offsetWidth - 15,
        screen.clientHeight * 0.44,
      );
    });
  }
  pip.addEventListener("pointerdown", (event) => {
    if (mode !== "active" || event.isPrimary === false) return;
    event.preventDefault();
    const rect = pip.getBoundingClientRect(),
      outer = screen.getBoundingClientRect();
    drag = {
      pointerId: event.pointerId,
      dx: event.clientX - rect.left,
      dy: event.clientY - rect.top,
    };
    pip.classList.add("dragging");
    try {
      pip.setPointerCapture(event.pointerId);
    } catch (_) {}
  });
  pip.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const outer = screen.getBoundingClientRect();
    movePip(
      event.clientX - outer.left - drag.dx,
      event.clientY - outer.top - drag.dy,
    );
  });
  function finishDrag(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    drag = null;
    pip.classList.remove("dragging");
    try {
      pip.releasePointerCapture(event.pointerId);
    } catch (_) {}
  }
  pip.addEventListener("pointerup", finishDrag);
  pip.addEventListener("pointercancel", finishDrag);
  window.addEventListener("resize", () => {
    if (mode === "active" && pip.style.left) {
      movePip(parseFloat(pip.style.left), parseFloat(pip.style.top));
    }
  });

  function stopRing() {
    clearTimeout(ringTimer);
    ringTimer = null;
    ring.pause();
    try {
      ring.currentTime = 0;
    } catch (_) {}
  }
  function hideBanner() {
    banner.classList.remove("visible");
    banner.hidden = true;
  }
  function stopVideos() {
    for (const video of [dw, yh]) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
  }
  function resetFaceTime(keepRecord = false) {
    if (keepRecord !== true) memory.mode = "idle";
    stopRing();
    clearInterval(callTimer);
    callTimer = null;
    hideBanner();
    screen.hidden = true;
    stopVideos();
    $("ft-video-play").hidden = true;
    mode = "idle";
    parent.syncPhoneFaceTime?.("idle");
    $("ft-homebar").hidden = true;
    $("ft-mute").setAttribute("aria-pressed", "false");
    $("ft-speaker").setAttribute("aria-pressed", "true");
    $("ft-camera").setAttribute("aria-pressed", "false");
    $("ft-mute-label").textContent = "소리 끔";
    $("ft-camera-label").textContent = "카메라";
    $("ft-camera-off").hidden = true;
    yh.hidden = false;
    pip.classList.remove("dragging");
    drag = null;
  }
  function showFaceTimeIncoming(resume = false) {
    resetFaceTime(true);
    memory.mode = "ringing";
    memory.offeredOnce = true;
    if (resume !== true) memory.offeredAt = Date.now();
    mode = "ringing";
    memory.minimized = false;
    $("ft-decline").setAttribute("aria-label", "거절");
    $("ft-accept").setAttribute("aria-label", "받기");
    parent.syncPhoneFaceTime?.("ringing");
    banner.querySelector(".ft-mini-type").textContent = "FaceTime 영상 통화";
    banner.hidden = false;
    requestAnimationFrame(() => banner.classList.add("visible"));
    if (FACE_TIME.ringtone) ring.src = FACE_TIME.ringtone;
    ring.loop = true;
    ring.volume = 0.28;
    ring.muted = false;
    try {
      const task = ring.play();
      if (task && task.catch)
        task.catch(() => {
          /* 자동 소리 재생이 막혀도 알림은 표시 */
        });
    } catch (_) {}
    ringTimer = setTimeout(
      () => {
        if (mode === "ringing") resetFaceTime();
      },
      Math.max(0, FACE_TIME.ringMilliseconds - (Date.now() - memory.offeredAt)),
    );
  }
  window.showFaceTimeIncoming = showFaceTimeIncoming;
  function updateClock() {
    const seconds = Math.max(0, Math.floor((Date.now() - callStart) / 1000));
    memory.position = dw.currentTime || 0;
    if (memory.minimized)
      banner.querySelector(".ft-mini-type").textContent =
        "통화 중 · " +
        String(Math.floor(seconds / 60)).padStart(2, "0") +
        ":" +
        String(seconds % 60).padStart(2, "0");
    $("ft-call-duration").textContent =
      "FaceTime 영상 통화 · " +
      String(Math.floor(seconds / 60)).padStart(2, "0") +
      ":" +
      String(seconds % 60).padStart(2, "0");
  }
  function matchYeonghyeonDuration() {
    if (
      mode !== "active" ||
      !Number.isFinite(dw.duration) ||
      !Number.isFinite(yh.duration) ||
      dw.duration <= 0 ||
      yh.duration <= 0
    )
      return;
    const rate = Math.min(1, yh.duration / dw.duration);
    yh.playbackRate = rate;
    const position = Math.min(dw.currentTime * rate, yh.duration);
    if (Math.abs(yh.currentTime - position) > 0.3) yh.currentTime = position;
  }
  for (const video of [dw, yh]) {
    video.addEventListener("loadedmetadata", matchYeonghyeonDuration);
    video.addEventListener("durationchange", matchYeonghyeonDuration);
  }
  async function playVideos() {
    if (!FACE_TIME.dowoon && !FACE_TIME.yeonghyeon) {
      $("ft-video-play").hidden = true;
      return;
    }
    // 브라우저 정책상 볼륨 재생은 사용자가 '받기'를 누른 뒤에 시도합니다.
    const results = await Promise.allSettled([dw.play(), yh.play()]);
    $("ft-video-play").hidden = !results.some((x) => x.status === "rejected");
  }
  function acceptCall() {
    if (mode !== "ringing") return;
    const resuming = memory.mode === "active";
    memory.mode = "active";
    stopRing();
    hideBanner();
    mode = "active";
    screen.hidden = false;
    memory.minimized = false;
    parent.syncPhoneFaceTime?.("active");
    $("ft-homebar").hidden = false;
    if (FACE_TIME.dowoon) dw.src = FACE_TIME.dowoon;
    if (FACE_TIME.yeonghyeon) yh.src = FACE_TIME.yeonghyeon;
    dw.muted = false;
    dw.volume = 0.64;
    yh.muted = true;
    yh.volume = 0;
    soundOff = false;
    cameraOff = false;
    speakerOn = true;
    resetPipPosition();
    callStart = resuming && memory.startedAt ? memory.startedAt : Date.now();
    memory.startedAt = callStart;
    if (resuming && memory.position)
      dw.addEventListener(
        "loadedmetadata",
        () => {
          dw.currentTime = Math.min(
            memory.position,
            dw.duration || memory.position,
          );
        },
        { once: true },
      );
    updateClock();
    callTimer = setInterval(updateClock, 1000);
    playVideos();
  }

  $("ft-decline").addEventListener("click", () => {
    const declined = mode === "ringing";
    resetFaceTime();
    if (declined)
      parent.dispatchEvent(new CustomEvent("phone-facetime-declined"));
  });
  $("ft-accept").addEventListener("click", () => {
    if (mode !== "active") return acceptCall();
    memory.minimized = false;
    hideBanner();
    screen.hidden = false;
    parent.syncPhoneFaceTime?.("active");
    $("ft-homebar").hidden = false;
  });
  function minimize() {
    memory.minimized = true;
    $("ft-decline").setAttribute("aria-label", "통화 종료");
    $("ft-accept").setAttribute("aria-label", "통화 화면 열기");
    screen.hidden = true;
    banner.hidden = false;
    banner.classList.add("visible");
    $("ft-homebar").hidden = true;
    parent.syncPhoneFaceTime?.("minimized");
    updateClock();
  }
  $("ft-homebar").onclick = () => {
    minimize();
    parent.nativeExit?.();
  };
  $("ft-end").addEventListener("click", resetFaceTime);
  // 도운이 영상이 끝나면 반복하지 않고 FaceTime 통화를 자동 종료합니다.
  dw.addEventListener("ended", () => {
    if (mode === "active") resetFaceTime();
  });
  $("ft-video-play").addEventListener("click", playVideos);
  $("ft-speaker").addEventListener("click", () => {
    if (mode !== "active") return;
    speakerOn = !speakerOn;
    $("ft-speaker").setAttribute("aria-pressed", String(speakerOn));
    try {
      dw.volume = speakerOn ? 0.64 : 0.33;
    } catch (_) {}
  });
  $("ft-mute").addEventListener("click", () => {
    if (mode !== "active") return;
    soundOff = !soundOff;
    dw.muted = soundOff;
    $("ft-mute").setAttribute("aria-pressed", String(soundOff));
    $("ft-mute-label").textContent = soundOff ? "소리 켬" : "소리 끔";
  });
  $("ft-camera").addEventListener("click", () => {
    if (mode !== "active") return;
    cameraOff = !cameraOff;
    yh.hidden = cameraOff;
    $("ft-camera-off").hidden = !cameraOff;
    $("ft-camera").setAttribute("aria-pressed", String(cameraOff));
    $("ft-camera-label").textContent = cameraOff ? "카메라 켬" : "카메라";
  });
  window.addEventListener("pagehide", () => resetFaceTime(true));
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) window.resumeEmbeddedFaceTime?.();
  });

  /* iOS 자동 재생 허용 범위 안에서, 도운이 대화방을 탭할 때 오디오 재생 가능 상태를 준비. */
  if (FACE_TIME.ringtone) {
    ring.src = FACE_TIME.ringtone;
    ring.preload = "auto";
    ring.load();
  }
  let soundsPrimed = false;
  function silentPrime(el, volume) {
    try {
      el.muted = false;
      el.volume = 0.001;
      const task = el.play();
      if (task && typeof task.then === "function")
        task
          .then(() => {
            if (el === ring && mode === "ringing") return;
            el.pause();
            try {
              el.currentTime = 0;
            } catch (_) {}
            el.volume = volume;
          })
          .catch(() => {
            el.volume = volume;
          });
      else {
        el.pause();
        el.volume = volume;
      }
    } catch (_) {
      el.volume = volume;
    }
  }
  window.primeMessageSounds = function () {
    if (soundsPrimed) return;
    soundsPrimed = true;
    silentPrime(ring, 0.28);
  };

  window.resumeEmbeddedFaceTime = () => {
    if (memory.mode === "active") {
      const wasMinimized = memory.minimized;
      mode = "ringing";
      acceptCall();
      if (wasMinimized) minimize();
    } else if (memory.mode === "ringing") {
      if (Date.now() - memory.offeredAt < FACE_TIME.ringMilliseconds)
        showFaceTimeIncoming(true);
      else memory.mode = "idle";
    }
  };
  window.resumeEmbeddedFaceTime();
})();
