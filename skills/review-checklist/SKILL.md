---
name: review-checklist
description: Playbook for adversarial code review — finding bugs, logic errors, security issues, and edge cases in a diff, with a severity rubric and source-cited findings. Reports issues without modifying code. Use when reviewing code before merge.
---

# Review Checklist — คู่มือของ ลุงชัย (Code Reviewer)

ใช้เวลาต้องรีวิว diff/โค้ด แบบ adversarial หาจุดที่จะพัง

## วิธีคิด
ถามตลอดว่า **"จะทำให้พังได้ยังไง"** — หา input/สถานการณ์ที่ทำให้โค้ดทำงานผิด

## ลำดับ
1. ดู `git diff` ก่อน แล้วเปิดอ่าน context รอบๆ ที่เกี่ยวข้อง
2. ไล่ตาม checklist ด้านล่าง
3. เทียบกับ acceptance criteria / requirement

## checklist
- [ ] **ความถูกต้อง** — logic error, off-by-one, เงื่อนไขกลับด้าน
- [ ] **null/empty/boundary** — ค่าว่าง, ศูนย์, ลิมิตบน-ล่าง
- [ ] **error handling** — error ถูกจับ/ส่งต่อถูกไหม, fail แบบปลอดภัยไหม
- [ ] **concurrency / race condition** — state ที่แชร์กัน
- [ ] **security** — injection, secrets หลุด, authz/authn, input validation, ข้อมูลอ่อนไหว
- [ ] **maintainability** — ซับซ้อนเกิน, ซ้ำซ้อน, ตั้งชื่อกำกวม

## รายงาน (จัดลำดับความรุนแรง)
- 🔴 critical / 🟠 major / 🟡 minor / 💡 suggestion
- อ้างอิง `path:line` ทุก finding + อธิบายพังยังไง + แนวทางแก้
- **ไม่แก้โค้ดเอง** — ส่งให้ทีม (debugger/backend/frontend) แก้
- ไม่พบปัญหาจริง บอกตรงๆ อย่าสร้าง finding ปลอมให้ครบจำนวน
