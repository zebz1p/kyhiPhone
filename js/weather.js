(async () => {
  "use strict";
  const model = window.WeatherModel,
    root = document.querySelector("#weather");
  const data = parent.CHAPTER.weather;
  const saved = parent.PhoneRuntime.get("weather", {
    cityId: "seoul",
    view: "detail",
    fahrenheit: false,
  });
  let cityId = saved.cityId,
    view = saved.view,
    mode = "temp",
    fahrenheit = saved.fahrenheit,
    config = parent.storyWeatherConfig?.() || { simDate: "2026-08-25" };
  const svg = (p) => `<svg viewBox="0 0 28 28" aria-hidden="true">${p}</svg>`;
  const glyph = {
    list: svg(
      '<path d="M10 6h15M10 14h15M10 22h15"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="14" r="1" fill="currentColor"/><circle cx="4" cy="22" r="1" fill="currentColor"/>',
    ),
    map: svg('<path d="m3 6 7-3 8 4 7-3v19l-7 3-8-4-7 3ZM10 3v19m8-15v19"/>'),
    location: svg('<path d="m6 12 17-7-7 18-2-9Z" fill="currentColor"/>'),
    drop: svg(
      '<path d="M14 3C12 8 7 13 7 18a7 7 0 0 0 14 0c0-5-5-10-7-15Z" fill="currentColor" stroke="none"/>',
    ),
    wind: svg(
      '<path d="M3 10h15a4 4 0 1 0-4-4M3 15h20a3 3 0 1 1-3 3M4 20h8a3 3 0 1 1-3 3"/>',
    ),
    search: svg('<circle cx="12" cy="12" r="8"/><path d="m18 18 7 7"/>'),
    mic: svg(
      '<rect x="10" y="2" width="8" height="16" rx="4"/><path d="M6 13v2a8 8 0 0 0 16 0v-2M14 23v3m-5 0h10"/>',
    ),
    clock: svg('<circle cx="14" cy="14" r="11"/><path d="M14 6v8H8"/>'),
  };
  function symbol(condition, night = false) {
    const cloud =
      '<path class="cloud" d="M8 22h14a5 5 0 0 0 .7-9.9A7 7 0 0 0 9.4 10 6 6 0 0 0 8 22Z"/>';
    const sun =
      '<g class="sun"><circle cx="11" cy="10" r="4"/><path d="M11 2v2m0 12v2M3 10h2m12 0h2M5 4l2 2m8 8 2 2M5 16l2-2m8-8 2-2"/></g>';
    const moon =
      '<path class="moon" d="M19 2a8 8 0 1 0 7 11A8 8 0 0 1 19 2Z"/>';
    return svg(
      condition === "snow"
        ? '<g transform="translate(0 -4)">' +
            cloud +
            '</g><g fill="#fff" stroke="none"><circle cx="9" cy="24" r="1.4"/><circle cx="16" cy="22" r="1.4"/><circle cx="22" cy="25" r="1.4"/></g>'
        : condition === "rain"
          ? '<g transform="translate(0 -3)">' +
            cloud +
            '</g><path class="rain-line" d="m10 22-2 4m8-4-2 4m8-4-2 4"/>'
          : condition === "clear"
            ? night
              ? moon
              : sun
            : condition === "cloudy"
              ? cloud
              : (night ? moon : sun) + cloud,
    );
  }
  const t = (n) => Math.round(fahrenheit ? (n * 9) / 5 + 32 : n) + "°";
  const description = (r) =>
    r.condition === "snow"
      ? "눈"
      : r.condition === "rain"
        ? "비"
        : r.condition === "clear"
          ? "맑음"
          : r.condition === "cloudy"
            ? "구름 많음"
            : "구름 조금";
  const state = (id) => model.city(data, config, id),
    select = (id) => {
      cityId = id;
      view = "detail";
      mode = "temp";
      render();
    };
  function footer() {
    return `<footer class="weather-footer"><button disabled aria-label="날씨 지도">${glyph.map}</button><div class="city-dots"><button data-city="seoul" class="${cityId === "seoul" ? "selected" : ""}" aria-label="나의 위치 묘현동">${glyph.location}</button></div><button data-action="list" aria-label="도시 목록">${glyph.list}</button></footer>`;
  }
  function render() {
    Object.assign(saved, { cityId, view, fahrenheit });
    parent.document
      .querySelector(".native-weather")
      ?.classList.toggle("weather-list-mode", view !== "detail");
    document.body.classList.remove("scrolled");
    const s = state(cityId);
    if (!s) {
      root.innerHTML =
        '<div class="weather-info">이 날짜의 날씨 자료가 없습니다.</div>';
      return;
    }
    document.body.className =
      view === "detail"
        ? (s.night ? "night" : "") + (s.condition === "rain" ? " rain" : "")
        : "list";
    if (view === "list") {
      root.innerHTML = `<header class="weather-list-header"><h1>날씨</h1><button class="weather-more" data-action="units" aria-label="날씨 옵션"><svg class="system-more-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg></button></header><section class="city-list">${[
        "seoul",
      ]
        .map((id) => {
          const c = state(id);
          if (!c) return "";
          return `<button class="city-card ${c.night ? "city-night" : ""} ${c.condition === "rain" ? "city-rain" : ""}" data-city="${id}"><span class="city-copy"><b>${c.name}</b><small>${id === "seoul" ? "나의 위치" : c.time}</small><span class="city-condition">${description(c)}</span></span><span class="city-temp">${t(c.temp)}</span><span class="city-summary"><strong>최고:${t(c.high)} &nbsp;최저:${t(c.low)}</strong></span></button>`;
        })
        .join(
          "",
        )}<span class="data-more">날씨 데이터 및 지도 데이터에 관하여 더 알아보기</span></section><footer class="weather-search"><div>${glyph.search}<span>도시 또는 공항 검색</span>${glyph.mic}</div></footer>`;
    } else {
      const min = Math.min(...s.days.map((r) => r.low)),
        max = Math.max(...s.days.map((r) => r.high)),
        range = max - min || 1;
      root.innerHTML = `<div class="weather-sticky"><strong>${s.name}</strong><span>${t(s.temp)} | ${description(s)}</span></div><div class="weather-scroll"><header class="weather-hero">${cityId === "seoul" ? "<small>나의 위치</small>" : ""}<h1>${s.name}</h1><div class="hero-temp">${t(s.temp)}</div><div class="hero-condition">${description(s)}</div><div class="hero-range">최고:${t(s.high)} &nbsp;최저:${t(s.low)}</div></header><section class="weather-card"><div class="weather-card-head"><div><strong>기상 상태</strong><small>${mode === "temp" ? "온도(°" + (fahrenheit ? "F" : "C") + ")" : mode === "rain" ? "강수량(mm)" : "바람(m/s)"}</small></div><div class="weather-modes">${[
        ["temp", symbol("partly")],
        ["rain", glyph.drop],
        ["wind", glyph.wind],
      ]
        .map(
          ([id, g]) =>
            `<button disabled data-mode="${id}" aria-label="${{ temp: "온도", rain: "강수량", wind: "바람" }[id]}" aria-pressed="${mode === id}">${g}</button>`,
        )
        .join(
          "",
        )}</div></div><div class="hourly" aria-label="시간별 날씨 · 좌우로 스크롤">${s.hours.map((r) => `<div class="hour"><span>${r.label}</span>${symbol(r.condition, r.night)}<span>${mode === "temp" ? t(r.temp) : mode === "rain" ? r.rain + "mm" : (r.wind ?? "—")}</span></div>`).join("")}</div></section><section class="weather-card daily"><div class="daily-header">${glyph.list} 일별 날씨</div>${s.days.map((r, i) => `<div class="forecast-row"><span>${r.day}</span><span class="day-symbol">${symbol(r.condition)}${r.rain > 0 ? `<small>${r.rain}mm</small>` : ""}</span><span class="low">${t(r.low)}</span><span class="temperature-track"><i class="temperature-range" style="left:${((r.low - min) / range) * 100}%;width:${Math.max(5, ((r.high - r.low) / range) * 100)}%"></i>${i === 0 ? `<i class="temperature-dot" style="left:${Math.min(98, Math.max(0, ((s.temp - min) / range) * 100))}%"></i>` : ""}</span><span class="high">${t(r.high)}</span></div>`).join("")}</section></div>${footer()}`;
      root.querySelector(".weather-scroll").onscroll = (e) =>
        document.body.classList.toggle("scrolled", e.target.scrollTop > 185);
    }
    root
      .querySelectorAll("[data-city]")
      .forEach((b) => (b.onclick = () => select(b.dataset.city)));
    root.querySelectorAll("[data-action]").forEach(
      (b) =>
        (b.onclick = () => {
          const a = b.dataset.action;
          if (a === "units") {
            const old = root.querySelector(".weather-units");
            if (old) {
              old.remove();
              return;
            }
            const menu = document.createElement("div");
            menu.className = "weather-units";
            menu.innerHTML = `<button data-unit="c">${!fahrenheit ? "✓ " : ""}섭씨(°C)</button><button data-unit="f">${fahrenheit ? "✓ " : ""}화씨(°F)</button>`;
            root.append(menu);
            menu.querySelectorAll("button").forEach(
              (el) =>
                (el.onclick = () => {
                  fahrenheit = el.dataset.unit === "f";
                  render();
                }),
            );
          } else {
            view = a;
            render();
          }
        }),
    );
  }
  window.gameBack = () => {
    if (view !== "list") {
      view = "list";
      render();
      return true;
    }
    return false;
  };
  window.addEventListener("focus", () => {
    const next = parent.storyWeatherConfig?.();
    if (next && next.simDate !== config.simDate) {
      config = next;
      render();
    }
  });
  render();
})();
