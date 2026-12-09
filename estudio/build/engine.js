/* ================= MOTOR: Ruta guiada · Pruébate · Reproductor de ejercicios ================= */
(function(){
"use strict";
const A=window.APP;if(!A)return;
const {S,save,toast,esc,$,$$,BLOCKS,DOT,SHORT}=A;
const BANK=JSON.parse(document.getElementById("bank").textContent);
const BY={};BANK.forEach(q=>BY[q.id]=q);
const Q=S.q=Object.assign({items:{},att:[],steps:{},xp:0,days:{},onb:false,run:null,fix:[]},S.q||{});
const today=()=>A.iso(new Date());
const addDays=(s,n)=>{const d=A.parseD(s);d.setDate(d.getDate()+n);return A.iso(d);};
const CONCEPTS=$$("article.concept:not(.compact)").filter(a=>a.id).map(a=>({id:a.id,title:$("h3",a).textContent,level:+a.dataset.level||3,block:a.closest("section.panel").dataset.block,el:a}));
const CT={};CONCEPTS.forEach(c=>CT[c.id]=c);
const strip=s=>String(s).replace(/<[^>]+>/g,"");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim();
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;let p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[n];}
const TYPE={mcq:"Opción múltiple",multi:"Varias correctas",tf:"Verdadero o falso",fill:"Completa",match:"Relaciona",order:"Ordena los pasos",open:"Explica",blurt:"Blurting"};

/* ---------- estadísticas por pregunta (Leitner corto: hoy → +1 → +2 → dominada) ---------- */
function record(q,score,conf){
  const it=Q.items[q.id]=Q.items[q.id]||{n:0,box:0,cw:0};
  it.n++;it.last=score;it.at=today();
  if(score>=.8){it.box=Math.min(4,(it.box||0)+1);}else{it.box=1;if(conf==="s")it.cw=(it.cw||0)+1;}
  const ex=(S.exam||"").slice(0,10);
  it.due=it.box===1?today():it.box===2?addDays(today(),1):it.box===3?addDays(today(),2):(ex?addDays(ex,-1):addDays(today(),4));
  Q.xp+=Math.round(score*10);Q.days[today()]=1;
}
const isDue=id=>{const it=Q.items[id];return it&&it.box<4&&it.due<=today();};
const dueIds=()=>BANK.filter(q=>isDue(q.id)).map(q=>q.id);
const wrongIds=()=>BANK.filter(q=>{const it=Q.items[q.id];return it&&it.last<.8;}).map(q=>q.id);
function mastery(cid){const qs=BANK.filter(q=>q.concept===cid);const seen=qs.filter(q=>Q.items[q.id]);
  if(!seen.length)return {m:null,n:0,total:qs.length};
  const avg=seen.reduce((s,q)=>s+Q.items[q.id].last,0)/seen.length;
  const cw=seen.some(q=>Q.items[q.id].cw&&Q.items[q.id].last<.8);
  return {m:avg*Math.min(1,seen.length/3),n:seen.length,total:qs.length,cw};}
const LW={1:3,2:2,3:1};
function weight(q){const it=Q.items[q.id];let w=LW[q.level]||1;
  w*=it?(1+(1-it.last)*2.5)*(it.box>=4?.3:1):1.6;if(q.src==="examen")w*=1.3;return w;}

/* unidades: las preguntas con el mismo group (p. ej. el árbol rojo-negro) van juntas y en orden */
function units(pool){const g={},out=[];pool.forEach(q=>{if(q.group){if(!g[q.group]){g[q.group]=[];out.push(g[q.group]);}g[q.group].push(q);}else out.push([q]);});return out;}
function pick(pool,n,wf=weight){
  let us=units(pool).map(u=>({u,w:Math.max(...u.map(wf))})),out=[];
  while(out.length<n&&us.length){const tot=us.reduce((s,x)=>s+x.w,0);let r=Math.random()*tot,k=0;
    for(;k<us.length-1;k++){r-=us[k].w;if(r<=0)break;}
    if(out.length+us[k].u.length<=n+2)out.push(...us[k].u);us.splice(k,1);}
  return out;}
function interleave(qs){const by={};qs.forEach(q=>(by[q.block]=by[q.block]||[]).push(q));
  const ks=Object.keys(by),out=[];let i=0;while(out.length<qs.length){const b=by[ks[i%ks.length]];if(b.length){const q=b.shift();out.push(q);
    if(q.group)while(b.length&&b[0].group===q.group)out.push(b.shift());}i++;}return out;}
const blockOrder=qs=>Object.keys(BLOCKS).flatMap(b=>qs.filter(q=>q.block===b));

/* ---------- catálogo de exámenes ---------- */
const EX={
 diag:{t:"Diagnóstico",ic:"◎",d:"2–3 preguntas por bloque para saber de dónde partes. No cuenta para nada: responde sin ver.",mins:15,mode:"learn",
   pick:()=>interleave(Object.keys(BLOCKS).flatMap(b=>{let p=BANK.filter(q=>q.block===b&&q.diag&&!q.group);
     if(p.length<2)p=p.concat(pick(BANK.filter(q=>q.block===b&&q.level===1&&q.type!=="open"&&!q.group&&!p.includes(q)),2-p.length));return shuffle(p).slice(0,3);}))},
 mixed:{t:"Quiz mezclado",ic:"⇄",d:"12 preguntas intercaladas de los 6 bloques, con más peso en lo que fallas.",mins:15,mode:"learn",pick:()=>interleave(pick(BANK.filter(q=>q.type!=="open"),12))},
 feyn:{t:"Feynman: explica 3 conceptos",ic:"✎",d:"3 preguntas abiertas de Nivel 1. Escribe tu explicación y compárala con la rúbrica.",mins:25,mode:"learn",pick:()=>pick(BANK.filter(q=>q.type==="open"&&q.level===1),3)},
 mock1:{t:"Simulacro 1",ic:"⏱",d:"15 preguntas en 40 min, sin retroalimentación hasta entregar. Como el examen.",mins:40,mode:"exam",
   pick:()=>blockOrder(pick(BANK.filter(q=>q.level<3),15,q=>weight(q)*(q.level===1?2:1)))},
 mock2:{t:"Simulacro 2 (completo)",ic:"⏱",d:"30 preguntas: unas 24 tomadas de las preguntas reales de examen y el resto de Nivel 1. 90 min.",mins:90,mode:"exam",
   pick:()=>{const real=pick(BANK.filter(q=>q.src==="examen"),24,q=>weight(q)*(q.type==="open"?1.5:1));return blockOrder(real.concat(pick(BANK.filter(q=>q.src!=="examen"&&q.level===1&&!real.includes(q)),Math.max(0,30-real.length))));}},
 errors:{t:"Repaso de errores",ic:"↺",d:"Solo lo que has fallado y todavía no corriges.",mins:15,mode:"learn",pick:()=>pick(wrongIds().map(id=>BY[id]),15,q=>weight(q)*(Q.items[q.id].cw?2:1))},
 review:{t:"Repaso espaciado",ic:"▤",d:"Las preguntas que hoy tocan según tus cajas de repaso (hoy → +1 día → +2 días → dominada).",mins:15,mode:"learn",pick:()=>interleave(shuffle(dueIds().map(id=>BY[id])).slice(0,20))},
};
Object.keys(BLOCKS).forEach(b=>{
  EX["b-"+b]={t:"Quiz: "+BLOCKS[b],block:b,d:"10 preguntas de "+SHORT[b]+", prioriza Nivel 1 y lo que fallas.",mins:15,mode:"learn",pick:()=>pick(BANK.filter(q=>q.block===b),10)};
  EX["blurt-"+b]={t:"Blurting: "+SHORT[b],block:b,d:"Hoja en blanco: escribe todo lo que recuerdes de "+SHORT[b]+" y luego compáralo con la lista de conceptos.",mins:10,mode:"blurt",pick:()=>[]};
});
function exDef(id){
  if(EX[id])return EX[id];
  if(id.startsWith("c-")&&CT[id])return {t:"Concepto: "+CT[id].title,mins:8,mode:"learn",pick:()=>pick(BANK.filter(q=>q.concept===id),5,q=>1+Math.random())};
  if(id==="fix")return {t:"Refuerzo de lo fallado",mins:10,mode:"learn",pick:()=>pick(BANK.filter(q=>Q.fix.includes(q.concept)),6)};
  if(id==="retry")return {t:"Repetir errores del último intento",mins:10,mode:"learn",pick:()=>((Q.att[0]||{}).wrong||[]).map(i=>BY[i]).filter(Boolean)};
  return null;}

/* ---------- ruta (sigue el PLAN de 6 días) ---------- */
const ROUTE=[
 [{id:"diag",ex:"diag",t:"Diagnóstico",s:"15 min · línea base de los 6 bloques"},{id:"r-fund",read:"fund",t:"Lee Percepción: datos, canales, expresividad, color, recomendaciones",s:"Teoría · 2–3 h"},
  {id:"q-fund",ex:"b-fund",t:"Quiz de Percepción",s:"10 preguntas · meta 70 %"},{id:"l-p1d",lab:"p1d",t:"Reto P1: cajas del RTT por tecnología",s:"Laboratorio · código"},{id:"bl-fund",ex:"blurt-fund",t:"Blurting de Percepción",s:"5–10 min de hoja en blanco"}],
 [{id:"rv-2",ex:"review",t:"Repaso espaciado",s:"Lo que toca hoy"},{id:"r-ggp",read:"ggp",t:"Lee ggplot2: gramática, dplyr, líneas, barras, áreas",s:"Teoría · 2–3 h"},
  {id:"l-f1",lab:"f1",t:"Reto F1: líneas por tecnología",s:"Laboratorio · pregunta 1 del final"},{id:"l-f2",lab:"f2",t:"Reto F2: áreas urbano/rural",s:"Laboratorio · pregunta 2"},{id:"l-f3",lab:"f3",t:"Reto F3: barras por edad",s:"Laboratorio · pregunta 3"},
  {id:"q-ggp",ex:"b-ggp",t:"Quiz de ggplot2",s:"10 preguntas · meta 70 %"}],
 [{id:"rv-3",ex:"review",t:"Repaso espaciado",s:"Lo que toca hoy"},{id:"r-dist",read:"dist",t:"Lee Distribuciones: histograma, caja, pastel, pirámide",s:"Teoría · 1–2 h"},
  {id:"l-f4",lab:"f4",t:"Reto F4: pirámide hombres/mujeres",s:"Laboratorio · pregunta 4"},{id:"r-red",read:"red",t:"Lee Redes: centralidad, modelos, ggraph, árboles",s:"Teoría · 2 h"},
  {id:"l-tred",lab:"t-red",t:"Reto: red LadaFb con ggraph",s:"Laboratorio"},{id:"mx-3",ex:"mixed",t:"Quiz mezclado",s:"Intercalado, con más peso en lo débil"}],
 [{id:"rv-4",ex:"review",t:"Repaso espaciado",s:"Lo que toca hoy"},{id:"r-geo",read:"geo",t:"Lee Mapas: vector, CRS, coropletas, raster, Leaflet",s:"Teoría · 2 h"},
  {id:"l-f5",lab:"f5",t:"Reto F5: coropleta por entidad",s:"Laboratorio · pregunta 5"},{id:"q-geo",ex:"b-geo",t:"Quiz de Mapas",s:"10 preguntas · meta 70 %"},{id:"bl-geo",ex:"blurt-geo",t:"Blurting de Mapas",s:"5–10 min"}],
 [{id:"rv-5",ex:"review",t:"Repaso espaciado",s:"Lo que toca hoy"},{id:"r-inter",read:"inter",t:"Lee Shiny, cuadros de mando y Tableau",s:"Teoría · 2 h"},
  {id:"l-f6",lab:"f6",t:"Reto F6: cuadro de mando en Shiny",s:"Laboratorio · pregunta 6"},{id:"l-f7a",lab:"f7a",t:"Reto F7a: dashboard de ventas (en R)",s:"Laboratorio · pregunta 7"},
  {id:"m1",ex:"mock1",t:"Simulacro 1 (teoría)",s:"15 preguntas · 40 min"},{id:"fy-5",ex:"feyn",t:"Feynman: explica 3 conceptos",s:"Abiertas con rúbrica"}],
 [{id:"xp",lab:"__exam",t:"Examen práctico completo",s:"Laboratorio · 7 retos del final · 90 min"},{id:"m2",ex:"mock2",t:"Simulacro 2 (teoría)",s:"~30 preguntas · 90 min"},{id:"er-6",ex:"errors",t:"Repaso ligero de errores",s:"Nada nuevo"},{id:"zz",note:1,t:"Dormir 7–9 h",s:"El último día solo se repasa"}]
];
const STEPS=ROUTE.flat();ROUTE.forEach((d,i)=>d.forEach(s=>s.day=i));
const readDone=b=>CONCEPTS.filter(c=>c.block===b&&c.level===1).every(c=>S.tracked[c.id]);
const labDone=id=>{const L=S.lab||{};return id==="__exam"?!!L.examDone:!!(L.done&&L.done[id]);};
const stepDone=s=>!!(Q.steps[s.id]&&Q.steps[s.id].done)||(s.read&&readDone(s.read))||(s.lab&&labDone(s.lab));
function stepOpen(s){if(s.ex)return startEx(s.ex,s.id);
  if(s.lab){if(window.LABOPEN)LABOPEN(s.lab);return;}
  if(s.read){location.hash="#"+s.read;toast("Lee y marca «Dominado» en cada concepto. Luego vuelve con Continuar.");return;}
  markStep(s.id,true);}
function markStep(id,v){Q.steps[id]=Object.assign(Q.steps[id]||{},{done:v,at:today()});save();renderAll();}

/* ---------- siguiente paso ---------- */
function nextStep(){
  const ti=A.todayIdx();
  if(Q.run)return {t:"Reanudar: "+Q.run.title,why:"Lo dejaste a medias en la pregunta "+(Q.run.i+1)+" de "+Q.run.qs.length+". Se guardó tu avance.",go:resume};
  if(!stepDone(STEPS[0]))return {t:"Hacer el diagnóstico",why:"Aún no hay línea base. Son unas 12 preguntas (~15 min) y con eso sabremos qué reforzar primero.",go:()=>stepOpen(STEPS[0]),step:"diag"};
  if(Q.fix.length){const names=Q.fix.map(c=>CT[c]?CT[c].title.split(":")[0]:c).slice(0,2).join(" · ");
    return {t:"Refuerzo: "+names,why:"Fallaste esto en tu último intento. Repásalo ahora, mientras está fresco (6 preguntas).",go:()=>startEx("fix"),alt:{t:"Antes leer la tarjeta",go:()=>{location.hash="#"+Q.fix[0];}}};}
  const due=dueIds().filter(id=>Q.items[id].at<today()).length;
  if(due>=6)return {t:"Repaso espaciado ("+Math.min(due,20)+" preguntas)",why:"Tienes "+due+" preguntas que tocan hoy. Repasar en el momento justo es lo que más ayuda a recordar.",go:()=>startEx("review")};
  const cand=STEPS.filter(s=>!stepDone(s)&&!s.note);
  const s=cand.find(s=>s.day<=Math.max(ti,0))||cand[0];
  if(s){const late=s.day<ti?" (venía del día "+(s.day+1)+")":"";
    return {t:s.t,why:(s.lab?"Toca código"+late+": escribe tu solución sin ver la de la teoría, ejecútala y pulsa Comprobar.":s.read?"Toca teoría"+late+". Lee cada concepto, haz su «Tu turno» y márcalo como dominado.":s.ex&&s.ex.startsWith("blurt")?"Cierra el bloque sacando todo de memoria"+late+": es lo que mejor fija lo leído.":"Paso del día "+(s.day+1)+late+": "+s.s+"."),go:()=>stepOpen(s),step:s.id,
      alt:s.read?{t:"Mejor, hazme el quiz de "+SHORT[s.read]+" directo",go:()=>startEx("b-"+s.read,"q-"+s.read)}:null};}
  return {t:"Quiz mezclado de lo más débil",why:"Ya completaste la ruta. Sigue intercalando lo que más fallas.",go:()=>startEx("mixed")};
}
const goNext=()=>nextStep().go();
window.GO_NEXT=goNext;

/* ---------- reproductor ---------- */
const dlg=document.createElement("dialog");dlg.className="player";dlg.id="player";dlg.setAttribute("aria-labelledby","plTitle");
dlg.innerHTML="<div class='pl-top'><div class='pl-row'><button class='pl-x' id='plX' type='button' aria-label='Salir (se guarda tu avance)' title='Salir (se guarda tu avance)'>✕</button><span class='ttl' id='plTitle'></span><span class='clock' id='plClock'></span><span class='cnt' id='plCnt'></span></div><div class='pl-bar'><i id='plBar'></i></div></div><div class='pl-body' id='plBody'></div><div class='pl-foot'><div class='in' id='plFoot'></div></div>";
document.body.appendChild(dlg);
let R=null,clockInt=null;
const cur=()=>BY[R.qs[R.i]];
const persist=()=>{Q.run=R&&!R.over?R:null;save();};

function startEx(id,step){
  const d=exDef(id);if(!d)return;
  if(Q.run&&Q.run.ex===id){resume();return;}
  if(Q.run&&!confirm("Tienes «"+Q.run.title+"» a medias. ¿Descartarlo y empezar otro?"))return;
  const qs=d.pick().filter(Boolean);
  if(d.mode!=="blurt"&&!qs.length){toast(id==="review"?"Nada pendiente de repaso hoy 🎉":id==="errors"?"No tienes errores pendientes 🎉":"No hay preguntas para esto todavía");return;}
  R={ex:id,step:step||null,title:d.t,mode:d.mode,block:d.block||null,qs:qs.map(q=>q.id),i:0,ans:{},perm:{},mins:d.mins,used:0,start:Date.now(),requeued:{},hints:{}};
  if(d.mode==="blurt"){R.phase="write";R.text="";R.bm=5;}
  persist();openPlayer();}
function resume(){if(!Q.run)return;R=Q.run;if(R.qs.some(id=>!BY[id])){R.qs=R.qs.filter(id=>BY[id]);R.i=Math.min(R.i,Math.max(0,R.qs.length-1));}openPlayer();}
function openPlayer(){if(!dlg.open)dlg.showModal();document.body.style.overflow="hidden";render();startClock();}
function closePlayer(){clearInterval(clockInt);if(dlg.open)dlg.close();document.body.style.overflow="";persist();renderAll();}
$("#plX").onclick=()=>{closePlayer();if(Q.run)toast("Avance guardado. Retómalo con Continuar.");};
dlg.addEventListener("cancel",e=>{e.preventDefault();$("#plX").click();});

function startClock(){clearInterval(clockInt);const c=$("#plClock");c.textContent="";
  if(!R||R.over)return;
  const timed=R.mode==="exam"||(R.mode==="blurt"&&R.phase==="write"&&R.bstart);
  if(!timed)return;
  const tick=()=>{R.used++;const lim=(R.mode==="blurt"?R.bm:R.mins)*60,left=Math.max(0,lim-R.used);
    c.textContent="⏱ "+String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");c.classList.toggle("low",left<=60);
    if(R.used%10===0)persist();
    if(left<=0){clearInterval(clockInt);if(R.mode==="exam"){toast("Se acabó el tiempo: entregando");deliver();}else{toast("Tiempo: ahora compara");blurtCheck();}}};
  R.used--;tick();clockInt=setInterval(tick,1000);}

function head(n,i,label){$("#plTitle").textContent=R.title;$("#plCnt").textContent=label||(i+1)+" / "+n;$("#plBar").style.width=Math.round(i/n*100)+"%";}

/* árbol rojo-negro: [valor,"b"|"r",izq,der] — negro = círculo relleno, rojo = anillo grueso (forma, no solo color) */
function drawRB(t){if(!t)return "";const nodes=[];let k=0;
  (function walk(n,d){if(!n)return;walk(n[2],d+1);nodes.push({v:n[0],c:n[1],d,x:k++,n});walk(n[3],d+1);})(t,0);
  const W=Math.max(320,nodes.length*52),H=(Math.max(...nodes.map(n=>n.d))+1)*62+20,X=n=>26+n.x*(W-52)/Math.max(1,nodes.length-1),Y=n=>30+n.d*62;
  const pos=new Map(nodes.map(o=>[o.n,o]));let e="",c="";
  nodes.forEach(o=>[o.n[2],o.n[3]].forEach(ch=>{if(ch){const p=pos.get(ch);e+="<line x1='"+X(o)+"' y1='"+Y(o)+"' x2='"+X(p)+"' y2='"+Y(p)+"' stroke='var(--line)' stroke-width='1.5'/>";}}));
  nodes.forEach(o=>{const b=o.c==="b";c+="<circle cx='"+X(o)+"' cy='"+Y(o)+"' r='19' fill='"+(b?"var(--ink)":"var(--surface)")+"' stroke='"+(b?"var(--ink)":"var(--accent2)")+"' stroke-width='"+(b?2:4)+"'/><text x='"+X(o)+"' y='"+(Y(o)+5)+"' text-anchor='middle' fill='"+(b?"var(--bg)":"var(--accent2)")+"'>"+esc(o.v)+"</text>";});
  return "<svg class='rbt' viewBox='0 0 "+W+" "+H+"' role='img' aria-label='Árbol: "+nodes.map(o=>o.v+(o.c==="b"?" negro":" rojo")).join(", ")+"'>"+e+c+"</svg><div style='font-size:13px;color:var(--muted);text-align:center'>● relleno = negro · ◯ anillo grueso = rojo</div>";}

function perm(q,key,n){const k=q.id+key;if(!R.perm[k]){let p=[...Array(n).keys()];
    const fixed=key==="o"&&q.options&&q.options.some(o=>/(todas|ninguna) las anteriores|ambas|a y b/i.test(o));R.perm[k]=fixed?p:shuffle(p);}return R.perm[k];}

function render(){
  if(R.mode==="blurt")return renderBlurt();
  if(R.phase==="grade")return renderGrade();
  const q=cur(),a=R.ans[q.id]||{},n=R.qs.length,learn=R.mode==="learn",checked=learn&&a.done;
  head(n,R.i);
  const c=CT[q.concept];
  let h="";
  if(!learn)h+="<div class='navq' aria-label='Ir a la pregunta'>"+R.qs.map((id,j)=>"<button type='button' data-j='"+j+"' class='"+(R.ans[id]&&R.ans[id].v!=null&&R.ans[id].v!==""?"ans ":"")+(j===R.i?"cur":"")+"' aria-label='Pregunta "+(j+1)+"'>"+(j+1)+"</button>").join("")+"</div>";
  h+="<div class='pl-meta'><span><span class='dot' style='--c:"+DOT[q.block]+"'></span> "+SHORT[q.block]+"</span>"+(c?"<span>"+esc(c.title)+"</span>":"")+"<span>"+TYPE[q.type]+"</span>"+(q.src==="examen"?"<span class='src'>★ Pregunta de examen</span>":"")+"</div>";
  if(q.stem||q.tree)h+="<div class='stem'>"+(q.stem||"")+drawRB(q.tree)+"</div>";
  h+="<p class='qtext' id='qt'>"+q.q+"</p>";
  h+=inputUI(q,a,checked);
  if(q.type!=="open"&&!checked)h+="<div class='conf' role='group' aria-label='¿Qué tan seguro estás?'>¿Qué tan seguro estás? "+[["s","Seguro"],["d","Dudo"],["g","Adiviné"]].map(([k,l])=>"<button type='button' data-conf='"+k+"' aria-pressed='"+(a.conf===k)+"'>"+l+"</button>").join("")+"</div>";
  if(R.hints[q.id]&&!checked)h+="<div class='hintbox'>Pista: "+hintText(q)+"</div>";
  h+="<div id='fb' aria-live='polite'>"+(checked?feedback(q,a):"")+"</div>";
  $("#plBody").innerHTML=h;
  bindInput(q,a,checked);
  $$(".conf button").forEach(b=>b.onclick=()=>{a.conf=b.dataset.conf;R.ans[q.id]=a;persist();$$(".conf button").forEach(x=>x.setAttribute("aria-pressed",x===b));});
  $$(".navq button").forEach(b=>b.onclick=()=>{saveV();R.i=+b.dataset.j;persist();render();});
  if(checked&&q.type==="open")bindRubric(q,a);
  // pie
  let f="";
  if(learn){
    if(!checked){f+=(q.type!=="open"&&!R.hints[q.id]?"<button class='link' id='bHint' type='button'>Pista (H)</button>":"")+"<button class='link' id='bIdk' type='button'>No lo sé</button><span class='sp'></span><span class='keys'>1–9 elegir · Enter comprobar</span><button class='btn primary' id='bCheck' type='button'>"+(q.type==="open"?"Ver rúbrica":"Comprobar")+"</button>";}
    else f+=(c?"<button class='link' id='bTheory' type='button'>Ver teoría ↗</button>":"")+"<span class='sp'></span><span class='keys'>Enter continuar</span><button class='btn primary' id='bNext' type='button'>"+(q.type==="open"&&a.score==null?"Calificar y continuar":R.i<n-1?"Continuar":"Ver resultados")+"</button>";
  }else{
    f+="<button class='btn' id='bPrev' type='button' "+(R.i?"":"disabled")+">← Anterior</button><span class='sp'></span><span class='keys'>Enter siguiente</span>"+(R.i<n-1?"<button class='btn primary' id='bNextE' type='button'>Siguiente →</button>":"")+"<button class='btn"+(R.i===n-1?" primary":"")+"' id='bDeliver' type='button'>Entregar</button>";
  }
  $("#plFoot").innerHTML=f;
  const on=(id,fn)=>{const e=$("#"+id);if(e)e.onclick=fn;};
  on("bHint",()=>{saveV();R.hints[q.id]=1;persist();render();});
  on("bIdk",()=>{saveV();check(true);});
  on("bCheck",()=>{saveV();check(false);});
  on("bNext",()=>{if(q.type==="open"&&a.score==null)gradeOpen(q,a);advance();});
  on("bTheory",()=>{persist();closePlayer();location.hash="#"+q.concept;toast("Tu quiz quedó guardado: vuelve con Continuar");});
  on("bPrev",()=>{saveV();R.i--;persist();render();});
  on("bNextE",()=>{saveV();R.i++;persist();render();});
  on("bDeliver",()=>{saveV();const un=R.qs.filter(id=>{const v=(R.ans[id]||{}).v;return v==null||v===""||(Array.isArray(v)&&!v.length);}).length;
    if(un&&!confirm("Te faltan "+un+" sin responder. ¿Entregar de todos modos?"))return;deliver();});
  $("#plBody").scrollTop=0;dlg.scrollTop=0;
  const first=$("#plBody input:not([disabled]),#plBody textarea:not([disabled]),#plBody .match button,#plBody ol.order button");
  if(first&&!checked)setTimeout(()=>first.focus({preventScroll:true}),30);else{const nb=$("#bNext");if(nb)nb.focus({preventScroll:true});}
}

function inputUI(q,a,dis){const D=dis?" disabled":"",v=a.v;
  switch(q.type){
  case "mcq":{const p=perm(q,"o",q.options.length);let h="<fieldset class='opts'><legend>Opciones</legend>";
    p.forEach((oi,k)=>{const cls=dis?(oi===q.answer?" ok":v===oi?" bad":""):"";
      h+="<label class='opt"+cls+"'><input type='radio' name='r' value='"+oi+"'"+(v===oi?" checked":"")+D+"><span class='kb'>"+(k+1)+"</span><span>"+q.options[oi]+"</span>"+(dis&&oi===q.answer?"<span class='mk'>✓</span>":dis&&v===oi?"<span class='mk'>✗</span>":"")+"</label>";});
    if(R.hints[q.id]&&!dis){}return h+"</fieldset>";}
  case "multi":{const p=perm(q,"o",q.options.length),sel=v||[];let h="<p style='color:var(--muted);font-size:14px;margin:-8px 0 12px'>Marca todas las correctas.</p><fieldset class='opts'><legend>Opciones</legend>";
    p.forEach((oi,k)=>{const good=q.answer.includes(oi),on=sel.includes(oi),cls=dis?(good?" ok":on?" bad":""):"";
      h+="<label class='opt"+cls+"'><input type='checkbox' value='"+oi+"'"+(on?" checked":"")+D+"><span class='kb'>"+(k+1)+"</span><span>"+q.options[oi]+"</span>"+(dis&&good?"<span class='mk'>✓</span>":dis&&on?"<span class='mk'>✗</span>":"")+"</label>";});
    return h+"</fieldset>";}
  case "tf":return "<fieldset class='opts tfrow'><legend>Verdadero o falso</legend>"+[[true,"Verdadero"],[false,"Falso"]].map(([b,l],k)=>{const cls=dis?(b===q.answer?" ok":v===b?" bad":""):"";
      return "<label class='opt"+cls+"'><input type='radio' name='r' value='"+b+"'"+(v===b?" checked":"")+D+"><span class='kb'>"+(k+1)+"</span><span>"+l+"</span></label>";}).join("")+"</fieldset>";
  case "fill":return "<label class='sr' for='fillIn'>Tu respuesta</label><input id='fillIn' class='fill"+(dis?(a.score>=.8?" ok":" bad"):"")+"' autocomplete='off' spellcheck='false' placeholder='Escribe tu respuesta…' value='"+esc(v||"")+"'"+D+">";
  case "match":{const L=q.pairs.map(p=>p[0]),p=perm(q,"m",q.pairs.length),m=v||{};const num={};let c=1;Object.keys(m).forEach(li=>num[li]=c++);
    let h="<div class='match'><p class='hint'>Toca un término y luego su descripción. Toca un par ya hecho para deshacerlo.</p><div class='col' role='group' aria-label='Términos'>";
    L.forEach((t,li)=>{const pr=m[li]!=null,cls=dis?(m[li]===li?" ok":" bad"):"";h+="<button type='button' data-l='"+li+"'"+(pr?" data-p='"+num[li]+"'":"")+" class='"+cls+"'"+D+">"+t+(dis&&m[li]!==li?" <small style='color:var(--muted)'>→ "+esc(strip(q.pairs[li][1]).slice(0,60))+"…</small>":"")+"</button>";});
    h+="</div><div class='col' role='group' aria-label='Descripciones'>";
    p.forEach(ri=>{const li=Object.keys(m).find(k=>m[k]===ri);const cls=dis&&li!=null?(+li===ri?" ok":" bad"):"";h+="<button type='button' data-r='"+ri+"'"+(li!=null?" data-p='"+num[li]+"'":"")+" class='"+cls+"'"+D+">"+q.pairs[ri][1]+"</button>";});
    return h+"</div></div>";}
  case "order":{if(!a.v){a.v=perm(q,"s",q.steps.length).slice();R.ans[q.id]=a;}const o=a.v;
    return "<p style='color:var(--muted);font-size:14px;margin:-8px 0 12px'>Usa ↑ y ↓ para ponerlos en orden.</p><ol class='order'>"+o.map((si,k)=>"<li class='"+(dis?(si===k?"ok":"bad"):"")+"'><span>"+(q.code?"<code class='pl'>"+esc(q.steps[si])+"</code>":q.steps[si])+"</span>"+(dis?(si===k?"✓":"<small style='color:var(--muted)'>va en "+(si+1)+"</small>"):"<button type='button' data-up='"+k+"' aria-label='Subir paso "+(k+1)+"'"+(k?"":" disabled")+">↑</button><button type='button' data-dn='"+k+"' aria-label='Bajar paso "+(k+1)+"'"+(k<o.length-1?"":" disabled")+">↓</button>")+"</li>").join("")+"</ol>";}
  case "open":return "<label class='sr' for='openIn'>Tu explicación</label><textarea id='openIn' class='open' placeholder='Explica con tus palabras: definición → componentes → paso a paso → ejemplo → ventaja o límite.'"+D+">"+esc(v||"")+"</textarea>";
  }return "";}

let msel=null;
function bindInput(q,a,dis){if(dis)return;
  if(q.type==="match"){msel=null;$$(".match button").forEach(b=>b.onclick=()=>{const m=a.v=a.v||{};R.ans[q.id]=a;
      if(b.dataset.p){if(b.dataset.l!=null)delete m[b.dataset.l];else{const li=Object.keys(m).find(k=>m[k]===+b.dataset.r);delete m[li];}msel=null;persist();rerenderKeep();return;}
      if(b.dataset.l!=null){msel=+b.dataset.l;$$(".match button").forEach(x=>x.classList.toggle("sel",x===b));return;}
      if(msel==null){toast("Primero toca un término de la izquierda");return;}
      m[msel]=+b.dataset.r;msel=null;persist();rerenderKeep();});}
  if(q.type==="order")$$("ol.order button").forEach(b=>b.onclick=()=>{const o=a.v,k=+(b.dataset.up??b.dataset.dn),j=b.dataset.up!=null?k-1:k+1;[o[k],o[j]]=[o[j],o[k]];persist();rerenderKeep(b.dataset.up!=null?"[data-up='"+j+"']":"[data-dn='"+j+"']");});
  $$("#plBody input,#plBody textarea").forEach(e=>e.oninput=e.onchange=()=>{saveV();if(R.mode==="exam")$$(".navq button")[R.i]&&$$(".navq button")[R.i].classList.add("ans");});
}
function rerenderKeep(sel){const y=dlg.scrollTop;render();dlg.scrollTop=y;if(sel){const e=$("#plBody "+sel);if(e&&!e.disabled)e.focus();}}
function saveV(){const q=cur();if(!q)return;const a=R.ans[q.id]=R.ans[q.id]||{};if(R.mode==="learn"&&a.done)return;
  if(q.type==="mcq"){const e=$("#plBody input[name=r]:checked");a.v=e?+e.value:null;}
  if(q.type==="tf"){const e=$("#plBody input[name=r]:checked");a.v=e?e.value==="true":null;}
  if(q.type==="multi")a.v=$$("#plBody input[type=checkbox]:checked").map(e=>+e.value);
  if(q.type==="fill"){const e=$("#fillIn");if(e)a.v=e.value;}
  if(q.type==="open"){const e=$("#openIn");if(e)a.v=e.value;}
  persist();}

function grade(q,v){
  switch(q.type){
  case "mcq":return v===q.answer?1:0;
  case "tf":return v===q.answer?1:0;
  case "multi":{v=v||[];const hit=v.filter(x=>q.answer.includes(x)).length,bad=v.length-hit;return Math.max(0,(hit-bad)/q.answer.length);}
  case "fill":{const s=norm(v||"");if(!s)return 0;return q.answer.some(x=>{const t=norm(x);return s===t||(t.length>=5&&lev(s,t)<=1)||(t.length>=10&&lev(s,t)<=2)||((" "+s+" ").includes(" "+t+" ")&&s.length<=t.length+14);})?1:0;}
  case "match":{const m=v||{};return q.pairs.filter((_,i)=>m[i]===i).length/q.pairs.length;}
  case "order":{const o=v||[];if(o.every((x,i)=>x===i))return 1;return .6*o.filter((x,i)=>x===i).length/o.length;}
  }return null;}
function hintText(q){switch(q.type){
  case "mcq":{const w=q.options.map((_,i)=>i).filter(i=>i!==q.answer);return "no es «"+strip(q.options[w[q.id.length%w.length]])+"».";}
  case "multi":return "son "+q.answer.length+" correctas.";
  case "tf":return "relee cada palabra: la trampa suele estar en un «siempre», «solo» o en el sujeto.";
  case "fill":{const t=q.answer[0];return "empieza con «"+t.slice(0,Math.max(1,Math.floor(t.length/4)))+"» y tiene "+t.length+" caracteres.";}
  case "match":return "«"+strip(q.pairs[0][0])+"» va con «"+strip(q.pairs[0][1]).slice(0,70)+"…».";
  case "order":return "el primer paso es «"+strip(q.steps[0]).slice(0,90)+"».";}return "";}
function answerText(q){switch(q.type){
  case "mcq":return q.options[q.answer];case "tf":return q.answer?"Verdadero":"Falso";
  case "multi":return q.answer.map(i=>q.options[i]).join(" · ");case "fill":return q.answer[0];
  case "match":return q.pairs.map(p=>"<b>"+p[0]+"</b> → "+p[1]).join("<br>");
  case "order":return q.steps.map((s,i)=>(i+1)+". "+(q.code?"<code>"+esc(s)+"</code>":s)).join("<br>");case "open":return q.model;}return "";}
function check(idk){const q=cur(),a=R.ans[q.id]=R.ans[q.id]||{};
  if(!idk&&q.type!=="open"){const v=a.v;if(v==null||v===""||(Array.isArray(v)&&!v.length)||(q.type==="match"&&Object.keys(v).length<q.pairs.length)){toast(q.type==="match"?"Completa todos los pares (o «No lo sé»)":"Elige o escribe una respuesta (o «No lo sé»)");return;}}
  a.done=1;
  if(q.type==="open"){if(idk)a.idk=1;}
  else{let s=idk?0:grade(q,a.v);if(R.hints[q.id])s=Math.min(s,.7);a.score=s;record(q,s,a.conf);
    if(s<.8&&a.conf==="s"&&!R.requeued[q.id]){R.requeued[q.id]=1;}
  }
  persist();render();}
function feedback(q,a){
  if(q.type==="open"){return "<div class='fb'><p class='h'>Compara con la rúbrica</p><p style='color:var(--muted);font-size:15px'>Marca solo lo que de verdad dijiste (o que habrías dicho sin ver). Tu calificación = puntos cubiertos.</p><ul class='rubric'>"+
    q.rubric.map((r,i)=>"<li><label><input type='checkbox' data-rb='"+i+"'"+((a.rb||[]).includes(i)?" checked":"")+(a.score!=null?" disabled":"")+"><span>"+r+"</span></label></li>").join("")+"</ul><p class='h' style='color:var(--ink)'>Respuesta modelo</p><div class='model-a'>"+q.model+"</div>"+(q.expl?"<p style='margin-top:10px'>"+q.expl+"</p>":"")+"</div>";}
  const s=a.score,ok=s>=.8,mid=s>=.4&&!ok;
  return "<div class='fb "+(ok?"ok":"bad")+"'><p class='h'>"+(ok?"✓ ¡Correcto!":mid?"≈ Casi ("+Math.round(s*100)+" %)":"✗ "+(a.v==null||a.v===""?"Respuesta":"Incorrecto"))+"</p>"+
    (!ok?"<p><b>Respuesta:</b> "+answerText(q)+"</p>":"")+(q.expl?"<p>"+q.expl+"</p>":"")+
    (!ok&&a.conf==="s"?"<p style='color:var(--accent2);font-weight:600'>Estabas seguro y fallaste: esta vuelve a salir al final de la sesión. Es justo el tipo de error que más vale corregir.</p>":"")+
    (ok&&a.conf==="g"?"<p style='color:var(--muted)'>Le atinaste adivinando: volverá pronto en el repaso.</p>":"")+"</div>";}
function bindRubric(q,a){$$("[data-rb]").forEach(e=>e.onchange=()=>{a.rb=$$("[data-rb]:checked").map(x=>+x.dataset.rb);persist();});}
function gradeOpen(q,a){a.rb=$$("[data-rb]:checked").map(x=>+x.dataset.rb);a.score=a.idk?0:a.rb.length/q.rubric.length;record(q,a.score,null);persist();}
function advance(){const q=cur(),a=R.ans[q.id];
  if(R.requeued[q.id]===1){R.requeued[q.id]=2;R.qs.push(q.id);}
  if(R.i<R.qs.length-1){R.i++;const nq=cur();if(R.qs.indexOf(nq.id)!==R.i&&R.ans[nq.id]&&R.ans[nq.id].done){R.first=R.first||{};if(!R.first[nq.id])R.first[nq.id]=R.ans[nq.id];R.ans[nq.id]={};delete R.hints[nq.id];}persist();render();}
  else finish();}

/* simulacro: entregar → autocalificar las abiertas → resultados */
function deliver(){clearInterval(clockInt);
  R.qs.forEach(id=>{const q=BY[id],a=R.ans[id]=R.ans[id]||{};if(q.type!=="open"){a.score=grade(q,a.v);a.done=1;}});
  R.open=R.qs.filter(id=>BY[id].type==="open");
  if(R.open.length){R.phase="grade";R.gi=0;persist();render();}else finish();}
function renderGrade(){const id=R.open[R.gi],q=BY[id],a=R.ans[id]=R.ans[id]||{};
  head(R.open.length,R.gi,"Autocalifica "+(R.gi+1)+" / "+R.open.length);$("#plClock").textContent="";
  $("#plBody").innerHTML="<div class='pl-meta'><span><span class='dot' style='--c:"+DOT[q.block]+"'></span> "+SHORT[q.block]+"</span><span>Autocalificación de respuestas abiertas</span></div><p class='qtext'>"+q.q+"</p><p class='h' style='font-weight:650;margin:0 0 6px'>Tu respuesta</p><div class='model-a' style='background:var(--surface);border:1px solid var(--border)'>"+(esc(a.v||"")||"<i>(sin responder)</i>")+"</div>"+feedback(q,a);
  bindRubric(q,a);
  $("#plFoot").innerHTML="<span class='sp'></span><button class='btn primary' id='bG' type='button'>"+(R.gi<R.open.length-1?"Siguiente":"Ver resultados")+"</button>";
  $("#bG").onclick=()=>{a.rb=$$("[data-rb]:checked").map(x=>+x.dataset.rb);a.score=(a.v||"").trim()?a.rb.length/q.rubric.length:0;if(R.gi<R.open.length-1){R.gi++;persist();render();}else finish();};
  $("#bG").focus();}

/* blurting */
function renderBlurt(){const b=R.block,list=CONCEPTS.filter(c=>c.block===b&&c.level<3);
  head(2,R.phase==="write"?0:1,R.phase==="write"?"Escribe":"Compara");
  if(R.phase==="write"){
    $("#plBody").innerHTML="<p class='qtext'>Escribe todo lo que recuerdes de <b>"+BLOCKS[b]+"</b>, sin ver nada.</p><p class='blurt-t'>Conceptos, funciones de R, tipos de gráfica, cuándo usar cada una y trampas. No importa el orden. Cuando termines, la página te muestra la lista de conceptos para comparar.</p>"+
      "<div class='conf' style='margin:0 0 12px'>Duración: "+[5,10].map(m=>"<button type='button' data-bm='"+m+"' aria-pressed='"+(R.bm===m)+"'>"+m+" min</button>").join("")+"</div><label class='sr' for='blurtIn'>Lo que recuerdas</label><textarea id='blurtIn' class='open' style='min-height:320px' placeholder='Empieza a escribir: el reloj arranca con la primera tecla.'>"+esc(R.text||"")+"</textarea>";
    $$("[data-bm]").forEach(x=>x.onclick=()=>{R.bm=+x.dataset.bm;persist();renderBlurt();});
    const t=$("#blurtIn");t.oninput=()=>{R.text=t.value;if(!R.bstart){R.bstart=1;R.used=0;startClock();}if(R.text.length%20===0)persist();};
    $("#plFoot").innerHTML="<span class='sp'></span><button class='btn primary' id='bB' type='button'>Terminé: comparar</button>";$("#bB").onclick=blurtCheck;setTimeout(()=>t.focus(),30);
  }else{
    const txt=norm(R.text||"");
    $("#plBody").innerHTML="<p class='qtext'>¿Qué cubriste?</p><p class='blurt-t'>Marca los conceptos que sí explicaste. Los que hayas mencionado ya vienen marcados como sugerencia; revisa cada uno.</p><ul class='rubric'>"+
      list.map(c=>{const words=norm(c.title).split(" ").filter(w=>w.length>=4&&!/^(para|como|entre|frente|algoritmo|reglas|concepto)$/.test(w));const hit=R.bk?R.bk.includes(c.id):words.some(w=>txt.includes(w));
        const tl=$(".tldr",c.el);return "<li><label><input type='checkbox' data-bc='"+c.id+"'"+(hit?" checked":"")+"><span><b>"+esc(c.title)+"</b><br><small style='color:var(--muted)'>"+(tl?esc(tl.textContent.replace(/^En una frase:\s*/,"")).slice(0,220):"")+"</small></span></label></li>";}).join("")+
      "</ul><details style='margin-top:14px'><summary style='color:var(--muted)'>Ver lo que escribiste</summary><div class='model-a' style='background:var(--surface);border:1px solid var(--border)'>"+esc(R.text||"")+"</div></details>";
    $("#plFoot").innerHTML="<span class='sp'></span><button class='btn primary' id='bB' type='button'>Guardar resultado</button>";
    $("#bB").onclick=()=>{const ok=$$("[data-bc]:checked").map(e=>e.dataset.bc),miss=list.filter(c=>!ok.includes(c.id)).map(c=>c.id);
      R.bscore=list.length?ok.length/list.length:1;R.bmiss=miss;
      BANK.filter(q=>miss.includes(q.concept)&&Q.items[q.id]).forEach(q=>{Q.items[q.id].due=today();if(Q.items[q.id].box>=4)Q.items[q.id].box=2;});
      Q.days[today()]=1;Q.xp+=ok.length*5;finish();};
  }}
function blurtCheck(){clearInterval(clockInt);const t=$("#blurtIn");if(t)R.text=t.value;R.phase="check";persist();renderBlurt();}

/* ---------- resultados ---------- */
const TASKMAP=[[/^diag$/,/Diagn[oó]stico/],[/^mock1$/,/Simulacro 1/],[/^mock2$/,/Simulacro 2/],[/^blurt-fund$/,/Blurting de percepci/],[/^blurt-geo$/,/Blurting de mapas/],[/^feyn$/,/Feynman|voz alta/],[/^errors$/,/Corregir huecos|lo fallado/],[/^review$/,/Repaso espaciado/],[/^mixed$/,/Quiz mezclado/],[/^b-fund$/,/Quiz de Percepci/],[/^b-ggp$/,/Quiz de ggplot2/],[/^b-geo$/,/Quiz de Mapas/]];
function finish(){clearInterval(clockInt);
  const ids=[...new Set(R.qs)],qs=ids.map(id=>BY[id]);if(R.first)Object.keys(R.first).forEach(id=>R.ans[id]=R.first[id]);
  let score,by={},wrong=[],auto=[0,0],self=[0,0];
  if(R.mode==="blurt"){score=R.bscore;by[R.block]=score;}
  else{
    if(R.mode==="exam")qs.forEach(q=>{const a=R.ans[q.id]||{};record(q,a.score||0,a.conf);});
    qs.forEach(q=>{const a=R.ans[q.id]||{},s=a.score||0;(by[q.block]=by[q.block]||[]).push(s);
      if(q.type==="open"){self[0]+=s;self[1]++;}else{auto[0]+=s;auto[1]++;}if(s<.8)wrong.push(q.id);});
    Object.keys(by).forEach(b=>by[b]=by[b].reduce((x,y)=>x+y,0)/by[b].length);
    score=qs.length?qs.reduce((t,q)=>t+((R.ans[q.id]||{}).score||0),0)/qs.length:0;}
  const mins=Math.max(1,Math.round((Date.now()-R.start)/60000));
  Q.att.unshift({ex:R.ex,t:R.title,at:new Date().toISOString(),score,n:R.mode==="blurt"?0:qs.length,by,wrong,mins});Q.att=Q.att.slice(0,60);
  // ruta
  const passed=score>=.7||["diag","mock1","mock2","review","errors","feyn"].includes(R.ex)||R.mode==="blurt";
  let sid=R.step;if(!sid){const s=STEPS.find(s=>s.ex===R.ex&&!stepDone(s));if(s)sid=s.id;}
  if(sid&&passed)Q.steps[sid]={done:true,at:today(),score};
  // refuerzo
  const wc=[...new Set((R.mode==="blurt"?R.bmiss:wrong.map(id=>BY[id].concept)).filter(Boolean))];
  if(R.ex==="diag"){}
  else if(R.ex==="fix")Q.fix=[];
  else if(R.ex.startsWith("c-")){if(score>=.7)Q.fix=Q.fix.filter(c=>c!==R.ex);}
  else if(R.mode!=="exam")Q.fix=wc.slice(0,3);
  else Q.fix=wc.sort((a,b)=>(CT[a]?CT[a].level:3)-(CT[b]?CT[b].level:3)).slice(0,3);
  // tareas del plan
  TASKMAP.forEach(([re,tre])=>{if(re.test(R.ex))A.allTasks().filter(t=>tre.test(t.title)&&!A.isDone(t)).slice(0,1).forEach(t=>A.setTask(t.id,"done",true));});
  R.over=1;const done=R;R=null;Q.run=null;save();A.refreshAll();
  renderResults(done,score,by,wrong,auto,self,mins,wc);}
function renderResults(r,score,by,wrong,auto,self,mins,wc){
  clearInterval(clockInt);$("#plTitle").textContent=r.title+" · resultados";$("#plCnt").textContent="";$("#plClock").textContent="";$("#plBar").style.width="100%";
  const pct=Math.round(score*100),blurt=r.mode==="blurt";
  let h="<p class='k' style='color:var(--muted);margin:0'>"+(blurt?"Cubriste":"Tu resultado")+"</p><div class='res-score'>"+pct+" %</div><p class='res-sub'>"+
    (blurt?(r.bmiss.length?"Te faltaron "+r.bmiss.length+" conceptos: van a tu refuerzo.":"¡Cubriste todos los conceptos!"):
    ([...new Set(r.qs)].length-wrong.length)+" de "+[...new Set(r.qs)].length+" bien · "+mins+" min"+(self[1]?" · automáticas "+Math.round(auto[0]/Math.max(1,auto[1])*100)+" %, autocalificadas "+Math.round(self[0]/self[1]*100)+" %":""))+
    (pct>=80?" · Nivel de dominio alcanzado.":pct>=70?" · Bien: pasaste la meta de 70 %.":" · Normal al principio: lo que fallas es justo lo que hay que estudiar.")+"</p>";
  const bk=Object.keys(by);
  if(bk.length>1||(!blurt&&bk.length))h+="<h2>Por bloque</h2><div class='bblocks'>"+bk.map(b=>"<div class='r'><span><span class='dot' style='--c:"+DOT[b]+"'></span> "+SHORT[b]+"</span><span class='bar'><i style='width:"+Math.round(by[b]*100)+"%;background:"+DOT[b]+"'></i></span><b>"+Math.round(by[b]*100)+" %</b></div>").join("")+"</div>";
  const nx=nextStep();
  h+="<div class='res-act'><button class='btn primary' id='rNext' type='button'>Siguiente: "+esc(nx.t.length>46?nx.t.slice(0,44)+"…":nx.t)+" ▶</button>"+(wrong.length?"<button class='btn' id='rRetry' type='button'>Repetir solo errores ("+wrong.length+")</button>":"")+"<button class='btn' id='rBack' type='button'>Volver a la ruta</button></div>";
  if(wrong.length){h+="<h2>Revisa tus errores</h2><ul class='mist'>"+wrong.map(id=>{const q=BY[id],a=r.ans[id]||{},c=CT[q.concept];
    return "<li><p class='q'>"+strip(q.q).slice(0,220)+"</p>"+(q.type!=="open"?"<p class='a'><b>Correcta:</b> "+strip(answerText(q).replace(/<br>/g," · ")).slice(0,260)+"</p>":"<p class='a'>Cubriste "+((a.rb||[]).length)+" de "+q.rubric.length+" puntos de la rúbrica.</p>")+
      (a.conf==="s"?"<p class='cf'>Estabas seguro: repásala hoy.</p>":"")+(c?"<a href='#"+c.id+"' data-close>Ver teoría: "+esc(c.title)+" ↗</a>":"")+"</li>";}).join("")+"</ul>";}
  const ready=CONCEPTS.filter(c=>!S.tracked[c.id]&&(m=>m.m!=null&&m.m>=.8&&m.n>=3&&!m.cw)(mastery(c.id)));
  if(ready.length)h+="<h2>Listos para marcar como dominados</h2><p style='color:var(--muted);font-size:15px'>80 % o más en al menos 3 preguntas y sin errores con «Seguro».</p><ul class='mist'>"+ready.map(c=>"<li><label style='display:flex;gap:10px;align-items:center'><input type='checkbox' data-dom='"+c.id+"' checked> "+esc(c.title)+"</label></li>").join("")+"</ul><button class='btn' id='rDom' type='button'>Marcar como dominados</button>";
  $("#plBody").innerHTML=h;
  $("#plFoot").innerHTML="<span class='sp'></span><button class='btn' id='rClose' type='button'>Cerrar</button>";
  const close=()=>closePlayer();
  $("#rClose").onclick=close;$("#rBack").onclick=()=>{close();location.hash="#ruta";};
  $("#rNext").onclick=()=>{close();setTimeout(()=>nx.go(),50);};
  if($("#rRetry"))$("#rRetry").onclick=()=>startEx("retry");
  $$("[data-close]").forEach(a=>a.addEventListener("click",close));
  if($("#rDom"))$("#rDom").onclick=()=>{$$("[data-dom]:checked").forEach(e=>{S.tracked[e.dataset.dom]=true;const cb=$("input[data-track='"+e.dataset.dom+"']");if(cb){cb.checked=true;cb.closest("article").classList.add("mastered");}});save();A.refreshAll(true);toast("✓ Marcados");$("#rDom").disabled=true;};
  $("#rNext").focus();
  if(pct>=80&&!blurt)toast("🎉 "+pct+" %");
}

/* teclado del reproductor */
dlg.addEventListener("keydown",e=>{if(!R)return;const tg=e.target,typing=tg.matches("input.fill,textarea");
  if(e.key==="Enter"&&!e.shiftKey&&!(tg.matches("textarea"))&&!tg.matches("button,a")){const b=$("#bNext")||$("#bCheck")||$("#bNextE")||$("#bG");if(b){e.preventDefault();b.click();}return;}
  if(typing||e.ctrlKey||e.metaKey||e.altKey)return;
  if(/^[1-9]$/.test(e.key)){const ins=$$("#plBody fieldset.opts input");const x=ins[+e.key-1];if(x&&!x.disabled){x.click();x.focus();e.preventDefault();}}
  if(e.key==="h"||e.key==="H"){const b=$("#bHint");if(b)b.click();}
});

/* ---------- vistas: Ruta y Pruébate ---------- */
function streak(){let n=0,d=today();if(!Q.days[d])d=addDays(d,-1);while(Q.days[d]){n++;d=addDays(d,-1);}return n;}
function measured(){const l=CONCEPTS.filter(c=>c.level<3);return Math.round(l.reduce((s,c)=>s+(mastery(c.id).m||0),0)/l.length*100);}
function renderRuta(){
  const nx=nextStep();
  $("#nextTitle").textContent=nx.t;$("#nextWhy").textContent=nx.why;$("#nextGo").textContent=Q.run?"Reanudar ▶":"Empezar ▶";
  $("#nextGo").onclick=nx.go;const al=$("#nextAlt");al.hidden=!nx.alt;if(nx.alt){al.textContent=nx.alt.t;al.onclick=nx.alt.go;}
  $("#resumeBox").innerHTML="";
  const ans=Object.keys(Q.items).length;
  $("#statsRow").innerHTML="<span><b>"+Q.xp+"</b> XP</span><span>Racha: <b>"+streak()+"</b> "+(streak()===1?"día":"días")+"</span><span><b>"+ans+"</b> de "+BANK.length+" preguntas vistas</span><span>Dominio medido: <b>"+measured()+" %</b></span><span>Repaso hoy: <b>"+dueIds().length+"</b></span>";
  if(!Q.onb){$("#onbBox").innerHTML="<div class='onb'><h2>Bienvenido: así funciona</h2><ol><li>Confirma tus fechas.<div class='dates'><label>Día 1 del plan<input type='date' id='onbStart' value='"+S.start+"'></label><label>Examen<input type='datetime-local' id='onbExam' value='"+S.exam+"'></label></div></li><li>Haz el <b>diagnóstico</b> (~15 min): 2–3 preguntas por bloque, sin ver.</li><li>Después solo sigue <b>Continuar</b>: te lleva a la teoría, a un quiz, a repasar o al simulacro según tus resultados.</li></ol><button class='btn primary' id='onbGo' type='button'>Empezar el diagnóstico ▶</button> <button class='link' id='onbHide' type='button'>Ya lo entendí</button></div>";
    $("#onbStart").onchange=e=>{if(e.target.value){S.start=e.target.value;save();A.refreshAll();renderAll();}};
    $("#onbExam").onchange=e=>{if(e.target.value){S.exam=e.target.value;save();A.refreshAll();}};
    $("#onbGo").onclick=()=>{Q.onb=true;save();renderAll();startEx("diag","diag");};
    $("#onbHide").onclick=()=>{Q.onb=true;save();renderAll();};
  }else $("#onbBox").innerHTML="";
  const ti=A.todayIdx();
  $("#path").innerHTML=ROUTE.map((d,i)=>{const pd=A.PLAN[i];const dd=d.filter(stepDone).length;
    return "<li class='pday"+(i===ti?" cur":"")+(i<ti?" past":"")+"'><div class='dh' data-n='"+(i+1)+"'><h3>"+(i===ti?"Hoy · ":"")+"Día "+(i+1)+": "+esc(pd.focus)+"</h3><small>"+dd+"/"+d.length+"</small></div><ol class='steps-l'>"+
      d.map(s=>{const ok=stepDone(s),isN=nx.step===s.id,last=Q.steps[s.id]&&Q.steps[s.id].score!=null?" · último "+Math.round(Q.steps[s.id].score*100)+" %":"";
        return "<li class='step"+(ok?" done":"")+(isN?" next-s":"")+"'><span class='ic' aria-hidden='true'>"+(ok?"✓":isN?"▶":s.lab?"&lt;/&gt;":s.read?"📖":s.note?"☾":s.ex&&s.ex.startsWith("blurt")?"✎":"?")+"</span><span class='st'><b>"+esc(s.t)+"</b><span>"+(ok?"Hecho · ":isN?"Lo que toca · ":"")+esc(s.s)+last+"</span></span><span class='go'>"+
          (s.read||s.note?"<button class='link' data-mark='"+s.id+"' type='button' aria-label='"+(ok?"Desmarcar":"Marcar hecho")+": "+esc(s.t)+"'>"+(ok?"Desmarcar":"Marcar hecho")+"</button>":"")+
          (s.note?"":"<button class='btn"+(isN?" primary":"")+"' data-step='"+s.id+"' type='button'>"+(s.read||s.lab?"Abrir":ok?"Repetir":"Empezar")+"</button>")+"</span></li>";}).join("")+"</ol></li>";}).join("");
  $$("[data-step]").forEach(b=>b.onclick=()=>stepOpen(STEPS.find(s=>s.id===b.dataset.step)));
  $$("[data-mark]").forEach(b=>b.onclick=()=>{const s=STEPS.find(x=>x.id===b.dataset.mark);markStep(s.id,!stepDone(s));});
}
function lastOf(ex){const a=Q.att.find(a=>a.ex===ex);return a?"Último: "+Math.round(a.score*100)+" %":"";}
function renderTest(){
  const rec=nextStep();
  const card=(id,extra)=>{const d=exDef(id);const l=lastOf(id);const n=id==="review"?dueIds().length:id==="errors"?wrongIds().length:null;
    return "<button class='xcard"+(rec.step&&STEPS.find(s=>s.id===rec.step&&s.ex===id)?" rec":"")+"' data-ex='"+id+"' type='button'><span class='t'>"+(d.ic?"<span aria-hidden='true'>"+d.ic+"</span>":"")+(d.block?"<span class='dot' style='--c:"+DOT[d.block]+"'></span>":"")+esc(d.t)+"</span><span class='d'>"+esc(d.d)+"</span><span class='m'>~"+d.mins+" min"+(n!=null?" · "+n+" pendientes":"")+(extra||"")+"</span>"+(l?"<span class='last'>"+l+"</span>":"")+"</button>";};
  $("#catExams").innerHTML=["diag","mock1","mock2","mixed","review","errors","feyn"].map(id=>card(id)).join("");
  $("#catBlocks").innerHTML=Object.keys(BLOCKS).map(b=>card("b-"+b," · "+BANK.filter(q=>q.block===b).length+" en el banco")).join("")+Object.keys(BLOCKS).map(b=>card("blurt-"+b)).join("");
  $$("#p-test [data-ex]").forEach(b=>b.onclick=()=>startEx(b.dataset.ex));
  $("#heat").innerHTML=CONCEPTS.filter(c=>c.level<3).map(c=>{const m=mastery(c.id),p=m.m==null?null:Math.round(m.m*100);
    const col=p==null?"var(--box)":p>=80?"var(--ok)":p>=50?"var(--accent)":"var(--accent2)";
    return "<a href='#' data-cq='"+c.id+"' style='--hc:"+col+";--hp:"+(p==null?0:25)+"%' title='"+esc(c.title)+"'><span>"+(S.tracked[c.id]?"✓ ":"")+esc(c.title.split(":")[0].slice(0,34))+"</span><b>"+(p==null?"—":p+" %")+"</b></a>";}).join("")+
    "<span class='lg'>— sin intentos · rojo &lt; 50 % · azul 50–79 % · verde ≥ 80 %. El número cuenta cobertura: con menos de 3 preguntas vistas no llega a 100 %.</span>";
  $$("[data-cq]").forEach(a=>a.onclick=e=>{e.preventDefault();startEx(a.dataset.cq);});
  $("#hist").innerHTML=Q.att.slice(0,12).map(a=>"<li><span>"+esc(a.t)+"</span><span>"+new Date(a.at).toLocaleDateString("es-MX",{day:"numeric",month:"short"})+"</span><b>"+Math.round(a.score*100)+" %</b></li>").join("")||"<li style='color:var(--muted)'>Aún no haces ningún examen. Empieza por el diagnóstico.</li>";
}
function renderAll(){renderRuta();renderTest();
  const nb=$("#hoyBtn");if(nb){nb.textContent=Q.run?"Reanudar ▶":"Continuar ▶";nb.title=nextStep().t;}
  const tn=$("#todayNext");if(tn)tn.textContent="Siguiente paso: "+nextStep().t+" ▶";}
$("#resetQuiz").onclick=()=>{if(confirm("¿Borrar todos tus resultados de exámenes y el avance de la ruta? (Tus tareas y conceptos dominados se quedan.)")){Object.assign(Q,{items:{},att:[],steps:{},xp:0,days:{},run:null,fix:[]});save();renderAll();A.refreshAll();}};

/* botones globales: Continuar (cabecera y Temario), ▶ en tareas del Plan, «Pruébate» en cada concepto */
const hb=$("#hoyBtn");hb.setAttribute("href","#ruta");hb.onclick=e=>{e.preventDefault();goNext();};
const td=$("#p-temario .today");if(td){const b=document.createElement("button");b.className="btn primary";b.type="button";b.id="todayNext";b.onclick=goNext;td.appendChild(b);}
CONCEPTS.forEach(c=>{const n=BANK.filter(q=>q.concept===c.id).length;if(!n)return;const p=document.createElement("p");p.className="cq";
  p.innerHTML="<button class='link' type='button'>▶ Pruébate en este concepto ("+Math.min(5,n)+" preguntas)</button>";p.firstChild.onclick=()=>startEx(c.id);c.el.appendChild(p);});
window.TASKACT=t=>{const m=[[/Diagn[oó]stico/,"diag"],[/Simulacro 1/,"mock1"],[/Simulacro 2/,"mock2"],[/Blurting de percepci/,"blurt-fund"],[/Blurting de mapas/,"blurt-geo"],[/Feynman|voz alta/,"feyn"],[/Repaso espaciado/,"review"],[/Quiz mezclado/,"mixed"],[/Quiz de Percepci/,"b-fund"],[/Quiz de ggplot2/,"b-ggp"],[/Quiz de Mapas/,"b-geo"],[/Corregir huecos|lo fallado/,"errors"],
   [/Reto F1\b/,"lab:f1"],[/Reto F2/,"lab:f2"],[/Reto F3/,"lab:f3"],[/Reto F4/,"lab:f4"],[/Reto F5/,"lab:f5"],[/Reto F6/,"lab:f6"],[/Retos F7a/,"lab:f7a"],[/práctico P1/,"lab:p1a"],[/retos de red/,"lab:t-red"],[/reto Leaflet/,"lab:t-leaf"],[/Examen práctico/,"lab:__exam"]].find(([re])=>re.test(t.title));
  return m?"<button data-a='play' data-ex='"+m[1]+"' title='Hacerlo ahora' aria-label='Hacerlo ahora'>▶</button>":"";};
window.PLAYEX=id=>{if(id.startsWith("lab:")){if(window.LABOPEN)LABOPEN(id.slice(4));}else startEx(id);};
window.ROUTE_STEPS=STEPS;
window.QREFRESH=()=>{if(!dlg.open)renderAll();};
document.addEventListener("visibilitychange",()=>{if(document.hidden&&R)persist();});
renderAll();A.refreshAll();
if(location.hash==="#ruta"||location.hash==="#test")renderAll();
window.addEventListener("hashchange",()=>{if(/^#(ruta|test)$/.test(location.hash))renderAll();});
})();
