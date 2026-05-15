/* Chart and UI components for the dashboard */

// ---------- Helper: status color/label ----------
const STATUS = {
  "Ahead":       { cls: "stp-ahead",  color: "var(--st-ahead)" },
  "On Track":    { cls: "stp-track",  color: "var(--st-track)" },
  "At Risk":     { cls: "stp-warn",   color: "var(--st-warn)" },
  "Delayed":     { cls: "stp-delay",  color: "var(--st-delay)" },
  "Not Started": { cls: "stp-idle",   color: "var(--st-idle)" },
  "Done":        { cls: "stp-done",   color: "var(--st-done)" },
  "In Progress": { cls: "stp-prog",   color: "var(--st-prog)" },
};

function StatusPill({ status }) {
  const s = STATUS[status] || STATUS["Not Started"];
  return (
    <span className={`stp ${s.cls}`}>
      <span className="dot"></span>{status}
    </span>
  );
}

// ---------- Scorecard ----------
function Scorecard({ label, value, suffix, delta, accent, sub }) {
  const deltaCls = delta == null ? "" : (delta > 0 ? "up" : delta < 0 ? "down" : "");
  const deltaArrow = delta == null ? "" : (delta > 0 ? "▲" : delta < 0 ? "▼" : "•");
  return (
    <div className="score">
      <div className="accent-bar" style={{ background: accent || "var(--navy)" }}></div>
      <div className="lbl">{label}</div>
      <div className="val">{value}{suffix ? <small>{suffix}</small> : null}</div>
      {(delta != null || sub) && (
        <div className={`delta ${deltaCls}`}>
          {delta != null && <span>{deltaArrow} {Math.abs(delta).toFixed(2)}%</span>}
          {sub && <span style={{color:"var(--ink-3)"}}>{sub}</span>}
        </div>
      )}
    </div>
  );
}

// ---------- S-Curve ----------
function SCurve({ data, week, height = 260 }) {
  const W = 900, H = height;
  const padL = 42, padR = 18, padT = 14, padB = 28;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const xMax = data.length;
  const yMax = 100;
  const x = (i) => padL + (i / (xMax - 1)) * innerW;
  const y = (v) => padT + (1 - v / yMax) * innerH;

  const planPath = data.map((d, i) => `${i===0?'M':'L'} ${x(i).toFixed(1)} ${y(d.p).toFixed(1)}`).join(' ');
  const actPts = data.filter(d => d.a != null);
  const actPath = actPts.map((d, i) => `${i===0?'M':'L'} ${x(d.w-1).toFixed(1)} ${y(d.a).toFixed(1)}`).join(' ');

  // Fill area under actual
  const actFill = actPts.length > 1 
    ? actPath + ` L ${x(actPts[actPts.length-1].w-1).toFixed(1)} ${y(0).toFixed(1)} L ${x(0).toFixed(1)} ${y(0).toFixed(1)} Z`
    : '';

  const todayX = x(week - 1);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%", height:H, display:"block"}}>
      <defs>
        <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E87722" stopOpacity="0.32"/>
          <stop offset="100%" stopColor="#E87722" stopOpacity="0.02"/>
        </linearGradient>
      </defs>
      {/* Y gridlines */}
      {[0, 25, 50, 75, 100].map(v => (
        <g key={v}>
          <line x1={padL} y1={y(v)} x2={W-padR} y2={y(v)} stroke="#E3E6EB" strokeDasharray={v===0?"0":"3 3"} />
          <text x={padL-6} y={y(v)+3} textAnchor="end" fontSize="10" fill="#9CA3AF" fontFamily="IBM Plex Mono">{v}%</text>
        </g>
      ))}
      {/* X labels (every 10 weeks) */}
      {[1,10,20,30,40,50,60,70,75].map(w => (
        <g key={w}>
          <line x1={x(w-1)} y1={padT} x2={x(w-1)} y2={H-padB} stroke="#F0F2F5"/>
          <text x={x(w-1)} y={H-padB+13} textAnchor="middle" fontSize="10" fill="#9CA3AF" fontFamily="IBM Plex Mono">W{w}</text>
        </g>
      ))}
      {/* Today line */}
      <line x1={todayX} y1={padT} x2={todayX} y2={H-padB} stroke="#E87722" strokeDasharray="4 3" strokeWidth="1.5"/>
      <rect x={todayX-22} y={padT-2} width="44" height="14" fill="#E87722" rx="2"/>
      <text x={todayX} y={padT+8} textAnchor="middle" fontSize="9" fill="#fff" fontFamily="IBM Plex Mono" fontWeight="600">TODAY</text>
      {/* Actual area + line */}
      {actFill && <path d={actFill} fill="url(#actGrad)" />}
      <path d={planPath} fill="none" stroke="#0E2E5C" strokeWidth="2" strokeDasharray="5 4"/>
      {actPath && <path d={actPath} fill="none" stroke="#E87722" strokeWidth="2.5"/>}
      {/* Current point */}
      {actPts.length > 0 && (() => {
        const last = actPts[actPts.length-1];
        return (
          <g>
            <circle cx={x(last.w-1)} cy={y(last.a)} r="6" fill="#fff" stroke="#E87722" strokeWidth="2.5"/>
            <text x={x(last.w-1)+10} y={y(last.a)-8} fontSize="11" fontWeight="600" fill="#E87722" fontFamily="IBM Plex Mono">{last.a.toFixed(1)}%</text>
          </g>
        );
      })()}
      {data[week-1] && (() => {
        const plan = data[week-1].p;
        return (
          <g>
            <circle cx={x(week-1)} cy={y(plan)} r="4" fill="#fff" stroke="#0E2E5C" strokeWidth="2"/>
            <text x={x(week-1)-10} y={y(plan)+14} textAnchor="end" fontSize="11" fontWeight="600" fill="#0E2E5C" fontFamily="IBM Plex Mono">{plan.toFixed(1)}%</text>
          </g>
        );
      })()}
    </svg>
  );
}

// ---------- Group bar chart (Plan vs Actual) ----------
function GroupBars({ groups, height = 240 }) {
  const W = 600, H = height;
  const padL = 28, padR = 14, padT = 14, padB = 22;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const n = groups.length;
  const bandW = innerW / n;
  const barW = (bandW - 8) / 2;
  const y = (v) => padT + (1 - v / 100) * innerH;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%", height:H, display:"block"}}>
      {[0,25,50,75,100].map(v => (
        <g key={v}>
          <line x1={padL} y1={y(v)} x2={W-padR} y2={y(v)} stroke="#E3E6EB" strokeDasharray={v===0?"0":"3 3"}/>
          <text x={padL-4} y={y(v)+3} textAnchor="end" fontSize="9" fill="#9CA3AF" fontFamily="IBM Plex Mono">{v}</text>
        </g>
      ))}
      {groups.map((g, i) => {
        const cx = padL + bandW * i + bandW/2;
        const planX = cx - barW - 2;
        const actX  = cx + 2;
        const planH = (g.plan/100) * innerH;
        const actH  = (g.actual/100) * innerH;
        const stColor = STATUS[g.status]?.color || "#94A3B8";
        return (
          <g key={g.g}>
            <rect x={planX} y={y(g.plan)} width={barW} height={planH} fill="#CFD9EA" rx="2"/>
            <rect x={actX}  y={y(g.actual)} width={barW} height={actH}  fill={stColor} rx="2"/>
            <text x={cx} y={H-padB+13} textAnchor="middle" fontSize="11" fontWeight="600" fill="#0E2E5C" fontFamily="IBM Plex Mono">{g.g}</text>
            {g.actual > 0 && (
              <text x={actX + barW/2} y={y(g.actual)-3} textAnchor="middle" fontSize="9" fill={stColor} fontFamily="IBM Plex Mono" fontWeight="600">{g.actual}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Donut ----------
function Donut({ segments, size = 160, thickness = 26, centerLabel, centerValue }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const r = size/2 - 2;
  const c = size/2;
  const innerR = r - thickness;
  let acc = 0;
  const arcs = segments.map((seg, i) => {
    const startAng = (acc / total) * Math.PI * 2 - Math.PI/2;
    acc += seg.value;
    const endAng = (acc / total) * Math.PI * 2 - Math.PI/2;
    const x1 = c + r * Math.cos(startAng), y1 = c + r * Math.sin(startAng);
    const x2 = c + r * Math.cos(endAng),   y2 = c + r * Math.sin(endAng);
    const x3 = c + innerR * Math.cos(endAng), y3 = c + innerR * Math.sin(endAng);
    const x4 = c + innerR * Math.cos(startAng), y4 = c + innerR * Math.sin(startAng);
    const large = (endAng - startAng) > Math.PI ? 1 : 0;
    const d = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 ${large} 0 ${x4} ${y4} Z`;
    return <path key={i} d={d} fill={seg.color} />;
  });
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {arcs}
      {centerValue != null && (
        <>
          <text x={c} y={c-2} textAnchor="middle" fontSize="22" fontWeight="600" fill="#0E2E5C" fontFamily="IBM Plex Mono">{centerValue}</text>
          <text x={c} y={c+14} textAnchor="middle" fontSize="9" fill="#6B7280" fontFamily="IBM Plex Mono" letterSpacing="0.6">{centerLabel}</text>
        </>
      )}
    </svg>
  );
}

// ---------- Thailand bubble map ----------
// Coordinate bounding box for our locations: lat 12-15, lon 100-102
function ThailandMap({ pipelines, height = 360, onHover, hovered }) {
  const W = 520, H = height;
  // Loose Thailand outline simplified – decorative
  // Using simple bounding box for our project area (Saraburi to Rayong)
  const minLat = 12.4, maxLat = 14.8;
  const minLon = 100.6, maxLon = 101.4;
  const pad = 28;
  const innerW = W - pad*2;
  const innerH = H - pad*2;

  function project(lat, lon) {
    const x = pad + ((lon - minLon) / (maxLon - minLon)) * innerW;
    const y = pad + (1 - (lat - minLat) / (maxLat - minLat)) * innerH;
    return [x, y];
  }

  // Cluster by city (approx)
  const clusters = {};
  pipelines.forEach(p => {
    const key = p.region.split(",")[0].trim();
    if (!clusters[key]) clusters[key] = { region: key, pipelines: [], lat: 0, lon: 0 };
    clusters[key].pipelines.push(p);
    clusters[key].lat += p.lat;
    clusters[key].lon += p.lon;
  });
  Object.values(clusters).forEach(c => { c.lat /= c.pipelines.length; c.lon /= c.pipelines.length; });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%", height:H, display:"block", background:"#F8FAFC"}}>
      <defs>
        <pattern id="grid-map" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E8EBF0" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#grid-map)"/>
      {/* Gulf of Thailand hint */}
      <path d={`M 0 ${H*0.62} Q ${W*0.3} ${H*0.7} ${W*0.6} ${H*0.85} L ${W} ${H} L 0 ${H} Z`} fill="#E5EEF7" opacity="0.55"/>
      <text x={W-12} y={H-12} textAnchor="end" fontSize="9" fill="#9CA3AF" fontFamily="IBM Plex Mono">GULF OF THAILAND</text>
      {/* Region labels */}
      {Object.values(clusters).map((c, i) => {
        const [x,y] = project(c.lat, c.lon);
        return <text key={i} x={x} y={y-32} textAnchor="middle" fontSize="10" fill="#374151" fontFamily="IBM Plex Mono" fontWeight="600">{c.region.toUpperCase()}</text>;
      })}
      {/* Connecting line between regions */}
      {(() => {
        const pts = Object.values(clusters).map(c => project(c.lat, c.lon));
        return pts.map((p, i) => i < pts.length-1 ? (
          <line key={i} x1={p[0]} y1={p[1]} x2={pts[i+1][0]} y2={pts[i+1][1]}
            stroke="#0E2E5C" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="2 4"/>
        ) : null);
      })()}
      {/* Pipelines as small dots */}
      {pipelines.map((p, i) => {
        const [x,y] = project(p.lat, p.lon);
        const stColor = STATUS[p.status]?.color || "#94A3B8";
        const isHover = hovered && hovered.no === p.no;
        return (
          <g key={i} onMouseEnter={() => onHover && onHover(p)} onMouseLeave={() => onHover && onHover(null)} style={{cursor:"pointer"}}>
            <circle cx={x} cy={y} r={isHover?7:4.5} fill={stColor} stroke="#fff" strokeWidth="1.5" opacity="0.95"/>
            {isHover && <circle cx={x} cy={y} r="14" fill={stColor} fillOpacity="0.16"/>}
          </g>
        );
      })}
      {/* Cluster summary */}
      {Object.values(clusters).map((c, i) => {
        const [x,y] = project(c.lat, c.lon);
        const done = c.pipelines.filter(p => p.status === "Done").length;
        const total = c.pipelines.length;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="18" fill="none" stroke="#0E2E5C" strokeOpacity="0.25" strokeDasharray="2 3"/>
            <rect x={x-22} y={y+14} width="44" height="14" fill="#0E2E5C" rx="2"/>
            <text x={x} y={y+24} textAnchor="middle" fontSize="9" fill="#fff" fontFamily="IBM Plex Mono" fontWeight="600">{done}/{total}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Gantt strip ----------
function Gantt({ groups, height = 280 }) {
  const W = 900, H = height;
  const padL = 50, padR = 14, padT = 30, padB = 20;
  const rowH = (H - padT - padB) / groups.length;

  // Date range: parse dates roughly
  function dateNum(s) {
    // "21 Aug 2025"
    const months = {Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};
    const [d, m, y] = s.split(" ");
    return new Date(parseInt(y), months[m], parseInt(d)).getTime();
  }
  const allStarts = groups.map(g => dateNum(g.start));
  const allEnds = groups.map(g => dateNum(g.finish));
  const minD = Math.min(...allStarts);
  const maxD = Math.max(...allEnds);
  const span = maxD - minD;
  const x = (t) => padL + ((t - minD) / span) * (W - padL - padR);

  // Month gridlines
  const startDate = new Date(minD); const endDate = new Date(maxD);
  const months = [];
  let d = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
  while (d.getTime() <= endDate.getTime()) {
    months.push(new Date(d));
    d = new Date(d.getFullYear(), d.getMonth() + 1, 1);
  }

  const today = new Date(2026, 0, 14).getTime();

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%", height:H, display:"block"}}>
      {months.map((m, i) => (
        <g key={i}>
          <line x1={x(m.getTime())} y1={padT} x2={x(m.getTime())} y2={H-padB} stroke="#EEF1F5"/>
          <text x={x(m.getTime())+3} y={padT-8} fontSize="9" fill="#9CA3AF" fontFamily="IBM Plex Mono">
            {m.toLocaleString('en',{month:'short'})} {String(m.getFullYear()).slice(-2)}
          </text>
        </g>
      ))}
      {/* Today */}
      <line x1={x(today)} y1={padT-4} x2={x(today)} y2={H-padB} stroke="#E87722" strokeDasharray="4 3" strokeWidth="1.5"/>
      <rect x={x(today)-22} y={padT-18} width="44" height="13" fill="#E87722" rx="2"/>
      <text x={x(today)} y={padT-8} textAnchor="middle" fontSize="9" fill="#fff" fontFamily="IBM Plex Mono" fontWeight="600">TODAY</text>

      {groups.map((g, i) => {
        const yTop = padT + i*rowH + 6;
        const barH = rowH - 12;
        const s = dateNum(g.start), e = dateNum(g.finish);
        const stColor = STATUS[g.status]?.color || "#94A3B8";
        const actEnd = s + (e - s) * (g.actual / 100);
        return (
          <g key={g.g}>
            <text x={padL-8} y={yTop+barH/2+4} textAnchor="end" fontSize="11" fontWeight="600" fill="#0E2E5C" fontFamily="IBM Plex Mono">{g.g}</text>
            <line x1={padL} y1={yTop+barH/2} x2={W-padR} y2={yTop+barH/2} stroke="#F4F6F9"/>
            {/* Plan bar */}
            <rect x={x(s)} y={yTop} width={x(e)-x(s)} height={barH} fill="#E3E9F2" rx="3" stroke="#CFD9EA"/>
            {/* Actual progress */}
            {g.actual > 0 && (
              <rect x={x(s)} y={yTop+3} width={x(actEnd)-x(s)} height={barH-6} fill={stColor} rx="2" opacity="0.9"/>
            )}
            {/* Label */}
            <text x={x(s)+6} y={yTop+barH/2+4} fontSize="10" fill="#fff" fontFamily="IBM Plex Mono" fontWeight="600">
              {g.actual >= 100 ? "✓ 100%" : `${g.actual}%`}
            </text>
            <text x={x(e)+4} y={yTop+barH/2+4} fontSize="9" fill="#6B7280" fontFamily="IBM Plex Mono">{g.finish}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Phase progress stacked bars ----------
function PhaseStack({ pipelines, phaseNames }) {
  // For each phase, count Done / In Progress / Not Started
  const cols = phaseNames.map((name, idx) => {
    const counts = { "Done": 0, "In Progress": 0, "Not Started": 0 };
    pipelines.forEach(p => {
      const v = p.phases[idx] || "Not Started";
      counts[v] = (counts[v] || 0) + 1;
    });
    return { name, counts, total: pipelines.length };
  });
  return (
    <div style={{display:"flex", gap:12, alignItems:"flex-end", height: 200, padding: "8px 4px"}}>
      {cols.map((c, i) => {
        const dPct = c.counts["Done"] / c.total * 100;
        const pPct = c.counts["In Progress"] / c.total * 100;
        const nPct = c.counts["Not Started"] / c.total * 100;
        return (
          <div key={i} style={{flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6}}>
            <div style={{fontSize:11, color:"var(--ink-3)", fontFamily:"IBM Plex Mono"}}>{c.counts["Done"]}/{c.total}</div>
            <div style={{width:"100%", height: 140, background:"#F2F4F7", borderRadius: 4, overflow:"hidden", display:"flex", flexDirection:"column-reverse", border:"1px solid var(--line)"}}>
              <div style={{height: `${dPct}%`, background:"var(--st-done)"}}></div>
              <div style={{height: `${pPct}%`, background:"var(--st-prog)"}}></div>
              <div style={{height: `${nPct}%`, background:"transparent"}}></div>
            </div>
            <div style={{fontSize:10, color:"var(--ink-2)", textAlign:"center", fontWeight:600, lineHeight:1.2}}>{c.name}</div>
          </div>
        );
      })}
    </div>
  );
}

// ---------- Region breakdown bars ----------
function RegionBars({ pipelines }) {
  const groups = {};
  pipelines.forEach(p => {
    const key = p.region.split(",")[0].trim();
    if (!groups[key]) groups[key] = { region: key, done: 0, prog: 0, idle: 0, total: 0 };
    groups[key].total += 1;
    if (p.status === "Done") groups[key].done++;
    else if (p.status === "In Progress") groups[key].prog++;
    else groups[key].idle++;
  });
  const list = Object.values(groups).sort((a,b) => b.total - a.total);
  return (
    <div style={{display:"flex", flexDirection:"column", gap:10}}>
      {list.map(r => {
        const d = r.done / r.total * 100;
        const p = r.prog / r.total * 100;
        return (
          <div key={r.region}>
            <div style={{display:"flex", justifyContent:"space-between", marginBottom:4, fontSize:12}}>
              <span style={{fontWeight:600, color:"var(--ink-2)"}}>{r.region}</span>
              <span style={{fontFamily:"IBM Plex Mono", fontSize:11, color:"var(--ink-3)"}}>
                <b style={{color:"var(--st-done)"}}>{r.done}</b> · <b style={{color:"var(--st-prog)"}}>{r.prog}</b> · <span>{r.idle}</span> <span style={{color:"var(--ink-4)"}}>/ {r.total}</span>
              </span>
            </div>
            <div style={{display:"flex", height:10, background:"#F2F4F7", borderRadius:3, overflow:"hidden", border:"1px solid var(--line)"}}>
              <div style={{width: `${d}%`, background:"var(--st-done)"}}></div>
              <div style={{width: `${p}%`, background:"var(--st-prog)"}}></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---------- Export all to window ----------
Object.assign(window, {
  StatusPill, Scorecard, SCurve, GroupBars, Donut, ThailandMap, Gantt, PhaseStack, RegionBars, STATUS
});
