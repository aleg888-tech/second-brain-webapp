import{S as ye,g as _e,a as ke,bx as we,s as xe,r as _,by as Z,a6 as ve,j as t,av as Q,ax as je,R as De,n as Ne,k as Ce,m as Ae,e as Le,aB as Ie,h as X,bz as R,bA as Se,bB as Ee,C as Be,bC as Pe}from"./index-DP4cBlwA.js";const C="_dashboards/Vita privata/_index.md",z="_dashboards/Lavoro/_index.md",Te=`---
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
`,S={[C]:Te,[z]:We},V=e=>({path:e,type:"dir",size:0,mtimeMs:0,archived:!1}),ee=e=>({path:e,type:"file",size:0,mtimeMs:0,archived:!1}),$e=[V("_dashboards"),V("_dashboards/Vita privata"),ee(C),V("_dashboards/Lavoro"),ee(z)],Me=[{id:"p_dash_vita_privata",path:C,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:z,titolo:"Lavoro",icona:null,copertina:null,tipo:null}],Fe=864e5,Oe="weekly-v1";function Re(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function A(e,a){const s=new Date(`${e}T12:00:00Z`);return s.setUTCDate(s.getUTCDate()+a),s.toISOString().slice(0,10)}function Ve(e){const a=new Date(`${e}T12:00:00Z`),s=(a.getUTCDay()+6)%7;a.setUTCDate(a.getUTCDate()-s+3);const i=a.getUTCFullYear(),u=Date.UTC(i,0,1),h=Math.ceil((a.getTime()-u)/Fe/7+.5);return{isoYear:i,isoWeek:h}}function ze(e){return Array.from({length:7},(a,s)=>A(e,s))}function te(e=new Date){const a=Re(e),s=e.getDay(),i=(s+6)%7,u=s===0,h=A(a,u?-6:-(i+7));return{weekStartIso:h,weekEndIso:A(h,6),isFinal:!u}}function Ue(e,a=4){return Array.from({length:Math.max(1,a)+1},(s,i)=>A(e,-7*i))}function He(e,a){var y;const s={itemId:e.item.id,title:e.item.title,included:!1,score:null,hasData:!1},i=e.item.goal;if(!i||!i.enabled)return{...s,detail:"Senza obiettivo"};if(i.direction==="down"&&i.deadline)return{...s,detail:"Esito con scadenza"};const u=e.computed.consistency.dailyValues??{},h=a.map(l=>u[l]),d=h.some(l=>typeof l=="number"&&Number.isFinite(l)),g=e.item.metric.aggregation==="count"||e.item.metric.groupBy==="week"||((y=e.item.source)==null?void 0:y.type)==="toc"&&e.item.source.tocMode==="completed_count",o=l=>Math.max(0,Math.min(100,l));if(i.direction==="range"){const l=i.targetMin,k=i.targetMax;if(l===void 0||k===void 0)return{...s,hasData:d,detail:"Range non configurato"};const m=h.filter(x=>typeof x=="number"&&x>=l&&x<=k).length;return{...s,included:!0,score:o(Math.round(m/a.length*100)),hasData:d,detail:`${m}/${a.length}g nel range`}}const r=i.target;if(r===void 0||!Number.isFinite(r))return{...s,hasData:d,detail:"Target non configurato"};if(g&&r>0){const l=h.reduce((k,m)=>k+(typeof m=="number"&&Number.isFinite(m)?m:0),0);return{...s,included:!0,score:o(Math.round(l/r*100)),hasData:d,detail:`${l}/${r}${e.item.metric.unit?` ${e.item.metric.unit}`:""}`}}const f=h.filter(l=>typeof l=="number"&&(i.direction==="up"?l>=r:l<=r)).length;return{...s,included:!0,score:o(Math.round(f/a.length*100)),hasData:d,detail:`${f}/${a.length}g ${i.direction==="up"?"≥":"≤"} ${r}`}}function Ye(e){return e===null?{status:"insufficient_data",gradeLabel:"Dati insufficienti",tone:"neutral"}:e>=80?{status:"ok",gradeLabel:"In traiettoria",tone:"on_track"}:e>=60?{status:"warning",gradeLabel:"In rallentamento",tone:"slowing"}:{status:"off_track",gradeLabel:"Fuori traiettoria",tone:"off_track"}}function ae(e,a,s){const i=A(a,6),u=ze(a),{isoYear:h,isoWeek:d}=Ve(a),g=e.map(m=>He(m,u)),o=g.filter(m=>m.included),r=g.length-o.length,f=o.length>0?1/o.length:0,y=o.length>0?Math.round(o.filter(m=>m.hasData).length/o.length*100):0,l=o.length>=2&&y>=50?Math.round(o.reduce((m,x)=>m+(x.score??0)*f,0)):null,k=Ye(l);return{weekStartIso:a,weekEndIso:i,isoYear:h,isoWeek:d,score:l,...k,deltaVsPrevWeek:null,coveragePct:y,components:o.map(m=>({itemId:m.itemId,title:m.title,score:m.score,weight:Number(f.toFixed(4)),detail:m.detail,hasData:m.hasData})),excludedCount:r,isFinal:s,version:Oe}}function re(e,a,s=!0){const i=ae(e,a,s);if(i.score===null)return i;const u=A(a,-7),h=ae(e,u,!0);return i.deltaVsPrevWeek=h.score!==null?i.score-h.score:null,i}const se="weekly_performance_scores",ne=10*6e4,Ke=4;let L=0,ie=!1;function qe(){ie||typeof window>"u"||(ie=!0,window.addEventListener(ye,()=>{L=0}))}function Ge(e){if(typeof window<"u"&&"requestIdleCallback"in window){const a=window.requestIdleCallback;if(typeof a=="function"){a(e,{timeout:2500});return}}setTimeout(e,180)}function Je(e,a,s=new Date().toISOString()){return{dashboard_key:a,week_start:e.weekStartIso,week_end:e.weekEndIso,iso_year:e.isoYear,iso_week:e.isoWeek,score:e.score,grade_label:e.gradeLabel,status:e.status,delta_vs_prev_week:e.deltaVsPrevWeek,coverage_pct:e.coveragePct,components:e.components,excluded_count:e.excludedCount,is_final:e.isFinal,source_config_hash:e.version,computed_at:s}}function Ze(e,a){return e?e.score===a.score&&e.status===a.status&&e.delta_vs_prev_week===a.delta_vs_prev_week&&e.coverage_pct===a.coverage_pct&&e.is_final===a.is_final&&e.source_config_hash===a.source_config_hash&&JSON.stringify(e.components??[])===JSON.stringify(a.components??[]):!1}function Qe(e,a,s,i){qe(),!(e.length===0||Date.now()<L)&&Ge(()=>{(async()=>{try{if(Date.now()<L)return;const u=_e();if(!u||!u.url||!u.anonKey||ke(u.anonKey)==="secret")return;const h=await we(u,se,{limit:200,offset:0});if(h.error){/non trovata|unknown table|404/i.test(h.error)&&(L=Date.now()+ne);return}const d=new Map;for(const g of h.rows)g.dashboard_key===a&&typeof g.week_start=="string"&&d.set(g.week_start,g);for(const g of Ue(s,Ke)){const o=re(e,g,g===s?i:!0),r=Je(o,a);if(Ze(d.get(g),r))continue;const f=await xe(u,se,r,{onConflict:"dashboard_key,week_start",timeoutMs:5e3});if(f.missingTable){L=Date.now()+ne;return}if(!f.ok)return}}catch{}})()})}function Xe(e){const a=Se(e),s=Ee(e),i=e.length-s.body.length,u=[],h=e.split(/\r?\n/);let d=0,g=!1;for(const r of h){const f=r.trim();if(/^(`{3,}|~{3,})/.test(f))g=!g;else if(!g&&d>=i){const y=/^##\s+(.+)$/.exec(f);y&&u.push({offset:d,title:y[1].trim()})}d+=r.length+1}const o=[];for(const r of a){let f=null;for(const l of u)if(l.offset<=r.fromOffset)f=l.title;else break;const y=o[o.length-1];y&&y.heading===f?y.blocks.push(r):o.push({heading:f,blocks:[r]})}return o.map(r=>{const f=[];let y=0;for(;y<r.blocks.length;){const l=r.blocks[y],k=r.blocks[y+1],m=l.parsed.ok&&l.parsed.config.columns===1&&l.parsed.config.items.length===1,x=k!==void 0&&k.parsed.ok&&k.parsed.config.columns===1&&k.parsed.config.items.length===1;m&&x&&k?(f.push({kind:"pair",left:l,right:k}),y+=2):(f.push({kind:"single",block:l}),y+=1)}return{heading:r.heading,rows:f}})}function oe(e,a){const s=a.trim().toLowerCase(),i=(u,h)=>{for(const d of u){const g=[...h,d];if(d.openPath.toLowerCase()===s||d.managePath.toLowerCase()===s||d.name.toLowerCase()===s)return{node:d,trail:g};const o=i(d.children,g);if(o)return o}return null};return i(e,[])}function tt({entries:e,pages:a,initialNodePath:s,hasCalendarNotification:i=!1,aiNavStatus:u="idle",sidebarOpen:h=!0,onToggleSidebar:d,mobileSidebarOpen:g,onCloseMobileSidebar:o,onNavigateNodeUrl:r,onOpenNotePage:f,onSwitchToNotes:y,onSwitchToCalendar:l,onSwitchToAi:k,onOpenSettings:m}){var J;const x=g!==void 0,E=x?!!g:h,j=_.useMemo(()=>e.some(p=>p.type==="file"&&p.path.toLowerCase().startsWith("_dashboards/"))?Z(e,a):Z($e,Me),[e,a]),le=((J=j[0])==null?void 0:J.openPath)??C,[U,H]=_.useState(()=>s||le);_.useEffect(()=>{if(!s)return;const n=oe(j,s);n&&H(n.node.openPath)},[s,j]);const b=_.useMemo(()=>oe(j,U)??(j[0]?{node:j[0],trail:[j[0]]}:null),[j,U]),[ce,de]=_.useState({}),[Y,B]=_.useState(""),[ue,I]=_.useState(!1),[K,he]=_.useState(0),[P,T]=_.useState({}),N=(b==null?void 0:b.node.openPath)??C;_.useEffect(()=>{let n=!1;if(T({}),!e.some(c=>c.type==="file"&&c.path.toLowerCase()===N.toLowerCase())&&S[N]){B(S[N]),I(!1);return}return I(!0),ve.getFile(N).then(c=>{n||(B(c.content),I(!1))}).catch(()=>{if(n)return;const c=S[N]??S[C]??"";B(c),I(!1)}),()=>{n=!0}},[N,e,K]);const W=_.useCallback(n=>{H(n.openPath),r==null||r(n.openPath),x&&(o==null||o())},[x,o,r]),$=_.useCallback((n,p)=>{T(c=>({...c,[n]:p}))},[]),D=_.useMemo(()=>{const n=Object.keys(P).map(Number).sort((c,w)=>c-w),p=[];for(const c of n){const w=P[c];w&&p.push(...w)}return p},[P]),v=_.useMemo(()=>{const n=te(),p=re(D,n.weekStartIso,n.isFinal),c=p.components.map(w=>`${w.title}: ${w.detail}${w.score!==null?` (${w.score})`:""}`).join(" · ");return{verdictLabel:D.length===0?"In caricamento":p.gradeLabel,tone:p.tone,score:p.score,weekLabel:`Sett. ${p.isoWeek}`,delta:p.deltaVsPrevWeek,isFinal:p.isFinal,summaryText:c||(D.length===0?"Lettura indicatori dalle fonti collegate in corso…":"Nessun obiettivo abitudinario settimanale attivo.")}},[D]),q=_.useMemo(()=>((b==null?void 0:b.node.name)??"Vita privata").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"home",[b==null?void 0:b.node.name]);_.useEffect(()=>{if(D.length===0)return;const n=te();Qe(D,q,n.weekStartIso,n.isFinal)},[D,q]);const me=_.useMemo(()=>Xe(Y),[Y]),pe=()=>{Pe(),T({}),he(n=>n+1)},G=(n,p=0)=>n.map(c=>{const w=c.children.length>0,O=ce[c.key]??!0,ge=(b==null?void 0:b.node.openPath.toLowerCase())===c.openPath.toLowerCase();return t.jsxs("div",{children:[t.jsxs("button",{type:"button",className:`dash-node-row${ge?" is-active":""}`,style:{paddingLeft:`${8+p*14}px`},onClick:()=>W(c),children:[w?t.jsx("span",{className:"dash-node-chevron",onClick:fe=>{fe.stopPropagation(),de(be=>({...be,[c.key]:!O}))},children:O?t.jsx(Be,{size:13}):t.jsx(X,{size:13})}):t.jsx("span",{className:"dash-node-chevron-spacer"}),t.jsx("span",{className:"dash-node-title",children:c.name})]}),w&&O&&t.jsx("div",{className:"dash-node-children",children:G(c.children,p+1)})]},c.key)}),M=_.useCallback(()=>{},[]),F=_.useCallback(()=>{},[]);return t.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[x&&E&&t.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>o==null?void 0:o(),"aria-hidden":"true"}),E&&t.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",children:[t.jsx("div",{className:"dash-sidebar-top",children:t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>x?o==null?void 0:o():d==null?void 0:d(),title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:t.jsx(Q,{size:16})})}),t.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),t.jsx("div",{className:"dash-sidebar-scroll",children:t.jsx("div",{className:"dash-node-list",children:G(j)})}),t.jsx("div",{className:"dash-sidebar-footer",children:t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:m,title:"Impostazioni","aria-label":"Impostazioni",children:t.jsx(je,{size:15})})})]}),t.jsxs("div",{className:"dash-main-shell",children:[t.jsxs("header",{className:"dash-topbar",children:[t.jsxs("div",{className:"dash-topbar-left",children:[!E&&t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>d==null?void 0:d(),title:"Apri barra laterale","aria-label":"Apri barra laterale",children:t.jsx(Q,{size:16})}),t.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:b==null?void 0:b.trail.map((n,p)=>{const c=p===b.trail.length-1;return t.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[p>0&&t.jsx("span",{"aria-hidden":"true",children:"/"}),c?t.jsx("span",{className:"dash-breadcrumb-current",children:n.name}):t.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>W(n),children:n.name})]},n.key)})})]}),t.jsxs("div",{className:"dash-topbar-right",children:[t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:pe,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:t.jsx(De,{size:14})}),t.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:y,title:"Note (Alt+1)","aria-label":"Note",children:[t.jsx(Ne,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Note"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:l,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[t.jsx(Ce,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Calendario"}),i&&t.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[t.jsx(Ae,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:k,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[t.jsx(Le,{size:14}),t.jsx("span",{className:"section-chip-label",children:"AI"}),t.jsx(Ie,{status:u})]})]})]})]}),t.jsx("div",{className:"dash-scroll-canvas",children:t.jsxs("div",{className:"dash-container",children:[t.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[t.jsxs("div",{className:"dash-pulse-top",children:[t.jsxs("div",{className:"dash-pulse-title-group",children:[t.jsx("h1",{className:"dash-pulse-title",children:(b==null?void 0:b.node.name)??"Vita privata"}),t.jsxs("span",{className:`dash-pulse-verdict is-${v.tone.replace("_","-")}`,children:[t.jsx("span",{className:"dash-pulse-verdict-dot","aria-hidden":"true"}),v.verdictLabel]})]}),v.score!==null&&t.jsxs("div",{className:"dash-pulse-score-block",title:`Voto settimanale ${v.weekLabel} · ${v.summaryText}`,children:[t.jsx("span",{className:"dash-pulse-score-num","aria-label":`Voto settimanale ${v.weekLabel}: ${v.score} su 100`,children:v.score}),t.jsxs("span",{className:"dash-pulse-score-meta",children:[v.weekLabel,v.delta!==null?` · ${v.delta>0?"+":""}${v.delta}`:""]})]})]}),t.jsx("p",{className:"dash-pulse-summary",children:v.summaryText})]}),b&&b.node.children.length>0&&t.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:b.node.children.map(n=>t.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>W(n),children:[t.jsx("span",{children:n.name}),t.jsx(X,{size:13})]},n.key))}),ue?t.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):me.map((n,p)=>t.jsxs("section",{className:"dash-section",children:[n.heading&&t.jsx("h2",{className:"dash-section-heading",children:n.heading}),n.rows.map((c,w)=>c.kind==="pair"?t.jsxs("div",{className:"dash-blocks-pair",children:[t.jsx(R,{block:c.left,readOnly:!0,onUpdateConfig:M,onDeleteBlock:F,onOpenPage:f,onMetricsEvaluated:$}),t.jsx(R,{block:c.right,readOnly:!0,onUpdateConfig:M,onDeleteBlock:F,onOpenPage:f,onMetricsEvaluated:$})]},`row-${w}`):t.jsx("div",{className:"dash-blocks-single",children:t.jsx(R,{block:c.block,readOnly:!0,onUpdateConfig:M,onDeleteBlock:F,onOpenPage:f,onMetricsEvaluated:$})},`row-${w}`))]},`sec-${p}-${K}`))]})})]})]})}export{tt as DashboardWorkspace};
