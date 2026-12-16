(() => {
  "use strict";
  const finite = (n) => (Number.isFinite(Number(n)) ? Number(n) : 0);
  function merge(ranges, range, duration = Infinity) {
    const all = [...(ranges || []), ...(range ? [range] : [])]
      .map(([a, b]) => [
        Math.max(0, finite(a)),
        Math.min(duration, Math.max(0, finite(b))),
      ])
      .filter(([a, b]) => b > a)
      .sort((a, b) => a[0] - b[0]);
    const out = [];
    for (const r of all) {
      const tail = out.at(-1);
      if (tail && r[0] <= tail[1] + 0.05) tail[1] = Math.max(tail[1], r[1]);
      else out.push(r);
    }
    return out;
  }
  function progress(record) {
    const duration = finite(record?.duration);
    if (duration <= 0) return 0;
    return Math.min(
      1,
      merge(record.ranges, null, duration).reduce(
        (sum, [a, b]) => sum + b - a,
        0,
      ) / duration,
    );
  }
  // Only elapsed playback counts. Seeking resets the anchor and never marks skipped content as viewed.
  function track(record, from, to, wallSeconds, rate = 1) {
    if (
      to > from &&
      to - from <= Math.max(1, wallSeconds * Math.max(0.1, rate) + 0.65)
    )
      record.ranges = merge(record.ranges, [from, to], record.duration);
    record.position = to;
    return record;
  }
  window.WavvePlayback = { merge, progress, track };
})();
