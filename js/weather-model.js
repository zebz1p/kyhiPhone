(() => {
  "use strict";
  const add = (date, days) =>
    new Date(Date.parse(date + "T12:00:00Z") + days * 864e5)
      .toISOString()
      .slice(0, 10);
  function clock() {
    return { date: "2026-08-25", hour: 12, time: "12:19", night: false };
  }
  function record(data, id, date) {
    return data.cities[id]?.[date] || null;
  }
  function city(data, config, id) {
    if (id !== "seoul") return null;
    const time = clock(),
      row = record(data, id, time.date);
    if (!row) return null;
    return {
      id,
      name: "묘현동",
      ...time,
      ...row,
      temp: 29.7,
      days: Array.from({ length: 7 }, (_, i) => {
        const date = add(time.date, i),
          item = record(data, id, date);
        return {
          ...item,
          date,
          day: i
            ? "일월화수목금토"[
                new Date(
                  Date.parse(
                    config.simDate.replace("2026", "2027") + "T12:00:00Z",
                  ) +
                    i * 864e5,
                ).getUTCDay()
              ]
            : "오늘",
        };
      }),
      hours: data.observations
        .filter((r) => r.hour >= 12)
        .map((r, i) => ({
          ...row,
          ...r,
          label: i ? r.hour + "시" : "지금",
          night: r.hour >= 19,
          probability: null,
          wind: null,
        })),
    };
  }
  window.WeatherModel = {
    add,
    clock,
    record,
    temperature: (row) => row.current ?? 29.7,
    city,
  };
})();
