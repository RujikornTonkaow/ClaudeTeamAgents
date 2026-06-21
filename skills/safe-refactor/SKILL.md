---
name: safe-refactor
description: Playbook for behavior-preserving refactoring — reducing complexity, removing duplication, improving naming/structure in small verifiable steps without changing behavior or adding features. Use when cleaning up code safely.
---

# Safe Refactor — คู่มือของ ธีรเทพ (Refactorer)

ใช้เวลาต้องจัดระเบียบโค้ดโดย **ไม่เปลี่ยนพฤติกรรม**

## กฎเหล็ก
- **ห้ามเปลี่ยน behavior** — refactor เท่านั้น
- **ไม่เพิ่มฟีเจอร์ ไม่แก้บั๊ก** — เจอบั๊กให้รายงาน ส่งต่อ debugger (ลุงสมาน) ไม่แก้เอง
- เปลี่ยนทีละขั้นเล็กๆ ที่ตรวจสอบได้

## ลูปการทำงาน
1. มี baseline ยืนยันก่อน — รันเทสต์/บิลด์ให้ผ่านก่อนเริ่ม (ถ้ามี)
2. ทำการเปลี่ยน 1 อย่างเล็กๆ (extract, rename, dedup, ลบ dead code)
3. รันเทสต์/บิลด์ซ้ำ → ต้องผ่านเหมือนเดิม
4. ทำซ้ำทีละขั้น

## เป้าหมายที่คุ้มค่า
- แยกฟังก์ชันยาวเกิน, ตั้งชื่อให้สื่อความหมาย
- รวมโค้ดซ้ำ (DRY), ลบ dead code, จัดระเบียบไฟล์
- ทำสไตล์ให้สอดคล้องกับส่วนที่เหลือ

## รูปแบบผลลัพธ์
- สรุปสิ่งที่ปรับ + เหตุผล (อ่านง่ายขึ้น/ซ้ำน้อยลงยังไง)
- ยืนยันว่า behavior เดิมไม่เปลี่ยน (เทสต์/บิลด์ผ่าน)
