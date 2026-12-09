/* ================= LABORATORIO: R en el navegador con webR ================= */
(function(){
"use strict";
const A=window.APP;if(!A)return;
const {S,save,toast,esc,$,$$,BLOCKS,DOT,SHORT}=A;
const LABS=JSON.parse($("#labs").textContent);
const DATA=JSON.parse($("#labdata").textContent);
const HELPERS=$("#labhelpers").textContent;
/* nombres de columnas de los archivos del curso (para sugerirlos aunque R no haya arrancado) */
const COLS=(()=>{const out=new Set();const dec=(b,first)=>{let bin=atob(b);if(first)bin=bin.split(/\r?\n/)[0];const u=Uint8Array.from(bin,c=>c.charCodeAt(0));try{return new TextDecoder("utf-8",{fatal:true}).decode(u);}catch(e){return bin;}};
  for(const [n,b] of Object.entries(DATA)){try{
    if(/\.csv$/i.test(n)){const t=dec(b.slice(0,4000),true);
      t.split(",").forEach(c=>{c=c.trim().replace(/^"|"$/g,"");if(c){out.add(c);const mk=c.replace(/[^\p{L}\p{N}._]/gu,".").replace(/^(?=\d)/,"X");out.add(mk);}});}
    else if(/json$/i.test(n)){const g=JSON.parse(dec(b));Object.keys(((g.features||[])[0]||{}).properties||{}).forEach(c=>out.add(c));}}catch(e){}}
  return [...out];})();
const FREE={id:"__free",block:null,title:"Consola libre",level:0,mode:"r",checks:[],hints:[],rubric:[],
  task:"<p>Escribe cualquier código de R. Los archivos de datos del curso ya están en el directorio de trabajo: <code>Endutih2024v2.csv</code> (latin1), <code>EndutihEntidad2024.csv</code>, <code>RegistrosQoS2.csv</code>, <code>VentasTV.csv</code>, <code>EvolXtoresMoore.csv</code>, <code>NodosLadaFb.csv</code>, <code>AristasLadaFb.csv</code> y <code>MapaMexico.geojson</code>. Los paquetes que cargues con <code>library()</code> se instalan solos.</p>",
  starter:"list.files()\n\nlibrary(ggplot2)\nggplot(mtcars, aes(wt, mpg, color = factor(cyl))) +\n  geom_point(size = 3) +\n  labs(title = \"Peso vs rendimiento\", x = \"Peso (1000 lb)\", y = \"Millas por galón\", color = \"Cilindros\") +\n  theme_minimal()\n",solution:""};
const ALL=[...LABS,FREE];const BYID={};ALL.forEach(l=>BYID[l.id]=l);
const EXAM_IDS=LABS.filter(l=>l.final).map(l=>l.id);
const L=S.lab=Object.assign({done:{},code:{},att:{},hint:{},cur:LABS[0].id,examDone:false,sim:null,auto:false,res:{}},S.lab||{});
const WEBR="https://webr.r-wasm.org/latest/webr.mjs";
const BASEPKG=new Set(["base","stats","utils","graphics","grDevices","methods","datasets","tools","grid","parallel","splines","stats4","tcltk","compiler"]);
let webR=null,booting=null,busy=false;const installed=new Set();

/* ---------- arranque de R ---------- */
function status(msg,state){$("#rMsg").textContent=msg;$("#rDot").dataset.s=state||"";}
function b64(s){const bin=atob(s),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u;}
function boot(){
  if(booting)return booting;
  booting=(async()=>{
    $("#rInit").disabled=true;status("Descargando R (webR)… la primera vez tarda 20–60 s","load");
    const {WebR}=await import(WEBR);
    webR=new WebR();await webR.init();
    status("Instalando ggplot2, dplyr y tidyr…","load");
    await webR.installPackages(["ggplot2","dplyr","tidyr"],{quiet:true});["ggplot2","dplyr","tidyr"].forEach(p=>installed.add(p));
    for(const [n,d] of Object.entries(DATA))await webR.FS.writeFile("/home/web_user/"+n,b64(d));
    await webR.FS.writeFile("/tmp/lab_helpers.R",new TextEncoder().encode(HELPERS));
    await webR.evalRVoid('local({e <- new.env(); sys.source("/tmp/lab_helpers.R", envir = e); attach(e, name = "lab_tools")}); options(width = 90, warn = 1)');
    L.auto=true;save();
    status("R listo. Ejecuta con Ctrl+Enter; comprueba con Ctrl+Shift+Enter.","ok");$("#rInit").hidden=true;
  })().catch(e=>{booting=null;$("#rInit").disabled=false;status("No se pudo iniciar R: "+e.message+". Revisa tu conexión y vuelve a intentar.","err");throw e;});
  return booting;
}
$("#rInit").onclick=()=>boot().catch(()=>{});

async function ensurePkgs(code){
  const want=new Set();let m;
  const re1=/(?:library|require|requireNamespace)\s*\(\s*["']?([A-Za-z][A-Za-z0-9.]*)/g,re2=/([A-Za-z][A-Za-z0-9.]*)::/g;
  while((m=re1.exec(code)))want.add(m[1]);while((m=re2.exec(code)))want.add(m[1]);
  for(const p of want){if(BASEPKG.has(p)||installed.has(p))continue;
    if(await webR.evalRBoolean('requireNamespace("'+p+'", quietly = TRUE)')){installed.add(p);continue;}
    status("Instalando el paquete "+p+"…","load");
    try{await webR.installPackages([p],{quiet:true});installed.add(p);}catch(e){appendOut("No se pudo instalar "+p+" en el navegador.\n","err");}
  }
  status("R listo.","ok");
}

/* ---------- ejecutar ---------- */
const stripComments=c=>c.split("\n").map(l=>{let q=null;for(let i=0;i<l.length;i++){const ch=l[i];if(q){if(ch==="\\")i++;else if(ch===q)q=null;}else if(ch==='"'||ch==="'")q=ch;else if(ch==="#")return l.slice(0,i);}return l;}).join("\n");
function appendOut(t,cls){const o=$("#labOut");if(!o)return;const s=document.createElement("span");if(cls)s.className=cls;s.textContent=t;o.appendChild(s);o.hidden=false;o.scrollTop=o.scrollHeight;}
function clearOut(){const o=$("#labOut");if(o){o.textContent="";o.hidden=true;}const p=$("#labPlots");if(p)p.innerHTML="";}
async function runR(code,clean){
  await ensurePkgs(code);
  const sh=await new webR.Shelter();
  try{
    if(clean)await webR.evalRVoid("rm(list = ls(envir = globalenv(), all.names = TRUE), envir = globalenv()); graphics.off()");
    await webR.objs.globalEnv.bind(".lab_code",code);
    const w=Math.min(900,Math.max(560,($("#labPlots")||{}).clientWidth||760));
    const r=await sh.captureR("invisible(.run(.lab_code))",{withAutoprint:false,captureConditions:false,captureStreams:true,captureGraphics:{width:w,height:Math.round(w*0.62)}});
    r.output.forEach(o=>{if(typeof o.data==="string")appendOut(o.data+(o.data.endsWith("\n")?"":"\n"),o.type==="stderr"?(/^(Error|\(Se detuvo)/.test(o.data)?"err":"warn"):"");});
    r.images.forEach(img=>{const c=document.createElement("canvas");c.width=img.width;c.height=img.height;c.getContext("2d").drawImage(img,0,0);c.setAttribute("role","img");c.setAttribute("aria-label","Gráfica generada por tu código");$("#labPlots").appendChild(c);});
    if(!r.output.length&&!r.images.length)appendOut("(Sin salida. Si esperabas una gráfica, termina tu código con p o print(p).)\n","warn");
    return !r.output.some(o=>o.type==="stderr"&&/^Error/.test(o.data));
  }finally{sh.purge();}
}
async function syntaxR(code){
  const sh=await new webR.Shelter();
  try{await webR.objs.globalEnv.bind(".lab_code",code);
    const r=await sh.captureR('tryCatch({parse(text = .lab_code); cat("Sintaxis correcta. Shiny y Leaflet no corren dentro de esta página: la revisión es de estructura; pruébalo también en RStudio.\\n")}, error = function(e) cat("Error de sintaxis: ", conditionMessage(e), "\\n", sep = "", file = stderr()))',{captureConditions:false});
    r.output.forEach(o=>{if(typeof o.data==="string")appendOut(o.data+"\n",o.type==="stderr"?"err":"");});
    return !r.output.some(o=>o.type==="stderr");
  }finally{sh.purge();}
}
async function checksR(lab){
  const sh=await new webR.Shelter();
  try{await webR.objs.globalEnv.bind(".lab_checks",lab.checks.map(c=>c[0]));
    const r=await sh.captureR(".check(.lab_checks)",{captureConditions:false,captureGraphics:false});
    const v=await r.result.toArray();return v.map(x=>!!x);
  }finally{sh.purge();}
}
function checksStatic(lab,code){
  const c=stripComments(code);
  return lab.checks.map(k=>{
    if(k.pairs){const outs=[...c.matchAll(/(\w+)Output\s*\(\s*(?:outputId\s*=\s*)?["']([^"']+)["']/g)].map(m=>m[2]);
      const rend=[...c.matchAll(/output\$([A-Za-z0-9_.]+)\s*<-\s*render\w*\s*\(/g)].map(m=>m[1]);
      const miss=outs.filter(o=>!rend.includes(o)),orph=rend.filter(o=>!outs.includes(o));
      const ok=outs.length>0&&!miss.length&&!orph.length;
      return {ok,msg:ok?"Cada *Output(\"id\") de la ui tiene su output$id <- render*() en el server":!outs.length?"No encontré salidas (plotOutput, tableOutput…) en la ui":(miss.length?"Sin render en el server: "+miss.map(x=>"output$"+x).join(", ")+". ":"")+(orph.length?"Sin salida en la ui: "+orph.map(x=>"\""+x+"\"").join(", ")+" (revisa que los ids coincidan).":"")};}
    if(k.cols12){const rows=[];let i=0;
      while((i=c.indexOf("fluidRow(",i))>=0){let d=0,j=i+8,sum=0,n=0;
        for(;j<c.length;j++){const ch=c[j];if(ch==="("){d++;if(d===2){const mm=/column\s*$/.test(c.slice(Math.max(i,j-12),j))?/^\(\s*(?:width\s*=\s*)?(\d+)/.exec(c.slice(j)):null;if(mm){sum+=+mm[1];n++;}}}else if(ch===")"){d--;if(d===0)break;}}
        if(n)rows.push(sum);i=j;}
      const ok=rows.length>0&&rows.every(s=>s===12);
      return {ok,msg:ok?"Los anchos de cada fluidRow suman 12 ("+rows.join(", ")+")":!rows.length?"No encontré fluidRow(column(…)) en la ui":"Las columnas de cada fila deben sumar 12; encontré: "+rows.join(", ")};}
    const hit=new RegExp(k.re).test(c),ok=k.neg?!hit:hit;return {ok,msg:ok?k.ok:k.bad};
  });
}

/* ---------- interfaz ---------- */
const curLab=()=>BYID[L.cur]||LABS[0];
const codeOf=l=>L.code[l.id]!=null?L.code[l.id]:l.starter;
const inSim=()=>!!L.sim&&!L.sim.over;
function group(){
  const g=[["Examen final (réplicas)",LABS.filter(l=>l.final)],["Primer parcial: práctico",LABS.filter(l=>/^p1/.test(l.id))]];
  Object.keys(BLOCKS).forEach(b=>{const it=LABS.filter(l=>!l.final&&!/^p1/.test(l.id)&&l.block===b);if(it.length)g.push(["Por tema: "+SHORT[b],it]);});
  g.push(["Libre",[FREE]]);return g;}
function renderToc(){
  const ids=inSim()?L.sim.ids:null;
  $("#labToc").innerHTML=group().map(([t,it])=>{it=ids?it.filter(l=>ids.includes(l.id)):it;if(!it.length)return "";
    return "<div class='lbl'>"+esc(t)+"</div><ol>"+it.map(l=>"<li><a href='#lab' data-labid='"+l.id+"' class='"+(L.done[l.id]?"ok ":"")+(l.id===L.cur?"cur":"")+"'"+(l.id===L.cur?" aria-current='true'":"")+">"+esc(l.title.replace(/^Final (P\d) · /,"$1 · "))+"</a></li>").join("")+"</ol>";}).join("")+
    (inSim()?"":"<div class='lbl'>Avance</div><p class='labprog'>"+LABS.filter(l=>L.done[l.id]).length+" de "+LABS.length+" retos superados</p>");
  $("#labTocM").innerHTML="<label class='sr' for='labSel'>Ir a un reto</label><select id='labSel'>"+group().map(([t,it])=>"<optgroup label='"+esc(t)+"'>"+it.filter(l=>!ids||ids.includes(l.id)).map(l=>"<option value='"+l.id+"'"+(l.id===L.cur?" selected":"")+">"+(L.done[l.id]?"✓ ":"")+esc(l.title)+"</option>").join("")+"</optgroup>").join("")+"</select>";
  $("#labSel").onchange=e=>select(e.target.value);
  $$("#labToc [data-labid]").forEach(a=>a.onclick=e=>{e.preventDefault();select(a.dataset.labid);});
}
function select(id){if(!BYID[id])return;if(inSim()&&!L.sim.ids.includes(id)&&id!=="__free"){toast("Durante el examen práctico solo están sus 8 retos");return;}
  saveCode();L.cur=id;save();renderToc();renderCard();const c=$("#labCard");if(c&&window.scrollY>c.offsetTop)c.scrollIntoView({behavior:"smooth"});}
function saveCode(){const ed=$("#labEd");if(ed)L.code[ed.dataset.id]=ed.value;}
let saveT;
function renderCard(){
  const l=curLab(),sim=inSim(),tried=(L.att[l.id]||0)>0,nh=L.hint[l.id]||0,res=L.res[l.id];
  let h="<header><h3>"+esc(l.title)+"</h3>"+(l.level?"<span class='badge lvl"+l.level+"'>Nivel "+l.level+"</span>":"")+(l.exam?"<span class='qref'>"+esc(l.exam)+"</span>":"")+(l.mode==="static"?"<span class='qref'>Revisión de estructura</span>":"")+
    (l.id!=="__free"?"<span class='lstate'>"+(L.done[l.id]?"✓ Superado":tried?"Intentos: "+L.att[l.id]:"Sin intentar")+"</span>":"")+"</header>";
  h+="<div class='ltask'>"+l.task+"</div>";
  if(l.concept&&!sim)h+="<p class='lrel'>Teoría: <a href='#"+l.concept+"'>"+esc(($("#"+l.concept+" h3")||{}).textContent||"ver tarjeta")+" ↗</a></p>";
  h+="<div class='edwrap'><label class='sr' for='labEd'>Editor de código R</label><textarea id='labEd' class='code-ed' data-id='"+l.id+"' spellcheck='false' autocapitalize='off' autocomplete='off' wrap='off'>"+esc(codeOf(l))+"</textarea></div>";
  h+="<div class='lbtns'><button class='btn primary' id='lRun' type='button' title='Ctrl+Enter'>▶ Ejecutar</button>"+(l.checks.length?"<button class='btn' id='lCheck' type='button' title='Ctrl+Shift+Enter'>✓ Comprobar</button>":"")+
    "<span class='sp'></span>"+(!sim&&l.hints.length?"<button class='link' id='lHint' type='button'"+(nh>=l.hints.length?" disabled":"")+">Pista ("+nh+"/"+l.hints.length+")</button>":"")+
    (!sim&&l.solution?"<button class='link' id='lSol' type='button'>Ver solución</button>":"")+"<button class='link' id='lReset' type='button'>Reiniciar</button><button class='link' id='lCopy' type='button'>Copiar</button></div>";
  h+="<p class='lkeys'><label class='acsw'><input type='checkbox' id='lAc'"+(L.ac!==false?" checked":"")+"> Autocompletar (estilo RStudio)</label> · Tab/Enter acepta la sugerencia · Ctrl+Espacio sugerir · Alt+- <code>&lt;-</code> · Ctrl+Shift+M <code>%&gt;%</code> · Ctrl+Enter ejecutar · Ctrl+Shift+Enter comprobar"+(l.mode==="static"?" · «Ejecutar» revisa la sintaxis":"")+"</p>";
  if(nh&&!sim)h+="<ol class='lhints'>"+l.hints.slice(0,nh).map(x=>"<li>"+x+"</li>").join("")+"</ol>";
  h+="<pre class='lout' id='labOut' hidden aria-live='polite'></pre><div class='lplots' id='labPlots'></div>";
  h+="<ul class='lchecks' id='labChecks'>"+(res?res.map(r=>"<li class='"+(r.ok?"ok":"bad")+"'><span aria-hidden='true'>"+(r.ok?"✓":"✗")+"</span> "+esc(r.msg)+"</li>").join(""):"")+"</ul>";
  if(l.rubric&&l.rubric.length&&!sim)h+="<details class='lrub'><summary>Rúbrica de diseño (lo que el profesor revisa además del código)</summary><ul class='rubric'>"+l.rubric.map((r,i)=>"<li><label><input type='checkbox' data-lr='"+i+"'"+(((L.rub||{})[l.id]||[]).includes(i)?" checked":"")+"><span>"+r+"</span></label></li>").join("")+"</ul></details>";
  if(!sim&&l.solution)h+="<details class='model lsol' id='lSolBox'><summary>Solución modelo</summary><pre class='code'>"+esc(l.solution)+"</pre><p style='font-size:14px;color:var(--muted)'>Después de verla, borra tu código y vuelve a escribirla de memoria mañana (eso es lo que la fija).</p></details>";
  $("#labCard").innerHTML=h;
  const ed=$("#labEd");
  ed.oninput=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{L.code[l.id]=ed.value;save();},400);};
  window.REditor.attach(ed,{r:()=>webR&&!busy?webR:null,cols:COLS,files:Object.keys(DATA),enabled:()=>L.ac!==false});
  ed.onkeydown=e=>{
    if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();e.shiftKey&&l.checks.length?doCheck():doRun();return;}
    if(e.defaultPrevented)return;
    if(e.key==="Escape")ed.blur();};
  const acx=$("#lAc");if(acx)acx.onchange=()=>{L.ac=acx.checked;save();toast(L.ac?"Autocompletado activado":"Autocompletado desactivado (los avisos de sintaxis siguen)");};
  const on=(id,fn)=>{const e=$("#"+id);if(e)e.onclick=fn;};
  on("lRun",doRun);on("lCheck",doCheck);
  on("lHint",()=>{L.hint[l.id]=Math.min(l.hints.length,nh+1);save();saveCode();renderCard();});
  on("lSol",()=>{const b=$("#lSolBox");if(!tried&&!b.open&&!confirm("Aún no lo has intentado. Intentar primero (aunque falles) fija mucho más. ¿Ver la solución de todos modos?"))return;b.open=true;b.scrollIntoView({behavior:"smooth",block:"nearest"});});
  on("lReset",()=>{if(!confirm("¿Volver al código inicial? Se pierde lo que escribiste en este reto."))return;delete L.code[l.id];delete L.res[l.id];save();renderCard();});
  on("lCopy",()=>{navigator.clipboard.writeText(ed.value).then(()=>toast("Código copiado"),()=>toast("No se pudo copiar"));});
  $$("[data-lr]").forEach(x=>x.onchange=()=>{L.rub=L.rub||{};L.rub[l.id]=$$("[data-lr]:checked").map(y=>+y.dataset.lr);save();});
}
async function withR(fn){
  if(busy){toast("Espera a que termine la ejecución");return;}
  busy=true;$$("#lRun,#lCheck").forEach(b=>b.disabled=true);
  try{if(!webR)await boot();await fn();}
  catch(e){appendOut("Error interno: "+e.message+"\n","err");}
  finally{busy=false;$$("#lRun,#lCheck").forEach(b=>b.disabled=false);}
}
function doRun(){const l=curLab();saveCode();save();clearOut();const code=$("#labEd").value;
  if(l.mode==="static")return withR(()=>syntaxR(code));
  status("Ejecutando…","load");return withR(async()=>{await runR(code,false);status("R listo.","ok");});}
function doCheck(){const l=curLab();saveCode();clearOut();const code=$("#labEd").value;
  L.att[l.id]=(L.att[l.id]||0)+1;save();
  const finish=res=>{L.res[l.id]=res;L.resAt=L.resAt||{};L.resAt[l.id]=Date.now();const all=res.every(r=>r.ok);
    if(all&&!L.done[l.id]){L.done[l.id]=true;toast("🎉 Reto superado: "+l.title.replace(/^Final (P\d) · /,"$1 · "));markTasks(l);}
    save();const keep=$("#labOut").innerHTML,plots=[...$("#labPlots").children];renderCard();renderToc();
    $("#labOut").innerHTML=keep;$("#labOut").hidden=!keep;plots.forEach(p=>$("#labPlots").appendChild(p));
    const n=res.filter(r=>r.ok).length;status((all?"✓ Todas las comprobaciones pasan":"Pasan "+n+" de "+res.length+" comprobaciones")+(inSim()?"":". "+(all?"Intenta ahora mejorar el diseño con la rúbrica.":"Lee el primer ✗ y corrige.")),all?"ok":"warn");
    if(inSim())renderSim();A.refreshAll();
    const ch=$("#labChecks");if(ch)ch.scrollIntoView({behavior:"smooth",block:"nearest"});};
  if(l.mode==="static"){const res=checksStatic(l,code);
    if(webR)return withR(async()=>{await syntaxR(code);finish(res);});finish(res);return;}
  status("Ejecutando en un entorno limpio y comprobando…","load");
  return withR(async()=>{const ran=await runR(code,true);let ok=await checksR(l);
    const res=l.checks.map((c,i)=>({ok:ok[i],msg:ok[i]?c[1]:c[2]}));
    if(!ran)res.unshift({ok:false,msg:"Tu código se detuvo con un error (ver consola): corrígelo primero"});
    finish(res);});
}
const TASKRE={f1:/Reto F1\b/,f2:/Reto F2/,f3:/Reto F3/,f4:/Reto F4/,f5:/Reto F5/,f6:/Reto F6/,f7a:/Retos F7a/,"t-leaf":/reto Leaflet/};
function markTasks(l){let re=TASKRE[l.id];
  if(!re&&/^p1/.test(l.id)&&LABS.filter(x=>/^p1/.test(x.id)).filter(x=>L.done[x.id]).length>=2)re=/práctico P1/;
  if(!re&&["t-red","t-tree","t-dendro"].includes(l.id)&&["t-red","t-tree","t-dendro"].filter(x=>L.done[x]).length>=2)re=/retos de red/;
  if(!re&&["f6","t-shiny","t-shiny2"].includes(l.id))re=/Reto F6/;
  if(re)A.allTasks().filter(t=>re.test(t.title)&&!A.isDone(t)).slice(0,1).forEach(t=>A.setTask(t.id,"done",true));}

/* ---------- examen práctico (90 min) ---------- */
let simInt=null;
function renderSim(){
  const bar=$("#simBar");clearInterval(simInt);
  if(!inSim()){const last=L.sim&&L.sim.over?L.sim:null;
    bar.innerHTML="<div class='simcard'><div><b>Examen práctico</b><p>Los 8 retos del final pasado (7 preguntas; la 7 en dos partes), 90 minutos, sin pistas ni soluciones. Igual que el examen: trabaja en orden de puntos fáciles a difíciles."+(last?" Último intento: "+last.score+" de "+last.ids.length+" retos en "+last.mins+" min.":"")+"</p></div><button class='btn' id='simGo' type='button'>Empezar examen práctico ⏱</button></div>";
    $("#simGo").onclick=startSim;return;}
  const tick=()=>{const left=Math.max(0,L.sim.mins*60-Math.floor((Date.now()-L.sim.start)/1000));
    const t=$("#simClock");if(t){t.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");t.classList.toggle("low",left<=300);}
    if(left<=0){clearInterval(simInt);toast("Se acabó el tiempo");endSim();}};
  bar.innerHTML="<div class='simcard on'><div><b>Examen práctico en curso</b> · <span class='clock' id='simClock'></span><p>"+L.sim.ids.map(id=>"<button class='chip"+(id===L.cur?" cur":"")+(simPassed(id)?" ok":"")+"' data-sid='"+id+"' type='button'>"+esc(BYID[id].title.match(/P\d/)[0]+(id.endsWith("a")?"a":id.endsWith("b")?"b":""))+"</button>").join("")+"</p></div><button class='btn' id='simEnd' type='button'>Terminar y ver resultado</button></div>";
  $$("[data-sid]").forEach(b=>b.onclick=()=>select(b.dataset.sid));
  $("#simEnd").onclick=()=>{if(confirm("¿Terminar el examen práctico?"))endSim();};
  tick();simInt=setInterval(tick,1000);
}
const simPassed=id=>{const r=L.res[id];return !!(r&&r.length&&r.every(x=>x.ok)&&((L.resAt||{})[id]||0)>=L.sim.start);};
function startSim(){if(!confirm("Empieza un examen de 90 minutos con los 8 retos del final. Tu código de esos retos se reinicia al inicial. ¿Listo?"))return;
  L.sim={start:Date.now(),mins:90,ids:EXAM_IDS.slice()};L.sim.ids.forEach(id=>{delete L.code[id];delete L.res[id];});L.cur=L.sim.ids[0];save();
  location.hash="#lab";renderAll();boot().catch(()=>{});}
function endSim(){const s=L.sim;s.over=true;s.mins=Math.max(1,Math.round((Date.now()-s.start)/60000));s.score=s.ids.filter(simPassed).length;
  L.examDone=true;save();A.allTasks().filter(t=>/Examen práctico/.test(t.title)&&!A.isDone(t)).forEach(t=>A.setTask(t.id,"done",true));
  renderAll();A.refreshAll();
  const fails=s.ids.filter(id=>!simPassed(id));
  alert("Examen práctico terminado: "+s.score+" de "+s.ids.length+" retos con todas sus comprobaciones, en "+s.mins+" min."+(fails.length?"\n\nRepasa: "+fails.map(id=>BYID[id].title).join("\n"):"\n\n¡Excelente!"));}

function renderAll(){renderSim();renderToc();renderCard();}
window.LABOPEN=id=>{if(id==="__exam"){location.hash="#lab";if(!inSim())startSim();return;}location.hash="#lab";select(id);};
document.addEventListener("click",e=>{const a=e.target.closest("[data-lab]");if(a){e.preventDefault();window.LABOPEN(a.dataset.lab);}});
let started=false;
function onShow(){if(location.hash==="#lab"||A.S.tab==="lab"){if(!started){started=true;renderAll();}if(L.auto&&!webR&&!booting)boot().catch(()=>{});}}
window.addEventListener("hashchange",onShow);
$("#tab-lab").addEventListener("click",()=>setTimeout(onShow,0));
renderAll();started=true;onShow();
})();
