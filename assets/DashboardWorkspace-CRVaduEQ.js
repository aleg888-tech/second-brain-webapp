import{S as Ee,g as Me,a as $e,bz as Fe,s as Oe,r as f,a9 as Re,bA as ge,a6 as ze,j as e,av as fe,ax as Ve,ay as He,R as Ue,n as Ye,k as Ke,m as qe,aB as Ge,e as Ze,aC as Je,h as _e,bB as Q,bC as Qe,bD as Xe,C as et,bE as tt}from"./index-Cts2TpQO.js";const P="_dashboards/Vita privata/_index.md",te="_dashboards/Lavoro/_index.md",ae="_dashboards/Standard e Identita/_index.md",se="_dashboards/Obiettivi 2027/_index.md",at=`---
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
`,st=`---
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
`,nt=`---
id: p_dash_standard_identita
titolo: Standard & Identità
---

## Salute & Energia

\`\`\`metric
view: timeseries
columns: 2
items:
  - id: m_std_gym_volume
    title: Progressione carichi (volume/seduta)
    source:
      type: supabase
      table: gym_workouts
      dateColumn: started_at
      valueColumn: total_volume_kg
    metric:
      aggregation: avg
      groupBy: week
      range: 180d
      displayWindow: last_4_weeks
      chartStyle: line
      movingAverageDays: 14
      minValidValue: 1
      unit: kg
      decimals: 0
  - id: m_std_water
    title: Idratazione giornaliera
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
      target: 2650
      projectionWindowDays: 30
      showProjection: false
\`\`\`

\`\`\`metric
view: heatmap
columns: 1
items:
  - id: m_std_gym_heatmap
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

## Finanza sana

\`\`\`metric
view: timeseries
columns: 2
items:
  - id: m_std_net_worth
    title: Patrimonio netto
    source:
      type: supabase
      table: finance_net_worth_daily
      dateColumn: logged_date
      valueColumn: net_worth
    metric:
      aggregation: last
      groupBy: day
      range: 180d
      displayWindow: latest
      chartStyle: line
      unit: €
      decimals: 0
  - id: m_std_cashflow
    title: Cashflow netto mensile
    source:
      type: supabase
      table: finance_monthly_summary
      dateColumn: month
      valueColumn: net_cashflow
    metric:
      aggregation: last
      groupBy: month
      range: 365d
      displayWindow: latest
      chartStyle: bar
      unit: €
      decimals: 0
    goal:
      enabled: true
      direction: up
      target: 0
      showProjection: false
\`\`\`

## Disciplina & Focus

\`\`\`metric
view: timeseries
columns: 2
items:
  - id: m_std_todo_backlog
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
  - id: m_std_todo_closed
    title: Ritmo chiusura settimanale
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
`,it=`---
id: p_dash_obiettivi_2027
titolo: Obiettivi 2027
---

## Peso → 65,0 kg (modello −500 kcal/g)

\`\`\`metric
view: timeseries
columns: 1
items:
  - id: m_2027_peso_65
    title: Peso corporeo → Target 65,0 kg (poi stop taglio)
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
      deficitKcalPerDay: 500
      projectionWindowDays: 30
      showProjection: true
\`\`\`

## Forza & Idratazione

\`\`\`metric
view: timeseries
columns: 2
items:
  - id: m_2027_forza_volume
    title: Forza & Carichi (volume medio seduta)
    source:
      type: supabase
      table: gym_workouts
      dateColumn: started_at
      valueColumn: total_volume_kg
    metric:
      aggregation: avg
      groupBy: week
      range: 180d
      displayWindow: last_4_weeks
      chartStyle: line
      movingAverageDays: 14
      minValidValue: 1
      unit: kg
      decimals: 0
  - id: m_2027_acqua
    title: Acqua giornaliera (target 2.650 ml/g)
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
      target: 2650
      projectionWindowDays: 30
      showProjection: false
\`\`\`

## Spagnolo → 50 capitoli

\`\`\`metric
view: timeseries
columns: 1
items:
  - id: m_2027_spagnolo_50
    title: Capitoli di spagnolo completati (obiettivo 50)
    source:
      type: toc
      databaseId: p_77bd7c6626e305bc
      tocMode: completed_cumulative
    metric:
      aggregation: last
      groupBy: day
      range: 180d
      displayWindow: latest
      chartStyle: line
      unit: cap.
      decimals: 0
    goal:
      enabled: true
      direction: up
      target: 50
      deadline: 2027-12-31
      projectionWindowDays: 60
      showProjection: true
\`\`\`
`,F={[P]:at,[te]:st,[ae]:nt,[se]:it},O=t=>({path:t,type:"dir",size:0,mtimeMs:0,archived:!1}),V=t=>({path:t,type:"file",size:0,mtimeMs:0,archived:!1}),ot=[O("_dashboards"),O("_dashboards/Vita privata"),V(P),O("_dashboards/Lavoro"),V(te),O("_dashboards/Standard e Identita"),V(ae),O("_dashboards/Obiettivi 2027"),V(se)],rt=[{id:"p_dash_vita_privata",path:P,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:te,titolo:"Lavoro",icona:null,copertina:null,tipo:null},{id:"p_dash_standard_identita",path:ae,titolo:"Standard & Identità",icona:null,copertina:null,tipo:null},{id:"p_dash_obiettivi_2027",path:se,titolo:"Obiettivi 2027",icona:null,copertina:null,tipo:null}],lt=864e5,ct="weekly-v2",ye=.4;function dt(t){return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function E(t,a){const n=new Date(`${t}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+a),n.toISOString().slice(0,10)}function ut(t){const a=new Date(`${t}T12:00:00Z`),n=(a.getUTCDay()+6)%7;a.setUTCDate(a.getUTCDate()-n+3);const r=a.getUTCFullYear(),h=Date.UTC(r,0,1),_=Math.ceil((a.getTime()-h)/lt/7+.5);return{isoYear:r,isoWeek:_}}function mt(t){return Array.from({length:7},(a,n)=>E(t,n))}function X(t=new Date){const a=dt(t),n=t.getDay(),r=(n+6)%7,h=n===0,_=E(a,h?-6:-(r+7));return{weekStartIso:_,weekEndIso:E(_,6),isFinal:!h}}function ht(t,a=4){return Array.from({length:Math.max(1,a)+1},(n,r)=>E(t,-7*r))}function pt(t,a){var x;const n={itemId:t.item.id,title:t.item.title,included:!1,score:null,hasData:!1,constancy:0},r=t.item.goal;if(!r||!r.enabled)return{...n,detail:"Senza obiettivo"};if(r.direction==="down"&&r.deadline)return{...n,detail:"Esito con scadenza"};const h=t.computed.consistency.dailyValues??{},_=a.map(b=>h[b]),u=_.filter(b=>typeof b=="number"&&Number.isFinite(b)).length,c=u>0,i=Math.min(1,u/a.length),y=t.item.metric.aggregation==="count"||t.item.metric.groupBy==="week"||((x=t.item.source)==null?void 0:x.type)==="toc"&&t.item.source.tocMode==="completed_count",p=b=>Math.max(0,Math.min(100,Math.round(b)));if(r.direction==="range"){const b=r.targetMin,C=r.targetMax;if(b===void 0||C===void 0)return{...n,hasData:c,detail:"Range non configurato"};const w=_.filter(g=>typeof g=="number"&&g>=b&&g<=C).length;return{...n,included:!0,score:p(w/a.length*100),hasData:c,constancy:i,detail:`${w}/${a.length}g nel range`}}const d=r.target;if(d===void 0||!Number.isFinite(d))return{...n,hasData:c,detail:"Target non configurato"};if(y&&d>0){const b=_.reduce((C,w)=>C+(typeof w=="number"&&Number.isFinite(w)?w:0),0);return{...n,included:!0,score:p(b/d*100),hasData:c,constancy:Math.min(1,u/d),detail:`${b}/${d}${t.item.metric.unit?` ${t.item.metric.unit}`:""}`}}const v=_.filter(b=>typeof b=="number"&&(r.direction==="up"?b>=d:b<=d)).length;return{...n,included:!0,score:p(v/a.length*100),hasData:c,constancy:i,detail:`${v}/${a.length}g ${r.direction==="up"?"≥":"≤"} ${d}`}}function gt(t,a,n){return n?a<50?{status:"insufficient_data",gradeLabel:"Dati insufficienti",tone:"off_track"}:t>=80?{status:"ok",gradeLabel:"In traiettoria",tone:"on_track"}:t>=60?{status:"warning",gradeLabel:"In rallentamento",tone:"slowing"}:{status:"off_track",gradeLabel:"Fuori traiettoria",tone:"off_track"}:{status:"insufficient_data",gradeLabel:"Nessun obiettivo attivo",tone:"neutral"}}function be(t,a,n){const r=E(a,6),h=mt(a),{isoYear:_,isoWeek:u}=ut(a),c=t.map(g=>pt(g,h)),i=c.filter(g=>g.included),y=c.length-i.length,p=i.length>0?1/i.length:0,d=i.length>0?Math.round(i.filter(g=>g.hasData).length/i.length*100):0,v=i.length>0?Math.round(i.reduce((g,I)=>g+I.constancy,0)/i.length*100):0,x=i.reduce((g,I)=>g+(I.score??0),0)*p,b=1-ye+ye*(v/100),C=Math.max(0,Math.min(100,Math.round(x*b))),w=gt(C,d,i.length>0);return{weekStartIso:a,weekEndIso:r,isoYear:_,isoWeek:u,score:C,...w,deltaVsPrevWeek:null,coveragePct:d,constancyPct:v,components:i.map(g=>({itemId:g.itemId,title:g.title,score:g.score,weight:Number(p.toFixed(4)),detail:g.detail,hasData:g.hasData})),excludedCount:y,isFinal:n,version:ct}}function ee(t,a,n=!0){const r=be(t,a,n),h=E(a,-7),_=be(t,h,!0);return r.deltaVsPrevWeek=r.score-_.score,r}const ke="weekly_performance_scores",we=10*6e4,ft=4;let R=0,ve=!1;function _t(){ve||typeof window>"u"||(ve=!0,window.addEventListener(Ee,()=>{R=0}))}function yt(t){if(typeof window<"u"&&"requestIdleCallback"in window){const a=window.requestIdleCallback;if(typeof a=="function"){a(t,{timeout:2500});return}}setTimeout(t,180)}function bt(t,a,n=new Date().toISOString()){return{dashboard_key:a,week_start:t.weekStartIso,week_end:t.weekEndIso,iso_year:t.isoYear,iso_week:t.isoWeek,score:t.score,grade_label:t.gradeLabel,status:t.status,delta_vs_prev_week:t.deltaVsPrevWeek,coverage_pct:t.coveragePct,components:t.components,excluded_count:t.excludedCount,is_final:t.isFinal,source_config_hash:t.version,computed_at:n}}function kt(t,a){return t?t.score===a.score&&t.status===a.status&&t.delta_vs_prev_week===a.delta_vs_prev_week&&t.coverage_pct===a.coverage_pct&&t.is_final===a.is_final&&t.source_config_hash===a.source_config_hash&&JSON.stringify(t.components??[])===JSON.stringify(a.components??[]):!1}function wt(t,a,n,r){_t(),!(t.length===0||Date.now()<R)&&yt(()=>{(async()=>{try{if(Date.now()<R)return;const h=Me();if(!h||!h.url||!h.anonKey||$e(h.anonKey)==="secret")return;const _=await Fe(h,ke,{limit:200,offset:0});if(_.error){/non trovata|unknown table|404/i.test(_.error)&&(R=Date.now()+we);return}const u=new Map;for(const c of _.rows)c.dashboard_key===a&&typeof c.week_start=="string"&&u.set(c.week_start,c);for(const c of ht(n,ft)){const i=ee(t,c,c===n?r:!0),y=bt(i,a);if(kt(u.get(c),y))continue;const p=await Oe(h,ke,y,{onConflict:"dashboard_key,week_start",timeoutMs:5e3});if(p.missingTable){R=Date.now()+we;return}if(!p.ok)return}}catch{}})()})}function vt(t){const a=Qe(t),n=Xe(t),r=t.length-n.body.length,h=[],_=t.split(/\r?\n/);let u=0,c=!1;for(const y of _){const p=y.trim();if(/^(`{3,}|~{3,})/.test(p))c=!c;else if(!c&&u>=r){const d=/^##\s+(.+)$/.exec(p);d&&h.push({offset:u,title:d[1].trim()})}u+=y.length+1}const i=[];for(const y of a){let p=null;for(const v of h)if(v.offset<=y.fromOffset)p=v.title;else break;const d=i[i.length-1];d&&d.heading===p?d.blocks.push(y):i.push({heading:p,blocks:[y]})}return i.map(y=>{const p=[];let d=0;for(;d<y.blocks.length;){const v=y.blocks[d],x=y.blocks[d+1],b=v.parsed.ok&&v.parsed.config.columns===1&&v.parsed.config.items.length===1,C=x!==void 0&&x.parsed.ok&&x.parsed.config.columns===1&&x.parsed.config.items.length===1;b&&C&&x?(p.push({kind:"pair",left:v,right:x}),d+=2):(p.push({kind:"single",block:v}),d+=1)}return{heading:y.heading,rows:p}})}function xe(t,a){const n=a.trim().toLowerCase(),r=(h,_)=>{for(const u of h){const c=[..._,u];if(u.openPath.toLowerCase()===n||u.managePath.toLowerCase()===n||u.name.toLowerCase()===n)return{node:u,trail:c};const i=r(u.children,c);if(i)return i}return null};return r(t,[])}function jt({entries:t,pages:a,initialNodePath:n,hasCalendarNotification:r=!1,aiNavStatus:h="idle",sidebarOpen:_=!0,onToggleSidebar:u,mobileSidebarOpen:c,onCloseMobileSidebar:i,onNavigateNodeUrl:y,onOpenNotePage:p,onSwitchToNotes:d,onSwitchToCalendar:v,onSwitchToFinance:x,onSwitchToAi:b,onOpenSettings:C}){var pe;const w=c!==void 0,g=w?!!c:_,[I,M]=f.useState(!1),W=f.useRef(null),H=w?!!c:g||I,{getWidth:je,setSectionWidth:ne}=Re(),ie=je("dashboard","left"),S=f.useMemo(()=>t.some(l=>l.type==="file"&&l.path.toLowerCase().startsWith("_dashboards/"))?ge(t,a):ge(ot,rt),[t,a]),De=((pe=S[0])==null?void 0:pe.openPath)??P,[oe,re]=f.useState(()=>n||De);f.useEffect(()=>{if(!n)return;const s=xe(S,n);s&&re(s.node.openPath)},[n,S]);const k=f.useMemo(()=>xe(S,oe)??(S[0]?{node:S[0],trail:[S[0]]}:null),[S,oe]),[Ce,Ne]=f.useState({}),le=f.useRef(new Map),N=(k==null?void 0:k.node.openPath)??P,[ce,U]=f.useState(()=>F[N]??""),[Se,z]=f.useState(!1),[de,Ae]=f.useState(0),[Y,K]=f.useState({}),ue=f.useMemo(()=>t.some(s=>s.type==="file"&&s.path.toLowerCase()===N.toLowerCase()),[t,N]);f.useEffect(()=>{let s=!1;K({});const l=le.current.get(N)??F[N]??"";if(l?(U(l),z(!1)):z(!0),!(!ue&&F[N]))return ze.getFile(N).then(o=>{s||(le.current.set(N,o.content),U(m=>m===o.content?m:o.content),z(!1))}).catch(()=>{if(s)return;const o=l||F[N]||F[P];U(o),z(!1)}),()=>{s=!0}},[N,ue,de]);const q=f.useCallback(s=>{re(s.openPath),y==null||y(s.openPath),w&&(i==null||i())},[w,i,y]),G=f.useCallback((s,l)=>{K(o=>({...o,[s]:l}))},[]),A=f.useMemo(()=>{const s=Object.keys(Y).map(Number).sort((o,m)=>o-m),l=[];for(const o of s){const m=Y[o];m&&l.push(...m)}return l},[Y]),j=f.useMemo(()=>{const s=X(),l=ee(A,s.weekStartIso,s.isFinal),o=l.components.map(D=>`${D.title}: ${D.detail}${D.score!==null?` (${D.score})`:""}`).join(" · "),m=A.length===0;return{verdictLabel:m?"In caricamento":l.gradeLabel,tone:l.tone,score:m?null:l.score,weekLabel:`Sett. ${l.isoWeek}`,delta:l.deltaVsPrevWeek,isFinal:l.isFinal,summaryText:o?`${o} · Costanza dati ${l.constancyPct}%`:m?"Lettura indicatori dalle fonti collegate in corso…":"Nessun obiettivo abitudinario settimanale attivo."}},[A]),$=f.useMemo(()=>{if(A.length===0)return[];const s=X(),l=Date.parse(`${s.weekStartIso}T12:00:00Z`);if(Number.isNaN(l))return[];const o=[];for(let m=7;m>=0;m--){const D=l-m*7*864e5,T=new Date(D),B=`${T.getUTCFullYear()}-${String(T.getUTCMonth()+1).padStart(2,"0")}-${String(T.getUTCDate()).padStart(2,"0")}`,L=ee(A,B,m>0||s.isFinal);L.score!==null&&o.push(L.score)}return o},[A]),me=f.useMemo(()=>((k==null?void 0:k.node.name)??"Vita privata").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"home",[k==null?void 0:k.node.name]);f.useEffect(()=>{if(A.length===0)return;const s=X();wt(A,me,s.weekStartIso,s.isFinal)},[A,me]);const Ie=f.useMemo(()=>vt(ce),[ce]),We=()=>{tt(),K({}),Ae(s=>s+1)},he=(s,l=0)=>s.map(o=>{const m=o.children.length>0,D=Ce[o.key]??!0,T=(k==null?void 0:k.node.openPath.toLowerCase())===o.openPath.toLowerCase();return e.jsxs("div",{children:[e.jsxs("button",{type:"button",className:`dash-node-row${T?" is-active":""}`,style:{paddingLeft:`${8+l*14}px`},onClick:()=>q(o),children:[m?e.jsx("span",{className:"dash-node-chevron",onClick:B=>{B.stopPropagation(),Ne(L=>({...L,[o.key]:!D}))},children:D?e.jsx(et,{size:13}):e.jsx(_e,{size:13})}):e.jsx("span",{className:"dash-node-chevron-spacer"}),e.jsx("span",{className:"dash-node-title",children:o.name})]}),m&&D&&e.jsx("div",{className:"dash-node-children",children:he(o.children,l+1)})]},o.key)}),Z=f.useCallback(()=>{},[]),J=f.useCallback(()=>{},[]);return e.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[w&&H&&e.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>i==null?void 0:i(),"aria-hidden":"true"}),H&&e.jsxs("div",{className:`sidebar-fade-wrap ${!w&&!g&&I?"is-hover-overlay":""}`,style:{display:"flex",height:"100%",flexShrink:0,position:"relative"},onMouseEnter:()=>{W.current&&(clearTimeout(W.current),W.current=null)},onMouseLeave:()=>{!g&&I&&(W.current&&clearTimeout(W.current),M(!1))},children:[e.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",style:{width:w?void 0:ie,position:"relative"},children:[e.jsx("div",{className:"dash-sidebar-top",children:e.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>{M(!1),w?i==null||i():u==null||u()},title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:e.jsx(fe,{size:16})})}),e.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),e.jsx("div",{className:"dash-sidebar-scroll",children:e.jsx("div",{className:"dash-node-list",children:he(S)})}),e.jsx("div",{className:"sidebar-footer-settings-bar",children:e.jsx("button",{type:"button",className:"sidebar-action-btn sidebar-settings-gear-btn",onClick:()=>{i==null||i(),M(!1),C()},title:"Impostazioni","aria-label":"Impostazioni",children:e.jsx(Ve,{size:15})})})]}),!w&&e.jsx(He,{section:"dashboard",side:"left",currentWidth:ie,onChangeWidth:s=>ne("dashboard","left",s),onResetWidth:()=>ne("dashboard","left",void 0)})]}),e.jsxs("div",{className:"dash-main-shell",children:[e.jsxs("header",{className:"dash-topbar",children:[e.jsxs("div",{className:"dash-topbar-left",children:[!H&&e.jsx("button",{type:"button",className:"dash-icon-btn dash-sidebar-toggle-btn",onMouseEnter:()=>{!w&&!g&&(W.current&&clearTimeout(W.current),M(!0))},onClick:()=>{M(!1),u==null||u()},title:"Apri barra laterale","aria-label":"Apri barra laterale",children:e.jsx(fe,{size:16})}),e.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:k==null?void 0:k.trail.map((s,l)=>{const o=l===k.trail.length-1;return e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[l>0&&e.jsx("span",{"aria-hidden":"true",children:"/"}),o?e.jsx("span",{className:"dash-breadcrumb-current",children:s.name}):e.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>q(s),children:s.name})]},s.key)})})]}),e.jsxs("div",{className:"dash-topbar-right",children:[e.jsx("button",{type:"button",className:"dash-icon-btn",onClick:We,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:e.jsx(Ue,{size:14})}),e.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[d&&e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:d,title:"Note (Alt+1)","aria-label":"Note",children:[e.jsx(Ye,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Note"})]}),v&&e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:v,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[e.jsx(Ke,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Calendario"}),r&&e.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[e.jsx(qe,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),x&&e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:x,title:"Finance (Alt+5)","aria-label":"Finance",children:[e.jsx(Ge,{size:14}),e.jsx("span",{className:"section-chip-label",children:"Finance"})]}),b&&e.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:b,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[e.jsx(Ze,{size:14}),e.jsx("span",{className:"section-chip-label",children:"AI"}),e.jsx(Je,{status:h})]})]})]})]}),e.jsx("div",{className:"dash-scroll-canvas",children:e.jsxs("div",{className:"dash-container",children:[e.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[e.jsxs("div",{className:"dash-pulse-top",children:[e.jsxs("div",{className:"dash-pulse-title-group",children:[e.jsx("h1",{className:"dash-pulse-title",children:(k==null?void 0:k.node.name)??"Vita privata"}),e.jsxs("span",{className:`dash-pulse-verdict is-${j.tone.replace("_","-")}`,children:[e.jsx("span",{className:"dash-pulse-verdict-dot","aria-hidden":"true"}),j.verdictLabel]})]}),j.score!==null&&e.jsxs("div",{className:"dash-pulse-score-right",children:[$.length>=2&&(()=>{const m=Math.min(...$,0),D=Math.max(...$,100),T=Math.max(1,D-m),B=$.map((Te,Be)=>{const Le=2+Be/Math.max(1,$.length-1)*50,Pe=2+(1-(Te-m)/T)*16;return`${Le.toFixed(1)},${Pe.toFixed(1)}`}),L=B[B.length-1].split(",");return e.jsxs("svg",{className:"dash-pulse-mini-spark",viewBox:"0 0 54 20",width:54,height:20,"aria-hidden":"true",children:[e.jsx("polyline",{fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",points:B.join(" ")}),e.jsx("circle",{cx:L[0],cy:L[1],r:"2",fill:"currentColor"})]})})(),e.jsxs("div",{className:"dash-pulse-score-block",title:`Voto settimanale ${j.weekLabel} · ${j.summaryText}`,children:[e.jsx("span",{className:"dash-pulse-score-num","aria-label":`Voto settimanale ${j.weekLabel}: ${j.score} su 100`,children:j.score}),e.jsxs("span",{className:"dash-pulse-score-meta",children:[j.weekLabel,j.delta!==null?` · ${j.delta>0?"+":""}${j.delta}`:""]})]})]})]}),e.jsx("p",{className:"dash-pulse-summary",children:j.summaryText})]}),k&&k.node.children.length>0&&e.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:k.node.children.map(s=>e.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>q(s),children:[e.jsx("span",{children:s.name}),e.jsx(_e,{size:13})]},s.key))}),Se?e.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):Ie.map((s,l)=>e.jsxs("section",{className:"dash-section",children:[s.heading&&e.jsx("h2",{className:"dash-section-heading",children:s.heading}),s.rows.map((o,m)=>o.kind==="pair"?e.jsxs("div",{className:"dash-blocks-pair",children:[e.jsx(Q,{block:o.left,readOnly:!0,onUpdateConfig:Z,onDeleteBlock:J,onOpenPage:p,onMetricsEvaluated:G}),e.jsx(Q,{block:o.right,readOnly:!0,onUpdateConfig:Z,onDeleteBlock:J,onOpenPage:p,onMetricsEvaluated:G})]},`row-${m}`):e.jsx("div",{className:"dash-blocks-single",children:e.jsx(Q,{block:o.block,readOnly:!0,onUpdateConfig:Z,onDeleteBlock:J,onOpenPage:p,onMetricsEvaluated:G})},`row-${m}`))]},`sec-${l}-${de}`))]})})]})]})}export{jt as DashboardWorkspace};
