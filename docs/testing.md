# วิธีตรวจ Portal

ใช้ Node.js 24 และรันจากราก repo หลัง `npm ci`

| คำสั่ง | สิ่งที่ตรวจ |
| --- | --- |
| `npm test` | Unit tests ของ schema, service, การแปลง error และการคำนวณช่วงเวลา |
| `npm run check` | ESLint, TypeScript, unit tests และ Next production build ตามลำดับเดียวกับ CI |
| `npm run smoke` | ตรวจ HTML หน้าสาธารณะและการส่งผู้ใช้ที่ยังไม่ล็อกอินไปหน้า login ของระบบที่เปิดบน localhost:3000 |
| `npm run smoke -- http://127.0.0.1:3001` | ตรวจ Portal ในเครื่องที่ใช้พอร์ตอื่น |

[Smoke test](../scripts/smoke.mjs) อ่านหน้าเว็บโดยไม่แก้ข้อมูล ตรวจคู่กับ API ที่เปิดอยู่ [CI](../.github/workflows/ci.yml) รันชุด check โดยไม่ต้องเปิด API

## ตรวจร่วมกับ Service

ใช้ PowerShell 7.4 ขึ้นไปและ Docker Desktop รันจาก Portal โดยให้ Service อยู่ในโฟลเดอร์ข้างกัน

```powershell
npm run check
../workora-service/scripts/test-integration.ps1 -PortalPath .
```

Service สร้าง PostgreSQL และ API แยกชั่วคราวแล้วเรียก [ตัวรัน Portal](../scripts/test-integration.mjs) ซึ่งเปิด Next จาก build ล่าสุดและรัน smoke ตามด้วย [integration tests](../tests/integration) ทีละไฟล์ ครอบคลุมการสร้างบัญชี การจองชนกัน การเข้าถึงประวัติ การยกเลิก การสมัครสมาชิก และการแก้ข้อมูลแอดมิน

อย่าชี้ integration tests ไปยังฐานข้อมูลใช้งาน ชุดทดสอบมีการสมัครสมาชิก สร้างรายการจอง และเผยแพร่เนื้อหาทดสอบ การเรียกไฟล์ทดสอบโดยไม่มี environment อาจทำให้ Node รายงาน skipped ให้ใช้คำสั่งข้างต้นเพื่อเตรียมค่าครบ

## ตรวจหน้าจอเมื่อแก้ UI

ทดสอบด้วยหน้าจอมือถือและเดสก์ท็อป เลือกเวลาและจำนวนชั่วโมงที่หน้า `/spaces` แล้วตรวจว่าค่ายังอยู่หลังเข้าสู่ระบบ ลองเลือกช่วงที่ว่างไม่ครบ ตรวจว่าระบบไม่ลดจำนวนชั่วโมงเอง จากนั้นจองด้วย Mock และตรวจไฟล์ปฏิทินก่อนยกเลิก ลองใช้คีย์บอร์ด กรอกข้อมูลไม่ครบ และตรวจข้อความภาษาไทยที่ฟอร์ม
