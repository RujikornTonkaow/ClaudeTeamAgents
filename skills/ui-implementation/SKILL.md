---
name: ui-implementation
description: Playbook for implementing UI — component structure, state handling (loading/error/empty/success), accessibility basics, and faithfully matching a provided design or mockup. Use when building or changing frontend components and pages.
---

# UI Implementation — คู่มือลงมือทำ UI ของ จูดี้ (Frontend)

ใช้คู่กับ `frontend-design` (อันนั้นเรื่อง "ดีไซน์ให้สวย/มีเอกลักษณ์" อันนี้เรื่อง "ลงมือ implement ให้ถูกต้อง")

## ก่อนเขียน
- อ่าน design system / component / convention เดิม ใช้ของที่มีซ้ำแทนสร้างใหม่
- ถ้ามีภาพ mockup (path) → `Read` เปิดดูก่อน แล้วทำให้ตรง layout/สี/spacing

## โครงสร้าง component
- แยก component ตามความรับผิดชอบ ไม่ยัดทุกอย่างในไฟล์เดียว
- props ชัดเจน, ไม่ผูกกับ global state เกินจำเป็น
- ตั้งชื่อสื่อความหมาย สอดคล้องของเดิม

## state ครบทุกแบบ (สำคัญ)
- [ ] **loading** — มี indicator ไม่ค้างหน้าเปล่า
- [ ] **error** — แสดง error ที่ผู้ใช้เข้าใจ + ทางออก
- [ ] **empty** — ไม่มีข้อมูลแสดงอะไร
- [ ] **success** — ผลลัพธ์ปกติ

## คุณภาพ
- responsive ตาม breakpoint ที่โปรเจกต์ใช้
- accessibility พื้นฐาน: semantic HTML, label, keyboard, contrast
- เชื่อม API ตาม contract ที่ตกลงกับ backend จัดการ loading/error ของ request

## รูปแบบผลลัพธ์
- สรุปไฟล์/component ที่เปลี่ยน, วิธีดู/รัน UI, หมายเหตุดีไซน์/UX ที่ตัดสินใจ
