---
name: api-design
description: Playbook for server-side implementation — API/endpoint conventions, request validation, consistent error models, status codes, database/migration safety, and security checks (authz, injection, secrets). Use when building or changing backend APIs and business logic.
---

# API Design — คู่มือฝั่งเซิร์ฟเวอร์ของ ดอน (Backend)

ใช้เวลาต้องเขียน/แก้ API, business logic, ฐานข้อมูล

## ก่อนเขียน
- อ่าน convention เดิม (รูปแบบ route, error, naming) แล้วทำให้กลมกลืน
- ยึด API contract ที่ตกลงกับ architect/frontend

## checklist endpoint
- [ ] **validate input** ทุก field (type, required, range, format)
- [ ] **error model สม่ำเสมอ** — โครง response เดียวกันทั้งระบบ + status code ถูกต้อง (400/401/403/404/409/422/500)
- [ ] **authz/authn** — ตรวจสิทธิ์ก่อนทำงาน ไม่ใช่หลัง
- [ ] **idempotency / side effect** — เรียกซ้ำแล้วปลอดภัยไหม
- [ ] ข้อความ error มีประโยชน์ ไม่หลุดข้อมูลอ่อนไหว

## ฐานข้อมูล
- migration ต้อง reversible/ปลอดภัย, ระวัง lock บนตารางใหญ่
- ใส่ index ตาม query จริง, ระวัง N+1
- **ห้าม string-concat SQL** — ใช้ parameterized query เสมอ

## security (ตรวจทุกครั้ง)
- SQL/command injection, secrets ไม่ commit, authz ทุก path, rate-limit จุดเสี่ยง

## รูปแบบผลลัพธ์
- สรุปไฟล์/จุดที่เปลี่ยน, วิธีรัน/ทดสอบ, migration ที่ต้องรันก่อน
