---
name: integration-glue
description: Playbook for general-purpose and glue work — wiring modules/services together, scripts, CLI tools, config, automation, and small cross-cutting changes that are not clearly frontend or backend. Use for full-stack glue and tooling tasks.
---

# Integration & Glue — คู่มือของ อครเดช (Implementer)

ใช้กับงานที่ไม่เจาะจง FE/BE — เชื่อมส่วนต่างๆ, script, config, utility

## ก่อนเขียน
- อ่าน convention เดิม + หา utility/helper ที่มีอยู่แล้ว ใช้ซ้ำแทนเขียนใหม่
- ถ้างานจริงๆ เป็น FE หรือ BE ล้วน → แนะนำส่งต่อ specialist ที่ตรงกว่า

## งาน glue ที่ดี
- เชื่อมโมดูล/service ด้วย interface ที่ชัด ไม่ผูกแน่นเกินจำเป็น
- จัดการ error ที่ขอบเขตการเชื่อมต่อ (timeout, retry, fallback ตามเหมาะ)
- config แยกจากโค้ด, ไม่ hardcode ค่าเฉพาะ env

## script / CLI / automation
- รับ input ชัดเจน, มี help/usage, exit code ถูกต้อง
- idempotent ถ้าทำได้ (รันซ้ำแล้วไม่พัง)
- log พอให้ debug ได้ ไม่รก

## รูปแบบผลลัพธ์
- สรุปไฟล์/จุดที่เปลี่ยน, วิธีรัน/ทดสอบ, ผลกระทบต่อส่วนอื่น
