# 🤖 Prompt — Aging Pipeline Dashboard (for Claude Cowork)

> **What this is:** A one-shot context prompt you can paste into any **new** Claude Cowork chat to instantly bring the assistant up to speed on your Aging Pipeline Dashboard project, then ask for whatever you need next.

---

## 📋 How to use

1. **Copy the entire block** below (everything between the two `===` lines).
2. Start a new Cowork chat.
3. **Upload your latest Excel file** (`Aging_Pipeline_Integrated_revXX.xlsx`) as an attachment in that same first message.
4. **Paste** the block.
5. At the end of the block, write the specific thing you want done that day (examples below).
6. Send.

Claude will read the context and get to work immediately.

---

## ✂️ Copy from here ✂️

```
================ START OF CONTEXT ================

PROJECT
-------
- Name: Aging Pipeline Phase 2 — Integrity Assessment Dashboard
- Client: PTT Natural Gas (PTTNGR)
- Main contractor: GCME (we work here)
- Sub-contractor: SBD
- Scope: 28 underground gas pipelines across 9 groups (B–J) in 5 Thai regions
  (Saraburi, Nong Khae, Chonburi, Laem Chabang, Map Ta Phut/Rayong)
- Baseline: Rev. F1, 75-week schedule
- Audience for dashboard: C-Level executives and project managers at PTTNGR

WHAT EXISTS ALREADY
-------------------
A static HTML dashboard built in a previous Cowork session. It uses:
- React + Babel via CDN (no build step)
- 5 data tabs from our Excel file, all named LOOKER_*
  · LOOKER_KPI_Summary       — top scorecards
  · LOOKER_Group_Progress    — group-level table / Gantt
  · LOOKER_Pipeline_Detail   — per-pipeline phase status
  · LOOKER_SCurve            — 75-week S-curve
  · LOOKER_Location          — lat/lon for Thailand bubble map
- Theme: navy #0E2E5C primary, orange #E87722 accent, IBM Plex Sans/Mono
- 4 pages: Executive Overview · Groups & Pipelines · Schedule & S-Curve · Build Manual
- Designed for 1280px+ desktop viewports
- Hosted (or being hosted) on GitHub Pages
- Live-data mode reads CSVs from a published Google Sheet via loader.js

PROJECT FILES (in attached zip / GitHub repo)
---------------------------------------------
- index.html                          ← entry point
- styles.css                          ← theme
- data.js                             ← bundled fallback dataset
- config.js                           ← live-data switch + 5 CSV URLs
- loader.js                           ← fetches & remaps CSVs at runtime
- components.jsx                      ← chart primitives
- page1.jsx … page4.jsx               ← four dashboard pages
- app.jsx                             ← tab nav + page switcher
- README.md                           ← deployment guide
- handoff/Looker_Studio_Build_Prompt.md
- handoff/Weekly_Update_Workflow.md

THE 6 WORKFLOW PHASES (per pipeline)
------------------------------------
Permit + Verify (30%) · Drawing (0%) · Shoring Calc (10%)
· Construction (50%) · Re-instatement (10%) · Report (0%)

STATUS VOCABULARY
-----------------
Ahead · On Track · In Progress · Done · Not Started · Delayed · At Risk

DATA-UPDATE STRATEGY
--------------------
Currently using "Option 1" — engineer edits Excel as usual; every week the
LOOKER_* tabs are copy-pasted into a master Google Sheet that publishes the
5 CSV feeds the dashboard reads. See handoff/Weekly_Update_Workflow.md.

================ END OF CONTEXT ==================

WHAT I NEED TODAY:
[ describe in plain English what you want — see examples below ]
```

## ✂️ Copy to here ✂️

---

## 💡 Example "what I need today" prompts

Replace the last line of the context block with any of these (or combine):

### 🛠️ Common maintenance asks

> *"Help me update the Excel file to revision 06 and re-publish to GitHub Pages — what do I do step by step?"*

> *"My CSV URLs in config.js stopped working. Help me debug."*

> *"Add a 10th group (Group K) with these 3 new pipelines: [list]. Update data.js and all the pages."*

### 🎨 Visual / UX tweaks

> *"Change the accent color from orange to PTT's official green #0EAA4A everywhere."*

> *"The map looks bad on tablets. Make it responsive down to 768px width."*

> *"Add a 'Print this page' button on the Executive Overview that hides the navigation and prints in landscape."*

### 📊 New features

> *"Add a 5th page called 'Subcontractor Performance' showing SBD's metrics: on-time delivery, NDT pass rate, safety incidents. Use placeholders if I haven't given data yet."*

> *"Add a date-range filter to the S-curve so users can zoom into a 3-month window."*

> *"Add a download button that exports the pipeline detail table to CSV."*

### 🔐 Security / hosting

> *"Help me put password protection in front of the GitHub Pages dashboard so only specific people can view it."*

> *"Migrate the dashboard from GitHub Pages to Netlify with environment variables for the CSV URLs."*

### 🔄 Backend upgrades

> *"Set up Option 3 — the Google Apps Script that auto-syncs my OneDrive Excel to the master Google Sheet every hour. Excel is at: [URL]."*

> *"Move the data layer from Google Sheets to a Postgres database on Supabase. Walk me through schema design first."*

### 📑 Deliverables

> *"Make me a 1-page PDF executive summary I can email to the PTTNGR director every Monday — pull live data from the dashboard."*

> *"Generate a PowerPoint slide deck version of the current dashboard, one slide per page, for our quarterly steering-committee meeting."*

> *"Make a printable A3-size wall poster of the Thailand map with all 28 site locations and their current status."*

### 🌐 Localization

> *"Add a 🇹🇭 Thai-language toggle to the dashboard. All UI labels should switch between English and Thai."*

---

## 📝 What to attach with the prompt

Depending on what you're asking for:

| You want… | Attach… |
|---|---|
| Update existing data | The latest `Aging_Pipeline_Integrated_revXX.xlsx` |
| Restyle / re-theme | Brand guidelines, logo files, color palette PDFs |
| Add a new page | A sketch (napkin / paper photo / wireframe) |
| Add a new pipeline / group | A small Excel or CSV with the new rows |
| Migrate hosting | Screenshots of any errors you saw |
| Anything from scratch | Just the prompt above — Claude can rebuild from the project files |

---

## 🆘 If Claude in the new chat says "I don't have access to the original files"

That's expected. The new Cowork session is a fresh canvas. You have two options:

1. **Upload the project zip** with your message — Claude can read every file inside it and reconstruct context.
2. **Point Claude to your GitHub repo URL** — it can fetch the files from there.

Either way, the **CONTEXT block above** plus the files is everything Claude needs to pick up where the previous session left off.

---

*Bookmark this file. Use it as your "session starter" any time you need to come back to this project.*
