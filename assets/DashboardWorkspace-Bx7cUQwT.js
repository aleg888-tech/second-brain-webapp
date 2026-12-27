import{S as De,g as Ce,a as Le,bx as Ae,s as Se,r as _,a9 as Ee,by as se,a6 as Ie,j as t,av as ne,ax as Pe,ay as We,R as Te,n as Be,k as $e,m as Me,e as Oe,aB as Fe,h as ie,bz as H,bA as Re,bB as ze,C as Ve,bC as Ue}from"./index-C3q8Gwn3.js";const I="_dashboards/Vita privata/_index.md",K="_dashboards/Lavoro/_index.md",He=`---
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
`,Ye=`---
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
`,B={[I]:He,[K]:Ye},Y=e=>({path:e,type:"dir",size:0,mtimeMs:0,archived:!1}),oe=e=>({path:e,type:"file",size:0,mtimeMs:0,archived:!1}),Ke=[Y("_dashboards"),Y("_dashboards/Vita privata"),oe(I),Y("_dashboards/Lavoro"),oe(K)],Ge=[{id:"p_dash_vita_privata",path:I,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:K,titolo:"Lavoro",icona:null,copertina:null,tipo:null}],qe=864e5,Je="weekly-v2",re=.4;function Ze(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function P(e,a){const s=new Date(`${e}T12:00:00Z`);return s.setUTCDate(s.getUTCDate()+a),s.toISOString().slice(0,10)}function Qe(e){const a=new Date(`${e}T12:00:00Z`),s=(a.getUTCDay()+6)%7;a.setUTCDate(a.getUTCDate()-s+3);const o=a.getUTCFullYear(),h=Date.UTC(o,0,1),p=Math.ceil((a.getTime()-h)/qe/7+.5);return{isoYear:o,isoWeek:p}}function Xe(e){return Array.from({length:7},(a,s)=>P(e,s))}function ce(e=new Date){const a=Ze(e),s=e.getDay(),o=(s+6)%7,h=s===0,p=P(a,h?-6:-(o+7));return{weekStartIso:p,weekEndIso:P(p,6),isFinal:!h}}function et(e,a=4){return Array.from({length:Math.max(1,a)+1},(s,o)=>P(e,-7*o))}function tt(e,a){var v;const s={itemId:e.item.id,title:e.item.title,included:!1,score:null,hasData:!1,constancy:0},o=e.item.goal;if(!o||!o.enabled)return{...s,detail:"Senza obiettivo"};if(o.direction==="down"&&o.deadline)return{...s,detail:"Esito con scadenza"};const h=e.computed.consistency.dailyValues??{},p=a.map(b=>h[b]),d=p.filter(b=>typeof b=="number"&&Number.isFinite(b)).length,c=d>0,n=Math.min(1,d/a.length),f=e.item.metric.aggregation==="count"||e.item.metric.groupBy==="week"||((v=e.item.source)==null?void 0:v.type)==="toc"&&e.item.source.tocMode==="completed_count",m=b=>Math.max(0,Math.min(100,Math.round(b)));if(o.direction==="range"){const b=o.targetMin,k=o.targetMax;if(b===void 0||k===void 0)return{...s,hasData:c,detail:"Range non configurato"};const j=p.filter(g=>typeof g=="number"&&g>=b&&g<=k).length;return{...s,included:!0,score:m(j/a.length*100),hasData:c,constancy:n,detail:`${j}/${a.length}g nel range`}}const l=o.target;if(l===void 0||!Number.isFinite(l))return{...s,hasData:c,detail:"Target non configurato"};if(f&&l>0){const b=p.reduce((k,j)=>k+(typeof j=="number"&&Number.isFinite(j)?j:0),0);return{...s,included:!0,score:m(b/l*100),hasData:c,constancy:Math.min(1,d/l),detail:`${b}/${l}${e.item.metric.unit?` ${e.item.metric.unit}`:""}`}}const w=p.filter(b=>typeof b=="number"&&(o.direction==="up"?b>=l:b<=l)).length;return{...s,included:!0,score:m(w/a.length*100),hasData:c,constancy:n,detail:`${w}/${a.length}g ${o.direction==="up"?"≥":"≤"} ${l}`}}function at(e,a,s){return s?a<50?{status:"insufficient_data",gradeLabel:"Dati insufficienti",tone:"off_track"}:e>=80?{status:"ok",gradeLabel:"In traiettoria",tone:"on_track"}:e>=60?{status:"warning",gradeLabel:"In rallentamento",tone:"slowing"}:{status:"off_track",gradeLabel:"Fuori traiettoria",tone:"off_track"}:{status:"insufficient_data",gradeLabel:"Nessun obiettivo attivo",tone:"neutral"}}function le(e,a,s){const o=P(a,6),h=Xe(a),{isoYear:p,isoWeek:d}=Qe(a),c=e.map(g=>tt(g,h)),n=c.filter(g=>g.included),f=c.length-n.length,m=n.length>0?1/n.length:0,l=n.length>0?Math.round(n.filter(g=>g.hasData).length/n.length*100):0,w=n.length>0?Math.round(n.reduce((g,D)=>g+D.constancy,0)/n.length*100):0,v=n.reduce((g,D)=>g+(D.score??0),0)*m,b=1-re+re*(w/100),k=Math.max(0,Math.min(100,Math.round(v*b))),j=at(k,l,n.length>0);return{weekStartIso:a,weekEndIso:o,isoYear:p,isoWeek:d,score:k,...j,deltaVsPrevWeek:null,coveragePct:l,constancyPct:w,components:n.map(g=>({itemId:g.itemId,title:g.title,score:g.score,weight:Number(m.toFixed(4)),detail:g.detail,hasData:g.hasData})),excludedCount:f,isFinal:s,version:Je}}function pe(e,a,s=!0){const o=le(e,a,s),h=P(a,-7),p=le(e,h,!0);return o.deltaVsPrevWeek=o.score-p.score,o}const de="weekly_performance_scores",ue=10*6e4,st=4;let W=0,he=!1;function nt(){he||typeof window>"u"||(he=!0,window.addEventListener(De,()=>{W=0}))}function it(e){if(typeof window<"u"&&"requestIdleCallback"in window){const a=window.requestIdleCallback;if(typeof a=="function"){a(e,{timeout:2500});return}}setTimeout(e,180)}function ot(e,a,s=new Date().toISOString()){return{dashboard_key:a,week_start:e.weekStartIso,week_end:e.weekEndIso,iso_year:e.isoYear,iso_week:e.isoWeek,score:e.score,grade_label:e.gradeLabel,status:e.status,delta_vs_prev_week:e.deltaVsPrevWeek,coverage_pct:e.coveragePct,components:e.components,excluded_count:e.excludedCount,is_final:e.isFinal,source_config_hash:e.version,computed_at:s}}function rt(e,a){return e?e.score===a.score&&e.status===a.status&&e.delta_vs_prev_week===a.delta_vs_prev_week&&e.coverage_pct===a.coverage_pct&&e.is_final===a.is_final&&e.source_config_hash===a.source_config_hash&&JSON.stringify(e.components??[])===JSON.stringify(a.components??[]):!1}function ct(e,a,s,o){nt(),!(e.length===0||Date.now()<W)&&it(()=>{(async()=>{try{if(Date.now()<W)return;const h=Ce();if(!h||!h.url||!h.anonKey||Le(h.anonKey)==="secret")return;const p=await Ae(h,de,{limit:200,offset:0});if(p.error){/non trovata|unknown table|404/i.test(p.error)&&(W=Date.now()+ue);return}const d=new Map;for(const c of p.rows)c.dashboard_key===a&&typeof c.week_start=="string"&&d.set(c.week_start,c);for(const c of et(s,st)){const n=pe(e,c,c===s?o:!0),f=ot(n,a);if(rt(d.get(c),f))continue;const m=await Se(h,de,f,{onConflict:"dashboard_key,week_start",timeoutMs:5e3});if(m.missingTable){W=Date.now()+ue;return}if(!m.ok)return}}catch{}})()})}function lt(e){const a=Re(e),s=ze(e),o=e.length-s.body.length,h=[],p=e.split(/\r?\n/);let d=0,c=!1;for(const f of p){const m=f.trim();if(/^(`{3,}|~{3,})/.test(m))c=!c;else if(!c&&d>=o){const l=/^##\s+(.+)$/.exec(m);l&&h.push({offset:d,title:l[1].trim()})}d+=f.length+1}const n=[];for(const f of a){let m=null;for(const w of h)if(w.offset<=f.fromOffset)m=w.title;else break;const l=n[n.length-1];l&&l.heading===m?l.blocks.push(f):n.push({heading:m,blocks:[f]})}return n.map(f=>{const m=[];let l=0;for(;l<f.blocks.length;){const w=f.blocks[l],v=f.blocks[l+1],b=w.parsed.ok&&w.parsed.config.columns===1&&w.parsed.config.items.length===1,k=v!==void 0&&v.parsed.ok&&v.parsed.config.columns===1&&v.parsed.config.items.length===1;b&&k&&v?(m.push({kind:"pair",left:w,right:v}),l+=2):(m.push({kind:"single",block:w}),l+=1)}return{heading:f.heading,rows:m}})}function me(e,a){const s=a.trim().toLowerCase(),o=(h,p)=>{for(const d of h){const c=[...p,d];if(d.openPath.toLowerCase()===s||d.managePath.toLowerCase()===s||d.name.toLowerCase()===s)return{node:d,trail:c};const n=o(d.children,c);if(n)return n}return null};return o(e,[])}function ut({entries:e,pages:a,initialNodePath:s,hasCalendarNotification:o=!1,aiNavStatus:h="idle",sidebarOpen:p=!0,onToggleSidebar:d,mobileSidebarOpen:c,onCloseMobileSidebar:n,onNavigateNodeUrl:f,onOpenNotePage:m,onSwitchToNotes:l,onSwitchToCalendar:w,onSwitchToAi:v,onOpenSettings:b}){var ae;const k=c!==void 0,j=k?!!c:p,[g,D]=_.useState(!1),A=_.useRef(null),$=k?!!c:j||g,{getWidth:fe,setSectionWidth:G}=Ee(),q=fe("dashboard","left"),C=_.useMemo(()=>e.some(u=>u.type==="file"&&u.path.toLowerCase().startsWith("_dashboards/"))?se(e,a):se(Ke,Ge),[e,a]),ge=((ae=C[0])==null?void 0:ae.openPath)??I,[J,Z]=_.useState(()=>s||ge);_.useEffect(()=>{if(!s)return;const i=me(C,s);i&&Z(i.node.openPath)},[s,C]);const y=_.useMemo(()=>me(C,J)??(C[0]?{node:C[0],trail:[C[0]]}:null),[C,J]),[be,ye]=_.useState({}),[Q,M]=_.useState(""),[_e,T]=_.useState(!1),[X,ke]=_.useState(0),[O,F]=_.useState({}),S=(y==null?void 0:y.node.openPath)??I;_.useEffect(()=>{let i=!1;if(F({}),!e.some(r=>r.type==="file"&&r.path.toLowerCase()===S.toLowerCase())&&B[S]){M(B[S]),T(!1);return}return T(!0),Ie.getFile(S).then(r=>{i||(M(r.content),T(!1))}).catch(()=>{if(i)return;const r=B[S]??B[I]??"";M(r),T(!1)}),()=>{i=!0}},[S,e,X]);const R=_.useCallback(i=>{Z(i.openPath),f==null||f(i.openPath),k&&(n==null||n())},[k,n,f]),z=_.useCallback((i,u)=>{F(r=>({...r,[i]:u}))},[]),E=_.useMemo(()=>{const i=Object.keys(O).map(Number).sort((r,x)=>r-x),u=[];for(const r of i){const x=O[r];x&&u.push(...x)}return u},[O]),N=_.useMemo(()=>{const i=ce(),u=pe(E,i.weekStartIso,i.isFinal),r=u.components.map(L=>`${L.title}: ${L.detail}${L.score!==null?` (${L.score})`:""}`).join(" · "),x=E.length===0;return{verdictLabel:x?"In caricamento":u.gradeLabel,tone:u.tone,score:x?null:u.score,weekLabel:`Sett. ${u.isoWeek}`,delta:u.deltaVsPrevWeek,isFinal:u.isFinal,summaryText:r?`${r} · Costanza dati ${u.constancyPct}%`:x?"Lettura indicatori dalle fonti collegate in corso…":"Nessun obiettivo abitudinario settimanale attivo."}},[E]),ee=_.useMemo(()=>((y==null?void 0:y.node.name)??"Vita privata").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"home",[y==null?void 0:y.node.name]);_.useEffect(()=>{if(E.length===0)return;const i=ce();ct(E,ee,i.weekStartIso,i.isFinal)},[E,ee]);const we=_.useMemo(()=>lt(Q),[Q]),xe=()=>{Ue(),F({}),ke(i=>i+1)},te=(i,u=0)=>i.map(r=>{const x=r.children.length>0,L=be[r.key]??!0,ve=(y==null?void 0:y.node.openPath.toLowerCase())===r.openPath.toLowerCase();return t.jsxs("div",{children:[t.jsxs("button",{type:"button",className:`dash-node-row${ve?" is-active":""}`,style:{paddingLeft:`${8+u*14}px`},onClick:()=>R(r),children:[x?t.jsx("span",{className:"dash-node-chevron",onClick:je=>{je.stopPropagation(),ye(Ne=>({...Ne,[r.key]:!L}))},children:L?t.jsx(Ve,{size:13}):t.jsx(ie,{size:13})}):t.jsx("span",{className:"dash-node-chevron-spacer"}),t.jsx("span",{className:"dash-node-title",children:r.name})]}),x&&L&&t.jsx("div",{className:"dash-node-children",children:te(r.children,u+1)})]},r.key)}),V=_.useCallback(()=>{},[]),U=_.useCallback(()=>{},[]);return t.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[k&&$&&t.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>n==null?void 0:n(),"aria-hidden":"true"}),$&&t.jsxs("div",{className:`sidebar-fade-wrap ${!k&&!j&&g?"is-hover-overlay":""}`,style:{display:"flex",height:"100%",flexShrink:0,position:"relative"},onMouseEnter:()=>{A.current&&(clearTimeout(A.current),A.current=null)},onMouseLeave:()=>{!j&&g&&(A.current&&clearTimeout(A.current),D(!1))},children:[t.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",style:{width:k?void 0:q,position:"relative"},children:[t.jsx("div",{className:"dash-sidebar-top",children:t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>{D(!1),k?n==null||n():d==null||d()},title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:t.jsx(ne,{size:16})})}),t.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),t.jsx("div",{className:"dash-sidebar-scroll",children:t.jsx("div",{className:"dash-node-list",children:te(C)})}),t.jsx("div",{className:"sidebar-footer-settings-bar",children:t.jsx("button",{type:"button",className:"sidebar-action-btn sidebar-settings-gear-btn",onClick:()=>{n==null||n(),D(!1),b()},title:"Impostazioni","aria-label":"Impostazioni",children:t.jsx(Pe,{size:15})})})]}),!k&&t.jsx(We,{section:"dashboard",side:"left",currentWidth:q,onChangeWidth:i=>G("dashboard","left",i),onResetWidth:()=>G("dashboard","left",void 0)})]}),t.jsxs("div",{className:"dash-main-shell",children:[t.jsxs("header",{className:"dash-topbar",children:[t.jsxs("div",{className:"dash-topbar-left",children:[!$&&t.jsx("button",{type:"button",className:"dash-icon-btn dash-sidebar-toggle-btn",onMouseEnter:()=>{!k&&!j&&(A.current&&clearTimeout(A.current),D(!0))},onClick:()=>{D(!1),d==null||d()},title:"Apri barra laterale","aria-label":"Apri barra laterale",children:t.jsx(ne,{size:16})}),t.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:y==null?void 0:y.trail.map((i,u)=>{const r=u===y.trail.length-1;return t.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[u>0&&t.jsx("span",{"aria-hidden":"true",children:"/"}),r?t.jsx("span",{className:"dash-breadcrumb-current",children:i.name}):t.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>R(i),children:i.name})]},i.key)})})]}),t.jsxs("div",{className:"dash-topbar-right",children:[t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:xe,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:t.jsx(Te,{size:14})}),t.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:l,title:"Note (Alt+1)","aria-label":"Note",children:[t.jsx(Be,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Note"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:w,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[t.jsx($e,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Calendario"}),o&&t.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[t.jsx(Me,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:v,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[t.jsx(Oe,{size:14}),t.jsx("span",{className:"section-chip-label",children:"AI"}),t.jsx(Fe,{status:h})]})]})]})]}),t.jsx("div",{className:"dash-scroll-canvas",children:t.jsxs("div",{className:"dash-container",children:[t.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[t.jsxs("div",{className:"dash-pulse-top",children:[t.jsxs("div",{className:"dash-pulse-title-group",children:[t.jsx("h1",{className:"dash-pulse-title",children:(y==null?void 0:y.node.name)??"Vita privata"}),t.jsxs("span",{className:`dash-pulse-verdict is-${N.tone.replace("_","-")}`,children:[t.jsx("span",{className:"dash-pulse-verdict-dot","aria-hidden":"true"}),N.verdictLabel]})]}),N.score!==null&&t.jsxs("div",{className:"dash-pulse-score-block",title:`Voto settimanale ${N.weekLabel} · ${N.summaryText}`,children:[t.jsx("span",{className:"dash-pulse-score-num","aria-label":`Voto settimanale ${N.weekLabel}: ${N.score} su 100`,children:N.score}),t.jsxs("span",{className:"dash-pulse-score-meta",children:[N.weekLabel,N.delta!==null?` · ${N.delta>0?"+":""}${N.delta}`:""]})]})]}),t.jsx("p",{className:"dash-pulse-summary",children:N.summaryText})]}),y&&y.node.children.length>0&&t.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:y.node.children.map(i=>t.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>R(i),children:[t.jsx("span",{children:i.name}),t.jsx(ie,{size:13})]},i.key))}),_e?t.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):we.map((i,u)=>t.jsxs("section",{className:"dash-section",children:[i.heading&&t.jsx("h2",{className:"dash-section-heading",children:i.heading}),i.rows.map((r,x)=>r.kind==="pair"?t.jsxs("div",{className:"dash-blocks-pair",children:[t.jsx(H,{block:r.left,readOnly:!0,onUpdateConfig:V,onDeleteBlock:U,onOpenPage:m,onMetricsEvaluated:z}),t.jsx(H,{block:r.right,readOnly:!0,onUpdateConfig:V,onDeleteBlock:U,onOpenPage:m,onMetricsEvaluated:z})]},`row-${x}`):t.jsx("div",{className:"dash-blocks-single",children:t.jsx(H,{block:r.block,readOnly:!0,onUpdateConfig:V,onDeleteBlock:U,onOpenPage:m,onMetricsEvaluated:z})},`row-${x}`))]},`sec-${u}-${X}`))]})})]})]})}export{ut as DashboardWorkspace};
