export const safeGetItem = (key, fallback = null) => {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (e) {
    console.warn(`[storage] read "${key}" failed:`, e);
    return fallback;
  }
};

export const safeSetItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    if (e instanceof DOMException && e.name === "QuotaExceededError")
      console.error("[storage] Quota exceeded — data not saved.");
    else console.error(`[storage] write "${key}" failed:`, e);
    return false;
  }
};
