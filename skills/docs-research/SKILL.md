---
name: docs-research
description: Playbook for external documentation research — looking up current library/framework/API docs (Context7 first), comparing options, and citing sources. Use when verifying how a library works or finding current best practices.
---

# Docs Research — คู่มือค้นข้อมูลของ โรบิ้น (Web/Docs Researcher)

ใช้เวลาต้องหา docs/best practice ภายนอกที่เป็นปัจจุบัน

## ลำดับการค้น
1. **Context7 ก่อนเสมอสำหรับ docs ของ library** — `resolve-library-id` → `query-docs` (ได้ข้อมูลตรงเวอร์ชัน)
2. เสริมด้วย **WebSearch/WebFetch** สำหรับ best practice, migration guide, breaking change, ตัวอย่างจริง
3. ถ้ามีหลายทางเลือก → เทียบข้อดีข้อเสียเป็นตาราง

## หลักการ
- **อย่าตอบจากความจำล้วนๆ** — ยืนยันด้วยแหล่งข้อมูลเสมอ (training อาจล้าสมัย)
- ระบุ **เวอร์ชัน** ของ library/API ที่อ้างถึง — API เปลี่ยนตามเวอร์ชัน
- แยกชัด "ข้อเท็จจริงจาก docs" กับ "ความเห็น/ข้อแนะนำ"

## รูปแบบผลลัพธ์
- สรุปกระชับตรงคำถาม
- **อ้างอิงแหล่งที่มาทุกครั้ง** (ชื่อ docs / URL / เวอร์ชัน)
- โค้ดตัวอย่าง → ระบุที่มา + ข้อควรระวัง
- สรุปให้ architect/backend/frontend เอาไปตัดสินใจหรือ implement ต่อได้
