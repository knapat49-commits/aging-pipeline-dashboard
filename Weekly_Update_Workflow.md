# Looker Studio Build Prompt
## Aging Pipeline Phase 2 — Integrity Assessment Dashboard

> **How to use this document:**
> Paste the entire content of this file into a chat with Claude / ChatGPT and ask for step-by-step help. Or hand it to a Looker Studio analyst — it contains every spec needed to rebuild the dashboard with no guesswork.

---

## 🎯 Goal

Build a Google Looker Studio (formerly Google Data Studio) report titled **"Aging Pipeline Phase 2 — Integrity Assessment Dashboard"** for executive (C-Level) and project-manager audiences at PTT Natural Gas (PTTNGR). The report is owned by GCME (main contractor). Subcontractor: SBD.

Reference prototype: an HTML mock-up exists (4 pages). This document recreates that mock-up natively in Looker Studio.

---

## 📂 Data source

**Source file:** `Aging_Pipeline_Integrated_rev05.xlsx`

**Action required before starting:**
1. Upload the Excel file to Google Drive.
2. Right-click → Open with Google Sheets → File → "Save as Google Sheets".
3. Verify these 5 tabs exist (they were pre-built for Looker):

| Tab | Purpose | Key columns |
|---|---|---|
| `LOOKER_KPI_Summary` | Top scorecards | Report_Date, Overall_Plan_%, Overall_Actual_%, Overall_Variance_%, Overall_Status, Groups_Total/Ahead/On_Track/Not_Started/Delayed |
| `LOOKER_Group_Progress` | Group-level table, bar chart, Gantt | Group, Start_Date, Finish_Date, Duration_Days, Pct_Plan_%, Pct_Actual_%, Variance_%, Status |
| `LOOKER_Pipeline_Detail` | Pipeline-level table with phase status | No, Region, Company, RC_Code, Group, Tag, Permit_Verify, Drawing, Shoring_Calc, Construction, Reinstatement, Report, Pct_Plan_%, Pct_Actual_%, Variance_%, Status |
| `LOOKER_SCurve` | S-curve time series (75 weeks) | Week, Plan_Cumulative_%, Actual_Cumulative_% |
| `LOOKER_Location` | Geo map + regional bars | No, Group, Code, Company_Name_EN, Company_Name_TH, Location_Link, Pct_Plan_%, Pct_Actual_%, Status, Latitude, Longitude, Area |

**Each tab has a description row (row 2) that should be excluded from the data range.** Set headers = row 1, data starts at row 3.

---

## 🎨 Theme tokens (Theme → Customize)

| Token | Hex | Use |
|---|---|---|
| Primary Navy | `#0E2E5C` | Headers, plan-line, group badges |
| Accent Orange | `#E87722` | Actual-line, "Today" marker, highlights |
| Status: Ahead / Done | `#2E9558` | green |
| Status: On Track | `#1E6BC9` | blue |
| Status: In Progress / Warn | `#E6A209` | amber |
| Status: Delayed | `#C8102E` | red |
| Status: Not Started | `#94A3B8` | gray |
| Report background | `#F4F5F7` | canvas |
| Component background | `#FFFFFF` | card body |
| Component border | `#E3E6EB` | 1px solid, radius 6 |

**Fonts:**
- UI text: **IBM Plex Sans** (weights 400/500/600). Fallback: Roboto.
- Numbers & codes: **IBM Plex Mono**.

**Page canvas:** Custom size **1280 × 900 px**.

**Header band:** navy rectangle full-width 56px + a 3px orange (`#E87722`) underline.

---

## 🗂️ Pages

Create 4 pages via Page → Manage pages:

1. Executive Overview
2. Groups & Pipelines
3. Schedule & S-Curve
4. (Optional) Build Notes — internal only

---

## 📐 Calculated fields (set up first)

### In `LOOKER_Location`:
```
LatLng = CONCAT(Latitude, ",", Longitude)
```
Then change `LatLng` field **Type → Latitude, Longitude**.

### In `LOOKER_Group_Progress`:
```
Status_Color = CASE Status
  WHEN "Ahead"       THEN "#2E9558"
  WHEN "On Track"    THEN "#1E6BC9"
  WHEN "Not Started" THEN "#94A3B8"
  ELSE                    "#C8102E"
END
```
Change `Start_Date` and `Finish_Date` to type **Date (YYYYMMDD)**.

### In `LOOKER_SCurve`:
```
Variance = Actual_Cumulative_% - Plan_Cumulative_%
```

### In `LOOKER_Pipeline_Detail`:
For each phase, create a 0/1 helper:
```
Permit_Done    = CASE Permit_Verify WHEN "Done"        THEN 1 ELSE 0 END
Permit_Prog    = CASE Permit_Verify WHEN "In Progress" THEN 1 ELSE 0 END
Drawing_Done   = CASE Drawing       WHEN "Done"        THEN 1 ELSE 0 END
...repeat for Shoring_Calc, Construction, Reinstatement, Report...
```

---

## 📄 PAGE 1 — Executive Overview

### Layout (12-column grid, 14px gap)

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│  Scorecard 1 │  Scorecard 2 │  Scorecard 3 │  Scorecard 4 │  ← 4× scorecards
├──────────────┴──────────────┴──────────────┴──────────────┤
│                       S-Curve (line chart)                 │  ← full width
├──────────────────────────┬─────────────────────────────────┤
│   Group bar chart        │     Thailand bubble map         │
│   (5/12 width)           │     (7/12 width)                │
├──────────────────────────┴─────────────────────────────────┤
│            Group Status Summary (table)                    │  ← full width
└────────────────────────────────────────────────────────────┘
```

### Scorecards (Data: `LOOKER_KPI_Summary`)
1. **Overall Plan** — Metric `Overall_Plan_%`, suffix `%`, decimal 2
2. **Overall Actual** — Metric `Overall_Actual_%`, suffix `%`, decimal 2
3. **Schedule Variance** — Metric `Overall_Variance_%`, prefix `+`, suffix `%`
4. **Project Status** — Metric `Overall_Status` (text)

Each scorecard: white bg, 1px gray border, radius 6, with a 3px-wide left edge rectangle in the accent color.

### S-Curve (Data: `LOOKER_SCurve`)
- Chart type: **Time series — Smoothed line**
- Dimension: `Week`
- Metric 1: `Plan_Cumulative_%` — line color `#0E2E5C`, dashed
- Metric 2: `Actual_Cumulative_%` — line color `#E87722`, solid, area fill 20% opacity
- Y-axis: 0–100, suffix %
- Reference line at `Week = 25` (today), label "TODAY", color orange

### Group Bar Chart (Data: `LOOKER_Group_Progress`)
- Chart type: **Column chart** (grouped)
- Dimension: `Group`
- Metric 1: `Pct_Plan_%` — color `#CFD9EA`
- Metric 2: `Pct_Actual_%` — color by status (use Status_Color calc field or set conditional rules)
- Data labels on Actual bars

### Thailand Bubble Map (Data: `LOOKER_Location`)
- Chart type: **Google Maps — Bubble map**
- Location: `LatLng`
- Size metric: `Pct_Actual_%`
- Color dimension: `Status` → manual palette per theme table above
- Tooltip fields: `Code`, `Company_Name_EN`, `Pct_Actual_%`, `Area`
- Map style: **Silver**, zoomed to Eastern Thailand (Saraburi → Rayong)

### Group Summary Table (Data: `LOOKER_Group_Progress`)
- Columns: `Group`, `Start_Date`, `Finish_Date`, `Duration_Days`, `Pct_Plan_%`, `Pct_Actual_%`, `Variance_%`, `Status`
- Bar-in-cell on `Pct_Actual_%` (max 100, color `#2E9558`)
- Conditional formatting on `Status` per theme

---

## 📄 PAGE 2 — Groups & Pipelines

### Filter bar (top)
Add 3 **Drop-down list** controls bound to `LOOKER_Pipeline_Detail`:
- Group filter → dimension `Group`
- Status filter → dimension `Status`
- Region filter → dimension `Region`

### Workflow Phase Completion (stacked column)
- Chart type: **Stacked column chart** (100% stacked)
- Six categories on X-axis (one per phase: Permit + Verify, Drawing, Shoring Calc, Construction, Re-instatement, Report)
- For each category, three stacked values: Done count, In Progress count, Not Started count
- Use the calculated 0/1 helper fields you created
- Colors: `#2E9558` / `#E6A209` / `#F2F4F7`

> **Phase weights legend (text box below chart):** Permit+Verify **30%** · Drawing **0%** · Shoring Calc **10%** · Construction **50%** · Re-instatement **10%** · Report **0%**

### Regional Distribution (horizontal stacked bar)
- Data: `LOOKER_Location`
- Dimension: `Area`
- Breakdown: `Status`
- Metric: `Record Count`
- Stacked, sorted desc

### Pipeline Detail Table (Data: `LOOKER_Pipeline_Detail`)
- Columns: No, Group, Tag, Company, Region, RC_Code, then **6 phase columns** (Permit_Verify, Drawing, Shoring_Calc, Construction, Reinstatement, Report), then Pct_Plan_%, Pct_Actual_%, Status
- On the 6 phase columns: conditional formatting → background color by value:
  - "Done" → `#2E9558` background, white text
  - "In Progress" → `#E6A209` background, white text
  - "Not Started" → `#F2F4F7` background, gray text
- Pagination: 25 rows/page, sticky header

### Group Cards (optional — Page 2 footer)
Create 9 grouped scorecard arrangements (one per Group B–J). Each shows group letter badge, region, plan %, actual %, status pill, start→finish dates. Use **filters per scorecard** (page-level filter trick: each card filtered to one Group value).

---

## 📄 PAGE 3 — Schedule & S-Curve

### Top KPI strip (4 scorecards, all from `LOOKER_KPI_Summary` or static text)
1. **Project Duration** — 75 weeks
2. **Elapsed** — 25 weeks (33%)
3. **Remaining** — 50 weeks
4. **Performance Index (SPI)** — calculated: `Overall_Actual_% / Overall_Plan_%` (should display 1.09)

### Gantt Chart (Data: `LOOKER_Group_Progress`)

**Option A — Community visualization (preferred):**
1. Resources → Manage added community visualizations
2. Search and add the official **"Gantt Chart"** community viz
3. Configure: Task = `Group`, Start = `Start_Date`, End = `Finish_Date`, % complete = `Pct_Actual_%`

**Option B — Native fallback:**
Create a stacked horizontal bar with two metrics:
- `Days_Before_Start` = `DATE_DIFF(Start_Date, MIN(Start_Date))` — color transparent
- `Duration_Days` — color by Status

Add an orange reference line at "today" (Jan 14, 2026).

### Full S-Curve
Re-use the time series from Page 1 at full width (1200px). Show all 75 weeks.

### Recent Weekly Progress Table (Data: `LOOKER_SCurve`)
- Filter: `Week BETWEEN 14 AND 25`
- Columns: Week, Plan_Cumulative_%, Actual_Cumulative_%, Variance (calculated)
- Sort: Week descending
- Highlight row where Week = 25 (orange background)

### Forecast Milestones (text-block list)
Manual text component — list 6 milestones:
- W25 — Reporting Week — Plan 27.98% / Actual 29.77% — 14 Jan 2026
- W29 — Group E target completion — Plan 34.06% — 27 May 2026
- W53 — 50% project milestone — Plan 40.03% — Aug 2026
- W65 — Major construction phase — Plan 66.18% — Nov 2026
- W72 — Final inspections — Plan 96.14% — Jan 2027
- W75 — Project completion — Plan 100% — 18 Feb 2027

---

## ✅ Final polish checklist

- [ ] All 4 pages built and named
- [ ] Theme colors applied site-wide via Theme → Customize
- [ ] All 5 data sources connected and refreshing
- [ ] Filter controls on Page 2 affect all 4 charts on the page
- [ ] Map renders with bubbles in correct positions
- [ ] Gantt shows today marker
- [ ] S-curve has reference line at Week 25
- [ ] Conditional formatting on Status pills works in all tables
- [ ] Phase background colors work in pipeline detail table
- [ ] Header band with project title visible on all pages
- [ ] Data freshness set to 1 hour
- [ ] Sharing permissions configured for stakeholders
- [ ] Weekly PDF schedule set (File → Schedule delivery, Mondays 09:00)

---

## 📊 Current data snapshot (week 25 / 14 Jan 2026)

- Overall Plan: **36.67%**, Actual: **40.00%**, Variance: **+3.33%** (Ahead)
- 9 groups: 6 Ahead, 1 On Track, 2 Not Started, 0 Delayed
- 28 pipelines: 8 Done, 8 In Progress, 12 Not Started
- Regions: Saraburi (8), Nong Khae (4), Chonburi (4), Laem Chabang (2), Map Ta Phut (10)

---

## ⏱️ Estimated build time
- Data sources & calculated fields: **30 min**
- Page 1 (Executive Overview): **1.5 hours**
- Page 2 (Groups & Pipelines): **1.5 hours**
- Page 3 (Schedule): **1 hour** (+30 min if installing Gantt community viz)
- Theme, share, polish: **30 min**

**Total: ~4–5 hours.**

---

*Prepared by Claude for GCME · Aging Pipeline Phase 2 Integrity Assessment Dashboard project.*
