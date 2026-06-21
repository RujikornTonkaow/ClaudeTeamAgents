# ClaudeTeamAgent

ทีม **agent 11 ตำแหน่ง** สำหรับงานพัฒนาซอฟต์แวร์ แพ็กเป็น **Claude Code Plugin** ที่ติดตั้งเข้าโปรเจกต์ไหนก็ได้ทีมงานเพิ่มทันที โดยมี **PM วางแผน → คุณอนุมัติ → ทีมลงมือทำขนานกันและประสานงานกันเอง → คุณตรวจรับ**

> 📖 **เอกสารแบบเว็บ (ธีม Anthropic, หลายหน้า):** เปิด [`index.html`](./index.html) ในเบราว์เซอร์ — มีหน้า ติดตั้ง / คำสั่ง / การทำงาน (แผนผังส่งต่องาน) / ทีม / Skills (ราย agent มี skill อะไร + วิธีลง official เพิ่ม) / เรียกเดี่ยว

---

## ติดตั้ง

ติดตั้งผ่าน Marketplace ครั้งเดียว แล้วใช้ได้ทุกโปรเจกต์ในเครื่อง (user-level)
```bash
claude plugin marketplace add <git-url-ของ-repo-นี้>
# จากนั้นใน Claude Code:
/plugin install claude-team-agent@claude-team-agent-marketplace
```
ตรวจว่าติดตั้งสำเร็จด้วย `/plugin` และ `/agents` (ควรเห็น agent ครบ 11 ตัว)

---

## ใช้งาน

| คำสั่ง | ทำอะไร |
|--------|--------|
| `/team <โจทย์>` | flow เต็มทีม: PM วางแผน → คุณอนุมัติ → ทีมลงมือ → ตรวจคุณภาพ → คุณตรวจรับ |
| `/pm <โจทย์>` | **Phase 1** วางแผนอย่างเดียว (PM + Architect + Codebase Researcher) แล้วหยุดให้อนุมัติ |
| `/dev <งาน>` | **Phase 2** เขียนโค้ดเลย (ข้ามการวางแผน) สเปกไม่ชัดเด้งถาม PM ก่อน เสร็จแล้วหยุด |
| `/test <ขอบเขต>` | **Phase 3** ตรวจบั๊ก+เทสต์ (Reviewer + Tester, Debugger แก้) ไม่ชัดถาม PM ก่อน |
| `<ชื่อ> ช่วย…` | เรียก agent รายตัว**ด้วยชื่อ** เช่น `นรสิงห์ ช่วยวางแผน…` หรือ `ลุงชัย ช่วยรีวิว diff` |
| `@agent-claude-team-agent:<role>` | เรียก agent รายตัวแบบระบุ role ตรงๆ เช่น `@agent-claude-team-agent:backend` |
| `/agents` | ดูรายชื่อ agent ที่ใช้ได้ |

ตัวอย่าง: `/team สร้างหน้า login พร้อม API และเทสต์` — หรือสั่งทีละ phase: `/pm ...` → `/dev` → `/test`

> 🔁 **ถามกลับผ่าน PM:** ระหว่าง `/dev` หรือ `/test` ถ้า agent เจอสเปกไม่ชัด มันจะไม่เดา — ส่งคำถามกลับให้ PM เรียบเรียงแล้วหยุดถามคุณก่อน พอเข้าใจแล้ว PM ส่งงานกลับให้ทีมทำต่อ

---

## ทีม 11 ตำแหน่ง

| # | ชื่อ | Role | โมเดล | หน้าที่ |
|---|------|------|-------|--------|
| 1 | **นรสิงห์** | `pm` | opus | แตกงาน, จัดลำดับ, เขียน acceptance criteria, กระจายงาน, รวมผล |
| 2 | **จอนห์สัน** | `architect` | opus | ออกแบบสถาปัตยกรรม, เลือก tech, data model, API contract |
| 3 | **โจ๊ก** | `codebase-researcher` | haiku | สำรวจโค้ดเบส หาว่าอะไรอยู่ไหน (อ่านอย่างเดียว) |
| 4 | **โรบิ้น** | `web-researcher` | sonnet | ค้น docs library / best practice ภายนอก |
| 5 | **ดอน** | `backend` | sonnet | API, business logic, ฐานข้อมูล, server-side |
| 6 | **จูดี้** | `frontend` | sonnet | UI, component, styling, state, client-side |
| 7 | **อครเดช** | `implementer` | sonnet | งานทั่วไป/glue, script, CLI, config |
| 8 | **ธีรเทพ** | `refactorer` | haiku | จัดระเบียบ/ลดความซับซ้อนโดยไม่เปลี่ยนพฤติกรรม |
| 9 | **ลุงชัย** | `code-reviewer` | opus | รีวิวหาบั๊ก/ช่องโหว่ (ไม่แก้เอง) |
| 10 | **ลอร่า** | `tester` | sonnet | เขียน+รันเทสต์, หา edge case |
| 11 | **ลุงสมาน** | `debugger` | opus | หา root cause และแก้บั๊กตรงจุด |

เรียกรายตัวด้วยชื่อได้เลย เช่น `ลุงสมาน ช่วยหาสาเหตุที่เทสต์ fail`

**กลยุทธ์โมเดล:** Opus = งานคิดหนัก (วางแผน/รีวิว/ดีบั๊ก), Sonnet = งานเขียน, Haiku = งานเร็ว/ค้นหา

**Skill ติดตัวแต่ละคน (คนละ 2–3 อัน):** ทุก role มี playbook เฉพาะทาง 2 อัน — **(1) อันฝังในปลั๊กอิน** (มาครบ ไม่ต้องลงเพิ่ม) เช่น นรสิงห์→`task-planning`, จอนห์สัน→`system-design`, ดอน→`api-design`, จูดี้→`ui-implementation`, ลุงชัย→`review-checklist`, ลอร่า→`test-design`, ลุงสมาน→`root-cause-analysis` ฯลฯ — **(2) อัน official** ที่ต้องติดตั้งปลั๊กอิน Anthropic ก่อนถึงจะใช้ได้ เช่น จูดี้→`frontend-design`, ดอน→`build-mcp-server`, นรสิงห์→`session-report` ฯลฯ

ปลั๊กอิน official ที่ต้องลงให้ครบ (ไม่งั้น skill ที่ 2 จะหาไม่เจอ):
```bash
claude plugin install frontend-design@claude-plugins-official
claude plugin install session-report@claude-plugins-official
claude plugin install plugin-dev@claude-plugins-official
claude plugin install claude-code-setup@claude-plugins-official
claude plugin install mcp-server-dev@claude-plugins-official
claude plugin install claude-md-management@claude-plugins-official
claude plugin install hookify@claude-plugins-official
```
> หมายเหตุ: skill ฝังในปลั๊กอินคือตัวหลักที่เชื่อถือได้เสมอ ส่วน skill official เป็นตัวเสริม (บางคู่จับตามความใกล้เคียง ไม่ตรงเป๊ะ เพราะ catalog official ไม่มี skill สาย backend/test/debug โดยตรง) สั่งใช้ได้เช่น `จูดี้ ใช้ frontend-design ปรับหน้านี้ให้สวยขึ้น`

**(3) Skill ที่ 3 จาก [skills.sh](https://www.skills.sh/) (community):** 10 จาก 11 role มี playbook เสริม (ติดตั้งเป็น user-level เหมือน frontend-design) — จาก 2 ชุด:

| Agent | skill ที่ 3 | แหล่ง |
|-------|------------|-------|
| นรสิงห์ · pm | `writing-plans` | obra/superpowers |
| จอนห์สัน · architect | `brainstorming` | obra/superpowers |
| อครเดช · implementer | `executing-plans` | obra/superpowers |
| ลอร่า · tester | `test-driven-development` | obra/superpowers |
| ลุงสมาน · debugger | `systematic-debugging` | obra/superpowers |
| โรบิ้น · web-researcher | `source-driven-development` | addyosmani/agent-skills |
| ดอน · backend | `security-and-hardening` | addyosmani/agent-skills |
| จูดี้ · frontend | `frontend-ui-engineering` | addyosmani/agent-skills |
| ธีรเทพ · refactorer | `code-simplification` | addyosmani/agent-skills |
| ลุงชัย · code-reviewer | `code-review-and-quality` | addyosmani/agent-skills |

```bash
npx skills add obra/superpowers \
  --skill writing-plans --skill brainstorming --skill executing-plans \
  --skill test-driven-development --skill systematic-debugging \
  -g -a claude-code -y
npx skills add addyosmani/agent-skills \
  --skill source-driven-development --skill security-and-hardening \
  --skill frontend-ui-engineering --skill code-simplification \
  --skill code-review-and-quality \
  -g -a claude-code -y
```
> เหลือเพียง โจ๊ก (codebase-researcher) ที่ไม่มี skill ที่ 3 — งานมันคือ grep/glob หาตำแหน่งโค้ด ซึ่ง `codebase-recon` ครอบคลุมพอแล้ว

---

## โครงสร้างโปรเจกต์

```
ClaudeTeamAgent/
├── .claude-plugin/
│   ├── plugin.json        # manifest ของ plugin
│   └── marketplace.json   # ข้อมูลสำหรับแจกจ่ายผ่าน marketplace
├── agents/                # นิยาม agent 11 ตัว (.md + frontmatter)
├── skills/                # คำสั่ง orchestrator แยกตาม phase
│   ├── team/SKILL.md      #   /team  — flow เต็ม + approval gate
│   ├── pm/SKILL.md        #   /pm    — Phase 1 วางแผน + approval gate
│   ├── dev/SKILL.md       #   /dev   — Phase 2 เขียนโค้ด + callback ผ่าน PM
│   └── test/SKILL.md      #   /test  — Phase 3 ตรวจคุณภาพ + callback ผ่าน PM
├── assets/                # anthropic.css + site.js (ใช้ร่วมกันทุกหน้า)
├── index.html             # เว็บเอกสาร: หน้าแรก
├── install.html · commands.html · workflow.html · roster.html · skills.html · solo.html
├── CLAUDE.md              # คู่มือสำหรับ Claude Code เวลาทำงานใน repo นี้
└── README.md
```

## หมายเหตุ
- "ด่านอนุมัติ" และ "การถามกลับ" ทุกจุดทำงานที่ main thread (subagent คุยกับผู้ใช้ระหว่างรันไม่ได้) — skill (`/team` `/pm` `/dev` `/test`) จึงเป็นตัวคุม flow หยุดรออนุมัติ และเป็นคนถามคุณแทน agent เสมอ
- `pm` และ `architect` มีสิทธิ์เรียก agent อื่นต่อได้ (nested) เพื่อให้ทีมประสานงานกันเอง
