/* ================= EDITOR R: autocompletado estilo RStudio sobre <textarea> =================
   - Sugerencias mientras escribes (funciones, argumentos, columnas, variables, archivos).
     Si R (webR) ya arrancó usa el motor de completado de R (utils:::.completeToken, el de la consola);
     si no, un diccionario con las funciones del curso.
   - Cierra solo ( [ { " ' ; salta el cierre si ya está; borra el par vacío; Enter indenta.
   - Barra inferior: firma de la función en la que estás + avisos de sintaxis en vivo
     (paréntesis/comillas, '+' al inicio de línea, falta '+' o '%>%', filter con '=').
   Uso: REditor.attach(textarea, {r:()=>webR|null, cols:[...], files:[...], enabled:()=>bool}) */
(function(){
"use strict";
const SIGS=[
// base / utils
"library(package)","require(package)","read.csv(file, header = TRUE, sep = \",\", dec = \".\", stringsAsFactors = FALSE, fileEncoding = \"\", encoding = \"unknown\", ...)",
"read.table(file, header = FALSE, sep = \"\", ...)","write.csv(x, file = \"\", row.names = TRUE)","head(x, n = 6L)","tail(x, n = 6L)","str(object, ...)","summary(object, ...)",
"names(x)","colnames(x)","nrow(x)","ncol(x)","dim(x)","length(x)","unique(x)","table(...)","factor(x, levels, labels = levels, ordered = FALSE)","levels(x)",
"as.numeric(x)","as.character(x)","as.integer(x)","as.factor(x)","as.Date(x, format)","c(...)","seq(from = 1, to = 1, by, length.out)","rep(x, times, each)",
"paste(..., sep = \" \", collapse = NULL)","paste0(..., collapse = NULL)","round(x, digits = 0)","mean(x, na.rm = FALSE)","median(x, na.rm = FALSE)","sum(..., na.rm = FALSE)",
"max(..., na.rm = FALSE)","min(..., na.rm = FALSE)","sd(x, na.rm = FALSE)","abs(x)","log(x, base = exp(1))","sqrt(x)","ifelse(test, yes, no)",
"cut(x, breaks, labels = NULL, include.lowest = FALSE, right = TRUE, dig.lab = 3)","quantile(x, probs = seq(0, 1, 0.25), na.rm = FALSE)","print(x, ...)","cat(..., sep = \" \")",
"is.na(x)","which(x)","order(..., decreasing = FALSE)","sort(x, decreasing = FALSE)","rev(x)","subset(x, subset, select)","merge(x, y, by, by.x, by.y, all = FALSE)",
"rbind(...)","cbind(...)","list(...)","data.frame(..., stringsAsFactors = FALSE)","nchar(x)","substr(x, start, stop)","gsub(pattern, replacement, x)","sub(pattern, replacement, x)",
"grepl(pattern, x, ignore.case = FALSE)","toupper(x)","tolower(x)","format(x, big.mark = \"\", nsmall = 0L, ...)","prettyNum(x, big.mark = \",\")","sprintf(fmt, ...)",
"Sys.Date()","list.files(path = \".\", pattern = NULL)","file.exists(...)","exists(x)","invisible(x)","return(value)","stop(...)","message(...)","setdiff(x, y)","intersect(x, y)","union(x, y)",
"apply(X, MARGIN, FUN, ...)","sapply(X, FUN, ...)","lapply(X, FUN, ...)","do.call(what, args)","matrix(data = NA, nrow = 1, ncol = 1, byrow = FALSE)","max.col(m)","range(..., na.rm = FALSE)","diff(x)","cumsum(x)","prop.table(x, margin = NULL)",
// dplyr / tidyr / readr
"filter(.data, ...)","select(.data, ...)","mutate(.data, ..., .keep = \"all\")","summarise(.data, ..., .by = NULL, .groups = NULL)","summarize(.data, ..., .by = NULL, .groups = NULL)",
"group_by(.data, ...)","ungroup(x)","arrange(.data, ...)","desc(x)","rename(.data, ...)","distinct(.data, ..., .keep_all = FALSE)","count(x, ..., wt = NULL, sort = FALSE, name = NULL)",
"n()","n_distinct(...)","pull(.data, var = -1)","slice(.data, ...)","slice_max(.data, order_by, n = 1)","slice_min(.data, order_by, n = 1)","slice_head(.data, n = 1)",
"left_join(x, y, by = NULL)","inner_join(x, y, by = NULL)","right_join(x, y, by = NULL)","full_join(x, y, by = NULL)","bind_rows(...)","relocate(.data, ..., .before = NULL, .after = NULL)",
"across(.cols, .fns, .names = NULL)","case_when(...)","if_else(condition, true, false, missing = NULL)","everything()","starts_with(match)","ends_with(match)","contains(match)","where(fn)",
"lag(x, n = 1L)","lead(x, n = 1L)","row_number(x)","between(x, left, right)","coalesce(...)","rowwise(data, ...)","tibble(...)","as_tibble(x)","glimpse(x)",
"pivot_longer(data, cols, names_to = \"name\", values_to = \"value\", names_prefix = NULL)","pivot_wider(data, names_from = name, values_from = value, values_fill = NULL)",
"drop_na(data, ...)","replace_na(data, replace)","separate(data, col, into, sep)","unite(col, ..., sep = \"_\")","read_csv(file, col_names = TRUE, locale = default_locale())","locale(encoding = \"UTF-8\")",
// ggplot2
"ggplot(data = NULL, mapping = aes())","aes(x, y, ...)","geom_point(mapping = NULL, data = NULL, size, colour, shape, alpha, ...)","geom_line(mapping = NULL, data = NULL, linewidth, colour, linetype, ...)",
"geom_area(mapping = NULL, data = NULL, stat = \"align\", position = \"stack\", alpha, ...)","geom_bar(mapping = NULL, data = NULL, stat = \"count\", position = \"stack\", width, ...)",
"geom_col(mapping = NULL, data = NULL, position = \"stack\", width, ...)","geom_histogram(mapping = NULL, data = NULL, bins = NULL, binwidth = NULL, ...)",
"geom_boxplot(mapping = NULL, data = NULL, outlier.colour = NULL, notch = FALSE, ...)","geom_violin(mapping = NULL, data = NULL, draw_quantiles = NULL, ...)",
"geom_density(mapping = NULL, data = NULL, adjust = 1, alpha, ...)","geom_text(mapping = NULL, data = NULL, vjust, hjust, size, nudge_y = 0, ...)","geom_label(mapping = NULL, data = NULL, ...)",
"geom_smooth(mapping = NULL, data = NULL, method = NULL, se = TRUE, ...)","geom_hline(yintercept, linetype, colour)","geom_vline(xintercept, linetype, colour)","geom_abline(slope, intercept)",
"geom_tile(mapping = NULL, data = NULL, ...)","geom_sf(mapping = aes(), data = NULL, colour, fill, linewidth, ...)","geom_sf_text(mapping = aes(), data = NULL, ...)","geom_jitter(mapping = NULL, data = NULL, width = NULL, height = NULL)",
"geom_errorbar(mapping = NULL, data = NULL, width)","geom_segment(mapping = NULL, data = NULL, ...)","geom_step(mapping = NULL, data = NULL, ...)","geom_rect(mapping = NULL, data = NULL, ...)",
"facet_wrap(facets, nrow = NULL, ncol = NULL, scales = \"fixed\")","facet_grid(rows = NULL, cols = NULL, scales = \"fixed\")",
"labs(..., title, subtitle, caption, x, y, fill, colour, tag)","ggtitle(label, subtitle)","xlab(label)","ylab(label)","theme(..., legend.position, plot.title, axis.text.x, panel.grid)",
"theme_minimal(base_size = 11)","theme_bw(base_size = 11)","theme_classic(base_size = 11)","theme_light(base_size = 11)","theme_void(base_size = 11)","theme_gray(base_size = 11)",
"element_text(family, face, colour, size, hjust, vjust, angle)","element_blank()","element_line(colour, linewidth, linetype)","element_rect(fill, colour, linewidth)",
"scale_fill_brewer(..., type = \"seq\", palette = 1, direction = 1, name)","scale_color_brewer(..., type = \"seq\", palette = 1, direction = 1, name)","scale_colour_brewer(..., type = \"seq\", palette = 1, direction = 1)",
"scale_fill_manual(..., values, breaks, labels, name)","scale_color_manual(..., values, breaks, labels, name)","scale_colour_manual(..., values, breaks, labels)",
"scale_fill_viridis_c(..., option = \"D\", direction = 1)","scale_fill_viridis_d(..., option = \"D\", direction = 1)","scale_color_viridis_d(..., option = \"D\")","scale_fill_distiller(..., palette = 1, direction = -1)",
"scale_fill_gradient(..., low = \"#132B43\", high = \"#56B1F7\")","scale_fill_gradient2(..., low, mid = \"white\", high, midpoint = 0)","scale_fill_fermenter(..., palette = 1, direction = -1)",
"scale_x_continuous(name, breaks, labels, limits, expand)","scale_y_continuous(name, breaks, labels, limits, expand)","scale_x_discrete(name, labels, limits)","scale_y_discrete(name, labels, limits)",
"scale_x_date(name, date_breaks, date_labels)","scale_x_reverse()","scale_y_log10()","coord_flip()","coord_sf(crs = NULL, xlim = NULL, ylim = NULL)","coord_polar(theta = \"x\", start = 0)","coord_cartesian(xlim = NULL, ylim = NULL)",
"position_dodge(width = NULL)","position_stack(vjust = 1, reverse = FALSE)","position_fill(vjust = 1, reverse = FALSE)","guides(...)","guide_legend(title, reverse = FALSE)","after_stat(x)","annotate(geom, x, y, label)",
"ggsave(filename, plot = last_plot(), width, height, dpi = 300)","label_percent(accuracy = NULL, scale = 100)","label_comma(accuracy = NULL)","percent(x, accuracy = NULL)","comma(x)",
// sf
"st_read(dsn, layer, quiet = FALSE)","st_transform(x, crs)","st_crs(x)","st_as_sf(x, coords, crs)","st_geometry(obj)","st_centroid(x)","st_area(x)","st_simplify(x, dTolerance)","st_drop_geometry(x)","st_bbox(obj)",
// leaflet
"leaflet(data = NULL, options = leafletOptions())","addTiles(map, urlTemplate, attribution)","addProviderTiles(map, provider, options)",
"addPolygons(map, lng, lat, layerId, group, stroke = TRUE, color, weight = 5, opacity = 0.5, fill = TRUE, fillColor = color, fillOpacity = 0.2, label, popup, highlightOptions)",
"addCircles(map, lng, lat, radius = 10, layerId, group, color, weight = 5, fillColor, fillOpacity = 0.2, popup, label)",
"addCircleMarkers(map, lng, lat, radius = 10, color, stroke = TRUE, fillOpacity = 0.2, popup, label, clusterOptions = NULL)","addMarkers(map, lng, lat, popup, label, icon, clusterOptions = NULL)",
"addLegend(map, position = \"topright\", pal, values, title = NULL, labFormat = labelFormat(), opacity = 0.5)","addPopups(map, lng, lat, popup)","addPolylines(map, lng, lat, color, weight)",
"addLayersControl(map, baseGroups, overlayGroups, options)","setView(map, lng, lat, zoom)","fitBounds(map, lng1, lat1, lng2, lat2)",
"colorNumeric(palette, domain, na.color = \"#808080\", reverse = FALSE)","colorBin(palette, domain, bins = 7, pretty = TRUE, reverse = FALSE)","colorQuantile(palette, domain, n = 4, probs, reverse = FALSE)",
"colorFactor(palette, domain, levels = NULL, ordered = FALSE, reverse = FALSE)","labelFormat(prefix = \"\", suffix = \"\", between = \" &ndash; \", digits = 3, big.mark = \",\")",
"highlightOptions(color, weight, fillOpacity, bringToFront)","providers","leafletOutput(outputId, width = \"100%\", height = 400)","renderLeaflet(expr)",
// shiny
"fluidPage(..., title = NULL, theme = NULL)","titlePanel(title, windowTitle = title)","sidebarLayout(sidebarPanel, mainPanel, position = \"left\")","sidebarPanel(..., width = 4)","mainPanel(..., width = 8)",
"fluidRow(...)","column(width, ..., offset = 0)","wellPanel(...)","tabsetPanel(..., id = NULL, selected = NULL)","tabPanel(title, ..., value = title)","navbarPage(title, ..., id = NULL)",
"selectInput(inputId, label, choices, selected = NULL, multiple = FALSE)","sliderInput(inputId, label, min, max, value, step = NULL, sep = \",\")","checkboxGroupInput(inputId, label, choices, selected = NULL)",
"checkboxInput(inputId, label, value = FALSE)","radioButtons(inputId, label, choices, selected = NULL, inline = FALSE)","numericInput(inputId, label, value, min = NA, max = NA, step = NA)",
"textInput(inputId, label, value = \"\")","dateRangeInput(inputId, label, start = NULL, end = NULL)","actionButton(inputId, label)",
"plotOutput(outputId, width = \"100%\", height = \"400px\")","tableOutput(outputId)","textOutput(outputId)","verbatimTextOutput(outputId)","dataTableOutput(outputId)",
"renderPlot(expr, width = \"auto\", height = \"auto\")","renderTable(expr, striped = FALSE)","renderText(expr)","renderPrint(expr)","reactive(x)","observe(x)","observeEvent(eventExpr, handlerExpr)","req(...)",
"shinyApp(ui, server)","runApp(appDir)","h1(...)","h2(...)","h3(...)","h4(...)","p(...)","br()","hr()","strong(...)","div(...)","HTML(text)",
// redes
"graph_from_data_frame(d, directed = TRUE, vertices = NULL)","degree(graph, mode = \"all\")","betweenness(graph)","V(graph)","E(graph)","ggraph(graph, layout = \"auto\")",
"geom_edge_link(mapping = NULL, ...)","geom_node_point(mapping = NULL, ...)","geom_node_text(mapping = NULL, repel = FALSE, ...)","tbl_graph(nodes = NULL, edges = NULL, directed = TRUE)","as_tbl_graph(x)",
"treemap(dtf, index, vSize, vColor = NULL, type = \"index\", palette = NA, title = NA)","hclust(d, method = \"complete\")","dist(x, method = \"euclidean\")","plot(x, y, ...)"
];
const KEYWORDS=["TRUE","FALSE","NULL","NA","NA_real_","Inf","function","if","else","for","in","while","return"];
const PKGS=["ggplot2","dplyr","tidyr","readr","sf","leaflet","shiny","scales","RColorBrewer","igraph","ggraph","tidygraph","treemap","viridis","lubridate","stringr","tibble","forcats","plotly"];
const PAIR={"(":")","[":"]","{":"}"},CLOSE={")":"(","]":"[","}":"{"};
const LAYER=/^(geom_\w+|stat_\w+|labs|theme|theme_(?!set|get|update)\w+|scale_\w+|coord_\w+|facet_\w+|ggtitle|xlab|ylab|guides|annotate|expand_limits)\s*\(/;
const VERB=/^(filter|select|mutate|summari[sz]e|group_by|ungroup|arrange|rename|pivot_longer|pivot_wider|count|left_join|inner_join|right_join|full_join|distinct|slice\w*|drop_na|relocate|pull)\s*\(/;
const KIND={fn:"función",arg:"argumento",col:"columna",var:"variable",file:"archivo",pkg:"paquete",kw:"palabra clave"};

const SIG={};SIGS.forEach(s=>{SIG[s.slice(0,s.indexOf("("))]=s;});
function splitArgs(sig){const i=sig.indexOf("(");if(i<0)return [];const body=sig.slice(i+1,sig.lastIndexOf(")"));const out=[];let d=0,q=null,cur="";
  for(let k=0;k<body.length;k++){const ch=body[k];if(q){cur+=ch;if(ch==="\\"){cur+=body[++k]||"";}else if(ch===q)q=null;continue;}
    if(ch==='"'||ch==="'"){q=ch;cur+=ch;continue;}if("([{".includes(ch))d++;else if(")]}".includes(ch))d--;
    if(ch===","&&d===0){out.push(cur.trim());cur="";}else cur+=ch;}
  if(cur.trim())out.push(cur.trim());return out;}
const argNames=sig=>splitArgs(sig).map(a=>a.split(/\s*=/)[0].trim()).filter(a=>a&&a!=="..."&&/^[\w.]+$/.test(a));
const isSyn=n=>/^(\p{L}|[.][\p{L}._])[\p{L}\p{N}_.]*$/u.test(n)||/^[.]$/.test(n);

/* recorre el código: pila de paréntesis abiertos, si estás en texto/comentario, errores y una versión
   "limpia" (sin textos ni comentarios) para los avisos */
function scan(t,upto){
  if(upto==null)upto=t.length;
  const st=[],errs=[],clean=[],depthAt=[0];let q=null,qpos=0,qline=1,line=1;
  for(let i=0;i<upto;i++){const ch=t[i];
    if(ch==="\n"){if(q==="#")q=null;line++;clean.push("\n");depthAt.push(st.length);continue;}
    if(q==="#"){clean.push(" ");continue;}
    if(q){if(ch==="\\"&&q!=="`"){clean.push(" ");i++;if(t[i]==="\n"){line++;clean.push("\n");depthAt.push(st.length);}else clean.push(" ");continue;}
      if(ch===q){q=null;clean.push(ch);}else clean.push("x");continue;}
    if(ch==="#"){q="#";clean.push(" ");continue;}
    if(ch==='"'||ch==="'"||ch==="`"){q=ch;qpos=i;qline=line;clean.push(ch);continue;}
    clean.push(ch);
    if(PAIR[ch])st.push({ch,pos:i,line});
    else if(CLOSE[ch]){const top=st[st.length-1];
      if(!top)errs.push({line,pos:i,msg:"sobra '"+ch+"': no hay nada abierto que cierre"});
      else{st.pop();if(top.ch!==CLOSE[ch])errs.push({line,pos:i,msg:"'"+ch+"' cierra un '"+top.ch+"' abierto en la línea "+top.line+" (¿falta un '"+PAIR[top.ch]+"'?)"});}}
  }
  return {stack:st,errs,clean:clean.join(""),depthAt,inStr:q&&q!=="#"?q:null,qpos,qline,inCom:q==="#"};
}
function lints(t,s){
  const out=[],L=s.clean.split("\n"),last=x=>x.replace(/\s+$/,"");
  const endsOp=x=>/(\+|-|\*|\/|%>%|\|>|<-|=|,|&|\||\(|\[|\{|~)\s*$/.test(x);
  const prevIdx=k=>{for(let j=k-1;j>=0;j--)if(L[j].trim())return j;return -1;};
  for(let k=0;k<L.length;k++){const tr=L[k].trim();if(!tr)continue;const p=prevIdx(k);
    const m=/^(\+|%>%|\|>)/.exec(tr);
    if(m&&s.depthAt[k]===0&&p>=0&&!endsOp(L[p]))out.push({line:k+1,warn:true,msg:"empieza con '"+m[1]+"'. R ya terminó la instrucción en la línea "+(p+1)+": pon el '"+m[1]+"' al FINAL de la línea "+(p+1)+"."});
    if(p>=0&&s.depthAt[k]===0&&!endsOp(L[p])&&/\)\s*$/.test(L[p])){
      if(LAYER.test(tr))out.push({line:p+1,warn:true,msg:"falta '+' al final (la línea "+(k+1)+" empieza con "+tr.match(/^[\w.]+/)[0]+"(), que es una capa de ggplot)."});
      else if(VERB.test(tr)&&/(%>%|\|>)/.test(L[p]+(L[prevIdx(p)]||"")))out.push({line:p+1,warn:true,msg:"¿falta '%>%' (o '|>') al final? La línea "+(k+1)+" sigue la tubería con "+tr.match(/^\w+/)[0]+"()."});}
  }
  const c=s.clean,re=/\bfilter\s*\(/g;let m;
  while((m=re.exec(c))){let d=0,j=m.index+m[0].length-1;
    for(;j<c.length;j++){const ch=c[j];if("([{".includes(ch))d++;else if(")]}".includes(ch)){d--;if(!d)break;}
      else if(ch==="="&&d===1&&!/[=!<>]/.test(c[j-1])&&c[j+1]!=="="){out.push({line:c.slice(0,j).split("\n").length,warn:true,msg:"dentro de filter() se compara con '==' (un solo '=' sirve para nombrar argumentos)."});break;}}}
  return out;
}
const RMSG=[[/unexpected symbol/,"símbolo inesperado: ¿falta una coma, un operador (+, %>%) o cerrar algo antes?"],[/unexpected string constant/,"texto inesperado: ¿falta una coma antes de las comillas?"],
  [/unexpected numeric constant/,"número inesperado: ¿falta una coma o un operador antes?"],[/unexpected end of input/,"el código termina antes de tiempo: falta cerrar un paréntesis, corchete o llave."],
  [/unexpected INCOMPLETE_STRING/,"comillas sin cerrar."],[/unexpected '(.+?)'/,(m)=>"'"+m[1]+"' inesperado: revisa la coma, el paréntesis o el operador justo antes."],
  [/unexpected (.+)/,(m)=>m[1]+" inesperado."]];
function rmsg(raw,nl){const m=/<text>:(\d+):(\d+): ([^\n]*)/.exec(raw);if(!m)return {line:null,msg:raw.split("\n")[0]};
  let txt=m[3];for(const [re,tr] of RMSG){const mm=re.exec(m[3]);if(mm){txt=typeof tr==="function"?tr(mm):tr;break;}}return {line:Math.min(+m[1],nl||+m[1]),msg:(+m[2]&&+m[1]<=(nl||1e9)?"col "+m[2]+": ":"")+txt};}

function attach(ed,o){
  o=o||{};const R=o.r||(()=>null),on=o.enabled||(()=>true);
  const wrap=ed.parentElement;wrap.classList.add("edhost");
  const pop=document.createElement("ul");pop.className="acpop";pop.setAttribute("role","listbox");pop.hidden=true;pop.id="acpop";wrap.appendChild(pop);
  const bar=document.createElement("div");bar.className="edbar";bar.innerHTML="<div class='edsig' aria-live='polite'></div><div class='eddiag' aria-live='polite'></div>";wrap.appendChild(bar);
  const sigEl=bar.firstChild,diagEl=bar.lastChild;
  ed.setAttribute("aria-autocomplete","list");ed.setAttribute("aria-controls","acpop");
  const rsig={};let items=[],sel=0,tokStart=0,reqId=0,acT=0,dgT=0,sigReq=0;
  const files=o.files||[],cols=o.cols||[];

  /* ----- utilidades ----- */
  const val=()=>ed.value,car=()=>ed.selectionStart;
  function rep(from,to,text,caret,caretEnd){
    ed.focus();ed.setSelectionRange(from,to);let ok=false;
    try{ok=document.execCommand("insertText",false,text);}catch(e){}
    if(!ok||ed.value.slice(from,from+text.length)!==text){ed.setRangeText(text,from,to,"end");ed.dispatchEvent(new Event("input",{bubbles:true}));}
    const c=caret==null?from+text.length:caret;ed.setSelectionRange(c,caretEnd==null?c:caretEnd);updSig();
  }
  let cw=0;function charW(cs){if(cw)return cw;const cx=document.createElement("canvas").getContext("2d");cx.font=cs.fontStyle+" "+cs.fontWeight+" "+cs.fontSize+" "+cs.fontFamily;cw=cx.measureText("M".repeat(40)).width/40||8.4;return cw;}
  function caretXY(pos){const v=val(),ls=v.lastIndexOf("\n",pos-1)+1,line=(v.slice(0,ls).match(/\n/g)||[]).length,col=v.slice(ls,pos).replace(/\t/g,"  ").length;
    const cs=getComputedStyle(ed),lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.6;
    return {x:ed.offsetLeft+parseFloat(cs.paddingLeft)+col*charW(cs)-ed.scrollLeft,y:ed.offsetTop+parseFloat(cs.paddingTop)+(line+1)*lh-ed.scrollTop,lh};}
  function enclosingFn(s){for(let i=s.stack.length-1;i>=0;i--){const b=s.stack[i];if(b.ch!=="(")continue;
      const m=/([A-Za-z.][\w.]*(?:::[\w.]+)?)\s*$/.exec(val().slice(Math.max(0,b.pos-80),b.pos));if(m&&!KEYWORDS.includes(m[1]))return m[1];return "";}return "";}
  const sigOf=f=>rsig[f]||SIG[f]||SIG[f.replace(/^\w+::/,"")]||"";

  /* ----- lista de candidatos ----- */
  function localVars(t){const s=new Set();let m;const re=/(?:^|[\s;(])([A-Za-z.][\w.]*)\s*(?:<-|<<-)/g;while((m=re.exec(t)))s.add(m[1]);
    const re2=/function\s*\(([^)]*)\)/g;while((m=re2.exec(t)))m[1].split(",").forEach(a=>{const n=a.split("=")[0].trim();if(n)s.add(n);});return [...s];}
  function staticCands(tok,s,fn){
    const out=[],t=val();
    if(s.inStr){files.forEach(f=>out.push({n:f,k:"file"}));return out;}
    const d=/^(.*?)(\$|@)([\w.]*)$/.exec(tok);
    if(d){cols.forEach(c=>out.push({n:d[1]+d[2]+(isSyn(c)?c:"`"+c+"`"),k:"col"}));return out;}
    if(/::/.test(tok))return out;
    if(/^\s*(library|require)\s*$/.test(fn))PKGS.forEach(p=>out.push({n:p,k:"pkg"}));
    if(fn)argNames(sigOf(fn)).forEach(a=>out.push({n:a+" =",k:"arg"}));
    localVars(t.slice(0,car()-tok.length)+" "+t.slice(car())).forEach(v=>out.push({n:v,k:"var"}));
    cols.forEach(c=>out.push({n:isSyn(c)?c:"`"+c+"`",k:"col"}));
    Object.keys(SIG).forEach(f=>out.push({n:f,k:"fn"}));KEYWORDS.forEach(k=>out.push({n:k,k:"kw"}));
    return out;
  }
  const PRI={arg:0,col:1,var:2,fn:3,pkg:3,file:1,kw:5};
  const fold=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function rank(c,tok){
    const key=tok.replace(/^.*(\$|@|::)/,"").replace(/^`/,""),lk=fold(key),seen=new Set(),res=[];
    for(const x of c){const base=x.n.replace(/^.*(\$|@|::)/,"").replace(/^`|`$/g,""),lb=fold(base);
      if(seen.has(x.n.replace(/ =$/,"="))||base===key&&x.k!=="arg")continue;
      let sc=lb.startsWith(lk)?(base.startsWith(key)?0:0.5):(lk.length>=3&&lb.includes(lk)?2:-1);
      if(sc<0&&lk.length>=3){let j=0;for(const ch of lb)if(ch===lk[j])j++;if(j===lk.length&&lb[0]===lk[0])sc=3;}
      if(sc<0)continue;seen.add(x.n.replace(/ =$/,"="));res.push({...x,sc:sc*10+(x.r&&x.k==="var"?4.5:(PRI[x.k]??4))+(x.r?0.2:0)});}
    return res.sort((a,b)=>a.sc-b.sc||a.n.length-b.n.length||a.n.localeCompare(b.n)).slice(0,60);
  }
  function context(){const t=val(),c=car();const s=scan(t,c);
    if(s.inCom)return null;
    if(s.inStr){const tok=t.slice(s.qpos+1,c);if(/[\n\/]/.test(tok))return null;return {s,tok,start:s.qpos+1,fn:enclosingFn(s)};}
    const m=/[A-Za-z.][\w.]*(?:(?:\$|@|:::?)`?[\w.]*)?$/.exec(t.slice(Math.max(0,c-120),c));
    const tok=m?m[0]:"";if(/^\d/.test(tok))return null;
    return {s,tok,start:c-tok.length,fn:enclosingFn(s)};}

  async function complete(force){
    if(!on())return close();
    const cx=context();if(!cx)return close();
    const {s,tok,fn}=cx;
    if(!force&&!(tok.length>=2||/(\$|@|::)$/.test(tok)||(s.inStr&&tok.length>=1)))return close();
    if(!force&&/^\d+$/.test(tok))return close();
    const id=++reqId;tokStart=cx.start;
    const base=staticCands(tok,s,fn);show(rank(base,tok),tok,force);
    const r=R();if(!r||s.inStr)return;
    try{const sh=await new r.Shelter();let arr;
      try{const t=val().slice(0,car());const res=await sh.evalR(".comp(.b, .f)",{env:{".b":t.slice(Math.max(0,t.length-4000)),".f":fn||""}});arr=await res.toArray();}finally{sh.purge();}
      if(id!==reqId)return;
      if(fn&&arr[0])rsig[fn]=arr[0];
      const rc=arr.slice(1).map(x=>{const i=x.indexOf("\t");const k=x.slice(0,i);let n=x.slice(i+1);if(k==="arg")n=n.replace(/=$/," =");if(k==="col"&&!/[$@]/.test(n)&&!isSyn(n))n="`"+n+"`";return {n,k,r:1};})
        .filter(x=>!(x.k==="col"&&!/[$@]/.test(x.n)&&/[$@]/.test(tok)));
      const cur=items[sel]&&items[sel].n;const rDollar=/[$@]/.test(tok)&&rc.some(x=>/[$@]/.test(x.n));
      show(rank([...base.filter(x=>x.k==="arg"||x.k==="var"),...rc,...(rDollar?[]:base)],tok),tok,force,cur);updSig();
    }catch(e){/* sin R: se queda la lista estática */}
  }
  function show(list,tok,force,keep){
    items=list;
    if(!list.length||(!force&&list.length===1&&list[0].n.replace(/ =$/,"")===tok)){close();return;}
    if(force==="tab"&&list.length===1&&!keep){accept(0);return;}
    sel=Math.max(0,keep?list.findIndex(x=>x.n===keep):0);
    pop.innerHTML=list.map((x,i)=>"<li role='option' id='ac"+i+"' data-i='"+i+"'"+(i===sel?" aria-selected='true'":"")+"><span class='acn'>"+esc(x.n)+"</span><span class='ack k-"+x.k+"'>"+KIND[x.k]+"</span></li>").join("");
    pop.hidden=false;ed.setAttribute("aria-expanded","true");ed.setAttribute("aria-activedescendant","ac"+sel);
    const p=caretXY(tokStart),W=wrap.clientWidth,w=Math.min(380,W-8);pop.style.width=w+"px";
    pop.style.left=Math.max(4,Math.min(p.x-6,W-w-4))+"px";pop.style.top=(p.y+2)+"px";
    scrollSel();updSig();
  }
  function close(){if(!pop.hidden){pop.hidden=true;items=[];ed.removeAttribute("aria-activedescendant");ed.setAttribute("aria-expanded","false");updSig();}}
  function move(d){if(!items.length)return;sel=(sel+d+items.length)%items.length;$$li().forEach((li,i)=>li.toggleAttribute("aria-selected",i===sel));ed.setAttribute("aria-activedescendant","ac"+sel);scrollSel();updSig();}
  const $$li=()=>[...pop.children];
  function scrollSel(){const li=pop.children[sel];if(li)li.scrollIntoView({block:"nearest"});}
  function accept(i){const x=items[i==null?sel:i];if(!x)return;close();const c=car(),t=val();
    let ins=x.n,cpos=null;
    if(x.k==="arg")ins=x.n.replace(/ ?=$/,"")+" = ";
    else if((x.k==="fn")&&!/::$/.test(ins)&&t[c]!=="("){ins+="()";cpos=tokStart+ins.length-1;}
    if(x.k==="file"&&t[c]!=='"'&&t[c]!=="'"){/* deja el texto tal cual */}
    rep(tokStart,c,ins,cpos);
    if(/(\$|@|::)$/.test(ins))setTimeout(()=>complete(false),0);
    updSig();schedDiag();}
  pop.addEventListener("mousedown",e=>{e.preventDefault();const li=e.target.closest("li");if(li)accept(+li.dataset.i);});

  /* ----- firma de la función y diagnóstico ----- */
  async function updSig(){
    const x=!pop.hidden&&items[sel];let f;
    if(x&&x.k==="fn")f=x.n;else f=enclosingFn(scan(val(),car()));
    if(!f){sigEl.textContent="";sigEl.title="";return;}
    let sg=sigOf(f);
    sigEl.textContent=sg||(f+"( … )");sigEl.title=sg;
    const r=R();if(rsig[f]!=null||!r)return;const id=++sigReq;
    try{const sh=await new r.Shelter();try{const res=await sh.evalR(".sig(.f)",{env:{".f":f}});const v=(await res.toArray())[0]||"";rsig[f]=v;}finally{sh.purge();}
      if(id===sigReq&&rsig[f]){sigEl.textContent=rsig[f];sigEl.title=rsig[f];}}catch(e){}
  }
  function schedDiag(){clearTimeout(dgT);dgT=setTimeout(diag,600);}
  async function diag(){
    const t=val();const s=scan(t);let msgs=s.errs.map(e=>({...e}));
    if(s.inStr)msgs.push({line:s.qline,msg:"la comilla "+s.inStr+" que abriste no se cierra."});
    s.stack.slice(-2).reverse().forEach(b=>msgs.push({line:b.line,msg:"falta cerrar el '"+b.ch+"' que abriste aquí (falta un '"+PAIR[b.ch]+"')."}));
    let rok=null;const r=R();
    if(!msgs.length&&r&&t.trim()){try{const sh=await new r.Shelter();
        try{const res=await sh.evalR('tryCatch({parse(text = .b, keep.source = FALSE); ""}, error = function(e) conditionMessage(e))',{env:{".b":t}});const v=(await res.toArray())[0];
          if(val()!==t)return;if(v)msgs.push(rmsg(v,t.split("\n").length));else rok=true;}finally{sh.purge();}}catch(e){}}
    const warns=lints(t,s);
    const all=[...msgs.slice(0,2),...warns.slice(0,Math.max(0,3-Math.min(2,msgs.length)))];
    diagEl.innerHTML=all.length?all.map(m=>"<button type='button' class='dg "+(m.warn?"w":"e")+"'"+(m.line?" data-line='"+m.line+"'":"")+"><span aria-hidden='true'>"+(m.warn?"⚠":"✗")+"</span> "+(m.line?"Línea "+m.line+": ":"")+esc(m.msg)+"</button>").join("")
      :"<span class='dg ok'>✓ "+(rok?"Sintaxis correcta":"Paréntesis, corchetes y comillas balanceados")+"</span>";
  }
  diagEl.addEventListener("click",e=>{const b=e.target.closest("[data-line]");if(!b)return;const n=+b.dataset.line,v=val();let p=0;for(let i=1;i<n;i++)p=v.indexOf("\n",p)+1;
    const end=v.indexOf("\n",p);ed.focus();ed.setSelectionRange(p,end<0?v.length:end);
    const lh=parseFloat(getComputedStyle(ed).lineHeight)||22;ed.scrollTop=Math.max(0,(n-3)*lh);});

  /* ----- teclado ----- */
  function lineInfo(c){const v=val(),ls=v.lastIndexOf("\n",c-1)+1;const le=v.indexOf("\n",c);return {ls,le:le<0?v.length:le,line:v.slice(ls,le<0?v.length:le),before:v.slice(ls,c),after:v.slice(c,le<0?v.length:le)};}
  const indentOf=l=>/^[ \t]*/.exec(l)[0];
  const opEnd=l=>/(\+|%>%|\|>|<-|=|-|\*|\/|&|\||~)\s*(#.*)?$/.test(l.replace(/#.*$/,"").replace(/\s+$/,""));
  function smartEnter(){
    const c=car(),v=val(),li=lineInfo(c),ind=indentOf(li.line),bt=li.before.replace(/\s+$/,""),s=scan(v,c);
    const prevCh=bt.slice(-1),nextCh=li.after.trimStart()[0];
    if(PAIR[prevCh]&&nextCh===PAIR[prevCh]){const a="\n"+ind+"  ",b="\n"+ind;rep(c,c+(li.after.length-li.after.trimStart().length),a+b,c+a.length);return;}
    let ni=ind;const top=s.stack[s.stack.length-1];
    if(top){const ols=v.lastIndexOf("\n",top.pos-1)+1,oline=v.slice(ols,v.indexOf("\n",top.pos)<0?v.length:v.indexOf("\n",top.pos));
      const restAfter=v.slice(top.pos+1,c).split("\n")[0];
      if(top.ch==="{"||!restAfter.trim())ni=indentOf(oline)+"  ";else ni=" ".repeat(top.pos-ols+1);
      if(top.ch!=="{"&&top.line!==(v.slice(0,c).match(/\n/g)||[]).length+1)ni=ind;}
    else{const lines=v.slice(0,li.ls).split("\n");lines.pop();let k=lines.length-1;while(k>=0&&!lines[k].trim())k--;
      const prevOp=k>=0&&opEnd(lines[k]);
      if(opEnd(bt))ni=prevOp?ind:ind+"  ";
      else if(prevOp){let j=k;while(j>0){let q=j-1;while(q>=0&&!lines[q].trim())q--;if(q>=0&&opEnd(lines[q]))j=q;else break;}ni=indentOf(lines[j]);}}
    rep(c,ed.selectionEnd,"\n"+ni);
  }
  ed.addEventListener("keydown",e=>{
    if(e.isComposing)return;
    const open=!pop.hidden&&items.length;
    if(open){
      if(e.key==="ArrowDown"){e.preventDefault();move(1);return;}
      if(e.key==="ArrowUp"){e.preventDefault();move(-1);return;}
      if(e.key==="PageDown"){e.preventDefault();move(8);return;}
      if(e.key==="PageUp"){e.preventDefault();move(-8);return;}
      if((e.key==="Enter"&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)||(e.key==="Tab"&&!e.shiftKey)){e.preventDefault();accept();return;}
      if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close();return;}
      if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key))close();
    }
    if(e.key===" "&&e.ctrlKey){e.preventDefault();complete(true);return;}
    if(e.altKey&&!e.ctrlKey&&(e.key==="-"||e.code==="Minus")){e.preventDefault();const c=car(),pre=val()[c-1]===" "?"":" ";rep(c,ed.selectionEnd,pre+"<- ");return;}
    if((e.ctrlKey||e.metaKey)&&e.shiftKey&&(e.key==="M"||e.key==="m")){e.preventDefault();const c=car(),pre=val()[c-1]===" "?"":" ";rep(c,ed.selectionEnd,pre+"%>% ");return;}
    if(e.key==="Tab"&&!e.ctrlKey&&!e.altKey){e.preventDefault();const s=car(),en=ed.selectionEnd,v=val();
      if(e.shiftKey){const ls=v.lastIndexOf("\n",s-1)+1;if(v.slice(ls,ls+2)==="  ")rep(ls,ls+2,"",Math.max(ls,s-2));return;}
      if(on()&&s===en&&/[\w.$@:]$/.test(v.slice(0,s))&&!/^\s*$/.test(lineInfo(s).before)){complete("tab");return;}
      rep(s,en,"  ");return;}
    if(e.key==="Enter"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&on()){e.preventDefault();smartEnter();return;}
    if(!on()||e.ctrlKey||e.metaKey||e.altKey)return;
    const c=car(),en=ed.selectionEnd,v=val(),nx=v[c];
    if(PAIR[e.key]){const s0=scan(v,c);if(s0.inStr||s0.inCom)return;e.preventDefault();
      if(c!==en){rep(c,en,e.key+v.slice(c,en)+PAIR[e.key],c+1,en+1);return;}
      if(nx==null||/[\s)\]},;]/.test(nx))rep(c,c,e.key+PAIR[e.key],c+1);else rep(c,c,e.key);return;}
    if(CLOSE[e.key]&&c===en&&nx===e.key){e.preventDefault();ed.setSelectionRange(c+1,c+1);updSig();return;}
    if(e.key==='"'||e.key==="'"||e.key==="`"){
      const s=scan(v,c);
      if(c!==en){e.preventDefault();rep(c,en,e.key+v.slice(c,en)+e.key,c+1,en+1);return;}
      if(s.inCom)return;
      if(s.inStr===e.key&&nx===e.key){e.preventDefault();ed.setSelectionRange(c+1,c+1);return;}
      if(s.inStr)return;
      if(/[\w.]/.test(v[c-1]||"")||(nx&&/[\w.]/.test(nx)))return;
      e.preventDefault();rep(c,c,e.key+e.key,c+1);return;}
    if(e.key==="Backspace"&&c===en&&c>0){const pv=v[c-1];
      if((PAIR[pv]&&nx===PAIR[pv])||((pv==='"'||pv==="'"||pv==="`")&&nx===pv)){e.preventDefault();rep(c-1,c+1,"",c-1);return;}}
  });
  ed.addEventListener("input",e=>{schedDiag();
    if(!on()){close();return;}
    const t=e.inputType||"";
    if(t.startsWith("delete")){if(!pop.hidden)complete(false);else updSig();return;}
    if(t==="insertText"||t==="insertCompositionText"||t===""){clearTimeout(acT);
      const ch=val()[car()-1]||"";
      if(/[\w.$@:"'\/]/.test(ch))acT=setTimeout(()=>complete(false),/[$@:]/.test(ch)||!pop.hidden?0:120);else{close();updSig();}}
    else{close();updSig();}
  });
  ed.addEventListener("click",()=>{close();updSig();});
  ed.addEventListener("keyup",e=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)&&pop.hidden)updSig();});
  ed.addEventListener("blur",()=>setTimeout(close,120));
  ed.addEventListener("scroll",close);
  diag();
  return {diag,close,refresh:()=>{schedDiag();updSig();}};
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
window.REditor={attach,_scan:scan,_lints:lints,_rank:null};
})();
