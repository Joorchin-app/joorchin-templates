/**
 * Favorites store — localStorage-backed, subscription-based so React
 * components stay in sync across pages via useSyncExternalStore.
 */
const KEY = "haven-favs";
let cache = null;
const listeners = new Set();

function read() {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(list) {
  cache = list;
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* private mode */
  }
  listeners.forEach((fn) => fn());
}

export const FAVORITES = {
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  getSnapshot() {
    return read();
  },
  has(id) {
    return read().includes(id);
  },
  toggle(id) {
    const list = read();
    const i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1);
    else list.push(id);
    write([...list]);
    return i < 0;
  },
  clear() {
    write([]);
  },
};
