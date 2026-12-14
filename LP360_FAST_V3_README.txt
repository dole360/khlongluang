LP360 FAST V3 — Hybrid Public Snapshot + Live API
วันที่ 14 ธันวาคม 2569

ไฟล์ GitHub 2 ชุด
- hangchat-main_LP360_FAST_V3.zip (14 หน้า index)
- khlongluang-main_LP360_FAST_V3.zip (12 หน้า index)

ไฟล์ Apps Script 3 ชุด
- Module3_Admin_LP360_FAST_V3.zip
- Module3_ITW_LP360_FAST_V3.zip
- Library_LP360_FAST_V3.zip

เริ่มต้น (สำรองโค้ดและไฟล์เดิมก่อนทุกครั้ง)
1. แตก ZIP ของเว็บไซต์ให้ตรงกับ repository ของตัวเอง
2. นำไฟล์และโฟลเดอร์ภายใน hangchat-main หรือ khlongluang-main ไปวางที่ราก repository
   ไม่ต้องสร้างโฟลเดอร์ hangchat-main ซ้อนอีกชั้น
   ต้องมี sites-config.js, index.html, tools/ และ .github/workflows/ ที่ระดับราก
   หากแก้ sites-config.js ใน GitHub หลังจากส่งต้นฉบับมา ให้เก็บไฟล์จริงปัจจุบันไว้
   อย่าเปลี่ยน URL /exec หรือค่าของสถานศึกษาอื่น
3. GitHub > Settings > Pages > Build and deployment > Source > GitHub Actions
   ถ้าใช้ custom domain อยู่แล้ว ตรวจสอบว่า Settings > Pages ยังเป็นโดเมนเดิม
   หากมี workflow อื่นที่ deploy Pages อยู่ ให้ปิด workflow deploy ตัวนั้นเพื่อไม่ให้เขียนทับ V3
   workflow update-line-seo.yml เป็นการปรับ metadata ไม่ใช่ตัว deploy Pages
4. GitHub > Actions > LP360 FAST V3 - Publish Pages > Run workflow > main
   รอ Build และ Deploy ผ่านทั้งสองงาน
   workflow สร้างสำเนาข้อมูล public ใส่ใน index.html เฉพาะ artifact ที่เผยแพร่
   ไม่ commit ข้อมูลสำรองกลับ repository และไม่ต้องเพิ่ม GitHub PAT หรือ Secret
   นำไฟล์ขึ้น GitHub ผ่านวิธีที่รักษาโฟลเดอร์ .github ไว้ด้วย (อาจเป็นโฟลเดอร์ซ่อน)
5. ระบบกำหนดตาราง refresh ทุก 30 นาที (นาที 17 และ 47 UTC)
   GitHub อาจเริ่มงานช้ากว่ากำหนดและใช้เวลา build/deploy
   ผู้ดูแลกด Run workflow เองได้เมื่อปรับข้อมูลแล้วต้องการสร้างสำเนาใหม่
   เว็บอ่านข้อมูลสดจาก Apps Script ในการเข้าหน้าแรกต่อไปด้วย
6. หากใช้ Apps Script FAST รุ่นเดิมอยู่ สามารถทดสอบ frontend V3 ได้ก่อน
   API ใหม่ publichomesnapshot ลดจำนวนคำขอในการ build; V3 fallback ไป homefast/uicritical
   ถ้าต้องการ API ใหม่ ใช้ ZIP Apps Script ให้ตรงประเภทและฐานข้อมูลจริง
   หากลง FAST V1/V2 แล้ว ให้แทนที่ไฟล์ รหัส.js (ชื่อใน Apps Script อาจเป็น รหัส.gs)
   สำหรับโครงการเก่าที่มีการแก้ไขอื่นภายหลัง ควรเปรียบเทียบไฟล์และรวมเฉพาะส่วน V3:
   เงื่อนไข doGet mode=publichomesnapshot และฟังก์ชัน LP360_sanitizePublicSnapshotV3_
   ห้ามใช้ฐานข้อมูลห้างฉัตรแทนฐานข้อมูลคลองหลวง; รักษาค่าคงที่, Script Properties และ appsscript.json ของแต่ละโครงการ
   Deploy > Manage deployments > Edit > New version > Deploy (รักษา /exec เดิม)
   หากยังไม่ได้ตั้ง trigger FAST เดิมและต้องการอุ่น cache ให้เปิด Apps Script editor
   ตรวจสอบแล้วรัน LP360_installFastHomeWarmup หนึ่งครั้งด้วยบัญชีเจ้าของ
   ตรวจโควต้า Apps Script หากมีโครงการจำนวนมาก
   ไม่ต้องเชื่อมต่อบัญชี GitHub ผ่าน Apps Script

ข้อมูลสำรอง HTML
- ชื่อสถานศึกษา, โลโก้, ภาพ Header, ข้อความ Header, เมนูสาธารณะ
- ข่าวประชาสัมพันธ์สาธารณะ, ชื่อ/ตำแหน่ง/ภาพผู้อำนวยการ (สำหรับหน้าที่มีกรอบผู้อำนวยการเดิม)
- Template, palette, การจัดวางข้อความ Header
- ไม่มีข้อมูลนักศึกษา รหัสผ่าน token รายการ User คะแนน TOP3 หรือข้อมูลระบบเข้าสู่ระบบ
  (ข้อมูลเหล่านั้นใช้ระบบสดตามเดิม ไม่ใช่ข้อมูลสำเนา V3)
- ไม่เก็บ snapshot ใน localStorage และไม่ใช้ snapshot เมื่อพบ session ผู้ดูแล
- ไม่รวม HTML ที่ผู้ใช้กรอกทั้งก้อน; คัดเฉพาะฟิลด์ที่ระบุและตรวจ URL
- snapshot อายุเกิน 6 ชั่วโมง, คนละ siteKey, คนละ URL /exec หรือข้อมูลไม่พร้อม จะข้าม snapshot
- ข้อมูลสำรองเป็นข้อมูลที่เปิดให้ทุกคนอ่านได้: โปรดอย่าใส่ข้อมูลส่วนบุคคลที่ไม่ควรเผยแพร่ในช่องข่าว/เมนู/ผู้อำนวยการสาธารณะ

Module1Admin(Dashboard)
- ยังคงใช้ Dashboard เปลี่ยนข้อมูลเดิมได้โดยใช้ฐานข้อมูลเดิม
- V3 ไม่ได้เปลี่ยนโค้ด Module1Admin และไม่ได้เพิ่ม webhook ตอนกดบันทึก
- การอัปเดตแบบ snapshot เกิดจาก GitHub Actions รอบถัดไปหรือ Run workflow
- ข้อมูลสดอาจมีระยะรอ cache Apps Script (FAST V1/V2 สูงสุดตามปกติ 10 นาที)
  การแก้ไขตรงชีตจาก Dashboard ที่ไม่ได้ล้าง cache จะรอ cache หมดอายุหรือ trigger อุ่น cache
- ไม่มีการรับรองตัวเลขเวลาโหลดจริงจนกว่าจะ deploy และวัดผล
- รูปภาพยังดึงจาก URL ต้นทาง: หากรูปใหญ่หรือโฮสต์ช้า อาจยังโหลดช้า
- ส่วนบริการนักศึกษา TOP 3, รายการ User, แหล่งเรียนรู้ และข้อมูลอื่นยังโหลดตามระบบเดิม

Rollback: Settings > Pages > Source > Deploy from a branch > main / (root)
ใช้ไฟล์ FAST V2 เดิมหากต้องการยกเลิก V3 และปิด workflow LP360 FAST V3 - Publish Pages

ทดสอบใน workspace:
- Node syntax check ผ่านสำหรับ JavaScript ที่แก้ในเว็บไซต์ทั้งสองชุดและ 3 แอป
- ตรวจ inline script และ marker ครบ 26 index
- sites-config.js ทั้งสองชุดไม่เปลี่ยนจาก FAST V2 ต้นทาง
- ทดสอบ allowlist, URL, mock success และ fallback เมื่อ API ไม่ตอบ
- ยังไม่ได้ deploy จริง ไม่ได้วัด Lighthouse และไม่ได้ทดสอบการบันทึก Dashboard จริง
