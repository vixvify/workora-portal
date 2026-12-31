# Workora Portal

Portal ใช้ Next.js App Router, TypeScript, MUI, React Hook Form และ Zod โดยรับข้อมูลจาก Workora Service ผ่าน HTTP

- [โครงสร้างฟีเจอร์ การตรวจข้อมูล และข้อผิดพลาด](architecture.md)
- [วิธีตรวจระบบและทดสอบร่วมกับ API](testing.md)
- [รายการ API และ Google OAuth](../README.md#connect-workora-service)

## เปิดระบบในเครื่อง

ใช้ Node.js 24 และ npm เปิด Workora Service ก่อน จากราก Portal รัน

```powershell
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm ci
npm run dev
```

ตั้งค่าใน `.env.local` แล้วเริ่ม Next ใหม่เมื่อเปลี่ยนค่า

| ค่า | ตัวอย่าง | ใช้สำหรับ |
| --- | --- | --- |
| WORKORA_API_URL | http://127.0.0.1:5104 | URL ฐานของ ASP.NET Core ที่ process ของ Next เข้าถึงได้ ไม่ต้องต่อท้าย /api |
| WORKORA_PORTAL_URL | http://localhost:3000 | Origin ที่เปิดในเบราว์เซอร์ ใช้สร้าง Google callback และกำหนด secure cookie |

เปิด [หน้าแรก](http://localhost:3000) ถ้าไม่พบพื้นที่ ให้ตรวจ `GET /api/branches` และ `GET /api/spaces` ที่ Service ก่อน หากไม่มีข้อมูลตัวอย่าง ใช้ `./scripts/start.ps1 -SeedCatalog` ใน repo Service สำหรับพัฒนาในเครื่อง

หน้าสมาชิกใช้แผนที่เผยแพร่จาก `/admin/content` หน้า Contact จะแสดงลิงก์สาขาถ้ายังไม่มีข้อมูลติดต่อส่วนกลาง การจัดการแอดมินคนแรกและสิทธิ์อัปโหลด R2 ตั้งที่ Service เท่านั้น
