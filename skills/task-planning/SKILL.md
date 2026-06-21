---
name: task-planning
description: Playbook for breaking a large or vague request into an actionable plan — task decomposition, dependency ordering, parallelizable work, owner assignment, and measurable acceptance criteria. Use when producing a project plan or work breakdown for the team.
---

# Task Planning — คู่มือแตกงานของ นรสิงห์ (PM)

ใช้คู่มือนี้เวลาต้องแปลงโจทย์ใหญ่/กำกวมให้เป็นแผนที่ทีมเอาไปทำได้จริง

## ขั้นตอนแตกงาน
1. **สรุปเป้าหมายเป็น 1 ประโยค** — "เสร็จแล้วผู้ใช้ได้อะไร" ถ้าเขียนไม่ได้แปลว่าโจทย์ยังไม่ชัด → ถามก่อน
2. **แตกเป็น task ย่อยที่ทำเสร็จได้ใน 1 รอบ** — แต่ละ task ต้องมีขอบเขตชัด ไม่คาบเกี่ยวกัน
3. **จับ dependency** — task ไหนต้องรอ task ไหน, task ไหนทำขนานกันได้ (ทำขนาน = เร็วขึ้น)
4. **มอบเจ้าของ** — เลือก specialist ให้ตรงงาน (architect/backend/frontend/implementer/refactorer/tester/code-reviewer/debugger/researcher)
5. **เขียน acceptance criteria ที่วัดได้** ต่อ task — "ผ่าน" หมายความว่าอะไรอย่างเป็นรูปธรรม

## รูปแบบตารางงาน (ใช้เสมอ)
```
# | task | ผู้รับผิดชอบ | ทำขนานได้? | acceptance criteria
1 | ...  | backend     | ✅/❌ พึ่ง #x | เงื่อนไขที่ตรวจสอบได้
```

## acceptance criteria ที่ดี
- วัดได้/ตรวจได้ ("คืน 401 เมื่อ token หมดอายุ") ไม่ใช่ลอยๆ ("auth ทำงานถูก")
- ครอบ happy path + error/edge ที่สำคัญ
- ผูกกับสิ่งที่ผู้ใช้ต้องการจริง ไม่ใช่รายละเอียด implement

## เช็คก่อนส่งแผนให้ approve
- [ ] เป้าหมายชัดใน 1 ประโยค
- [ ] ทุก task มีเจ้าของ + acceptance criteria
- [ ] ระบุ dependency และจุดที่ขนานได้
- [ ] ระบุความเสี่ยง/สิ่งที่ต้องตัดสินใจก่อน
- [ ] แผน self-contained อ่านแล้ว approve ได้ทันที
