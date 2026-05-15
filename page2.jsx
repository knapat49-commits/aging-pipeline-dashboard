/* loader.js
 * Optionally replaces window.DASH_DATA with live data from a published Google Sheet.
 *
 * HOW TO USE
 * ----------
 * 1. In your Google Sheet:  File → Share → Publish to the web →
 *      pick a tab → format = "Comma-separated values (.csv)" → Publish.
 *    Repeat for all 5 LOOKER_* tabs. Copy the 5 URLs.
 *
 * 2. Edit config.js and fill in the 5 URLs.
 *
 * 3. Reload — the dashboard will fetch fresh values on every page load.
 *    If anything fails, it silently falls back to the hard-coded data.js values.
 *
 * Excel serial date -> "DD Mmm YYYY" helper included.
 */

(function () {
  const cfg = window.LIVE_CONFIG || {};
  if (!cfg.enabled) return;            // off by default — opt in via config.js
  if (!cfg.urls) return;

  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function serialToDate(n) {
    // Excel/Sheets serial — days since 1899-12-30
    const d = new Date(Date.UTC(1899, 11, 30) + n * 86400000);
    return `${String(d.getUTCDate()).padStart(2,"0")} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  }
  function maybeDate(v) {
    const n = Number(v);
    if (!Number.isNaN(n) && n > 30000 && n < 80000) return serialToDate(n);
    return v;
  }

  // Minimal CSV parser (handles quoted commas + newlines)
  function parseCSV(text) {
    const rows = [];
    let row = [], field = "", inQ = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (inQ) {
        if (c === '"' && text[i+1] === '"') { field += '"'; i++; }
        else if (c === '"') inQ = false;
        else field += c;
      } else {
        if (c === '"') inQ = true;
        else if (c === ",") { row.push(field); field = ""; }
        else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
        else if (c === "\r") { /* skip */ }
        else field += c;
      }
    }
    if (field.length || row.length) { row.push(field); rows.push(row); }
    // Build objects from header row
    const headers = rows[0].map(h => h.trim());
    return rows.slice(1).filter(r => r.some(c => c && c.trim() !== ""))
                        .map(r => Object.fromEntries(headers.map((h,i) => [h, (r[i]||"").trim()])));
  }

  async function fetchCSV(url) {
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
    return parseCSV(await r.text());
  }

  async function load() {
    try {
      const [kpi, groups, pipelines, sCurve, location] = await Promise.all([
        fetchCSV(cfg.urls.kpi),
        fetchCSV(cfg.urls.groups),
        fetchCSV(cfg.urls.pipelines),
        fetchCSV(cfg.urls.sCurve),
        fetchCSV(cfg.urls.location),
      ]);
      remapInto(window.DASH_DATA, { kpi, groups, pipelines, sCurve, location });
      console.info("[live] DASH_DATA refreshed from Google Sheets.");
      // Soft re-render: dispatch a custom event apps can listen to
      window.dispatchEvent(new CustomEvent("dash:refresh"));
    } catch (err) {
      console.warn("[live] Falling back to bundled data.js —", err.message);
    }
  }

  function remapInto(target, src) {
    // KPI summary (single row)
    const k = src.kpi.find(r => r.Overall_Plan_ != null || r["Overall_Plan_%"] != null) || src.kpi[0];
    if (k) {
      target.kpi.planPct     = num(k["Overall_Plan_%"]);
      target.kpi.actualPct   = num(k["Overall_Actual_%"]);
      target.kpi.variancePct = num(k["Overall_Variance_%"]);
      target.kpi.status      = k["Overall_Status"] || target.kpi.status;
      target.kpi.groupsTotal      = int(k["Groups_Total"], target.kpi.groupsTotal);
      target.kpi.groupsAhead      = int(k["Groups_Ahead"], target.kpi.groupsAhead);
      target.kpi.groupsOnTrack    = int(k["Groups_On_Track"], target.kpi.groupsOnTrack);
      target.kpi.groupsNotStarted = int(k["Groups_Not_Started"], target.kpi.groupsNotStarted);
      target.kpi.groupsDelayed    = int(k["Groups_Delayed"], target.kpi.groupsDelayed);
      if (k["Report_Date"]) target.project.reportDate = maybeDate(k["Report_Date"]);
    }
    // Groups
    if (src.groups.length) {
      target.groups = src.groups.filter(r => r.Group && r.Group.length === 1).map(r => ({
        g: r.Group,
        start:  maybeDate(r["Start_Date"]),
        finish: maybeDate(r["Finish_Date"]),
        days:   int(r["Duration_Days"]),
        plan:   num(r["Pct_Plan_%"]),
        actual: num(r["Pct_Actual_%"]),
        variance: num(r["Variance_%"]),
        status: r["Status"] || "Not Started",
        pipelines: (target.groups.find(g => g.g === r.Group) || {}).pipelines || 0,
        region:    (target.groups.find(g => g.g === r.Group) || {}).region    || "",
      }));
    }
    // S-curve
    if (src.sCurve.length) {
      target.sCurve = src.sCurve.filter(r => r.Week && !isNaN(Number(r.Week))).map(r => ({
        w: int(r.Week),
        p: num(r["Plan_Cumulative_%"]),
        a: r["Actual_Cumulative_%"] === "" || r["Actual_Cumulative_%"] == null ? null : num(r["Actual_Cumulative_%"]),
      }));
    }
    // Pipelines + locations (joined by Tag/Code)
    if (src.pipelines.length || src.location.length) {
      const byCode = {};
      src.location.forEach(r => { if (r.Code) byCode[r.Code.trim()] = r; });
      const list = src.pipelines.length ? src.pipelines : src.location;
      target.pipelines = list.filter(r => (r.Tag || r.Code)).map((r, i) => {
        const code = (r.Tag || r.Code || "").trim();
        const loc  = byCode[code] || {};
        const existing = target.pipelines.find(p => p.code === code) || {};
        return {
          no: int(r.No) || existing.no || (i+1),
          code,
          group: r.Group || existing.group,
          company:   r.Company || loc["Company_Name_EN"] || existing.company || "",
          companyTh: loc["Company_Name_TH"] || existing.companyTh || "",
          rc: r["RC_Code"] || existing.rc || "—",
          region: r.Region || loc["Area"] || existing.region || "",
          lat: num(loc["Latitude"]) || existing.lat || 0,
          lon: num(loc["Longitude"]) || existing.lon || 0,
          plan:   num(r["Pct_Plan_%"]   ?? loc["Pct_Plan_%"]),
          actual: num(r["Pct_Actual_%"] ?? loc["Pct_Actual_%"]),
          status: r.Status || loc.Status || existing.status || "Not Started",
          phases: [
            r["Permit_Verify"]  || "Not Started",
            r["Drawing"]        || "Not Started",
            r["Shoring_Calc"]   || "Not Started",
            r["Construction"]   || "Not Started",
            r["Reinstatement"]  || "Not Started",
            r["Report"]         || "Not Started",
          ].map(v => v === "" ? "Not Started" : v),
        };
      });
      // Recompute group pipeline counts
      target.groups.forEach(g => {
        g.pipelines = target.pipelines.filter(p => p.group === g.g).length;
        const first = target.pipelines.find(p => p.group === g.g);
        if (first) g.region = first.region.split(",")[0].trim();
      });
    }
  }

  function num(v) { const n = Number(String(v||"").replace(/[%,]/g,"")); return Number.isNaN(n) ? 0 : n; }
  function int(v, d=0) { const n = parseInt(String(v||"").replace(/,/g,""), 10); return Number.isNaN(n) ? d : n; }

  // Run after data.js has set baseline values
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load);
  } else {
    load();
  }
})();
