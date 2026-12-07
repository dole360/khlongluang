/* LP360 central site configuration
 * แก้ URL /exec หลักของทุกเว็บไซต์ และ Student Profile เฉพาะเว็บไซต์ที่ใช้งาน ที่ไฟล์นี้ไฟล์เดียว
 * โครงสร้างประกอบด้วยอำเภอ 1 แห่ง ตำบล 8 แห่ง ห้องสมุด 1 แห่ง และหน้า User 8 หน้า
 */
(() => {
  'use strict';
  // ===== Global shared icon =====
  // แก้ URL รูปที่นี่จุดเดียว แล้วใช้ร่วมกันกับเว็บอำเภอ/ตำบล/ห้องสมุด และ /user/*.html
  const GLOBAL_ICON_URL = 'https://static.wixstatic.com/media/a503e5_55b0959c5ce64be9bc2e8cb06ad4fcd0~mv2.png';

  // ===== User iframe pages =====
  // เพิ่มไฟล์ใหม่: copy /user/1.html -> /user/2.html แล้วเพิ่ม entry "2" ที่นี่
  // User 2-25: ใส่ EXEC_URL เมื่อพร้อมใช้งาน; หากว่างจะแสดงข้อความแจ้งให้กำหนดค่า
  const USER_PAGES = Object.freeze({
    '1': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbwbMHeqS3cH5Tvx_BwLc3bAQ8bmhwPhImG-UT9Moib937vboK8TvKegzaz4KQi-iBuE/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลห้างฉัตร',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลห้างฉัตร'
    }),
    '2': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycby1sGr8qgr9ryMnk-0fmqoyJKuhMPQTyo0QBKt9c78m28gKIY7dnDsXXA8kd1b4fqF8/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลหนองหล่ม',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลหนองหล่ม'
    }),
    '3': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxdNqUiDi_N8GL8W2SfOhtmHcDqaNLXNLIUGtwYhM6sIS5VkNhTIMEzVJ4RKLZJN4fU/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลเมืองยาว',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลเมืองยาว'
    }),
    '4': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbypJxBzEH53teGRI4YE4UQ_u41CpnViL0TUdFIJmuzlwOZxJHOnFrDhIa6_JNO0rNFOfQ/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลปงยางคก',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลปงยางคก'
    }),
    '5': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzIb1deACUce6gmOZFaLpwaTY5Ml_7ezss4s9OSxEXP8fsX-iNhdq7jerjJEJMU5pY/exec',
      SEO_TITLE: 'ศกร.ตำบลเวียงตาล',
      SEO_DESCRIPTION: 'ศกร.ตำบลเวียงตาล'
    }),
    '6': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxQWVpOW7zzAxwB8BaJGtMt2opsim0dSqPrKQ5fvSVvFYZ0G56RxNF0a1v0SSbcZgW4ww/exec',
      SEO_TITLE: 'ศกร.ตำบลแม่สัน',
      SEO_DESCRIPTION: 'ศกร.ตำบลแม่สัน'
    }),
    '7': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbwclc3hci3GXoGLquctzSeD1MpwKxITrndks30ubt6EndwkYuy1GMAHYht7tsTdOsp_cg/exec',
      SEO_TITLE: 'ศกร.ตำบลวอแก้ว',
      SEO_DESCRIPTION: 'ศกร.ตำบลวอแก้ว'
    }),
    '8': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbyfIJxsSE_q-UkgDtmofKCZHh7woU2-fYoljTuTlmHRXU5rplhWS5EDmvxEM9Lz-xgsyw/exec',
      SEO_TITLE: 'กลุ่มเป้าหมายพิเศษ ที่ 13',
      SEO_DESCRIPTION: 'กลุ่มเป้าหมายพิเศษ ที่ 13'
    }),
        '9': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbwabWdWDJM3fbyc5E_ap83xmGfgYmS6aU9ktVWNwKgs-Ylv0LJ7-aKrUaNsQzaSdYkt/exec',
      SEO_TITLE: 'กลุ่มเป้าหมายพิเศษ14',
      SEO_DESCRIPTION: 'กลุ่มเป้าหมายพิเศษ14'
    }),
        '10': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzVwrUCRwgDoCBjrVWziG4tgBsBVD-LLi77bRJrKZ2OLmyd0XXhzVLSeWdCxyZrGAxeNg/exec',
      SEO_TITLE: 'ส่งเสริมการรู้หนังสือ',
      SEO_DESCRIPTION: 'ส่งเสริมการรู้หนังสือ'
    }),
        '11': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxBtAHhVxne92LmCPzjTlUEX0i-2dgegIhr-YMzY27NP1o9vaIg_xP1AxwtNLSc0PZiNQ/exec',
      SEO_TITLE: 'ส่งเสริมการเรียนรู้หนังสือ',
      SEO_DESCRIPTION: 'ส่งเสริมการเรียนรู้หนังสือ'
    }),
        '12': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxCpcYof3AcajHQaTe4MJq1SHbLz9YiN9ZbFlo3UHRydB_Jn0m5o9thEJbgtaUQYXTW/exec',
      SEO_TITLE: 'ห้องสมุดประชาชนอำเภอห้างฉัตร',
      SEO_DESCRIPTION: 'ห้องสมุดประชาชนอำเภอห้างฉัตร'
    }),
    '13': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbw72rmp7Cq2l6w2xxY5uejDYTOAoXzI7ZH0B2Fvj-28Nc3TkuE6Kxb_zvXSGDq8kRvC/exec',
      SEO_TITLE: 'แอดมินอำเภอ',
      SEO_DESCRIPTION: 'แอดมินอำเภอ'
    }),
  });

  const SITES = Object.freeze({
    "district": Object.freeze({
      SITE_TYPE: 'DISTRICT',
      SEO_TITLE: "ศูนย์ส่งเสริมการเรียนรู้ระดับอำเภอห้างฉัตร",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์ส่งเสริมการเรียนรู้ระดับอำเภอ",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycby8A1IdX0xUkFXZ5WIBQ9bNdALz3TrQvPUpHlTl3tGcnPPkrcCkk9WQUaJeb1EXeuti4A/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbw9ourqT659L5vj24ghnS9JZSDbYVl-b_Z_BrjZZ1hE9aFYa0unSwFVLDqmmJ4GgtbLiw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:district:"
    }),
    "pongyangkhok": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลปงยางคก",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbw4QQOpxpvQ0W7pPfwnUnM0lwJvY8lQmAbPNv-2c7RJxnqObMwZT09YNd8odY3g5dDing/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbypJxBzEH53teGRI4YE4UQ_u41CpnViL0TUdFIJmuzlwOZxJHOnFrDhIa6_JNO0rNFOfQ/exec",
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
      SEO_TITLE: "ห้องสมุดประชาชนอำเภอห้างฉัตร",
      SEO_DESCRIPTION: "ห้องสมุดประชาชนอำเภอห้างฉัตร",
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbxEpMfKbO7Pk9DsSsSvLGF20oKR4r9DGJ5LYIg9132DRPq7FZmeFJnKpjlwAT03Umk/exec',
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
