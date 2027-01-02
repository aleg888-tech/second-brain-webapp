import{S as mt,g as ze,a as Ve,bx as He,by as ht,bz as pt,bA as gt,s as ft,r as u,a8 as yt,bB as Ie,a9 as Ke,bC as _t,bD as bt,a5 as Pe,j as t,au as We,ax as wt,ay as kt,R as vt,m as xt,i as Dt,k as jt,aB as Ct,e as St,aC as Nt,q as Ee,bE as me,bF as At,C as Mt,bG as It}from"./index-D_aiF_uK.js";const $="_dashboards/Vita privata/_index.md",pe="_dashboards/Lavoro/_index.md",ge="_dashboards/Standard e Identita/_index.md",fe="_dashboards/Obiettivi/_index.md",Pt=`---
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
`,Wt=`---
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
`,Et=`---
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

## Finanza sana & Risparmio

\`\`\`metric
view: timeseries
columns: 2
items:
  - id: m_std_net_worth
    title: Patrimonio totale (Liquidità + Investimenti)
    source:
      type: supabase
      table: finance_total_wealth_daily
      dateColumn: logged_date
      valueColumn: total_wealth
    metric:
      aggregation: last
      groupBy: day
      range: 180d
      displayWindow: latest
      chartStyle: line
      unit: €
      decimals: 0
  - id: m_std_cashflow
    title: Risparmio netto mensile (target 550 €/m)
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
      target: 550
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
`,Bt=`---
id: p_dash_obiettivi
titolo: Obiettivi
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
      deadline: 2027-04-30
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
      deadline: 2027-03-31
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

## Patrimonio & Autonomia (multiscadenza)

\`\`\`metric
view: timeseries
columns: 2
items:
  - id: m_2027_patrimonio_15k
    title: Patrimonio uscita → 15.000 € (casa + emergenza)
    source:
      type: supabase
      table: finance_total_wealth_daily
      dateColumn: logged_date
      valueColumn: total_wealth
    metric:
      aggregation: last
      groupBy: day
      range: 180d
      displayWindow: latest
      chartStyle: line
      unit: €
      decimals: 0
    goal:
      enabled: true
      direction: up
      target: 15000
      deadline: 2027-11-30
      projectionWindowDays: 90
      showProjection: true
  - id: m_patrimonio_40k
    title: Patrimonio 30 anni → 40.000 € (lungo termine)
    source:
      type: supabase
      table: finance_total_wealth_daily
      dateColumn: logged_date
      valueColumn: total_wealth
    metric:
      aggregation: last
      groupBy: day
      range: 180d
      displayWindow: latest
      chartStyle: line
      unit: €
      decimals: 0
    goal:
      enabled: true
      direction: up
      target: 40000
      deadline: 2033-06-30
      projectionWindowDays: 90
      showProjection: true
\`\`\`
`,L={[$]:Pt,[pe]:Wt,[ge]:Et,[fe]:Bt},Y=e=>({path:e,type:"dir",size:0,mtimeMs:0,archived:!1}),ee=e=>({path:e,type:"file",size:0,mtimeMs:0,archived:!1}),Lt=[Y("_dashboards"),Y("_dashboards/Vita privata"),ee($),Y("_dashboards/Lavoro"),ee(pe),Y("_dashboards/Standard e Identita"),ee(ge),Y("_dashboards/Obiettivi"),ee(fe)],Tt=[{id:"p_dash_vita_privata",path:$,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:pe,titolo:"Lavoro",icona:null,copertina:null,tipo:null},{id:"p_dash_standard_identita",path:ge,titolo:"Standard & Identità",icona:null,copertina:null,tipo:null},{id:"p_dash_obiettivi",path:fe,titolo:"Obiettivi",icona:null,copertina:null,tipo:null}],Rt=864e5,Ft="weekly-v2",Be=.4;function Ot(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function z(e,s){const n=new Date(`${e}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+s),n.toISOString().slice(0,10)}function $t(e){const s=new Date(`${e}T12:00:00Z`),n=(s.getUTCDay()+6)%7;s.setUTCDate(s.getUTCDate()-n+3);const o=s.getUTCFullYear(),d=Date.UTC(o,0,1),y=Math.ceil((s.getTime()-d)/Rt/7+.5);return{isoYear:o,isoWeek:y}}function zt(e){return Array.from({length:7},(s,n)=>z(e,n))}function te(e=new Date){const s=Ot(e),n=e.getDay(),o=(n+6)%7,d=n===0,y=z(s,d?-6:-(o+7));return{weekStartIso:y,weekEndIso:z(y,6),isFinal:!d}}function Vt(e,s=4){return Array.from({length:Math.max(1,s)+1},(n,o)=>z(e,-7*o))}function Ht(e,s){var D;const n={itemId:e.item.id,title:e.item.title,included:!1,score:null,hasData:!1,constancy:0},o=e.item.goal;if(!o||!o.enabled)return{...n,detail:"Senza obiettivo"};if(o.direction==="down"&&o.deadline)return{...n,detail:"Esito con scadenza"};const d=e.computed.consistency.dailyValues??{},y=s.map(b=>d[b]),h=y.filter(b=>typeof b=="number"&&Number.isFinite(b)).length,w=h>0,c=Math.min(1,h/s.length),g=e.item.metric.aggregation==="count"||e.item.metric.groupBy==="week"||((D=e.item.source)==null?void 0:D.type)==="toc"&&e.item.source.tocMode==="completed_count",_=b=>Math.max(0,Math.min(100,Math.round(b)));if(o.direction==="range"){const b=o.targetMin,j=o.targetMax;if(b===void 0||j===void 0)return{...n,hasData:w,detail:"Range non configurato"};const p=y.filter(f=>typeof f=="number"&&f>=b&&f<=j).length;return{...n,included:!0,score:_(p/s.length*100),hasData:w,constancy:c,detail:`${p}/${s.length}g nel range`}}const m=o.target;if(m===void 0||!Number.isFinite(m))return{...n,hasData:w,detail:"Target non configurato"};if(g&&m>0){const b=y.reduce((j,p)=>j+(typeof p=="number"&&Number.isFinite(p)?p:0),0);return{...n,included:!0,score:_(b/m*100),hasData:w,constancy:Math.min(1,h/m),detail:`${b}/${m}${e.item.metric.unit?` ${e.item.metric.unit}`:""}`}}const v=y.filter(b=>typeof b=="number"&&(o.direction==="up"?b>=m:b<=m)).length;return{...n,included:!0,score:_(v/s.length*100),hasData:w,constancy:c,detail:`${v}/${s.length}g ${o.direction==="up"?"≥":"≤"} ${m}`}}function Kt(e,s,n){return n?s<50?{status:"insufficient_data",gradeLabel:"Dati insufficienti",tone:"off_track"}:e>=80?{status:"ok",gradeLabel:"In traiettoria",tone:"on_track"}:e>=60?{status:"warning",gradeLabel:"In rallentamento",tone:"slowing"}:{status:"off_track",gradeLabel:"Fuori traiettoria",tone:"off_track"}:{status:"insufficient_data",gradeLabel:"Nessun obiettivo attivo",tone:"neutral"}}function Le(e,s,n){const o=z(s,6),d=zt(s),{isoYear:y,isoWeek:h}=$t(s),w=e.map(f=>Ht(f,d)),c=w.filter(f=>f.included),g=w.length-c.length,_=c.length>0?1/c.length:0,m=c.length>0?Math.round(c.filter(f=>f.hasData).length/c.length*100):0,v=c.length>0?Math.round(c.reduce((f,C)=>f+C.constancy,0)/c.length*100):0,D=c.reduce((f,C)=>f+(C.score??0),0)*_,b=1-Be+Be*(v/100),j=Math.max(0,Math.min(100,Math.round(D*b))),p=Kt(j,m,c.length>0);return{weekStartIso:s,weekEndIso:o,isoYear:y,isoWeek:h,score:j,...p,deltaVsPrevWeek:null,coveragePct:m,constancyPct:v,components:c.map(f=>({itemId:f.itemId,title:f.title,score:f.score,weight:Number(_.toFixed(4)),detail:f.detail,hasData:f.hasData})),excludedCount:g,isFinal:n,version:Ft}}function he(e,s,n=!0){const o=Le(e,s,n),d=z(s,-7),y=Le(e,d,!0);return o.deltaVsPrevWeek=o.score-y.score,o}const Ue="weekly_performance_scores",qe=10*6e4,Ut=4;let W=0,Te=!1,Re=Promise.resolve();function Ye(){Te||typeof window>"u"||(Te=!0,window.addEventListener(mt,()=>{W=0}))}function Ge(e){if(typeof window<"u"&&"requestIdleCallback"in window){const s=window.requestIdleCallback;if(typeof s=="function"){s(e,{timeout:2500});return}}setTimeout(e,180)}function Je(e){Re=Re.then(e,e).catch(()=>{})}function Fe(e){return e.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}function ae(e,s){if(s&&s.length>1){const n=s.map(Fe).filter(Boolean).join("__");if(n)return n}return Fe(e)||"home"}function qt(e,s,n=new Date().toISOString()){return{dashboard_key:s,week_start:e.weekStartIso,week_end:e.weekEndIso,iso_year:e.isoYear,iso_week:e.isoWeek,score:e.score,grade_label:e.gradeLabel,status:e.status,delta_vs_prev_week:e.deltaVsPrevWeek,coverage_pct:e.coveragePct,components:e.components,excluded_count:e.excludedCount,is_final:e.isFinal,source_config_hash:e.version,computed_at:n}}function Yt(e,s){return e?e.week_end===s.week_end&&e.iso_year===s.iso_year&&e.iso_week===s.iso_week&&e.score===s.score&&e.grade_label===s.grade_label&&e.status===s.status&&e.delta_vs_prev_week===s.delta_vs_prev_week&&e.coverage_pct===s.coverage_pct&&e.excluded_count===s.excluded_count&&e.is_final===s.is_final&&e.source_config_hash===s.source_config_hash&&JSON.stringify(e.components??[])===JSON.stringify(s.components??[]):!1}function Oe(e){if(e.type==="toc"){const n=e.databaseId.trim();return n?`toc::${n}::${e.tocMode}`:""}const s=e.table.trim();return s?`supa::${s}`:""}function Gt(e){return e.type==="toc"?!e.databaseId.trim():!e.table.trim()||!e.dateColumn.trim()}async function Ze(e){if(Date.now()<W)return null;const s=await gt(e,Ue,{limit:1e3,offset:0});if(s.error)return/non trovata|unknown table|404/i.test(s.error)&&(W=Date.now()+qe),null;const n=new Map;for(const o of s.rows){if(typeof o.dashboard_key!="string"||typeof o.week_start!="string")continue;let d=n.get(o.dashboard_key);d||(d=new Map,n.set(o.dashboard_key,d)),d.set(o.week_start,o)}return n}async function Qe(e,s,n,o,d,y){if(Date.now()<W||s.some(h=>!!h.sourceRes.error))return!1;for(const h of Vt(o,Ut)){const w=he(s,h,h===o?d:!0),c=qt(w,n);if(Yt(y==null?void 0:y.get(h),c))continue;const g=await ft(e,Ue,c,{onConflict:"dashboard_key,week_start",timeoutMs:5e3});if(g.missingTable)return W=Date.now()+qe,!1;if(!g.ok)return!1}return!0}function Jt(e,s,n,o){Ye(),!(e.length===0||Date.now()<W)&&(e.some(d=>!!d.sourceRes.error)||Ge(()=>{Je(async()=>{if(Date.now()<W)return;const d=ze();if(!d||!d.url||!d.anonKey||Ve(d.anonKey)==="secret")return;const y=await Ze(d);y&&await Qe(d,e,s,n,o,y.get(s))})}))}function Zt(e,s,n,o,d){Ye();const y=e.filter(h=>h.dashboardKey!==d);y.length===0||Date.now()<W||Ge(()=>{Je(async()=>{if(Date.now()<W)return;const h=ze();if(!h||!h.url||!h.anonKey||Ve(h.anonKey)==="secret")return;const w=await Ze(h);if(w)for(const c of y){if(Date.now()<W)return;let g="";try{g=await s(c.openPath)}catch{continue}const _=He(g),m=[];for(const p of _)p.parsed.ok&&m.push(...p.parsed.config.items);if(m.length===0)continue;const v=new Map;for(const p of m){const f=Oe(p.source);f&&!Gt(p.source)&&!v.has(f)&&v.set(f,p.source)}const D=new Map;await Promise.all(Array.from(v.entries()).map(async([p,f])=>{const C=await ht(f);D.set(p,C)}));let b=!1;const j=[];for(const p of m){const f=Oe(p.source),C=f?D.get(f):void 0;if(C){if(C.error){b=!0;break}j.push({item:p,computed:pt(C.rows,p,p.metric.range),sourceRes:C})}}b||j.length===0||await Qe(h,j,c.dashboardKey,n,o,w.get(c.dashboardKey))}})})}const Xe="brain_dashboard_date_prefs_v2",Qt=[{value:"month",label:"Mese"},{value:"total",label:"Totale"}];function Xt(){const e={mode:"total",compareMode:"none"};if(typeof window>"u")return e;try{const s=window.localStorage.getItem(Ke(Xe));if(!s)return e;const n=JSON.parse(s),o=n.mode==="month"||n.mode==="total"?n.mode:e.mode,d=n.compareMode==="none"||n.compareMode==="prev"||n.compareMode==="yoy"?n.compareMode:e.compareMode;return{mode:o,compareMode:d}}catch{return e}}function ea(e){const s=He(e),n=At(e),o=e.length-n.body.length,d=[],y=e.split(/\r?\n/);let h=0,w=!1;for(const g of y){const _=g.trim();if(/^(`{3,}|~{3,})/.test(_))w=!w;else if(!w&&h>=o){const m=/^##\s+(.+)$/.exec(_);m&&d.push({offset:h,title:m[1].trim()})}h+=g.length+1}const c=[];for(const g of s){let _=null;for(const v of d)if(v.offset<=g.fromOffset)_=v.title;else break;const m=c[c.length-1];m&&m.heading===_?m.blocks.push(g):c.push({heading:_,blocks:[g]})}return c.map(g=>{const _=[];let m=0;for(;m<g.blocks.length;){const v=g.blocks[m],D=g.blocks[m+1],b=v.parsed.ok&&v.parsed.config.columns===1&&v.parsed.config.items.length===1,j=D!==void 0&&D.parsed.ok&&D.parsed.config.columns===1&&D.parsed.config.items.length===1;b&&j&&D?(_.push({kind:"pair",left:v,right:D}),m+=2):(_.push({kind:"single",block:v}),m+=1)}return{heading:g.heading,rows:_}})}function $e(e,s){const n=s.trim().toLowerCase(),o=n==="_dashboards/obiettivi 2027/_index.md"?"_dashboards/obiettivi/_index.md":n==="obiettivi 2027"?"obiettivi":null,d=y=>{const h=(w,c)=>{for(const g of w){const _=[...c,g];if(g.openPath.toLowerCase()===y||g.managePath.toLowerCase()===y||g.name.toLowerCase()===y)return{node:g,trail:_};const m=h(g.children,_);if(m)return m}return null};return h(e,[])};return d(n)??(o?d(o):null)}function aa({entries:e,pages:s,initialNodePath:n,hasCalendarNotification:o=!1,aiNavStatus:d="idle",sidebarOpen:y=!0,onToggleSidebar:h,mobileSidebarOpen:w,onCloseMobileSidebar:c,onNavigateNodeUrl:g,onOpenNotePage:_,onSwitchToNotes:m,onSwitchToCalendar:v,onSwitchToFinance:D,onSwitchToAi:b,onOpenSettings:j}){var Me;const p=w!==void 0,f=p?!!w:y,[C,V]=u.useState(!1),T=u.useRef(null),se=p?!!w:f||C,{getWidth:et,setSectionWidth:ye}=yt(),_e=et("dashboard","left"),M=u.useMemo(()=>e.some(i=>i.type==="file"&&i.path.toLowerCase().startsWith("_dashboards/"))?Ie(e,s):Ie(Lt,Tt),[e,s]),tt=((Me=M[0])==null?void 0:Me.openPath)??$,[be,we]=u.useState(()=>n||tt);u.useEffect(()=>{if(!n)return;const a=$e(M,n);a&&we(a.node.openPath)},[n,M]);const k=u.useMemo(()=>$e(M,be)??(M[0]?{node:M[0],trail:[M[0]]}:null),[M,be]),[at,st]=u.useState({}),G=u.useRef(new Map),N=(k==null?void 0:k.node.openPath)??$,[ke,ne]=u.useState(()=>L[N]??""),[ve,J]=u.useState(!1),[H,nt]=u.useState(0),[Z,oe]=u.useState({}),[xe,ie]=u.useState({}),De=u.useRef(-1),je=u.useMemo(()=>Xt(),[]),[I,ot]=u.useState(je.mode),[F,it]=u.useState(je.compareMode);u.useEffect(()=>{if(!(typeof window>"u"))try{window.localStorage.setItem(Ke(Xe),JSON.stringify({mode:I,compareMode:F}))}catch{}},[I,F]);const O=u.useMemo(()=>I!=="month"?null:_t("month",0,"","",null),[I]),K=u.useMemo(()=>I!=="month"||F==="none"||!O?null:bt(O,F),[I,O,F]),Ce=u.useMemo(()=>e.some(a=>a.type==="file"&&a.path.toLowerCase()===N.toLowerCase()),[e,N]);u.useEffect(()=>{let a=!1;oe({}),ie({});const i=G.current.get(N)??L[N]??"";if(i?(ne(i),J(!1)):J(!0),!(!Ce&&L[N]))return Pe.getFile(N).then(l=>{a||(G.current.set(N,l.content),ne(r=>r===l.content?r:l.content),J(!1))}).catch(()=>{if(a)return;const l=i||L[N]||L[$];ne(l),J(!1)}),()=>{a=!0}},[N,Ce,H]);const re=u.useCallback(a=>{we(a.openPath),g==null||g(a.openPath),p&&(c==null||c())},[p,c,g]),le=u.useCallback((a,i,l)=>{l&&!l.settled||(oe(r=>({...r,[a]:i})),ie(r=>({...r,[a]:!!(l!=null&&l.hasError)})))},[]),ce=u.useMemo(()=>ea(ke),[ke]),Se=u.useMemo(()=>ce.reduce((a,i)=>a+i.rows.reduce((l,r)=>l+(r.kind==="pair"?2:1),0),0),[ce]),B=!ve&&Se>0&&Object.keys(Z).length>=Se,Q=u.useMemo(()=>Object.values(xe).some(Boolean),[xe]),E=u.useMemo(()=>{const a=Object.keys(Z).map(Number).sort((l,r)=>l-r),i=[];for(const l of a){const r=Z[l];r&&i.push(...r)}return i},[Z]),A=u.useMemo(()=>{const a=te(),i=he(E,a.weekStartIso,a.isFinal),l=i.components.map(x=>`${x.title}: ${x.detail}${x.score!==null?` (${x.score})`:""}`).join(" · "),r=!B||E.length===0;return{verdictLabel:r?"In caricamento":i.gradeLabel,tone:i.tone,score:r?null:i.score,weekLabel:`Sett. ${i.isoWeek}`,delta:i.deltaVsPrevWeek,isFinal:i.isFinal,summaryText:r?"Lettura indicatori dalle fonti collegate in corso…":l?`${l} · Costanza dati ${i.constancyPct}%`:"Nessun obiettivo abitudinario settimanale attivo."}},[E,B]),U=u.useMemo(()=>{if(!B||E.length===0)return[];const a=te(),i=Date.parse(`${a.weekStartIso}T12:00:00Z`);if(Number.isNaN(i))return[];const l=[];for(let r=7;r>=0;r--){const x=i-r*7*864e5,S=new Date(x),P=`${S.getUTCFullYear()}-${String(S.getUTCMonth()+1).padStart(2,"0")}-${String(S.getUTCDate()).padStart(2,"0")}`,R=he(E,P,r>0||a.isFinal);R.score!==null&&l.push(R.score)}return l},[E,B]),q=u.useMemo(()=>{const a=[],i=(r,x)=>{for(const S of r){const P=[...x,S.name];a.push({name:S.name,trailNames:P,openPath:S.openPath}),S.children.length>0&&i(S.children,P)}};i(M,[]);const l=new Map;for(const r of a){const x=ae(r.name);l.set(x,(l.get(x)??0)+1)}return a.map(r=>{const x=ae(r.name);return{dashboardKey:(l.get(x)??0)>1?ae(r.name,r.trailNames):x,openPath:r.openPath}})},[M]),X=u.useMemo(()=>{const a=q.find(i=>i.openPath.toLowerCase()===N.toLowerCase());return a?a.dashboardKey:ae((k==null?void 0:k.node.name)??"Vita privata")},[q,N,k==null?void 0:k.node.name]),Ne=u.useCallback(async a=>{const i=G.current.get(a);if(i)return i;if(!e.some(r=>r.type==="file"&&r.path.toLowerCase()===a.toLowerCase())&&L[a])return L[a];try{const r=await Pe.getFile(a);return G.current.set(a,r.content),r.content}catch{return L[a]??""}},[e]);u.useEffect(()=>{if(!B||Q||E.length===0)return;const a=te();Jt(E,X,a.weekStartIso,a.isFinal)},[E,X,B,Q]),u.useEffect(()=>{if(!B||q.length===0||De.current===H)return;De.current=H;const a=te();Zt(q,Ne,a.weekStartIso,a.isFinal,Q?void 0:X)},[B,q,Ne,H,X,Q]);const rt=()=>{It(),oe({}),ie({}),nt(a=>a+1)},Ae=(a,i=0)=>a.map(l=>{const r=l.children.length>0,x=at[l.key]??!0,S=(k==null?void 0:k.node.openPath.toLowerCase())===l.openPath.toLowerCase();return t.jsxs("div",{children:[t.jsxs("button",{type:"button",className:`dash-node-row${S?" is-active":""}`,style:{paddingLeft:`${8+i*14}px`},onClick:()=>re(l),children:[r?t.jsx("span",{className:"dash-node-chevron",onClick:P=>{P.stopPropagation(),st(R=>({...R,[l.key]:!x}))},children:x?t.jsx(Mt,{size:13}):t.jsx(Ee,{size:13})}):t.jsx("span",{className:"dash-node-chevron-spacer"}),t.jsx("span",{className:"dash-node-title",children:l.name})]}),r&&x&&t.jsx("div",{className:"dash-node-children",children:Ae(l.children,i+1)})]},l.key)}),de=u.useCallback(()=>{},[]),ue=u.useCallback(()=>{},[]);return t.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[p&&se&&t.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>c==null?void 0:c(),"aria-hidden":"true"}),se&&t.jsxs("div",{className:`sidebar-fade-wrap ${!p&&!f&&C?"is-hover-overlay":""}`,style:{display:"flex",height:"100%",flexShrink:0,position:"relative"},onMouseEnter:()=>{T.current&&(clearTimeout(T.current),T.current=null)},onMouseLeave:()=>{!f&&C&&(T.current&&clearTimeout(T.current),V(!1))},children:[t.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",style:{width:p?void 0:_e,position:p?void 0:"relative"},children:[t.jsx("div",{className:"dash-sidebar-top",children:t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>{V(!1),p?c==null||c():h==null||h()},title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:t.jsx(We,{size:16})})}),t.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),t.jsx("div",{className:"dash-sidebar-scroll",ref:a=>{if(!a)return;const i=()=>{a.classList.toggle("has-top-fade",a.scrollTop>2),a.classList.toggle("has-bottom-fade",a.scrollTop+a.clientHeight<a.scrollHeight-2)};i(),a.__dashFadeBound||(a.__dashFadeBound=!0,a.addEventListener("scroll",i,{passive:!0}),typeof ResizeObserver<"u"&&new ResizeObserver(i).observe(a))},children:t.jsx("div",{className:"dash-node-list",children:Ae(M)})}),t.jsx("div",{className:"sidebar-footer-settings-bar",children:t.jsx("button",{type:"button",className:"sidebar-action-btn sidebar-settings-gear-btn",onClick:()=>{c==null||c(),V(!1),j()},title:"Impostazioni","aria-label":"Impostazioni",children:t.jsx(wt,{size:15})})})]}),!p&&t.jsx(kt,{section:"dashboard",side:"left",currentWidth:_e,onChangeWidth:a=>ye("dashboard","left",a),onResetWidth:()=>ye("dashboard","left",void 0)})]}),t.jsxs("div",{className:"dash-main-shell",children:[t.jsxs("header",{className:"dash-topbar",children:[t.jsxs("div",{className:"dash-topbar-left",children:[!se&&t.jsx("button",{type:"button",className:"dash-icon-btn dash-sidebar-toggle-btn",onMouseEnter:()=>{!p&&!f&&(T.current&&clearTimeout(T.current),V(!0))},onClick:()=>{V(!1),h==null||h()},title:"Apri barra laterale","aria-label":"Apri barra laterale",children:t.jsx(We,{size:16})}),t.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:k==null?void 0:k.trail.map((a,i)=>{const l=i===k.trail.length-1;return t.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[i>0&&t.jsx("span",{"aria-hidden":"true",children:"/"}),l?t.jsx("span",{className:"dash-breadcrumb-current",children:a.name}):t.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>re(a),children:a.name})]},a.key)})})]}),t.jsxs("div",{className:"dash-topbar-right",children:[t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:rt,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:t.jsx(vt,{size:14})}),t.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[m&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:m,title:"Note (Alt+1)","aria-label":"Note",children:[t.jsx(xt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Note"})]}),v&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:v,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[t.jsx(Dt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Calendario"}),o&&t.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[t.jsx(jt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),D&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:D,title:"Finance (Alt+5)","aria-label":"Finance",children:[t.jsx(Ct,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Finance"})]}),b&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:b,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[t.jsx(St,{size:14}),t.jsx("span",{className:"section-chip-label",children:"AI"}),t.jsx(Nt,{status:d})]})]})]})]}),t.jsx("div",{className:"dash-scroll-canvas",children:t.jsxs("div",{className:"dash-container",children:[t.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[t.jsxs("div",{className:"dash-pulse-top",children:[t.jsxs("div",{className:"dash-pulse-title-group",children:[t.jsx("h1",{className:"dash-pulse-title",children:(k==null?void 0:k.node.name)??"Vita privata"}),t.jsxs("span",{className:`dash-pulse-verdict is-${A.tone.replace("_","-")}`,children:[t.jsx("span",{className:"dash-pulse-verdict-dot","aria-hidden":"true"}),A.verdictLabel]})]}),A.score!==null&&t.jsxs("div",{className:"dash-pulse-score-right",children:[U.length>=2&&(()=>{const r=Math.min(...U,0),x=Math.max(...U,100),S=Math.max(1,x-r),P=U.map((lt,ct)=>{const dt=2+ct/Math.max(1,U.length-1)*50,ut=2+(1-(lt-r)/S)*16;return`${dt.toFixed(1)},${ut.toFixed(1)}`}),R=P[P.length-1].split(",");return t.jsxs("svg",{className:"dash-pulse-mini-spark",viewBox:"0 0 54 20",width:54,height:20,"aria-hidden":"true",children:[t.jsx("polyline",{fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",points:P.join(" ")}),t.jsx("circle",{cx:R[0],cy:R[1],r:"2",fill:"currentColor"})]})})(),t.jsxs("div",{className:"dash-pulse-score-block",title:`Voto settimanale ${A.weekLabel} · ${A.summaryText}`,children:[t.jsx("span",{className:"dash-pulse-score-num","aria-label":`Voto settimanale ${A.weekLabel}: ${A.score} su 100`,children:A.score}),t.jsxs("span",{className:"dash-pulse-score-meta",children:[A.weekLabel,A.delta!==null?` · ${A.delta>0?"+":""}${A.delta}`:""]})]})]})]}),t.jsx("p",{className:"dash-pulse-summary",children:A.summaryText})]}),t.jsxs("div",{className:"dash-filters-bar",role:"region","aria-label":"Filtri temporali dashboard",children:[t.jsx("div",{className:"dash-preset-pills",role:"group","aria-label":"Finestra temporale",children:Qt.map(a=>t.jsx("button",{type:"button",className:I===a.value?"is-active":"",onClick:()=>ot(a.value),children:a.label},a.value))}),I==="month"&&t.jsxs("select",{className:"dash-compare-select",value:F,onChange:a=>it(a.target.value),"aria-label":"Modalità di confronto",title:K?`Confronto: ${K.label}`:"Seleziona confronto",children:[t.jsx("option",{value:"none",children:"Confronto: nessuno"}),t.jsx("option",{value:"prev",children:"vs periodo prec."}),t.jsx("option",{value:"yoy",children:"vs anno prec."})]})]}),k&&k.node.children.length>0&&t.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:k.node.children.map(a=>t.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>re(a),children:[t.jsx("span",{children:a.name}),t.jsx(Ee,{size:13})]},a.key))}),ve?t.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):ce.map((a,i)=>t.jsxs("section",{className:"dash-section",children:[a.heading&&t.jsx("h2",{className:"dash-section-heading",children:a.heading}),a.rows.map((l,r)=>l.kind==="pair"?t.jsxs("div",{className:"dash-blocks-pair",children:[t.jsx(me,{block:l.left,readOnly:!0,hideCardRangePills:!0,windowScope:I,externalDateWindow:O,externalComparisonWindow:K,onUpdateConfig:de,onDeleteBlock:ue,onOpenPage:_,onMetricsEvaluated:le}),t.jsx(me,{block:l.right,readOnly:!0,hideCardRangePills:!0,windowScope:I,externalDateWindow:O,externalComparisonWindow:K,onUpdateConfig:de,onDeleteBlock:ue,onOpenPage:_,onMetricsEvaluated:le})]},`row-${r}`):t.jsx("div",{className:"dash-blocks-single",children:t.jsx(me,{block:l.block,readOnly:!0,hideCardRangePills:!0,windowScope:I,externalDateWindow:O,externalComparisonWindow:K,onUpdateConfig:de,onDeleteBlock:ue,onOpenPage:_,onMetricsEvaluated:le})},`row-${r}`))]},`sec-${N}-${i}-${H}`))]})})]})]})}export{aa as DashboardWorkspace};
