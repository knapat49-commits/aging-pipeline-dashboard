# Aging Pipeline Phase 2 — Integrity Assessment Dashboard

Static HTML dashboard for the **PTTNGR Aging Pipeline Phase 2** project, owned by **GCME**. Renders 28 pipelines across 9 groups (B–J) in 5 regions of Thailand, with executive scorecards, S-curve, Gantt, phase progress and a regional map.

**Live demo:** _will be filled in once you publish to GitHub Pages — see step 6 below._

---

## 📁 What's in this repo

```
index.html        ← Open this. Entry point.
styles.css        ← Theme tokens, layout, components.
data.js           ← Hard-coded fallback dataset (Week 25 / 14 Jan 2026).
config.js         ← Live-data switch + Google Sheets CSV URLs.
loader.js         ← Fetches CSVs and replaces DASH_DATA at runtime.
components.jsx    ← Charts (scorecards, S-curve, bars, donut, map, Gantt…).
page1.jsx         ← Executive Overview page.
page2.jsx         ← Groups & Pipelines page.
page3.jsx         ← Schedule & S-Curve page.
page4.jsx         ← In-app Looker Studio build manual.
app.jsx           ← Tab nav + page switcher.
handoff/          ← Looker Studio build prompt (markdown).
```

The dashboard runs entirely in the browser — **no server, no build step, no npm**. React + Babel are loaded from a CDN.

---

## 🚀 Deploy to GitHub Pages (10 minutes, one-time)

### 1 — Create a GitHub account & a new repo
1. Sign up at [github.com](https://github.com) if you don't already have an account.
2. Click `+` → `New repository`.
3. Name it something like **`aging-pipeline-dashboard`**.
4. Set it to **Public** (required for free GitHub Pages) or Private (Pages still works on Pro plans).
5. Check **Add a README** (not strictly needed since we have one).
6. Click **Create repository**.

### 2 — Upload these files
**Easiest (no Git knowledge required):**
1. In the new repo, click **`Add file` → `Upload files`**.
2. Drag the entire contents of this folder onto the page (every `.html`, `.js`, `.jsx`, `.css`, `.md` file and the `handoff/` folder and the `.nojekyll` file).
3. Scroll down, write a commit message like *"Initial dashboard"* and click **Commit changes**.

**Or with Git CLI:**
```bash
cd path/to/this/folder
git init
git add .
git commit -m "Initial dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/aging-pipeline-dashboard.git
git push -u origin main
```

### 3 — Enable GitHub Pages
1. In the repo, click **Settings** (top tab).
2. Left sidebar → **Pages**.
3. Under **Source**, pick **Deploy from a branch**.
4. Pick branch **`main`** and folder **`/ (root)`**. Save.
5. Wait ~1 minute. GitHub will show: *"Your site is live at `https://YOUR_USERNAME.github.io/aging-pipeline-dashboard/`"*.

### 4 — Verify it works
- Open the URL above on your laptop and on a phone.
- Click through all 4 tabs.
- The data shown will match `data.js` (the bundled snapshot from 14 Jan 2026).

### 5 — (Optional) Custom domain
If GCME has a domain you'd like to use (e.g. `dashboards.gcme.co.th`):
1. Settings → Pages → **Custom domain** → enter the domain.
2. Add a `CNAME` DNS record at your registrar pointing to `YOUR_USERNAME.github.io`.

---

## 🔄 Making it auto-update from Google Sheets

The dashboard ships in **static mode** by default. To make it update whenever your team edits the Google Sheet:

### Step A — Prepare the Google Sheet
1. Upload `Aging_Pipeline_Integrated_rev05.xlsx` to Google Drive.
2. Right-click → Open with Google Sheets → File → **Save as Google Sheets**.
3. You should now have a native Google Sheet with all the LOOKER_* tabs.

### Step B — Publish each LOOKER tab as CSV
Repeat for **each** of the five `LOOKER_*` tabs:
1. **File → Share → Publish to the web**.
2. Switch from "Entire document" to the specific tab.
3. Switch from "Web page" to **Comma-separated values (.csv)**.
4. Click **Publish** → confirm.
5. **Copy** the URL it gives you. It looks like:
   ```
   https://docs.google.com/spreadsheets/d/e/2PACX-.../pub?gid=12345&single=true&output=csv
   ```

You'll end up with 5 URLs — one per tab.

### Step C — Wire them into `config.js`
Open `config.js` in the repo (you can edit it directly on github.com — click the pencil icon). Set:

```javascript
window.LIVE_CONFIG = {
  enabled: true,

  urls: {
    kpi:       "https://docs.google.com/.../pub?gid=...&output=csv",
    groups:    "https://docs.google.com/.../pub?gid=...&output=csv",
    pipelines: "https://docs.google.com/.../pub?gid=...&output=csv",
    sCurve:    "https://docs.google.com/.../pub?gid=...&output=csv",
    location:  "https://docs.google.com/.../pub?gid=...&output=csv",
  },
};
```

Commit. GitHub Pages auto-rebuilds in ~30 seconds. Reload the dashboard — it will now fetch live values from the Sheet on every page load. If any URL is wrong, it silently falls back to `data.js` (so the dashboard never breaks).

### Step D — Refresh cadence
- Google's published-CSV cache refreshes about every **5 minutes**.
- Your team edits the Sheet → wait ~5 min → reload dashboard → updates appear.
- For instant updates, ask viewers to **hard-reload** (Ctrl+F5 / Cmd+Shift+R).

---

## ✍️ Updating the dashboard

| Scenario | What to do |
|---|---|
| Weekly progress update | Edit the Google Sheet. Dashboard auto-refreshes (Step D). |
| Add a new pipeline | Add a row in `LOOKER_Pipeline_Detail` and `LOOKER_Location`. |
| Tweak a color or layout | Edit `styles.css` on github.com → commit. Auto-deploys in 30 sec. |
| Add a new chart | Edit the matching `pageN.jsx` file. Same flow. |
| Change project name | Edit the `project` block in `data.js`. |
| Roll back | GitHub keeps every commit — `Code → Commits → ...` → revert. |

---

## 🔐 Privacy considerations

This is a **public website** by default. Anyone with the URL can view it. For a project like Aging Pipeline that may contain commercially sensitive data:

- **Option 1 — Private repo with GitHub Pages** (requires GitHub Pro, $4/month per user).
- **Option 2 — Cloudflare Access** in front of GitHub Pages — gates the site to specific email addresses for free.
- **Option 3 — Move to Netlify** — has built-in password protection on the free tier.
- **Option 4 — Host inside SharePoint** — copy the files into a SharePoint document library and serve them from there; auth is handled by Microsoft 365.

Talk to GCME IT before publishing the live URL externally.

---

## 🆘 Troubleshooting

| Symptom | Likely cause |
|---|---|
| Page shows raw `<script>` tags or doesn't render | `.nojekyll` file missing from repo root — re-upload it. |
| Charts show 14 Jan 2026 data even after enabling live mode | Check `config.js` `enabled: true` and CSV URLs are correct. Open browser console for the `[live]` log. |
| `[live] HTTP 401` in console | The Google Sheet isn't actually published — re-do Step B. |
| Charts look squished on mobile | Designed for desktop ≥1280px. Use landscape on tablets. |
| Page 04 Manual links don't work | They're not links — it's a printable reference for building the Looker Studio version. |

---

## 📊 Two-track strategy (recommended)

Run **both** Looker Studio and this HTML dashboard. They serve different needs:

| | This HTML dashboard | Looker Studio |
|---|---|---|
| Audience | Public stakeholders, websites, embedded views | Internal C-Level, manager Google accounts |
| Customization | 100% — any chart, any layout, any color | Limited to Looker's chart library |
| Cost | Free forever (GitHub Pages) | Free with Google account |
| Setup | 10 min once | 4–5 hr once |
| Updates | Auto via published Sheet | Auto via direct Sheet binding |
| Auth | Public unless you add a gate | Native Google Workspace SSO |
| Mobile | Designed for desktop | Mobile-friendly app |

The `handoff/Looker_Studio_Build_Prompt.md` file in this repo is the full Looker Studio build recipe — hand to any analyst and they can build it.

---

*Prepared by Claude (Anthropic Cowork) for GCME · May 2026.*
