import{S as Te,g as We,a as $e,bx as Pe,s as Me,r as f,a9 as Be,by as ue,a6 as Fe,j as t,av as he,ax as Re,ay as Oe,R as ze,n as Ve,k as Ue,m as He,e as Ye,aB as Ke,h as me,bz as q,bA as Ge,bB as qe,C as Ze,bC as Je}from"./index-BN6Kxtw6.js";const $="_dashboards/Vita privata/_index.md",X="_dashboards/Lavoro/_index.md",Qe=`---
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
`,Xe=`---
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
`,B={[$]:Qe,[X]:Xe},Z=e=>({path:e,type:"dir",size:0,mtimeMs:0,archived:!1}),pe=e=>({path:e,type:"file",size:0,mtimeMs:0,archived:!1}),et=[Z("_dashboards"),Z("_dashboards/Vita privata"),pe($),Z("_dashboards/Lavoro"),pe(X)],tt=[{id:"p_dash_vita_privata",path:$,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:X,titolo:"Lavoro",icona:null,copertina:null,tipo:null}],at=864e5,st="weekly-v2",fe=.4;function nt(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function P(e,a){const n=new Date(`${e}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+a),n.toISOString().slice(0,10)}function it(e){const a=new Date(`${e}T12:00:00Z`),n=(a.getUTCDay()+6)%7;a.setUTCDate(a.getUTCDate()-n+3);const r=a.getUTCFullYear(),m=Date.UTC(r,0,1),g=Math.ceil((a.getTime()-m)/at/7+.5);return{isoYear:r,isoWeek:g}}function ot(e){return Array.from({length:7},(a,n)=>P(e,n))}function J(e=new Date){const a=nt(e),n=e.getDay(),r=(n+6)%7,m=n===0,g=P(a,m?-6:-(r+7));return{weekStartIso:g,weekEndIso:P(g,6),isFinal:!m}}function rt(e,a=4){return Array.from({length:Math.max(1,a)+1},(n,r)=>P(e,-7*r))}function ct(e,a){var v;const n={itemId:e.item.id,title:e.item.title,included:!1,score:null,hasData:!1,constancy:0},r=e.item.goal;if(!r||!r.enabled)return{...n,detail:"Senza obiettivo"};if(r.direction==="down"&&r.deadline)return{...n,detail:"Esito con scadenza"};const m=e.computed.consistency.dailyValues??{},g=a.map(k=>m[k]),u=g.filter(k=>typeof k=="number"&&Number.isFinite(k)).length,l=u>0,i=Math.min(1,u/a.length),b=e.item.metric.aggregation==="count"||e.item.metric.groupBy==="week"||((v=e.item.source)==null?void 0:v.type)==="toc"&&e.item.source.tocMode==="completed_count",p=k=>Math.max(0,Math.min(100,Math.round(k)));if(r.direction==="range"){const k=r.targetMin,x=r.targetMax;if(k===void 0||x===void 0)return{...n,hasData:l,detail:"Range non configurato"};const j=g.filter(y=>typeof y=="number"&&y>=k&&y<=x).length;return{...n,included:!0,score:p(j/a.length*100),hasData:l,constancy:i,detail:`${j}/${a.length}g nel range`}}const d=r.target;if(d===void 0||!Number.isFinite(d))return{...n,hasData:l,detail:"Target non configurato"};if(b&&d>0){const k=g.reduce((x,j)=>x+(typeof j=="number"&&Number.isFinite(j)?j:0),0);return{...n,included:!0,score:p(k/d*100),hasData:l,constancy:Math.min(1,u/d),detail:`${k}/${d}${e.item.metric.unit?` ${e.item.metric.unit}`:""}`}}const w=g.filter(k=>typeof k=="number"&&(r.direction==="up"?k>=d:k<=d)).length;return{...n,included:!0,score:p(w/a.length*100),hasData:l,constancy:i,detail:`${w}/${a.length}g ${r.direction==="up"?"≥":"≤"} ${d}`}}function lt(e,a,n){return n?a<50?{status:"insufficient_data",gradeLabel:"Dati insufficienti",tone:"off_track"}:e>=80?{status:"ok",gradeLabel:"In traiettoria",tone:"on_track"}:e>=60?{status:"warning",gradeLabel:"In rallentamento",tone:"slowing"}:{status:"off_track",gradeLabel:"Fuori traiettoria",tone:"off_track"}:{status:"insufficient_data",gradeLabel:"Nessun obiettivo attivo",tone:"neutral"}}function ge(e,a,n){const r=P(a,6),m=ot(a),{isoYear:g,isoWeek:u}=it(a),l=e.map(y=>ct(y,m)),i=l.filter(y=>y.included),b=l.length-i.length,p=i.length>0?1/i.length:0,d=i.length>0?Math.round(i.filter(y=>y.hasData).length/i.length*100):0,w=i.length>0?Math.round(i.reduce((y,S)=>y+S.constancy,0)/i.length*100):0,v=i.reduce((y,S)=>y+(S.score??0),0)*p,k=1-fe+fe*(w/100),x=Math.max(0,Math.min(100,Math.round(v*k))),j=lt(x,d,i.length>0);return{weekStartIso:a,weekEndIso:r,isoYear:g,isoWeek:u,score:x,...j,deltaVsPrevWeek:null,coveragePct:d,constancyPct:w,components:i.map(y=>({itemId:y.itemId,title:y.title,score:y.score,weight:Number(p.toFixed(4)),detail:y.detail,hasData:y.hasData})),excludedCount:b,isFinal:n,version:st}}function Q(e,a,n=!0){const r=ge(e,a,n),m=P(a,-7),g=ge(e,m,!0);return r.deltaVsPrevWeek=r.score-g.score,r}const be="weekly_performance_scores",ye=10*6e4,dt=4;let F=0,ke=!1;function ut(){ke||typeof window>"u"||(ke=!0,window.addEventListener(Te,()=>{F=0}))}function ht(e){if(typeof window<"u"&&"requestIdleCallback"in window){const a=window.requestIdleCallback;if(typeof a=="function"){a(e,{timeout:2500});return}}setTimeout(e,180)}function mt(e,a,n=new Date().toISOString()){return{dashboard_key:a,week_start:e.weekStartIso,week_end:e.weekEndIso,iso_year:e.isoYear,iso_week:e.isoWeek,score:e.score,grade_label:e.gradeLabel,status:e.status,delta_vs_prev_week:e.deltaVsPrevWeek,coverage_pct:e.coveragePct,components:e.components,excluded_count:e.excludedCount,is_final:e.isFinal,source_config_hash:e.version,computed_at:n}}function pt(e,a){return e?e.score===a.score&&e.status===a.status&&e.delta_vs_prev_week===a.delta_vs_prev_week&&e.coverage_pct===a.coverage_pct&&e.is_final===a.is_final&&e.source_config_hash===a.source_config_hash&&JSON.stringify(e.components??[])===JSON.stringify(a.components??[]):!1}function ft(e,a,n,r){ut(),!(e.length===0||Date.now()<F)&&ht(()=>{(async()=>{try{if(Date.now()<F)return;const m=We();if(!m||!m.url||!m.anonKey||$e(m.anonKey)==="secret")return;const g=await Pe(m,be,{limit:200,offset:0});if(g.error){/non trovata|unknown table|404/i.test(g.error)&&(F=Date.now()+ye);return}const u=new Map;for(const l of g.rows)l.dashboard_key===a&&typeof l.week_start=="string"&&u.set(l.week_start,l);for(const l of rt(n,dt)){const i=Q(e,l,l===n?r:!0),b=mt(i,a);if(pt(u.get(l),b))continue;const p=await Me(m,be,b,{onConflict:"dashboard_key,week_start",timeoutMs:5e3});if(p.missingTable){F=Date.now()+ye;return}if(!p.ok)return}}catch{}})()})}function gt(e){const a=Ge(e),n=qe(e),r=e.length-n.body.length,m=[],g=e.split(/\r?\n/);let u=0,l=!1;for(const b of g){const p=b.trim();if(/^(`{3,}|~{3,})/.test(p))l=!l;else if(!l&&u>=r){const d=/^##\s+(.+)$/.exec(p);d&&m.push({offset:u,title:d[1].trim()})}u+=b.length+1}const i=[];for(const b of a){let p=null;for(const w of m)if(w.offset<=b.fromOffset)p=w.title;else break;const d=i[i.length-1];d&&d.heading===p?d.blocks.push(b):i.push({heading:p,blocks:[b]})}return i.map(b=>{const p=[];let d=0;for(;d<b.blocks.length;){const w=b.blocks[d],v=b.blocks[d+1],k=w.parsed.ok&&w.parsed.config.columns===1&&w.parsed.config.items.length===1,x=v!==void 0&&v.parsed.ok&&v.parsed.config.columns===1&&v.parsed.config.items.length===1;k&&x&&v?(p.push({kind:"pair",left:w,right:v}),d+=2):(p.push({kind:"single",block:w}),d+=1)}return{heading:b.heading,rows:p}})}function _e(e,a){const n=a.trim().toLowerCase(),r=(m,g)=>{for(const u of m){const l=[...g,u];if(u.openPath.toLowerCase()===n||u.managePath.toLowerCase()===n||u.name.toLowerCase()===n)return{node:u,trail:l};const i=r(u.children,l);if(i)return i}return null};return r(e,[])}function yt({entries:e,pages:a,initialNodePath:n,hasCalendarNotification:r=!1,aiNavStatus:m="idle",sidebarOpen:g=!0,onToggleSidebar:u,mobileSidebarOpen:l,onCloseMobileSidebar:i,onNavigateNodeUrl:b,onOpenNotePage:p,onSwitchToNotes:d,onSwitchToCalendar:w,onSwitchToAi:v,onOpenSettings:k}){var de;const x=l!==void 0,j=x?!!l:g,[y,S]=f.useState(!1),E=f.useRef(null),O=x?!!l:j||y,{getWidth:xe,setSectionWidth:ee}=Be(),te=xe("dashboard","left"),L=f.useMemo(()=>e.some(c=>c.type==="file"&&c.path.toLowerCase().startsWith("_dashboards/"))?ue(e,a):ue(et,tt),[e,a]),we=((de=L[0])==null?void 0:de.openPath)??$,[ae,se]=f.useState(()=>n||we);f.useEffect(()=>{if(!n)return;const s=_e(L,n);s&&se(s.node.openPath)},[n,L]);const _=f.useMemo(()=>_e(L,ae)??(L[0]?{node:L[0],trail:[L[0]]}:null),[L,ae]),[ve,je]=f.useState({}),ne=f.useRef(new Map),D=(_==null?void 0:_.node.openPath)??$,[ie,z]=f.useState(()=>B[D]??""),[Ne,R]=f.useState(!1),[oe,Ce]=f.useState(0),[V,U]=f.useState({}),re=f.useMemo(()=>e.some(s=>s.type==="file"&&s.path.toLowerCase()===D.toLowerCase()),[e,D]);f.useEffect(()=>{let s=!1;U({});const c=ne.current.get(D)??B[D]??"";if(c?(z(c),R(!1)):R(!0),!(!re&&B[D]))return Fe.getFile(D).then(o=>{s||(ne.current.set(D,o.content),z(h=>h===o.content?h:o.content),R(!1))}).catch(()=>{if(s)return;const o=c||B[D]||B[$];z(o),R(!1)}),()=>{s=!0}},[D,re,oe]);const H=f.useCallback(s=>{se(s.openPath),b==null||b(s.openPath),x&&(i==null||i())},[x,i,b]),Y=f.useCallback((s,c)=>{U(o=>({...o,[s]:c}))},[]),A=f.useMemo(()=>{const s=Object.keys(V).map(Number).sort((o,h)=>o-h),c=[];for(const o of s){const h=V[o];h&&c.push(...h)}return c},[V]),N=f.useMemo(()=>{const s=J(),c=Q(A,s.weekStartIso,s.isFinal),o=c.components.map(C=>`${C.title}: ${C.detail}${C.score!==null?` (${C.score})`:""}`).join(" · "),h=A.length===0;return{verdictLabel:h?"In caricamento":c.gradeLabel,tone:c.tone,score:h?null:c.score,weekLabel:`Sett. ${c.isoWeek}`,delta:c.deltaVsPrevWeek,isFinal:c.isFinal,summaryText:o?`${o} · Costanza dati ${c.constancyPct}%`:h?"Lettura indicatori dalle fonti collegate in corso…":"Nessun obiettivo abitudinario settimanale attivo."}},[A]),M=f.useMemo(()=>{if(A.length===0)return[];const s=J(),c=Date.parse(`${s.weekStartIso}T12:00:00Z`);if(Number.isNaN(c))return[];const o=[];for(let h=7;h>=0;h--){const C=c-h*7*864e5,I=new Date(C),T=`${I.getUTCFullYear()}-${String(I.getUTCMonth()+1).padStart(2,"0")}-${String(I.getUTCDate()).padStart(2,"0")}`,W=Q(A,T,h>0||s.isFinal);W.score!==null&&o.push(W.score)}return o},[A]),ce=f.useMemo(()=>((_==null?void 0:_.node.name)??"Vita privata").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"home",[_==null?void 0:_.node.name]);f.useEffect(()=>{if(A.length===0)return;const s=J();ft(A,ce,s.weekStartIso,s.isFinal)},[A,ce]);const De=f.useMemo(()=>gt(ie),[ie]),Se=()=>{Je(),U({}),Ce(s=>s+1)},le=(s,c=0)=>s.map(o=>{const h=o.children.length>0,C=ve[o.key]??!0,I=(_==null?void 0:_.node.openPath.toLowerCase())===o.openPath.toLowerCase();return t.jsxs("div",{children:[t.jsxs("button",{type:"button",className:`dash-node-row${I?" is-active":""}`,style:{paddingLeft:`${8+c*14}px`},onClick:()=>H(o),children:[h?t.jsx("span",{className:"dash-node-chevron",onClick:T=>{T.stopPropagation(),je(W=>({...W,[o.key]:!C}))},children:C?t.jsx(Ze,{size:13}):t.jsx(me,{size:13})}):t.jsx("span",{className:"dash-node-chevron-spacer"}),t.jsx("span",{className:"dash-node-title",children:o.name})]}),h&&C&&t.jsx("div",{className:"dash-node-children",children:le(o.children,c+1)})]},o.key)}),K=f.useCallback(()=>{},[]),G=f.useCallback(()=>{},[]);return t.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[x&&O&&t.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>i==null?void 0:i(),"aria-hidden":"true"}),O&&t.jsxs("div",{className:`sidebar-fade-wrap ${!x&&!j&&y?"is-hover-overlay":""}`,style:{display:"flex",height:"100%",flexShrink:0,position:"relative"},onMouseEnter:()=>{E.current&&(clearTimeout(E.current),E.current=null)},onMouseLeave:()=>{!j&&y&&(E.current&&clearTimeout(E.current),S(!1))},children:[t.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",style:{width:x?void 0:te,position:"relative"},children:[t.jsx("div",{className:"dash-sidebar-top",children:t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>{S(!1),x?i==null||i():u==null||u()},title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:t.jsx(he,{size:16})})}),t.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),t.jsx("div",{className:"dash-sidebar-scroll",children:t.jsx("div",{className:"dash-node-list",children:le(L)})}),t.jsx("div",{className:"sidebar-footer-settings-bar",children:t.jsx("button",{type:"button",className:"sidebar-action-btn sidebar-settings-gear-btn",onClick:()=>{i==null||i(),S(!1),k()},title:"Impostazioni","aria-label":"Impostazioni",children:t.jsx(Re,{size:15})})})]}),!x&&t.jsx(Oe,{section:"dashboard",side:"left",currentWidth:te,onChangeWidth:s=>ee("dashboard","left",s),onResetWidth:()=>ee("dashboard","left",void 0)})]}),t.jsxs("div",{className:"dash-main-shell",children:[t.jsxs("header",{className:"dash-topbar",children:[t.jsxs("div",{className:"dash-topbar-left",children:[!O&&t.jsx("button",{type:"button",className:"dash-icon-btn dash-sidebar-toggle-btn",onMouseEnter:()=>{!x&&!j&&(E.current&&clearTimeout(E.current),S(!0))},onClick:()=>{S(!1),u==null||u()},title:"Apri barra laterale","aria-label":"Apri barra laterale",children:t.jsx(he,{size:16})}),t.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:_==null?void 0:_.trail.map((s,c)=>{const o=c===_.trail.length-1;return t.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[c>0&&t.jsx("span",{"aria-hidden":"true",children:"/"}),o?t.jsx("span",{className:"dash-breadcrumb-current",children:s.name}):t.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>H(s),children:s.name})]},s.key)})})]}),t.jsxs("div",{className:"dash-topbar-right",children:[t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:Se,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:t.jsx(ze,{size:14})}),t.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:d,title:"Note (Alt+1)","aria-label":"Note",children:[t.jsx(Ve,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Note"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:w,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[t.jsx(Ue,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Calendario"}),r&&t.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[t.jsx(He,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:v,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[t.jsx(Ye,{size:14}),t.jsx("span",{className:"section-chip-label",children:"AI"}),t.jsx(Ke,{status:m})]})]})]})]}),t.jsx("div",{className:"dash-scroll-canvas",children:t.jsxs("div",{className:"dash-container",children:[t.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[t.jsxs("div",{className:"dash-pulse-top",children:[t.jsxs("div",{className:"dash-pulse-title-group",children:[t.jsx("h1",{className:"dash-pulse-title",children:(_==null?void 0:_.node.name)??"Vita privata"}),t.jsxs("span",{className:`dash-pulse-verdict is-${N.tone.replace("_","-")}`,children:[t.jsx("span",{className:"dash-pulse-verdict-dot","aria-hidden":"true"}),N.verdictLabel]})]}),N.score!==null&&t.jsxs("div",{className:"dash-pulse-score-right",children:[M.length>=2&&(()=>{const h=Math.min(...M,0),C=Math.max(...M,100),I=Math.max(1,C-h),T=M.map((Le,Ae)=>{const Ee=2+Ae/Math.max(1,M.length-1)*50,Ie=2+(1-(Le-h)/I)*16;return`${Ee.toFixed(1)},${Ie.toFixed(1)}`}),W=T[T.length-1].split(",");return t.jsxs("svg",{className:"dash-pulse-mini-spark",viewBox:"0 0 54 20",width:54,height:20,"aria-hidden":"true",children:[t.jsx("polyline",{fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",points:T.join(" ")}),t.jsx("circle",{cx:W[0],cy:W[1],r:"2",fill:"currentColor"})]})})(),t.jsxs("div",{className:"dash-pulse-score-block",title:`Voto settimanale ${N.weekLabel} · ${N.summaryText}`,children:[t.jsx("span",{className:"dash-pulse-score-num","aria-label":`Voto settimanale ${N.weekLabel}: ${N.score} su 100`,children:N.score}),t.jsxs("span",{className:"dash-pulse-score-meta",children:[N.weekLabel,N.delta!==null?` · ${N.delta>0?"+":""}${N.delta}`:""]})]})]})]}),t.jsx("p",{className:"dash-pulse-summary",children:N.summaryText})]}),_&&_.node.children.length>0&&t.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:_.node.children.map(s=>t.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>H(s),children:[t.jsx("span",{children:s.name}),t.jsx(me,{size:13})]},s.key))}),Ne?t.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):De.map((s,c)=>t.jsxs("section",{className:"dash-section",children:[s.heading&&t.jsx("h2",{className:"dash-section-heading",children:s.heading}),s.rows.map((o,h)=>o.kind==="pair"?t.jsxs("div",{className:"dash-blocks-pair",children:[t.jsx(q,{block:o.left,readOnly:!0,onUpdateConfig:K,onDeleteBlock:G,onOpenPage:p,onMetricsEvaluated:Y}),t.jsx(q,{block:o.right,readOnly:!0,onUpdateConfig:K,onDeleteBlock:G,onOpenPage:p,onMetricsEvaluated:Y})]},`row-${h}`):t.jsx("div",{className:"dash-blocks-single",children:t.jsx(q,{block:o.block,readOnly:!0,onUpdateConfig:K,onDeleteBlock:G,onOpenPage:p,onMetricsEvaluated:Y})},`row-${h}`))]},`sec-${c}-${oe}`))]})})]})]})}export{yt as DashboardWorkspace};
