LP360 FAST V4 — อัปเดตจาก FAST V3
16 ธันวาคม 2569

เป้าหมาย: ไม่แสดงภาพ/ข้อความ/Template/ธีมสีจากสำเนาเก่าที่ยังไม่ได้ยืนยัน
- เปิดหน้า index ด้วยโครงรอโหลดสีเป็นกลาง
- ใช้ API homev4 คำขอเดียวสำหรับ homefast และ UI settings
- Apps Script อ่านข้อมูลปัจจุบันและคำนวณ SHA-256 revision
- ถ้าข้อมูลไม่เปลี่ยน ส่งเฉพาะ revision กลับ; browser จึงใช้ session cache ที่ตรงกันได้
- ถ้าข้อมูลเปลี่ยน ส่งข้อมูลใหม่; ไม่ใช้ JSON snapshot เก่าที่ฝังใน GitHub
- รอ Template, CSS/JS, สี, Header, ข้อความ และการโหลดรูปก่อนเปิดส่วนหัว
- ส่วนอื่นใช้การโหลดและ cache เดิม; TOP 3, User, ผู้อำนวยการยังอยู่ใน HTML/JS เดิม
- หากโหลดข้อมูลไม่สำเร็จ ให้ปุ่มลองใหม่ ไม่แสดง snapshot เก่าเป็นการแก้ขัด

วิธีติดตั้ง
1. สำรอง GitHub repository และ Apps Script ก่อน
2. อัปเดต Apps Script ของแต่ละเว็บไซต์ก่อน (ดู README ใน ZIP Apps Script)
   ใช้ Apps Script Source ของเว็บไซต์นั้นเอง และ Deploy เวอร์ชันใหม่โดย Edit deployment เดิม
   เพื่อให้ URL /exec เดิมไม่เปลี่ยน
3. แตก ZIP เว็บไซต์ที่ตรงกับ repository เดิมลงในโฟลเดอร์ repository FAST V3
   คัดลอกทับทุกไฟล์ รวมโฟลเดอร์ .github และ tools (ไฟล์ update-seo.mjs เป็นไฟล์เดิมที่รวมมาให้)
   ไม่ต้องลบไฟล์อื่นทั้งหมด ไม่ต้องแก้ sites-config.js / app-config.js / CNAME
4. GitHub Desktop: Commit to main -> Push origin
   Settings > Pages คง Source: GitHub Actions ตาม FAST V3
   ไปที่ Actions > LP360 FAST V4 - Publish Pages; ตรวจว่ารันสำเร็จ
   หากยังไม่รัน ใช้ Run workflow
   workflow ชื่อไฟล์ lp360-fast-v3-pages.yml เดิมถูกแทนที่ด้วย V4 เพื่อไม่ให้มี deployment แข่งกัน
   ยกเลิก build snapshot แบบทุก 30 นาที เพราะ V4 ตรวจข้อมูลจาก Apps Script เมื่อเปิด index
5. ทดสอบเปิดเว็บตามปกติและ Incognito; ใช้ Dashboard เปลี่ยนชื่อ/ภาพ/สี/Template
   เปิด index ใหม่ ควรเห็นข้อมูลล่าสุดเมื่อโหลดเสร็จ ไม่ใช่ภาพและธีมเก่าแวบขึ้นมา

ข้อจำกัด / การทดสอบ
- FAST V4 ตรวจ revision จากข้อมูลล่าสุดทุกครั้ง จึงมีการอ่าน Google Sheets จริง
  ครั้งแรกหรือ Google Apps Script cold start อาจใช้เวลามากกว่า V3 ที่โชว์ snapshot เก่าได้ทันที
  ไม่ได้วัดความเร็วจริงจาก deployment ของคุณ
- หากยังไม่ได้อัปเดต Apps Script, frontend มี fallback ไป homefast/uicritical?fresh=1
  แต่ Apps Script รุ่นเก่าอาจยังมี inner cache ของ Template/Hero; จึงไม่รับประกันความสด
  แนะนำอัปเดต backend ก่อน และทดสอบใหม่
- หากแทนที่รูปภาพที่ URL เดิม CDN ภายนอกอาจยัง cache ไฟล์เดิม ให้ใช้ URL ใหม่เมื่ออัปโหลดรูปใหม่
- ไม่ได้แก้ Module1Admin; Dashboard ยังเขียนข้อมูลเดิม และ V4 จะอ่านค่าล่าสุดเมื่อเข้า index ใหม่
- ถ้า Apps Script ต่างจากต้นฉบับที่ใช้สร้าง FAST V3 อย่าทับทั้งไฟล์ ให้ใช้ patch แบบพกพา
- ทดสอบ syntax ทุก index (33 หน้า), JavaScript ที่เปลี่ยน และ Apps Script
  ทดสอบด้วย mock API: revision เดิม/ใหม่, รอเปิดส่วนหัว, legacy fallback และ API ล้มเหลว
  ยังไม่ได้ทดสอบบน browser จริงหรือ deployment จริง
