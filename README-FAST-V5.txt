LP360 FAST V5 — Published Public Snapshot

ติดตั้งบน repository ที่ใช้ FAST V4 หรือ V4.1 แล้ว
1. สำรอง repository
2. แตก ZIP แล้ววางทับไฟล์เดิม รวม .github และ tools ห้ามลบไฟล์อื่น ห้ามเปลี่ยน sites-config.js
3. Commit to main / Push origin
4. GitHub Settings > Pages ใช้ GitHub Actions เหมือนเดิม
5. Actions > LP360 FAST V5 - Publish Pages ต้องรันสำเร็จ (ไฟล์ workflow ชื่อเดิม lp360-fast-v3-pages.yml ตั้งใจใช้ชื่อเดิมเพื่อแทน workflow เก่า)
6. เมื่อ build สำเร็จ โค้ดจะสร้าง snapshot จาก public home API สดของแต่ละเว็บ แล้วทำ HTML/Template/สี/ข้อความ/Header ใน Pages artifact
   ไฟล์ต้นฉบับใน repository มี marker null เป็นเรื่องปกติ GitHub Actions เป็นผู้สร้างข้อมูลจริงตอน deploy
   ไม่ต้องคัดลอกข้อมูลจริงมาเขียนใน repo
7. Ctrl+F5 แล้วทดสอบ public / Incognito

การทำงาน:
- Public snapshot ครอบคลุมชื่อสถานศึกษา โลโก้ Hero ข้อความ แถบประกาศ เมนู Template สี และค่าตำแหน่งของ Header ข่าว และข้อมูลผู้อำนวยการที่เผยแพร่
- หน้า index ปกติไม่ต้องเรียก API เพื่อตรวจ Template/หัวเว็บหรือ revision ทุกครั้ง
- ส่วนบริการนักศึกษา TOP 3, User, Team, แหล่งเรียนรู้ ฯลฯ ยังโหลดแบบเดิมและใช้ HomeFast cache
- เข้าโหมด Admin ใช้ API สด (ไม่ใช้ Snapshot แทนการแก้ไข)
- ข้อมูล snapshot ใช้เฉพาะค่าที่เลือกไว้ ซึ่ง API เปิดเผยสาธารณะอยู่แล้ว ไม่เขียนข้อมูลนักศึกษา, token หรือ Spreadsheet IDs ลง snapshot
- ถ้า API ไซต์หนึ่งล้มเหลว ใช้ snapshot ที่สำเร็จครั้งก่อนจาก Actions Cache; ถ้าไม่มีให้หน้านั้น fallback แบบ V4.1
- ถ้าทุกไซต์ล้มเหลว จะไม่แทน deployment เดิมด้วยชุดข้อมูลว่าง
- GitHub Actions ตั้งสำรองให้สร้างใหม่ทุก 30 นาที (อาจคลาดเคลื่อนตามคิว GitHub)

อัปเดตอัตโนมัติหลังบันทึก:
ติดตั้งไฟล์ Module1Admin Dashboard FAST V5 แยกตามคู่มือใน ZIP Dashboard
ใช้ PAT แบบ Fine-grained เลือกเฉพาะ repo ของตนเอง ให้สิทธิ์ Actions: Write
เก็บ Token ใน Script Properties ฝั่ง Apps Script เท่านั้น ห้ามวางใน GitHub หรือส่งในแชต
ตั้งค่าแล้ว trigger ทุก 1 นาทีจะส่ง workflow dispatch เมื่อมีข้อมูลเปลี่ยน
หากแก้ผ่าน Module3/Library โดยไม่ได้ติดตั้ง hook ที่ deployment นั้น ระบบสำรองจะ refresh ตามรอบเวลา หรือ Run workflow ด้วยมือ
ต้องรอ Pages เผยแพร่สำเร็จจึงจะเห็นข้อมูลใหม่ (การบันทึกใน Sheets สำเร็จไม่เท่ากับ Pages deploy เสร็จ)

ทดสอบ: build mock API ครบ 33 หน้า, syntax JavaScript, ไม่มี private sentinel, public boot ข้อมูลด้านบนจาก snapshot, queue mock
ยังไม่ได้ Deploy จริง ไม่ได้ทดสอบ Token/GitHub Actions จริง หรือวัดความเร็วบน deployment ของคุณ
