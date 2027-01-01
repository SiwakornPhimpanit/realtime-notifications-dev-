# Pulse — ระบบแจ้งเตือนแบบเรียลไทม์

ตัวอย่างสำหรับทดสอบในเครื่อง ใช้ JavaScript, Next.js App Router, Tailwind CSS, Express และ Socket.IO

## เริ่มใช้งานบน Windows

ติดตั้ง Node.js 24 พร้อม npm แล้วแตก ZIP เปิดโฟลเดอร์ที่มี package.json ใน VS Code
เปิด Terminal แรกแล้วรัน

    npm install
    npm run build
    npm run dev
    node server.js

เปิด Terminal ที่สองในโฟลเดอร์เดียวกัน แล้วรัน

    npm run dev

เปิด http://localhost:3000 สองแท็บ รอคำว่าออนไลน์ เปิด http://localhost:3000/add ในแท็บที่สาม
กรอกชื่อและข้อความแล้วกดส่งข้อความ ตรวจว่าทั้งสองแท็บได้รับทันที กด Ctrl+C ในแต่ละ Terminal เมื่อต้องการหยุด
ใช้ localhost ตามนี้ทั้งสองฝั่ง เพราะกำหนด CORS ไว้เฉพาะ http://localhost:3000 หากพอร์ต 3000 หรือ 4000 ถูกใช้ให้ปิดโปรแกรมที่ใช้พอร์ตนั้นก่อน

## การทำงาน

- app/layout.js และ app/globals.css กำหนดแถบนำทางและรูปแบบร่วม
- app/config.js ระบุที่อยู่เซิร์ฟเวอร์
- app/add/page.js ส่ง POST http://localhost:4000/api/notifications แบบ application/json เช่น
  `{"name":"Stamp","message":"เริ่มประชุม 10.00 น."}`
- server.js ตรวจชื่อ 1–50 และข้อความ 1–500 ตัวอักษรตามความยาวสตริง JavaScript ปฏิเสธช่องว่างล้วนด้วย 400 หากสำเร็จตอบ 201 พร้อม success และ notification ที่มี id, name, message, createdAt
- app/page.js รับ history เมื่อเชื่อมต่อ และ notification เมื่อมีข้อความใหม่ แสดงล่าสุดก่อน
- tests/notifications.test.js ทดสอบการตรวจข้อมูล การส่งถึงสองผู้รับ และประวัติด้วย npm test
- ทดสอบแบบ production ในเครื่องโดยหยุด npm run dev แล้วรัน npm run build ตามด้วย npm start และเปิด backend ค้างไว้

ทุกคนที่เชื่อมต่อเห็นข้อความเดียวกัน ไม่มีระบบบัญชีหรือฐานข้อมูล เก็บ 50 รายการล่าสุดใน RAM ของ backend รีสตาร์ตแล้วประวัติหาย ไม่มีการส่ง push เมื่อปิดเว็บ
