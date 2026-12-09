(function(){
"use strict";
const KEY="vizfinal.v1";
const S=Object.assign({tracked:{},tasks:{},hidden:{},custom:[],days:{},theme:null,start:null,exam:null,tab:null},JSON.parse(localStorage.getItem(KEY)||"{}"));
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const BLOCKS={fund:"Fundamentos y percepción",ggp:"ggplot2, dplyr y gráficas básicas",dist:"Distribuciones y radiales",red:"Redes y árboles",geo:"Datos geoespaciales",inter:"Shiny, cuadros de mando y Tableau"};
const DOT={fund:"var(--d-fund)",ggp:"var(--d-ggp)",dist:"var(--d-dist)",red:"var(--d-red)",geo:"var(--d-geo)",inter:"var(--d-inter)",met:"var(--d-met)",lab:"var(--d-lab)"};
const SHORT={fund:"Percepción",ggp:"ggplot2",dist:"Distribuciones",red:"Redes",geo:"Mapas",inter:"Shiny/Tableau",met:"Método",lab:"Laboratorio"};

function applyTheme(){document.documentElement.dataset.theme=S.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");}
applyTheme();
$("#theme").onclick=()=>{S.theme=document.documentElement.dataset.theme==="dark"?"light":"dark";save();applyTheme();};

let tt;function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("show"),2600);}

/* tarjetas: agrupar lo secundario sin quitar información */
$$("article.concept:not(.compact)").forEach(a=>{
  const tr=$(".tradeoff",a), tp=$("ul.traps",a);
  if(tr||tp){const d=document.createElement("details");d.className="costs";d.innerHTML="<summary>Costos y trampas de examen</summary>";
    const anchor=$("details.model",a)||$(".exam",a);
    if(anchor)a.insertBefore(d,anchor);else a.appendChild(d);
    if(tr)d.appendChild(tr);if(tp)d.appendChild(tp);}
  const why=$("details.why",a), steps=$("ol.steps",a);
  if(why&&steps)steps.after(why);
});

/* pestañas */
const tabs=$$('nav.tabs [role=tab]');
function show(name,focus){
  if(!$("#p-"+name))name="temario";
  tabs.forEach(t=>{const on=t.dataset.tab===name;t.setAttribute("aria-selected",on);t.tabIndex=on?0:-1;if(on&&focus)t.focus();});
  $$("section.panel").forEach(p=>p.hidden=p.id!=="p-"+name);
  const h=location.hash.slice(1),el=h&&document.getElementById(h);
  if(h!==name&&!(el&&el.closest("#p-"+name)))history.replaceState(null,"","#"+name);
  S.tab=name;save();
}
tabs.forEach((t,i)=>{t.onclick=()=>{show(t.dataset.tab);window.scrollTo(0,0);};
  t.onkeydown=e=>{let j=null;if(e.key==="ArrowRight")j=(i+1)%tabs.length;if(e.key==="ArrowLeft")j=(i-1+tabs.length)%tabs.length;if(e.key==="Home")j=0;if(e.key==="End")j=tabs.length-1;if(j!==null){e.preventDefault();show(tabs[j].dataset.tab,true);}};});
window.addEventListener("hashchange",route);
function route(){const h=decodeURIComponent(location.hash.slice(1));if(!h){show(S.tab||"ruta");return;}
  const el=document.getElementById(h);
  if(el&&!el.matches("section.panel")&&el.closest("section.panel")){show(el.closest("section.panel").id.slice(2));el.scrollIntoView();}
  else{show(h);window.scrollTo(0,0);}}

/* conceptos */
const concepts=$$("article.concept:not(.compact)");
const title=a=>$("h3",a).textContent;
concepts.forEach(a=>{const cb=$("input[data-track]",a);if(!cb)return;const k=cb.dataset.track;cb.checked=!!S.tracked[k];a.classList.toggle("mastered",cb.checked);
  cb.onchange=()=>{if(cb.checked)S.tracked[k]=true;else delete S.tracked[k];save();a.classList.toggle("mastered",cb.checked);
    if(cb.checked)toast("✓ "+title(a));refreshAll(true,a.closest("section.panel").dataset.block);};});
const weight=a=>a.dataset.level==="1"?3:a.dataset.level==="2"?2:0;
const blockConcepts=b=>$$("section[data-block="+b+"] article.concept:not(.compact)");

Object.keys(BLOCKS).forEach(b=>{
  const panel=$("#p-"+b), list=blockConcepts(b);let html="";
  [1,2].forEach(l=>{const it=list.filter(a=>a.dataset.level==String(l));if(!it.length)return;
    html+="<div class='lbl'>Nivel "+l+"</div><ol>"+it.map(a=>"<li><a href='#"+a.id+"' data-for='"+a.id+"'>"+esc(title(a))+"</a></li>").join("")+"</ol>";});
  const comp=$("article.concept.compact",panel);if(comp){if(!comp.id)comp.id="c-"+b+"-nivel3";html+="<div class='lbl'>Nivel 3</div><ol><li><a href='#"+comp.id+"'>Resto, en resumen</a></li></ol>";}
  $(".toc",panel).innerHTML=html;
  const sel=$(".toc-mobile",panel);
  sel.innerHTML="<label class='sr' for='sel-"+b+"'>Ir a un concepto</label><select id='sel-"+b+"'><option value=''>Ir a un concepto…</option>"+list.map(a=>"<option value='"+a.id+"'>"+esc(title(a))+"</option>").join("")+"</select>";
  $("select",sel).onchange=e=>{if(e.target.value)location.hash=e.target.value;};
  const intro=$(".block-intro",panel);const tools=document.createElement("div");tools.className="block-tools";
  tools.innerHTML="<button class='link' data-x='next'>Ir al siguiente pendiente ↓</button><button class='link' data-x='open'>Abrir todo</button><button class='link' data-x='close'>Cerrar todo</button>";
  if(intro)intro.after(tools);
  tools.onclick=e=>{const x=e.target.dataset.x;if(!x)return;
    if(x==="open"||x==="close")$$("article details",panel).forEach(d=>d.open=x==="open");
    if(x==="next"){const n=list.find(a=>!a.classList.contains("mastered"));if(n)n.scrollIntoView({behavior:"smooth"});else toast("¡Bloque completo!");}};
});

/* plan */
const PLAN=[
 {focus:"Diagnóstico y percepción",milestone:"Tipos de dato, canales y color sin ver",tasks:[
  ["Armar mi plan (fechas y plan de hoy)",5,"met",true],["Diagnóstico: preguntas de todos los bloques",20,"met"],
  ["Percepción: tipos de datos, marcadores y canales",45,"fund"],["Percepción: expresividad, efectividad y ranking",35,"fund"],
  ["Percepción: color, recomendaciones y cómo mentir",50,"fund"],["Quiz de Percepción",15,"fund"],["Laboratorio: retos del práctico P1 (barras y cajas)",45,"lab"],["Blurting de percepción",10,"fund"]]},
 {focus:"ggplot2 y dplyr",milestone:"Preguntas 1–3 del final sin ver",tasks:[
  ["Repaso espaciado (lo que toca hoy)",15,"met"],["ggplot2: gramática, dplyr y pivot_longer",60,"ggp"],["ggplot2: líneas, barras, áreas y mapas de calor",60,"ggp"],
  ["Laboratorio: Reto F1 (líneas por tecnología)",30,"lab"],["Laboratorio: Reto F2 (áreas urbano/rural)",25,"lab"],["Laboratorio: Reto F3 (barras por edad)",25,"lab"],["Quiz de ggplot2",15,"ggp"]]},
 {focus:"Distribuciones y redes",milestone:"Pirámide y red con ggraph",tasks:[
  ["Repaso espaciado (lo que toca hoy)",15,"met"],["Distribuciones: histograma, densidad, caja, violín, pastel, pirámide",50,"dist"],
  ["Laboratorio: Reto F4 (pirámide)",30,"lab"],["Redes: centralidad, modelos, ggraph y árboles",60,"red"],["Laboratorio: retos de red, treemap y dendrograma",45,"lab"],
  ["Quiz mezclado (ggplot, distribuciones, redes)",20,"met"],["Feynman: explica 3 conceptos en voz alta",20,"met"]]},
 {focus:"Mapas",milestone:"Coropleta de la pregunta 5 sin ver",tasks:[
  ["Repaso espaciado (lo que toca hoy)",15,"met"],["Mapas: vector, CRS, joins y coropletas",50,"geo"],["Mapas: raster y Leaflet",35,"geo"],
  ["Laboratorio: Reto F5 (coropleta)",35,"lab"],["Laboratorio: reto Leaflet",20,"lab"],["Quiz de Mapas",15,"geo"],["Blurting de mapas",10,"geo"]]},
 {focus:"Shiny, Tableau y simulacro 1",milestone:"Cuadro de mando en Shiny armado",tasks:[
  ["Repaso espaciado (lo que toca hoy)",15,"met"],["Shiny y cuadros de mando",50,"inter"],["Tableau: dimensiones, medidas y dashboards",30,"inter"],
  ["Laboratorio: Reto F6 (Shiny) y retos de Shiny",40,"lab"],["Laboratorio: Retos F7a y F7b (Tableau en R)",30,"lab"],["Simulacro 1 (teoría, con tiempo)",30,"met"],["Corregir huecos del simulacro",30,"met"]]},
 {focus:"Simulacro 2 y repaso ligero",milestone:"Examen práctico completo en 90 min",tasks:[
  ["Examen práctico en el Laboratorio (90 min)",90,"lab"],["Simulacro 2 completo",40,"met"],["Repasar solo lo fallado",40,"met"],["Dormir 7–9 h, nada nuevo",0,"met"]]}
];
const pad=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parseD=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d);};
if(!S.start)S.start=iso(new Date());
if(!S.exam){const e=parseD(S.start);e.setDate(e.getDate()+6);S.exam=iso(e)+"T09:00";}
save();
const dayDate=i=>{const d=parseD(S.start);d.setDate(d.getDate()+i);return d;};
const todayIdx=()=>Math.round((parseD(iso(new Date()))-parseD(S.start))/864e5);
const clampDay=()=>Math.min(Math.max(todayIdx(),0),5);
function allTasks(){const out=[];
  PLAN.forEach((p,i)=>p.tasks.forEach((t,j)=>out.push({id:"p"+i+"-"+j,title:t[0],min:t[1],blk:t[2],plan:true,home:i,pre:t[3]})));
  S.custom.forEach(c=>out.push({id:c.id,title:c.title,min:c.min,blk:"met",plan:false,home:c.day}));
  return out.filter(t=>!S.hidden[t.id]).map(t=>Object.assign(t,{day:(S.tasks[t.id]&&S.tasks[t.id].day!=null)?S.tasks[t.id].day:t.home}));}
const tasksFor=i=>allTasks().filter(t=>t.day===i);
const isDone=t=>(S.tasks[t.id]&&S.tasks[t.id].done!=null)?S.tasks[t.id].done:!!t.pre;
function setTask(id,k,v){S.tasks[id]=Object.assign(S.tasks[id]||{},{[k]:v});save();}
function dayStats(i){const ts=tasksFor(i),d=ts.filter(isDone).length;return {done:d,total:ts.length,pct:ts.length?d/ts.length:0,mins:ts.reduce((a,t)=>a+(+t.min||0),0)};}
let sel=clampDay();
const fmtDay=d=>d.toLocaleDateString("es-MX",{weekday:"short",day:"numeric",month:"short"});

function renderCal(){
  const ti=todayIdx();let h="";
  PLAN.forEach((p,i)=>{const st=dayStats(i);const c=["day"];if(i===ti)c.push("today");if(i===sel)c.push("sel");if(i<ti)c.push("past");
    h+="<button role='listitem' class='"+c.join(" ")+"' data-day='"+i+"' aria-label='Día "+(i+1)+": "+esc(p.focus)+"'><span class='d'>"+(i===ti?"Hoy":"Día "+(i+1))+" · "+fmtDay(dayDate(i))+(i<ti&&st.pct>=.8?" ✓":"")+"</span><span class='f'>"+esc(p.focus)+"</span><span class='bar'><i style='width:"+Math.round(st.pct*100)+"%'></i></span></button>";});
  h+="<div class='day exam'><span class='d'>"+fmtDay(new Date(S.exam))+"</span><span class='f'>Examen</span></div>";
  $("#cal").innerHTML=h;
  $$("#cal [data-day]").forEach(b=>b.onclick=()=>{sel=+b.dataset.day;renderPlan();});
}
function taskRow(t){
  const done=isDone(t),ti=todayIdx();
  return "<li class='task"+(done?" done":"")+"' data-id='"+t.id+"'><input type='checkbox' "+(done?"checked":"")+" aria-label='Completar: "+esc(t.title)+"'><span class='dot' style='--c:"+DOT[t.blk]+"' title='"+SHORT[t.blk]+"'></span><span class='t'>"+esc(t.title)+"</span><span class='min'>"+(t.min?t.min+" min":"")+"</span>"+
   "<span class='acts'>"+(window.TASKACT?TASKACT(t):"")+"<button data-a='timer' title='Temporizador con esta tarea' aria-label='Temporizador'>⏱</button>"+(t.day!==ti&&ti>=0&&ti<=5?"<button data-a='today' title='Mover a hoy' aria-label='Mover a hoy'>↗</button>":"")+"<button data-a='del' title='Quitar' aria-label='Quitar'>✕</button></span></li>";
}
function bindTasks(root){
  $$(".task",root).forEach(li=>{const id=li.dataset.id;
    $("input",li).onchange=e=>{setTask(id,"done",e.target.checked);refreshAll();};
    $$("button",li).forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==="play"){if(window.PLAYEX)PLAYEX(b.dataset.ex);return;}
      if(a==="del"){if(id.startsWith("c"))S.custom=S.custom.filter(c=>c.id!==id);else S.hidden[id]=1;save();}
      if(a==="today")setTask(id,"day",todayIdx());
      if(a==="timer"){timerTask=$(".t",li).textContent;$("#timerTask").textContent="Con: "+timerTask;}
      refreshAll();});});
}
function renderPlan(){
  renderCal();
  const st=dayStats(sel),p=PLAN[sel],ti=todayIdx();
  $("#dayTitle").textContent=(sel===ti?"Hoy":"Día "+(sel+1))+": "+p.focus;
  $("#dayBar").style.width=Math.round(st.pct*100)+"%";
  const left=st.total-st.done;
  $("#dayMsg").textContent=st.done+" de "+st.total+" tareas · unas "+Math.round(st.mins/60*10)/10+" h · Meta: "+p.milestone+(st.total&&st.pct===1?" · ¡Día completo!":st.pct>=.5&&left?" · Faltan "+left+", ya casi.":"");
  $("#taskList").innerHTML=tasksFor(sel).map(taskRow).join("")||"<li style='color:var(--muted);padding:10px 0'>Sin tareas.</li>";
  bindTasks($("#taskList"));
  const D=S.days[sel]=S.days[sel]||{};
  $$("[data-woop]").forEach(inp=>{inp.value=(D.woop||{})[inp.dataset.woop]||"";inp.oninput=()=>{D.woop=D.woop||{};D.woop[inp.dataset.woop]=inp.value;save();};});
  $("#winInput").value=D.win||"";$("#winInput").oninput=e=>{D.win=e.target.value;save();renderWins();};
  $("#reward").value=D.reward||"";$("#reward").oninput=e=>{D.reward=e.target.value;save();};
  const un=st.pct>=.8;$("#rewardBox").classList.toggle("locked",!un);$("#rewardHint").textContent=un?"Desbloqueada: disfrútala.":"Se desbloquea al 80 % del día (vas en "+Math.round(st.pct*100)+" %)";
  renderFresh();renderWins();
  let n=0;for(let i=0;i<6;i++)if(tasksFor(i).some(t=>isDone(t)&&!t.pre))n++;
  $("#planLead").textContent="Elige un día para ver sus tareas."+(n?" Días con al menos una tarea: "+n+".":"");
}
function renderFresh(){
  const ti=todayIdx();let pend=[];
  for(let i=0;i<Math.min(ti,6);i++)if(dayStats(i).pct<.5)pend=pend.concat(tasksFor(i).filter(t=>!isDone(t)));
  const box=$("#fresh");
  if(!pend.length||ti>5||sel!==ti){box.innerHTML="";return;}
  box.innerHTML="<div class='fresh'>Un día a medias es normal; lo importante es retomar. <button class='link' id='bring'>Traer 2 pendientes a hoy</button></div>";
  $("#bring").onclick=()=>{pend.slice(0,2).forEach(t=>{if(t.plan)setTask(t.id,"day",ti);else{const c=S.custom.find(c=>c.id===t.id);if(c)c.day=ti;}});save();toast("Listo: 2 tareas movidas a hoy");refreshAll();};
}
function renderWins(){const l=[];for(let i=0;i<6;i++){const D=S.days[i];if(D&&D.win)l.push("<li>Día "+(i+1)+": "+esc(D.win)+"</li>");}$("#winsList").innerHTML=l.join("");}
$("#addTask").onsubmit=e=>{e.preventDefault();const v=$("#newTask").value.trim();if(!v)return;S.custom.push({id:"c"+Date.now(),title:v,min:+$("#newMin").value||25,day:sel});$("#newTask").value="";save();refreshAll();};
$("#restore").onclick=()=>{S.hidden={};save();refreshAll();};
$("#startDate").value=S.start;$("#examDate").value=S.exam;
$("#startDate").onchange=e=>{if(e.target.value){S.start=e.target.value;save();sel=clampDay();refreshAll();}};
$("#examDate").onchange=e=>{if(e.target.value){S.exam=e.target.value;save();refreshAll();}};
$("#hoyBtn").onclick=()=>{sel=clampDay();};

/* progreso y temario */
function renderProgress(celebrate,blk){
  let W=0,G=0;const mastered=[];
  Object.keys(BLOCKS).forEach(b=>{const l=blockConcepts(b).filter(a=>a.dataset.level!=="3");const d=l.filter(a=>a.classList.contains("mastered"));
    l.forEach(a=>{W+=weight(a);if(a.classList.contains("mastered"))G+=weight(a);});
    if(celebrate&&blk===b&&l.length&&d.length===l.length)toast("🎉 ¡"+BLOCKS[b]+" completo!");});
  concepts.forEach(a=>{const m=a.classList.contains("mastered");if(m)mastered.push("<li><a href='#"+a.id+"'>"+esc(title(a))+"</a></li>");
    $$("a[data-for='"+a.id+"']").forEach(x=>x.classList.toggle("ok",m));});
  const pct=W?Math.round(G/W*100):0;$("#gbar").style.width=pct+"%";$("#todayBar").style.width=pct+"%";
  $("#masteredList").innerHTML=mastered.join("")||"<li style='list-style:none;margin-left:-20px'>Marca conceptos como «Dominado» en cada bloque.</li>";
  const open=new Set($$("#syl details[open]").map(d=>d.dataset.b));
  $("#syl").innerHTML=Object.keys(BLOCKS).map(b=>{const l=blockConcepts(b),n12=l.filter(a=>a.dataset.level!=="3"),d=n12.filter(a=>a.classList.contains("mastered")).length;
    const mins=n12.reduce((s,a)=>s+(+a.dataset.minutes||0),0);
    return "<li><details data-b='"+b+"'"+(open.has(b)?" open":"")+"><summary><span class='row'><span class='dot' style='--c:"+DOT[b]+"'></span><span class='name'>"+BLOCKS[b]+"</span><span class='meta'>"+d+"/"+n12.length+" · ~"+Math.round(mins/6)/10+" h</span><span class='mini-bar'><span class='bar'><i style='width:"+(n12.length?Math.round(d/n12.length*100):0)+"%'></i></span></span></span></summary><ul class='sublist'>"+
      l.map(a=>"<li class='"+(a.classList.contains("mastered")?"ok":"")+"'><span class='lv'>N"+a.dataset.level+"</span><a href='#"+a.id+"'>"+esc(title(a))+(a.classList.contains("mastered")?" ✓":"")+"</a></li>").join("")+
      "<li><span class='lv'></span><a href='#"+b+"' style='color:var(--accent)'>Abrir "+SHORT[b]+" →</a></li></ul></details></li>";}).join("");
  return pct;
}
function countdownText(){const ms=new Date(S.exam)-new Date();if(ms<=0)return "El examen es hoy";
  const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5);return "Examen en "+(d?d+" d ":"")+h+" h";}
function renderToday(pct){
  const ti=todayIdx(),i=clampDay(),st=dayStats(i);
  $("#todayBig").textContent=(ti>=0&&ti<=5?"Día "+(ti+1)+" de 6: ":"")+PLAN[i].focus;
  $("#todaySub").textContent=countdownText()+" · "+st.done+"/"+st.total+" tareas de hoy · "+pct+" % del temario dominado";
}
function refreshAll(celebrate,blk){const pct=renderProgress(celebrate,blk);renderPlan();renderToday(pct);if(window.QREFRESH)QREFRESH();}
setInterval(()=>renderToday(renderProgress()),60000);

/* temporizador */
let tLen=25*60,tLeft=tLen,tInt=null,timerTask=null;
const fmt=s=>pad(Math.floor(s/60))+":"+pad(s%60);
const baseTitle=document.title;
$$("[data-mins]").forEach(b=>b.onclick=()=>{tLen=+b.dataset.mins*60;tLeft=tLen;clearInterval(tInt);tInt=null;$("#tStart").textContent="Iniciar";$("#timer").textContent=fmt(tLeft);});
$("#tStart").onclick=()=>{if(tInt){clearInterval(tInt);tInt=null;$("#tStart").textContent="Seguir";return;}
  $("#tStart").textContent="Pausa";tInt=setInterval(()=>{tLeft--;$("#timer").textContent=fmt(tLeft);document.title=fmt(tLeft)+" · Viz Final";
    if(tLeft<=0){clearInterval(tInt);tInt=null;$("#tStart").textContent="Iniciar";tLeft=tLen;$("#timer").textContent=fmt(tLeft);document.title=baseTitle;toast("Bloque terminado: 3 min de blurting");}},1000);};
$("#tReset").onclick=()=>{clearInterval(tInt);tInt=null;tLeft=tLen;$("#timer").textContent=fmt(tLeft);$("#tStart").textContent="Iniciar";document.title=baseTitle;};

window.APP={S,save,show,toast,refreshAll,esc,$,$$,BLOCKS,DOT,SHORT,todayIdx,clampDay,PLAN,allTasks,setTask,isDone,iso,parseD};
refreshAll();route();
})();
