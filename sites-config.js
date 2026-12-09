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
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxX3lSRbyZwahwHxczANk5hlwSa3XbP1XbnbryzVZp7hHxSw9bG7cWe33P_1jFyhe7tNQ/exec',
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
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyl-9SQIf_qgv7ZQAZi_cjMcpV5Dbu-YbFAmS-URqBo5D1Ocn-nH9h-lYTgDStv18h1/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbw9ourqT659L5vj24ghnS9JZSDbYVl-b_Z_BrjZZ1hE9aFYa0unSwFVLDqmmJ4GgtbLiw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:district:"
    }),
    "pongyangkhok": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศูนย์การเรียนรู้ระดับตำบลคลองหนึ่ง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwSqPBQQP9m6hacRJ2viVnBjy6ZZpjhbUlUN3mZ_xRvToT7Tv7d-T-oTkSpMMwP0AscdA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbx9EEgCLXCngXdCv0nWZiJ-RE-d0DyDpmvQrGyIKXE0ngtGP7GL6FvQGrk_QYn4_l6ZhQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:pongyangkhok:"
    }),
    "nonglom": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลหนองหล่ม",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwmf4Krh-eq7p4mfOpNQaoFAyEjy3kLtniY0Zi1iU3vhd-R2L8JOKTL0JGI9KK-UXC-pA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycby1sGr8qgr9ryMnk-0fmqoyJKuhMPQTyo0QBKt9c78m28gKIY7dnDsXXA8kd1b4fqF8/exec",
      CACHE_PREFIX: "LP360:TAMBOL::"
    }),
    "maesan": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ตำบลแม่สัน",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbxpGtsG5rVBpr6Y4vdqhIfVDB9tMXOr280MmxnWBvQJKPMAuzK5JE83b6uMEqdgfg2PGA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxQWVpOW7zzAxwB8BaJGtMt2opsim0dSqPrKQ5fvSVvFYZ0G56RxNF0a1v0SSbcZgW4ww/exec",
      CACHE_PREFIX: "LP360:TAMBOL:maesan:"
    }),
    "special14": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "กลุ่มเป้าหมายพิเศษ 14",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbw2Py9HNXHz42qNgjDXDp5Cvf6b89aTG4UqqWuDo0kR7zbPJgx8lONiCFfTsww9D3FSDA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwabWdWDJM3fbyc5E_ap83xmGfgYmS6aU9ktVWNwKgs-Ylv0LJ7-aKrUaNsQzaSdYkt/exec",
      CACHE_PREFIX: "LP360:TAMBOL:special14:"
    }),
    "wokaew": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลวอแก้ว",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzqr4Gg378jEQJ6W328QF_AALp-tFyM3k1AFHFpMzQgRRDmxL8hUDVkX8okjB5rvsPQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwclc3hci3GXoGLquctzSeD1MpwKxITrndks30ubt6EndwkYuy1GMAHYht7tsTdOsp_cg/exec",
      CACHE_PREFIX: "LP360:TAMBOL:wokaew:"
    }),
    "wiangtan": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ตำบลเวียงตาล",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwKfPh7KzT3f6LZuT5b2a8oWmrzDmthNib_kjjt8US08codPMoroDrD-bFfRlRHMgQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzIb1deACUce6gmOZFaLpwaTY5Ml_7ezss4s9OSxEXP8fsX-iNhdq7jerjJEJMU5pY/exec",
      CACHE_PREFIX: "LP360:TAMBOL:wiangtan:"
    }),
    "hangchat": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลห้างฉัตร",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbxGglFoY0BrgFIITpsST5Jf2-q3XAKCT3mlJetbNCh_oJrssxPrEt6ZRMFLrFfZZKG1kw/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwbMHeqS3cH5Tvx_BwLc3bAQ8bmhwPhImG-UT9Moib937vboK8TvKegzaz4KQi-iBuE/exec",
      CACHE_PREFIX: "LP360:TAMBOL:hangchat:"
    }),
    "mueangyao": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลเมืองยาว",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyDRFo3P59Rpo0bzg-NQcdfvxBwNzqOy3cAuV7NLiWJVTtV7Zg9yN4dOOFXNcl_aEmCvA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxdNqUiDi_N8GL8W2SfOhtmHcDqaNLXNLIUGtwYhM6sIS5VkNhTIMEzVJ4RKLZJN4fU/exec",
      CACHE_PREFIX: "LP360:TAMBOL:mueangyao:"
    }),
    "special13": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "กลุ่มเป้าหมายพิเศษ ที่ 13",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwZN2rsGxjOvdjeMWwS9UNkNxS4m-E8hWEL3zBMU00tAxx6dS2d-kaCjr09g7eIaajcPw/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyfIJxsSE_q-UkgDtmofKCZHh7woU2-fYoljTuTlmHRXU5rplhWS5EDmvxEM9Lz-xgsyw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:special13:"
    }),
        "admin": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "แอดมินอำเภอ",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwErjJ6GkhUZjmul9yRJmCTamiB9tp-5ydb7Wj9Znw5BaZaFlUG70cNpl0VOZ2iOsGG/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbw72rmp7Cq2l6w2xxY5uejDYTOAoXzI7ZH0B2Fvj-28Nc3TkuE6Kxb_zvXSGDq8kRvC/exec",
      CACHE_PREFIX: "LP360:TAMBOL:admin:"
    }),
        "literacypromotion1": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ส่งเสริมการรู้หนังสือ1",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwX1Tpov2Ftt_l45c8jfYfw0XAd9T33Za_kEK8y6XjYCQDPgXq_Ln3l4rmINsDq-t0F/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzVwrUCRwgDoCBjrVWziG4tgBsBVD-LLi77bRJrKZ2OLmyd0XXhzVLSeWdCxyZrGAxeNg/exec",
      CACHE_PREFIX: "LP360:TAMBOL:literacypromotion1:"
    }),
        "literacypromotion2": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ส่งเสริมการเรียนรู้หนังสือ",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwQdZszEYFgLjfOIjvhzFCs8atkpt1DdL6NVRDYyJwWPz8UQX1M13ZDeGdVjlMO13R0/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxBtAHhVxne92LmCPzjTlUEX0i-2dgegIhr-YMzY27NP1o9vaIg_xP1AxwtNLSc0PZiNQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:literacypromotion2:"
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
