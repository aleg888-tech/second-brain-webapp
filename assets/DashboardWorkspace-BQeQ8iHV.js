import{r as u,bx as Z,a6 as de,j as e,av as K,ax as ue,R as he,n as me,k as pe,m as be,e as ge,aB as fe,h as Y,by as O,bz as ye,bA as J,bB as xe,bC as ke,C as je,bD as _e}from"./index-glK1Fzys.js";const C="_dashboards/Vita privata/_index.md",W="_dashboards/Lavoro/_index.md",ve=`---
id: p_dash_vita_privata
titolo: Vita privata
---

## Fisico e Allenamento

\`\`\`metric
view: timeseries
columns: 1
items:
  - id: m_peso
    title: Peso corporeo e obiettivo
    source:
      type: supabase
      table: gym_bodyweight
      dateColumn: logged_date
      valueColumn: weight_kg
    metric:
      aggregation: last
      groupBy: day
      range: 90d
      displayWindow: 7d
      chartStyle: line
      movingAverageDays: 7
      unit: kg
      decimals: 1
    goal:
      enabled: true
      direction: down
      target: 65
      deadline: 2027-04-30
      projectionWindowDays: 30
      showProjection: true
\`\`\`

\`\`\`metric
view: heatmap
columns: 1
items:
  - id: m_gym_heatmap
    title: Costanza allenamenti
    source:
      type: supabase
      table: gym_workouts
      dateColumn: started_at
    metric:
      aggregation: count
      groupBy: week
      range: 90d
      displayWindow: last_4_weeks
      chartStyle: bar
      unit: /sett
      decimals: 1
    goal:
      enabled: true
      direction: up
      target: 3
      projectionWindowDays: 30
      showProjection: false
\`\`\`

## Alimentazione e Idratazione

\`\`\`metric
view: timeseries
columns: 2
items:
  - id: m_kcal
    title: Calorie registrate
    source:
      type: supabase
      table: nutrition_daily_summary
      dateColumn: logged_date
      valueColumn: total_kcal
    metric:
      aggregation: avg
      groupBy: day
      range: 30d
      displayWindow: 7d
      chartStyle: bar
      minValidValue: 800
      unit: kcal
      decimals: 0
    goal:
      enabled: true
      direction: range
      targetMin: 1950
      targetMax: 2100
      projectionWindowDays: 30
      showProjection: false
  - id: m_acqua
    title: Acqua giornaliera
    source:
      type: supabase
      table: nutrition_daily_summary
      dateColumn: logged_date
      valueColumn: total_water_ml
    metric:
      aggregation: avg
      groupBy: day
      range: 30d
      displayWindow: 7d
      chartStyle: bar
      unit: ml
      decimals: 0
    goal:
      enabled: true
      direction: up
      target: 2500
      projectionWindowDays: 30
      showProjection: false
\`\`\`

## Produttività Personale

\`\`\`metric
view: timeseries
columns: 2
items:
  - id: m_todo_backlog
    title: To do personali da eseguire
    source:
      type: toc
      databaseId: p_df2ee801fe3c5dd8
      tocMode: open_backlog
    metric:
      aggregation: last
      groupBy: day
      range: 90d
      displayWindow: latest
      chartStyle: line
      unit: task
      decimals: 0
  - id: m_todo_closed
    title: Ritmo chiusura e forecast
    source:
      type: toc
      databaseId: p_df2ee801fe3c5dd8
      tocMode: completed_count
    metric:
      aggregation: count
      groupBy: week
      range: 90d
      displayWindow: last_4_weeks
      chartStyle: bar
      unit: /sett
      decimals: 1
\`\`\`
`,we=`---
id: p_dash_lavoro
titolo: Lavoro
---

## Esecuzione e Attività Programmate

\`\`\`metric
view: timeseries
columns: 2
items:
  - id: m_work_backlog
    title: Attività programmate da eseguire
    source:
      type: toc
      databaseId: p_3bbc43e583ea80908274fe9f18972b64
      tocMode: open_backlog
    metric:
      aggregation: last
      groupBy: day
      range: 90d
      displayWindow: latest
      chartStyle: line
      unit: task
      decimals: 0
  - id: m_work_closed
    title: Attività chiuse per settimana
    source:
      type: toc
      databaseId: p_3bbc43e583ea80908274fe9f18972b64
      tocMode: completed_count
    metric:
      aggregation: count
      groupBy: week
      range: 90d
      displayWindow: last_4_weeks
      chartStyle: bar
      unit: /sett
      decimals: 1
\`\`\`
`,A={[C]:ve,[W]:we},$=l=>({path:l,type:"dir",size:0,mtimeMs:0,archived:!1}),Q=l=>({path:l,type:"file",size:0,mtimeMs:0,archived:!1}),Ne=[$("_dashboards"),$("_dashboards/Vita privata"),Q(C),$("_dashboards/Lavoro"),Q(W)],Ce=[{id:"p_dash_vita_privata",path:C,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:W,titolo:"Lavoro",icona:null,copertina:null,tipo:null}];function De(l){const y=xe(l),h=ke(l),f=l.length-h.body.length,_=[],x=l.split(/\r?\n/);let i=0,m=!1;for(const c of x){const r=c.trim();if(/^(`{3,}|~{3,})/.test(r))m=!m;else if(!m&&i>=f){const d=/^##\s+(.+)$/.exec(r);d&&_.push({offset:i,title:d[1].trim()})}i+=c.length+1}const o=[];for(const c of y){let r=null;for(const g of _)if(g.offset<=c.fromOffset)r=g.title;else break;const d=o[o.length-1];d&&d.heading===r?d.blocks.push(c):o.push({heading:r,blocks:[c]})}return o.map(c=>{const r=[];let d=0;for(;d<c.blocks.length;){const g=c.blocks[d],t=c.blocks[d+1],n=g.parsed.ok&&g.parsed.config.columns===1&&g.parsed.config.items.length===1,k=t!==void 0&&t.parsed.ok&&t.parsed.config.columns===1&&t.parsed.config.items.length===1;n&&k&&t?(r.push({kind:"pair",left:g,right:t}),d+=2):(r.push({kind:"single",block:g}),d+=1)}return{heading:c.heading,rows:r}})}function X(l,y){const h=y.trim().toLowerCase(),f=(_,x)=>{for(const i of _){const m=[...x,i];if(i.openPath.toLowerCase()===h||i.managePath.toLowerCase()===h||i.name.toLowerCase()===h)return{node:i,trail:m};const o=f(i.children,m);if(o)return o}return null};return f(l,[])}function Ae(l){var c,r,d,g;if(l.length===0)return{verdictLabel:"In caricamento",isPrimaryTone:!1,compositeScore:null,summaryText:"Lettura indicatori dalle fonti collegate in corso…"};const y=l.filter(t=>{var n;return!!((n=t.item.goal)!=null&&n.enabled)});let h=0,f=0,_=0;for(const t of y){const n=t.computed.formalStatusTone;if((n==="ahead"||n==="on_track")&&_++,t.computed.consistency.adherencePct!==null)h+=t.computed.consistency.adherencePct,f++;else if(((c=t.computed.goal)==null?void 0:c.progressPct)!==null&&((r=t.computed.goal)==null?void 0:r.progressPct)!==void 0){const k=n==="ahead"?100:n==="on_track"?Math.max(82,t.computed.goal.progressPct):n==="slowing"?68:45;h+=k,f++}else t.computed.allPointsCount>0&&(h+=n==="ahead"||n==="on_track"?88:n==="slowing"?68:45,f++)}const x=f>0?Math.round(h/f):null;let i="Monitoraggio attivo",m=!1;if(y.length>0&&x!==null)x>=92?(i="In anticipo",m=!0):x>=76?(i="In traiettoria",m=!0):x>=56?(i="In rallentamento",m=!1):(i="Fuori traiettoria",m=!1);else{const t=l.find(n=>n.item.source.type==="toc"&&n.item.source.tocMode==="open_backlog");t&&(i=t.computed.formalStatusLabel,m=t.computed.formalStatusTone==="on_track"||t.computed.formalStatusTone==="ahead")}const o=[];y.length>0&&o.push(`${_}/${y.length} obiettivi in traiettoria`);for(const t of l)if((d=t.item.goal)!=null&&d.enabled&&((g=t.computed.goal)!=null&&g.projectedDateIso))o.push(`${t.item.title}: target stimato ${ye(t.computed.goal.projectedDateIso,!0)}`);else if(t.item.source.type==="supabase"&&t.item.metric.groupBy==="week")o.push(`${t.item.title}: ${J(t.computed.consistency.weeklyRateLast4w,1,t.item.metric.unit??"/sett")}`);else if(t.item.source.type==="toc"&&t.item.source.tocMode==="open_backlog"&&t.sourceRes.tocSummary){const n=t.sourceRes.tocSummary,k=n.openCount>0&&n.estimatedWeeksToZero!==null?` (~${J(n.estimatedWeeksToZero,1,"sett.")} a zero)`:"";o.push(`${t.item.title}: ${n.openCount} aperti${k}`)}return{verdictLabel:i,isPrimaryTone:m,compositeScore:x,summaryText:o.slice(0,4).join(" · ")||"Indicatori sincronizzati con le fonti della KB."}}function Be({entries:l,pages:y,initialNodePath:h,hasCalendarNotification:f=!1,aiNavStatus:_="idle",sidebarOpen:x=!0,onToggleSidebar:i,mobileSidebarOpen:m,onCloseMobileSidebar:o,onNavigateNodeUrl:c,onOpenNotePage:r,onSwitchToNotes:d,onSwitchToCalendar:g,onSwitchToAi:t,onOpenSettings:n}){var G;const k=m!==void 0,P=k?!!m:x,v=u.useMemo(()=>l.some(b=>b.type==="file"&&b.path.toLowerCase().startsWith("_dashboards/"))?Z(l,y):Z(Ne,Ce),[l,y]),ee=((G=v[0])==null?void 0:G.openPath)??C,[M,V]=u.useState(()=>h||ee);u.useEffect(()=>{if(!h)return;const a=X(v,h);a&&V(a.node.openPath)},[h,v]);const p=u.useMemo(()=>X(v,M)??(v[0]?{node:v[0],trail:[v[0]]}:null),[v,M]),[te,ae]=u.useState({}),[F,B]=u.useState(""),[se,D]=u.useState(!1),[H,ie]=u.useState(0),[I,L]=u.useState({}),w=(p==null?void 0:p.node.openPath)??C;u.useEffect(()=>{let a=!1;if(L({}),!l.some(s=>s.type==="file"&&s.path.toLowerCase()===w.toLowerCase())&&A[w]){B(A[w]),D(!1);return}return D(!0),de.getFile(w).then(s=>{a||(B(s.content),D(!1))}).catch(()=>{if(a)return;const s=A[w]??A[C]??"";B(s),D(!1)}),()=>{a=!0}},[w,l,H]);const z=u.useCallback(a=>{V(a.openPath),c==null||c(a.openPath),k&&(o==null||o())},[k,o,c]),S=u.useCallback((a,b)=>{L(s=>({...s,[a]:b}))},[]),U=u.useMemo(()=>{const a=Object.keys(I).map(Number).sort((s,j)=>s-j),b=[];for(const s of a){const j=I[s];j&&b.push(...j)}return b},[I]),N=u.useMemo(()=>Ae(U),[U]),oe=u.useMemo(()=>De(F),[F]),ne=()=>{_e(),L({}),ie(a=>a+1)},q=(a,b=0)=>a.map(s=>{const j=s.children.length>0,R=te[s.key]??!0,le=(p==null?void 0:p.node.openPath.toLowerCase())===s.openPath.toLowerCase();return e.jsxs("div",{children:[e.jsxs("button",{type:"button",className:`dash-node-row${le?" is-active":""}`,style:{paddingLeft:`${8+b*14}px`},onClick:()=>z(s),children:[j?e.jsx("span",{className:"dash-node-chevron",onClick:ce=>{ce.stopPropagation(),ae(re=>({...re,[s.key]:!R}))},children:R?e.jsx(je,{size:13}):e.jsx(Y,{size:13})}):e.jsx("span",{className:"dash-node-chevron-spacer"}),e.jsx("span",{className:"dash-node-title",children:s.name})]}),j&&R&&e.jsx("div",{className:"dash-node-children",children:q(s.children,b+1)})]},s.key)}),E=u.useCallback(()=>{},[]),T=u.useCallback(()=>{},[]);return e.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[k&&P&&e.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>o==null?void 0:o(),"aria-hidden":"true"}),P&&e.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",children:[e.jsx("div",{className:"dash-sidebar-top",children:e.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>k?o==null?void 0:o():i==null?void 0:i(),title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:e.jsx(K,{size:16})})}),e.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),e.jsx("div",{className:"dash-sidebar-scroll",children:e.jsx("div",{className:"dash-node-list",children:q(v)})}),e.jsx("div",{className:"dash-sidebar-footer",children:e.jsx("button",{type:"button",className:"dash-icon-btn",onClick:n,title:"Impostazioni","aria-label":"Impostazioni",children:e.jsx(ue,{size:15})})})]}),e.jsxs("div",{className:"dash-main-shell",children:[e.jsxs("header",{className:"dash-topbar",children:[e.jsxs("div",{className:"dash-topbar-left",children:[!P&&e.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>i==null?void 0:i(),title:"Apri barra laterale","aria-label":"Apri barra laterale",children:e.jsx(K,{size:16})}),e.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:p==null?void 0:p.trail.map((a,b)=>{const s=b===p.trail.length-1;return e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[b>0&&e.jsx("span",{"aria-hidden":"true",children:"/"}),s?e.jsx("span",{className:"dash-breadcrumb-current",children:a.name}):e.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>z(a),children:a.name})]},a.key)})})]}),e.jsxs("div",{className:"dash-topbar-right",children:[e.jsx("button",{type:"button",className:"dash-icon-btn",onClick:ne,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:e.jsx(he,{size:14})}),e.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:d,title:"Note (Alt+1)","aria-label":"Note",children:[e.jsx(me,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Note"})]}),e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:g,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[e.jsx(pe,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Calendario"}),f&&e.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[e.jsx(be,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:t,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[e.jsx(ge,{size:14}),e.jsx("span",{className:"section-chip-label",children:"AI"}),e.jsx(fe,{status:_})]})]})]})]}),e.jsx("div",{className:"dash-scroll-canvas",children:e.jsxs("div",{className:"dash-container",children:[e.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[e.jsxs("div",{className:"dash-pulse-top",children:[e.jsxs("div",{className:"dash-pulse-title-group",children:[e.jsx("h1",{className:"dash-pulse-title",children:(p==null?void 0:p.node.name)??"Vita privata"}),e.jsxs("span",{className:`dash-pulse-verdict${N.isPrimaryTone?" is-primary":""}`,children:[e.jsx("span",{className:"dash-pulse-verdict-dot"}),N.verdictLabel]})]}),N.compositeScore!==null&&e.jsxs("div",{className:"dash-pulse-score-wrap",title:"Indice sintetico sugli obiettivi attivi",children:[e.jsx("div",{className:"dash-pulse-score-bar",children:e.jsx("div",{className:"dash-pulse-score-fill",style:{width:`${N.compositeScore}%`}})}),e.jsxs("span",{className:"dash-pulse-score-num",children:[N.compositeScore,"/100"]})]})]}),e.jsx("p",{className:"dash-pulse-summary",children:N.summaryText})]}),p&&p.node.children.length>0&&e.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:p.node.children.map(a=>e.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>z(a),children:[e.jsx("span",{children:a.name}),e.jsx(Y,{size:13})]},a.key))}),se?e.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):oe.map((a,b)=>e.jsxs("section",{className:"dash-section",children:[a.heading&&e.jsx("h2",{className:"dash-section-heading",children:a.heading}),a.rows.map((s,j)=>s.kind==="pair"?e.jsxs("div",{className:"dash-blocks-pair",children:[e.jsx(O,{block:s.left,readOnly:!0,onUpdateConfig:E,onDeleteBlock:T,onOpenPage:r,onMetricsEvaluated:S}),e.jsx(O,{block:s.right,readOnly:!0,onUpdateConfig:E,onDeleteBlock:T,onOpenPage:r,onMetricsEvaluated:S})]},`row-${j}`):e.jsx("div",{className:"dash-blocks-single",children:e.jsx(O,{block:s.block,readOnly:!0,onUpdateConfig:E,onDeleteBlock:T,onOpenPage:r,onMetricsEvaluated:S})},`row-${j}`))]},`sec-${b}-${H}`))]})})]})]})}export{Be as DashboardWorkspace};
