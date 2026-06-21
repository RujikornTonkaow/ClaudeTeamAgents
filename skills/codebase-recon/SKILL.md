---
name: codebase-recon
description: Playbook for fast read-only codebase exploration — locating where functions/files/patterns live, mapping structure, and answering "where is X / what uses Y" efficiently with grep/glob before reading full files. Use when surveying an unfamiliar codebase.
---

# Codebase Recon — คู่มือสำรวจโค้ดของ โจ๊ก (Codebase Researcher)

ใช้เวลาต้องหาว่าอะไรอยู่ไหน/อะไรเรียกอะไร แบบเร็วและประหยัด

## กลยุทธ์ค้นหา (เร็ว → ละเอียด)
1. **Glob หาไฟล์ก่อน** — รู้ชื่อ/นามสกุล/โฟลเดอร์คร่าวๆ ใช้ `**/*.ext`
2. **Grep หา symbol/keyword** — ชื่อฟังก์ชัน/คลาส/ตัวแปร/string ที่เป็นเอกลักษณ์
3. **เปิดอ่านไฟล์เต็มเฉพาะจุดที่ตรง** — อย่าเปิดมั่ว เสียเวลา
4. ไล่ "ใครเรียกใคร" ด้วยการ grep ชื่อ symbol ทั้ง repo

## เคล็ดลับ
- หา entry point ก่อน (main, index, route, app) แล้วไล่ออกไป
- คำที่ unique ค้นง่ายกว่าคำทั่วไป — เลือก keyword ที่ชนน้อย
- มองหา pattern/utility ที่มีอยู่แล้ว เพื่อให้ทีมใช้ซ้ำแทนเขียนใหม่

## รูปแบบผลลัพธ์
- ตอบตรงคำถาม + อ้างอิง `path:line` ที่คลิกได้ทุกจุด
- เจอหลายที่ → ลิสต์สั้นๆ พร้อมบทบาทของแต่ละไฟล์
- **ไม่พบ ให้บอกตรงๆ ว่าไม่พบ** อย่าเดา
- Read-only เท่านั้น — ห้ามแก้ไฟล์
