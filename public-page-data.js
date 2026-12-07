// Short-lived, per-tab cache for public list pages.
(() => {
  'use strict';

  const maxAge = 60 * 1000;

  async function load(url, refresh = false) {
    const config = window.APP_CONFIG;
    if (!config?.MAIN_EXEC_URL) {
      throw new Error('ยังไม่ได้ตั้งค่า MAIN_EXEC_URL');
    }
    const key = config.CACHE_PREFIX + 'PUBLIC_LIST:v1:' + url;
    try {
      const adminTokenKey = window.LP360_TEMPLATE_ADMIN_TOKEN_KEY;
      const isAdmin = adminTokenKey && sessionStorage.getItem(adminTokenKey);
      if (refresh || isAdmin) {
        sessionStorage.removeItem(key);
      } else {
        const cached = JSON.parse(sessionStorage.getItem(key) || 'null');
        if (cached && Date.now() - cached.savedAt < maxAge) return cached.data;
      }
    } catch (_) {}

    const response = await fetch(url, { cache: 'no-store', credentials: 'omit' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    if (!data || data.success === false) {
      throw new Error(data?.message || 'โหลดข้อมูลไม่สำเร็จ');
    }

    try {
      const adminTokenKey = window.LP360_TEMPLATE_ADMIN_TOKEN_KEY;
      if (!adminTokenKey || !sessionStorage.getItem(adminTokenKey)) {
        sessionStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), data }));
      }
    } catch (_) {}
    return data;
  }

  window.LP360PublicPageData = { load };
})();
