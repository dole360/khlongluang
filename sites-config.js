/* LP360 central site configuration
 * แก้ URL /exec หลักของทุกเว็บไซต์ และ Student Profile เฉพาะเว็บไซต์ที่ใช้งาน ที่ไฟล์นี้ไฟล์เดียว
 * โครงสร้างประกอบด้วยอำเภอ 1 แห่ง ตำบล 8 แห่ง ห้องสมุด 1 แห่ง และหน้า User 8 หน้า
 */
(() => {
  'use strict';
  // ===== Global shared icon =====
  // แก้ URL รูปที่นี่จุดเดียว แล้วใช้ร่วมกันกับเว็บอำเภอ/ตำบล/ห้องสมุด และ /user/*.html
  const GLOBAL_ICON_URL = 'https://static.wixstatic.com/media/a503e5_1aacbd8c1ba44282881d933b21b33590~mv2.png';

  // ===== User iframe pages =====
  // เพิ่มไฟล์ใหม่: copy /user/1.html -> /user/2.html แล้วเพิ่ม entry "2" ที่นี่
  // User 2-25: ใส่ EXEC_URL เมื่อพร้อมใช้งาน; หากว่างจะแสดงข้อความแจ้งให้กำหนดค่า
  const USER_PAGES = Object.freeze({
    '1': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzHEnC3rngSs5JEyPtou9atNhPL8zUFQVo75uUl6t54wPxi5w_h_iP7SrDrmGTqeYLH/exec',
      SEO_TITLE: 'ศูนย์การเรียนรู้ระดับตำบลคลองหนึ่ง',
      SEO_DESCRIPTION: 'ศูนย์การเรียนรู้ระดับตำบลคลองหนึ่ง'
    }),
    '2': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzwZKKsH1cAWGY6nC8q9Gj_sjX_48xmK8WrT2eEZ6_hpHpkB2lpRMN51RiQ8rhKhQRVzQ/exec',
      SEO_TITLE: 'ศูนย์การเรียนรู้ระดับตำบลคลองสอง',
      SEO_DESCRIPTION: 'ศูนย์การเรียนรู้ระดับตำบลคลองสอง'
    }),
    '3': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbw5EDAaEvbuCqiNlk_XcKZsHgfx6LSpmaw6NXjwB_ZjPIFr619aNc41d8A6Kw82QCY/exec',
      SEO_TITLE: 'ศรช.คลองหลวง',
      SEO_DESCRIPTION: 'ศรช.คลองหลวง'
    }),
    '4': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzYFzlmG_eY6NWsjmudMe-zN8IgcKqinhz2Mb_hIB4Z36O2nbkhTKZY381MmOGfFIW4/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลคลองสาม',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลคลองสาม'
    }),
    '5': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxghBOjCiUQuKD3iuecwg0J1Jon83BUXU6bdGb8G7JNrBcXxOTeYOMEeypw4iL4ezLCew/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลคลองสาม',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลคลองสาม'
    }),
    '6': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbwatFx9lVrooFcNDL7hfY6pP_N3engG8MUcvaA3iXmE1d0jtMQQSKoNo5F29NNbqfrthw/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลคลองสี่',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลคลองสี่'
    }),
    '7': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycby9orSkhfRdbVfttXbVp7zQEmLLd-mfN3Vh-tJZyU1QMtexC2LFlkW6XTmCrMz0B8o3MQ/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลคลองห้า',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลคลองห้า'
    }),
    '8': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbyJnx7v1YIMVrVcs15VMTUBQemb36cJmcusSKb_x17IebH_lyBz7SPQkVjYEfIcb-ra/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลคลองหก',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลคลองหก'
    }),
        '9': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbx3jOh5r5J3uiOrj1q-AaHUMDBC1TU-NnJ0n2IuuatU5b_0NH8zK0RbeYXSu1CEy-fZ/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลคลองเจ็ด',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลคลองเจ็ด'
    }),
        '10': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycby8jnfedxwifRyi_QN_Tlnm2Hfhkabpqh0XV2aRCSLuFQr84W8wHz0g9uKzRW9gdRJ7/exec',
      SEO_TITLE: 'ศรช.คลองหลวง',
      SEO_DESCRIPTION: 'ศรช.คลองหลวง'
    }),

  });

  const SITES = Object.freeze({
    "district": Object.freeze({
      SITE_TYPE: 'DISTRICT',
      SEO_TITLE: "ศูนย์ส่งเสริมการเรียนรู้ระดับอำเภอคลองหลวง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์ส่งเสริมการเรียนรู้ระดับอำเภอ",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyGRs8U6Y_90v4vp-b89DbPys6XdK10wNfk6wr9GlOodS56eCmt9mRAQaor06sPXSyw/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbw9ourqT659L5vj24ghnS9JZSDbYVl-b_Z_BrjZZ1hE9aFYa0unSwFVLDqmmJ4GgtbLiw/exec",
      CACHE_PREFIX: "LP360:DISTRICT:"
    }),
    "khlong1": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศูนย์การเรียนรู้ระดับตำบลคลองหนึ่ง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwSqPBQQP9m6hacRJ2viVnBjy6ZZpjhbUlUN3mZ_xRvToT7Tv7d-T-oTkSpMMwP0AscdA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzHEnC3rngSs5JEyPtou9atNhPL8zUFQVo75uUl6t54wPxi5w_h_iP7SrDrmGTqeYLH/exec",
      CACHE_PREFIX: "LP360:TAMBOL:khlong1:"
    }),
    "khlong2": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศูนย์การเรียนรู้ระดับตำบลคลองสอง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzukHFrp0PH9uoi_pIh9EuYHGYBfdQ331fDEzhFRClXURXsCUOgnfng1tR6Bg1qyKCdsA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzwZKKsH1cAWGY6nC8q9Gj_sjX_48xmK8WrT2eEZ6_hpHpkB2lpRMN51RiQ8rhKhQRVzQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:khlong2:"
    }),
    "khlong3a": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศูนย์การเรียนรู้ระดับตำบลคลองสาม",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwOOFgE3UZongz1kbMenxlUc93I99W0wG9yT0hI7tiNEVyC0YFom0ijAKAi817YG_Skrg/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzYFzlmG_eY6NWsjmudMe-zN8IgcKqinhz2Mb_hIB4Z36O2nbkhTKZY381MmOGfFIW4/exec",
      CACHE_PREFIX: "LP360:TAMBOL:khlong3a:"
    }),
    "khlong3b": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศรช.คลองสาม",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbywHVAuGYx609SkNzM0H5YEHVHe0ZLUYnJS0_EAG0QwsnytiyZn_NhXcaX8UEwTUXxOyA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxX3lSRbyZwahwHxczANk5hlwSa3XbP1XbnbryzVZp7hHxSw9bG7cWe33P_1jFyhe7tNQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:khlong3b:"
    }),
    "khlong4": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศูนย์การเรียนรู้ระดับตำบลคลองสี่",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwzWBfFZZIxAAjsm6M4pjJ8zlESCqlDcyIXHtfAlV25BqK7jk9RyJ0Ljkd7t4QzX2w/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwatFx9lVrooFcNDL7hfY6pP_N3engG8MUcvaA3iXmE1d0jtMQQSKoNo5F29NNbqfrthw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:khlong4:"
    }),
    "khlong5": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศูนย์การเรียนรู้ระดับตำบลคลองห้า",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycby-SBHzMOEq-bbUDnST6tHkA-bL15ZXt2aZodEz-zf3gDhnp1cVd3JsLpCThH52aXJX/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycby9orSkhfRdbVfttXbVp7zQEmLLd-mfN3Vh-tJZyU1QMtexC2LFlkW6XTmCrMz0B8o3MQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:khlong5:"
    }),
    "khlong6": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศูนย์การเรียนรู้ระดับตำบลคลองหก",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbz1XSp1SCDG3o-z7rh__YOEuysqDKzGxxkeDhDm9R3-kwj1jov_RP5tVIs-i6Dk8JLPqw/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyJnx7v1YIMVrVcs15VMTUBQemb36cJmcusSKb_x17IebH_lyBz7SPQkVjYEfIcb-ra/exec",
      CACHE_PREFIX: "LP360:TAMBOL:khlong6:"
    }),
    "khlong7": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศูนย์การเรียนรู้ระดับตำบลคลองเจ็ด",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwDcTai95rxR8vYrrLhMQlZZ1Z_MAYaYT-TFtIKxsE5yKplKMBM_OCG6g5NgbRlCL4/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbx3jOh5r5J3uiOrj1q-AaHUMDBC1TU-NnJ0n2IuuatU5b_0NH8zK0RbeYXSu1CEy-fZ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:khlong7:"
    }),
    "khlongluang1": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศรช.คลองหลวง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzxfN-_qLY_LpVJ03KDiUXmstRuxUaNhxye86mP3XKjGM0sG5nLpP24tyqYuBFQ0wctqQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbw5EDAaEvbuCqiNlk_XcKZsHgfx6LSpmaw6NXjwB_ZjPIFr619aNc41d8A6Kw82QCY/exec",
      CACHE_PREFIX: "LP360:TAMBOL:khlongluang1:"
    }),
        "khlongluang2": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศรช.คลองหลวง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzan_27eZYzUfL80R8815FiW0FjtjgohVTo54oHXfAMvl_bVCOLlhztKB_2GSlIg2Z9fQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycby8jnfedxwifRyi_QN_Tlnm2Hfhkabpqh0XV2aRCSLuFQr84W8wHz0g9uKzRW9gdRJ7/exec",
      CACHE_PREFIX: "LP360:TAMBOL:khlongluang2:"
    }),
    library: Object.freeze({
      SITE_TYPE: 'LIBRARY',
      SEO_TITLE: "ห้องสมุดประชาชนอำเภอคลองหลวง",
      SEO_DESCRIPTION: "ห้องสมุดประชาชนอำเภอคลองหลวง",
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbwEyW2Ae4hQL-elwkFIxTwwFOXG2vOdVDmlTRYQOsxUdeZ06SunlTv9r9PdZIto7Xxhjg/exec',
      CACHE_PREFIX: 'LP360:LIBRARY:MAIN:'
    }),
  });

  function detectSiteKey() {
    const script = document.currentScript;
    let basePath = '/';
    try {
      if (script && script.src) basePath = new URL('.', script.src).pathname;
    } catch (_) {}
    let path = location.pathname || '/';
    if (path.startsWith(basePath)) path = path.slice(basePath.length);
    path = path.replace(/^\/+/, '');
    const first = (path.split('/')[0] || '').toLowerCase();
    if (first && Object.prototype.hasOwnProperty.call(SITES, first)) return first;
    return 'district';
  }

  const SITE_KEY = detectSiteKey();
  const site = SITES[SITE_KEY] || SITES.district;
  const mainExecUrl = String(site.MAIN_EXEC_URL || '').trim();
  const cfg = Object.freeze({
    SITE_KEY,
    SITE_TYPE: site.SITE_TYPE,
    SEO_TITLE: site.SEO_TITLE || '',
    SEO_DESCRIPTION: site.SEO_DESCRIPTION || '',
    EXEC_URL: mainExecUrl,
    API_URL: mainExecUrl,
    MAIN_EXEC_URL: mainExecUrl,
    STUDENT_PROFILE_EXEC_URL: site.STUDENT_PROFILE_EXEC_URL || '',
    CACHE_PREFIX: site.CACHE_PREFIX || `LP360:${site.SITE_TYPE}:${SITE_KEY}:`,
    GLOBAL_ICON_URL: GLOBAL_ICON_URL
  });

  function applyGlobalIcon_() {
    if (!GLOBAL_ICON_URL || !document || !document.head) return;
    const defs = [
      ['icon', 'image/png'],
      ['shortcut icon', 'image/png'],
      ['apple-touch-icon', ''],
      ['apple-touch-icon-precomposed', '']
    ];
    defs.forEach(([rel, type]) => {
      let el = document.head.querySelector('link[data-lp360-global-icon="' + rel + '"]');
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        el.setAttribute('data-lp360-global-icon', rel);
        document.head.appendChild(el);
      }
      if (type) el.type = type;
      el.href = GLOBAL_ICON_URL;
    });
  }

  window.LP360_SITES_CONFIG = SITES;
  window.LP360_USER_PAGES_CONFIG = USER_PAGES;
  window.LP360_GLOBAL_ICON_URL = GLOBAL_ICON_URL;
  window.LP360_CURRENT_SITE_KEY = SITE_KEY;
  window.APP_CONFIG = cfg;
  if (cfg.STUDENT_PROFILE_EXEC_URL) {
    window.STUDENT_PROFILE_WEB_APP_URL = cfg.STUDENT_PROFILE_EXEC_URL;
  }
  applyGlobalIcon_();
})();
