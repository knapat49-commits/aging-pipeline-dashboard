/* Page 2 — Groups & Pipelines detail */

function PageGroupsPipelines() {
  const { groups, pipelines, phaseNames } = window.DASH_DATA;
  const [groupFilter, setGroupFilter] = React.useState("ALL");
  const [statusFilter, setStatusFilter] = React.useState("ALL");
  const [regionFilter, setRegionFilter] = React.useState("ALL");

  const allRegions = [...new Set(pipelines.map(p => p.region.split(",")[0].trim()))];
  const filtered = pipelines.filter(p => {
    if (groupFilter !== "ALL" && p.group !== groupFilter) return false;
    if (statusFilter !== "ALL" && p.status !== statusFilter) return false;
    if (regionFilter !== "ALL" && !p.region.startsWith(regionFilter)) return false;
    return true;
  });

  return (
    <>
      <div className="filterbar">
        <span className="lbl">Filter:</span>
        <span className="lbl" style={{textTransform:"none"}}>Group</span>
        <select value={groupFilter} onChange={e => setGroupFilter(e.target.value)}>
          <option value="ALL">All groups</option>
          {groups.map(g => <option key={g.g} value={g.g}>Group {g.g}</option>)}
        </select>
        <span className="lbl" style={{textTransform:"none"}}>Status</span>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="ALL">All status</option>
          <option>Done</option><option>In Progress</option><option>Not Started</option>
        </select>
        <span className="lbl" style={{textTransform:"none"}}>Region</span>
        <select value={regionFilter} onChange={e => setRegionFilter(e.target.value)}>
          <option value="ALL">All regions</option>
          {allRegions.map(r => <option key={r}>{r}</option>)}
        </select>
        <div className="right">Showing {filtered.length} of {pipelines.length} pipelines</div>
      </div>

      <div className="canvas">
        {/* Phase progress + region */}
        <div className="grid col-12">
          <div className="card span-7">
            <div className="card-hd">
              <h3>Workflow Phase Completion</h3>
              <span className="sub">Across all {filtered.length} pipelines</span>
              <div className="right">
                <span className="legend">
                  <span className="sw"><i style={{background:"var(--st-done)"}}></i>Done</span>
                  <span className="sw"><i style={{background:"var(--st-prog)"}}></i>In Progress</span>
                  <span className="sw"><i style={{background:"#F2F4F7", border:"1px dashed #C5CBD5"}}></i>Not Started</span>
                </span>
              </div>
            </div>
            <PhaseStack pipelines={filtered} phaseNames={phaseNames}/>
            <div style={{marginTop:14, padding:"10px 12px", background:"#FAFBFC", border:"1px solid var(--line)", borderRadius:4, fontSize:11, color:"var(--ink-3)"}}>
              <b style={{color:"var(--navy)"}}>Phase weights:</b>{" "}
              Permit + Verify <b>30%</b> · Drawing <b>0%</b> · Shoring Calc. <b>10%</b> · Construction <b>50%</b> · Re-instatement <b>10%</b> · Report <b>0%</b>
            </div>
          </div>

          <div className="card span-5">
            <div className="card-hd">
              <h3>Regional Distribution</h3>
              <span className="sub">Pipelines by region & status</span>
            </div>
            <RegionBars pipelines={filtered}/>
          </div>
        </div>

        {/* Pipeline detail table */}
        <div className="card">
          <div className="card-hd">
            <h3>Pipeline Detail</h3>
            <span className="sub">{filtered.length} pipelines · 6 workflow phases</span>
            <div className="right">
              <span className="pill">RC = Risk Category</span>
            </div>
          </div>
          <div style={{overflowX:"auto", maxHeight: 520}}>
            <table className="tbl">
              <thead>
                <tr>
                  <th style={{width:30}}>#</th>
                  <th style={{width:36}}>Grp</th>
                  <th style={{width:60}}>Tag</th>
                  <th>Company</th>
                  <th>Region</th>
                  <th style={{width:120}}>RC Code</th>
                  {phaseNames.map(n => (
                    <th key={n} style={{textAlign:"center", width:46}}>
                      <div style={{fontSize:9, lineHeight:1.1}}>{n.split(" ").map((w,i) => <div key={i}>{w}</div>)}</div>
                    </th>
                  ))}
                  <th className="num" style={{width:60}}>Plan</th>
                  <th className="num" style={{width:60}}>Actual</th>
                  <th style={{width:100}}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.no}>
                    <td className="mono">{p.no}</td>
                    <td><span className="grpcell">{p.group}</span></td>
                    <td className="mono"><b>{p.code}</b></td>
                    <td>
                      <div style={{fontWeight:500}}>{p.company}</div>
                      <div style={{fontSize:11, color:"var(--ink-3)"}}>{p.companyTh}</div>
                    </td>
                    <td style={{fontSize:11}}>{p.region}</td>
                    <td className="mono" style={{fontSize:10.5}}>{p.rc}</td>
                    {p.phases.map((ph, i) => (
                      <td key={i} style={{textAlign:"center"}}>
                        <span className={`phase ${ph === "Done" ? "phase-done" : ph === "In Progress" ? "phase-prog" : "phase-not"}`} title={`${phaseNames[i]}: ${ph}`}></span>
                      </td>
                    ))}
                    <td className="num">{p.plan}%</td>
                    <td className="num" style={{fontWeight:600}}>{p.actual}%</td>
                    <td><StatusPill status={p.status}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Group breakdown cards */}
        <div className="card">
          <div className="card-hd">
            <h3>Group Cards — Quick View</h3>
            <span className="sub">Click filter above to focus</span>
          </div>
          <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:12}}>
            {groups.map(g => {
              const groupPipes = pipelines.filter(p => p.group === g.g);
              const done = groupPipes.filter(p => p.status === "Done").length;
              return (
                <div key={g.g} style={{
                  border:"1px solid var(--line)", borderRadius:6, padding:"12px 14px",
                  background: "linear-gradient(135deg, #fff 0%, #FAFBFC 100%)",
                  borderLeft: `3px solid ${STATUS[g.status].color}`
                }}>
                  <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8}}>
                    <div style={{display:"flex", alignItems:"center", gap:8}}>
                      <span className="grpcell" style={{width:28, height:28, fontSize:13}}>{g.g}</span>
                      <div>
                        <div style={{fontWeight:600, fontSize:13}}>{g.region}</div>
                        <div style={{fontSize:10.5, color:"var(--ink-3)", fontFamily:"IBM Plex Mono"}}>{g.pipelines} pipelines</div>
                      </div>
                    </div>
                    <StatusPill status={g.status}/>
                  </div>
                  <div style={{display:"flex", justifyContent:"space-between", marginBottom:6, fontSize:11, color:"var(--ink-3)", fontFamily:"IBM Plex Mono"}}>
                    <span>Plan {g.plan}%</span>
                    <span style={{color:"var(--ink)"}}><b>Actual {g.actual}%</b></span>
                  </div>
                  <div className="minibar"><i className={g.status === "Ahead" ? "ahead" : g.status === "On Track" ? "" : "idle"} style={{width: `${Math.max(g.actual,1)}%`}}></i></div>
                  <div style={{marginTop:8, fontSize:10.5, color:"var(--ink-3)", display:"flex", justifyContent:"space-between", fontFamily:"IBM Plex Mono"}}>
                    <span>{g.start} → {g.finish}</span>
                    <span>{done}/{g.pipelines} done</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

window.PageGroupsPipelines = PageGroupsPipelines;
