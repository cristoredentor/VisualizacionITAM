# Retos del Laboratorio. mode "r": se ejecuta en webR y se comprueba con expresiones R.
# mode "static": Shiny/Leaflet (no corren en la página): se revisa el texto del código.
# Cada check R es una expresión que debe dar TRUE. Helpers (en el entorno lab_tools):
#   .g(p) geoms · .has(p,"GeomLine") · .st(p) stats · .pos(p) positions · .map(p,"x") texto del mapeo
#   .lab(p,"title") · .coord(p) · .scale(p,"y") clase de la escala · .ok_df(x, cols)

LABS = []
def L(**k): LABS.append(k)

# ------------------------------------------------------------------ EXAMEN FINAL (réplica)
L(id="f1", block="ggp", concept="c-ggp-dplyr", level=1, exam="F#P1", final=True,
  title="Final P1 · Líneas: computadora, celular e internet",
  task="""<p>Lee <code>Endutih2024v2.csv</code> (codificación <b>latin1</b>, como en el examen). Pasa <code>Computadora</code>, <code>Celular</code> e <code>InetTot</code> a <b>millones</b>, transforma a formato largo en <code>df_long</code> con columnas <code>Tecnología</code> y <code>Millones</code>, y grafica una línea con puntos por tecnología a lo largo de los años.</p>
<p>Guarda la gráfica en <code>p</code> y termina con <code>p</code>. Debe tener título, subtítulo, ejes con nombre y un tema distinto al gris por defecto.</p>""",
  starter="""library(dplyr)
library(tidyr)
library(ggplot2)

df <- read.csv("Endutih2024v2.csv", fileEncoding = "latin1")
str(df)

# 1) a millones con mutate(across(...))
# 2) pivot_longer -> df_long (Tecnología, Millones)
# 3) p <- ggplot(...) + geom_line() + geom_point() + labs(...)

""",
  solution="""library(dplyr)
library(tidyr)
library(ggplot2)

df <- read.csv("Endutih2024v2.csv", fileEncoding = "latin1")

df_long <- df %>%
  mutate(Año = as.integer(Año),
         across(c(Computadora, Celular, InetTot), ~ . / 1e6)) %>%
  pivot_longer(cols = c(Computadora, Celular, InetTot),
               names_to = "Tecnología", values_to = "Millones")

p <- ggplot(df_long, aes(x = Año, y = Millones, color = Tecnología)) +
  geom_line(linewidth = 1.2) +
  geom_point(size = 2) +
  labs(title = "Usuarios de computadora, celular e internet en México",
       subtitle = "Millones de personas, 2015-2024",
       x = "Año", y = "Millones de personas", color = "Tecnología") +
  theme_minimal()
p""",
  hints=["<code>mutate(across(c(Computadora, Celular, InetTot), ~ . / 1e6))</code>",
         "<code>pivot_longer(cols = c(...), names_to = \"Tecnología\", values_to = \"Millones\")</code>",
         "El color va dentro de <code>aes()</code>: <code>aes(Año, Millones, color = Tecnología)</code>."],
  checks=[
    ["exists('df_long') && is.data.frame(df_long)", "Existe df_long", "Crea el data frame df_long"],
    ["all(c('Tecnología','Millones') %in% names(df_long)) && nrow(df_long) == 30", "df_long está en formato largo (30 filas: 10 años × 3)", "df_long debe tener columnas Tecnología y Millones y 30 filas"],
    ["max(df_long$Millones, na.rm=TRUE) < 1000", "Los valores están en millones", "Divide entre 1e6 para expresar en millones"],
    ["exists('p') && inherits(p,'ggplot')", "p es una gráfica de ggplot", "Guarda la gráfica en p"],
    [".has(p,'GeomLine') && .has(p,'GeomPoint')", "Tiene líneas y puntos", "Agrega geom_line() y geom_point()"],
    [".map(p,'colour') == 'Tecnología'", "El color distingue la tecnología", "Mapea color = Tecnología dentro de aes()"],
    ["nchar(.lab(p,'title'))>0 && nchar(.lab(p,'subtitle'))>0", "Tiene título y subtítulo", "Agrega title y subtitle en labs()"],
    ["length(p$theme) > 0", "Cambiaste el tema", "Usa theme_minimal(), theme_bw() u otro"]],
  rubric=["El eje y dice la unidad (millones de personas)", "La leyenda tiene un nombre legible", "El año se lee como entero (no 2017.5)"])

L(id="f2", block="ggp", concept="c-ggp-area", level=2, exam="F#P2", final=True,
  title="Final P2 · Área: penetración urbana vs rural",
  task="""<p>Con <code>Endutih2024v2.csv</code>, toma los años <b>desde 2017</b> y grafica la penetración de internet urbana (<code>PenInetUrbano</code>) y rural (<code>PenInetRural</code>) con <b>áreas</b> semitransparentes.</p>
<p>Mejora lo que hizo el examen: las áreas <b>no deben apilarse</b> (dos porcentajes apilados suman más de 100), usa <code>position = "identity"</code>, y nombra la leyenda «Urbana»/«Rural». Guarda en <code>p</code>.</p>""",
  starter="""library(dplyr); library(tidyr); library(ggplot2)
df <- read.csv("Endutih2024v2.csv", fileEncoding = "latin1")

zonas <- df %>%
  filter(Año >= 2017)
# select + pivot_longer -> columnas Zona y Penetracion

""",
  solution="""library(dplyr); library(tidyr); library(ggplot2)
df <- read.csv("Endutih2024v2.csv", fileEncoding = "latin1")

zonas <- df %>%
  filter(Año >= 2017) %>%
  select(Año, Urbana = PenInetUrbano, Rural = PenInetRural) %>%
  pivot_longer(-Año, names_to = "Zona", values_to = "Penetracion")

p <- ggplot(zonas, aes(Año, Penetracion, fill = Zona)) +
  geom_area(position = "identity", alpha = 0.5) +
  labs(title = "Penetración de internet en zonas urbanas y rurales",
       x = "Año", y = "Usuarios de internet (%)", fill = "Zona") +
  theme_minimal()
p""",
  hints=["<code>select(Año, Urbana = PenInetUrbano, Rural = PenInetRural)</code> renombra al seleccionar.",
         "<code>pivot_longer(-Año, names_to = \"Zona\", values_to = \"Penetracion\")</code>",
         "<code>geom_area(position = \"identity\", alpha = 0.5)</code>"],
  checks=[
    ["exists('p') && inherits(p,'ggplot')", "p es una gráfica", "Guarda la gráfica en p"],
    [".has(p,'GeomArea')", "Usa geom_area", "La gráfica debe ser de áreas"],
    ["min(ggplot2::layer_data(p)$x) > 2016.5", "Empieza en 2017", "Filtra Año >= 2017"],
    ["any(.pos(p) == 'PositionIdentity')", "Las áreas no se apilan", "Usa position = \"identity\""],
    ["max(ggplot2::layer_data(p)$ymax) <= 100", "El eje no pasa de 100 %", "Si el eje pasa de 100, las áreas siguen apiladas"],
    ["all(levels(factor(ggplot2::layer_data(p,1)$fill)) != '') && length(unique(ggplot2::layer_data(p)$fill)) == 2", "Dos zonas con relleno distinto", "Mapea fill = Zona"],
    ["nchar(.lab(p,'title'))>0", "Tiene título", "Agrega título"]],
  rubric=["La leyenda dice Urbana/Rural, no PenInetUrbano", "El eje y indica que es porcentaje"])

L(id="f3", block="ggp", concept="c-ggp-barras", level=1, exam="F#P3", final=True,
  title="Final P3 · Barras por rango de edad (en orden)",
  task="""<p>Para el año <b>2024</b>, grafica con barras los usuarios de internet por rango de edad (<code>De6a11</code> … <code>De55a64</code>).</p>
<p>Corrige el error del examen: allí las barras salieron en orden alfabético (De12a17, …, De6a11). El rango de edad es <b>ordinal</b>: conviértelo en factor con los niveles en orden de edad. Expresa el eje en millones. Guarda en <code>p</code>.</p>""",
  starter="""library(dplyr); library(tidyr); library(ggplot2)
df <- read.csv("Endutih2024v2.csv", fileEncoding = "latin1")

rangos <- df %>%
  filter(Año == 2024) %>%
  select(De6a11, De12a17, De18a24, De25a34, De35a44, De45a54, De55a64)

# pivot_longer(everything()) y luego factor(..., levels = ...)

""",
  solution="""library(dplyr); library(tidyr); library(ggplot2)
df <- read.csv("Endutih2024v2.csv", fileEncoding = "latin1")

orden <- c("De6a11", "De12a17", "De18a24", "De25a34", "De35a44", "De45a54", "De55a64")
rangos <- df %>%
  filter(Año == 2024) %>%
  select(all_of(orden)) %>%
  pivot_longer(everything(), names_to = "Rango", values_to = "Usuarios") %>%
  mutate(Rango = factor(Rango, levels = orden))

p <- ggplot(rangos, aes(Rango, Usuarios / 1e6)) +
  geom_col(fill = "lightblue") +
  labs(title = "Usuarios de internet por rango de edad, 2024",
       x = "Rango de edad", y = "Millones de usuarios") +
  theme_minimal()
p""",
  hints=["<code>pivot_longer(everything(), names_to = \"Rango\", values_to = \"Usuarios\")</code>",
         "<code>mutate(Rango = factor(Rango, levels = c(\"De6a11\", \"De12a17\", ...)))</code>",
         "Con el valor ya calculado usa <code>geom_col()</code> (o <code>geom_bar(stat = \"identity\")</code>)."],
  checks=[
    ["exists('p') && inherits(p,'ggplot')", "p es una gráfica", "Guarda la gráfica en p"],
    [".has(p,'GeomCol') || (.has(p,'GeomBar') && any(.st(p)=='StatIdentity'))", "Barras con el valor (identity)", "Usa geom_col() o geom_bar(stat = \"identity\")"],
    ["nrow(ggplot2::layer_data(p)) == 7", "7 barras", "Debe haber una barra por rango (7)"],
    ["{ld <- ggplot2::layer_data(p); b <- ggplot2::ggplot_build(p); lv <- b$layout$panel_params[[1]]$x$get_labels(); identical(as.character(lv), c('De6a11','De12a17','De18a24','De25a34','De35a44','De45a54','De55a64'))}", "Los rangos están en orden de edad", "Ordena los niveles: De6a11 primero, De55a64 al final"],
    ["max(ggplot2::layer_data(p)$y) < 100", "Eje en millones (sin notación científica)", "Divide entre 1e6 o usa labels = scales::comma"],
    ["nchar(.lab(p,'title'))>0", "Tiene título", "Agrega título"]],
  rubric=["El eje x dice «Rango de edad»", "Un solo color (no hace falta leyenda)"])

L(id="f4", block="dist", concept="c-dist-piramide", level=2, exam="F#P4", final=True,
  title="Final P4 · Pirámide: usuarios hombres vs mujeres",
  task="""<p>Calcula <code>InetHombres = InetTot - InetMujeres</code> y construye una gráfica de <b>barras divergentes</b>: un año por barra (eje vertical), mujeres hacia la izquierda (valores negativos) y hombres a la derecha.</p>
<p>Mejora el examen: el eje no debe mostrar números negativos ni notación científica (usa millones y <code>labels = abs</code>). Colores manuales. Guarda en <code>p</code>.</p>""",
  starter="""library(dplyr); library(tidyr); library(ggplot2)
df <- read.csv("Endutih2024v2.csv", fileEncoding = "latin1")

sexo <- df %>%
  mutate(InetHombres = InetTot - InetMujeres)

""",
  solution="""library(dplyr); library(tidyr); library(ggplot2)
df <- read.csv("Endutih2024v2.csv", fileEncoding = "latin1")

sexo <- df %>%
  mutate(Hombres = (InetTot - InetMujeres) / 1e6,
         Mujeres = -InetMujeres / 1e6) %>%
  select(Año, Mujeres, Hombres) %>%
  pivot_longer(-Año, names_to = "Sexo", values_to = "Usuarios")

p <- ggplot(sexo, aes(x = factor(Año), y = Usuarios, fill = Sexo)) +
  geom_col(width = 0.8) +
  coord_flip() +
  scale_y_continuous(labels = abs) +
  scale_fill_manual(values = c(Hombres = "lightblue", Mujeres = "lightgreen")) +
  labs(title = "Usuarios de internet por sexo, 2015-2024",
       x = "Año", y = "Millones de usuarios", fill = "Sexo") +
  theme_minimal()
p""",
  hints=["Niega a las mujeres: <code>Mujeres = -InetMujeres</code>.",
         "<code>coord_flip()</code> pone los años en el eje vertical.",
         "<code>scale_y_continuous(labels = abs)</code> quita el signo de las etiquetas."],
  checks=[
    ["exists('p') && inherits(p,'ggplot')", "p es una gráfica", "Guarda la gráfica en p"],
    [".has(p,'GeomCol') || .has(p,'GeomBar')", "Usa barras", "Usa geom_col()"],
    ["{ld <- ggplot2::layer_data(p); any(ld$ymin < 0) || any(ld$y < 0)}", "Un grupo va hacia valores negativos", "Pon a las mujeres en negativo"],
    ["{ld <- ggplot2::layer_data(p); length(unique(ld$fill)) == 2}", "Dos grupos con color", "Mapea fill = Sexo"],
    [".coord(p) == 'CoordFlip' || .map(p,'y') %in% c('factor(Año)','Año')", "Años en el eje vertical", "Usa coord_flip()"],
    ["{b <- ggplot2::ggplot_build(p); labs <- b$layout$panel_params[[1]]$x$get_labels(); if (.coord(p)=='CoordFlip') labs <- b$layout$panel_params[[1]]$y$get_labels(); !any(grepl('^-|e\\\\+', na.omit(labs)))}", "Etiquetas sin signo negativo ni notación científica", "Usa scale_y_continuous(labels = abs) y divide entre 1e6"],
    ["nchar(.lab(p,'title'))>0", "Tiene título", "Agrega título"]],
  rubric=["La leyenda dice Hombres/Mujeres", "Se ve la brecha entre ambos grupos"])

L(id="f5", block="geo", concept="c-geo-coropleta", level=1, exam="F#P5", final=True,
  title="Final P5 · Coropleta: penetración de internet por entidad",
  task="""<p>Lee <code>EndutihEntidad2024.csv</code> y el mapa <code>MapaMexico.geojson</code> (con <code>sf</code>). Une por <code>ENTIDAD</code>, calcula la penetración como <b>Internet / Poblacion × 100</b> (no Internet / Celular como en el examen), agrúpala en 5 clases con <code>cut()</code> y dibuja la coropleta con una paleta <b>secuencial</b> de ColorBrewer.</p>
<p>Guarda el objeto unido en <code>mapa</code> y la gráfica en <code>p</code>. La primera vez se instala <code>sf</code> (~15 s).</p>""",
  starter="""library(sf); library(dplyr); library(ggplot2)

df5 <- read.csv("EndutihEntidad2024.csv")
mxpolig <- st_read("MapaMexico.geojson", quiet = TRUE)

# mapa <- mxpolig %>% left_join(...) %>% mutate(...)

""",
  solution="""library(sf); library(dplyr); library(ggplot2)

df5 <- read.csv("EndutihEntidad2024.csv")
mxpolig <- st_read("MapaMexico.geojson", quiet = TRUE)

mapa <- mxpolig %>%
  left_join(df5, by = "ENTIDAD") %>%
  mutate(p_internet = Internet / Poblacion * 100,
         grupo = cut(p_internet, breaks = 5))

p <- ggplot(mapa) +
  geom_sf(aes(fill = grupo), color = "white", linewidth = 0.2) +
  scale_fill_brewer(palette = "Blues", name = "Usuarios de internet (%)") +
  labs(title = "Penetración de internet por entidad, 2024") +
  theme_void()
p""",
  hints=["El objeto sf va a la izquierda: <code>mxpolig %&gt;% left_join(df5, by = \"ENTIDAD\")</code>.",
         "<code>mutate(p_internet = Internet / Poblacion * 100, grupo = cut(p_internet, breaks = 5))</code>",
         "<code>scale_fill_brewer(palette = \"Blues\")</code> sirve para variables discretas como el resultado de cut()."],
  checks=[
    ["exists('mapa') && inherits(mapa,'sf')", "mapa es un objeto sf", "Une con el objeto sf a la izquierda del left_join"],
    ["'p_internet' %in% names(mapa) && max(mapa$p_internet, na.rm=TRUE) <= 100 && min(mapa$p_internet, na.rm=TRUE) > 1", "p_internet es un porcentaje sobre la población", "Calcula Internet / Poblacion * 100"],
    ["sum(is.na(mapa$p_internet)) == 0", "Los 32 estados se unieron (sin NA)", "Hay estados sin datos: revisa la llave del join"],
    ["exists('p') && inherits(p,'ggplot') && .has(p,'GeomSf')", "Coropleta con geom_sf", "Dibuja con geom_sf()"],
    ["grepl('Brewer|brewer|distiller|fermenter|viridis', .scale(p,'fill'), ignore.case=TRUE) || .scale(p,'fill') %in% c('ScaleDiscrete','ScaleContinuous')", "Usas una escala de relleno definida", "Usa scale_fill_brewer(palette = \"Blues\") u otra secuencial"],
    ["nchar(.lab(p,'title'))>0", "Tiene título", "Agrega título"]],
  rubric=["La leyenda tiene nombre y unidad", "Fondo limpio (theme_void o similar)", "Paleta secuencial (de claro a oscuro)"])

L(id="f6", block="inter", concept="c-int-shiny", level=1, exam="F#P6", final=True, mode="static",
  title="Final P6 · Cuadro de mando en Shiny",
  task="""<p>Escribe la app del examen: título «Cuadro de Mando ENDUTIH 2015–2024»; una primera fila con la gráfica de líneas (9 columnas) y un <code>selectInput("anio", …)</code> (3 columnas); una segunda fila con la gráfica por rango de edad y la de urbano/rural (6 + 6 columnas). Las dos gráficas de abajo deben <b>filtrar por <code>input$anio</code></b>.</p>
<p>Corrige el error del examen (columnas <code>InternetUrbano</code>/<code>InternetRural</code> que no existen: son <code>PenInetUrbano</code>/<code>PenInetRural</code>). Shiny no corre aquí: <b>Comprobar</b> revisa la estructura (ids, pares Output↔render, anchos que suman 12).</p>""",
  starter="""library(shiny); library(dplyr); library(tidyr); library(ggplot2)
df <- read.csv("Endutih2024v2.csv", fileEncoding = "latin1")

ui <- fluidPage(

)

server <- function(input, output) {

}

shinyApp(ui = ui, server = server)""",
  solution="""library(shiny); library(dplyr); library(tidyr); library(ggplot2)
df <- read.csv("Endutih2024v2.csv", fileEncoding = "latin1")
df_long <- df %>%
  mutate(across(c(Computadora, Celular, InetTot), ~ . / 1e6)) %>%
  pivot_longer(c(Computadora, Celular, InetTot), names_to = "Tecnología", values_to = "Millones")
orden <- c("De6a11", "De12a17", "De18a24", "De25a34", "De35a44", "De45a54", "De55a64")

ui <- fluidPage(
  titlePanel("Cuadro de Mando ENDUTIH 2015–2024"),
  fluidRow(
    column(9, plotOutput("grafica_lineas")),
    column(3, selectInput("anio", "Selecciona un año:",
                          choices = sort(unique(df$Año)), selected = 2024))
  ),
  fluidRow(
    column(6, plotOutput("grafica_edad")),
    column(6, plotOutput("grafica_urbano_rural"))
  )
)

server <- function(input, output) {
  datos_anio <- reactive({ df %>% filter(Año == input$anio) })

  output$grafica_lineas <- renderPlot({
    ggplot(df_long, aes(Año, Millones, color = Tecnología)) +
      geom_line(linewidth = 1.2) + geom_point(size = 2) +
      geom_vline(xintercept = as.numeric(input$anio), linetype = "dashed") +
      labs(title = "Usuarios por tecnología", x = "Año", y = "Millones de personas") +
      theme_minimal()
  })

  output$grafica_edad <- renderPlot({
    datos_anio() %>%
      select(all_of(orden)) %>%
      pivot_longer(everything(), names_to = "Rango", values_to = "Usuarios") %>%
      mutate(Rango = factor(Rango, levels = orden)) %>%
      ggplot(aes(Rango, Usuarios / 1e6)) +
      geom_col(fill = "lightblue") +
      labs(title = paste("Usuarios por rango de edad -", input$anio),
           x = "Rango de edad", y = "Millones") +
      theme_minimal()
  })

  output$grafica_urbano_rural <- renderPlot({
    d <- datos_anio()
    urbano_rural <- data.frame(Zona = c("Urbana", "Rural"),
                               Penetracion = c(d$PenInetUrbano, d$PenInetRural))
    ggplot(urbano_rural, aes(Zona, Penetracion, fill = Zona)) +
      geom_col() +
      scale_fill_manual(values = c(Urbana = "#1f77b4", Rural = "#ff7f0e")) +
      labs(title = paste("Penetración por zona -", input$anio), y = "%") +
      theme_minimal()
  })
}

shinyApp(ui = ui, server = server)""",
  hints=["Malla de 12 columnas: <code>fluidRow(column(9, plotOutput(\"grafica_lineas\")), column(3, selectInput(\"anio\", ...)))</code>.",
         "Cada <code>plotOutput(\"x\")</code> necesita un <code>output$x &lt;- renderPlot({ ... })</code> en el server.",
         "Filtra con <code>df %&gt;% filter(Año == input$anio)</code> dentro del render (o en un <code>reactive()</code>)."],
  checks=[
    {"re": r"fluidPage\s*\(", "ok": "Usa fluidPage", "bad": "La ui debe empezar con fluidPage(...)"},
    {"re": r"titlePanel\s*\(", "ok": "Tiene titlePanel", "bad": "Agrega titlePanel(\"Cuadro de Mando ...\")"},
    {"re": r"selectInput\s*\(\s*[\"']anio[\"']", "ok": "selectInput con id \"anio\"", "bad": "Falta selectInput(\"anio\", ...)"},
    {"pairs": True},
    {"cols12": True},
    {"re": r"input\$anio", "ok": "El server lee input$anio", "bad": "Las gráficas deben filtrar con input$anio"},
    {"re": r"server\s*<-\s*function\s*\(\s*input\s*,\s*output", "ok": "server(input, output)", "bad": "Define server <- function(input, output) { ... }"},
    {"re": r"shinyApp\s*\(", "ok": "Llama a shinyApp(ui, server)", "bad": "Falta shinyApp(ui = ui, server = server)"},
    {"re": r"InternetUrbano|InternetRural", "neg": True, "ok": "No usa las columnas inexistentes", "bad": "InternetUrbano/InternetRural no existen: usa PenInetUrbano/PenInetRural"},
    {"re": r"plotOutput\s*\([^)]*\)[\s\S]*plotOutput\s*\([^)]*\)[\s\S]*plotOutput", "ok": "Tres gráficas", "bad": "Debe haber tres plotOutput"}],
  rubric=["La gráfica de líneas marca o resalta el año elegido (coherencia)", "Las gráficas de abajo cambian el título con el año", "No hay más de 7 elementos en la pantalla"])

L(id="f7a", block="inter", concept="c-int-tableau", level=1, exam="F#P7", final=True,
  title="Final P7 · (Tableau en ggplot) Ventas por categoría de TV y por influencer",
  task="""<p>La pregunta 7 se hace en Tableau; aquí practicas la <b>misma lógica</b> en R con <code>VentasTV.csv</code>.</p>
<ol><li>Crea <code>Tvcat</code>: «Low» si TV &lt; 40, «Med» si TV &lt; 70, «High» si no (como un campo calculado), con los niveles en orden Low, Med, High. Grafica la <b>suma de ventas</b> por categoría en barras horizontales → <code>p1</code>.</li>
<li>Grafica la distribución de <code>Sales</code> por <code>Influencer</code> con <b>cajas</b> → <code>p2</code>.</li></ol>""",
  starter="""library(dplyr); library(ggplot2)
ventas <- read.csv("VentasTV.csv")
str(ventas)

ventas <- ventas %>%
  mutate(Tvcat = case_when(
    # ...
  ))

""",
  solution="""library(dplyr); library(ggplot2)
ventas <- read.csv("VentasTV.csv")

ventas <- ventas %>%
  mutate(Tvcat = case_when(TV < 40 ~ "Low", TV < 70 ~ "Med", TRUE ~ "High"),
         Tvcat = factor(Tvcat, levels = c("Low", "Med", "High")))

p1 <- ventas %>%
  group_by(Tvcat) %>% summarise(Ventas = sum(Sales)) %>%
  ggplot(aes(Tvcat, Ventas)) +
  geom_col(fill = "#4e79a7") +
  coord_flip() +
  labs(title = "Categoría de presupuesto TV vs ventas", x = "Presupuesto TV", y = "Ventas totales") +
  theme_minimal()

p2 <- ggplot(ventas, aes(Influencer, Sales)) +
  geom_boxplot(fill = "grey85") +
  labs(title = "Tipo de influencer vs ventas", x = "Influencer", y = "Ventas") +
  theme_minimal()

p1
p2""",
  hints=["<code>case_when(TV &lt; 40 ~ \"Low\", TV &lt; 70 ~ \"Med\", TRUE ~ \"High\")</code>",
         "Para la suma: <code>group_by(Tvcat) %&gt;% summarise(Ventas = sum(Sales))</code> y <code>geom_col()</code>.",
         "<code>ggplot(ventas, aes(Influencer, Sales)) + geom_boxplot()</code>"],
  checks=[
    ["'Tvcat' %in% names(ventas) && identical(levels(factor(ventas$Tvcat))[order(match(levels(factor(ventas$Tvcat)), c('Low','Med','High')))], c('Low','Med','High'))", "Tvcat tiene Low, Med y High", "Crea Tvcat con case_when"],
    ["'Tvcat' %in% names(ventas) && all(ventas$Tvcat[ventas$TV < 40] == 'Low') && all(ventas$Tvcat[ventas$TV >= 70] == 'High')", "Los cortes son correctos", "Low: TV < 40; Med: 40–69; High: ≥ 70"],
    ["exists('p1') && inherits(p1,'ggplot') && (.has(p1,'GeomCol') || .has(p1,'GeomBar'))", "p1 es de barras", "p1 debe ser una gráfica de barras"],
    ["abs(sum(ggplot2::layer_data(p1)$y %||% ggplot2::layer_data(p1)$x) - sum(ventas$Sales)) < 1", "p1 muestra la suma de ventas", "Las barras deben sumar las ventas (no contar filas)"],
    [".coord(p1) == 'CoordFlip' || .map(p1,'y') == 'Tvcat'", "Barras horizontales", "Usa coord_flip()"],
    ["exists('p2') && inherits(p2,'ggplot') && .has(p2,'GeomBoxplot')", "p2 es de cajas", "p2 debe usar geom_boxplot()"],
    [".map(p2,'x') == 'Influencer' || .map(p2,'y') == 'Influencer'", "Una caja por influencer", "Mapea Influencer a un eje"]],
  rubric=["Las categorías van en orden Low, Med, High", "Títulos como en el dashboard del examen"])

L(id="f7b", block="dist", concept="c-dist-hist", level=1, exam="F#P7", final=True,
  title="Final P7 · (Tableau en ggplot) Dispersión TV-ventas y residuales",
  task="""<p>Con <code>VentasTV.csv</code>:</p>
<ol><li>Dispersión de <b>Sales</b> (x) contra <b>TV</b> (y) con una recta de regresión lineal → <code>p1</code>.</li>
<li>Ajusta <code>modelo &lt;- lm(Sales ~ TV, data = ventas)</code>, guarda los residuales en <code>ventas$res</code> y haz su <b>histograma</b> con 40 casillas → <code>p2</code>. ¿Tiene forma de campana centrada en 0?</li></ol>""",
  starter="""library(dplyr); library(ggplot2)
ventas <- read.csv("VentasTV.csv")

""",
  solution="""library(dplyr); library(ggplot2)
ventas <- read.csv("VentasTV.csv")

p1 <- ggplot(ventas, aes(Sales, TV)) +
  geom_point(color = "#4e79a7", alpha = 0.6) +
  geom_smooth(method = "lm", se = FALSE, color = "red") +
  labs(title = "Relación entre presupuesto TV y ventas", x = "Ventas", y = "Presupuesto TV") +
  theme_minimal()

modelo <- lm(Sales ~ TV, data = ventas)
ventas$res <- residuals(modelo)

p2 <- ggplot(ventas, aes(res)) +
  geom_histogram(bins = 40, fill = "#4e79a7", color = "white") +
  labs(title = "Distribución de los residuales de la regresión lineal",
       x = "Residuo", y = "Frecuencia") +
  theme_minimal()

summary(modelo)$r.squared
p1
p2""",
  hints=["<code>geom_smooth(method = \"lm\", se = FALSE)</code> dibuja la recta.",
         "<code>ventas$res &lt;- residuals(modelo)</code>",
         "<code>geom_histogram(bins = 40)</code>"],
  checks=[
    ["exists('p1') && .has(p1,'GeomPoint') && .has(p1,'GeomSmooth')", "p1: puntos y recta", "p1 necesita geom_point() y geom_smooth()"],
    ["{m <- p1$layers[[which(.g(p1)=='GeomSmooth')[1]]]; identical(m$stat_params$method, 'lm') || identical(as.character(m$stat_params$method), 'lm')}", "La recta es lineal (lm)", "Usa geom_smooth(method = \"lm\")"],
    [".map(p1,'x') == 'Sales' && .map(p1,'y') == 'TV'", "Sales en x y TV en y", "Pon Sales en x y TV en y como en el examen"],
    ["exists('modelo') && inherits(modelo,'lm')", "Ajustaste el modelo lineal", "modelo <- lm(Sales ~ TV, data = ventas)"],
    ["'res' %in% names(ventas) && abs(mean(ventas$res)) < 1e-6", "ventas$res contiene los residuales", "ventas$res <- residuals(modelo)"],
    ["exists('p2') && .has(p2,'GeomBar') && any(.st(p2)=='StatBin')", "p2 es un histograma", "Usa geom_histogram()"],
    ["nrow(ggplot2::layer_data(p2)) == 40", "40 casillas", "Usa bins = 40"]],
  rubric=["Los residuales se ven centrados en 0 (modelo razonable)", "Notaste los 2 atípicos de la dispersión"])

# ------------------------------------------------------------------ PRIMER PARCIAL (práctico)
L(id="p1a", block="ggp", concept="c-ggp-dplyr", level=1, exam="P1-práctico 1",
  title="P1 · Media y mediana de subida y bajada en un comando",
  task="""<p>Lee <code>RegistrosQoS2.csv</code> en <code>qos</code>, revisa su estructura y obtén en <b>un solo comando</b> la media y la mediana de <code>Tasa.de.bajada</code> y <code>Tasa.de.subida</code>. Guarda ese resultado en <code>res</code>.</p>""",
  starter="""qos <- read.csv("RegistrosQoS2.csv")
str(qos)

res <-
res""",
  solution="""library(dplyr)
qos <- read.csv("RegistrosQoS2.csv")
str(qos)

res <- summary(qos[, c("Tasa.de.bajada", "Tasa.de.subida")])
res
# alternativa con dplyr:
qos %>% summarise(across(c(Tasa.de.bajada, Tasa.de.subida), list(media = mean, mediana = median)))""",
  hints=["<code>summary()</code> de dos columnas da media y mediana de ambas.",
         "Con dplyr: <code>summarise(across(c(...), list(media = mean, mediana = median)))</code>."],
  checks=[
    ["exists('qos') && nrow(qos) == 400", "qos leído (400 registros)", "Lee el archivo en qos"],
    ["exists('res')", "Existe res", "Guarda el resultado en res"],
    ["{t <- paste(capture.output(print(res)), collapse=' '); m <- format(round(mean(qos$Tasa.de.bajada),2)); grepl(substr(m,1,4), t, fixed=TRUE) || grepl(substr(format(mean(qos$Tasa.de.bajada)),1,4), t, fixed=TRUE)}", "res contiene la media de la bajada", "res debe incluir la media de Tasa.de.bajada"],
    ["{t <- paste(capture.output(print(res)), collapse=' '); grepl(substr(format(median(qos$Tasa.de.subida)),1,3), t, fixed=TRUE)}", "res contiene la mediana de la subida", "res debe incluir la mediana de Tasa.de.subida"]],
  rubric=["Revisaste str(): notaste los espacios en « LTE»"])

L(id="p1b", block="ggp", concept="c-ggp-barras", level=1, exam="P1-práctico 2",
  title="P1 · Barras horizontales ordenadas: bajada por tipo de red",
  task="""<p>Grafica la <b>tasa de bajada promedio</b> por <code>Tipo.de.Red</code> con barras <b>horizontales</b> (no columnas), ordenadas de mayor a menor (la mayor arriba). Quita los espacios de los nombres de tecnología. Guarda en <code>p</code>.</p>""",
  starter="""library(dplyr); library(ggplot2)
qos <- read.csv("RegistrosQoS2.csv")

""",
  solution="""library(dplyr); library(ggplot2)
qos <- read.csv("RegistrosQoS2.csv")

p <- qos %>%
  mutate(Tipo.de.Red = trimws(Tipo.de.Red)) %>%
  group_by(Tipo.de.Red) %>%
  summarise(bajada = mean(Tasa.de.bajada)) %>%
  ggplot(aes(x = reorder(Tipo.de.Red, bajada), y = bajada)) +
  geom_col(fill = "steelblue") +
  coord_flip() +
  labs(title = "Tasa de bajada promedio por tipo de red",
       x = "Tipo de red", y = "Tasa de bajada promedio (Mbps)") +
  theme_minimal()
p""",
  hints=["<code>mutate(Tipo.de.Red = trimws(Tipo.de.Red))</code> quita los espacios (strip.white no los quita si el campo viene entre comillas).",
         "<code>reorder(Tipo.de.Red, bajada)</code> ordena por el promedio.",
         "<code>coord_flip()</code> las vuelve horizontales."],
  checks=[
    ["exists('p') && (.has(p,'GeomCol') || .has(p,'GeomBar'))", "Gráfica de barras", "Guarda en p una gráfica de barras"],
    ["nrow(ggplot2::layer_data(p)) == 6", "Una barra por tecnología (6)", "Debe haber 6 barras: agrupa por Tipo.de.Red"],
    ["{ld <- ggplot2::layer_data(p); max(ld$y %||% 0, ld$x %||% 0) < 40}", "Las barras son promedios (no sumas)", "Grafica el promedio con summarise(mean(...))"],
    [".coord(p) == 'CoordFlip' || grepl('Tipo', .map(p,'y'))", "Barras horizontales", "Usa coord_flip()"],
    ["{ld <- ggplot2::layer_data(p); v <- ld$y; if (.coord(p)!='CoordFlip') v <- ld$x; !is.unsorted(ld$y[order(ld$x)]) || !is.unsorted(rev(ld$y[order(ld$x)]))}", "Ordenadas por valor", "Ordena con reorder()"],
    ["{b <- ggplot2::ggplot_build(p); l <- c(b$layout$panel_params[[1]]$x$get_labels(), b$layout$panel_params[[1]]$y$get_labels()); !any(grepl('^ ', na.omit(as.character(l))))}", "Sin espacios al inicio de los nombres", "Quita los espacios con trimws()"]],
  rubric=["Título y ejes con unidad"])

L(id="p1c", block="ggp", concept="c-ggp-barras", level=1, exam="P1-práctico 3",
  title="P1 · Tasa de pérdida promedio por dispositivo",
  task="""<p>Calcula en un segundo data frame <code>df2</code> la tasa de pérdida promedio por <code>Modelo</code> (columna <code>tasaPerdida</code>) y grafícala con barras ordenadas. Guarda en <code>p</code>.</p>""",
  starter="""library(dplyr); library(ggplot2)
qos <- read.csv("RegistrosQoS2.csv")

df2 <- qos %>% group_by(Modelo) %>% summarise_at(vars(Tasa.de.perdida), list(tasaPerdida = mean))

""",
  solution="""library(dplyr); library(ggplot2)
qos <- read.csv("RegistrosQoS2.csv")

df2 <- qos %>%
  group_by(Modelo) %>%
  summarise(tasaPerdida = mean(Tasa.de.perdida))

p <- ggplot(df2, aes(reorder(Modelo, tasaPerdida), tasaPerdida)) +
  geom_col(fill = "darkorange") +
  coord_flip() +
  labs(title = "Tasa de pérdida promedio por dispositivo",
       x = "Modelo", y = "Tasa de pérdida promedio (%)") +
  theme_minimal()
p""",
  hints=["<code>summarise(tasaPerdida = mean(Tasa.de.perdida))</code>", "Con el promedio ya calculado: <code>geom_col()</code>."],
  checks=[
    ["exists('df2') && all(c('Modelo','tasaPerdida') %in% names(df2)) && nrow(df2) == 6", "df2: 6 modelos con tasaPerdida", "df2 debe tener Modelo y tasaPerdida (6 filas)"],
    ["abs(mean(df2$tasaPerdida) - mean(tapply(qos$Tasa.de.perdida, qos$Modelo, mean))) < 1e-6", "Los promedios son correctos", "tasaPerdida = mean(Tasa.de.perdida) por Modelo"],
    ["exists('p') && (.has(p,'GeomCol') || (.has(p,'GeomBar') && any(.st(p)=='StatIdentity')))", "Barras con stat identity", "Usa geom_col() o stat = \"identity\""],
    ["grepl('reorder|fct_reorder', .map(p,'x')) || grepl('reorder|fct_reorder', .map(p,'y'))", "Ordenadas", "Ordena con reorder(Modelo, tasaPerdida)"]],
  rubric=["Eje con unidad"])

L(id="p1d", block="dist", concept="c-dist-box", level=1, exam="P1-práctico 4",
  title="P1 · Cajas del RTT solo para LTE, EV-DO y HSPA+",
  task="""<p>Grafica cajas y bigotes de <code>RTTAvg</code> <b>solo</b> para las tecnologías LTE, EV-DO y HSPA+. Cuidado: los nombres traen espacios al inicio. Guarda en <code>p</code>.</p>""",
  starter="""library(dplyr); library(ggplot2)
qos <- read.csv("RegistrosQoS2.csv")
unique(qos$Tipo.de.Red)

""",
  solution="""library(dplyr); library(ggplot2)
qos <- read.csv("RegistrosQoS2.csv")

p <- qos %>%
  mutate(Tipo.de.Red = trimws(Tipo.de.Red)) %>%
  filter(Tipo.de.Red %in% c("LTE", "EV-DO", "HSPA+")) %>%
  ggplot(aes(Tipo.de.Red, RTTAvg)) +
  geom_boxplot(fill = "lightblue") +
  labs(title = "Retardo de ida y vuelta promedio por tecnología",
       x = "Tecnología", y = "RTT promedio (ms)") +
  theme_minimal()
p""",
  hints=["<code>trimws()</code> quita los espacios.", "<code>filter(Tipo.de.Red %in% c(\"LTE\", \"EV-DO\", \"HSPA+\"))</code>"],
  checks=[
    ["exists('p') && .has(p,'GeomBoxplot')", "Gráfica de cajas", "Usa geom_boxplot()"],
    ["nrow(ggplot2::layer_data(p)) == 3", "Exactamente 3 cajas", "Filtra solo LTE, EV-DO y HSPA+ (¿quitaste los espacios?)"],
    [".map(p,'y') == 'RTTAvg' || .map(p,'x') == 'RTTAvg'", "Grafica RTTAvg", "La variable es RTTAvg"]],
  rubric=["Eje y con unidad (ms)", "Notaste qué tecnología tiene más atípicos"])

L(id="p1e", block="dist", concept="c-dist-radial", level=1, exam="P1-práctico 5",
  title="P1 · Pastel de participación de mercado con porcentajes",
  task="""<p>Haz una gráfica de <b>pastel</b> con la participación de mercado de cada <code>Operador</code> (proporción de registros) y muestra el <b>porcentaje</b> en cada rebanada. Guarda la tabla de porcentajes en <code>part</code> y la gráfica en <code>p</code>.</p>""",
  starter="""library(dplyr); library(ggplot2)
qos <- read.csv("RegistrosQoS2.csv")

part <- qos %>% count(Operador) %>% mutate(pct = ...)

""",
  solution="""library(dplyr); library(ggplot2)
qos <- read.csv("RegistrosQoS2.csv")

part <- qos %>%
  count(Operador) %>%
  mutate(pct = n / sum(n) * 100) %>%
  arrange(desc(pct))

p <- ggplot(part, aes(x = "", y = pct, fill = Operador)) +
  geom_col(width = 1, color = "white") +
  coord_polar(theta = "y", start = 0) +
  geom_text(aes(label = paste0(round(pct, 1), "%")),
            position = position_stack(vjust = 0.5)) +
  labs(title = "Participación de mercado por operador", fill = "Operador") +
  theme_void()
p""",
  hints=["<code>count(Operador) %&gt;% mutate(pct = n / sum(n) * 100)</code>",
         "Pastel = barra apilada + <code>coord_polar(theta = \"y\")</code>.",
         "Etiquetas: <code>geom_text(aes(label = paste0(round(pct), \"%\")), position = position_stack(vjust = 0.5))</code>"],
  checks=[
    ["exists('part') && 'pct' %in% names(part) && abs(sum(part$pct) - 100) < 0.01", "part tiene porcentajes que suman 100", "Calcula pct = n / sum(n) * 100"],
    ["exists('p') && .coord(p) == 'CoordPolar'", "Usa coordenadas polares", "Agrega coord_polar(theta = \"y\")"],
    ["identical(p$coordinates$theta, 'y')", "theta = \"y\" (pastel, no diana)", "Usa coord_polar(theta = \"y\")"],
    [".has(p,'GeomText') || .has(p,'GeomLabel')", "Muestra el porcentaje", "Agrega geom_text con el porcentaje"],
    ["length(unique(ggplot2::layer_data(p,1)$fill)) == 4", "Una rebanada por operador", "Mapea fill = Operador"]],
  rubric=["Sin ejes ni rejilla (theme_void)", "Porcentajes legibles dentro de cada rebanada"])

L(id="p1f", block="ggp", concept="c-ggp-lineas", level=1, exam="P1-práctico 6–8",
  title="P1 · Ley de Moore: escala log y regresión",
  task="""<p>Lee <code>EvolXtoresMoore.csv</code>. Haz una gráfica de puntos (azul) y líneas («steelblue») del número de transistores por año con <b>eje y logarítmico</b> con etiquetas como potencias de 10, una <b>recta de regresión lineal roja</b>, títulos apropiados y un fondo distinto al de omisión. Guarda en <code>p</code>.</p>""",
  starter="""library(ggplot2)
moore <- read.csv("EvolXtoresMoore.csv")
names(moore)

""",
  solution="""library(ggplot2)
moore <- read.csv("EvolXtoresMoore.csv")

p <- ggplot(moore, aes(year, Xtors)) +
  geom_line(color = "steelblue") +
  geom_point(color = "blue") +
  geom_smooth(method = "lm", se = FALSE, color = "red") +
  scale_y_log10(labels = scales::trans_format("log10", scales::math_format(10^.x))) +
  labs(title = "Ley de Moore: transistores por circuito integrado",
       x = "Año", y = "Número de transistores (escala logarítmica)") +
  theme_bw()
p""",
  hints=["<code>scale_y_log10(labels = scales::trans_format(\"log10\", scales::math_format(10^.x)))</code>",
         "<code>geom_smooth(method = \"lm\", se = FALSE, color = \"red\")</code>",
         "Fondo: <code>theme_bw()</code> o <code>theme_minimal()</code>."],
  checks=[
    ["exists('p') && .has(p,'GeomPoint') && .has(p,'GeomLine')", "Puntos y líneas", "Agrega geom_point() y geom_line()"],
    ["{ld <- ggplot2::layer_data(p, which(.g(p)=='GeomPoint')[1]); ld$colour[1] == 'blue'}", "Puntos azules", "geom_point(color = \"blue\")"],
    ["{ld <- ggplot2::layer_data(p, which(.g(p)=='GeomLine')[1]); ld$colour[1] == 'steelblue'}", "Línea steelblue", "geom_line(color = \"steelblue\")"],
    ["any(sapply(p$scales$scales, function(s) 'y' %in% s$aesthetics && !is.null(s$trans) && grepl('log', s$trans$name))) || any(sapply(p$scales$scales, function(s) 'y' %in% s$aesthetics && grepl('log', tryCatch(s$get_transformation()$name, error=function(e) ''))))", "Eje y logarítmico", "Usa scale_y_log10()"],
    ["{b <- ggplot2::ggplot_build(p); l <- b$layout$panel_params[[1]]$y$get_labels(); any(sapply(l, function(z) is.expression(z) || is.call(z))) || is.expression(l)}", "Etiquetas como potencias de 10", "Usa labels = scales::trans_format(\"log10\", scales::math_format(10^.x))"],
    ["{i <- which(.g(p)=='GeomSmooth')[1]; !is.na(i) && identical(p$layers[[i]]$stat_params$method, 'lm') && ggplot2::layer_data(p,i)$colour[1] == 'red'}", "Regresión lineal roja", "geom_smooth(method = \"lm\", color = \"red\")"],
    ["length(p$theme) > 0 && nchar(.lab(p,'title'))>0", "Título y fondo distinto", "Agrega título y un theme_*()"]],
  rubric=["El eje y aclara que es escala logarítmica"])

# ------------------------------------------------------------------ POR TEMA
L(id="t-hist", block="dist", concept="c-dist-hist", level=1,
  title="Histograma vs densidad (iris)",
  task="""<p>Con <code>iris</code> (viene en R), dibuja el histograma de <code>Sepal.Width</code> en <b>escala de densidad</b> con 12 casillas y encima la curva de densidad suavizada (<code>adjust = 1.5</code>), con una curva por especie usando facetas. Guarda en <code>p</code>.</p><p>Después cambia <code>bins</code> a 4 y a 40 y observa cómo cambia la historia.</p>""",
  starter="""library(ggplot2)
head(iris)

""",
  solution="""library(ggplot2)
p <- ggplot(iris, aes(Sepal.Width)) +
  geom_histogram(aes(y = after_stat(density)), bins = 12, fill = "grey80", color = "white") +
  geom_density(adjust = 1.5, color = "steelblue", linewidth = 1) +
  facet_wrap(~Species) +
  labs(title = "Ancho del sépalo por especie", x = "Ancho del sépalo (cm)", y = "Densidad") +
  theme_minimal()
p""",
  hints=["<code>geom_histogram(aes(y = after_stat(density)), bins = 12)</code>", "<code>geom_density(adjust = 1.5)</code>", "<code>facet_wrap(~Species)</code>"],
  checks=[
    ["exists('p') && .has(p,'GeomBar') && any(.st(p)=='StatBin')", "Tiene histograma", "Agrega geom_histogram()"],
    [".has(p,'GeomDensity')", "Tiene densidad", "Agrega geom_density()"],
    ["grepl('density', .map(p,'y')) || any(sapply(p$layers, function(l) grepl('density', paste(deparse(l$mapping$y), collapse=''))))", "Histograma en escala de densidad", "Usa aes(y = after_stat(density)) en el histograma"],
    ["inherits(p$facet, 'FacetWrap') || inherits(p$facet, 'FacetGrid')", "Facetas por especie", "Agrega facet_wrap(~Species)"],
    ["{i <- which(.g(p)=='GeomDensity')[1]; isTRUE(p$layers[[i]]$stat_params$adjust == 1.5)}", "adjust = 1.5", "Usa geom_density(adjust = 1.5)"]],
  rubric=["Comparaste bins = 4 vs 40"])

L(id="t-pos", block="ggp", concept="c-ggp-barras", level=1,
  title="stack, dodge y fill con porcentajes (mpg)",
  task="""<p>Con <code>mpg</code>, grafica cuántos autos hay por <code>class</code> separados por tracción (<code>drv</code>) en barras <b>apiladas al 100 %</b> con el porcentaje dentro de cada segmento, y las clases ordenadas por frecuencia. Guarda en <code>p</code>. Prueba también <code>"dodge"</code> y <code>"stack"</code>.</p>""",
  starter="""library(dplyr); library(ggplot2); library(forcats)

""",
  solution="""library(dplyr); library(ggplot2); library(forcats)
d <- mpg %>%
  count(class, drv) %>%
  group_by(class) %>%
  mutate(pct = n / sum(n) * 100) %>%
  ungroup() %>%
  mutate(class = fct_reorder(class, n, .fun = sum, .desc = TRUE))

p <- ggplot(d, aes(class, n, fill = drv)) +
  geom_col(position = "fill") +
  geom_text(aes(label = paste0(round(pct), "%")),
            position = position_fill(vjust = 0.5), color = "white", size = 3) +
  scale_y_continuous(labels = scales::percent) +
  scale_fill_brewer(palette = "Dark2", labels = c("4" = "4x4", f = "Delantera", r = "Trasera")) +
  labs(title = "Tipo de tracción por clase de vehículo", x = "Clase", y = "Proporción", fill = "Tracción") +
  theme_minimal()
p""",
  hints=["Calcula <code>pct</code> dentro de cada clase con <code>group_by(class)</code>.", "<code>geom_col(position = \"fill\")</code> + <code>geom_text(position = position_fill(vjust = 0.5))</code>", "Paleta cualitativa: <code>scale_fill_brewer(palette = \"Dark2\")</code>"],
  checks=[
    ["exists('p') && any(.pos(p) == 'PositionFill')", "Barras apiladas al 100 %", "Usa position = \"fill\""],
    [".has(p,'GeomText') || .has(p,'GeomLabel')", "Etiquetas de porcentaje", "Agrega geom_text con el porcentaje"],
    ["{i <- which(.g(p) %in% c('GeomText','GeomLabel'))[1]; class(p$layers[[i]]$position)[1] == 'PositionFill'}", "Etiquetas centradas en su segmento", "Usa position = position_fill(vjust = 0.5) en geom_text"],
    [".map(p,'fill') == 'drv'", "Color por tracción", "Mapea fill = drv"]],
  rubric=["Paleta cualitativa (categorías sin orden)", "La leyenda dice qué significa 4, f y r"])

L(id="t-heat", block="ggp", concept="c-ggp-area", level=2,
  title="Mapa de calor de correlaciones (mtcars)",
  task="""<p>Calcula la matriz de correlación de <code>mtcars</code>, pásala a formato largo (<code>Var1</code>, <code>Var2</code>, <code>valor</code>) y dibújala con <code>geom_tile</code> y una paleta <b>divergente</b> centrada en 0 (límites −1 a 1). Guarda en <code>p</code>.</p>""",
  starter="""library(dplyr); library(tidyr); library(ggplot2)
cm <- round(cor(mtcars), 2)

""",
  solution="""library(dplyr); library(tidyr); library(ggplot2)
cm <- round(cor(mtcars), 2)
largo <- as.data.frame(cm) %>%
  mutate(Var1 = rownames(cm)) %>%
  pivot_longer(-Var1, names_to = "Var2", values_to = "valor")

p <- ggplot(largo, aes(Var1, Var2, fill = valor)) +
  geom_tile(color = "white") +
  scale_fill_gradient2(low = "#b2182b", mid = "white", high = "#2166ac", midpoint = 0, limits = c(-1, 1)) +
  labs(title = "Correlaciones entre variables de mtcars", x = NULL, y = NULL, fill = "r") +
  theme_minimal() +
  theme(axis.text.x = element_text(angle = 45, hjust = 1))
p""",
  hints=["<code>as.data.frame(cm) %&gt;% mutate(Var1 = rownames(cm)) %&gt;% pivot_longer(-Var1, names_to = \"Var2\", values_to = \"valor\")</code>", "<code>scale_fill_gradient2(midpoint = 0, limits = c(-1, 1))</code>"],
  checks=[
    ["exists('p') && .has(p,'GeomTile')", "Usa geom_tile", "Dibuja con geom_tile()"],
    ["nrow(ggplot2::layer_data(p)) == 121", "11 × 11 celdas", "Pasa la matriz completa a formato largo (121 filas)"],
    ["{s <- p$scales$get_scales('fill'); cols <- s$palette(c(0, .5, 1)); L <- colSums(col2rgb(cols)); L[2] > L[1] && L[2] > L[3]}", "Escala divergente (centro claro)", "Usa scale_fill_gradient2(midpoint = 0) o una paleta divergente"],
    ["{s <- p$scales$get_scales('fill'); !is.null(s$limits) && all(s$limits == c(-1,1))}", "Límites −1 a 1", "Fija limits = c(-1, 1)"]],
  rubric=["Etiquetas del eje x legibles"])

L(id="t-red", block="red", concept="c-red-layout", level=1,
  title="Red de colaboración con igraph + ggraph",
  task="""<p>Con <code>NodosLadaFb.csv</code> y <code>AristasLadaFb.csv</code> crea un grafo dirigido <code>g</code>, guarda el grado total en <code>V(g)$grado</code> y la intermediación en <code>V(g)$inter</code>, y dibújalo con layout <code>"fr"</code>: tamaño = grado, color = departamento, etiquetas con el nombre. Guarda en <code>p</code>. ¿Quién es el puente con mayor intermediación?</p>""",
  starter="""library(igraph); library(ggraph)
nodos <- read.csv("NodosLadaFb.csv")
aristas <- read.csv("AristasLadaFb.csv")
head(nodos); head(aristas)

""",
  solution="""library(igraph); library(ggraph)
nodos <- read.csv("NodosLadaFb.csv")
aristas <- read.csv("AristasLadaFb.csv")

g <- graph_from_data_frame(aristas[, c("Source", "Target", "Weight")],
                           vertices = nodos, directed = TRUE)
V(g)$grado <- degree(g, mode = "all")
V(g)$inter <- betweenness(g)
V(g)$nombre[which.max(V(g)$inter)]

set.seed(1)
p <- ggraph(g, layout = "fr") +
  geom_edge_link(alpha = 0.3, arrow = arrow(length = unit(2, "mm")), end_cap = circle(3, "mm")) +
  geom_node_point(aes(size = grado, color = departamento)) +
  geom_node_text(aes(label = nombre), size = 3, repel = TRUE) +
  labs(title = "Red de colaboración entre investigadores", size = "Grado", color = "Departamento") +
  theme_void()
p""",
  hints=["<code>graph_from_data_frame(aristas[, c(\"Source\", \"Target\")], vertices = nodos, directed = TRUE)</code>",
         "<code>V(g)$grado &lt;- degree(g, mode = \"all\")</code>; <code>V(g)$inter &lt;- betweenness(g)</code>",
         "<code>ggraph(g, layout = \"fr\") + geom_edge_link() + geom_node_point(aes(size = grado, color = departamento))</code>"],
  checks=[
    ["exists('g') && inherits(g,'igraph') && igraph::is_directed(g)", "g es un grafo dirigido", "Crea g con directed = TRUE"],
    ["igraph::vcount(g) == nrow(nodos) && igraph::ecount(g) == nrow(aristas)", "Todos los nodos y aristas", "Usa vertices = nodos y todas las aristas"],
    ["all(igraph::V(g)$grado == igraph::degree(g, mode='all'))", "V(g)$grado es el grado total", "V(g)$grado <- degree(g, mode = \"all\")"],
    ["!is.null(igraph::V(g)$inter) && all(abs(igraph::V(g)$inter - igraph::betweenness(g)) < 1e-6)", "V(g)$inter es la intermediación", "V(g)$inter <- betweenness(g)"],
    ["exists('p') && inherits(p,'ggraph')", "p es un ggraph", "Dibuja con ggraph()"],
    ["any(grepl('GeomEdge', .g(p))) && any(.g(p) == 'GeomPoint')", "Enlaces y nodos", "Agrega geom_edge_link() y geom_node_point()"],
    [".map(p,'size') == 'grado' && .map(p,'colour') == 'departamento'", "Tamaño = grado, color = departamento", "aes(size = grado, color = departamento)"]],
  rubric=["Identificaste al nodo puente", "Recuerda: la posición del layout no codifica nada"])

L(id="t-tree", block="red", concept="c-red-arboles", level=1,
  title="Treemap con subgrupos (G20)",
  task="""<p>Con el dataset <code>G20</code> de <code>treemapify</code>, dibuja un treemap donde el área sea el PIB (<code>gdp_mil_usd</code>), el color el IDH (<code>hdi</code>), la etiqueta el país y los <b>subgrupos</b> la región (con borde y texto de subgrupo). Guarda en <code>p</code>.</p>""",
  starter="""library(ggplot2); library(treemapify)
head(G20)

""",
  solution="""library(ggplot2); library(treemapify)
p <- ggplot(G20, aes(area = gdp_mil_usd, fill = hdi, label = country, subgroup = region)) +
  geom_treemap() +
  geom_treemap_subgroup_border(color = "white") +
  geom_treemap_subgroup_text(place = "centre", grow = TRUE, alpha = 0.4, color = "black", min.size = 0) +
  geom_treemap_text(color = "white", place = "topleft", reflow = TRUE) +
  scale_fill_distiller(palette = "Greens", direction = 1) +
  labs(title = "PIB (área) e IDH (color) de los países del G20", fill = "IDH")
p""",
  hints=["<code>aes(area = gdp_mil_usd, fill = hdi, label = country, subgroup = region)</code>", "<code>geom_treemap() + geom_treemap_subgroup_border() + geom_treemap_subgroup_text() + geom_treemap_text()</code>"],
  checks=[
    ["exists('p') && any(grepl('Treemap', .g(p), ignore.case=TRUE))", "Usa geom_treemap", "Agrega geom_treemap()"],
    [".map(p,'area') == 'gdp_mil_usd' && .map(p,'fill') == 'hdi'", "Área = PIB y color = IDH", "aes(area = gdp_mil_usd, fill = hdi)"],
    [".map(p,'subgroup') == 'region'", "Subgrupos por región", "aes(subgroup = region)"],
    ["sum(grepl('Subgroup|subgroup', .g(p))) >= 1", "Borde o texto de subgrupo", "Agrega geom_treemap_subgroup_border() y _text()"]],
  rubric=["Paleta secuencial para el IDH", "Entiendes por qué solo las hojas son visibles"])

L(id="t-dendro", block="red", concept="c-red-arboles", level=2,
  title="Dendrograma e icicle de una jerarquía",
  task="""<p>Construye una jerarquía: raíz → 3 nodos intermedios → 4 hojas cada uno (como en la presentación). Crea el grafo <code>g</code> y dibuja un <b>dendrograma</b> con <code>geom_edge_diagonal()</code> y etiquetas solo en las hojas → <code>p1</code>. Luego un <b>icicle</b> con <code>layout = "partition"</code> → <code>p2</code>.</p>""",
  starter="""library(igraph); library(ggraph)
d1 <- data.frame(from = "raiz", to = paste0("intermedio", 1:3))
d2 <- data.frame(from = rep(d1$to, each = 4), to = paste0("hoja", 1:12))

""",
  solution="""library(igraph); library(ggraph)
d1 <- data.frame(from = "raiz", to = paste0("intermedio", 1:3))
d2 <- data.frame(from = rep(d1$to, each = 4), to = paste0("hoja", 1:12))
g <- graph_from_data_frame(rbind(d1, d2))

p1 <- ggraph(g, layout = "dendrogram") +
  geom_edge_diagonal() +
  geom_node_point() +
  geom_node_text(aes(label = name, filter = leaf), angle = 90, hjust = 1.1, size = 3) +
  theme_void()

p2 <- ggraph(g, layout = "partition") +
  geom_node_tile(aes(fill = depth)) +
  geom_node_text(aes(label = name), size = 2.5) +
  theme_void()
p1
p2""",
  hints=["<code>g &lt;- graph_from_data_frame(rbind(d1, d2))</code>", "<code>geom_node_text(aes(label = name, filter = leaf))</code>", "Icicle: <code>ggraph(g, layout = \"partition\") + geom_node_tile(aes(fill = depth))</code>"],
  checks=[
    ["exists('g') && igraph::vcount(g) == 16 && igraph::ecount(g) == 15", "g tiene 16 nodos y 15 enlaces (árbol)", "Une d1 y d2 con rbind y crea el grafo"],
    ["exists('p1') && inherits(p1,'ggraph') && any(grepl('EdgeDiagonal|EdgePath|GeomEdge', .g(p1)))", "p1 es un dendrograma con enlaces", "p1: ggraph(g, layout = \"dendrogram\") + geom_edge_diagonal()"],
    ["exists('p2') && any(grepl('Tile|Rect|Partition', .g(p2), ignore.case=TRUE))", "p2 es un icicle", "p2: layout = \"partition\" + geom_node_tile()"]],
  rubric=["Sabes cuál muestra nodos intermedios y cuál solo hojas"])

L(id="t-centro", block="geo", concept="c-geo-vector", level=2,
  title="Mapa con burbujas en los centroides",
  task="""<p>Une el mapa con <code>EndutihEntidad2024.csv</code>, dibuja los estados en gris claro y encima un círculo en el <b>centroide</b> de cada estado cuyo tamaño sea el número de usuarios de internet (en millones). Guarda los centroides en <code>cent</code> y la gráfica en <code>p</code>.</p>""",
  starter="""library(sf); library(dplyr); library(ggplot2)
mx <- st_read("MapaMexico.geojson", quiet = TRUE)
df5 <- read.csv("EndutihEntidad2024.csv")

""",
  solution="""library(sf); library(dplyr); library(ggplot2)
sf_use_s2(FALSE)
mx <- st_read("MapaMexico.geojson", quiet = TRUE)
df5 <- read.csv("EndutihEntidad2024.csv")

mapa <- mx %>% left_join(df5, by = "ENTIDAD")
cent <- st_centroid(mapa)

p <- ggplot() +
  geom_sf(data = mapa, fill = "grey92", color = "white") +
  geom_sf(data = cent, aes(size = Internet / 1e6), shape = 21,
          fill = "#E67E22", color = "white", alpha = 0.8) +
  scale_size_area(max_size = 14, name = "Usuarios (millones)") +
  labs(title = "Usuarios de internet por entidad, 2024") +
  theme_void()
p""",
  hints=["<code>cent &lt;- st_centroid(mapa)</code> (si da aviso, es normal con coordenadas geográficas)", "Dos capas: <code>geom_sf(data = mapa) + geom_sf(data = cent, aes(size = ...))</code>", "<code>scale_size_area()</code> hace el área proporcional al valor."],
  checks=[
    ["exists('cent') && inherits(cent,'sf') && all(sf::st_geometry_type(cent) == 'POINT') && nrow(cent) == 32", "32 centroides (puntos)", "cent <- st_centroid(mapa)"],
    ["exists('p') && sum(.g(p) == 'GeomSf') >= 2", "Dos capas geom_sf", "Dibuja el mapa y los centroides con dos geom_sf"],
    ["any(grepl('Internet', sapply(p$layers, function(l) if (is.null(l$mapping$size)) '' else rlang::as_label(l$mapping$size))))", "El tamaño codifica los usuarios de internet", "aes(size = Internet / 1e6) en la capa de centroides"]],
  rubric=["El tamaño es por área (scale_size_area o scale_size), no radio", "¿Por qué aquí sí se usa el conteo y no la tasa?"])

L(id="t-leaf", block="geo", concept="c-geo-leaflet", level=1, mode="static",
  title="Leaflet: sismos con círculos, popups y leyenda",
  task="""<p>Escribe (no corre aquí) un mapa Leaflet de sismos con un data frame <code>sismos</code> (columnas <code>lng</code>, <code>lat</code>, <code>mag</code>, <code>lugar</code>):</p>
<ul><li>Mapa base de <b>CartoDB</b> y vista centrada en México (lng −102, lat 23, zoom 5).</li><li>Filtra magnitud ≥ 6.</li><li><code>addCircles</code> con radio <code>sqrt(10^mag)</code> y color según una paleta <b>colorBin</b> de la magnitud.</li><li><b>popup</b> en HTML con lugar y magnitud; <b>label</b> con el lugar.</li><li>Leyenda.</li></ul>""",
  starter="""library(leaflet); library(dplyr)

fuertes <- sismos %>% filter(mag >= 6)

leaflet(fuertes) %>%
""",
  solution="""library(leaflet); library(dplyr)

fuertes <- sismos %>% filter(mag >= 6)
pal <- colorBin("YlOrRd", domain = fuertes$mag, bins = 4)

leaflet(fuertes) %>%
  addProviderTiles("CartoDB.Positron") %>%
  setView(lng = -102, lat = 23, zoom = 5) %>%
  addCircles(lng = ~lng, lat = ~lat,
             radius = ~sqrt(10^mag) * 1.5,
             color = ~pal(mag), fillOpacity = 0.4, weight = 1,
             popup = ~paste0("<strong>Lugar: </strong>", lugar, "<br>",
                             "<strong>Magnitud: </strong>", mag),
             label = ~lugar) %>%
  addLegend("bottomright", pal = pal, values = ~mag, title = "Magnitud")""",
  hints=["Se encadena con <code>%&gt;%</code>, no con <code>+</code>.", "<code>pal &lt;- colorBin(\"YlOrRd\", domain = fuertes$mag, bins = 4)</code> y <code>color = ~pal(mag)</code>.", "<code>addLegend(pal = pal, values = ~mag, title = \"Magnitud\")</code>"],
  checks=[
    {"re": r"addProviderTiles\s*\([^)]*CartoDB", "ok": "Mapa base CartoDB", "bad": "Usa addProviderTiles(\"CartoDB.Positron\") u otro de CartoDB"},
    {"re": r"setView\s*\(\s*(lng\s*=\s*)?-\s*10\d", "ok": "setView centrado en México", "bad": "setView(lng = -102, lat = 23, zoom = 5)"},
    {"re": r"filter\s*\(\s*mag\s*>=\s*6", "ok": "Filtra mag >= 6", "bad": "Filtra con filter(mag >= 6)"},
    {"re": r"addCircles\s*\(", "ok": "Usa addCircles", "bad": "Usa addCircles(...)"},
    {"re": r"sqrt\s*\(\s*10\s*\^\s*mag", "ok": "Radio sqrt(10^mag)", "bad": "El radio debe ser sqrt(10^mag) (la magnitud es logarítmica)"},
    {"re": r"colorBin\s*\(", "ok": "Paleta colorBin", "bad": "Crea la paleta con colorBin(...)"},
    {"re": r"popup\s*=", "ok": "Tiene popup", "bad": "Agrega popup = ~paste0(...)"},
    {"re": r"<strong>|<br>", "ok": "Popup con HTML", "bad": "Usa <strong> y <br> en el popup"},
    {"re": r"label\s*=", "ok": "Tiene label", "bad": "Agrega label = ~lugar"},
    {"re": r"addLegend\s*\(", "ok": "Tiene leyenda", "bad": "Agrega addLegend(pal = pal, values = ~mag)"},
    {"re": r"\)\s*\+\s*\n?\s*add", "neg": True, "ok": "Encadena con %>%", "bad": "En Leaflet se encadena con %>%, no con +"}],
  rubric=["Sabes por qué addCircles crece con el zoom y addCircleMarkers no"])

L(id="t-shiny", block="inter", concept="c-int-shiny", level=1, mode="static",
  title="Shiny: adivina la media (Galton) con sidebarLayout",
  task="""<p>Escribe la app de la presentación: <code>sidebarLayout</code> con un <code>sliderInput("mu", …)</code> de 62 a 74 (paso 0.05, valor 70) en el panel lateral, y en el principal un <code>plotOutput("histograma")</code> que muestre el histograma de alturas con una línea vertical roja en <code>input$mu</code> y el MSE en el título. Usa un data frame <code>galton</code> con columna <code>child</code>.</p>""",
  starter="""library(shiny); library(ggplot2)

ui <- fluidPage(

)

server <- function(input, output) {

}

shinyApp(ui, server)""",
  solution="""library(shiny); library(ggplot2)

ui <- fluidPage(
  titlePanel("Adivina la media"),
  sidebarLayout(
    sidebarPanel(
      sliderInput("mu", "Adivina la media de la altura de los niños",
                  min = 62, max = 74, value = 70, step = 0.05)
    ),
    mainPanel(
      plotOutput("histograma")
    )
  )
)

server <- function(input, output) {
  output$histograma <- renderPlot({
    mse <- mean((galton$child - input$mu)^2)
    ggplot(galton, aes(child)) +
      geom_histogram(binwidth = 1, fill = "lightblue", color = "white") +
      geom_vline(xintercept = input$mu, color = "red", linewidth = 1.5) +
      labs(title = paste("mu =", input$mu, " · MSE =", round(mse, 2)),
           x = "Altura del niño (pulgadas)", y = "Frecuencia")
  })
}

shinyApp(ui, server)""",
  hints=["<code>sidebarLayout(sidebarPanel(...), mainPanel(...))</code>", "<code>sliderInput(\"mu\", \"Etiqueta\", min = 62, max = 74, value = 70, step = 0.05)</code>", "En el server: <code>output$histograma &lt;- renderPlot({ ... input$mu ... })</code>"],
  checks=[
    {"re": r"sidebarLayout\s*\(", "ok": "Usa sidebarLayout", "bad": "Usa sidebarLayout(sidebarPanel(), mainPanel())"},
    {"re": r"sidebarPanel\s*\([\s\S]*sliderInput\s*\(\s*[\"']mu[\"']", "ok": "Slider \"mu\" en el panel lateral", "bad": "Pon sliderInput(\"mu\", ...) dentro de sidebarPanel"},
    {"re": r"min\s*=\s*62[\s\S]*max\s*=\s*74|62\s*,\s*74", "ok": "Rango 62–74", "bad": "min = 62, max = 74"},
    {"re": r"step\s*=\s*0?\.05", "ok": "Paso 0.05", "bad": "step = 0.05"},
    {"pairs": True},
    {"re": r"input\$mu", "ok": "Lee input$mu", "bad": "Usa input$mu en el render"},
    {"re": r"geom_vline|abline|lines\s*\(", "ok": "Dibuja la línea de mu", "bad": "Agrega geom_vline(xintercept = input$mu)"},
    {"re": r"mean\s*\(\s*\(\s*galton\$child\s*-\s*input\$mu\s*\)\s*\^\s*2", "ok": "Calcula el MSE", "bad": "MSE = mean((galton$child - input$mu)^2)"}],
  rubric=["Entiendes qué se re-ejecuta al mover el slider"])

L(id="t-shiny2", block="inter", concept="c-int-shiny", level=2, mode="static",
  title="Shiny: reactive() compartido y tabla",
  task="""<p>App con <code>selectInput("red", …)</code> de las tecnologías de <code>qos</code>; un <code>reactive()</code> llamado <code>datos</code> que filtre <code>qos</code> por la red elegida; una <b>gráfica</b> de cajas del RTT por operador (<code>plotOutput</code>) y una <b>tabla</b> con el promedio de bajada por operador (<code>tableOutput</code>), ambas usando <code>datos()</code>. Layout con <code>fluidRow</code> 4 + 8.</p>""",
  starter="""library(shiny); library(dplyr); library(ggplot2)
qos <- read.csv("RegistrosQoS2.csv") %>% mutate(Tipo.de.Red = trimws(Tipo.de.Red))

ui <- fluidPage(

)

server <- function(input, output) {

}

shinyApp(ui, server)""",
  solution="""library(shiny); library(dplyr); library(ggplot2)
qos <- read.csv("RegistrosQoS2.csv") %>% mutate(Tipo.de.Red = trimws(Tipo.de.Red))

ui <- fluidPage(
  titlePanel("Calidad de servicio por tecnología"),
  fluidRow(
    column(4,
      selectInput("red", "Tecnología:", choices = sort(unique(qos$Tipo.de.Red))),
      tableOutput("tabla")
    ),
    column(8, plotOutput("cajas"))
  )
)

server <- function(input, output) {
  datos <- reactive({
    qos %>% filter(Tipo.de.Red == input$red)
  })
  output$cajas <- renderPlot({
    ggplot(datos(), aes(Operador, RTTAvg)) + geom_boxplot() +
      labs(title = paste("RTT por operador -", input$red), y = "RTT (ms)")
  })
  output$tabla <- renderTable({
    datos() %>% group_by(Operador) %>% summarise(bajada = mean(Tasa.de.bajada))
  })
}

shinyApp(ui, server)""",
  hints=["<code>datos &lt;- reactive({ qos %&gt;% filter(Tipo.de.Red == input$red) })</code>", "Se usa con paréntesis: <code>datos()</code>.", "<code>tableOutput(\"tabla\")</code> ↔ <code>output$tabla &lt;- renderTable({ ... })</code>"],
  checks=[
    {"re": r"selectInput\s*\(\s*[\"']red[\"']", "ok": "selectInput \"red\"", "bad": "Agrega selectInput(\"red\", ...)"},
    {"re": r"datos\s*<-\s*reactive\s*\(", "ok": "datos es reactive()", "bad": "Define datos <- reactive({ ... })"},
    {"re": r"datos\s*\(\s*\)[\s\S]*datos\s*\(\s*\)", "ok": "Ambas salidas usan datos()", "bad": "Usa datos() (con paréntesis) en las dos salidas"},
    {"re": r"tableOutput\s*\(", "ok": "Tiene tableOutput", "bad": "Agrega tableOutput(\"tabla\")"},
    {"pairs": True},
    {"cols12": True}],
  rubric=["Sabes por qué reactive evita filtrar dos veces"])

for l in LABS:
    l.setdefault("mode", "r"); l.setdefault("final", False); l.setdefault("exam", None); l.setdefault("rubric", [])
