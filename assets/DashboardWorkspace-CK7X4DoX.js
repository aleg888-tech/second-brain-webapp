import{S as mt,g as ze,a as Ve,bz as He,bA as ht,bB as pt,bC as gt,s as ft,r as u,a9 as yt,bD as Ie,aa as Ke,bE as _t,bF as bt,a6 as Pe,j as t,av as We,ax as wt,ay as kt,R as vt,n as xt,k as Dt,m as jt,aB as Ct,e as St,aC as Nt,h as Ee,bG as me,bH as At,C as Mt,bI as It}from"./index-C9CV3GHh.js";const O="_dashboards/Vita privata/_index.md",pe="_dashboards/Lavoro/_index.md",ge="_dashboards/Standard e Identita/_index.md",fe="_dashboards/Obiettivi/_index.md",Pt=`---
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
`,L={[O]:Pt,[pe]:Wt,[ge]:Et,[fe]:Bt},q=e=>({path:e,type:"dir",size:0,mtimeMs:0,archived:!1}),ee=e=>({path:e,type:"file",size:0,mtimeMs:0,archived:!1}),Lt=[q("_dashboards"),q("_dashboards/Vita privata"),ee(O),q("_dashboards/Lavoro"),ee(pe),q("_dashboards/Standard e Identita"),ee(ge),q("_dashboards/Obiettivi"),ee(fe)],Tt=[{id:"p_dash_vita_privata",path:O,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:pe,titolo:"Lavoro",icona:null,copertina:null,tipo:null},{id:"p_dash_standard_identita",path:ge,titolo:"Standard & Identità",icona:null,copertina:null,tipo:null},{id:"p_dash_obiettivi",path:fe,titolo:"Obiettivi",icona:null,copertina:null,tipo:null}],Rt=864e5,Ft="weekly-v2",Be=.4;function $t(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function z(e,a){const s=new Date(`${e}T12:00:00Z`);return s.setUTCDate(s.getUTCDate()+a),s.toISOString().slice(0,10)}function Ot(e){const a=new Date(`${e}T12:00:00Z`),s=(a.getUTCDay()+6)%7;a.setUTCDate(a.getUTCDate()-s+3);const o=a.getUTCFullYear(),d=Date.UTC(o,0,1),y=Math.ceil((a.getTime()-d)/Rt/7+.5);return{isoYear:o,isoWeek:y}}function zt(e){return Array.from({length:7},(a,s)=>z(e,s))}function te(e=new Date){const a=$t(e),s=e.getDay(),o=(s+6)%7,d=s===0,y=z(a,d?-6:-(o+7));return{weekStartIso:y,weekEndIso:z(y,6),isFinal:!d}}function Vt(e,a=4){return Array.from({length:Math.max(1,a)+1},(s,o)=>z(e,-7*o))}function Ht(e,a){var D;const s={itemId:e.item.id,title:e.item.title,included:!1,score:null,hasData:!1,constancy:0},o=e.item.goal;if(!o||!o.enabled)return{...s,detail:"Senza obiettivo"};if(o.direction==="down"&&o.deadline)return{...s,detail:"Esito con scadenza"};const d=e.computed.consistency.dailyValues??{},y=a.map(b=>d[b]),h=y.filter(b=>typeof b=="number"&&Number.isFinite(b)).length,w=h>0,l=Math.min(1,h/a.length),g=e.item.metric.aggregation==="count"||e.item.metric.groupBy==="week"||((D=e.item.source)==null?void 0:D.type)==="toc"&&e.item.source.tocMode==="completed_count",_=b=>Math.max(0,Math.min(100,Math.round(b)));if(o.direction==="range"){const b=o.targetMin,j=o.targetMax;if(b===void 0||j===void 0)return{...s,hasData:w,detail:"Range non configurato"};const p=y.filter(f=>typeof f=="number"&&f>=b&&f<=j).length;return{...s,included:!0,score:_(p/a.length*100),hasData:w,constancy:l,detail:`${p}/${a.length}g nel range`}}const m=o.target;if(m===void 0||!Number.isFinite(m))return{...s,hasData:w,detail:"Target non configurato"};if(g&&m>0){const b=y.reduce((j,p)=>j+(typeof p=="number"&&Number.isFinite(p)?p:0),0);return{...s,included:!0,score:_(b/m*100),hasData:w,constancy:Math.min(1,h/m),detail:`${b}/${m}${e.item.metric.unit?` ${e.item.metric.unit}`:""}`}}const v=y.filter(b=>typeof b=="number"&&(o.direction==="up"?b>=m:b<=m)).length;return{...s,included:!0,score:_(v/a.length*100),hasData:w,constancy:l,detail:`${v}/${a.length}g ${o.direction==="up"?"≥":"≤"} ${m}`}}function Kt(e,a,s){return s?a<50?{status:"insufficient_data",gradeLabel:"Dati insufficienti",tone:"off_track"}:e>=80?{status:"ok",gradeLabel:"In traiettoria",tone:"on_track"}:e>=60?{status:"warning",gradeLabel:"In rallentamento",tone:"slowing"}:{status:"off_track",gradeLabel:"Fuori traiettoria",tone:"off_track"}:{status:"insufficient_data",gradeLabel:"Nessun obiettivo attivo",tone:"neutral"}}function Le(e,a,s){const o=z(a,6),d=zt(a),{isoYear:y,isoWeek:h}=Ot(a),w=e.map(f=>Ht(f,d)),l=w.filter(f=>f.included),g=w.length-l.length,_=l.length>0?1/l.length:0,m=l.length>0?Math.round(l.filter(f=>f.hasData).length/l.length*100):0,v=l.length>0?Math.round(l.reduce((f,C)=>f+C.constancy,0)/l.length*100):0,D=l.reduce((f,C)=>f+(C.score??0),0)*_,b=1-Be+Be*(v/100),j=Math.max(0,Math.min(100,Math.round(D*b))),p=Kt(j,m,l.length>0);return{weekStartIso:a,weekEndIso:o,isoYear:y,isoWeek:h,score:j,...p,deltaVsPrevWeek:null,coveragePct:m,constancyPct:v,components:l.map(f=>({itemId:f.itemId,title:f.title,score:f.score,weight:Number(_.toFixed(4)),detail:f.detail,hasData:f.hasData})),excludedCount:g,isFinal:s,version:Ft}}function he(e,a,s=!0){const o=Le(e,a,s),d=z(a,-7),y=Le(e,d,!0);return o.deltaVsPrevWeek=o.score-y.score,o}const Ue="weekly_performance_scores",Ye=10*6e4,Ut=4;let W=0,Te=!1,Re=Promise.resolve();function qe(){Te||typeof window>"u"||(Te=!0,window.addEventListener(mt,()=>{W=0}))}function Ge(e){if(typeof window<"u"&&"requestIdleCallback"in window){const a=window.requestIdleCallback;if(typeof a=="function"){a(e,{timeout:2500});return}}setTimeout(e,180)}function Je(e){Re=Re.then(e,e).catch(()=>{})}function Fe(e){return e.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}function ae(e,a){if(a&&a.length>1){const s=a.map(Fe).filter(Boolean).join("__");if(s)return s}return Fe(e)||"home"}function Yt(e,a,s=new Date().toISOString()){return{dashboard_key:a,week_start:e.weekStartIso,week_end:e.weekEndIso,iso_year:e.isoYear,iso_week:e.isoWeek,score:e.score,grade_label:e.gradeLabel,status:e.status,delta_vs_prev_week:e.deltaVsPrevWeek,coverage_pct:e.coveragePct,components:e.components,excluded_count:e.excludedCount,is_final:e.isFinal,source_config_hash:e.version,computed_at:s}}function qt(e,a){return e?e.week_end===a.week_end&&e.iso_year===a.iso_year&&e.iso_week===a.iso_week&&e.score===a.score&&e.grade_label===a.grade_label&&e.status===a.status&&e.delta_vs_prev_week===a.delta_vs_prev_week&&e.coverage_pct===a.coverage_pct&&e.excluded_count===a.excluded_count&&e.is_final===a.is_final&&e.source_config_hash===a.source_config_hash&&JSON.stringify(e.components??[])===JSON.stringify(a.components??[]):!1}function $e(e){if(e.type==="toc"){const s=e.databaseId.trim();return s?`toc::${s}::${e.tocMode}`:""}const a=e.table.trim();return a?`supa::${a}`:""}function Gt(e){return e.type==="toc"?!e.databaseId.trim():!e.table.trim()||!e.dateColumn.trim()}async function Ze(e){if(Date.now()<W)return null;const a=await gt(e,Ue,{limit:1e3,offset:0});if(a.error)return/non trovata|unknown table|404/i.test(a.error)&&(W=Date.now()+Ye),null;const s=new Map;for(const o of a.rows){if(typeof o.dashboard_key!="string"||typeof o.week_start!="string")continue;let d=s.get(o.dashboard_key);d||(d=new Map,s.set(o.dashboard_key,d)),d.set(o.week_start,o)}return s}async function Qe(e,a,s,o,d,y){if(Date.now()<W||a.some(h=>!!h.sourceRes.error))return!1;for(const h of Vt(o,Ut)){const w=he(a,h,h===o?d:!0),l=Yt(w,s);if(qt(y==null?void 0:y.get(h),l))continue;const g=await ft(e,Ue,l,{onConflict:"dashboard_key,week_start",timeoutMs:5e3});if(g.missingTable)return W=Date.now()+Ye,!1;if(!g.ok)return!1}return!0}function Jt(e,a,s,o){qe(),!(e.length===0||Date.now()<W)&&(e.some(d=>!!d.sourceRes.error)||Ge(()=>{Je(async()=>{if(Date.now()<W)return;const d=ze();if(!d||!d.url||!d.anonKey||Ve(d.anonKey)==="secret")return;const y=await Ze(d);y&&await Qe(d,e,a,s,o,y.get(a))})}))}function Zt(e,a,s,o,d){qe();const y=e.filter(h=>h.dashboardKey!==d);y.length===0||Date.now()<W||Ge(()=>{Je(async()=>{if(Date.now()<W)return;const h=ze();if(!h||!h.url||!h.anonKey||Ve(h.anonKey)==="secret")return;const w=await Ze(h);if(w)for(const l of y){if(Date.now()<W)return;let g="";try{g=await a(l.openPath)}catch{continue}const _=He(g),m=[];for(const p of _)p.parsed.ok&&m.push(...p.parsed.config.items);if(m.length===0)continue;const v=new Map;for(const p of m){const f=$e(p.source);f&&!Gt(p.source)&&!v.has(f)&&v.set(f,p.source)}const D=new Map;await Promise.all(Array.from(v.entries()).map(async([p,f])=>{const C=await ht(f);D.set(p,C)}));let b=!1;const j=[];for(const p of m){const f=$e(p.source),C=f?D.get(f):void 0;if(C){if(C.error){b=!0;break}j.push({item:p,computed:pt(C.rows,p,p.metric.range),sourceRes:C})}}b||j.length===0||await Qe(h,j,l.dashboardKey,s,o,w.get(l.dashboardKey))}})})}const Xe="brain_dashboard_date_prefs_v2",Qt=[{value:"month",label:"Mese"},{value:"total",label:"Totale"}];function Xt(){const e={mode:"total",compareMode:"none"};if(typeof window>"u")return e;try{const a=window.localStorage.getItem(Ke(Xe));if(!a)return e;const s=JSON.parse(a),o=s.mode==="month"||s.mode==="total"?s.mode:e.mode,d=s.compareMode==="none"||s.compareMode==="prev"||s.compareMode==="yoy"?s.compareMode:e.compareMode;return{mode:o,compareMode:d}}catch{return e}}function ea(e){const a=He(e),s=At(e),o=e.length-s.body.length,d=[],y=e.split(/\r?\n/);let h=0,w=!1;for(const g of y){const _=g.trim();if(/^(`{3,}|~{3,})/.test(_))w=!w;else if(!w&&h>=o){const m=/^##\s+(.+)$/.exec(_);m&&d.push({offset:h,title:m[1].trim()})}h+=g.length+1}const l=[];for(const g of a){let _=null;for(const v of d)if(v.offset<=g.fromOffset)_=v.title;else break;const m=l[l.length-1];m&&m.heading===_?m.blocks.push(g):l.push({heading:_,blocks:[g]})}return l.map(g=>{const _=[];let m=0;for(;m<g.blocks.length;){const v=g.blocks[m],D=g.blocks[m+1],b=v.parsed.ok&&v.parsed.config.columns===1&&v.parsed.config.items.length===1,j=D!==void 0&&D.parsed.ok&&D.parsed.config.columns===1&&D.parsed.config.items.length===1;b&&j&&D?(_.push({kind:"pair",left:v,right:D}),m+=2):(_.push({kind:"single",block:v}),m+=1)}return{heading:g.heading,rows:_}})}function Oe(e,a){const s=a.trim().toLowerCase(),o=s==="_dashboards/obiettivi 2027/_index.md"?"_dashboards/obiettivi/_index.md":s==="obiettivi 2027"?"obiettivi":null,d=y=>{const h=(w,l)=>{for(const g of w){const _=[...l,g];if(g.openPath.toLowerCase()===y||g.managePath.toLowerCase()===y||g.name.toLowerCase()===y)return{node:g,trail:_};const m=h(g.children,_);if(m)return m}return null};return h(e,[])};return d(s)??(o?d(o):null)}function aa({entries:e,pages:a,initialNodePath:s,hasCalendarNotification:o=!1,aiNavStatus:d="idle",sidebarOpen:y=!0,onToggleSidebar:h,mobileSidebarOpen:w,onCloseMobileSidebar:l,onNavigateNodeUrl:g,onOpenNotePage:_,onSwitchToNotes:m,onSwitchToCalendar:v,onSwitchToFinance:D,onSwitchToAi:b,onOpenSettings:j}){var Me;const p=w!==void 0,f=p?!!w:y,[C,V]=u.useState(!1),T=u.useRef(null),ne=p?!!w:f||C,{getWidth:et,setSectionWidth:ye}=yt(),_e=et("dashboard","left"),M=u.useMemo(()=>e.some(c=>c.type==="file"&&c.path.toLowerCase().startsWith("_dashboards/"))?Ie(e,a):Ie(Lt,Tt),[e,a]),tt=((Me=M[0])==null?void 0:Me.openPath)??O,[be,we]=u.useState(()=>s||tt);u.useEffect(()=>{if(!s)return;const n=Oe(M,s);n&&we(n.node.openPath)},[s,M]);const k=u.useMemo(()=>Oe(M,be)??(M[0]?{node:M[0],trail:[M[0]]}:null),[M,be]),[at,nt]=u.useState({}),G=u.useRef(new Map),N=(k==null?void 0:k.node.openPath)??O,[ke,se]=u.useState(()=>L[N]??""),[ve,J]=u.useState(!1),[H,st]=u.useState(0),[Z,oe]=u.useState({}),[xe,ie]=u.useState({}),De=u.useRef(-1),je=u.useMemo(()=>Xt(),[]),[I,ot]=u.useState(je.mode),[F,it]=u.useState(je.compareMode);u.useEffect(()=>{if(!(typeof window>"u"))try{window.localStorage.setItem(Ke(Xe),JSON.stringify({mode:I,compareMode:F}))}catch{}},[I,F]);const $=u.useMemo(()=>I!=="month"?null:_t("month",0,"","",null),[I]),K=u.useMemo(()=>I!=="month"||F==="none"||!$?null:bt($,F),[I,$,F]),Ce=u.useMemo(()=>e.some(n=>n.type==="file"&&n.path.toLowerCase()===N.toLowerCase()),[e,N]);u.useEffect(()=>{let n=!1;oe({}),ie({});const c=G.current.get(N)??L[N]??"";if(c?(se(c),J(!1)):J(!0),!(!Ce&&L[N]))return Pe.getFile(N).then(r=>{n||(G.current.set(N,r.content),se(i=>i===r.content?i:r.content),J(!1))}).catch(()=>{if(n)return;const r=c||L[N]||L[O];se(r),J(!1)}),()=>{n=!0}},[N,Ce,H]);const re=u.useCallback(n=>{we(n.openPath),g==null||g(n.openPath),p&&(l==null||l())},[p,l,g]),le=u.useCallback((n,c,r)=>{r&&!r.settled||(oe(i=>({...i,[n]:c})),ie(i=>({...i,[n]:!!(r!=null&&r.hasError)})))},[]),ce=u.useMemo(()=>ea(ke),[ke]),Se=u.useMemo(()=>ce.reduce((n,c)=>n+c.rows.reduce((r,i)=>r+(i.kind==="pair"?2:1),0),0),[ce]),B=!ve&&Se>0&&Object.keys(Z).length>=Se,Q=u.useMemo(()=>Object.values(xe).some(Boolean),[xe]),E=u.useMemo(()=>{const n=Object.keys(Z).map(Number).sort((r,i)=>r-i),c=[];for(const r of n){const i=Z[r];i&&c.push(...i)}return c},[Z]),A=u.useMemo(()=>{const n=te(),c=he(E,n.weekStartIso,n.isFinal),r=c.components.map(x=>`${x.title}: ${x.detail}${x.score!==null?` (${x.score})`:""}`).join(" · "),i=!B||E.length===0;return{verdictLabel:i?"In caricamento":c.gradeLabel,tone:c.tone,score:i?null:c.score,weekLabel:`Sett. ${c.isoWeek}`,delta:c.deltaVsPrevWeek,isFinal:c.isFinal,summaryText:i?"Lettura indicatori dalle fonti collegate in corso…":r?`${r} · Costanza dati ${c.constancyPct}%`:"Nessun obiettivo abitudinario settimanale attivo."}},[E,B]),U=u.useMemo(()=>{if(!B||E.length===0)return[];const n=te(),c=Date.parse(`${n.weekStartIso}T12:00:00Z`);if(Number.isNaN(c))return[];const r=[];for(let i=7;i>=0;i--){const x=c-i*7*864e5,S=new Date(x),P=`${S.getUTCFullYear()}-${String(S.getUTCMonth()+1).padStart(2,"0")}-${String(S.getUTCDate()).padStart(2,"0")}`,R=he(E,P,i>0||n.isFinal);R.score!==null&&r.push(R.score)}return r},[E,B]),Y=u.useMemo(()=>{const n=[],c=(i,x)=>{for(const S of i){const P=[...x,S.name];n.push({name:S.name,trailNames:P,openPath:S.openPath}),S.children.length>0&&c(S.children,P)}};c(M,[]);const r=new Map;for(const i of n){const x=ae(i.name);r.set(x,(r.get(x)??0)+1)}return n.map(i=>{const x=ae(i.name);return{dashboardKey:(r.get(x)??0)>1?ae(i.name,i.trailNames):x,openPath:i.openPath}})},[M]),X=u.useMemo(()=>{const n=Y.find(c=>c.openPath.toLowerCase()===N.toLowerCase());return n?n.dashboardKey:ae((k==null?void 0:k.node.name)??"Vita privata")},[Y,N,k==null?void 0:k.node.name]),Ne=u.useCallback(async n=>{const c=G.current.get(n);if(c)return c;if(!e.some(i=>i.type==="file"&&i.path.toLowerCase()===n.toLowerCase())&&L[n])return L[n];try{const i=await Pe.getFile(n);return G.current.set(n,i.content),i.content}catch{return L[n]??""}},[e]);u.useEffect(()=>{if(!B||Q||E.length===0)return;const n=te();Jt(E,X,n.weekStartIso,n.isFinal)},[E,X,B,Q]),u.useEffect(()=>{if(!B||Y.length===0||De.current===H)return;De.current=H;const n=te();Zt(Y,Ne,n.weekStartIso,n.isFinal,Q?void 0:X)},[B,Y,Ne,H,X,Q]);const rt=()=>{It(),oe({}),ie({}),st(n=>n+1)},Ae=(n,c=0)=>n.map(r=>{const i=r.children.length>0,x=at[r.key]??!0,S=(k==null?void 0:k.node.openPath.toLowerCase())===r.openPath.toLowerCase();return t.jsxs("div",{children:[t.jsxs("button",{type:"button",className:`dash-node-row${S?" is-active":""}`,style:{paddingLeft:`${8+c*14}px`},onClick:()=>re(r),children:[i?t.jsx("span",{className:"dash-node-chevron",onClick:P=>{P.stopPropagation(),nt(R=>({...R,[r.key]:!x}))},children:x?t.jsx(Mt,{size:13}):t.jsx(Ee,{size:13})}):t.jsx("span",{className:"dash-node-chevron-spacer"}),t.jsx("span",{className:"dash-node-title",children:r.name})]}),i&&x&&t.jsx("div",{className:"dash-node-children",children:Ae(r.children,c+1)})]},r.key)}),de=u.useCallback(()=>{},[]),ue=u.useCallback(()=>{},[]);return t.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[p&&ne&&t.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>l==null?void 0:l(),"aria-hidden":"true"}),ne&&t.jsxs("div",{className:`sidebar-fade-wrap ${!p&&!f&&C?"is-hover-overlay":""}`,style:{display:"flex",height:"100%",flexShrink:0,position:"relative"},onMouseEnter:()=>{T.current&&(clearTimeout(T.current),T.current=null)},onMouseLeave:()=>{!f&&C&&(T.current&&clearTimeout(T.current),V(!1))},children:[t.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",style:{width:p?void 0:_e,position:p?void 0:"relative"},children:[t.jsx("div",{className:"dash-sidebar-top",children:t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>{V(!1),p?l==null||l():h==null||h()},title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:t.jsx(We,{size:16})})}),t.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),t.jsx("div",{className:"dash-sidebar-scroll",children:t.jsx("div",{className:"dash-node-list",children:Ae(M)})}),t.jsx("div",{className:"sidebar-footer-settings-bar",children:t.jsx("button",{type:"button",className:"sidebar-action-btn sidebar-settings-gear-btn",onClick:()=>{l==null||l(),V(!1),j()},title:"Impostazioni","aria-label":"Impostazioni",children:t.jsx(wt,{size:15})})})]}),!p&&t.jsx(kt,{section:"dashboard",side:"left",currentWidth:_e,onChangeWidth:n=>ye("dashboard","left",n),onResetWidth:()=>ye("dashboard","left",void 0)})]}),t.jsxs("div",{className:"dash-main-shell",children:[t.jsxs("header",{className:"dash-topbar",children:[t.jsxs("div",{className:"dash-topbar-left",children:[!ne&&t.jsx("button",{type:"button",className:"dash-icon-btn dash-sidebar-toggle-btn",onMouseEnter:()=>{!p&&!f&&(T.current&&clearTimeout(T.current),V(!0))},onClick:()=>{V(!1),h==null||h()},title:"Apri barra laterale","aria-label":"Apri barra laterale",children:t.jsx(We,{size:16})}),t.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:k==null?void 0:k.trail.map((n,c)=>{const r=c===k.trail.length-1;return t.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[c>0&&t.jsx("span",{"aria-hidden":"true",children:"/"}),r?t.jsx("span",{className:"dash-breadcrumb-current",children:n.name}):t.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>re(n),children:n.name})]},n.key)})})]}),t.jsxs("div",{className:"dash-topbar-center",children:[t.jsx("div",{className:"dash-preset-pills",role:"group","aria-label":"Finestra temporale",children:Qt.map(n=>t.jsx("button",{type:"button",className:I===n.value?"is-active":"",onClick:()=>ot(n.value),children:n.label},n.value))}),I==="month"&&t.jsxs("select",{className:"dash-compare-select",value:F,onChange:n=>it(n.target.value),"aria-label":"Modalità di confronto",title:K?`Confronto: ${K.label}`:"Seleziona confronto",children:[t.jsx("option",{value:"none",children:"Confronto: nessuno"}),t.jsx("option",{value:"prev",children:"vs periodo prec."}),t.jsx("option",{value:"yoy",children:"vs anno prec."})]})]}),t.jsxs("div",{className:"dash-topbar-right",children:[t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:rt,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:t.jsx(vt,{size:14})}),t.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[m&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:m,title:"Note (Alt+1)","aria-label":"Note",children:[t.jsx(xt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Note"})]}),v&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:v,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[t.jsx(Dt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Calendario"}),o&&t.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[t.jsx(jt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),D&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:D,title:"Finance (Alt+5)","aria-label":"Finance",children:[t.jsx(Ct,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Finance"})]}),b&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:b,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[t.jsx(St,{size:14}),t.jsx("span",{className:"section-chip-label",children:"AI"}),t.jsx(Nt,{status:d})]})]})]})]}),t.jsx("div",{className:"dash-scroll-canvas",children:t.jsxs("div",{className:"dash-container",children:[t.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[t.jsxs("div",{className:"dash-pulse-top",children:[t.jsxs("div",{className:"dash-pulse-title-group",children:[t.jsx("h1",{className:"dash-pulse-title",children:(k==null?void 0:k.node.name)??"Vita privata"}),t.jsxs("span",{className:`dash-pulse-verdict is-${A.tone.replace("_","-")}`,children:[t.jsx("span",{className:"dash-pulse-verdict-dot","aria-hidden":"true"}),A.verdictLabel]})]}),A.score!==null&&t.jsxs("div",{className:"dash-pulse-score-right",children:[U.length>=2&&(()=>{const i=Math.min(...U,0),x=Math.max(...U,100),S=Math.max(1,x-i),P=U.map((lt,ct)=>{const dt=2+ct/Math.max(1,U.length-1)*50,ut=2+(1-(lt-i)/S)*16;return`${dt.toFixed(1)},${ut.toFixed(1)}`}),R=P[P.length-1].split(",");return t.jsxs("svg",{className:"dash-pulse-mini-spark",viewBox:"0 0 54 20",width:54,height:20,"aria-hidden":"true",children:[t.jsx("polyline",{fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",points:P.join(" ")}),t.jsx("circle",{cx:R[0],cy:R[1],r:"2",fill:"currentColor"})]})})(),t.jsxs("div",{className:"dash-pulse-score-block",title:`Voto settimanale ${A.weekLabel} · ${A.summaryText}`,children:[t.jsx("span",{className:"dash-pulse-score-num","aria-label":`Voto settimanale ${A.weekLabel}: ${A.score} su 100`,children:A.score}),t.jsxs("span",{className:"dash-pulse-score-meta",children:[A.weekLabel,A.delta!==null?` · ${A.delta>0?"+":""}${A.delta}`:""]})]})]})]}),t.jsx("p",{className:"dash-pulse-summary",children:A.summaryText})]}),k&&k.node.children.length>0&&t.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:k.node.children.map(n=>t.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>re(n),children:[t.jsx("span",{children:n.name}),t.jsx(Ee,{size:13})]},n.key))}),ve?t.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):ce.map((n,c)=>t.jsxs("section",{className:"dash-section",children:[n.heading&&t.jsx("h2",{className:"dash-section-heading",children:n.heading}),n.rows.map((r,i)=>r.kind==="pair"?t.jsxs("div",{className:"dash-blocks-pair",children:[t.jsx(me,{block:r.left,readOnly:!0,hideCardRangePills:!0,windowScope:I,externalDateWindow:$,externalComparisonWindow:K,onUpdateConfig:de,onDeleteBlock:ue,onOpenPage:_,onMetricsEvaluated:le}),t.jsx(me,{block:r.right,readOnly:!0,hideCardRangePills:!0,windowScope:I,externalDateWindow:$,externalComparisonWindow:K,onUpdateConfig:de,onDeleteBlock:ue,onOpenPage:_,onMetricsEvaluated:le})]},`row-${i}`):t.jsx("div",{className:"dash-blocks-single",children:t.jsx(me,{block:r.block,readOnly:!0,hideCardRangePills:!0,windowScope:I,externalDateWindow:$,externalComparisonWindow:K,onUpdateConfig:de,onDeleteBlock:ue,onOpenPage:_,onMetricsEvaluated:le})},`row-${i}`))]},`sec-${N}-${c}-${H}`))]})})]})]})}export{aa as DashboardWorkspace};
