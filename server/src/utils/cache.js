import { buildKey, getAppVersion, versionPrefix } from './cache-key.builder.js';

const cache = new Map();
const inFlight = new Map();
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

export const getOrSet = async (key, factory, ttl = defaults.ttl) => {
  const vKey = vk(key);
  const cachedValue = get(key);
  if (cachedValue !== null) return cachedValue;

  if (inFlight.has(vKey)) {
    return inFlight.get(vKey);
  }

  const promise = factory().finally(() => {
    inFlight.delete(vKey);
  });

  inFlight.set(vKey, promise);

  try {
    const result = await promise;
    set(key, result, ttl);
    return result;
  } catch (err) {
    inFlight.delete(vKey);
    throw err;
  }
};

export const del = (pattern) => {
  if (!pattern) { cache.clear(); return; }
  const p = versionPrefix();
  for (const key of cache.keys()) {
    if (key.includes(pattern) || key.includes(`${p}${pattern}`))
      cache.delete(key);
  }
};
