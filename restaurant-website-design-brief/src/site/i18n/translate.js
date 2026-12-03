const warn = (key) => {
  if (process.env.NODE_ENV !== "production") {
    console.warn(`[i18n] missing translation key: ${key}`);
  }
};
const resolvePath = (source, path) => {
  let current = source;
  for (const segment of path.split(".")) {
    if (current == null) return void 0;
    if (Array.isArray(current)) {
      const index = Number(segment);
      if (!Number.isInteger(index)) return void 0;
      current = current[index];
      continue;
    }
    if (typeof current !== "object") return void 0;
    current = current[segment];
  }
  return current;
};
const interpolate = (template, params) => {
  if (!params) return template;
  return template.replace(
    /\{(\w+)\}/g,
    (match, token) => Object.prototype.hasOwnProperty.call(params, token) ? String(params[token]) : match
  );
};
const resolveList = (dict, fallback, path, params) => {
  const value = resolvePath(dict, path) ?? resolvePath(fallback, path);
  if (!Array.isArray(value)) return [];
  return value.map((entry) => interpolate(String(entry), params));
};
function createTranslator(dict, fallback = dict) {
  const t = (key, params) => {
    const value = resolvePath(dict, key) ?? resolvePath(fallback, key);
    if (typeof value !== "string") {
      warn(key);
      return key;
    }
    return interpolate(value, params);
  };
  const list = (key) => resolveList(dict, fallback, key);
  const items = (key) => {
    const value = resolvePath(dict, key) ?? resolvePath(fallback, key);
    return Array.isArray(value) ? value : [];
  };
  return { t, list, items };
}
export {
  createTranslator,
  resolveList,
  resolvePath
};
