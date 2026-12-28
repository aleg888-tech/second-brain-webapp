import{S as vt,g as Ye,a as qe,bz as Ge,bA as kt,bB as xt,bC as Dt,s as jt,r as d,a9 as Ct,bD as Le,aa as Je,bE as Te,bF as St,a6 as Fe,j as t,av as Re,ax as Nt,ay as At,h as be,R as Mt,n as Et,k as Pt,m as It,aB as Wt,e as Bt,aC as Lt,bG as ye,bH as Tt,bI as Ft,C as Rt,bJ as $t}from"./index-DRPDPLCj.js";import{C as Ot}from"./chevron-left-BuIyY7RS.js";const z="_dashboards/Vita privata/_index.md",we="_dashboards/Lavoro/_index.md",ve="_dashboards/Standard e Identita/_index.md",ke="_dashboards/Obiettivi/_index.md",zt=`---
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
`,Vt=`---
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
`,Ht=`---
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
`,Kt=`---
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
`,L={[z]:zt,[we]:Vt,[ve]:Ht,[ke]:Kt},Q=e=>({path:e,type:"dir",size:0,mtimeMs:0,archived:!1}),ne=e=>({path:e,type:"file",size:0,mtimeMs:0,archived:!1}),Ut=[Q("_dashboards"),Q("_dashboards/Vita privata"),ne(z),Q("_dashboards/Lavoro"),ne(we),Q("_dashboards/Standard e Identita"),ne(ve),Q("_dashboards/Obiettivi"),ne(ke)],Yt=[{id:"p_dash_vita_privata",path:z,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:we,titolo:"Lavoro",icona:null,copertina:null,tipo:null},{id:"p_dash_standard_identita",path:ve,titolo:"Standard & Identità",icona:null,copertina:null,tipo:null},{id:"p_dash_obiettivi",path:ke,titolo:"Obiettivi",icona:null,copertina:null,tipo:null}],qt=864e5,Gt="weekly-v2",$e=.4;function Jt(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function V(e,s){const n=new Date(`${e}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+s),n.toISOString().slice(0,10)}function Zt(e){const s=new Date(`${e}T12:00:00Z`),n=(s.getUTCDay()+6)%7;s.setUTCDate(s.getUTCDate()-n+3);const o=s.getUTCFullYear(),u=Date.UTC(o,0,1),p=Math.ceil((s.getTime()-u)/qt/7+.5);return{isoYear:o,isoWeek:p}}function Qt(e){return Array.from({length:7},(s,n)=>V(e,n))}function oe(e=new Date){const s=Jt(e),n=e.getDay(),o=(n+6)%7,u=n===0,p=V(s,u?-6:-(o+7));return{weekStartIso:p,weekEndIso:V(p,6),isFinal:!u}}function Xt(e,s=4){return Array.from({length:Math.max(1,s)+1},(n,o)=>V(e,-7*o))}function ea(e,s){var D;const n={itemId:e.item.id,title:e.item.title,included:!1,score:null,hasData:!1,constancy:0},o=e.item.goal;if(!o||!o.enabled)return{...n,detail:"Senza obiettivo"};if(o.direction==="down"&&o.deadline)return{...n,detail:"Esito con scadenza"};const u=e.computed.consistency.dailyValues??{},p=s.map(_=>u[_]),h=p.filter(_=>typeof _=="number"&&Number.isFinite(_)).length,w=h>0,l=Math.min(1,h/s.length),g=e.item.metric.aggregation==="count"||e.item.metric.groupBy==="week"||((D=e.item.source)==null?void 0:D.type)==="toc"&&e.item.source.tocMode==="completed_count",y=_=>Math.max(0,Math.min(100,Math.round(_)));if(o.direction==="range"){const _=o.targetMin,j=o.targetMax;if(_===void 0||j===void 0)return{...n,hasData:w,detail:"Range non configurato"};const f=p.filter(b=>typeof b=="number"&&b>=_&&b<=j).length;return{...n,included:!0,score:y(f/s.length*100),hasData:w,constancy:l,detail:`${f}/${s.length}g nel range`}}const m=o.target;if(m===void 0||!Number.isFinite(m))return{...n,hasData:w,detail:"Target non configurato"};if(g&&m>0){const _=p.reduce((j,f)=>j+(typeof f=="number"&&Number.isFinite(f)?f:0),0);return{...n,included:!0,score:y(_/m*100),hasData:w,constancy:Math.min(1,h/m),detail:`${_}/${m}${e.item.metric.unit?` ${e.item.metric.unit}`:""}`}}const k=p.filter(_=>typeof _=="number"&&(o.direction==="up"?_>=m:_<=m)).length;return{...n,included:!0,score:y(k/s.length*100),hasData:w,constancy:l,detail:`${k}/${s.length}g ${o.direction==="up"?"≥":"≤"} ${m}`}}function ta(e,s,n){return n?s<50?{status:"insufficient_data",gradeLabel:"Dati insufficienti",tone:"off_track"}:e>=80?{status:"ok",gradeLabel:"In traiettoria",tone:"on_track"}:e>=60?{status:"warning",gradeLabel:"In rallentamento",tone:"slowing"}:{status:"off_track",gradeLabel:"Fuori traiettoria",tone:"off_track"}:{status:"insufficient_data",gradeLabel:"Nessun obiettivo attivo",tone:"neutral"}}function Oe(e,s,n){const o=V(s,6),u=Qt(s),{isoYear:p,isoWeek:h}=Zt(s),w=e.map(b=>ea(b,u)),l=w.filter(b=>b.included),g=w.length-l.length,y=l.length>0?1/l.length:0,m=l.length>0?Math.round(l.filter(b=>b.hasData).length/l.length*100):0,k=l.length>0?Math.round(l.reduce((b,C)=>b+C.constancy,0)/l.length*100):0,D=l.reduce((b,C)=>b+(C.score??0),0)*y,_=1-$e+$e*(k/100),j=Math.max(0,Math.min(100,Math.round(D*_))),f=ta(j,m,l.length>0);return{weekStartIso:s,weekEndIso:o,isoYear:p,isoWeek:h,score:j,...f,deltaVsPrevWeek:null,coveragePct:m,constancyPct:k,components:l.map(b=>({itemId:b.itemId,title:b.title,score:b.score,weight:Number(y.toFixed(4)),detail:b.detail,hasData:b.hasData})),excludedCount:g,isFinal:n,version:Gt}}function _e(e,s,n=!0){const o=Oe(e,s,n),u=V(s,-7),p=Oe(e,u,!0);return o.deltaVsPrevWeek=o.score-p.score,o}const Ze="weekly_performance_scores",Qe=10*6e4,aa=4;let I=0,ze=!1,Ve=Promise.resolve();function Xe(){ze||typeof window>"u"||(ze=!0,window.addEventListener(vt,()=>{I=0}))}function et(e){if(typeof window<"u"&&"requestIdleCallback"in window){const s=window.requestIdleCallback;if(typeof s=="function"){s(e,{timeout:2500});return}}setTimeout(e,180)}function tt(e){Ve=Ve.then(e,e).catch(()=>{})}function He(e){return e.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}function ie(e,s){if(s&&s.length>1){const n=s.map(He).filter(Boolean).join("__");if(n)return n}return He(e)||"home"}function sa(e,s,n=new Date().toISOString()){return{dashboard_key:s,week_start:e.weekStartIso,week_end:e.weekEndIso,iso_year:e.isoYear,iso_week:e.isoWeek,score:e.score,grade_label:e.gradeLabel,status:e.status,delta_vs_prev_week:e.deltaVsPrevWeek,coverage_pct:e.coveragePct,components:e.components,excluded_count:e.excludedCount,is_final:e.isFinal,source_config_hash:e.version,computed_at:n}}function na(e,s){return e?e.week_end===s.week_end&&e.iso_year===s.iso_year&&e.iso_week===s.iso_week&&e.score===s.score&&e.grade_label===s.grade_label&&e.status===s.status&&e.delta_vs_prev_week===s.delta_vs_prev_week&&e.coverage_pct===s.coverage_pct&&e.excluded_count===s.excluded_count&&e.is_final===s.is_final&&e.source_config_hash===s.source_config_hash&&JSON.stringify(e.components??[])===JSON.stringify(s.components??[]):!1}function Ke(e){if(e.type==="toc"){const n=e.databaseId.trim();return n?`toc::${n}::${e.tocMode}`:""}const s=e.table.trim();return s?`supa::${s}`:""}function oa(e){return e.type==="toc"?!e.databaseId.trim():!e.table.trim()||!e.dateColumn.trim()}async function at(e){if(Date.now()<I)return null;const s=await Dt(e,Ze,{limit:1e3,offset:0});if(s.error)return/non trovata|unknown table|404/i.test(s.error)&&(I=Date.now()+Qe),null;const n=new Map;for(const o of s.rows){if(typeof o.dashboard_key!="string"||typeof o.week_start!="string")continue;let u=n.get(o.dashboard_key);u||(u=new Map,n.set(o.dashboard_key,u)),u.set(o.week_start,o)}return n}async function st(e,s,n,o,u,p){if(Date.now()<I||s.some(h=>!!h.sourceRes.error))return!1;for(const h of Xt(o,aa)){const w=_e(s,h,h===o?u:!0),l=sa(w,n);if(na(p==null?void 0:p.get(h),l))continue;const g=await jt(e,Ze,l,{onConflict:"dashboard_key,week_start",timeoutMs:5e3});if(g.missingTable)return I=Date.now()+Qe,!1;if(!g.ok)return!1}return!0}function ia(e,s,n,o){Xe(),!(e.length===0||Date.now()<I)&&(e.some(u=>!!u.sourceRes.error)||et(()=>{tt(async()=>{if(Date.now()<I)return;const u=Ye();if(!u||!u.url||!u.anonKey||qe(u.anonKey)==="secret")return;const p=await at(u);p&&await st(u,e,s,n,o,p.get(s))})}))}function ra(e,s,n,o,u){Xe();const p=e.filter(h=>h.dashboardKey!==u);p.length===0||Date.now()<I||et(()=>{tt(async()=>{if(Date.now()<I)return;const h=Ye();if(!h||!h.url||!h.anonKey||qe(h.anonKey)==="secret")return;const w=await at(h);if(w)for(const l of p){if(Date.now()<I)return;let g="";try{g=await s(l.openPath)}catch{continue}const y=Ge(g),m=[];for(const f of y)f.parsed.ok&&m.push(...f.parsed.config.items);if(m.length===0)continue;const k=new Map;for(const f of m){const b=Ke(f.source);b&&!oa(f.source)&&!k.has(b)&&k.set(b,f.source)}const D=new Map;await Promise.all(Array.from(k.entries()).map(async([f,b])=>{const C=await kt(b);D.set(f,C)}));let _=!1;const j=[];for(const f of m){const b=Ke(f.source),C=b?D.get(b):void 0;if(C){if(C.error){_=!0;break}j.push({item:f,computed:xt(C.rows,f,f.metric.range),sourceRes:C})}}_||j.length===0||await st(h,j,l.dashboardKey,n,o,w.get(l.dashboardKey))}})})}const nt="brain_dashboard_date_prefs_v1",ot=[{value:"auto",label:"Predefinito"},{value:"month",label:"Mese"},{value:"3m",label:"3M"},{value:"6m",label:"6M"},{value:"year",label:"Anno"},{value:"all",label:"Tutto"},{value:"custom",label:"Date"}];function la(){const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-01`}function ca(){const e={preset:"auto",offset:0,customStart:la(),customEnd:Tt(),compareMode:"none"};if(typeof window>"u")return e;try{const s=window.localStorage.getItem(Je(nt));if(!s)return e;const n=JSON.parse(s),o=ot.some(p=>p.value===n.preset)?n.preset:e.preset,u=n.compareMode==="none"||n.compareMode==="prev"||n.compareMode==="yoy"?n.compareMode:e.compareMode;return{preset:o,offset:typeof n.offset=="number"&&Number.isFinite(n.offset)?n.offset:0,customStart:typeof n.customStart=="string"&&n.customStart?n.customStart:e.customStart,customEnd:typeof n.customEnd=="string"&&n.customEnd?n.customEnd:e.customEnd,compareMode:u}}catch{return e}}function da(e){const s=Ge(e),n=Ft(e),o=e.length-n.body.length,u=[],p=e.split(/\r?\n/);let h=0,w=!1;for(const g of p){const y=g.trim();if(/^(`{3,}|~{3,})/.test(y))w=!w;else if(!w&&h>=o){const m=/^##\s+(.+)$/.exec(y);m&&u.push({offset:h,title:m[1].trim()})}h+=g.length+1}const l=[];for(const g of s){let y=null;for(const k of u)if(k.offset<=g.fromOffset)y=k.title;else break;const m=l[l.length-1];m&&m.heading===y?m.blocks.push(g):l.push({heading:y,blocks:[g]})}return l.map(g=>{const y=[];let m=0;for(;m<g.blocks.length;){const k=g.blocks[m],D=g.blocks[m+1],_=k.parsed.ok&&k.parsed.config.columns===1&&k.parsed.config.items.length===1,j=D!==void 0&&D.parsed.ok&&D.parsed.config.columns===1&&D.parsed.config.items.length===1;_&&j&&D?(y.push({kind:"pair",left:k,right:D}),m+=2):(y.push({kind:"single",block:k}),m+=1)}return{heading:g.heading,rows:y}})}function Ue(e,s){const n=s.trim().toLowerCase(),o=n==="_dashboards/obiettivi 2027/_index.md"?"_dashboards/obiettivi/_index.md":n==="obiettivi 2027"?"obiettivi":null,u=p=>{const h=(w,l)=>{for(const g of w){const y=[...l,g];if(g.openPath.toLowerCase()===p||g.managePath.toLowerCase()===p||g.name.toLowerCase()===p)return{node:g,trail:y};const m=h(g.children,y);if(m)return m}return null};return h(e,[])};return u(n)??(o?u(o):null)}function ha({entries:e,pages:s,initialNodePath:n,hasCalendarNotification:o=!1,aiNavStatus:u="idle",sidebarOpen:p=!0,onToggleSidebar:h,mobileSidebarOpen:w,onCloseMobileSidebar:l,onNavigateNodeUrl:g,onOpenNotePage:y,onSwitchToNotes:m,onSwitchToCalendar:k,onSwitchToFinance:D,onSwitchToAi:_,onOpenSettings:j}){var Be;const f=w!==void 0,b=f?!!w:p,[C,H]=d.useState(!1),T=d.useRef(null),re=f?!!w:b||C,{getWidth:it,setSectionWidth:xe}=Ct(),De=it("dashboard","left"),E=d.useMemo(()=>e.some(c=>c.type==="file"&&c.path.toLowerCase().startsWith("_dashboards/"))?Le(e,s):Le(Ut,Yt),[e,s]),rt=((Be=E[0])==null?void 0:Be.openPath)??z,[je,Ce]=d.useState(()=>n||rt);d.useEffect(()=>{if(!n)return;const a=Ue(E,n);a&&Ce(a.node.openPath)},[n,E]);const v=d.useMemo(()=>Ue(E,je)??(E[0]?{node:E[0],trail:[E[0]]}:null),[E,je]),[lt,ct]=d.useState({}),X=d.useRef(new Map),N=(v==null?void 0:v.node.openPath)??z,[Se,le]=d.useState(()=>L[N]??""),[Ne,ee]=d.useState(!1),[K,dt]=d.useState(0),[te,ce]=d.useState({}),[Ae,de]=d.useState({}),Me=d.useRef(-1),U=d.useMemo(()=>ca(),[]),[A,ut]=d.useState(U.preset),[Y,ue]=d.useState(U.offset),[F,mt]=d.useState(U.customStart),[R,ht]=d.useState(U.customEnd),[O,pt]=d.useState(U.compareMode);d.useEffect(()=>{if(!(typeof window>"u"))try{window.localStorage.setItem(Je(nt),JSON.stringify({preset:A,offset:Y,customStart:F,customEnd:R,compareMode:O}))}catch{}},[A,Y,F,R,O]);const q=d.useMemo(()=>A==="auto"?null:Te(A,Y,F,R,null),[A,Y,F,R]),G=d.useMemo(()=>{if(O==="none"||A==="all")return null;const a=q??Te("month",0,F,R,null);return St(a,O)},[q,O,A,F,R]),gt=A!=="auto"&&A!=="all"&&A!=="custom",Ee=d.useMemo(()=>e.some(a=>a.type==="file"&&a.path.toLowerCase()===N.toLowerCase()),[e,N]);d.useEffect(()=>{let a=!1;ce({}),de({});const c=X.current.get(N)??L[N]??"";if(c?(le(c),ee(!1)):ee(!0),!(!Ee&&L[N]))return Fe.getFile(N).then(r=>{a||(X.current.set(N,r.content),le(i=>i===r.content?i:r.content),ee(!1))}).catch(()=>{if(a)return;const r=c||L[N]||L[z];le(r),ee(!1)}),()=>{a=!0}},[N,Ee,K]);const me=d.useCallback(a=>{Ce(a.openPath),g==null||g(a.openPath),f&&(l==null||l())},[f,l,g]),he=d.useCallback((a,c,r)=>{r&&!r.settled||(ce(i=>({...i,[a]:c})),de(i=>({...i,[a]:!!(r!=null&&r.hasError)})))},[]),pe=d.useMemo(()=>da(Se),[Se]),Pe=d.useMemo(()=>pe.reduce((a,c)=>a+c.rows.reduce((r,i)=>r+(i.kind==="pair"?2:1),0),0),[pe]),B=!Ne&&Pe>0&&Object.keys(te).length>=Pe,ae=d.useMemo(()=>Object.values(Ae).some(Boolean),[Ae]),W=d.useMemo(()=>{const a=Object.keys(te).map(Number).sort((r,i)=>r-i),c=[];for(const r of a){const i=te[r];i&&c.push(...i)}return c},[te]),M=d.useMemo(()=>{const a=oe(),c=_e(W,a.weekStartIso,a.isFinal),r=c.components.map(x=>`${x.title}: ${x.detail}${x.score!==null?` (${x.score})`:""}`).join(" · "),i=!B||W.length===0;return{verdictLabel:i?"In caricamento":c.gradeLabel,tone:c.tone,score:i?null:c.score,weekLabel:`Sett. ${c.isoWeek}`,delta:c.deltaVsPrevWeek,isFinal:c.isFinal,summaryText:i?"Lettura indicatori dalle fonti collegate in corso…":r?`${r} · Costanza dati ${c.constancyPct}%`:"Nessun obiettivo abitudinario settimanale attivo."}},[W,B]),J=d.useMemo(()=>{if(!B||W.length===0)return[];const a=oe(),c=Date.parse(`${a.weekStartIso}T12:00:00Z`);if(Number.isNaN(c))return[];const r=[];for(let i=7;i>=0;i--){const x=c-i*7*864e5,S=new Date(x),P=`${S.getUTCFullYear()}-${String(S.getUTCMonth()+1).padStart(2,"0")}-${String(S.getUTCDate()).padStart(2,"0")}`,$=_e(W,P,i>0||a.isFinal);$.score!==null&&r.push($.score)}return r},[W,B]),Z=d.useMemo(()=>{const a=[],c=(i,x)=>{for(const S of i){const P=[...x,S.name];a.push({name:S.name,trailNames:P,openPath:S.openPath}),S.children.length>0&&c(S.children,P)}};c(E,[]);const r=new Map;for(const i of a){const x=ie(i.name);r.set(x,(r.get(x)??0)+1)}return a.map(i=>{const x=ie(i.name);return{dashboardKey:(r.get(x)??0)>1?ie(i.name,i.trailNames):x,openPath:i.openPath}})},[E]),se=d.useMemo(()=>{const a=Z.find(c=>c.openPath.toLowerCase()===N.toLowerCase());return a?a.dashboardKey:ie((v==null?void 0:v.node.name)??"Vita privata")},[Z,N,v==null?void 0:v.node.name]),Ie=d.useCallback(async a=>{const c=X.current.get(a);if(c)return c;if(!e.some(i=>i.type==="file"&&i.path.toLowerCase()===a.toLowerCase())&&L[a])return L[a];try{const i=await Fe.getFile(a);return X.current.set(a,i.content),i.content}catch{return L[a]??""}},[e]);d.useEffect(()=>{if(!B||ae||W.length===0)return;const a=oe();ia(W,se,a.weekStartIso,a.isFinal)},[W,se,B,ae]),d.useEffect(()=>{if(!B||Z.length===0||Me.current===K)return;Me.current=K;const a=oe();ra(Z,Ie,a.weekStartIso,a.isFinal,ae?void 0:se)},[B,Z,Ie,K,se,ae]);const ft=()=>{$t(),ce({}),de({}),dt(a=>a+1)},We=(a,c=0)=>a.map(r=>{const i=r.children.length>0,x=lt[r.key]??!0,S=(v==null?void 0:v.node.openPath.toLowerCase())===r.openPath.toLowerCase();return t.jsxs("div",{children:[t.jsxs("button",{type:"button",className:`dash-node-row${S?" is-active":""}`,style:{paddingLeft:`${8+c*14}px`},onClick:()=>me(r),children:[i?t.jsx("span",{className:"dash-node-chevron",onClick:P=>{P.stopPropagation(),ct($=>({...$,[r.key]:!x}))},children:x?t.jsx(Rt,{size:13}):t.jsx(be,{size:13})}):t.jsx("span",{className:"dash-node-chevron-spacer"}),t.jsx("span",{className:"dash-node-title",children:r.name})]}),i&&x&&t.jsx("div",{className:"dash-node-children",children:We(r.children,c+1)})]},r.key)}),ge=d.useCallback(()=>{},[]),fe=d.useCallback(()=>{},[]);return t.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[f&&re&&t.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>l==null?void 0:l(),"aria-hidden":"true"}),re&&t.jsxs("div",{className:`sidebar-fade-wrap ${!f&&!b&&C?"is-hover-overlay":""}`,style:{display:"flex",height:"100%",flexShrink:0,position:"relative"},onMouseEnter:()=>{T.current&&(clearTimeout(T.current),T.current=null)},onMouseLeave:()=>{!b&&C&&(T.current&&clearTimeout(T.current),H(!1))},children:[t.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",style:{width:f?void 0:De,position:"relative"},children:[t.jsx("div",{className:"dash-sidebar-top",children:t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>{H(!1),f?l==null||l():h==null||h()},title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:t.jsx(Re,{size:16})})}),t.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),t.jsx("div",{className:"dash-sidebar-scroll",children:t.jsx("div",{className:"dash-node-list",children:We(E)})}),t.jsx("div",{className:"sidebar-footer-settings-bar",children:t.jsx("button",{type:"button",className:"sidebar-action-btn sidebar-settings-gear-btn",onClick:()=>{l==null||l(),H(!1),j()},title:"Impostazioni","aria-label":"Impostazioni",children:t.jsx(Nt,{size:15})})})]}),!f&&t.jsx(At,{section:"dashboard",side:"left",currentWidth:De,onChangeWidth:a=>xe("dashboard","left",a),onResetWidth:()=>xe("dashboard","left",void 0)})]}),t.jsxs("div",{className:"dash-main-shell",children:[t.jsxs("header",{className:"dash-topbar",children:[t.jsxs("div",{className:"dash-topbar-left",children:[!re&&t.jsx("button",{type:"button",className:"dash-icon-btn dash-sidebar-toggle-btn",onMouseEnter:()=>{!f&&!b&&(T.current&&clearTimeout(T.current),H(!0))},onClick:()=>{H(!1),h==null||h()},title:"Apri barra laterale","aria-label":"Apri barra laterale",children:t.jsx(Re,{size:16})}),t.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:v==null?void 0:v.trail.map((a,c)=>{const r=c===v.trail.length-1;return t.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[c>0&&t.jsx("span",{"aria-hidden":"true",children:"/"}),r?t.jsx("span",{className:"dash-breadcrumb-current",children:a.name}):t.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>me(a),children:a.name})]},a.key)})})]}),t.jsxs("div",{className:"dash-topbar-center",children:[gt&&t.jsxs("div",{className:"dash-date-nav",children:[t.jsx("button",{type:"button",className:"dash-date-nav-btn",onClick:()=>ue(a=>a-1),title:"Periodo precedente","aria-label":"Periodo precedente",children:t.jsx(Ot,{size:13})}),t.jsx("button",{type:"button",className:"dash-date-nav-btn",disabled:Y>=0,onClick:()=>ue(a=>Math.min(0,a+1)),title:"Periodo successivo","aria-label":"Periodo successivo",children:t.jsx(be,{size:13})})]}),t.jsx("div",{className:"dash-preset-pills",role:"group","aria-label":"Finestra temporale",children:ot.map(a=>t.jsx("button",{type:"button",className:A===a.value?"is-active":"",onClick:()=>{ut(a.value),ue(0)},children:a.label},a.value))}),A==="custom"&&t.jsxs("div",{className:"dash-custom-dates",children:[t.jsx("input",{type:"date",value:F,onChange:a=>mt(a.target.value),"aria-label":"Data inizio"}),t.jsx("span",{"aria-hidden":"true",children:"→"}),t.jsx("input",{type:"date",value:R,onChange:a=>ht(a.target.value),"aria-label":"Data fine"})]}),A!=="all"&&t.jsxs("select",{className:"dash-compare-select",value:O,onChange:a=>pt(a.target.value),"aria-label":"Modalità di confronto",title:G?`Confronto: ${G.label}`:"Seleziona confronto",children:[t.jsx("option",{value:"none",children:"Confronto: nessuno"}),t.jsx("option",{value:"prev",children:"vs periodo prec."}),t.jsx("option",{value:"yoy",children:"vs anno prec."})]})]}),t.jsxs("div",{className:"dash-topbar-right",children:[t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:ft,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:t.jsx(Mt,{size:14})}),t.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[m&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:m,title:"Note (Alt+1)","aria-label":"Note",children:[t.jsx(Et,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Note"})]}),k&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:k,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[t.jsx(Pt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Calendario"}),o&&t.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[t.jsx(It,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),D&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:D,title:"Finance (Alt+5)","aria-label":"Finance",children:[t.jsx(Wt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Finance"})]}),_&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:_,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[t.jsx(Bt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"AI"}),t.jsx(Lt,{status:u})]})]})]})]}),t.jsx("div",{className:"dash-scroll-canvas",children:t.jsxs("div",{className:"dash-container",children:[t.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[t.jsxs("div",{className:"dash-pulse-top",children:[t.jsxs("div",{className:"dash-pulse-title-group",children:[t.jsx("h1",{className:"dash-pulse-title",children:(v==null?void 0:v.node.name)??"Vita privata"}),t.jsxs("span",{className:`dash-pulse-verdict is-${M.tone.replace("_","-")}`,children:[t.jsx("span",{className:"dash-pulse-verdict-dot","aria-hidden":"true"}),M.verdictLabel]})]}),M.score!==null&&t.jsxs("div",{className:"dash-pulse-score-right",children:[J.length>=2&&(()=>{const i=Math.min(...J,0),x=Math.max(...J,100),S=Math.max(1,x-i),P=J.map((bt,yt)=>{const _t=2+yt/Math.max(1,J.length-1)*50,wt=2+(1-(bt-i)/S)*16;return`${_t.toFixed(1)},${wt.toFixed(1)}`}),$=P[P.length-1].split(",");return t.jsxs("svg",{className:"dash-pulse-mini-spark",viewBox:"0 0 54 20",width:54,height:20,"aria-hidden":"true",children:[t.jsx("polyline",{fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",points:P.join(" ")}),t.jsx("circle",{cx:$[0],cy:$[1],r:"2",fill:"currentColor"})]})})(),t.jsxs("div",{className:"dash-pulse-score-block",title:`Voto settimanale ${M.weekLabel} · ${M.summaryText}`,children:[t.jsx("span",{className:"dash-pulse-score-num","aria-label":`Voto settimanale ${M.weekLabel}: ${M.score} su 100`,children:M.score}),t.jsxs("span",{className:"dash-pulse-score-meta",children:[M.weekLabel,M.delta!==null?` · ${M.delta>0?"+":""}${M.delta}`:""]})]})]})]}),t.jsx("p",{className:"dash-pulse-summary",children:M.summaryText})]}),v&&v.node.children.length>0&&t.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:v.node.children.map(a=>t.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>me(a),children:[t.jsx("span",{children:a.name}),t.jsx(be,{size:13})]},a.key))}),Ne?t.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):pe.map((a,c)=>t.jsxs("section",{className:"dash-section",children:[a.heading&&t.jsx("h2",{className:"dash-section-heading",children:a.heading}),a.rows.map((r,i)=>r.kind==="pair"?t.jsxs("div",{className:"dash-blocks-pair",children:[t.jsx(ye,{block:r.left,readOnly:!0,externalDateWindow:q,externalComparisonWindow:G,onUpdateConfig:ge,onDeleteBlock:fe,onOpenPage:y,onMetricsEvaluated:he}),t.jsx(ye,{block:r.right,readOnly:!0,externalDateWindow:q,externalComparisonWindow:G,onUpdateConfig:ge,onDeleteBlock:fe,onOpenPage:y,onMetricsEvaluated:he})]},`row-${i}`):t.jsx("div",{className:"dash-blocks-single",children:t.jsx(ye,{block:r.block,readOnly:!0,externalDateWindow:q,externalComparisonWindow:G,onUpdateConfig:ge,onDeleteBlock:fe,onOpenPage:y,onMetricsEvaluated:he})},`row-${i}`))]},`sec-${N}-${c}-${K}`))]})})]})]})}export{ha as DashboardWorkspace};
