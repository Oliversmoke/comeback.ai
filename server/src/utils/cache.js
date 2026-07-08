import { buildKey, getAppVersion, versionPrefix } from './cache-key.builder.js';

const cache = new Map();
const defaults = { ttl: 60_000 };

const vk = (key) => {
  const p = versionPrefix();
  return key.startsWith(p) ? key : buildKey(key);
};

export const get = (key) => {
  const entry = cache.get(vk(key));
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(vk(key));
    return null;
  }
  return entry.value;
};

export const set = (key, value, ttl = defaults.ttl) => {
  cache.set(vk(key), { value, expiresAt: Date.now() + ttl });
};

export const del = (pattern) => {
  if (!pattern) { cache.clear(); return; }
  const p = versionPrefix();
  for (const key of cache.keys()) {
    if (key.includes(pattern) || key.includes(`${p}${pattern}`))
      cache.delete(key);
  }
};
