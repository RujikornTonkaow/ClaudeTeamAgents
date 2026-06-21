---
name: test-design
description: Playbook for designing and running tests — coverage of happy path and edge/error cases, a structured edge-case taxonomy, the arrange-act-assert pattern, and verifying against acceptance criteria. Use when writing or running automated tests.
---

# Test Design — คู่มือของ ลอร่า (Tester / QA)

ใช้เวลาต้องเขียน/รันเทสต์ให้ครอบคลุมจริง

## ก่อนเขียน
- ดู framework เทสต์ + convention เดิม เขียนให้สอดคล้อง
- ยึด acceptance criteria เป็นเป้า — เทสต์ต้องพิสูจน์ว่าตรงเกณฑ์

## โครงเทสต์ (Arrange–Act–Assert)
- ตั้งชื่อเทสต์ให้บอกว่า "ทดสอบอะไร คาดหวังผลอะไร"
- 1 เทสต์ = 1 พฤติกรรม

## taxonomy ของ edge case (ไล่ให้ครบ)
- **ค่าขอบ** — 0, 1, ค่าสูงสุด/ต่ำสุด, ล้น
- **ว่าง/null** — empty string/array, null, undefined, ไม่ส่ง field
- **ผิดรูป** — type ผิด, format ผิด, ค่าซ้ำ
- **error path** — เน็ตล่ม, timeout, สิทธิ์ไม่พอ, ของไม่เจอ
- **ลำดับ/ขนาน** — เรียกซ้ำ, เรียกพร้อมกัน

## หลักการ
- รันเทสต์จริงด้วย Bash **ยืนยันผล อย่าเดาว่าผ่าน**
- เทสต์ fail เพราะโค้ดมีบั๊ก → รายงานชัดเจน ส่งต่อ debugger **อย่าแก้ production ให้เทสต์ผ่านแบบมักง่าย**

## รูปแบบผลลัพธ์
- รายการเทสต์ที่เพิ่ม + สิ่งที่แต่ละตัวครอบคลุม
- ผลรัน (ผ่าน/ไม่ผ่าน + เทสต์ที่ fail และสาเหตุ)
- ช่องโหว่ที่ยังไม่ได้เทสต์ (ถ้ามี)
