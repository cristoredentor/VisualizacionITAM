# Banco de preguntas. src="examen": tomada o adaptada de un examen real (P1, P3, final).
import html, json
B = []
_n = {}
def code(s): return "<pre class='code'>" + html.escape(s.strip("\n")) + "</pre>"
def Q(block, concept, typ, q, level=1, src="slides", diag=False, **k):
    _n[block] = _n.get(block, 0) + 1
    d = dict(id=f"{block}-{_n[block]:03d}", block=block, concept=concept, level=level, src=src, diag=diag, type=typ, q=q)
    d.update(k); B.append(d)

# =====================================================================  FUNDAMENTOS
F = "fund"
Q(F,"c-fund-datos","mcq","El NSS identifica de manera única a un trabajador; sus dígitos 3–4 indican el año de alta y 5–6 el año de nacimiento. ¿Cómo debe considerarse el NSS?",
  src="examen", diag=True, options=["Categórica (nominal): es un identificador; no tiene sentido ordenarlo ni promediarlo","Cuantitativa: está formado por dígitos y se puede sumar","Ordinal: los dígitos de año permiten ordenar a los trabajadores","Cuantitativa discreta, porque solo toma valores enteros"], answer=0,
  expl="El NSS completo solo identifica (igual/distinto). Que contenga un año no lo vuelve ordenado: el año extraído aparte sí sería ordenado, pero el NSS como variable es categórico (P1#1).")
Q(F,"c-fund-datos","mcq","¿Qué clase de objeto son las variables categóricas en R?", src="examen", diag=True,
  options=["factor","categorical","string","dummy"], answer=0, expl="En R los categóricos son factor (con ordered = TRUE para ordinales). P1#2.")
Q(F,"c-fund-datos","match","Relaciona cada atributo con su tipo de dato.", pairs=[["Prioridad «1-Urge … 5-Baja»","Ordinal"],["Tipo de contenedor (bolsa, caja, paquete)","Categórico"],["Margen de base 0.55","Cuantitativo"],["Código postal","Categórico (aunque sea número)"],["Talla S, M, L, XL","Ordinal (se ordena pero no se resta)"]],
  expl="La pregunta clave es qué operaciones tienen sentido: igualdad (categórico), orden (ordinal), aritmética (cuantitativo).")
Q(F,"c-fund-datos","tf","En un dataset tabular, cada columna es un ítem y cada fila un atributo.", answer=False,
  expl="Al revés: cada fila es un ítem (entidad: paciente, auto, ciudad) y cada columna un atributo (variable o dimensión).")
Q(F,"c-fund-datos","fill","En R, para que un año numérico se trate como categoría en la leyenda (un color por año) se usa la función ____(yr).", answer=["as.factor","factor"],
  expl="as.factor(yr) convierte el número en factor; así scale_color_discrete asigna un color distinto por año (práctica de tornados).")
Q(F,"c-fund-datos","mcq","¿Qué distingue a una tabla multidimensional de una tabla plana?", level=2,
  options=["Tiene llaves múltiples: el valor de una celda depende de la combinación de varias llaves","Tiene más de 100 columnas","Sus atributos son todos cuantitativos","No tiene semántica asociada"], answer=0,
  expl="Tabla plana: un ítem por fila, una llave (puede ser implícita). Multidimensional: llaves múltiples, cada celda es una asociación de esas llaves (p. ej. país × año → valor).")

Q(F,"c-fund-marcas","open","En una gráfica de burbujas con PIB per cápita (x), esperanza de vida (y) y población (tamaño) de varios países, ¿qué marcadores y qué canales se usan? ¿Para qué?",
  src="examen", rubric=["Un solo marcador: el punto/círculo por país","Posición horizontal y vertical para PIB y esperanza de vida (cuantitativos)","La posición es el canal más preciso: muestra la relación/correlación","Tamaño (área) para la población, menos preciso: órdenes de magnitud","(Si hay color por continente: tonalidad = identidad para un categórico)"],
  model="El marcador es el punto (un círculo por país). Los canales son: posición horizontal (PIB per cápita), posición vertical (esperanza de vida) —el canal más preciso, que permite ver la relación entre ambas— y tamaño o área del círculo (población), un canal de magnitud menos preciso que solo permite comparar órdenes de magnitud. Si el color indicara continente, sería un canal de identidad (tonalidad) para una variable categórica.")
Q(F,"c-fund-marcas","mcq","En una gráfica de pastel, ¿cuál es el marcador y cuál el canal principal?", options=["Marcador: área; canal: ángulo","Marcador: línea; canal: longitud","Marcador: punto; canal: posición","Marcador: área; canal: tonalidad"], answer=0,
  expl="Cada rebanada es un área y su valor se codifica con el ángulo (y el área), canales con baja precisión.")
Q(F,"c-fund-marcas","multi","¿Cuáles son canales de identidad (adecuados para categorías)?", options=["Tonalidad","Forma","Región espacial","Longitud","Saturación"], answer=[0,1,2],
  expl="Identidad: región espacial, tonalidad, movimiento, forma. Longitud y saturación son canales de magnitud (ordenados).")
Q(F,"c-fund-marcas","mcq","En un treemap, los hijos se dibujan dentro del rectángulo del padre. ¿Qué tipo de marcador de enlace es ese?", options=["Contención","Conexión","Posición alineada","Glifo"], answer=0,
  expl="Los enlaces se marcan por conexión (líneas, nodo-enlace) o por contención (áreas anidadas, como el treemap).")
Q(F,"c-fund-marcas","tf","En ggplot, geom_point(aes(size = poblacion)) hace que el radio del círculo sea proporcional a la población.", level=2, answer=False,
  expl="scale_size() (la escala por defecto) hace proporcional el ÁREA; para el radio existe scale_radius(). Lo correcto perceptualmente es el área.")
Q(F,"c-fund-marcas","mcq","En una gráfica de barras apiladas por clase de vehículo (x) y tracción (color), ¿qué marcador se usa?", level=2,
  options=["Un glifo: un objeto compuesto por varios marcadores (los segmentos)","Un punto","Una línea por categoría","Un área polar"], answer=0,
  expl="La barra apilada es un glifo: la longitud total codifica el total y cada segmento una parte; solo el primero está alineado.")

Q(F,"c-fund-expr","open","Explica brevemente expresividad y efectividad en la codificación visual. Da un ejemplo de codificación expresiva pero no efectiva y justifícalo.", src="examen", diag=True,
  rubric=["Expresividad: el canal muestra toda y solo la información del atributo (ordenado se ve ordenado, categórico no insinúa orden)","Efectividad: la importancia del atributo coincide con la precisión/prominencia del canal","Menciona el ranking (posición > longitud > ángulo > área > color)","Ejemplo válido (área de círculos, saturación, pastel con muchas rebanadas) para un dato cuantitativo importante","Justifica: el canal es de magnitud (expresivo) pero se percibe mal (Stevens / juicios relativos)"],
  model="Expresividad: la codificación debe mostrar toda la información de los atributos y solo esa; los datos ordenados deben percibirse ordenados y los categóricos no deben sugerir un orden. Efectividad: el atributo más importante debe ir en el canal que se percibe con mayor precisión (posición > longitud > ángulo > área > luminosidad). Ejemplo: representar el PIB de 10 países con círculos cuya área es proporcional al PIB. Es expresivo (el área es un canal de magnitud y conserva el orden) pero no efectivo: el área se subestima (ley de Stevens) y comparamos mal tamaños; unas barras ordenadas comunican lo mismo con más precisión.")
Q(F,"c-fund-expr","mcq","«La tonalidad depende de la longitud de onda, que es un número; por tanto debería poder codificar magnitudes.» ¿Qué opinas?", src="examen", diag=True,
  options=["Es incorrecta: percibimos valores relativos, no absolutos, y la percepción depende del contexto","Es correcta pero solo para los tres colores primarios (tres valores ordinales)","Es correcta pero inútil: poca gente asocia una tonalidad a su longitud de onda","Es incorrecta: la tonalidad depende de la magnitud del estímulo y del número de conos excitados"], answer=0,
  expl="La tonalidad no tiene un orden perceptual: no vemos «más» o «menos» verde. El sistema perceptual hace juicios relativos y el color depende del contexto (P1#7).")
Q(F,"c-fund-expr","order","Ordena los canales de magnitud del MÁS al MENOS preciso (ranking de Munzner).", steps=["Posición en una escala común (alineada)","Posición en escala no alineada","Longitud","Ángulo / inclinación","Área","Luminosidad / saturación","Volumen"],
  expl="Posición primero tanto para magnitud como para identidad. Área y volumen se subestiman (Stevens).")
Q(F,"c-fund-expr","match","Relaciona cada criterio de efectividad con su definición.", pairs=[["Exactitud","Qué tan preciso es el juicio de la diferencia entre ítems"],["Discriminación","Cuántos niveles (bins) distintos podemos percibir con el canal"],["Separabilidad","Qué tanto un canal interfiere con otro usado al mismo tiempo"],["Resaltado (pop-out)","Qué tan rápido destaca un ítem distinto, a nivel pre-atentivo"]],
  expl="Los cuatro criterios de la lámina 39. Ejemplo de mala separabilidad: ancho + alto (se integran).")
Q(F,"c-fund-expr","mcq","Un mapa de partidos políticos usa una paleta de azul claro a azul oscuro para 5 partidos distintos. ¿Qué principio viola?", level=1,
  options=["Expresividad: un canal ordenado (luminosidad) insinúa un orden que los datos categóricos no tienen","Efectividad: la luminosidad es demasiado precisa","Separabilidad: dos canales interfieren","Ninguno: la luminosidad es buena para categorías"], answer=0,
  expl="Datos categóricos → canal de identidad (tonalidad). Una secuencia claro→oscuro sugiere «más» y «menos».")
Q(F,"c-fund-expr","mcq","¿Qué par de canales es el MÁS separable (casi no interfieren)?", options=["Posición + tonalidad","Ancho + alto","Rojo + verde","Tamaño + forma de un glifo pequeño"], answer=0,
  expl="Posición y tonalidad son completamente separables; ancho + alto y rojo + verde se integran (se perciben como uno).")
Q(F,"c-fund-expr","tf","Según el curso, la efectividad de un canal es determinista: hay una fórmula que da el mejor canal para cualquier público.", answer=False,
  expl="No hay fórmula: depende de la madurez analítica, la habilidad perceptual, los gustos y el contexto del público.")

Q(F,"c-fund-percep","mcq","¿Cuántos elementos visuales retiene aproximadamente la memoria de trabajo?", options=["4 o 5 bloques, unos segundos","Uno solo, menos de 250 ms","Entre 20 y 30, varios minutos","Ilimitados mientras se mire la gráfica"], answer=0,
  expl="La memoria de trabajo opera en bloques de 4–5 elementos, es temporal y limitada → evita saturar la imagen (y ≤ 7 widgets en un cuadro de mando).")
Q(F,"c-fund-percep","fill","El procesamiento pre-atentivo identifica diferencias de color, forma o movimiento en menos de ____ milisegundos.", answer=["250"],
  expl="< 250 ms, en paralelo y sin esfuerzo, si la diferencia está en un solo canal.")
Q(F,"c-fund-percep","mcq","Según la ley de potencia de Stevens (S = I^N), ¿qué canal percibimos casi linealmente?", options=["Longitud","Área","Volumen","Luminosidad"], answer=0,
  expl="Longitud N≈1. Área y volumen tienen N<1: un cuadrado 4 veces mayor en área se percibe menos de 4 veces mayor.")
Q(F,"c-fund-percep","mcq","¿Qué demuestra el cuarteto de Anscombe?", options=["Cuatro datasets con la misma media, desviación, correlación y recta pueden ser totalmente distintos: hay que graficar","Que la correlación implica causalidad","Que los histogramas dependen del número de bins","Que las gráficas 3D son engañosas"], answer=0,
  expl="Mismas estadísticas (r = 0.82, y = 0.5x + 3) y distribuciones completamente diferentes al graficarlas.")
Q(F,"c-fund-percep","tf","La ley de Weber implica que comparar dos longitudes es más fácil si se miden contra un marco o escala común.", level=2, answer=True,
  expl="La diferencia perceptible es proporcional al estímulo de fondo: rectángulos rellenos 1:9 son difíciles; contra un marco común (la parte blanca 1:2) es fácil.")

Q(F,"c-fund-color","mcq","¿Qué paleta es más apropiada para la desviación de la temperatura respecto a un promedio histórico?", src="examen", diag=True,
  options=["Divergente","Secuencial","Cualitativa","Estándar"], answer=0, expl="Valores por encima y por debajo de un punto medio → divergente con color neutro al centro (P1#4).")
Q(F,"c-fund-color","match","Relaciona cada dato con la paleta adecuada.", pairs=[["Tasa de alfabetización por estado","Secuencial"],["Partido ganador por estado","Cualitativa"],["Cambio % de ventas vs año anterior (±)","Divergente"],["Densidad de población (raster)","Secuencial continua"]],
  expl="Orden/cantidad → secuencial; categorías → cualitativa; desviación de un centro → divergente.")
Q(F,"c-fund-color","multi","¿Qué recomienda el curso sobre el uso del color?", options=["Considerar que ~10 % de hombres y ~1 % de mujeres tienen algún tipo de daltonismo","Para categorías, entre 6 y 12 tonalidades como máximo","Los puntos y líneas deben ser más intensos que las barras grandes","Usar tonalidad para datos ordenados en mapas de calor","Usar colores muy contrastantes en las letras"], answer=[0,1,2],
  expl="Para ordenados se usa saturación/luminosidad, no tonalidad; y se deben evitar letras con colores muy contrastantes.")
Q(F,"c-fund-color","mcq","Tienes una variable continua p_internet y escribes ggplot(mapa) + geom_sf(aes(fill = p_internet)) + scale_fill_brewer(palette = 'Blues'). ¿Qué pasa?", level=1,
  options=["Error: scale_fill_brewer es para variables discretas; usa scale_fill_distiller o agrupa con cut()","Funciona y crea 9 clases automáticamente","Funciona pero con paleta cualitativa","Dibuja el mapa en gris sin error"], answer=0,
  expl="Brewer discreto vs distiller (continuo) vs fermenter (continuo en clases). En el final se usó cut() antes de brewer.")
Q(F,"c-fund-color","fill","En ggplot, una escala de relleno continua divergente centrada en cero se hace con scale_fill_____(midpoint = 0).", answer=["gradient2"],
  expl="scale_fill_gradient2(low, mid, high, midpoint = 0).")

Q(F,"c-fund-reco","multi","¿Por qué se desaconsejan las gráficas en 3D? (selecciona todas las correctas)", src="examen", diag=True,
  options=["Puede haber ocultamiento entre los elementos visuales","Es mucho más difícil estimar magnitudes que en 2D","Ocupan mucho espacio; la proporción data-ink es baja","Requieren mucho poder de procesamiento para desplegarlas"], answer=[0,1,2],
  expl="El cómputo no es la razón (P1#6). Percibimos en «2.05D»: la profundidad se juzga muy mal.")
Q(F,"c-fund-reco","mcq","¿Cuál es el mantra de Shneiderman?", options=["Overview first, zoom and filter, then details on demand","Less is more, then add color","Function follows form","Show the data, then the model"], answer=0,
  expl="Vista general → acercar y filtrar → detalles bajo demanda (+ relate, history, extract).")
Q(F,"c-fund-reco","tf","En una gráfica de barras que compara magnitudes, el eje vertical siempre debe empezar en cero.", answer=True,
  expl="La longitud de la barra es el valor: si el eje no empieza en cero, las diferencias se exageran. Excepción razonable: escalas log para crecimiento exponencial, rotuladas.")
Q(F,"c-fund-reco","mcq","La ley de Moore muestra transistores de 2,300 (1971) a miles de millones (2011). ¿Qué decisión de escala es la adecuada?", options=["Eje y logarítmico con etiquetas en potencias de 10","Eje y lineal empezando en 2,300","Eje y lineal truncado en el último decenio","Gráfica de pastel por década"], answer=0,
  expl="El crecimiento es exponencial: en log se vuelve recta y todos los puntos son visibles. No es mentir si se rotula.")
Q(F,"c-fund-reco","order","Si una gráfica muestra varias categorías, ¿en qué orden de preferencia deben distinguirse según el curso?", steps=["Posición 2D","Color","Forma","Patrón"],
  expl="Comentarios finales de «Recomendaciones»: posición 2D → color → forma → patrón.")
Q(F,"c-fund-reco","mcq","¿Qué significa maximizar la data-ink ratio?", options=["Reducir la tinta que no representa datos: fondos, rejillas fuertes, bordes y adornos","Usar más colores para que cada dato resalte","Agregar etiquetas a todos los puntos","Aumentar el grosor de todas las líneas"], answer=0,
  expl="Tufte: minimizar la non-data ink. En ggplot, theme_minimal() / theme_bw() en vez del fondo gris.")
Q(F,"c-fund-reco","multi","¿Cuáles son los cuatro principios centrales de Stephen Few?", level=2, options=["Se basan en buenos datos","Llaman la atención","Representan los datos con precisión","Muestran la cantidad adecuada de información","Usan siempre interactividad"], answer=[0,1,2,3],
  expl="«No se trata de simplificar sino de clarificar.» La interactividad no es un principio.")

Q(F,"c-fund-mentir","mcq","Entre países, a más cigarros por persona, mayor esperanza de vida. ¿Cuál es la lectura correcta?", options=["Hay una variable de confusión (el ingreso); al desagregar la relación puede invertirse (paradoja de amalgamación)","Fumar aumenta la esperanza de vida","La correlación es falsa porque los datos están mal","Hay que usar escala logarítmica"], answer=0,
  expl="Correlación ≠ causalidad, y lo que ocurre a un nivel de agregación no necesariamente ocurre a nivel individual.")
Q(F,"c-fund-mentir","tf","Una coropleta de usuarios de internet en números absolutos por estado es adecuada para comparar la penetración entre estados.", answer=False,
  expl="Los estados más poblados siempre «ganan». Hay que normalizar: usuarios / población.")
Q(F,"c-fund-mentir","mcq","¿Qué máxima de Grice se viola al incluir en una gráfica datos que no se pueden respaldar con evidencia?", level=2, options=["Calidad","Cantidad","Relevancia","Forma"], answer=0,
  expl="Calidad: no comuniques lo que crees falso o para lo cual te falta evidencia.")

# =====================================================================  GGPLOT
G = "ggp"
Q(G,"c-ggp-gramatica","match","Relaciona cada componente de ggplot2 con lo que controla.", diag=True, pairs=[["geom","El marcador que se dibuja (punto, línea, barra)"],["stat","La transformación de los datos antes de dibujar (count, bin, boxplot)"],["scale","El mapeo de valores de datos a valores visuales, con ejes y leyendas"],["coord","El sistema de coordenadas (cartesiano, flip, polar, sf)"],["facet","La división en subgráficas por una variable"],["theme","Fuentes, fondo, rejilla: lo que no es dato"]],
  expl="Capa = geom + stat + position; encima van scales, coord, facets y theme.")
Q(G,"c-ggp-gramatica","mcq","¿Qué produce este código?", stem=code('ggplot(mpg, aes(displ, hwy)) +\n  geom_point(aes(color = "blue"))'),
  options=["Puntos de un color rojizo y una leyenda con la categoría «blue»","Puntos azules sin leyenda","Un error porque color no es una estética","Puntos azules con leyenda «blue»"], answer=0,
  expl="Dentro de aes() «blue» es un valor de datos (una categoría constante); ggplot le asigna el primer color de la paleta y crea leyenda. La constante va fuera: geom_point(color = 'blue').")
Q(G,"c-ggp-gramatica","fill","Por omisión, geom_bar() usa el stat ____ (cuenta cuántas filas hay de cada valor de x).", answer=["count","stat_count"],
  expl="geom_bar → stat_count; geom_histogram → stat_bin; geom_boxplot → stat_boxplot; geom_col / stat='identity' → usa y tal cual.")
Q(G,"c-ggp-gramatica","mcq","¿Qué hace position_jitter(width = 0.3, height = 0) en un geom_point con x = cut (categórico)?", options=["Desplaza horizontalmente al azar ±0.3 los puntos para que no se encimen, sin cambiar y","Agrupa los puntos en barras","Suaviza los puntos con una curva","Cambia el tamaño de los puntos según su densidad"], answer=0,
  expl="Es el ejemplo de diamonds: dispersa horizontalmente, pero con tantos datos sigue habiendo densidad; luego se añade un boxplot.")
Q(G,"c-ggp-gramatica","mcq","¿Qué diferencia hay entre facet_wrap(~cut) y facet_grid(clarity ~ cut)?", options=["wrap hace una fila de paneles que se «envuelve» por una variable; grid hace una malla filas × columnas con dos variables","Son idénticos","grid solo funciona con variables cuantitativas","wrap cambia el sistema de coordenadas"], answer=0,
  expl="facet_grid(filas ~ columnas). En la presentación: renglones = claridad, columnas = corte.")
Q(G,"c-ggp-gramatica","tf","En ggplot2 el + que une capas puede ir al principio de la línea siguiente.", answer=False,
  expl="R termina la expresión al final de la línea si está completa: el + debe ir al final de la línea anterior.")
Q(G,"c-ggp-gramatica","order","Ordena (Parsons) el código para un diagrama de dispersión con recta de regresión y tema limpio.", steps=["ggplot(mtcars, aes(x = wt, y = mpg)) +","  geom_point(size = 2) +","  geom_smooth(method = \"lm\", se = FALSE) +","  labs(title = \"Peso vs rendimiento\", x = \"Peso\", y = \"Millas por galón\") +","  theme_minimal()"],
  expl="Primero datos y mapeo, luego capas, luego etiquetas y tema. La última línea no lleva +.")

Q(G,"c-ggp-dplyr","mcq","¿Qué hace este código del examen final?", src="examen", stem=code('df_millones <- df %>%\n  mutate(across(c(Computadora, Celular, InetTot), ~ . / 1e6))'),
  options=["Divide entre un millón las tres columnas, conservando sus nombres","Crea tres columnas nuevas llamadas across1, across2, across3","Filtra las filas con más de un millón","Calcula el promedio de las tres columnas"], answer=0,
  expl="across aplica la misma función (lambda ~ . / 1e6) a varias columnas dentro de mutate; reemplaza los valores.")
Q(G,"c-ggp-dplyr","mcq","Tienes Año, Computadora, Celular e InetTot (formato ancho). ¿Por qué se necesita pivot_longer para la gráfica de líneas por tecnología?", diag=True,
  options=["ggplot mapea columnas a canales: hace falta UNA columna con el nombre de la tecnología para mapearla a color","Porque ggplot no acepta más de 3 columnas","Para ordenar los años","Para convertir los valores a millones"], answer=0,
  expl="En formato largo, la columna Tecnología se mapea a color y la leyenda sale sola.")
Q(G,"c-ggp-dplyr","fill","Completa: pivot_longer(cols = c(Computadora, Celular, InetTot), names_to = \"Tecnología\", ____ = \"Millones\")", answer=["values_to"],
  expl="names_to recibe los nombres de las columnas; values_to recibe sus valores.")
Q(G,"c-ggp-dplyr","order","Ordena (Parsons) el pipeline que obtiene la tasa de pérdida promedio por modelo, de mayor a menor.", steps=["df2 <- qos %>%","  group_by(Modelo) %>%","  summarise(tasaPerdida = mean(Tasa.de.perdida)) %>%","  arrange(desc(tasaPerdida))"],
  expl="Agrupar → resumir (una fila por grupo) → ordenar.")
Q(G,"c-ggp-dplyr","mcq","¿Cuántas filas tiene rangos_largo?", src="examen", stem=code('rangos_edad <- df %>%\n  filter(Año == 2024) %>%\n  select(De6a11, De12a17, De18a24, De25a34, De35a44, De45a54, De55a64)\nrangos_largo <- pivot_longer(rangos_edad, cols = everything(),\n                             names_to = "Rango_de_edad", values_to = "Penetracion")'),
  options=["7","1","14","70"], answer=0, expl="Una fila (2024) × 7 columnas → 7 filas en formato largo (una por rango).")
Q(G,"c-ggp-dplyr","mcq","En el Shiny del final, el panel urbano/rural mostró «arguments imply differing number of rows: 2, 0». ¿Causa más probable?", src="examen",
  stem=code('urbano_rural <- data.frame(\n  Zona = c("Urbana", "Rural"),\n  Penetracion = c(df_filtrado$InternetUrbano, df_filtrado$InternetRural))'),
  options=["Las columnas InternetUrbano/InternetRural no existen (son PenInetUrbano/PenInetRural): devuelven NULL y Penetracion queda de longitud 0","El filtro por año dejó dos filas","Falta library(shiny)","data.frame no acepta texto con acentos"], answer=0,
  expl="df$columna_inexistente es NULL; c(NULL, NULL) tiene longitud 0, y Zona tiene 2 → error. Revisa names(df).")
Q(G,"c-ggp-dplyr","tf","read.csv convierte el encabezado «Tasa de bajada» en el nombre de columna Tasa.de.bajada.", answer=True,
  expl="check.names = TRUE (por defecto) aplica make.names: los espacios se vuelven puntos.")
Q(G,"c-ggp-dplyr","mcq","qos$Tipo.de.Red contiene \" LTE\" (con espacio inicial). ¿Qué devuelve filter(qos, Tipo.de.Red == \"LTE\")?", options=["Cero filas: hay que usar trimws() primero","Todas las filas de LTE","Un error de tipo","Las filas de LTE y HSPA+"], answer=0,
  expl="\" LTE\" ≠ \"LTE\". Por eso el examen advertía de los espacios. trimws() los quita.")
Q(G,"c-ggp-dplyr","mcq","¿Qué hace bind_rows(mujeres, hombres) en la pregunta 4 del final?", src="examen", options=["Apila las filas de los dos data frames (mismas columnas) en uno solo","Une por una llave común","Suma las columnas de ambos","Calcula la diferencia entre ambos"], answer=0,
  expl="bind_rows apila; left_join une por llave. Equivale a haber hecho pivot_longer de las dos columnas.")
Q(G,"c-ggp-dplyr","fill","Para unir el mapa (sf) con un data frame de datos por la columna ENTIDAD se usa mapa <- mxpolig %>% ____(df5, by = \"ENTIDAD\").", answer=["left_join"],
  expl="left_join conserva todas las geometrías del mapa (y su clase sf) y agrega las columnas de df5.")

Q(G,"c-ggp-lineas","mcq","¿Qué hace geom_smooth() sin argumentos sobre un diagrama de dispersión?", options=["Ajusta una curva suave (loess o gam) con banda de confianza, no una recta","Ajusta una recta de mínimos cuadrados sin banda","Une los puntos en orden","Dibuja la media de y"], answer=0,
  expl="Para la recta de regresión: method = 'lm'; se = FALSE quita la banda.")
Q(G,"c-ggp-lineas","fill","Para mostrar el eje y en escala logarítmica base 10 se agrega + scale_y_____().", answer=["log10"],
  expl="scale_y_log10(labels = scales::trans_format('log10', scales::math_format(10^.x))) da etiquetas como 10^5.")
Q(G,"c-ggp-lineas","tf","Una gráfica de líneas es adecuada para comparar el puntaje PISA de 10 países (eje x: país).", answer=False, src="examen",
  expl="Una línea sugiere tendencia/continuidad que no existe entre categorías. Para países → barras agrupadas (P1#8).")
Q(G,"c-ggp-lineas","mcq","En escala logarítmica, ¿cómo se ve un crecimiento exponencial como la ley de Moore?", options=["Como una recta","Como una parábola","Como una curva que se aplana","Como una recta horizontal"], answer=0,
  expl="log(a·b^t) = log a + t·log b: lineal en t. La pendiente es la tasa de crecimiento.")
Q(G,"c-ggp-lineas","mcq","¿Qué estética agrega un tercer atributo cuantitativo a un diagrama de dispersión para hacerlo de burbujas?", options=["size","shape","linetype","group"], answer=0,
  expl="aes(wt, mpg, size = disp) + scale_size(range = c(1, 10)). Shape y linetype son para categorías.")
Q(G,"c-ggp-lineas","mcq","geom_line() con x = factor(Año) no dibuja nada y avisa «each group consists of only one observation». ¿Solución?", level=2,
  options=["Agregar aes(group = 1) (o usar Año numérico)","Cambiar a geom_bar","Agregar coord_flip()","Usar position = 'dodge'"], answer=0,
  expl="Con x discreto, ggplot agrupa por cada valor; group = 1 indica que todos los puntos forman una sola línea.")

Q(G,"c-ggp-barras","mcq","Tienes df con scouts y ventas. ¿Qué dibuja ggplot(df, aes(x = scouts)) + geom_bar()?", diag=True, options=["Todas las barras de altura 1: cuenta cuántas veces aparece cada scout","Las ventas de cada scout","Un histograma de ventas","Un error"], answer=0,
  expl="geom_bar cuenta filas. Para usar las ventas: aes(scouts, ventas) + geom_bar(stat = 'identity') o geom_col().")
Q(G,"c-ggp-barras","match","Relaciona cada position de geom_bar con el resultado.", pairs=[["\"stack\"","Barras apiladas (por omisión): total y partes"],["\"dodge\"","Barras agrupadas lado a lado: comparar subgrupos"],["\"fill\"","Apiladas normalizadas al 100 %: partes de un todo"],["position_jitter()","Dispersa puntos al azar para evitar encimarlos"]],
  expl="Lámina 21 de «Tipos de gráficas básicas».")
Q(G,"c-ggp-barras","mcq","Queremos mostrar resultados PISA de matemáticas y lectura para 10 países. ¿Qué gráfica es recomendable?", src="examen", diag=True,
  options=["Barras agrupadas: un grupo por país, una barra por prueba","Dos pasteles, uno por prueba","Dispersión: en cada eje una prueba y en la intersección el país","Líneas: países en x, puntaje en y, una línea por prueba"], answer=0,
  expl="Posición/longitud alineadas permiten comparar entre países y entre pruebas (P1#8).")
Q(G,"c-ggp-barras","mcq","¿Qué hace aes(x = fct_infreq(class)) en una gráfica de barras?", options=["Ordena las categorías de la más frecuente a la menos frecuente","Elimina las categorías poco frecuentes","Convierte class a número","Invierte el eje"], answer=0,
  expl="forcats::fct_infreq reordena los niveles por frecuencia. Para ordenar por otra variable: reorder(x, y) o fct_reorder.")
Q(G,"c-ggp-barras","mcq","En la pregunta 3 del final, las barras quedaron en orden De12a17, De18a24, …, De55a64, De6a11. ¿Por qué y cómo se corrige?", src="examen",
  options=["El texto se ordena alfabéticamente («1» < «6»); se fija el orden con factor(x, levels = c('De6a11', 'De12a17', …))","Porque geom_bar ordena por valor; se corrige con stat = 'identity'","Porque faltó coord_flip()","Porque pivot_longer desordena las filas; se corrige con arrange()"], answer=0,
  expl="El rango de edad es ordinal: hay que declararlo como factor con niveles en orden. arrange() no cambia el orden del eje.")
Q(G,"c-ggp-barras","tf","En barras apiladas se pueden comparar con precisión todos los segmentos entre barras.", answer=False,
  expl="Solo el primer segmento (el de la base) está alineado; los demás tienen bases distintas → comparaciones relativas.")
Q(G,"c-ggp-barras","fill","Completa para barras con un valor ya calculado: ggplot(df2, aes(Modelo, tasaPerdida)) + geom_____()", answer=["col"],
  expl="geom_col() = geom_bar(stat = 'identity').")
Q(G,"c-ggp-barras","mcq","¿Cuándo conviene barras horizontales en lugar de columnas verticales?", options=["Cuando hay muchas categorías o etiquetas largas","Cuando los valores son negativos","Cuando el eje es temporal","Nunca: siempre son mejores las verticales"], answer=0,
  expl="Pocos ítems: columnas; muchos: barras horizontales (más legibles y ordenables). El práctico P1 pedía «barras, no columnas».")
Q(G,"c-ggp-barras","mcq","¿Qué hace este código?", stem=code('ggplot(mtcars, aes(x = cyl, fill = factor(am))) +\n  geom_bar(position = "fill") +\n  stat_count(geom = "text", aes(label = paste(round(after_stat(count)/sum(after_stat(count))*100), "%")),\n             position = position_fill(vjust = 0.5), colour = "white")'), level=2,
  options=["Barras apiladas al 100 % con el porcentaje de cada segmento respecto al TOTAL del dataset","Barras apiladas al 100 % con el porcentaje respecto a cada barra","Barras agrupadas con conteos","Un pastel"], answer=0,
  expl="count/sum(count) usa el total de todas las filas; para % dentro de cada barra hay que calcularlo con group_by(cyl) antes (lámina 24).")

Q(G,"c-ggp-area","mcq","En la pregunta 2 del final se apilaron PenInetUrbano y PenInetRural con geom_area. ¿Qué problema tiene?", src="examen",
  options=["Apilar dos porcentajes crea un total sin sentido (el eje llega a ~150); conviene position = 'identity' con transparencia o líneas","Ninguno: las áreas apiladas son ideales para porcentajes de grupos distintos","geom_area no acepta fill","El eje x debería ser categórico"], answer=0,
  expl="Las áreas apiladas muestran partes que suman un total. Urbano y rural son tasas de poblaciones distintas: no se suman.")
Q(G,"c-ggp-area","mcq","¿Qué necesita un mapa de calor con geom_tile?", options=["Datos en formato largo: dos columnas-llave (fila, columna) y una de valor para fill","Una sola columna numérica","Datos en formato ancho con una columna por variable","Coordenadas geográficas"], answer=0,
  expl="melt() o pivot_longer: (variable, auto, valor). Si las variables tienen escalas distintas, reescalar 0–1.")
Q(G,"c-ggp-area","tf","El streamgraph es excelente para leer con precisión los valores de categorías pequeñas.", answer=False,
  expl="Tiene problemas de legibilidad, sobre todo en categorías proporcionalmente pequeñas; sirve para ver patrones y tendencias de muchas categorías.")
Q(G,"c-ggp-area","match","Relaciona número de llaves y valores con la gráfica base (Munzner).", pairs=[["0 llaves, 2 valores","Dispersión"],["1 llave, 1 valor","Barras"],["2 llaves, 1 valor","Mapa de calor"],["n llaves, n valores","Matriz de dispersión (SPLOM)"]],
  expl="La organización espacial domina el mapa mental del dataset.")
Q(G,"c-ggp-area","mcq","¿Qué compara una gráfica de pendientes (slope chart)?", level=2, options=["El valor de cada ítem en dos instantes de tiempo; el dato derivado es el cambio","La distribución de una variable","La composición de un total","La correlación entre muchas variables"], answer=0,
  expl="Dos cuantitativas (t1, t2) + un cualitativo. No hay geom nativo: CGPfunctions::newggslopegraph.")

Q(G,"c-ggp-elegir","match","¿Qué visualización es más apropiada para cada historia?", src="examen", diag=True, pairs=[["Evolución en el tiempo de una variable","Gráfica de líneas"],["Valores de una variable con 10 categorías","Gráfica de barras"],["Distribución de datos y detectar atípicos","Gráfica de caja (o violín)"],["Relación entre tres variables cuantitativas","Dispersión con burbujas"]],
  expl="P1#9. El histograma muestra la forma, pero la caja marca explícitamente los atípicos.")
Q(G,"c-ggp-elegir","mcq","Quieres mostrar la participación de mercado de 4 operadores en un reporte impreso donde importa comparar con precisión. ¿Qué es mejor?", options=["Barras ordenadas (o una barra apilada al 100 %)","Pastel 3D","Radar","Dispersión"], answer=0,
  expl="Partes de un todo: la barra al 100 % o barras ordenadas usan longitud alineada; el pastel usa ángulo.")
Q(G,"c-ggp-elegir","mcq","¿Qué gráfica para ver si el RTT tiene distribución bimodal en cada tecnología?", options=["Violín por tecnología","Caja por tecnología","Barras del promedio","Pastel"], answer=0,
  expl="La caja oculta la forma; el violín agrega la densidad y muestra dos «panzas».")

# =====================================================================  DISTRIBUCIONES
D = "dist"
Q(D,"c-dist-hist","mcq","¿Qué parámetro existe en geom_histogram pero no en geom_bar?", diag=True, options=["binwidth / bins","fill","position","alpha"], answer=0,
  expl="El histograma agrupa una variable continua en casillas cuyo ancho o número se controla.")
Q(D,"c-dist-hist","tf","La forma de un histograma puede cambiar dramáticamente con el ancho de las casillas.", answer=True,
  expl="Con 4 bins puede ocultarse una distribución bimodal; con demasiados, todo es ruido.")
Q(D,"c-dist-hist","mcq","¿Por qué la gráfica de densidad es más precisa que el histograma para determinar la forma?", options=["Porque no depende del número de bins: suaviza con kernels (promedios ponderados)","Porque muestra las cuentas exactas","Porque no tiene parámetros","Porque usa barras más angostas"], answer=0,
  expl="Kernel smoothing; se aproxima a la función de densidad de probabilidad. El parámetro adjust controla el suavizado.")
Q(D,"c-dist-hist","fill","Para superponer una densidad a un histograma, el histograma debe ir en escala de densidad: geom_histogram(aes(y = after_stat(____)))", answer=["density"],
  expl="Antes se escribía ..density... Así ambas capas comparten escala.")
Q(D,"c-dist-hist","mcq","En el dashboard del final se graficó el histograma de residuales de lm(Sales ~ TV). ¿Qué indicaría una campana simétrica centrada en 0?", src="examen",
  options=["Los errores parecen normales y sin sesgo: el modelo lineal es razonable","Que TV no explica las ventas","Que hay muchos atípicos","Que la relación es exponencial"], answer=0,
  expl="Residuo = observado − ajustado. Centrado en 0 y simétrico es lo esperado en una buena regresión lineal.")
Q(D,"c-dist-hist","mcq","Una variable categórica (manufacturer) con geom_histogram() sin más da error. ¿Qué se usa?", options=["geom_bar() (o geom_histogram(stat = 'count'))","geom_histogram(bins = 15)","geom_density()","geom_boxplot()"], answer=0,
  expl="Las categorías no se pueden dividir en intervalos: se cuentan con stat_count.")

Q(D,"c-dist-box","mcq","En una gráfica de caja, ¿hasta dónde llegan los bigotes?", diag=True, options=["Hasta el último dato dentro de 1.5 × IQR desde los bordes de la caja","Hasta el mínimo y el máximo de los datos","Hasta ±2 desviaciones estándar","Hasta los percentiles 5 y 95"], answer=0,
  expl="Lo que queda fuera de 1.5·IQR se marca como atípico.")
Q(D,"c-dist-box","fill","Si Q1 = 40 y Q3 = 60, un dato es atípico por arriba si es mayor que ____.", answer=["90"],
  expl="IQR = 20; Q3 + 1.5·20 = 90.")
Q(D,"c-dist-box","tf","Un dataset normal y uno bimodal pueden generar la misma gráfica de caja.", answer=True,
  expl="Por eso existe el violín: añade la densidad (KDE) girada a cada lado.")
Q(D,"c-dist-box","mcq","¿Qué hace varwidth = TRUE en geom_boxplot?", options=["Hace el ancho de cada caja proporcional al número de observaciones","Varía el color según la mediana","Muestra los puntos atípicos","Hace las cajas horizontales"], answer=0,
  expl="Así la caja comunica también cuántos datos tiene cada grupo.")
Q(D,"c-dist-box","order","Ordena (Parsons) el código del práctico P1: cajas del RTT solo para LTE, EV-DO y HSPA+.", src="examen", steps=["qos %>%","  mutate(Tipo.de.Red = trimws(Tipo.de.Red)) %>%","  filter(Tipo.de.Red %in% c(\"LTE\", \"EV-DO\", \"HSPA+\")) %>%","  ggplot(aes(Tipo.de.Red, RTTAvg)) +","  geom_boxplot()"],
  expl="Primero quitar espacios, luego filtrar, luego graficar. Si filtras antes de trimws, no queda nada.")
Q(D,"c-dist-box","mcq","¿Qué línea marca la mediana en la caja?", options=["La línea interior de la caja","El borde superior","El extremo del bigote superior","El punto aislado"], answer=0,
  expl="Bordes: Q1 y Q3; línea central: mediana.")

Q(D,"c-dist-radial","mcq","¿Qué código produce una gráfica de pastel en ggplot?", diag=True,
  options=["ggplot(df, aes(x = '', y = pct, fill = grupo)) + geom_col(width = 1) + coord_polar(theta = 'y')","ggplot(df, aes(grupo, pct)) + geom_pie()","ggplot(df, aes(grupo, pct)) + geom_col() + coord_polar()","ggplot(df, aes(pct)) + geom_histogram() + coord_polar(theta = 'x')"], answer=0,
  expl="Una sola barra apilada (x constante) proyectada en polares con theta = 'y'. geom_pie no existe; coord_polar() sobre barras normales da un Coxcomb.")
Q(D,"c-dist-radial","multi","¿Qué recomendaciones da el curso para una gráfica de pastel?", options=["Pocas rebanadas (más de 10 seguro es demasiado)","Solo para partes de un todo (suman 100 %)","Iniciar a las 12:00 y ordenar los valores","Valores razonablemente distintos para comparar","Usarla para comparar magnitudes entre países"], answer=[0,1,2,3],
  expl="Para comparar magnitudes las barras son mejores.")
Q(D,"c-dist-radial","mcq","¿Por qué el Coxcomb (Nightingale) es engañoso?", options=["Codifica una longitud en un área: el crecimiento no es lineal y lo exterior parece proporcionalmente mayor","Porque usa colores cualitativos","Porque no tiene eje radial","Porque solo admite 3 categorías"], answer=0,
  expl="Mejor una gráfica de barras.")
Q(D,"c-dist-radial","tf","Una gráfica de radar es razonable cuando los datos son cíclicos (por ejemplo, meses del año).", answer=True,
  expl="Fuera de eso conviene evitarlas: muchos ejes = muchos problemas, y las áreas rellenas sugieren información inexistente.")
Q(D,"c-dist-radial","mcq","¿Qué pasa con ggplot(df, aes(x = '', fill = clase)) + geom_bar(width = 1) + coord_polar()?", level=2,
  options=["Se obtiene una diana (anillos concéntricos), no un pastel: falta theta = 'y'","Se obtiene el pastel correcto","Error: falta y","Barras radiales"], answer=0,
  expl="coord_polar() por omisión usa theta = 'x'; el pastel necesita mapear el ángulo a y.")
Q(D,"c-dist-radial","fill","Para poner el porcentaje en medio de cada rebanada: geom_text(aes(label = paste0(round(pct), '%')), position = position_stack(____ = 0.5))", answer=["vjust"],
  expl="vjust = 0.5 centra la etiqueta en su segmento apilado.")

Q(D,"c-dist-piramide","mcq","En la pirámide del final, ¿para qué se hizo Genero = -Genero en las mujeres?", src="examen", options=["Para que sus barras vayan hacia la izquierda del cero y queden enfrentadas a las de los hombres","Para restar mujeres a hombres","Para ordenar los años","Para cambiar el color"], answer=0,
  expl="Barras divergentes: un grupo negativo, otro positivo, con base común en 0.")
Q(D,"c-dist-piramide","mcq","El eje de la pirámide del final mostraba «−5.0e+07 … 5.0e+07». ¿Cómo se mejora?", src="examen", options=["Dividir entre 1e6 y usar scale_y_continuous(labels = abs)","Usar coord_polar()","Quitar el eje","Usar escala logarítmica"], answer=0,
  expl="labels = abs quita el signo; en millones desaparece la notación científica.")
Q(D,"c-dist-piramide","tf","En la pirámide, coord_flip() pone los años en el eje vertical.", answer=True,
  expl="Intercambia x e y: las barras quedan horizontales como en una pirámide poblacional.")

# =====================================================================  REDES
R = "red"
Q(R,"c-red-props","mcq","En una red dirigida, el nodo A recibe 3 enlaces y emite 2. ¿Cuál es su grado total?", diag=True, options=["5 (indegree 3 + outdegree 2)","3","2","6"], answer=0,
  expl="degree = indegree + outdegree.")
Q(R,"c-red-props","match","Relaciona cada centralidad con lo que mide.", diag=True, pairs=[["De grado","Proporción de nodos conectados directamente (hubs, influencers)"],["Cercanía (closeness)","Qué tan cerca está de todos los demás (distancia mínima promedio)"],["Intermediación (betweenness)","Cuántos caminos más cortos pasan por el nodo (puentes)"],["Eigenvector","Importancia por estar conectado con nodos importantes"]],
  expl="Lámina 32 de «Gráficas para redes».")
Q(R,"c-red-props","mcq","Un investigador tiene solo 2 enlaces, pero es el único que conecta al departamento de Ciberseguridad con el de IA. ¿Qué centralidad será alta?", options=["Intermediación","Grado","Eigenvector","Ninguna"], answer=0,
  expl="Todos los caminos más cortos entre los dos grupos pasan por él: es un puente.")
Q(R,"c-red-props","fill","La máxima excentricidad de un grafo es su ____.", answer=["diametro","diámetro"],
  expl="Excentricidad: distancia máxima de un nodo a los demás. Máxima = diámetro; mínima = radio.")
Q(R,"c-red-props","mcq","¿Qué mide la densidad de una red?", options=["Enlaces existentes entre enlaces posibles","Número de nodos por componente","Distancia promedio","Número de comunidades"], answer=0,
  expl="Intensidad de interconexión. Índice beta (conectividad) = e/n.")
Q(R,"c-red-props","tf","Un ejemplo de enlace NO dirigido es «A le dio un regalo a B».", answer=False,
  expl="Regalar tiene dirección (A → B). No dirigidos: coautores, hermanos, amigos.")
Q(R,"c-red-props","fill","En igraph, el número de enlaces que llegan a cada nodo: degree(g, mode = \"____\")", answer=["in"],
  expl="mode = 'in', 'out' o 'all'.")

Q(R,"c-red-modelos","mcq","¿Cuál es la característica de una red libre de escala?", options=["Su distribución de grado tiene cola larga (hubs): resiste fallas aleatorias, pero es vulnerable a ataques a los hubs","Todos los nodos tienen el mismo grado","Los enlaces se forman al azar con probabilidad p","No tiene componentes conexas"], answer=0,
  expl="Los hubs mantienen unida la red.")
Q(R,"c-red-modelos","mcq","Según Granovetter, ¿qué enlaces son más importantes para conseguir empleo o difundir un rumor?", options=["Los débiles: conectan con otros grupos","Los fuertes: son los más frecuentes","Los dirigidos","Los de mayor peso"], answer=0,
  expl="Los contactos fuertes están en el mismo grupo interrelacionado; los débiles llevan a otras áreas.")
Q(R,"c-red-modelos","tf","En una red aleatoria de Erdős–Rényi, cuando el número de enlaces es del orden del número de nodos aparece una componente gigante.", answer=True,
  expl="Transición de fase de la fase desconectada a la conectada.")
Q(R,"c-red-modelos","fill","En el modelo de mundo pequeño, si cada nodo tiene en promedio k enlaces, la distancia típica es d = log N / log ____.", level=2, answer=["k"],
  expl="Por eso «seis grados de separación» aun con miles de millones de personas.")

Q(R,"c-red-layout","mcq","En un diagrama nodo-enlace con disposición dirigida por fuerza, ¿qué codifica la posición de un nodo?", diag=True,
  options=["Ningún atributo directamente: es consecuencia del algoritmo (aunque nodos muy conectados tienden a agruparse)","Su grado","Su intermediación","El orden alfabético"], answer=0,
  expl="Nodos se repelen, enlaces-resorte atraen hasta el equilibrio; además el resultado no es determinista.")
Q(R,"c-red-layout","multi","¿Cuáles son limitaciones de la disposición dirigida por fuerza?", options=["El resultado no es determinista","Poca escalabilidad visual y de cómputo","La posición no codifica atributos (cautela con los clusters)","No permite mostrar enlaces dirigidos"], answer=[0,1,2],
  expl="Sí se pueden dibujar flechas. Su función principal: explorar topología y localizar trayectorias.")
Q(R,"c-red-layout","match","Relaciona cada función con su paquete y uso.", pairs=[["graph_from_data_frame()","igraph: crea el grafo a partir de aristas (y nodos)"],["betweenness()","igraph: calcula la intermediación"],["cluster_louvain()","igraph: detecta comunidades"],["geom_edge_link()","ggraph: dibuja los enlaces como líneas"],["geom_node_point()","ggraph: dibuja los nodos"]],
  expl="igraph analiza; ggraph dibuja con gramática tipo ggplot.")
Q(R,"c-red-layout","order","Ordena (Parsons) el código para dibujar la red coloreando por comunidad.", steps=["g <- erdos.renyi.game(20, 0.2)","comunidades <- cluster_louvain(g)","V(g)$com <- as.factor(membership(comunidades))","ggraph(g, layout = \"kk\") +","  geom_edge_link() +","  geom_node_point(aes(color = com)) +","  theme_void()"],
  expl="Crear grafo → detectar comunidades → guardarlas como atributo → dibujar.")
Q(R,"c-red-layout","tf","igraph es la librería recomendada para la visualización y ggraph para el análisis estadístico de grafos.", answer=False,
  expl="Al revés: igraph tiene amplias funciones de análisis y visualización limitada; ggraph es para visualizar.")

Q(R,"c-red-arboles","mcq","¿Qué visualización permite desplegar datos jerárquicos de forma anidada?", src="examen", diag=True, options=["Treemap","Diagrama de dispersión","Gráfica de radar","Streamgraph"], answer=0,
  expl="P3#1: el treemap usa contención (rectángulos anidados).")
Q(R,"c-red-arboles","match","Relaciona cada visualización de árbol con su tipo de marca.", pairs=[["Reingold–Tilford / dendrograma","Conexión (nodo-enlace)"],["Treemap","Contención: solo las hojas son visibles"],["Icicle","Posición rectilínea: intermedios y hojas"],["Sunburst","Posición radial: intermedios y hojas"]],
  expl="Lámina 47.")
Q(R,"c-red-arboles","mcq","En un treemap de países del G20 con aes(area = gdp, fill = hdi, subgroup = region), ¿qué codifica el área?", options=["El PIB de cada país (hoja)","El IDH","El número de países por región","La población"], answer=0,
  expl="Área = un cuantitativo; color = otro (hasta 2 atributos por hoja).")
Q(R,"c-red-arboles","tf","En un árbol radial, la distancia al centro indica la profundidad del nodo.", answer=True,
  expl="Y la proximidad angular muestra la relación entre hermanos.")
Q(R,"c-red-arboles","mcq","ggraph avisa «Multiple parents. Unfolding graph» al dibujar un dendrograma de una empresa. ¿Qué significa?", level=2,
  options=["Algún nodo reporta a más de un jefe: no es un árbol estricto y ggraph lo duplica","El grafo tiene ciclos infinitos","Falta la raíz","Los nombres están repetidos por error"], answer=0,
  expl="En la guía del 2.º parcial, D y G reportaban a más de un mando.")
Q(R,"c-red-arboles","fill","En ggraph, el layout para un icicle es layout = \"____\".", answer=["partition"],
  expl="ggraph(g, 'partition') + geom_node_tile(); con circular = TRUE se vuelve sunburst.")

# =====================================================================  GEO
E = "geo"
Q(E,"c-geo-vector","mcq","¿Qué diferencia hay entre datos vector y raster?", diag=True,
  options=["Vector: geometrías discretas (puntos, líneas, polígonos) con atributos; raster: malla de celdas con un valor cada una","Vector es 3D y raster 2D","Raster solo admite datos categóricos","Vector solo sirve para mapas del mundo"], answer=0,
  expl="sf para vector; terra para raster.")
Q(E,"c-geo-vector","mcq","¿Qué clase tiene el resultado de st_read('MapaMexico.geojson')?", options=["sf / data.frame, con una columna geometry","SpatRaster","igraph","list"], answer=0,
  expl="Un data frame con columna de geometría: por eso funcionan los verbos de dplyr.")
Q(E,"c-geo-vector","mcq","Haces mapa <- left_join(df5, mxpolig, by = 'ENTIDAD') y luego geom_sf falla. ¿Por qué?", level=1,
  options=["El data frame quedó a la izquierda: el resultado ya no es clase sf; el objeto sf debe ir primero","left_join no funciona con texto","Falta st_transform","geom_sf necesita coord_flip"], answer=0,
  expl="mxpolig %>% left_join(df5, by = 'ENTIDAD') conserva la clase sf.")
Q(E,"c-geo-vector","order","Ordena (Parsons) el conteo de tornados por condado (práctica de Oklahoma).", steps=["countypnt <- st_join(tpoint_16_21, okcounty)","countypnt <- st_drop_geometry(countypnt)","countysum <- countypnt %>% group_by(GEOID) %>% summarize(tcnt = n())","countymap <- okcounty %>% left_join(countysum, by = \"GEOID\") %>% mutate(tcnt = ifelse(is.na(tcnt), 0, tcnt))"],
  expl="Unión espacial → quitar geometría → contar → unir al mapa y poner 0 donde no hubo tornados.")
Q(E,"c-geo-vector","fill","La función de sf que calcula el punto central de cada polígono (para poner burbujas encima) es st_____().", answer=["centroid"],
  expl="st_centroid(); luego geom_sf(data = centroides, aes(size = n)).")
Q(E,"c-geo-vector","tf","Un shapefile se compone de varios archivos (.shp, .dbf, .prj…) que deben estar en la misma carpeta.", answer=True,
  expl="Se lee el .shp y st_read toma los demás con el mismo nombre.")
Q(E,"c-geo-vector","mcq","Tras el left_join, 3 estados salen grises en la coropleta. ¿Causa más probable?", options=["Las llaves no coinciden exactamente (acentos, mayúsculas): esos estados quedaron con NA","La paleta tiene pocos colores","El CRS es incorrecto","Falta theme_void()"], answer=0,
  expl="«MEXICO» vs «México», «CIUDAD DE MÉXICO» vs «Ciudad de México». Revisa con anti_join.")

Q(E,"c-geo-crs","mcq","¿Qué sistema de coordenadas necesita Leaflet?", diag=True, options=["WGS84 (EPSG:4326)","UTM zona 14N","Mercator en metros (EPSG:3857) obligatoriamente","Cualquiera; Leaflet reproyecta solo"], answer=0,
  expl="Si no está en 4326: st_transform(datos, crs = 4326).")
Q(E,"c-geo-crs","fill","Para reproyectar un objeto sf al CRS de otro: np <- st_____(np, st_crs(espana))", answer=["transform"],
  expl="st_transform; para comparar: st_crs(a) == st_crs(b).")
Q(E,"c-geo-crs","tf","Para combinar capas en un mismo mapa y hacer operaciones como st_join, deben compartir el mismo CRS.", answer=True,
  expl="Si no, los objetos quedan desplazados o la operación falla.")
Q(E,"c-geo-crs","mcq","¿Qué incluye un CRS?", level=2, options=["El datum (modelo del elipsoide, p. ej. WGS 84) y la proyección/unidades","Solo la escala del mapa","La paleta de colores","El número de polígonos"], answer=0,
  expl="st_crs() muestra nombre, datum y código EPSG.")

Q(E,"c-geo-coropleta","mcq","¿Cuál es la principal ventaja de usar un mapa para información cuantitativa con relación geográfica (p. ej., alfabetización por estado)?", src="examen", diag=True,
  options=["La información suele ser más fácil de asimilar porque se establece una relación empática con el observador","Es demasiada información para barras o pasteles","No hay otra representación que despliegue las unidades geográficas","Los mapas usan los canales visuales más eficaces para cantidades"], answer=0,
  expl="P3#3. De hecho el color es poco preciso; una barra ordenada es más exacta.")
Q(E,"c-geo-coropleta","mcq","¿Qué hace cut(mapa$p_internet, breaks = 5)?", options=["Divide el rango en 5 intervalos de IGUAL ANCHO y devuelve un factor","Crea 5 grupos con el mismo número de estados","Redondea a 5 decimales","Elimina los 5 valores más altos"], answer=0,
  expl="Para quintiles: breaks = quantile(x, 0:5/5), include.lowest = TRUE.")
Q(E,"c-geo-coropleta","mcq","En el final se calculó p_internet = Internet / Celular. ¿Qué crítica le harías?", src="examen",
  options=["No es penetración: es una razón entre usuarios de dos tecnologías; la penetración se calcula sobre la población","Ninguna: es la forma correcta","Debió multiplicarse por 1e6","Debió usarse Celular / Internet"], answer=0,
  expl="Penetración = usuarios / población (× 100). Justificar el denominador es parte del diseño.")
Q(E,"c-geo-coropleta","tf","Para una coropleta de tasas conviene una paleta secuencial.", answer=True,
  expl="Divergente solo si hay un punto medio significativo (p. ej., diferencia respecto al promedio nacional).")
Q(E,"c-geo-coropleta","match","En Leaflet, relaciona cada combinación con su función de paleta.", src="examen", pairs=[["Datos continuos, paleta continua","colorNumeric"],["Datos continuos, paleta discreta (intervalos)","colorBin"],["Datos continuos, paleta discreta, observaciones repartidas homogéneamente","colorQuantile"],["Datos categóricos","colorFactor"]],
  expl="P3#2.")
Q(E,"c-geo-coropleta","mcq","Intervalos iguales vs cuantiles en una coropleta: ¿cuál es el costo de los cuantiles?", level=2,
  options=["Reparten los estados por igual pero pueden agrupar valores muy distintos y separar valores casi iguales","Dejan siempre clases vacías","No funcionan con datos continuos","Requieren paleta divergente"], answer=0,
  expl="Intervalos iguales respetan distancias pero pueden dejar clases vacías.")

Q(E,"c-geo-raster","mcq","En la práctica raster, ¿para qué sirve lst <- ifel(lst == 0, NA, lst)?", options=["Los faltantes estaban guardados como 0: se convierten en NA para no sesgar los cálculos","Para recortar el raster","Para cambiar a grados Celsius","Para reproyectar"], answer=0,
  expl="Después: lst * 0.02 - 273.15 convierte a °C.")
Q(E,"c-geo-raster","fill","Para leer un archivo .tif como SpatRaster con terra se usa ____(\"archivo.tif\").", answer=["rast"],
  expl="terra::rast(). Para recortar: crop(); para estadísticos: global().")
Q(E,"c-geo-raster","mcq","¿Qué necesita ggplot para dibujar un raster?", options=["Convertirlo a data frame con columnas x, y y valor, y usar geom_raster o geom_tile","Nada: geom_sf dibuja SpatRaster directamente","Convertirlo a igraph","Un objeto leaflet"], answer=0,
  expl="as.data.frame(r, xy = TRUE). Es ineficiente; agrega (reduce resolución) si es grande.")

Q(E,"c-geo-leaflet","mcq","¿Cuál es la diferencia principal entre addCircles() y addCircleMarkers() en Leaflet?", src="examen", diag=True,
  options=["addCircles dibuja círculos como polígonos (radio en metros, crecen con el zoom); addCircleMarkers añade marcadores tipo punto (radio en píxeles)","addCircles permite popups; addCircleMarkers personaliza tamaño y color","addCircleMarkers es una función interna de addCircles","addCircles dibuja polígonos; addCircleMarkers modifica sus propiedades por default"], answer=0,
  expl="P3#4.")
Q(E,"c-geo-leaflet","match","Relaciona cada función de Leaflet con su efecto.", pairs=[["addTiles()","Mapa base por omisión (OpenStreetMap)"],["addProviderTiles('CartoDB.Positron')","Mapa base de otro proveedor"],["setView(lng, lat, zoom)","Centra el mapa y fija el acercamiento"],["addLegend()","Agrega la leyenda de colores"],["addLayersControl()","Menú para prender/apagar grupos de capas"]],
  expl="Se encadenan con %>%.")
Q(E,"c-geo-leaflet","mcq","¿Qué diferencia hay entre popup y label?", options=["popup aparece al dar clic (admite HTML con varias líneas); label al pasar el ratón (texto corto)","Son sinónimos","label admite HTML y popup no","popup solo funciona con polígonos"], answer=0,
  expl="popup = paste0('<strong>Magnitud: </strong>', mag, '<br>').")
Q(E,"c-geo-leaflet","mcq","¿Por qué en el ejemplo de sismos se usa radius = sqrt(10^mag) en lugar de radius = mag?", options=["La magnitud es logarítmica; con sqrt(10^mag) el ÁREA del círculo crece como 10^mag","Para que los círculos sean más pequeños","Porque Leaflet no acepta decimales","Para convertir a kilómetros"], answer=0,
  expl="El canal es el área (∝ r²): r = sqrt(10^mag) → área ∝ 10^mag.")
Q(E,"c-geo-leaflet","tf","En Leaflet las capas se encadenan con + como en ggplot2.", answer=False,
  expl="Se encadenan con %>%. Y las columnas se refieren con fórmula (~mag), no con aes().")
Q(E,"c-geo-leaflet","order","Ordena (Parsons) el código de un mapa Leaflet con círculos y leyenda.", steps=["pal <- colorNumeric(\"YlOrRd\", domain = df$valor)","leaflet(df) %>%","  addProviderTiles(\"CartoDB.Positron\") %>%","  setView(lng = -102, lat = 23, zoom = 5) %>%","  addCircleMarkers(radius = 6, color = ~pal(valor), popup = ~nombre) %>%","  addLegend(pal = pal, values = ~valor, title = \"Valor\")"],
  expl="La paleta se define antes; luego widget → base → vista → capas → leyenda.")

# =====================================================================  INTERACTIVIDAD
I = "inter"
Q(I,"c-int-interact","multi","¿Cuáles son limitaciones de las visualizaciones interactivas según el curso?", diag=True, options=["Los controles ocupan espacio y perturban la visualización","Recordar estados previos impone carga cognitiva","Es difícil anticipar qué controles necesita el usuario","Costo en tiempo y procesamiento","No apoyan el análisis exploratorio"], answer=[0,1,2,3],
  expl="Sí apoyan el análisis exploratorio: es uno de sus beneficios.")
Q(I,"c-int-interact","match","Relaciona cada tipo de interacción con un ejemplo.", pairs=[["Navegar","Desplazarse y hacer zoom en un mapa Leaflet"],["Seleccionar","Dar clic en un estado para ver su detalle"],["Cambiar parámetros","Mover un slider que cambia el año mostrado"]],
  expl="Lámina 2 de Shiny.")

Q(I,"c-int-shiny","open","Muestra la plantilla básica de una app en Shiny e indica qué función realiza cada elemento.", src="examen", diag=True,
  rubric=["library(shiny); ui <- fluidPage(...); server <- function(input, output, session) {...}; shinyApp(ui, server)","ui: interfaz (front-end): apariencia, disposición de componentes, captura de entradas","server: funcionalidad (back-end): cómo reacciona a las interacciones, lee input$ y asigna output$ con render*","shinyApp toma ui y server y crea la aplicación"],
  model="library(shiny)\nui <- fluidPage( )\nserver <- function(input, output, session) { }\nshinyApp(ui, server)\n\nui crea la interfaz de usuario: define la apariencia y disposición de los componentes y captura las entradas que elige el usuario (front-end). server define la funcionalidad: cómo reacciona la app a las interacciones, leyendo input$id y asignando a output$id el resultado de funciones render* (back-end). shinyApp() toma ui y server y crea la aplicación completa.")
Q(I,"c-int-shiny","match","Relaciona cada función de salida (ui) con su función render (server).", diag=True, pairs=[["plotOutput()","renderPlot()"],["tableOutput()","renderTable()"],["verbatimTextOutput()","renderPrint()"],["textOutput()","renderText()"],["uiOutput()","renderUI()"],["leafletOutput()","renderLeaflet()"]],
  expl="El id une ambos extremos: plotOutput('g') ↔ output$g <- renderPlot({...}).")
Q(I,"c-int-shiny","mcq","Para una app de Shiny en RStudio, ¿dónde deben ubicarse imágenes, audio y video?", src="examen", options=["En una carpeta www abajo del directorio donde está el código","En el directorio de trabajo junto al código","En una carpeta www al mismo nivel que el directorio de trabajo","En un directorio con el mismo nombre del script"], answer=0,
  expl="P3#8.")
Q(I,"c-int-shiny","mcq","La ui tiene plotOutput('grafica') y el server output$grafica_edad <- renderPlot({...}). ¿Qué pasa?", options=["La gráfica no aparece y no hay error: los ids no coinciden","Error de sintaxis","Se muestra la gráfica igual","Shiny renombra automáticamente"], answer=0,
  expl="Los ids deben coincidir exactamente.")
Q(I,"c-int-shiny","mcq","En el final: fluidRow(column(9, plotOutput('grafica_lineas')), column(3, selectInput(...))). ¿Qué indica 9 y 3?", src="examen", options=["El ancho en la malla de 12 columnas de Bootstrap: 9/12 para la gráfica y 3/12 para el selector","Píxeles × 100","El orden de dibujo","El número de gráficas por fila"], answer=0,
  expl="Los anchos de una fila suman 12 (9+3, 6+6, 4+4+4).")
Q(I,"c-int-shiny","mcq","¿Para qué sirve reactive() en el server?", options=["Para calcular una vez un resultado que depende de inputs y reutilizarlo en varias salidas como datos()","Para dibujar gráficas","Para leer archivos CSV","Para crear inputs nuevos"], answer=0,
  expl="datos <- reactive({ df %>% filter(Año == input$anio) }) y se usa datos() en cada render.")
Q(I,"c-int-shiny","tf","Dentro del server se puede escribir output$g <- ggplot(df, aes(x, y)) + geom_point() sin renderPlot.", answer=False,
  expl="Hay que envolverlo: output$g <- renderPlot({ ggplot(...) }). Si no, error.")
Q(I,"c-int-shiny","fill","Para leer en el server el valor de selectInput(\"anio\", ...) se escribe input$____.", answer=["anio"],
  expl="input$id con el mismo id de la ui.")
Q(I,"c-int-shiny","order","Ordena (Parsons) la estructura de la ui del cuadro de mando del final.", src="examen", steps=["ui <- fluidPage(","  titlePanel(\"Cuadro de Mando ENDUTIH 2015–2024\"),","  fluidRow(column(9, plotOutput(\"grafica_lineas\")),","           column(3, selectInput(\"anio\", \"Selecciona un año:\", choices = sort(unique(df$Año))))),","  fluidRow(column(6, plotOutput(\"grafica_edad\")),","           column(6, plotOutput(\"grafica_urbano_rural\")))",")"],
  expl="Título → fila 1 (9 + 3) → fila 2 (6 + 6).")
Q(I,"c-int-shiny","mcq","¿Qué función crea un layout con panel lateral y panel principal?", options=["sidebarLayout(sidebarPanel(...), mainPanel(...))","fluidRow(column(12))","navbarPage()","tabsetPanel()"], answer=0,
  expl="Ejemplo de Galton: el slider en sidebarPanel y el histograma en mainPanel.")

Q(I,"c-int-dash","mcq","¿Qué es un cuadro de mando según Few (2006)?", diag=True, options=["La representación visual de la información más importante para alcanzar uno o varios objetivos, consolidada en una sola pantalla para monitorearse de un vistazo","Un reporte de varias páginas con todos los indicadores","Una app interactiva con al menos 10 gráficas","Una tabla de datos con filtros"], answer=0,
  expl="Ante todo una herramienta de comunicación: menos es más.")
Q(I,"c-int-dash","match","Relaciona cada pregunta con la respuesta correcta (P3#5).", src="examen", pairs=[["¿Cada cuánto se actualiza un cuadro estratégico?","Esporádicamente, p. ej. una vez al mes"],["¿Cada cuánto se actualiza uno operacional?","En tiempo real"],["¿Qué tipo está orientado a optimizar procesos?","El analítico"],["¿Qué tipo requiere información detallada?","El operacional"]],
  expl="Tabla tdwi 2006: estratégico / analítico / operacional.")
Q(I,"c-int-dash","mcq","En un centro de atención, la métrica más importante es el % resuelto en la primera llamada (elemento B, cambia a rojo si < 50 %). ¿Dónde va?", src="examen",
  options=["Arriba a la izquierda","Abajo a la derecha","Arriba a la derecha","En una segunda página"], answer=0,
  expl="P3#6: B arriba-izquierda, H (contexto de B a lo largo del año) arriba-derecha, A (tiempo de respuesta con alerta) abajo-izquierda, C (por día) abajo-derecha.")
Q(I,"c-int-dash","multi","¿Cuáles son errores comunes al diseñar cuadros de mando?", options=["Demasiados elementos en un solo cuadro","Falta de contexto (datos aislados sin meta)","Mal uso del color (demasiadas tonalidades)","Exceder una sola pantalla","Poner la métrica principal arriba a la izquierda"], answer=[0,1,2,3],
  expl="Poner lo importante arriba a la izquierda es una recomendación, no un error.")
Q(I,"c-int-dash","fill","Algunos expertos recomiendan no más de ____ elementos visuales en un cuadro de mando (por la memoria de trabajo).", answer=["7","siete"],
  expl="Y ninguno que no se entienda en 5 segundos o menos.")
Q(I,"c-int-dash","tf","Un cuadro de mando estratégico debe ser muy interactivo y actualizarse en tiempo real.", answer=False,
  expl="Estratégico: alta dirección, resumen, no interactivo, mensual/trimestral. Tiempo real es el operacional.")
Q(I,"c-int-dash","mcq","Un gauge muestra «780 alumnos de nuevo ingreso» sin escala ni meta. ¿Qué error es?", options=["Falta de contexto","Exceso de colores","Exceder una pantalla","Variedad innecesaria"], answer=0,
  expl="¿Es bueno o malo? ¿Cuál es la meta? Un KPI necesita referencia.")

Q(I,"c-int-tableau","mcq","En Tableau, ¿qué son dimensiones y medidas y cómo se reconocen?", src="examen", diag=True,
  options=["Dimensiones: cualitativas, generalmente discretas, píldoras azules; medidas: numéricas, generalmente continuas, agregables, píldoras verdes","Dimensiones: numéricas en verde; medidas: texto en azul","Dimensiones son filas y medidas columnas","Las medidas solo existen en Tableau Desktop"], answer=0,
  expl="P3#10. Más precisamente: azul = discreto, verde = continuo.")
Q(I,"c-int-tableau","mcq","¿Cuál es la principal diferencia entre Tableau Public y Tableau Desktop?", src="examen", options=["En Public las visualizaciones solo se pueden guardar en la nube y son públicas","Public tiene solo un subconjunto de funcionalidades","Public es una licencia de evaluación de 30 días","Desktop no permite dashboards"], answer=0,
  expl="P3#9.")
Q(I,"c-int-tableau","mcq","Arrastras Fecha del pedido a Columnas y Ventas a Filas. ¿Qué hace Tableau con Ventas?", options=["La agrega con SUMA por año y elige automáticamente una gráfica de líneas","Muestra cada venta como un punto","La convierte en dimensión","Da error: falta un filtro"], answer=0,
  expl="Las medidas se agregan (SUM por defecto).")
Q(I,"c-int-tableau","mcq","En el dashboard del final, ¿cómo se obtiene la categoría de presupuesto TV (Low/Med/High)?", src="examen",
  options=["Con un campo calculado IF/ELSEIF (o grupos/intervalos) sobre la medida TV","Tableau la crea sola al arrastrar TV","Con un filtro de fecha","Con una línea de tendencia"], answer=0,
  expl="IF [TV] < 40 THEN 'Low' ELSEIF [TV] < 70 THEN 'Med' ELSE 'High' END.")
Q(I,"c-int-tableau","tf","Al agregar una dimensión a Columnas, Tableau puede cambiar el tipo de gráfica porque cambia la estructura de llaves de la vista.", answer=True,
  expl="Práctica 10, pregunta 3: al agregar Categoría cambió la vista.")
Q(I,"c-int-tableau","mcq","¿Qué diferencia hay entre un dashboard y una historia en Tableau?", options=["El dashboard combina varias hojas en una pantalla; la historia es una secuencia de puntos (hojas o dashboards) para presentar hallazgos","Son lo mismo","La historia es una hoja con filtros","El dashboard solo admite mapas"], answer=0,
  expl="Narrativa = historia.")
Q(I,"c-int-tableau","mcq","Haces una dispersión TV vs Sales en Tableau y ves UN solo punto. ¿Por qué?", level=2, options=["Las medidas están agregadas (SUM): hay que desactivar Análisis → Agregar medidas o poner un ID en Detalle","Faltan datos","Tableau no hace dispersiones","Hay que convertir TV en dimensión"], answer=0,
  expl="Con agregación, SUM(TV) vs SUM(Sales) es un único punto.")

# ---------------------------------------------------- abiertas extra y P1#10
Q(G,"c-ggp-gramatica","mcq","¿Qué hace este segmento de código? (P1#10)", src="examen", diag=True,
  stem=code('x <- seq(-pi, pi, 0.1)\ny <- cos(x)\nplot(x, y, pch = c(1, 20, 3), col = c("red", "green", "blue", "black"))'),
  options=["Dibuja los ~63 puntos de cos(x) entre −π y π; los símbolos se reciclan (círculo, punto relleno, cruz) y los colores se reciclan cada 4 de forma independiente","Dibuja una línea continua roja de cos(x)","Da error porque pch y col tienen longitudes distintas","Dibuja solo 3 puntos de colores"], answer=0,
  expl="R recicla vectores: pch se repite cada 3 puntos y col cada 4, sin error. plot() de base hace dispersión (type = 'p') por omisión.")
Q(G,"c-ggp-gramatica","open","Explica qué hace este código y describe la gráfica que produce.", src="examen", level=2,
  stem=code('x <- seq(-pi, pi, 0.1)\ny <- cos(x)\nplot(x, y, pch = c(1, 20, 3), col = c("red", "green", "blue", "black"))'),
  rubric=["seq crea x de −π a π con paso 0.1 (~63 valores)","y = cos(x): una «campana» de −1 a 1 con máximo en 0","plot hace un diagrama de puntos (no líneas)","pch se recicla: círculo vacío, punto relleno, cruz","col se recicla cada 4 (rojo, verde, azul, negro), independiente de pch"],
  model="seq(-pi, pi, 0.1) genera unos 63 valores de x entre −π y π; y = cos(x). plot dibuja un diagrama de dispersión (puntos, no línea) con la forma del coseno: de −1 en los extremos a 1 en x = 0. Los argumentos pch y col son vectores que R recicla: los símbolos se repiten cada 3 puntos (1 = círculo vacío, 20 = punto relleno pequeño, 3 = cruz) y los colores cada 4 (rojo, verde, azul, negro), de forma independiente, así que las combinaciones símbolo-color van cambiando.")
Q(F,"c-fund-reco","open","Menciona y justifica al menos cuatro recomendaciones para que una gráfica represente los datos con precisión y claridad.",
  rubric=["2D antes que 3D (oclusión, perspectiva, magnitudes difíciles)","Barras desde cero / no mezclar escalas a conveniencia","Maximizar data-ink: quitar adornos, fondos y rejillas fuertes","Ordenar categorías (ranking) y barras horizontales si son muchas","Títulos, ejes con unidades y leyendas autocontenidas","Paleta según el tipo de dato y pocas tonalidades"],
  model="(1) Evitar 3D: oculta elementos y la perspectiva impide estimar magnitudes. (2) En barras, el eje empieza en cero y no se mezclan escalas: la longitud es el dato. (3) Maximizar la data-ink ratio: eliminar fondos, bordes y rejillas que no son datos. (4) Ordenar las categorías por valor para facilitar la comparación y usar barras horizontales si son muchas. (5) Etiquetar: título, ejes con unidades y leyendas legibles para que la gráfica se explique sola. (6) Elegir la paleta según el dato (secuencial, divergente, cualitativa) con pocas tonalidades.")
Q(D,"c-dist-box","open","Explica qué muestra una gráfica de caja y bigotes, cómo se definen los atípicos y por qué a veces se prefiere un violín.",
  rubric=["Mediana (línea central) y cuartiles Q1–Q3 (bordes de la caja)","Bigotes hasta 1.5 × IQR; fuera = atípicos","Compacta: compara muchas categorías","No muestra la forma: dos distribuciones distintas pueden dar la misma caja","Violín = caja + densidad (KDE) girada: muestra multimodalidad"],
  model="La caja resume una variable cuantitativa: la línea central es la mediana, los bordes son Q1 y Q3 (el 50 % central), y los bigotes llegan hasta el último dato dentro de 1.5 veces el rango intercuartílico; lo que queda fuera se marca como atípico. Es compacta y permite comparar muchas categorías. Pero no muestra la forma de la distribución: una normal y una bimodal pueden dar la misma caja. El violín agrega una densidad (KDE) girada a cada lado y revela esa forma.")
Q(R,"c-red-layout","open","Explica cómo funciona la disposición dirigida por fuerza en un diagrama nodo-enlace y cuáles son sus limitaciones.",
  rubric=["Nodos = puntos, enlaces = líneas","Los nodos se repelen y los enlaces atraen como resortes hasta el equilibrio","Busca evitar traslapes y cruces","La posición no codifica atributos; clusters con cautela","No determinista y poco escalable (visual y cómputo)","Sirve para explorar topología y trayectorias"],
  model="En un diagrama nodo-enlace, los nodos se dibujan como puntos y los enlaces como líneas. La disposición dirigida por fuerza simula un sistema físico: los nodos se repelen entre sí y los enlaces actúan como resortes que atraen a los nodos conectados; el algoritmo itera hasta el equilibrio, tratando de evitar nodos traslapados y cruces. Por eso la posición final es consecuencia del algoritmo y no codifica ningún atributo (aunque los grupos muy conectados aparecen juntos, lo que hay que interpretar con cautela). Además, el resultado no es determinista y escala mal en espacio visual y en cómputo. Su uso principal es explorar la topología y localizar trayectorias.")
Q(E,"c-geo-coropleta","open","Describe cómo construirías en R una coropleta de penetración de internet por entidad a partir de un CSV y un GeoJSON, y qué decisiones de diseño tomarías.", src="examen",
  rubric=["st_read del GeoJSON y read.csv de los datos","left_join con el objeto sf a la izquierda por la llave ENTIDAD (revisar que coincidan)","Normalizar: usuarios / población × 100","Clasificar (cut / cuantiles) o dejar continuo y elegir la escala correspondiente (brewer vs distiller)","Paleta secuencial, leyenda con unidad, título, theme_void"],
  model="Leo el mapa con st_read('MapaMexico.geojson') y los datos con read.csv. Uno con mxpolig %>% left_join(df5, by = 'ENTIDAD'), dejando el objeto sf a la izquierda y verificando que no queden NA por llaves distintas. Calculo una tasa, no un conteo: p_internet = Internet / Poblacion × 100. Decido si la dejo continua (scale_fill_distiller) o la agrupo en 5 clases con cut() o cuantiles (scale_fill_brewer). Dibujo con geom_sf(aes(fill = …)) con una paleta secuencial (claro = menos, oscuro = más), leyenda con nombre y unidad, título y theme_void() para quitar la tinta que no es dato.")
Q(I,"c-int-dash","open","Explica los tres tipos de cuadro de mando (objetivo, usuarios, información, interactividad y actualización) y tres recomendaciones de diseño.", src="examen",
  rubric=["Estratégico: alta dirección, resumen, no interactivo, mensual/trimestral","Analítico: gerencia, resumen y detalle, interactivo (drill down), diario/semanal, optimiza procesos","Operacional: supervisión, detallado, poca interacción, tiempo real","Simplicidad: ≤ 7 elementos, comprensibles en 5 s","Lo más importante arriba a la izquierda; pocas tonalidades; contexto en cada KPI"],
  model="El estratégico ejecuta la estrategia: lo usa la alta dirección, muestra resúmenes, casi sin interactividad y se actualiza mensual o trimestralmente. El analítico optimiza procesos: lo usa la gerencia para entender qué pasó y por qué; combina resumen y detalle, es interactivo (drill down) y se actualiza diaria o semanalmente. El operacional monitorea operaciones: lo usa la supervisión, con información detallada y simple que se actualiza en tiempo real. Recomendaciones: simplicidad (no más de 7 elementos, cada uno comprensible en 5 segundos), la métrica más importante arriba a la izquierda y separada, pocas tonalidades (3–4) y contexto para cada indicador (meta, periodo anterior).")
Q(I,"c-int-shiny","open","En el cuadro de mando de Shiny del final, explica cómo fluye la información desde que el usuario elige un año hasta que cambian las gráficas.", src="examen",
  rubric=["selectInput('anio') en la ui genera input$anio","Los render* que leen input$anio se re-ejecutan (reactividad)","filter(Año == input$anio) dentro de renderPlot (o de un reactive)","El resultado se asigna a output$id y aparece en el plotOutput con el mismo id","La gráfica que no lee input$anio no cambia"],
  model="El selectInput('anio', …) de la ui crea el valor input$anio. Cuando el usuario elige otro año, Shiny marca como inválidas las expresiones reactivas que leen input$anio y vuelve a ejecutar esos renderPlot: dentro de ellos se filtra df %>% filter(Año == input$anio) (idealmente en un reactive compartido), se construye el ggplot y se asigna a output$grafica_edad y output$grafica_urbano_rural, que se muestran en los plotOutput con los mismos ids. La gráfica de líneas no lee input$anio, así que no se recalcula.")

if __name__ == "__main__":
    ids = [q["id"] for q in B]; assert len(ids) == len(set(ids))
    import collections
    print(len(B), collections.Counter(q["block"] for q in B), collections.Counter(q["type"] for q in B), sum(q["src"]=="examen" for q in B))
    for q in B:
        if q["type"] in ("mcq",): assert 0 <= q["answer"] < len(q["options"]), q["id"]
        if q["type"] == "multi": assert all(0 <= a < len(q["options"]) for a in q["answer"]), q["id"]
        assert "expl" in q or q["type"] == "open", q["id"]
    import re
    for q in B:
        if q["type"] == "order" and all(re.search(r"[()]|%>%|<-", st) for st in q["steps"]): q["code"] = True
    print("parsons de código:", sum(1 for q in B if q.get("code")))
    json.dump(B, open("bank.json", "w"), ensure_ascii=False)
