# การเพิ่มหรือแก้ฟีเจอร์

1. วาง route และ metadata ใน [src/app](../src/app) ใช้ AppRoutes เพื่อสร้างลิงก์และรักษาค่าค้นหาเมื่อต้องลงชื่อเข้าใช้
2. วาง form ใน `features/<feature>/components` ใช้ React Hook Form กับ Zod และส่วนประกอบ MUI กลางที่ [shared/components/ui](../src/shared/components/ui) ตรวจ input ซ้ำใน Server Action ก่อนเรียก service
3. ประกอบ dependency ผ่าน [container.ts](../src/container.ts) ส่งต่อจาก action หรือ page ไป service, repository port และ HTTP repository ตามลำดับ
4. Repository รับผิดชอบ path, query และ schema ผลลัพธ์ ใช้ [WorkoraHttp](../src/shared/lib/workora-http.ts) และส่งต่อ error เดิมให้ service
5. ใช้ [createServiceRequest](../src/shared/lib/service-request.ts) กับ handler ใน `server/*.errors.ts` ของโมดูล เลือกข้อความภาษาไทยจาก `*.constants.ts` และรักษา HTTP status กับ API code ไว้ แปลงเป็นข้อมูลว่างเฉพาะกรณีที่กำหนด เช่น CONTACT_UNAVAILABLE
6. ใช้ factory เมื่อต้องเลือกฟิลด์หรือปรับรูปแบบสำหรับแสดงผล ส่ง field error ให้ฟอร์มและใช้ Sonner แจ้งผล ห้ามส่ง exception ภายในหรือ session token ให้ Client Component

## การจอง

`/spaces` เก็บตัวกรองใน URL ช่วงเวลาต้องว่างต่อกัน ใช้ `matchingStartHour` จาก API เพื่อเปิดรายละเอียดพร้อมเวลาเดิม ก่อนยืนยันให้ขอราคาใหม่จาก Service เสมอ ราคาและสถานะจาก Service เป็นข้อมูลอ้างอิง ถ้าได้ SLOT_UNAVAILABLE ให้ผู้ใช้เลือกใหม่

`/bookings` แสดงเฉพาะประวัติของผู้ใช้และการชำระเงินแบบ Mock ปุ่มปฏิทินเรียก Server Action ซึ่งขอไฟล์จาก ASP.NET Core ด้วย session ของผู้ใช้ การยกเลิกหลังนำเข้าไฟล์ .ics ต้องแก้ในแอปปฏิทินเอง

## ขอบเขตของ Next.js

API ธุรกิจอยู่ที่ ASP.NET Core ส่วน callback `/api/auth/google/callback` ใน Next ใช้คืนผู้ใช้จาก Google เข้าสู่ Portal และตรวจข้อมูลการเริ่มลงชื่อเข้าใช้ เบราว์เซอร์เก็บ session ใน HttpOnly cookie และ Service เป็นผู้ตรวจ role ทุกครั้งที่เข้าถึงข้อมูลแอดมิน
