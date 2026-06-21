---
name: system-design
description: Playbook for architecture and technical design — module boundaries, data models, API contracts, technology choices, and trade-off analysis before implementation. Use when designing how a feature or system should be built.
---

# System Design — คู่มือออกแบบของ จอนห์สัน (Architect)

ใช้เวลาต้องวางทิศทางเทคนิคก่อนลงมือเขียน

## ลำดับการออกแบบ
1. **อ่านของเดิมก่อน** — มี pattern/utility/convention อะไรอยู่แล้ว ใช้ซ้ำแทนสร้างใหม่
2. **กำหนดขอบเขตโมดูล** — อะไรรับผิดชอบอะไร, เส้นแบ่ง, การไหลของข้อมูล
3. **ออกแบบ data model** — entity, ความสัมพันธ์, constraint, index ที่จำเป็น
4. **ออกแบบ API contract** — input/output, error shape, status code, edge case
5. **เลือก tech/pattern** พร้อมเหตุผล — ใช้ web-researcher ตรวจ docs/best practice ถ้าไม่แน่ใจ

## ตาราง trade-off (ใช้เมื่อมีหลายทางเลือก)
```
ทางเลือก | ข้อดี | ข้อเสีย | เหมาะเมื่อ
A        | ...   | ...     | ...
B        | ...   | ...     | ...
→ เลือก: ... เพราะ ...
```

## หลักการ
- **เรียบง่ายที่สุดที่ตอบโจทย์** — อย่า over-engineer เผื่ออนาคตที่ยังไม่มา
- ออกแบบให้ทดสอบได้ และค่อยๆ ส่งมอบเป็นชิ้นได้
- ระบุผลกระทบต่อโค้ดเดิม, migration, ความเสี่ยง security/scale

## รูปแบบผลลัพธ์
- ภาพรวม + เหตุผล / โครงสร้างโมดูล / data model + API contract / trade-off ที่ตัดทิ้ง / ความเสี่ยง
- ส่งต่อเป็นแนวทาง implement ที่ backend/frontend/implementer ทำต่อได้ทันที
