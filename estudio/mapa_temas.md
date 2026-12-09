# Mapa maestro de temas — Examen final de Visualización de Información

Fuentes: el final pasado (`../Copia de VIZ.pdf`, 7 preguntas prácticas sobre la
ENDUTIH), las guías y soluciones de teoría de los parciales
(`../../PrimerExamen/GuiaEx1-126.pdf`, `../../TercerExamen/TercerExamenParcial/*.pdf`),
las presentaciones 0–6 y 8–10 y el banco de preguntas de la página
(`build/bank.json`: 182 preguntas, 39 sacadas de exámenes). La teoría
desarrollada de cada bloque está en `build/t_<bloque>.html` (fund, ggp, dist,
red, geo, inter) y en `index.html`.

**Cómo se calculó la importancia (1–10):** pesa más lo que salió en exámenes
(+3 por pregunta directa en el final pasado, +1 por pregunta de teoría de
examen en el banco, hasta +2 por cuántas preguntas del banco lo tocan, +1 si
aparece en teoría y en práctica). **Tiempo:** minutos para dominarlo al nivel
de "lo explico y lo escribo en código sin ver", suponiendo que ya viste el
material.

> Ajusta este mapa cuando el profe diga qué entra (si hay transcripción o
> aviso en clase, esas preguntas van **antes** que todo, como en SO).

## ⭐ Prioridad máxima: el final pasado (parte práctica)

| # | Pregunta del final pasado | Bloque / concepto | Habilidad |
|---|---|---|---|
| P1 | Líneas: uso de computadora, celular e Internet 2015–2024 (millones) | ggp · `c-ggp-dplyr`, `c-ggp-lineas` | `mutate(across)`, `pivot_longer`, `aes(color)` |
| P2 | Áreas: penetración urbana vs rural desde 2017 | ggp · `c-ggp-area` | `filter`, `pivot_longer`, `geom_area(fill)` |
| P3 | Barras por rango de edad (2024) | ggp · `c-ggp-barras` | `select`, `pivot_longer(everything())`, `stat = "identity"` |
| P4 | Pirámide hombres vs mujeres por año | dist · `c-dist-piramide` | valor negativo para un sexo, `bind_rows`, `coord_flip`, `scale_fill_manual` |
| P5 | Coropleta de penetración de Internet por entidad | geo · `c-geo-coropleta`, `c-geo-vector` | `st_read`, `left_join`, tasa, `cut`, `geom_sf`, `scale_fill_brewer` |
| P6 | Cuadro de mando Shiny (línea + edad + urbano/rural, filtro por año) | inter · `c-int-shiny`, `c-int-dash` | `fluidPage/fluidRow/column`, `selectInput`, `plotOutput` ↔ `renderPlot`, `input$anio` |
| P7 | Tableau | inter · `c-int-tableau` | dimensiones vs medidas, hojas, dashboard, historia |

## Mapa por bloque

| Bloque | Subtema (concepto en el banco) | Imp. | Tiempo | Por qué |
|---|---|---|---|---|
| **ggplot2 + dplyr** | Preparar datos: `mutate`, `filter`, `select`, `group_by`, `pivot_longer` (`c-ggp-dplyr`) | 10 | 60 | Base de P1–P6; 4 preguntas de examen |
| | Gramática: aes, geom, stat, position, scale, coord, facet, theme (`c-ggp-gramatica`) | 9 | 45 | Todo el código práctico; 9 preguntas |
| | Barras: count vs identity, orden, `coord_flip`, stack/dodge/fill (`c-ggp-barras`) | 9 | 40 | P3, P4, P6 |
| | Líneas, dispersión, burbujas, escala log (`c-ggp-lineas`) | 8 | 30 | P1 |
| | Áreas, streamgraph, pendientes, heatmap (`c-ggp-area`) | 7 | 25 | P2 |
| | ¿Qué gráfica para qué historia? (`c-ggp-elegir`) | 6 | 20 | Teoría y justificar elecciones |
| **Shiny, cuadros de mando, Tableau** | Shiny: ui/server, Output ↔ render, inputs, layouts, reactividad (`c-int-shiny`) | 10 | 60 | P6; 5 preguntas de examen (máximo del banco) |
| | Cuadros de mando: tipos, diseño, errores (`c-int-dash`) | 8 | 30 | P6 + 3 de teoría |
| | Tableau: dimensiones/medidas, hojas, dashboard, historia (`c-int-tableau`) | 8 | 35 | P7 + 3 de teoría |
| | Interactividad: beneficios y limitaciones (`c-int-interact`) | 4 | 10 | Poco preguntado |
| **Geoespacial** | Coropletas: normalizar, clasificar, escala (`c-geo-coropleta`) | 10 | 40 | P5 + 4 de teoría |
| | Vector con sf: `st_read`, `geom_sf`, joins, centroides (`c-geo-vector`) | 8 | 35 | P5 |
| | Leaflet: mapas base, marcadores, popups, `colorNumeric/Bin/Quantile/Factor`, `setView` (`c-geo-leaflet`) | 8 | 45 | Tercer parcial completo; Shiny + Leaflet |
| | CRS, datum, EPSG 4326 (`c-geo-crs`) | 6 | 15 | Opción múltiple |
| | Raster con terra (`c-geo-raster`) | 5 | 20 | Guía del 3er parcial (qué guarda un .tif) |
| **Fundamentos y percepción** | Expresividad y efectividad, ranking de canales (`c-fund-expr`) | 8 | 30 | 2 de examen; "explica con ejemplo" |
| | Tipos de datos (categórico/ordinal/cuantitativo, `factor`) (`c-fund-datos`) | 8 | 20 | 2 de examen (NSS, factor) |
| | Marcadores y canales visuales (`c-fund-marcas`) | 7 | 25 | Pregunta de burbujas |
| | Color: secuencial, divergente, cualitativa (`c-fund-color`) | 7 | 20 | Desviación de temperatura → divergente |
| | Recomendaciones: 3D, escala, data-ink, orden, Shneiderman (`c-fund-reco`) | 7 | 30 | 8 preguntas en el banco |
| | Percepción: pre-atención, Stevens, Weber (`c-fund-percep`) | 5 | 20 | |
| | Cómo mienten las gráficas: contexto, causalidad, Simpson (`c-fund-mentir`) | 5 | 15 | |
| **Distribuciones y radiales** | Pirámide y barras divergentes (`c-dist-piramide`) | 9 | 30 | P4 + 2 de examen |
| | Caja y bigotes, violín (`c-dist-box`) | 6 | 20 | |
| | Histograma y densidad (`c-dist-hist`) | 6 | 20 | |
| | Radiales: pastel, Coxcomb, radar y por qué evitarlas (`c-dist-radial`) | 5 | 15 | |
| **Redes y árboles** | Árboles: treemap, sunburst, icicle (`c-red-arboles`) | 6 | 20 | "Datos jerárquicos anidados → treemap" |
| | Propiedades: grado, centralidad, diámetro, densidad (`c-red-props`) | 5 | 25 | Segundo parcial |
| | Layouts: nodo-enlace, fuerza dirigida, igraph/ggraph (`c-red-layout`) | 5 | 25 | |
| | Modelos: aleatorias, mundo pequeño, libres de escala (`c-red-modelos`) | 4 | 15 | |

## Orden sugerido (importancia × tiempo)

1. **P1–P4** (dplyr + ggplot): un solo pipeline que se repite; dominarlo cubre 4 de 7 preguntas.
2. **P6 Shiny** (reusa las gráficas de P1–P4).
3. **P5 coropleta** + teoría de coropletas y Leaflet.
4. **Fundamentos** (rápidos, mucha opción múltiple).
5. **Tableau** (P7) y cuadros de mando.
6. Distribuciones, redes y árboles (repaso con tarjetas).

Tiempo total estimado: ~14 h de dominio + simulacros.
