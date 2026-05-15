/* Dashboard pages */

const D = window.DASH_DATA;

// =================================================================
// PAGE 1 — EXECUTIVE OVERVIEW
// =================================================================
function PageOverview() {
  const { kpi, groups, pipelines, sCurve, project } = D;

  const statusSegments = [
    { name: "Ahead",       value: kpi.groupsAhead,      color: "var(--st-ahead)" },
    { name: "On Track",    value: kpi.groupsOnTrack,    color: "var(--st-track)" },
    { name: "Not Started", value: kpi.groupsNotStarted, color: "var(--st-idle)" },
    { name: "Delayed",     value: kpi.groupsDelayed || 0.0001, color: "var(--st-delay)" },
  ];

  const pipeSegments = [
    { name: "Done",        value: kpi.pipelinesDone,       color: "var(--st-done)" },
    { name: "In Progress", value: kpi.pipelinesInProgress, color: "var(--st-prog)" },
    { name: "Not Started", value: kpi.pipelinesNotStarted, color: "var(--st-idle)" },
  ];

  return (
    <div className="canvas">
      {/* Row 1 — KPI scorecards */}
      <div className="grid col-12">
        <div className="span-3"><Scorecard label="Overall Plan" value={kpi.planPct.toFixed(2)} suffix="%" sub={`Week ${project.reportWeek} of ${project.totalWeeks}`} accent="var(--navy-600)"/></div>
        <div className="span-3"><Scorecard label="Overall Actual" value={kpi.actualPct.toFixed(2)} suffix="%" delta={kpi.variancePct} accent="var(--accent)"/></div>
        <div className="span-3"><Scorecard label="Schedule Variance" value={`+${kpi.variancePct.toFixed(2)}`} suffix="%" sub="vs. Baseline Rev. F1" accent="var(--st-ahead)"/></div>
        <div className="span-3">
          <div className="score">
            <div className="accent-bar" style={{background: STATUS[kpi.status].color}}></div>
            <div className="lbl">Project Status</div>
            <div style={{display:"flex",alignItems:"baseline",gap:8,marginTop:2}}>
              <span style={{fontSize:24, fontWeight:600, color:STATUS[kpi.status].color, lineHeight:1}}>{kpi.status.toUpperCase()}</span>
            </div>
            <div className="delta" style={{marginTop:6}}><span style={{color:"var(--ink-3)"}}>Updated {project.reportDate}</span></div>
          </div>
        </div>
      </div>

      {/* Row 2 — counts */}
      <div className="grid col-12">
        <div className="span-3"><Scorecard label="Groups Tracked" value={kpi.groupsTotal} sub={`${kpi.groupsAhead} ahead · ${kpi.groupsOnTrack} on-track · ${kpi.groupsNotStarted} not started`} accent="var(--navy)"/></div>
        <div className="span-3"><Scorecard label="Pipelines Total" value={kpi.pipelinesTotal} sub={`${kpi.pipelinesDone} done · ${kpi.pipelinesInProgress} in-progress`} accent="var(--navy)"/></div>
        <div className="span-3"><Scorecard label="Pipelines Completed" value={`${((kpi.pipelinesDone/kpi.pipelinesTotal)*100).toFixed(0)}`} suffix="%" sub={`${kpi.pipelinesDone} of ${kpi.pipelinesTotal} sites`} accent="var(--st-ahead)"/></div>
        <div className="span-3"><Scorecard label="Open Risk Items" value="0" sub="No delayed groups this period" accent="var(--st-ahead)"/></div>
      </div>

      {/* Row 3 — S-Curve */}
      <div className="card">
        <div className="card-hd">
          <h3>Overall Progress — S-Curve</h3>
          <span className="sub">Plan vs Actual · Cumulative %</span>
          <div className="right">
            <span className="legend">
              <span className="sw"><i style={{background:"#0E2E5C"}}></i> Plan (Baseline F1)</span>
              <span className="sw"><i style={{background:"#E87722"}}></i> Actual</span>
              <span className="sw"><i style={{background:"#E87722",borderRadius:1}}></i> Today / Week {project.reportWeek}</span>
            </span>
          </div>
        </div>
        <SCurve data={sCurve} week={project.reportWeek} height={280}/>
      </div>

      {/* Row 4 — bars + map */}
      <div className="grid col-12">
        <div className="card span-5">
          <div className="card-hd">
            <h3>Group Progress</h3>
            <span className="sub">Plan vs Actual %</span>
          </div>
          <GroupBars groups={groups} height={240}/>
          <div className="legend" style={{marginTop:6, justifyContent:"center"}}>
            <span className="sw"><i style={{background:"#CFD9EA"}}></i>Plan</span>
            <span className="sw"><i style={{background:"#2E9558"}}></i>Ahead</span>
            <span className="sw"><i style={{background:"#1E6BC9"}}></i>On Track</span>
            <span className="sw"><i style={{background:"#94A3B8"}}></i>Not Started</span>
          </div>
        </div>

        <div className="card span-7">
          <div className="card-hd">
            <h3>Site Locations — Thailand</h3>
            <span className="sub">28 pipelines · 5 regions</span>
            <div className="right">
              <span className="legend">
                <span className="sw"><i style={{background:"#2E9558"}}></i>Done</span>
                <span className="sw"><i style={{background:"#E6A209"}}></i>In Progress</span>
                <span className="sw"><i style={{background:"#94A3B8"}}></i>Not Started</span>
              </span>
            </div>
          </div>
          <MapWithTip pipelines={pipelines}/>
        </div>
      </div>

      {/* Row 5 — group table summary */}
      <div className="card">
        <div className="card-hd">
          <h3>Group Status Summary</h3>
          <span className="sub">9 groups · Baseline Rev. F1</span>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th style={{width:36}}>Group</th>
              <th>Region</th>
              <th className="num">Pipelines</th>
              <th>Start</th>
              <th>Finish</th>
              <th className="num">Days</th>
              <th className="num">Plan %</th>
              <th className="num">Actual %</th>
              <th className="num">Var %</th>
              <th>Progress</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {groups.map(g => (
              <tr key={g.g}>
                <td><span className="grpcell">{g.g}</span></td>
                <td>{g.region}</td>
                <td className="num">{g.pipelines}</td>
                <td className="mono">{g.start}</td>
                <td className="mono">{g.finish}</td>
                <td className="num">{g.days}</td>
                <td className="num">{g.plan.toFixed(0)}</td>
                <td className="num" style={{fontWeight:600, color:"var(--ink)"}}>{g.actual.toFixed(1)}</td>
                <td className="num" style={{color: g.variance > 0 ? "var(--st-ahead)" : g.variance < 0 ? "var(--st-delay)" : "var(--ink-3)"}}>
                  {g.variance > 0 ? "+" : ""}{g.variance.toFixed(1)}
                </td>
                <td style={{width:140}}>
                  <div className="minibar"><i className={g.status === "Ahead" ? "ahead" : g.status === "On Track" ? "" : "idle"} style={{width: `${Math.max(g.actual, 1)}%`}}></i></div>
                </td>
                <td><StatusPill status={g.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Map with hover tooltip
function MapWithTip({ pipelines }) {
  const [hover, setHover] = React.useState(null);
  const wrapRef = React.useRef(null);
  return (
    <div className="map-wrap" ref={wrapRef} style={{position:"relative"}}>
      <ThailandMap pipelines={pipelines} height={360} onHover={setHover} hovered={hover}/>
      {hover && (
        <div style={{
          position:"absolute", bottom: 16, left: 16,
          background: "#fff", border: "1px solid var(--line)",
          borderRadius: 4, padding: "10px 14px",
          boxShadow: "var(--shadow)", maxWidth: 280, fontSize: 12
        }}>
          <div style={{display:"flex", gap:8, alignItems:"center", marginBottom:4}}>
            <span className="grpcell" style={{background: STATUS[hover.status].color}}>{hover.group}</span>
            <b style={{color:"var(--navy)", fontFamily:"IBM Plex Mono"}}>{hover.code}</b>
            <StatusPill status={hover.status}/>
          </div>
          <div style={{fontWeight:600, color:"var(--ink)"}}>{hover.company}</div>
          <div style={{color:"var(--ink-3)", fontSize:11}}>{hover.companyTh}</div>
          <div style={{color:"var(--ink-3)", fontSize:11, marginTop:4, fontFamily:"IBM Plex Mono"}}>{hover.region} · {hover.lat.toFixed(3)}, {hover.lon.toFixed(3)}</div>
          <div style={{display:"flex", gap:12, marginTop:6, fontSize:11, fontFamily:"IBM Plex Mono"}}>
            <span>Plan: <b>{hover.plan}%</b></span>
            <span>Actual: <b>{hover.actual}%</b></span>
          </div>
        </div>
      )}
    </div>
  );
}

window.PageOverview = PageOverview;
window.MapWithTip = MapWithTip;
