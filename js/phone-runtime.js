(() => {
  "use strict";
  const copy = (value) => JSON.parse(JSON.stringify(value));
  function createPhoneRuntime(
    storage,
    key,
    { schedule = queueMicrotask, now = Date.now } = {},
  ) {
    const fresh = () => ({
      version: 1,
      runId: String(now()) + "-" + Math.random().toString(36).slice(2),
      photoAlbum: "younghyun-personal-camera-v1",
      data: {},
      seeds: {},
    });
    let record;
    try {
      record = JSON.parse(storage.getItem(key) || "null");
    } catch {}
    if (!record || record.version !== 1 || !record.data) record = fresh();
    let queued = false,
      resetting = false;
    let proxies = new WeakMap();
    function flush() {
      queued = false;
      if (resetting) return;
      try { storage.setItem(key, JSON.stringify(record)); } catch {}
    }
    function changed() {
      if (queued || resetting) return;
      queued = true;
      schedule(flush);
    }
    function observe(value) {
      if (!value || typeof value !== "object") return value;
      if (proxies.has(value)) return proxies.get(value);
      const proxy = new Proxy(value, {
        get: (target, property) => observe(Reflect.get(target, property)),
        set(target, property, next) {
          const result = Reflect.set(target, property, next);
          changed();
          return result;
        },
        deleteProperty(target, property) {
          const result = Reflect.deleteProperty(target, property);
          changed();
          return result;
        },
      });
      proxies.set(value, proxy);
      return proxy;
    }
    const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    function rebase(current, previous, next) {
      if (equal(current, previous)) return copy(next);
      if (
        Array.isArray(current) &&
        Array.isArray(previous) &&
        Array.isArray(next)
      ) {
        const records = (items) => items.every((item) => item && typeof item === "object" && typeof item.id === "string");
        if (records(current) && records(previous) && records(next)) {
          const before = new Map(previous.map((item) => [item.id, item]));
          const after = new Map(next.map((item) => [item.id, item]));
          const currentIds = new Set(current.map((item) => item.id));
          const updated = current.flatMap((item) => {
            if (!before.has(item.id)) return [item];
            if (!after.has(item.id)) return equal(item, before.get(item.id)) ? [] : [item];
            return [rebase(item, before.get(item.id), after.get(item.id))];
          });
          return updated.concat(next.filter((item) => !before.has(item.id) && !currentIds.has(item.id)).map(copy));
        }
        const updated = next.map((value, i) =>
          i < previous.length && i < current.length
            ? rebase(current[i], previous[i], value)
            : copy(value),
        );
        return updated.concat(current.slice(previous.length));
      }
      if (
        current &&
        previous &&
        next &&
        typeof current === "object" &&
        typeof previous === "object" &&
        typeof next === "object" &&
        !Array.isArray(current)
      ) {
        const updated = { ...current };
        for (const name of new Set([
          ...Object.keys(previous),
          ...Object.keys(next),
        ])) {
          if (!Object.hasOwn(next, name)) {
            if (equal(current[name], previous[name])) delete updated[name];
          } else if (!Object.hasOwn(previous, name))
            updated[name] = copy(next[name]);
          else
            updated[name] = rebase(current[name], previous[name], next[name]);
        }
        return updated;
      }
      return current;
    }
    record.seeds ||= {};
    const api = {
      get(name, seed) {
        const initial = typeof seed === "function" ? seed() : seed;
        if (!Object.hasOwn(record.data, name)) {
          record.data[name] = copy(initial);
          record.seeds[name] = copy(initial);
          changed();
        } else if (
          initial &&
          Object.keys(initial).length &&
          record.seeds[name] &&
          !equal(record.seeds[name], initial)
        ) {
          record.data[name] = rebase(
            record.data[name],
            record.seeds[name],
            initial,
          );
          record.seeds[name] = copy(initial);
          changed();
        } else if (!record.seeds[name]) {
          record.seeds[name] = copy(initial);
          changed();
        }
        return observe(record.data[name]);
      },
      set(name, value) {
        record.data[name] = copy(value);
        changed();
        return observe(record.data[name]);
      },
      has: (name) => Object.hasOwn(record.data, name),
      flush,
      snapshot: () => copy(record),
      get runId() {
        return record.runId;
      },
      get photoAlbum() {
        return record.photoAlbum;
      },
      async reset(clearPhotos = async () => {}) {
        resetting = true;
        await clearPhotos(record.photoAlbum);
        record = fresh();
        record.photoAlbum = "younghyun-" + record.runId;
        proxies = new WeakMap();
        resetting = false;
        flush();
      },
      forms(doc, namespace, context = () => "") {
        const drafts = api.get("forms:" + namespace, {}),
          seen = new WeakSet();
        const fieldKey = (el) =>
          context() +
          ":" +
          (el.id ||
            el.getAttribute("aria-label") ||
            el.getAttribute("name") ||
            el.getAttribute("placeholder") ||
            "");
        const fields = () =>
          [
            ...doc.querySelectorAll(
              "input:not([type=range]):not([type=file]):not([type=checkbox]),textarea",
            ),
          ];
        const restore = () =>
          fields().forEach((el) => {
            if (seen.has(el)) return;
            seen.add(el);
            const k = fieldKey(el);
            if (Object.hasOwn(drafts, k)) el.value = drafts[k];
          });
        doc.addEventListener(
          "input",
          (e) => {
            if (fields().includes(e.target))
              drafts[fieldKey(e.target)] = e.target.value;
          },
          true,
        );
        doc.addEventListener(
          "submit",
          () =>
            schedule(() =>
              fields().forEach((el) => (drafts[fieldKey(el)] = el.value)),
            ),
          true,
        );
        new MutationObserver(restore).observe(doc.body, {
          childList: true,
          subtree: true,
        });
        restore();
      },
    };
    return api;
  }
  globalThis.createPhoneRuntime = createPhoneRuntime;
  if (typeof window !== "undefined" && window.document) {
    const key =
      "younghyun-phone-clean-session-v2:" + new URL("./", document.baseURI || location.href).pathname;
    window.PhoneRuntime = createPhoneRuntime(localStorage, key);
    window.addEventListener("pagehide", () => window.PhoneRuntime.flush());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) window.PhoneRuntime.flush();
    });
  }
})();
