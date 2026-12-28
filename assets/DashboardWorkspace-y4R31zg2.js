import{S as st,g as We,a as $e,bz as Fe,bA as nt,bB as ot,bC as it,s as rt,r as g,a9 as ct,bD as Ce,a6 as Se,j as t,av as Ne,ax as lt,ay as dt,R as ut,n as mt,k as ht,m as pt,aB as gt,e as ft,aC as yt,h as Ae,bE as ce,bF as _t,C as bt,bG as wt}from"./index-CkYYyI4b.js";const $="_dashboards/Vita privata/_index.md",de="_dashboards/Lavoro/_index.md",ue="_dashboards/Standard e Identita/_index.md",me="_dashboards/Obiettivi 2027/_index.md",kt=`---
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
`,vt=`---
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
`,xt=`---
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
`,Dt=`---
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
`,M={[$]:kt,[de]:vt,[ue]:xt,[me]:Dt},H=e=>({path:e,type:"dir",size:0,mtimeMs:0,archived:!1}),Z=e=>({path:e,type:"file",size:0,mtimeMs:0,archived:!1}),jt=[H("_dashboards"),H("_dashboards/Vita privata"),Z($),H("_dashboards/Lavoro"),Z(de),H("_dashboards/Standard e Identita"),Z(ue),H("_dashboards/Obiettivi 2027"),Z(me)],Ct=[{id:"p_dash_vita_privata",path:$,titolo:"Vita privata",icona:null,copertina:null,tipo:null},{id:"p_dash_lavoro",path:de,titolo:"Lavoro",icona:null,copertina:null,tipo:null},{id:"p_dash_standard_identita",path:ue,titolo:"Standard & Identità",icona:null,copertina:null,tipo:null},{id:"p_dash_obiettivi_2027",path:me,titolo:"Obiettivi 2027",icona:null,copertina:null,tipo:null}],St=864e5,Nt="weekly-v2",Ie=.4;function At(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function F(e,a){const n=new Date(`${e}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+a),n.toISOString().slice(0,10)}function It(e){const a=new Date(`${e}T12:00:00Z`),n=(a.getUTCDay()+6)%7;a.setUTCDate(a.getUTCDate()-n+3);const r=a.getUTCFullYear(),u=Date.UTC(r,0,1),f=Math.ceil((a.getTime()-u)/St/7+.5);return{isoYear:r,isoWeek:f}}function Et(e){return Array.from({length:7},(a,n)=>F(e,n))}function J(e=new Date){const a=At(e),n=e.getDay(),r=(n+6)%7,u=n===0,f=F(a,u?-6:-(r+7));return{weekStartIso:f,weekEndIso:F(f,6),isFinal:!u}}function Bt(e,a=4){return Array.from({length:Math.max(1,a)+1},(n,r)=>F(e,-7*r))}function Lt(e,a){var D;const n={itemId:e.item.id,title:e.item.title,included:!1,score:null,hasData:!1,constancy:0},r=e.item.goal;if(!r||!r.enabled)return{...n,detail:"Senza obiettivo"};if(r.direction==="down"&&r.deadline)return{...n,detail:"Esito con scadenza"};const u=e.computed.consistency.dailyValues??{},f=a.map(_=>u[_]),d=f.filter(_=>typeof _=="number"&&Number.isFinite(_)).length,b=d>0,c=Math.min(1,d/a.length),y=e.item.metric.aggregation==="count"||e.item.metric.groupBy==="week"||((D=e.item.source)==null?void 0:D.type)==="toc"&&e.item.source.tocMode==="completed_count",w=_=>Math.max(0,Math.min(100,Math.round(_)));if(r.direction==="range"){const _=r.targetMin,j=r.targetMax;if(_===void 0||j===void 0)return{...n,hasData:b,detail:"Range non configurato"};const h=f.filter(p=>typeof p=="number"&&p>=_&&p<=j).length;return{...n,included:!0,score:w(h/a.length*100),hasData:b,constancy:c,detail:`${h}/${a.length}g nel range`}}const m=r.target;if(m===void 0||!Number.isFinite(m))return{...n,hasData:b,detail:"Target non configurato"};if(y&&m>0){const _=f.reduce((j,h)=>j+(typeof h=="number"&&Number.isFinite(h)?h:0),0);return{...n,included:!0,score:w(_/m*100),hasData:b,constancy:Math.min(1,d/m),detail:`${_}/${m}${e.item.metric.unit?` ${e.item.metric.unit}`:""}`}}const v=f.filter(_=>typeof _=="number"&&(r.direction==="up"?_>=m:_<=m)).length;return{...n,included:!0,score:w(v/a.length*100),hasData:b,constancy:c,detail:`${v}/${a.length}g ${r.direction==="up"?"≥":"≤"} ${m}`}}function Pt(e,a,n){return n?a<50?{status:"insufficient_data",gradeLabel:"Dati insufficienti",tone:"off_track"}:e>=80?{status:"ok",gradeLabel:"In traiettoria",tone:"on_track"}:e>=60?{status:"warning",gradeLabel:"In rallentamento",tone:"slowing"}:{status:"off_track",gradeLabel:"Fuori traiettoria",tone:"off_track"}:{status:"insufficient_data",gradeLabel:"Nessun obiettivo attivo",tone:"neutral"}}function Ee(e,a,n){const r=F(a,6),u=Et(a),{isoYear:f,isoWeek:d}=It(a),b=e.map(p=>Lt(p,u)),c=b.filter(p=>p.included),y=b.length-c.length,w=c.length>0?1/c.length:0,m=c.length>0?Math.round(c.filter(p=>p.hasData).length/c.length*100):0,v=c.length>0?Math.round(c.reduce((p,C)=>p+C.constancy,0)/c.length*100):0,D=c.reduce((p,C)=>p+(C.score??0),0)*w,_=1-Ie+Ie*(v/100),j=Math.max(0,Math.min(100,Math.round(D*_))),h=Pt(j,m,c.length>0);return{weekStartIso:a,weekEndIso:r,isoYear:f,isoWeek:d,score:j,...h,deltaVsPrevWeek:null,coveragePct:m,constancyPct:v,components:c.map(p=>({itemId:p.itemId,title:p.title,score:p.score,weight:Number(w.toFixed(4)),detail:p.detail,hasData:p.hasData})),excludedCount:y,isFinal:n,version:Nt}}function le(e,a,n=!0){const r=Ee(e,a,n),u=F(a,-7),f=Ee(e,u,!0);return r.deltaVsPrevWeek=r.score-f.score,r}const Re="weekly_performance_scores",Oe=10*6e4,Mt=4;let B=0,Be=!1,Le=Promise.resolve();function ze(){Be||typeof window>"u"||(Be=!0,window.addEventListener(st,()=>{B=0}))}function Ve(e){if(typeof window<"u"&&"requestIdleCallback"in window){const a=window.requestIdleCallback;if(typeof a=="function"){a(e,{timeout:2500});return}}setTimeout(e,180)}function He(e){Le=Le.then(e,e).catch(()=>{})}function Pe(e){return e.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}function Q(e,a){if(a&&a.length>1){const n=a.map(Pe).filter(Boolean).join("__");if(n)return n}return Pe(e)||"home"}function Tt(e,a,n=new Date().toISOString()){return{dashboard_key:a,week_start:e.weekStartIso,week_end:e.weekEndIso,iso_year:e.isoYear,iso_week:e.isoWeek,score:e.score,grade_label:e.gradeLabel,status:e.status,delta_vs_prev_week:e.deltaVsPrevWeek,coverage_pct:e.coveragePct,components:e.components,excluded_count:e.excludedCount,is_final:e.isFinal,source_config_hash:e.version,computed_at:n}}function Wt(e,a){return e?e.week_end===a.week_end&&e.iso_year===a.iso_year&&e.iso_week===a.iso_week&&e.score===a.score&&e.grade_label===a.grade_label&&e.status===a.status&&e.delta_vs_prev_week===a.delta_vs_prev_week&&e.coverage_pct===a.coverage_pct&&e.excluded_count===a.excluded_count&&e.is_final===a.is_final&&e.source_config_hash===a.source_config_hash&&JSON.stringify(e.components??[])===JSON.stringify(a.components??[]):!1}function Me(e){if(e.type==="toc"){const n=e.databaseId.trim();return n?`toc::${n}::${e.tocMode}`:""}const a=e.table.trim();return a?`supa::${a}`:""}function $t(e){return e.type==="toc"?!e.databaseId.trim():!e.table.trim()||!e.dateColumn.trim()}async function Ue(e){if(Date.now()<B)return null;const a=await it(e,Re,{limit:1e3,offset:0});if(a.error)return/non trovata|unknown table|404/i.test(a.error)&&(B=Date.now()+Oe),null;const n=new Map;for(const r of a.rows){if(typeof r.dashboard_key!="string"||typeof r.week_start!="string")continue;let u=n.get(r.dashboard_key);u||(u=new Map,n.set(r.dashboard_key,u)),u.set(r.week_start,r)}return n}async function Ke(e,a,n,r,u,f){if(Date.now()<B||a.some(d=>!!d.sourceRes.error))return!1;for(const d of Bt(r,Mt)){const b=le(a,d,d===r?u:!0),c=Tt(b,n);if(Wt(f==null?void 0:f.get(d),c))continue;const y=await rt(e,Re,c,{onConflict:"dashboard_key,week_start",timeoutMs:5e3});if(y.missingTable)return B=Date.now()+Oe,!1;if(!y.ok)return!1}return!0}function Ft(e,a,n,r){ze(),!(e.length===0||Date.now()<B)&&(e.some(u=>!!u.sourceRes.error)||Ve(()=>{He(async()=>{if(Date.now()<B)return;const u=We();if(!u||!u.url||!u.anonKey||$e(u.anonKey)==="secret")return;const f=await Ue(u);f&&await Ke(u,e,a,n,r,f.get(a))})}))}function Rt(e,a,n,r,u){ze();const f=e.filter(d=>d.dashboardKey!==u);f.length===0||Date.now()<B||Ve(()=>{He(async()=>{if(Date.now()<B)return;const d=We();if(!d||!d.url||!d.anonKey||$e(d.anonKey)==="secret")return;const b=await Ue(d);if(b)for(const c of f){if(Date.now()<B)return;let y="";try{y=await a(c.openPath)}catch{continue}const w=Fe(y),m=[];for(const h of w)h.parsed.ok&&m.push(...h.parsed.config.items);if(m.length===0)continue;const v=new Map;for(const h of m){const p=Me(h.source);p&&!$t(h.source)&&!v.has(p)&&v.set(p,h.source)}const D=new Map;await Promise.all(Array.from(v.entries()).map(async([h,p])=>{const C=await nt(p);D.set(h,C)}));let _=!1;const j=[];for(const h of m){const p=Me(h.source),C=p?D.get(p):void 0;if(C){if(C.error){_=!0;break}j.push({item:h,computed:ot(C.rows,h,h.metric.range),sourceRes:C})}}_||j.length===0||await Ke(d,j,c.dashboardKey,n,r,b.get(c.dashboardKey))}})})}function Ot(e){const a=Fe(e),n=_t(e),r=e.length-n.body.length,u=[],f=e.split(/\r?\n/);let d=0,b=!1;for(const y of f){const w=y.trim();if(/^(`{3,}|~{3,})/.test(w))b=!b;else if(!b&&d>=r){const m=/^##\s+(.+)$/.exec(w);m&&u.push({offset:d,title:m[1].trim()})}d+=y.length+1}const c=[];for(const y of a){let w=null;for(const v of u)if(v.offset<=y.fromOffset)w=v.title;else break;const m=c[c.length-1];m&&m.heading===w?m.blocks.push(y):c.push({heading:w,blocks:[y]})}return c.map(y=>{const w=[];let m=0;for(;m<y.blocks.length;){const v=y.blocks[m],D=y.blocks[m+1],_=v.parsed.ok&&v.parsed.config.columns===1&&v.parsed.config.items.length===1,j=D!==void 0&&D.parsed.ok&&D.parsed.config.columns===1&&D.parsed.config.items.length===1;_&&j&&D?(w.push({kind:"pair",left:v,right:D}),m+=2):(w.push({kind:"single",block:v}),m+=1)}return{heading:y.heading,rows:w}})}function Te(e,a){const n=a.trim().toLowerCase(),r=(u,f)=>{for(const d of u){const b=[...f,d];if(d.openPath.toLowerCase()===n||d.managePath.toLowerCase()===n||d.name.toLowerCase()===n)return{node:d,trail:b};const c=r(d.children,b);if(c)return c}return null};return r(e,[])}function Vt({entries:e,pages:a,initialNodePath:n,hasCalendarNotification:r=!1,aiNavStatus:u="idle",sidebarOpen:f=!0,onToggleSidebar:d,mobileSidebarOpen:b,onCloseMobileSidebar:c,onNavigateNodeUrl:y,onOpenNotePage:w,onSwitchToNotes:m,onSwitchToCalendar:v,onSwitchToFinance:D,onSwitchToAi:_,onOpenSettings:j}){var je;const h=b!==void 0,p=h?!!b:f,[C,R]=g.useState(!1),T=g.useRef(null),X=h?!!b:p||C,{getWidth:Ye,setSectionWidth:he}=ct(),pe=Ye("dashboard","left"),I=g.useMemo(()=>e.some(l=>l.type==="file"&&l.path.toLowerCase().startsWith("_dashboards/"))?Ce(e,a):Ce(jt,Ct),[e,a]),qe=((je=I[0])==null?void 0:je.openPath)??$,[ge,fe]=g.useState(()=>n||qe);g.useEffect(()=>{if(!n)return;const s=Te(I,n);s&&fe(s.node.openPath)},[n,I]);const k=g.useMemo(()=>Te(I,ge)??(I[0]?{node:I[0],trail:[I[0]]}:null),[I,ge]),[Ge,Ze]=g.useState({}),U=g.useRef(new Map),N=(k==null?void 0:k.node.openPath)??$,[ye,ee]=g.useState(()=>M[N]??""),[_e,K]=g.useState(!1),[O,Je]=g.useState(0),[Y,te]=g.useState({}),[be,ae]=g.useState({}),we=g.useRef(-1),ke=g.useMemo(()=>e.some(s=>s.type==="file"&&s.path.toLowerCase()===N.toLowerCase()),[e,N]);g.useEffect(()=>{let s=!1;te({}),ae({});const l=U.current.get(N)??M[N]??"";if(l?(ee(l),K(!1)):K(!0),!(!ke&&M[N]))return Se.getFile(N).then(i=>{s||(U.current.set(N,i.content),ee(o=>o===i.content?o:i.content),K(!1))}).catch(()=>{if(s)return;const i=l||M[N]||M[$];ee(i),K(!1)}),()=>{s=!0}},[N,ke,O]);const se=g.useCallback(s=>{fe(s.openPath),y==null||y(s.openPath),h&&(c==null||c())},[h,c,y]),ne=g.useCallback((s,l,i)=>{i&&!i.settled||(te(o=>({...o,[s]:l})),ae(o=>({...o,[s]:!!(i!=null&&i.hasError)})))},[]),oe=g.useMemo(()=>Ot(ye),[ye]),ve=g.useMemo(()=>oe.reduce((s,l)=>s+l.rows.reduce((i,o)=>i+(o.kind==="pair"?2:1),0),0),[oe]),P=!_e&&ve>0&&Object.keys(Y).length>=ve,q=g.useMemo(()=>Object.values(be).some(Boolean),[be]),L=g.useMemo(()=>{const s=Object.keys(Y).map(Number).sort((i,o)=>i-o),l=[];for(const i of s){const o=Y[i];o&&l.push(...o)}return l},[Y]),A=g.useMemo(()=>{const s=J(),l=le(L,s.weekStartIso,s.isFinal),i=l.components.map(x=>`${x.title}: ${x.detail}${x.score!==null?` (${x.score})`:""}`).join(" · "),o=!P||L.length===0;return{verdictLabel:o?"In caricamento":l.gradeLabel,tone:l.tone,score:o?null:l.score,weekLabel:`Sett. ${l.isoWeek}`,delta:l.deltaVsPrevWeek,isFinal:l.isFinal,summaryText:o?"Lettura indicatori dalle fonti collegate in corso…":i?`${i} · Costanza dati ${l.constancyPct}%`:"Nessun obiettivo abitudinario settimanale attivo."}},[L,P]),z=g.useMemo(()=>{if(!P||L.length===0)return[];const s=J(),l=Date.parse(`${s.weekStartIso}T12:00:00Z`);if(Number.isNaN(l))return[];const i=[];for(let o=7;o>=0;o--){const x=l-o*7*864e5,S=new Date(x),E=`${S.getUTCFullYear()}-${String(S.getUTCMonth()+1).padStart(2,"0")}-${String(S.getUTCDate()).padStart(2,"0")}`,W=le(L,E,o>0||s.isFinal);W.score!==null&&i.push(W.score)}return i},[L,P]),V=g.useMemo(()=>{const s=[],l=(o,x)=>{for(const S of o){const E=[...x,S.name];s.push({name:S.name,trailNames:E,openPath:S.openPath}),S.children.length>0&&l(S.children,E)}};l(I,[]);const i=new Map;for(const o of s){const x=Q(o.name);i.set(x,(i.get(x)??0)+1)}return s.map(o=>{const x=Q(o.name);return{dashboardKey:(i.get(x)??0)>1?Q(o.name,o.trailNames):x,openPath:o.openPath}})},[I]),G=g.useMemo(()=>{const s=V.find(l=>l.openPath.toLowerCase()===N.toLowerCase());return s?s.dashboardKey:Q((k==null?void 0:k.node.name)??"Vita privata")},[V,N,k==null?void 0:k.node.name]),xe=g.useCallback(async s=>{const l=U.current.get(s);if(l)return l;if(!e.some(o=>o.type==="file"&&o.path.toLowerCase()===s.toLowerCase())&&M[s])return M[s];try{const o=await Se.getFile(s);return U.current.set(s,o.content),o.content}catch{return M[s]??""}},[e]);g.useEffect(()=>{if(!P||q||L.length===0)return;const s=J();Ft(L,G,s.weekStartIso,s.isFinal)},[L,G,P,q]),g.useEffect(()=>{if(!P||V.length===0||we.current===O)return;we.current=O;const s=J();Rt(V,xe,s.weekStartIso,s.isFinal,q?void 0:G)},[P,V,xe,O,G,q]);const Qe=()=>{wt(),te({}),ae({}),Je(s=>s+1)},De=(s,l=0)=>s.map(i=>{const o=i.children.length>0,x=Ge[i.key]??!0,S=(k==null?void 0:k.node.openPath.toLowerCase())===i.openPath.toLowerCase();return t.jsxs("div",{children:[t.jsxs("button",{type:"button",className:`dash-node-row${S?" is-active":""}`,style:{paddingLeft:`${8+l*14}px`},onClick:()=>se(i),children:[o?t.jsx("span",{className:"dash-node-chevron",onClick:E=>{E.stopPropagation(),Ze(W=>({...W,[i.key]:!x}))},children:x?t.jsx(bt,{size:13}):t.jsx(Ae,{size:13})}):t.jsx("span",{className:"dash-node-chevron-spacer"}),t.jsx("span",{className:"dash-node-title",children:i.name})]}),o&&x&&t.jsx("div",{className:"dash-node-children",children:De(i.children,l+1)})]},i.key)}),ie=g.useCallback(()=>{},[]),re=g.useCallback(()=>{},[]);return t.jsxs("div",{className:"dash-workspace","data-testid":"dashboard-workspace",children:[h&&X&&t.jsx("div",{className:"dash-mobile-backdrop",onClick:()=>c==null?void 0:c(),"aria-hidden":"true"}),X&&t.jsxs("div",{className:`sidebar-fade-wrap ${!h&&!p&&C?"is-hover-overlay":""}`,style:{display:"flex",height:"100%",flexShrink:0,position:"relative"},onMouseEnter:()=>{T.current&&(clearTimeout(T.current),T.current=null)},onMouseLeave:()=>{!p&&C&&(T.current&&clearTimeout(T.current),R(!1))},children:[t.jsxs("aside",{className:"dash-sidebar","aria-label":"Nodi Dashboard",style:{width:h?void 0:pe,position:"relative"},children:[t.jsx("div",{className:"dash-sidebar-top",children:t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:()=>{R(!1),h?c==null||c():d==null||d()},title:"Chiudi barra laterale","aria-label":"Chiudi barra laterale",children:t.jsx(Ne,{size:16})})}),t.jsx("div",{className:"dash-sidebar-section-label",children:"Dashboard"}),t.jsx("div",{className:"dash-sidebar-scroll",children:t.jsx("div",{className:"dash-node-list",children:De(I)})}),t.jsx("div",{className:"sidebar-footer-settings-bar",children:t.jsx("button",{type:"button",className:"sidebar-action-btn sidebar-settings-gear-btn",onClick:()=>{c==null||c(),R(!1),j()},title:"Impostazioni","aria-label":"Impostazioni",children:t.jsx(lt,{size:15})})})]}),!h&&t.jsx(dt,{section:"dashboard",side:"left",currentWidth:pe,onChangeWidth:s=>he("dashboard","left",s),onResetWidth:()=>he("dashboard","left",void 0)})]}),t.jsxs("div",{className:"dash-main-shell",children:[t.jsxs("header",{className:"dash-topbar",children:[t.jsxs("div",{className:"dash-topbar-left",children:[!X&&t.jsx("button",{type:"button",className:"dash-icon-btn dash-sidebar-toggle-btn",onMouseEnter:()=>{!h&&!p&&(T.current&&clearTimeout(T.current),R(!0))},onClick:()=>{R(!1),d==null||d()},title:"Apri barra laterale","aria-label":"Apri barra laterale",children:t.jsx(Ne,{size:16})}),t.jsx("nav",{className:"dash-breadcrumb","aria-label":"Percorso dashboard",children:k==null?void 0:k.trail.map((s,l)=>{const i=l===k.trail.length-1;return t.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[l>0&&t.jsx("span",{"aria-hidden":"true",children:"/"}),i?t.jsx("span",{className:"dash-breadcrumb-current",children:s.name}):t.jsx("button",{type:"button",className:"dash-breadcrumb-item",onClick:()=>se(s),children:s.name})]},s.key)})})]}),t.jsxs("div",{className:"dash-topbar-right",children:[t.jsx("button",{type:"button",className:"dash-icon-btn",onClick:Qe,title:"Aggiorna dati dashboard","aria-label":"Aggiorna dati dashboard",children:t.jsx(ut,{size:14})}),t.jsxs("div",{className:"section-switch-chips is-icon-only",role:"navigation","aria-label":"Sezioni applicazione",children:[m&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:m,title:"Note (Alt+1)","aria-label":"Note",children:[t.jsx(mt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Note"})]}),v&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:v,title:"Calendario (Alt+2)","aria-label":"Calendario",children:[t.jsx(ht,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Calendario"}),r&&t.jsx("span",{className:"cal-nav-red-dot",title:"Evento in arrivo entro 15 minuti"})]}),t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only is-active","aria-current":"page",title:"Dashboard","aria-label":"Dashboard",children:[t.jsx(pt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Dashboard"})]}),D&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",onClick:D,title:"Finance (Alt+5)","aria-label":"Finance",children:[t.jsx(gt,{size:14}),t.jsx("span",{className:"section-chip-label",children:"Finance"})]}),_&&t.jsxs("button",{type:"button",className:"section-chip-btn is-icon-only",style:{position:"relative"},onClick:_,title:"Assistente AI (Alt+3)","aria-label":"Assistente AI",children:[t.jsx(ft,{size:14}),t.jsx("span",{className:"section-chip-label",children:"AI"}),t.jsx(yt,{status:u})]})]})]})]}),t.jsx("div",{className:"dash-scroll-canvas",children:t.jsxs("div",{className:"dash-container",children:[t.jsxs("section",{className:"dash-pulse-banner","aria-label":"Stato complessivo",children:[t.jsxs("div",{className:"dash-pulse-top",children:[t.jsxs("div",{className:"dash-pulse-title-group",children:[t.jsx("h1",{className:"dash-pulse-title",children:(k==null?void 0:k.node.name)??"Vita privata"}),t.jsxs("span",{className:`dash-pulse-verdict is-${A.tone.replace("_","-")}`,children:[t.jsx("span",{className:"dash-pulse-verdict-dot","aria-hidden":"true"}),A.verdictLabel]})]}),A.score!==null&&t.jsxs("div",{className:"dash-pulse-score-right",children:[z.length>=2&&(()=>{const o=Math.min(...z,0),x=Math.max(...z,100),S=Math.max(1,x-o),E=z.map((Xe,et)=>{const tt=2+et/Math.max(1,z.length-1)*50,at=2+(1-(Xe-o)/S)*16;return`${tt.toFixed(1)},${at.toFixed(1)}`}),W=E[E.length-1].split(",");return t.jsxs("svg",{className:"dash-pulse-mini-spark",viewBox:"0 0 54 20",width:54,height:20,"aria-hidden":"true",children:[t.jsx("polyline",{fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",points:E.join(" ")}),t.jsx("circle",{cx:W[0],cy:W[1],r:"2",fill:"currentColor"})]})})(),t.jsxs("div",{className:"dash-pulse-score-block",title:`Voto settimanale ${A.weekLabel} · ${A.summaryText}`,children:[t.jsx("span",{className:"dash-pulse-score-num","aria-label":`Voto settimanale ${A.weekLabel}: ${A.score} su 100`,children:A.score}),t.jsxs("span",{className:"dash-pulse-score-meta",children:[A.weekLabel,A.delta!==null?` · ${A.delta>0?"+":""}${A.delta}`:""]})]})]})]}),t.jsx("p",{className:"dash-pulse-summary",children:A.summaryText})]}),k&&k.node.children.length>0&&t.jsx("div",{className:"dash-subnodes-strip","aria-label":"Sotto-dashboard",children:k.node.children.map(s=>t.jsxs("button",{type:"button",className:"dash-subnode-pill",onClick:()=>se(s),children:[t.jsx("span",{children:s.name}),t.jsx(Ae,{size:13})]},s.key))}),_e?t.jsx("div",{className:"notion-metric-loading",children:"Caricamento scheda…"}):oe.map((s,l)=>t.jsxs("section",{className:"dash-section",children:[s.heading&&t.jsx("h2",{className:"dash-section-heading",children:s.heading}),s.rows.map((i,o)=>i.kind==="pair"?t.jsxs("div",{className:"dash-blocks-pair",children:[t.jsx(ce,{block:i.left,readOnly:!0,onUpdateConfig:ie,onDeleteBlock:re,onOpenPage:w,onMetricsEvaluated:ne}),t.jsx(ce,{block:i.right,readOnly:!0,onUpdateConfig:ie,onDeleteBlock:re,onOpenPage:w,onMetricsEvaluated:ne})]},`row-${o}`):t.jsx("div",{className:"dash-blocks-single",children:t.jsx(ce,{block:i.block,readOnly:!0,onUpdateConfig:ie,onDeleteBlock:re,onOpenPage:w,onMetricsEvaluated:ne})},`row-${o}`))]},`sec-${N}-${l}-${O}`))]})})]})]})}export{Vt as DashboardWorkspace};
