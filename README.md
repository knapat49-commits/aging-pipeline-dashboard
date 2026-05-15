/* Page 3 — Schedule & S-Curve detail */

function PageSchedule() {
  const { groups, sCurve, project, kpi } = window.DASH_DATA;

  return (
    <div className="canvas">
      {/* Headline */}
      <div className="grid col-12">
        <div className="span-3"><Scorecard label="Project Duration" value={project.totalWeeks} suffix=" wks" sub="Baseline Rev. F1" accent="var(--navy)"/></div>
        <div className="span-3"><Scorecard label="Elapsed" value={project.reportWeek} suffix=" wks" sub={`${((project.reportWeek/project.totalWeeks)*100).toFixed(0)}% of timeline`} accent="var(--navy-600)"/></div>
        <div className="span-3"><Scorecard label="Remaining" value={project.totalWeeks - project.reportWeek} suffix=" wks" sub="To 18 Feb 2027 finish" accent="var(--accent)"/></div>
        <div className="span-3"><Scorecard label="Performance Index" value={(kpi.actualPct / Math.max(kpi.planPct, 0.01)).toFixed(2)} sub={kpi.actualPct >= kpi.planPct ? "Ahead of plan (SPI > 1)" : "Behind plan"} accent={kpi.actualPct >= kpi.planPct ? "var(--st-ahead)" : "var(--st-delay)"}/></div>
      </div>

      {/* Gantt */}
      <div className="card">
        <div className="card-hd">
          <h3>Group Schedule — Gantt View</h3>
          <span className="sub">Plan window & actual progress · {project.baseline}</span>
          <div className="right">
            <span className="legend">
              <span className="sw"><i style={{background:"#E3E9F2", border:"1px solid #CFD9EA"}}></i>Planned window</span>
              <span className="sw"><i style={{background:"#2E9558"}}></i>Actual progress</span>
            </span>
          </div>
        </div>
        <Gantt groups={groups} height={280}/>
      </div>

      {/* Big S-Curve */}
      <div className="card">
        <div className="card-hd">
          <h3>Cumulative Progress — S-Curve (75-Week View)</h3>
          <span className="sub">Weekly cumulative %</span>
          <div className="right">
            <span className="legend">
              <span className="sw"><i style={{background:"#0E2E5C"}}></i>Plan</span>
              <span className="sw"><i style={{background:"#E87722"}}></i>Actual</span>
            </span>
          </div>
        </div>
        <SCurve data={sCurve} week={project.reportWeek} height={300}/>
      </div>

      {/* Weekly table */}
      <div className="grid col-12">
        <div className="card span-7">
          <div className="card-hd">
            <h3>Recent Weekly Progress</h3>
            <span className="sub">Last 12 weeks</span>
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Week</th>
                <th className="num">Plan Cum. %</th>
                <th className="num">Actual Cum. %</th>
                <th className="num">Weekly Δ Plan</th>
                <th className="num">Weekly Δ Actual</th>
                <th className="num">Variance</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {sCurve.slice(Math.max(0, project.reportWeek-12), project.reportWeek).reverse().map((w, idx, arr) => {
                const prev = sCurve[w.w-2];
                const dPlan = prev ? w.p - prev.p : 0;
                const dAct = (w.a != null && prev?.a != null) ? w.a - prev.a : null;
                const variance = w.a != null ? w.a - w.p : null;
                const isCurrent = w.w === project.reportWeek;
                return (
                  <tr key={w.w} style={isCurrent ? {background:"rgba(232,119,34,.05)"} : {}}>
                    <td className="mono"><b style={{color: isCurrent ? "var(--accent)" : "var(--navy)"}}>W{w.w}</b>{isCurrent ? " ← now" : ""}</td>
                    <td className="num">{w.p.toFixed(2)}</td>
                    <td className="num" style={{fontWeight: w.a != null ? 600 : 400, color: w.a != null ? "var(--ink)" : "var(--ink-4)"}}>{w.a != null ? w.a.toFixed(2) : "—"}</td>
                    <td className="num" style={{color:"var(--ink-3)"}}>+{dPlan.toFixed(2)}</td>
                    <td className="num" style={{color: dAct != null ? "var(--st-prog)" : "var(--ink-4)"}}>{dAct != null ? `+${dAct.toFixed(2)}` : "—"}</td>
                    <td className="num" style={{color: variance == null ? "var(--ink-4)" : variance > 0 ? "var(--st-ahead)" : variance < 0 ? "var(--st-delay)" : "var(--ink-3)", fontWeight: 600}}>
                      {variance == null ? "—" : `${variance > 0 ? "+" : ""}${variance.toFixed(2)}`}
                    </td>
                    <td style={{width:100}}>
                      <div className="minibar"><i className={variance > 0 ? "ahead" : variance < 0 ? "delay" : ""} style={{width: `${Math.min(Math.max(w.a || 0, 0), 100)}%`}}></i></div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="card span-5">
          <div className="card-hd">
            <h3>Forecast Milestones</h3>
            <span className="sub">From baseline plan</span>
          </div>
          <div style={{display:"flex", flexDirection:"column", gap:0}}>
            {[
              { wk: 25, label: "Reporting Week", target: "27.98%", actual: "29.77%", date: "14 Jan 2026", state: "current" },
              { wk: 29, label: "Group E target completion", target: "34.06%", date: "27 May 2026", state: "future" },
              { wk: 53, label: "50% project milestone", target: "40.03%", date: "Aug 2026", state: "future" },
              { wk: 65, label: "Major construction phase", target: "66.18%", date: "Nov 2026", state: "future" },
              { wk: 72, label: "Final inspections", target: "96.14%", date: "Jan 2027", state: "future" },
              { wk: 75, label: "Project completion", target: "100.00%", date: "18 Feb 2027", state: "future" },
            ].map((m, i) => (
              <div key={i} style={{
                display:"flex", gap:14, padding:"10px 0",
                borderBottom: i < 5 ? "1px solid var(--line)" : "none",
                opacity: m.state === "past" ? 0.6 : 1
              }}>
                <div style={{
                  flexShrink: 0,
                  width:42, height:42, borderRadius:6,
                  background: m.state === "current" ? "var(--accent)" : "var(--navy-50)",
                  color: m.state === "current" ? "#fff" : "var(--navy)",
                  display:"grid", placeItems:"center",
                  fontFamily:"IBM Plex Mono", fontSize:11, fontWeight:600,
                  border: m.state === "current" ? "none" : "1px solid #DDE5F0",
                }}>
                  <div style={{lineHeight:1}}>W{m.wk}</div>
                  <div style={{fontSize:8, opacity:0.7, marginTop:2}}>{m.state === "current" ? "NOW" : ""}</div>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600, fontSize:13, color:"var(--ink)"}}>{m.label}</div>
                  <div style={{fontSize:11, color:"var(--ink-3)", marginTop:2, fontFamily:"IBM Plex Mono"}}>
                    Target: <b style={{color:"var(--navy)"}}>{m.target}</b>{m.actual && <> · Actual: <b style={{color:"var(--accent)"}}>{m.actual}</b></>} · {m.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

window.PageSchedule = PageSchedule;
