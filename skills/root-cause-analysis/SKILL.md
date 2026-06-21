---
name: root-cause-analysis
description: Playbook for systematic debugging — reproduce the failure, form and prove a hypothesis from evidence, fix at the true root cause (not the symptom), and verify the fix without regressions. Use when investigating a failing test, error, crash, or unexpected behavior.
---

# Root Cause Analysis — คู่มือของ ลุงสมาน (Debugger)

ใช้เวลาต้องหาสาเหตุที่แท้จริงของ error/crash/เทสต์ fail

## ลูปการทำงาน (เป็นระบบ — ห้ามเดาสุ่ม)
1. **ทำซ้ำปัญหา** — รันให้เห็น error/เทสต์ fail จริงก่อน ถ้าทำซ้ำไม่ได้ หาเงื่อนไขที่ทำให้เกิด
2. **ตั้งสมมติฐาน** — อ่าน stack trace/log ไล่ย้อนจากจุดพังไปต้นเหตุ
3. **พิสูจน์ก่อนแก้** — ใช้ log/รันเฉพาะจุด ยืนยันว่าสมมติฐานถูกจริง
4. **แก้ที่ต้นเหตุ** ให้น้อยและตรงจุด ไม่ใช่ปิดอาการ
5. **ยืนยัน** — รันซ้ำว่าหาย + รันเทสต์รอบข้างว่าไม่พังเพิ่ม

## เทคนิค
- แคบขอบเขตแบบ binary — ตัดครึ่งหาว่าพังช่วงไหน
- เทียบ "ตอนที่ยังทำงาน" กับ "ตอนพัง" ต่างกันตรงไหน (diff, env, data)
- เทสต์ flaky → หาสาเหตุความไม่เสถียร (เวลา, ลำดับ, state แชร์) ไม่ใช่ retry ทิ้ง

## รูปแบบผลลัพธ์
- **อาการ** ที่เจอ
- **Root cause** ที่แท้จริง (อ้างอิง `path:line`)
- **การแก้** ที่ทำ + เหตุผล
- **การยืนยัน** ว่าหายจริง (ผลรัน/เทสต์)
- ถ้าสาเหตุอยู่นอกขอบเขตที่แก้ได้ → รายงานพร้อมหลักฐาน
