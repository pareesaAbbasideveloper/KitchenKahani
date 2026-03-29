export const tokenStorage = (function () {
  let token = null;
  const KEY = 'cm_access_token';
  function safeLS() {
    try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
  }
  return {
    get() { return token || (safeLS() && safeLS().getItem(KEY)) || null; },
    set(t) { token = t; try { const ls = safeLS(); ls && ls.setItem(KEY, t); } catch {} },
    clear() { token = null; try { const ls = safeLS(); ls && ls.removeItem(KEY); } catch {} }
  };
})();