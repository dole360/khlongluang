LP360 FAST V2 — คลองหลวง
========================
ปรับจาก khlongluang-main (2)(1).zip โดยใช้การเพิ่มประสิทธิภาพของ hangchat FAST
ทั้ง 12 หน้า index: อำเภอ 1 + ตำบล/ศรช. 10 + ห้องสมุด 1

รักษา HTML ของแต่ละหน้าเดิมทั้งหมด (DOM IDs เดิมครบ)
รักษา sites-config.js เดิมทุก byte (URLs /exec, ชื่อหน่วยงาน, ไอคอน, cache prefix)
รักษา CNAME, โครงสร้างโฟลเดอร์, แหล่งข้อมูลเดิม, เมนู, login และ user_all.html
ไม่คัดลอกค่า /exec หรือฐานข้อมูลของห้างฉัตรมาใช้ที่คลองหลวง

ส่วนที่เพิ่มความเร็ว:
- HTML แสดงชื่อหน่วยงานและโครงหน้าได้ทันที ไม่ซ่อน body รอ Apps Script
- homefast prefetch ชุดเดียว; ตัดคำขอ homecritical ที่ไม่จำเป็น
- Template/Hero/สี ใช้ uicritical ร่วมกันเมื่อ backend รองรับ field color
  ถ้า backend เดิมไม่รองรับ จะ fallback ไป templatecolorsetting เดิม
- แคชเบราว์เซอร์และคำขอใช้ร่วมกัน; key ของ homefast ผูกกับ URL /exec
- ใช้ Lazy Loading ส่วนล่าง และรูปภาพกิจกรรม
- Google Drive Hero มือถือ 960px / desktop 1800px
- ฟอนต์และ CSS popup โหลดโดยไม่กั้นการแสดงหน้า HTML
- ตัวแปลง SEO ใช้ชื่อหน่วยงานจาก config ในข้อความเริ่มต้นด้วย

วิธีติดตั้ง:
1. สำรอง repository เดิม
2. แตก ZIP แล้วนำไฟล์ภายในโฟลเดอร์ khlongluang-main ไปวางทับใน repository เดิม
   อย่าวางโฟลเดอร์ซ้อนลงไปอีกระดับ
3. รอ GitHub Pages deploy เสร็จ และทดสอบ Incognito / Ctrl+F5
4. ดูที่หน้าอำเภอ: ภาพผู้อำนวยการ, TOP 3, รายการ User คงอยู่ครบ
5. หากต้องการความเร็วฝั่ง Apps Script แบบเดียวกับห้างฉัตร ต้องปรับ backend
   ของคลองหลวงเองด้วยระบบ lazy initialization และ Warm Cache
   ห้ามแทน รหัส.js ของอีกอำเภอโดยไม่ตรวจ Spreadsheet IDs/Script Properties
   ZIP นี้แก้เฉพาะ frontend ตามไฟล์ที่ส่งมา

ทดสอบ:
- DOM IDs ทั้ง 12 หน้าเหมือนต้นฉบับ
- ตรวจ local JS/CSS และลิงก์หน้าอำเภอมีไฟล์ครบ
- ตรวจ JavaScript syntax ผ่าน
- จำลองข้อมูล boss, TOP 3 และ usercards แสดงผลครบ
ยังไม่ได้ทดสอบ Apps Script production และยังไม่รับประกันจำนวนวินาทีจริง
การเห็น Template เริ่มต้นสั้น ๆ ก่อนค่าจริงมาถึงเป็นผลของ Progressive Loading
