import{S as _e,g as ke,a as we,bx as xe,s as ve,r as _,by as Q,a6 as je,j as t,av as X,ax as Ne,R as De,n as Ce,k as Le,m as Ae,e as Ie,aB as Se,h as ee,bz as z,bA as Ee,bB as Pe,C as Be,bC as Te}from"./index-CFlqpiGQ.js";const A="_dashboards/Vita privata/_index.md",U="_dashboards/Lavoro/_index.md",$e=`---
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
`,We=`---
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
`,B={[A]:$e,[U]:We},V=e=>({path:e,type:"dir",size:0,mtimeMs:0,archived:!1}),te=e=>({path:e,type:"file",size:0,mtimeMs:0,archived:!1}),Me=[V("_dashboards"),V("_dashboards/Vita privata"),te(A),V("_dashboards/Lavoro"),te(U)],Fe=[{id:"p_dash_vita_privata",path:A,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:U,titolo:"Lavoro",icona:null,copertina:null,tipo:null}],Oe=864e5,Re="weekly-v2",ae=.4;function ze(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function I(e,a){const s=new Date(`${e}T12:00:00Z`);return s.setUTCDate(s.getUTCDate()+a),s.toISOString().slice(0,10)}function Ve(e){const a=new Date(`${e}T12:00:00Z`),s=(a.getUTCDay()+6)%7;a.setUTCDate(a.getUTCDate()-s+3);const o=a.getUTCFullYear(),m=Date.UTC(o,0,1),g=Math.ceil((a.getTime()-m)/Oe/7+.5);return{isoYear:o,isoWeek:g}}function Ue(e){return Array.from({length:7},(a,s)=>I(e,s))}function se(e=new Date){const a=ze(e),s=e.getDay(),o=(s+6)%7,m=s===0,g=I(a,m?-6:-(o+7));return{weekStartIso:g,weekEndIso:I(g,6),isFinal:!m}}function He(e,a=4){return Array.from({length:Math.max(1,a)+1},(s,o)=>I(e,-7*o))}function Ye(e,a){var v;const s={itemId:e.item.id,title:e.item.title,included:!1,score:null,hasData:!1,constancy:0},o=e.item.goal;if(!o||!o.enabled)return{...s,detail:"Senza obiettivo"};if(o.direction==="down"&&o.deadline)return{...s,detail:"Esito con scadenza"};const m=e.computed.consistency.dailyValues??{},g=a.map(b=>m[b]),u=g.filter(b=>typeof b=="number"&&Number.isFinite(b)).length,l=u>0,i=Math.min(1,u/a.length),f=e.item.metric.aggregation==="count"||e.item.metric.groupBy==="week"||((v=e.item.source)==null?void 0:v.type)==="toc"&&e.item.source.tocMode==="completed_count",p=b=>Math.max(0,Math.min(100,Math.round(b)));if(o.direction==="range"){const b=o.targetMin,w=o.targetMax;if(b===void 0||w===void 0)return{...s,hasData:l,detail:"Range non configurato"};const N=g.filter(c=>typeof c=="number"&&c>=b&&c<=w).length;return{...s,included:!0,score:p(N/a.length*100),hasData:l,constancy:i,detail:`${N}/${a.length}g nel range`}}const d=o.target;if(d===void 0||!Number.isFinite(d))return{...s,hasData:l,detail:"Target non configurato"};if(f&&d>0){const b=g.reduce((w,N)=>w+(typeof N=="number"&&Number.isFinite(N)?N:0),0);return{...s,included:!0,score:p(b/d*100),hasData:l,constancy:Math.min(1,u/d),detail:`${b}/${d}${e.item.metric.unit?` ${e.item.metric.unit}`:""}`}}const k=g.filter(b=>typeof b=="number"&&(o.direction==="up"?b>=d:b<=d)).length;return{...s,included:!0,score:p(k/a.length*100),hasData:l,constancy:i,detail:`${k}/${a.length}g ${o.direction==="up"?"≥":"≤"} ${d}`}}function Ke(e,a,s){return s?a<50?{status:"insufficient_data",gradeLabel:"Dati insufficienti",tone:"off_track"}:e>=80?{status:"ok",gradeLabel:"In traiettoria",tone:"on_track"}:e>=60?{status:"warning",gradeLabel:"In rallentamento",tone:"slowing"}:{status:"off_track",gradeLabel:"Fuori traiettoria",tone:"off_track"}:{status:"insufficient_data",gradeLabel:"Nessun obiettivo attivo",tone:"neutral"}}function ne(e,a,s){const o=I(a,6),m=Ue(a),{isoYear:g,isoWeek:u}=Ve(a),l=e.map(c=>Ye(c,m)),i=l.filter(c=>c.included),f=l.length-i.length,p=i.length>0?1/i.length:0,d=i.length>0?Math.round(i.filter(c=>c.hasData).length/i.length*100):0,k=i.length>0?Math.round(i.reduce((c,S)=>c+S.constancy,0)/i.length*100):0,v=i.reduce((c,S)=>c+(S.score??0),0)*p,b=1-ae+ae*(k/100),w=Math.max(0,Math.min(100,Math.round(v*b))),N=Ke(w,d,i.length>0);return{weekStartIso:a,weekEndIso:o,isoYear:g,isoWeek:u,score:w,...N,deltaVsPrevWeek:null,coveragePct:d,constancyPct:k,components:i.map(c=>({itemId:c.itemId,title:c.title,score:c.score,weight:Number(p.toFixed(4)),detail:c.detail,hasData:c.hasData})),excludedCount:f,isFinal:s,version:Re}}function le(e,a,s=!0){const o=ne(e,a,s),m=I(a,-7),g=ne(e,m,!0);return o.deltaVsPrevWeek=o.score-g.score,o}const ie="weekly_performance_scores",oe=10*6e4,Ge=4;let E=0,re=!1;function qe(){re||typeof window>"u"||(re=!0,window.addEventListener(_e,()=>{E=0}))}function Je(e){if(typeof window<"u"&&"requestIdleCallback"in window){const a=window.requestIdleCallback;if(typeof a=="function"){a(e,{timeout:2500});return}}setTimeout(e,180)}function Ze(e,a,s=new Date().toISOString()){return{dashboard_key:a,week_start:e.weekStartIso,week_end:e.weekEndIso,iso_year:e.isoYear,iso_week:e.isoWeek,score:e.score,grade_label:e.gradeLabel,status:e.status,delta_vs_prev_week:e.deltaVsPrevWeek,coverage_pct:e.coveragePct,components:e.components,excluded_count:e.excludedCount,is_final:e.isFinal,source_config_hash:e.version,computed_at:s}}function Qe(e,a){return e?e.score===a.score&&e.status===a.status&&e.delta_vs_prev_week===a.delta_vs_prev_week&&e.coverage_pct===a.coverage_pct&&e.is_final===a.is_final&&e.source_config_hash===a.source_config_hash&&JSON.stringify(e.components??[])===JSON.stringify(a.components??[]):!1}function Xe(e,a,s,o){qe(),!(e.length===0||Date.now()<E)&&Je(()=>{(async()=>{try{if(Date.now()<E)return;const m=ke();if(!m||!m.url||!m.anonKey||we(m.anonKey)==="secret")return;const g=await xe(m,ie,{limit:200,offset:0});if(g.error){/non trovata|unknown table|404/i.test(g.error)&&(E=Date.now()+oe);return}const u=new Map;for(const l of g.rows)l.dashboard_key===a&&typeof l.week_start=="string"&&u.set(l.week_start,l);for(const l of He(s,Ge)){const i=le(e,l,l===s?o:!0),f=Ze(i,a);if(Qe(u.get(l),f))continue;const p=await ve(m,ie,f,{onConflict:"dashboard_key,week_start",timeoutMs:5e3});if(p.missingTable){E=Date.now()+oe;return}if(!p.ok)return}}catch{}})()})}function et(e){const a=Ee(e),s=Pe(e),o=e.length-s.body.length,m=[],g=e.split(/\r?\n/);let u=0,l=!1;for(const f of g){const p=f.trim();if(/^(`{3,}|~{3,})/.test(p))l=!l;else if(!l&&u>=o){const d=/^##\s+(.+)$/.exec(p);d&&m.push({offset:u,title:d[1].trim()})}u+=f.length+1}const i=[];for(const f of a){let p=null;for(const k of m)if(k.offset<=f.fromOffset)p=k.title;else break;const d=i[i.length-1];d&&d.heading===p?d.blocks.push(f):i.push({heading:p,blocks:[f]})}return i.map(f=>{const p=[];let d=0;for(;d<f.blocks.length;){const k=f.blocks[d],v=f.blocks[d+1],b=k.parsed.ok&&k.parsed.config.columns===1&&k.parsed.config.items.length===1,w=v!==void 0&&v.parsed.ok&&v.parsed.config.columns===1&&v.parsed.config.items.length===1;b&&w&&v?(p.push({kind:"pair",left:k,right:v}),d+=2):(p.push({kind:"single",block:k}),d+=1)}return{heading:f.heading,rows:p}})}function ce(e,a){const s=a.trim().toLowerCase(),o=(m,g)=>{for(const u of m){const l=[...g,u];if(u.openPath.toLowerCase()===s||u.managePath.toLowerCase()===s||u.name.toLowerCase()===s)return{node:u,trail:l};const i=o(u.children,l);if(i)return i}return null};return o(e,[])}function at({entries:e,pages:a,initialNodePath:s,hasCalendarNotification:o=!1,aiNavStatus:m="idle",sidebarOpen:g=!0,onToggleSidebar:u,mobileSidebarOpen:l,onCloseMobileSidebar:i,onNavigateNodeUrl:f,onOpenNotePage:p,onSwitchToNotes:d,onSwitchToCalendar:k,onSwitchToAi:v,onOpenSettings:b}){var Z;const w=l!==void 0,N=w?!!l:g,c=_.useMemo(()=>e.some(h=>h.type==="file"&&h.path.toLowerCase().startsWith("_dashboards/"))?Q(e,a):Q(Me,Fe),[e,a]),S=((Z=c[0])==null?void 0:Z.openPath)??A,[H,Y]=_.useState(()=>s||S);_.useEffect(()=>{if(!s)return;const n=ce(c,s);n&&Y(n.node.openPath)},[s,c]);const y=_.useMemo(()=>ce(c,H)??(c[0]?{node:c[0],trail:[c[0]]}:null),[c,H]),[de,ue]=_.useState({}),[K,T]=_.useState(""),[he,P]=_.useState(!1),[G,me]=_.useState(0),[$,W]=_.useState({}),C=(y==null?void 0:y.node.openPath)??A;_.useEffect(()=>{let n=!1;if(W({}),!e.some(r=>r.type==="file"&&r.path.toLowerCase()===C.toLowerCase())&&B[C]){T(B[C]),P(!1);return}return P(!0),je.getFile(C).then(r=>{n||(T(r.content),P(!1))}).catch(()=>{if(n)return;const r=B[C]??B[A]??"";T(r),P(!1)}),()=>{n=!0}},[C,e,G]);const M=_.useCallback(n=>{Y(n.openPath),f==null||f(n.openPath),w&&(i==null||i())},[w,i,f]),F=_.useCallback((n,h)=>{W(r=>({...r,[n]:h}))},[]),L=_.useMemo(()=>{const n=Object.keys($).map(Number).sort((r,x)=>r-x),h=[];for(const r of n){const x=$[r];x&&h.push(...x)}return h},[$]),j=_.useMemo(()=>{const n=se(),h=le(L,n.weekStartIso,n.isFinal),r=h.components.map(D=>`${D.title}: ${D.detail}${D.score!==null?` (${D.score})`:""}`).join(" · "),x=L.length===0;return{verdictLabel:x?"In caricamento":h.gradeLabel,tone:h.tone,score:x?null:h.score,weekLabel:`Sett. ${h.isoWeek}`,delta:h.deltaVsPrevWeek,isFinal:h.isFinal,summaryText:r?`${r} · Costanza dati ${h.constancyPct}%`:x?"Lettura indicatori dalle fonti collegate in corso…":"Nessun obiettivo abitudinario settimanale attivo."}},[L]),q=_.useMemo(()=>((y==null?void 0:y.node.name)??"Vita privata").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"home",[y==null?void 0:y.node.name]);_.useEffect(()=>{if(L.length===0)return;const n=se();Xe(L,q,n.weekStartIso,n.isFinal)},[L,q]);const pe=_.useMemo(()=>et(K),[K]),ge=()=>{Te(),W({}),me(n=>n+1)},J=(n,h=0)=>n.map(r=>{const x=r.children.length>0,D=de[r.key]??!0,fe=(y==null?void 0:y.node.openPath.toLowerCase())===r.openPath.toLowerCase();return t.jsxs("div",{children:[t.jsxs("button",{type:"button",className:`dash-node-row${fe?" is-active":""}`,style:{paddingLeft:`${8+h*14}px`},onClick:()=>M(r),children:[x?t.jsx("span",{className:"dash-node-chevron",onClick:be=>{be.stopPropagation(),ue(ye=>({...ye,[r.key]:!D}))},children:D?t.jsx(Be,{size:13}):t.jsx(ee,{size:13})}):t.jsx("span",{className:"dash-node-chevron-spacer"}),t.jsx("span",{className:"dash-node-title",children:r.name})]}),x&&D&&t.jsx("div",{className:"dash-node-children",children:J(r.children,h+1)})]},r.key)}),O=_.useCallback(()=>{},[]),R=_.useCallback(()=>{},[]);return t.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[w&&N&&t.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>i==null?void 0:i(),"aria-hidden":"true"}),N&&t.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",children:[t.jsx("div",{className:"dash-sidebar-top",children:t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>w?i==null?void 0:i():u==null?void 0:u(),title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:t.jsx(X,{size:16})})}),t.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),t.jsx("div",{className:"dash-sidebar-scroll",children:t.jsx("div",{className:"dash-node-list",children:J(c)})}),t.jsx("div",{className:"dash-sidebar-footer",children:t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:b,title:"Impostazioni","aria-label":"Impostazioni",children:t.jsx(Ne,{size:15})})})]}),t.jsxs("div",{className:"dash-main-shell",children:[t.jsxs("header",{className:"dash-topbar",children:[t.jsxs("div",{className:"dash-topbar-left",children:[!N&&t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>u==null?void 0:u(),title:"Apri barra laterale","aria-label":"Apri barra laterale",children:t.jsx(X,{size:16})}),t.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:y==null?void 0:y.trail.map((n,h)=>{const r=h===y.trail.length-1;return t.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[h>0&&t.jsx("span",{"aria-hidden":"true",children:"/"}),r?t.jsx("span",{className:"dash-breadcrumb-current",children:n.name}):t.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>M(n),children:n.name})]},n.key)})})]}),t.jsxs("div",{className:"dash-topbar-right",children:[t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:ge,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:t.jsx(De,{size:14})}),t.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:d,title:"Note (Alt+1)","aria-label":"Note",children:[t.jsx(Ce,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Note"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:k,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[t.jsx(Le,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Calendario"}),o&&t.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[t.jsx(Ae,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:v,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[t.jsx(Ie,{size:14}),t.jsx("span",{className:"section-chip-label",children:"AI"}),t.jsx(Se,{status:m})]})]})]})]}),t.jsx("div",{className:"dash-scroll-canvas",children:t.jsxs("div",{className:"dash-container",children:[t.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[t.jsxs("div",{className:"dash-pulse-top",children:[t.jsxs("div",{className:"dash-pulse-title-group",children:[t.jsx("h1",{className:"dash-pulse-title",children:(y==null?void 0:y.node.name)??"Vita privata"}),t.jsxs("span",{className:`dash-pulse-verdict is-${j.tone.replace("_","-")}`,children:[t.jsx("span",{className:"dash-pulse-verdict-dot","aria-hidden":"true"}),j.verdictLabel]})]}),j.score!==null&&t.jsxs("div",{className:"dash-pulse-score-block",title:`Voto settimanale ${j.weekLabel} · ${j.summaryText}`,children:[t.jsx("span",{className:"dash-pulse-score-num","aria-label":`Voto settimanale ${j.weekLabel}: ${j.score} su 100`,children:j.score}),t.jsxs("span",{className:"dash-pulse-score-meta",children:[j.weekLabel,j.delta!==null?` · ${j.delta>0?"+":""}${j.delta}`:""]})]})]}),t.jsx("p",{className:"dash-pulse-summary",children:j.summaryText})]}),y&&y.node.children.length>0&&t.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:y.node.children.map(n=>t.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>M(n),children:[t.jsx("span",{children:n.name}),t.jsx(ee,{size:13})]},n.key))}),he?t.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):pe.map((n,h)=>t.jsxs("section",{className:"dash-section",children:[n.heading&&t.jsx("h2",{className:"dash-section-heading",children:n.heading}),n.rows.map((r,x)=>r.kind==="pair"?t.jsxs("div",{className:"dash-blocks-pair",children:[t.jsx(z,{block:r.left,readOnly:!0,onUpdateConfig:O,onDeleteBlock:R,onOpenPage:p,onMetricsEvaluated:F}),t.jsx(z,{block:r.right,readOnly:!0,onUpdateConfig:O,onDeleteBlock:R,onOpenPage:p,onMetricsEvaluated:F})]},`row-${x}`):t.jsx("div",{className:"dash-blocks-single",children:t.jsx(z,{block:r.block,readOnly:!0,onUpdateConfig:O,onDeleteBlock:R,onOpenPage:p,onMetricsEvaluated:F})},`row-${x}`))]},`sec-${h}-${G}`))]})})]})]})}export{at as DashboardWorkspace};
