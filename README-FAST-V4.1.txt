LP360 FAST V4.1 - Header fix (17 ธันวาคม 2569)
ใช้กับ GitHub repository ที่อัปเดต FAST V4 แล้ว

สาเหตุที่พบในการเปิดเว็บไซต์ตำบลคลองหนึ่งจริง:
hero-content-editor.js: ReferenceError: savingHero is not defined
ทำให้ callback ของตำแหน่ง Header ไม่เสร็จ และ FAST V4 ซ่อนส่วนหัวรอจน timeout
การซ่อนทั้งหน้าและรอ image/logo/ทุก callback ทำให้เกิดหน้าว่างและ retry

การแก้ไข:
- ย้าย savingHero และ unsavedHero ไปยัง scope ที่ทั้ง editor และ initialization ใช้งานร่วมกัน
- ไม่มีการซ่อน main/footer อีกต่อไป เปิดส่วนหัวอัตโนมัติเมื่อครบ 1000ms (หลัง boot JS เริ่มทำงาน)
  หรือเมื่ออ่านข้อมูลสำคัญพร้อม หรือเมื่อเกิด error แล้วแต่ว่ากรณีใดเกิดก่อน
- แยก HomeFast (ใช้ server cache ตามเดิม) จาก UI Critical (fresh=1) 
- โหลด logo, Header, ชื่อเว็บไซต์, เมนูจาก endpoint images โดยตรง
  และข้อความ Header/footer/contact จาก aboutPages โดยตรง เพื่อไม่รอ full home data
- ใช้ fallback endpoint เดิมหาก API บางตัวล้มเหลว; ไม่ค้างอยู่ที่หน้าจอสีเทา 
- ใช้ Cache ของรายการส่วนล่างเพื่อให้โหลดเร็วขึ้น; หาก API ล่าช้าอาจใช้ cache ล่าสุด
  และหาก API ล้มเหลวอาจใช้ cache เก่าหรือค่าเริ่มต้น
- Header จะแสดงโครงและข้อมูลที่โหลดได้ก่อน ส่วนภาพจริง/ข้อมูลใหม่อาจเติมภายหลัง
  เมื่อ Apps Script/รูปภาพตอบช้า (จึงอาจเห็นค่าเริ่มต้นหรือธีมเดิมชั่วคราว)
- ปรับรูป Hero บนมือถือให้ preload และ render ขนาดเดียวกัน

วิธีติดตั้ง:
1. สำรอง repository ปัจจุบัน
2. แตก ZIP และคัดลอกไฟล์ไปวางทับใน repository FAST V4 ที่ตรงกับชื่อ
   ห้ามลบไฟล์เดิมทั้งหมด ห้ามแก้ sites-config.js / URL /exec
3. ไม่ต้องแก้ Apps Script ใหม่เพื่อใช้แพตช์นี้
4. Commit to main > Push origin แล้วรอ GitHub Actions Publish Pages สำเร็จ
5. เปิดหน้าเว็บแบบ Incognito หรือ Ctrl+F5 เพื่อทดสอบ JavaScript รุ่นใหม่

ข้อจำกัด: แพตช์นี้ลดเวลาปิดกั้นการแสดงผล ไม่รับประกันว่าภาพจริงโหลดเสร็จภายใน 1 วินาที
เมื่อ Apps Script ช้าข้อมูลจะทยอยแสดง และ Cache ส่วนล่างอาจมีความหน่วงในการอัปเดต
ทดสอบ syntax และ JavaScript จำลอง รวมถึงจำลอง API ค้าง/ล้มเหลวและ regression ของ savingHero
ตรวจข้อผิดพลาด FAST V4 ที่เว็บจริงแล้ว แต่ยังไม่ได้ Deploy/test V4.1 ที่เว็บจริง
