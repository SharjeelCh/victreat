const cache = new Map();

export function getCached(key) {
  const entry = cache.get(key);

  if (!entry || entry.expiresAt < Date.now()) {
    cache.delete(key);
    return null;
  }

  return entry.value;
}

export function setCached(key, value, ttl = 300000) {
  cache.set(key, {
    value,
    expiresAt: Date.now() + ttl
  });
}