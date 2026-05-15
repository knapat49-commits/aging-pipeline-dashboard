/* Main App — tabs + persistence */

function App() {
  const [page, setPage] = React.useState(() => {
    try { return localStorage.getItem("dash_page") || "overview"; } catch { return "overview"; }
  });
  // Force re-render when loader.js swaps in live data
  const [, setNonce] = React.useState(0);
  React.useEffect(() => {
    const h = () => setNonce(n => n + 1);
    window.addEventListener("dash:refresh", h);
    return () => window.removeEventListener("dash:refresh", h);
  }, []);

  React.useEffect(() => {
    try { localStorage.setItem("dash_page", page); } catch {}
  }, [page]);

  const D = window.DASH_DATA;

  const tabs = [
    { id: "overview",   label: "Executive Overview",  ix: "01" },
    { id: "groups",     label: "Groups & Pipelines",  ix: "02" },
    { id: "schedule",   label: "Schedule & S-Curve",  ix: "03" },
    { id: "manual",     label: "Build Manual",        ix: "04" },
  ];

  return (
    <div className="app-shell">
      {/* Top branding bar */}
      <div className="topbar">
        <div className="brand">
          <div className="brand-mark">AP</div>
          <div>
            <div className="title">{D.project.name}</div>
            <div className="subtitle">{D.project.client} · Contractor: {D.project.contractor} · Sub: {D.project.subcontractor}</div>
          </div>
        </div>
        <div className="spacer"></div>
        <div className="meta">
          <span>Baseline <b>{D.project.baseline}</b></span>
          <span>Report <b>{D.project.reportDate}</b></span>
          <span>Week <b>{D.project.reportWeek}/{D.project.totalWeeks}</b></span>
        </div>
        <span className="live">LIVE</span>
      </div>

      {/* Page tabs */}
      <div className="tabbar" data-screen-label="Top Navigation">
        {tabs.map(t => (
          <div key={t.id} className={`tab ${page === t.id ? "active" : ""}`} onClick={() => setPage(t.id)}>
            <span className="ix">{t.ix}</span>
            <span>{t.label}</span>
          </div>
        ))}
      </div>

      {/* Page content */}
      <div data-screen-label={page === "overview" ? "01 Executive Overview" : page === "groups" ? "02 Groups & Pipelines" : page === "schedule" ? "03 Schedule & S-Curve" : "04 Build Manual"}>
        {page === "overview" && <PageOverview/>}
        {page === "groups"   && <PageGroupsPipelines/>}
        {page === "schedule" && <PageSchedule/>}
        {page === "manual"   && <PageManual/>}
      </div>

      <div className="footer">
        Aging Pipeline Integrity Assessment — Phase 2 · Prototype dashboard (HTML preview of the Looker Studio build) · {D.project.reportDate}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>);
