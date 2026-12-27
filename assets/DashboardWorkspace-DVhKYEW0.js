import{S as $e,g as Pe,a as Te,by as Me,s as Be,r as g,a9 as Fe,bz as he,a6 as Re,j as e,av as me,ax as Oe,ay as ze,R as Ve,n as Ue,k as He,m as Ye,aB as Ke,e as Ge,aC as qe,h as pe,bA as Z,bB as Ze,bC as Je,C as Qe,bD as Xe}from"./index-DYPWu0aG.js";const P="_dashboards/Vita privata/_index.md",ee="_dashboards/Lavoro/_index.md",et=`---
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
`,tt=`---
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
`,F={[P]:et,[ee]:tt},J=t=>({path:t,type:"dir",size:0,mtimeMs:0,archived:!1}),fe=t=>({path:t,type:"file",size:0,mtimeMs:0,archived:!1}),at=[J("_dashboards"),J("_dashboards/Vita privata"),fe(P),J("_dashboards/Lavoro"),fe(ee)],st=[{id:"p_dash_vita_privata",path:P,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:ee,titolo:"Lavoro",icona:null,copertina:null,tipo:null}],nt=864e5,it="weekly-v2",ge=.4;function ot(t){return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function T(t,a){const n=new Date(`${t}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+a),n.toISOString().slice(0,10)}function rt(t){const a=new Date(`${t}T12:00:00Z`),n=(a.getUTCDay()+6)%7;a.setUTCDate(a.getUTCDate()-n+3);const r=a.getUTCFullYear(),m=Date.UTC(r,0,1),b=Math.ceil((a.getTime()-m)/nt/7+.5);return{isoYear:r,isoWeek:b}}function ct(t){return Array.from({length:7},(a,n)=>T(t,n))}function Q(t=new Date){const a=ot(t),n=t.getDay(),r=(n+6)%7,m=n===0,b=T(a,m?-6:-(r+7));return{weekStartIso:b,weekEndIso:T(b,6),isFinal:!m}}function lt(t,a=4){return Array.from({length:Math.max(1,a)+1},(n,r)=>T(t,-7*r))}function dt(t,a){var v;const n={itemId:t.item.id,title:t.item.title,included:!1,score:null,hasData:!1,constancy:0},r=t.item.goal;if(!r||!r.enabled)return{...n,detail:"Senza obiettivo"};if(r.direction==="down"&&r.deadline)return{...n,detail:"Esito con scadenza"};const m=t.computed.consistency.dailyValues??{},b=a.map(k=>m[k]),u=b.filter(k=>typeof k=="number"&&Number.isFinite(k)).length,l=u>0,i=Math.min(1,u/a.length),y=t.item.metric.aggregation==="count"||t.item.metric.groupBy==="week"||((v=t.item.source)==null?void 0:v.type)==="toc"&&t.item.source.tocMode==="completed_count",p=k=>Math.max(0,Math.min(100,Math.round(k)));if(r.direction==="range"){const k=r.targetMin,C=r.targetMax;if(k===void 0||C===void 0)return{...n,hasData:l,detail:"Range non configurato"};const x=b.filter(f=>typeof f=="number"&&f>=k&&f<=C).length;return{...n,included:!0,score:p(x/a.length*100),hasData:l,constancy:i,detail:`${x}/${a.length}g nel range`}}const d=r.target;if(d===void 0||!Number.isFinite(d))return{...n,hasData:l,detail:"Target non configurato"};if(y&&d>0){const k=b.reduce((C,x)=>C+(typeof x=="number"&&Number.isFinite(x)?x:0),0);return{...n,included:!0,score:p(k/d*100),hasData:l,constancy:Math.min(1,u/d),detail:`${k}/${d}${t.item.metric.unit?` ${t.item.metric.unit}`:""}`}}const w=b.filter(k=>typeof k=="number"&&(r.direction==="up"?k>=d:k<=d)).length;return{...n,included:!0,score:p(w/a.length*100),hasData:l,constancy:i,detail:`${w}/${a.length}g ${r.direction==="up"?"≥":"≤"} ${d}`}}function ut(t,a,n){return n?a<50?{status:"insufficient_data",gradeLabel:"Dati insufficienti",tone:"off_track"}:t>=80?{status:"ok",gradeLabel:"In traiettoria",tone:"on_track"}:t>=60?{status:"warning",gradeLabel:"In rallentamento",tone:"slowing"}:{status:"off_track",gradeLabel:"Fuori traiettoria",tone:"off_track"}:{status:"insufficient_data",gradeLabel:"Nessun obiettivo attivo",tone:"neutral"}}function be(t,a,n){const r=T(a,6),m=ct(a),{isoYear:b,isoWeek:u}=rt(a),l=t.map(f=>dt(f,m)),i=l.filter(f=>f.included),y=l.length-i.length,p=i.length>0?1/i.length:0,d=i.length>0?Math.round(i.filter(f=>f.hasData).length/i.length*100):0,w=i.length>0?Math.round(i.reduce((f,A)=>f+A.constancy,0)/i.length*100):0,v=i.reduce((f,A)=>f+(A.score??0),0)*p,k=1-ge+ge*(w/100),C=Math.max(0,Math.min(100,Math.round(v*k))),x=ut(C,d,i.length>0);return{weekStartIso:a,weekEndIso:r,isoYear:b,isoWeek:u,score:C,...x,deltaVsPrevWeek:null,coveragePct:d,constancyPct:w,components:i.map(f=>({itemId:f.itemId,title:f.title,score:f.score,weight:Number(p.toFixed(4)),detail:f.detail,hasData:f.hasData})),excludedCount:y,isFinal:n,version:it}}function X(t,a,n=!0){const r=be(t,a,n),m=T(a,-7),b=be(t,m,!0);return r.deltaVsPrevWeek=r.score-b.score,r}const ye="weekly_performance_scores",ke=10*6e4,ht=4;let R=0,_e=!1;function mt(){_e||typeof window>"u"||(_e=!0,window.addEventListener($e,()=>{R=0}))}function pt(t){if(typeof window<"u"&&"requestIdleCallback"in window){const a=window.requestIdleCallback;if(typeof a=="function"){a(t,{timeout:2500});return}}setTimeout(t,180)}function ft(t,a,n=new Date().toISOString()){return{dashboard_key:a,week_start:t.weekStartIso,week_end:t.weekEndIso,iso_year:t.isoYear,iso_week:t.isoWeek,score:t.score,grade_label:t.gradeLabel,status:t.status,delta_vs_prev_week:t.deltaVsPrevWeek,coverage_pct:t.coveragePct,components:t.components,excluded_count:t.excludedCount,is_final:t.isFinal,source_config_hash:t.version,computed_at:n}}function gt(t,a){return t?t.score===a.score&&t.status===a.status&&t.delta_vs_prev_week===a.delta_vs_prev_week&&t.coverage_pct===a.coverage_pct&&t.is_final===a.is_final&&t.source_config_hash===a.source_config_hash&&JSON.stringify(t.components??[])===JSON.stringify(a.components??[]):!1}function bt(t,a,n,r){mt(),!(t.length===0||Date.now()<R)&&pt(()=>{(async()=>{try{if(Date.now()<R)return;const m=Pe();if(!m||!m.url||!m.anonKey||Te(m.anonKey)==="secret")return;const b=await Me(m,ye,{limit:200,offset:0});if(b.error){/non trovata|unknown table|404/i.test(b.error)&&(R=Date.now()+ke);return}const u=new Map;for(const l of b.rows)l.dashboard_key===a&&typeof l.week_start=="string"&&u.set(l.week_start,l);for(const l of lt(n,ht)){const i=X(t,l,l===n?r:!0),y=ft(i,a);if(gt(u.get(l),y))continue;const p=await Be(m,ye,y,{onConflict:"dashboard_key,week_start",timeoutMs:5e3});if(p.missingTable){R=Date.now()+ke;return}if(!p.ok)return}}catch{}})()})}function yt(t){const a=Ze(t),n=Je(t),r=t.length-n.body.length,m=[],b=t.split(/\r?\n/);let u=0,l=!1;for(const y of b){const p=y.trim();if(/^(`{3,}|~{3,})/.test(p))l=!l;else if(!l&&u>=r){const d=/^##\s+(.+)$/.exec(p);d&&m.push({offset:u,title:d[1].trim()})}u+=y.length+1}const i=[];for(const y of a){let p=null;for(const w of m)if(w.offset<=y.fromOffset)p=w.title;else break;const d=i[i.length-1];d&&d.heading===p?d.blocks.push(y):i.push({heading:p,blocks:[y]})}return i.map(y=>{const p=[];let d=0;for(;d<y.blocks.length;){const w=y.blocks[d],v=y.blocks[d+1],k=w.parsed.ok&&w.parsed.config.columns===1&&w.parsed.config.items.length===1,C=v!==void 0&&v.parsed.ok&&v.parsed.config.columns===1&&v.parsed.config.items.length===1;k&&C&&v?(p.push({kind:"pair",left:w,right:v}),d+=2):(p.push({kind:"single",block:w}),d+=1)}return{heading:y.heading,rows:p}})}function xe(t,a){const n=a.trim().toLowerCase(),r=(m,b)=>{for(const u of m){const l=[...b,u];if(u.openPath.toLowerCase()===n||u.managePath.toLowerCase()===n||u.name.toLowerCase()===n)return{node:u,trail:l};const i=r(u.children,l);if(i)return i}return null};return r(t,[])}function _t({entries:t,pages:a,initialNodePath:n,hasCalendarNotification:r=!1,aiNavStatus:m="idle",sidebarOpen:b=!0,onToggleSidebar:u,mobileSidebarOpen:l,onCloseMobileSidebar:i,onNavigateNodeUrl:y,onOpenNotePage:p,onSwitchToNotes:d,onSwitchToCalendar:w,onSwitchToFinance:v,onSwitchToAi:k,onOpenSettings:C}){var ue;const x=l!==void 0,f=x?!!l:b,[A,M]=g.useState(!1),E=g.useRef(null),z=x?!!l:f||A,{getWidth:we,setSectionWidth:te}=Fe(),ae=we("dashboard","left"),L=g.useMemo(()=>t.some(c=>c.type==="file"&&c.path.toLowerCase().startsWith("_dashboards/"))?he(t,a):he(at,st),[t,a]),ve=((ue=L[0])==null?void 0:ue.openPath)??P,[se,ne]=g.useState(()=>n||ve);g.useEffect(()=>{if(!n)return;const s=xe(L,n);s&&ne(s.node.openPath)},[n,L]);const _=g.useMemo(()=>xe(L,se)??(L[0]?{node:L[0],trail:[L[0]]}:null),[L,se]),[je,Ne]=g.useState({}),ie=g.useRef(new Map),D=(_==null?void 0:_.node.openPath)??P,[oe,V]=g.useState(()=>F[D]??""),[Ce,O]=g.useState(!1),[re,De]=g.useState(0),[U,H]=g.useState({}),ce=g.useMemo(()=>t.some(s=>s.type==="file"&&s.path.toLowerCase()===D.toLowerCase()),[t,D]);g.useEffect(()=>{let s=!1;H({});const c=ie.current.get(D)??F[D]??"";if(c?(V(c),O(!1)):O(!0),!(!ce&&F[D]))return Re.getFile(D).then(o=>{s||(ie.current.set(D,o.content),V(h=>h===o.content?h:o.content),O(!1))}).catch(()=>{if(s)return;const o=c||F[D]||F[P];V(o),O(!1)}),()=>{s=!0}},[D,ce,re]);const Y=g.useCallback(s=>{ne(s.openPath),y==null||y(s.openPath),x&&(i==null||i())},[x,i,y]),K=g.useCallback((s,c)=>{H(o=>({...o,[s]:c}))},[]),S=g.useMemo(()=>{const s=Object.keys(U).map(Number).sort((o,h)=>o-h),c=[];for(const o of s){const h=U[o];h&&c.push(...h)}return c},[U]),j=g.useMemo(()=>{const s=Q(),c=X(S,s.weekStartIso,s.isFinal),o=c.components.map(N=>`${N.title}: ${N.detail}${N.score!==null?` (${N.score})`:""}`).join(" · "),h=S.length===0;return{verdictLabel:h?"In caricamento":c.gradeLabel,tone:c.tone,score:h?null:c.score,weekLabel:`Sett. ${c.isoWeek}`,delta:c.deltaVsPrevWeek,isFinal:c.isFinal,summaryText:o?`${o} · Costanza dati ${c.constancyPct}%`:h?"Lettura indicatori dalle fonti collegate in corso…":"Nessun obiettivo abitudinario settimanale attivo."}},[S]),B=g.useMemo(()=>{if(S.length===0)return[];const s=Q(),c=Date.parse(`${s.weekStartIso}T12:00:00Z`);if(Number.isNaN(c))return[];const o=[];for(let h=7;h>=0;h--){const N=c-h*7*864e5,I=new Date(N),W=`${I.getUTCFullYear()}-${String(I.getUTCMonth()+1).padStart(2,"0")}-${String(I.getUTCDate()).padStart(2,"0")}`,$=X(S,W,h>0||s.isFinal);$.score!==null&&o.push($.score)}return o},[S]),le=g.useMemo(()=>((_==null?void 0:_.node.name)??"Vita privata").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"home",[_==null?void 0:_.node.name]);g.useEffect(()=>{if(S.length===0)return;const s=Q();bt(S,le,s.weekStartIso,s.isFinal)},[S,le]);const Le=g.useMemo(()=>yt(oe),[oe]),Se=()=>{Xe(),H({}),De(s=>s+1)},de=(s,c=0)=>s.map(o=>{const h=o.children.length>0,N=je[o.key]??!0,I=(_==null?void 0:_.node.openPath.toLowerCase())===o.openPath.toLowerCase();return e.jsxs("div",{children:[e.jsxs("button",{type:"button",className:`dash-node-row${I?" is-active":""}`,style:{paddingLeft:`${8+c*14}px`},onClick:()=>Y(o),children:[h?e.jsx("span",{className:"dash-node-chevron",onClick:W=>{W.stopPropagation(),Ne($=>({...$,[o.key]:!N}))},children:N?e.jsx(Qe,{size:13}):e.jsx(pe,{size:13})}):e.jsx("span",{className:"dash-node-chevron-spacer"}),e.jsx("span",{className:"dash-node-title",children:o.name})]}),h&&N&&e.jsx("div",{className:"dash-node-children",children:de(o.children,c+1)})]},o.key)}),G=g.useCallback(()=>{},[]),q=g.useCallback(()=>{},[]);return e.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[x&&z&&e.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>i==null?void 0:i(),"aria-hidden":"true"}),z&&e.jsxs("div",{className:`sidebar-fade-wrap ${!x&&!f&&A?"is-hover-overlay":""}`,style:{display:"flex",height:"100%",flexShrink:0,position:"relative"},onMouseEnter:()=>{E.current&&(clearTimeout(E.current),E.current=null)},onMouseLeave:()=>{!f&&A&&(E.current&&clearTimeout(E.current),M(!1))},children:[e.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",style:{width:x?void 0:ae,position:"relative"},children:[e.jsx("div",{className:"dash-sidebar-top",children:e.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>{M(!1),x?i==null||i():u==null||u()},title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:e.jsx(me,{size:16})})}),e.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),e.jsx("div",{className:"dash-sidebar-scroll",children:e.jsx("div",{className:"dash-node-list",children:de(L)})}),e.jsx("div",{className:"sidebar-footer-settings-bar",children:e.jsx("button",{type:"button",className:"sidebar-action-btn sidebar-settings-gear-btn",onClick:()=>{i==null||i(),M(!1),C()},title:"Impostazioni","aria-label":"Impostazioni",children:e.jsx(Oe,{size:15})})})]}),!x&&e.jsx(ze,{section:"dashboard",side:"left",currentWidth:ae,onChangeWidth:s=>te("dashboard","left",s),onResetWidth:()=>te("dashboard","left",void 0)})]}),e.jsxs("div",{className:"dash-main-shell",children:[e.jsxs("header",{className:"dash-topbar",children:[e.jsxs("div",{className:"dash-topbar-left",children:[!z&&e.jsx("button",{type:"button",className:"dash-icon-btn dash-sidebar-toggle-btn",onMouseEnter:()=>{!x&&!f&&(E.current&&clearTimeout(E.current),M(!0))},onClick:()=>{M(!1),u==null||u()},title:"Apri barra laterale","aria-label":"Apri barra laterale",children:e.jsx(me,{size:16})}),e.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:_==null?void 0:_.trail.map((s,c)=>{const o=c===_.trail.length-1;return e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[c>0&&e.jsx("span",{"aria-hidden":"true",children:"/"}),o?e.jsx("span",{className:"dash-breadcrumb-current",children:s.name}):e.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>Y(s),children:s.name})]},s.key)})})]}),e.jsxs("div",{className:"dash-topbar-right",children:[e.jsx("button",{type:"button",className:"dash-icon-btn",onClick:Se,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:e.jsx(Ve,{size:14})}),e.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[d&&e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:d,title:"Note (Alt+1)","aria-label":"Note",children:[e.jsx(Ue,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Note"})]}),w&&e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:w,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[e.jsx(He,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Calendario"}),r&&e.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[e.jsx(Ye,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),v&&e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:v,title:"Finance (Alt+5)","aria-label":"Finance",children:[e.jsx(Ke,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Finance"})]}),k&&e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:k,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[e.jsx(Ge,{size:14}),e.jsx("span",{className:"section-chip-label",children:"AI"}),e.jsx(qe,{status:m})]})]})]})]}),e.jsx("div",{className:"dash-scroll-canvas",children:e.jsxs("div",{className:"dash-container",children:[e.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[e.jsxs("div",{className:"dash-pulse-top",children:[e.jsxs("div",{className:"dash-pulse-title-group",children:[e.jsx("h1",{className:"dash-pulse-title",children:(_==null?void 0:_.node.name)??"Vita privata"}),e.jsxs("span",{className:`dash-pulse-verdict is-${j.tone.replace("_","-")}`,children:[e.jsx("span",{className:"dash-pulse-verdict-dot","aria-hidden":"true"}),j.verdictLabel]})]}),j.score!==null&&e.jsxs("div",{className:"dash-pulse-score-right",children:[B.length>=2&&(()=>{const h=Math.min(...B,0),N=Math.max(...B,100),I=Math.max(1,N-h),W=B.map((Ae,Ee)=>{const Ie=2+Ee/Math.max(1,B.length-1)*50,We=2+(1-(Ae-h)/I)*16;return`${Ie.toFixed(1)},${We.toFixed(1)}`}),$=W[W.length-1].split(",");return e.jsxs("svg",{className:"dash-pulse-mini-spark",viewBox:"0 0 54 20",width:54,height:20,"aria-hidden":"true",children:[e.jsx("polyline",{fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",points:W.join(" ")}),e.jsx("circle",{cx:$[0],cy:$[1],r:"2",fill:"currentColor"})]})})(),e.jsxs("div",{className:"dash-pulse-score-block",title:`Voto settimanale ${j.weekLabel} · ${j.summaryText}`,children:[e.jsx("span",{className:"dash-pulse-score-num","aria-label":`Voto settimanale ${j.weekLabel}: ${j.score} su 100`,children:j.score}),e.jsxs("span",{className:"dash-pulse-score-meta",children:[j.weekLabel,j.delta!==null?` · ${j.delta>0?"+":""}${j.delta}`:""]})]})]})]}),e.jsx("p",{className:"dash-pulse-summary",children:j.summaryText})]}),_&&_.node.children.length>0&&e.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:_.node.children.map(s=>e.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>Y(s),children:[e.jsx("span",{children:s.name}),e.jsx(pe,{size:13})]},s.key))}),Ce?e.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):Le.map((s,c)=>e.jsxs("section",{className:"dash-section",children:[s.heading&&e.jsx("h2",{className:"dash-section-heading",children:s.heading}),s.rows.map((o,h)=>o.kind==="pair"?e.jsxs("div",{className:"dash-blocks-pair",children:[e.jsx(Z,{block:o.left,readOnly:!0,onUpdateConfig:G,onDeleteBlock:q,onOpenPage:p,onMetricsEvaluated:K}),e.jsx(Z,{block:o.right,readOnly:!0,onUpdateConfig:G,onDeleteBlock:q,onOpenPage:p,onMetricsEvaluated:K})]},`row-${h}`):e.jsx("div",{className:"dash-blocks-single",children:e.jsx(Z,{block:o.block,readOnly:!0,onUpdateConfig:G,onDeleteBlock:q,onOpenPage:p,onMetricsEvaluated:K})},`row-${h}`))]},`sec-${c}-${re}`))]})})]})]})}export{_t as DashboardWorkspace};
