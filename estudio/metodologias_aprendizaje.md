# Metodologías de estudio con evidencia para un final de Visualización de Información en menos de 1 semana

**Contexto:** 6 días, temario amplio y mixto: fundamentos y percepción (tipos de datos, marcadores y canales, color, recomendaciones), ggplot2 + dplyr/tidyr, distribuciones, redes y árboles, datos geoespaciales (sf, raster, Leaflet) y la parte interactiva (Shiny, cuadros de mando, Tableau). El examen tiene **dos partes**: teoría (opción múltiple, verdadero/falso, relacionar y "explica brevemente") y práctica (escribir código R que produzca gráficas concretas a partir de un dataset, como en el final pasado con la ENDUTIH).

**Qué dice la evidencia, en resumen:**
- La revisión de Dunlosky et al. (2013) evaluó 10 técnicas. Solo dos salieron con **utilidad alta**: la **práctica con pruebas** (autoevaluarse) y la **práctica distribuida** (repartir el estudio en el tiempo). Salieron con utilidad **moderada** la **interrogación elaborativa**, la **autoexplicación** y la **práctica intercalada**. Salieron con utilidad **baja** **releer, subrayar y resumir**, que son justo lo que más hacen los estudiantes.
- Los meta-análisis del efecto de prueba dan tamaños de efecto de g ≈ 0.50 (Rowland, 2014) y g ≈ 0.70 (Adesope et al., 2017) frente a volver a estudiar. Según Rowland, el efecto es mayor cuando el examen es más de un día después.
- Sobre espaciado, Cepeda et al. (2008) encontraron que, si el examen es en ~1 semana, el intervalo óptimo entre repasos es de **~20–40 % del tiempo que falta para el examen**, o sea **~1–2 días**. Por eso sí se puede espaciar dentro de 6 días.
- Para la parte de **código**, la investigación de carga cognitiva (*worked-example effect*, Sweller; *fading*, Renkl y Atkinson) indica que un novato aprende más de un ejemplo resuelto que intentando programar desde cero, y que conviene retirar pasos poco a poco hasta escribir solo.
- Sobre el sueño: la privación de sueño **antes** de aprender daña la memoria bastante (g ≈ 0.62 en un meta-análisis de 2021). Desvelarse es contraproducente.

> Regla general para los 6 días: **cada hora de estudio debe terminar con algún tipo de recuperación de memoria (sacar la información de tu cabeza o escribir el código sin ver), no con relectura.**

---

## 1. Recuperación activa + repetición espaciada comprimida (flashcards tipo Leitner / Anki)

**Cómo funciona:** Conviertes cada concepto en una pregunta con respuesta (tarjeta). Te pruebas sin ver la respuesta y la tarjeta se mueve según aciertes o falles: las que fallas vuelven pronto y las que dominas se espacian. Con el sistema Leitner usas 3 cajas: la caja 1 se repasa todos los días, la caja 2 cada 2 días y la caja 3 una vez antes del examen.

En esta materia las tarjetas sirven para dos cosas: **conceptos** ("¿qué paleta para desviación de un promedio?" → divergente) y **funciones** ("datos continuos, paleta discreta en Leaflet" → `colorBin`; "Output ↔ render" → `plotOutput` ↔ `renderPlot`).

**Plan de 6 días:**
| Día | Actividad |
|---|---|
| D1 | Tarjetas de **fundamentos**: tipos de datos (categórico/ordinal/cuantitativo, factor en R), marcadores y canales, ranking de efectividad, pre-atención, Stevens y Weber, paletas, 3D, data-ink, Shneiderman, Simpson. Primera pasada en la tarde. |
| D2 | Repasa la caja 1. Tarjetas de **ggplot2/dplyr**: capas de la gramática, `stat`, `position` (stack/dodge/fill), `coord_flip`, `pivot_longer`, `geom_*` por tipo de gráfica. |
| D3 | Repasa cajas 1 y 2. Tarjetas de **geo** (sf, CRS/EPSG 4326, raster, `colorNumeric/Bin/Quantile/Factor`, `setView`, `addCircles` vs `addCircleMarkers`) y **redes/árboles** (grado, centralidad, densidad, mundo pequeño, treemap/sunburst/icicle). |
| D4 | Tarjetas de **Shiny, cuadros de mando y Tableau**. Repaso acumulado **mezclando temas**. |
| D5 | Pasada completa. Solo las falladas se repiten hasta acertarlas 2 veces seguidas. |
| D6 | Una pasada ligera en la mañana. Nada nuevo. |

**Pros:**
- Es la técnica con más respaldo empírico (práctica con pruebas + práctica distribuida).
- Sirve muy bien para la **opción múltiple y relacionar**, que piden asociaciones rápidas término → definición o función → uso.
- El sistema de cajas manda tu tiempo a lo que no sabes.

**Contras / riesgos:**
- Hacer las tarjetas cuesta tiempo. Ya existe un banco de 182 preguntas en `build/bank.json`: úsalo como mazo en vez de crear todo desde cero.
- Las tarjetas no entrenan, por sí solas, a **escribir un pipeline completo de código** ni a justificar una elección de diseño.

**Fuerza de la evidencia:** **Muy alta.**
- Dunlosky et al. (2013): https://www.aft.org/ae/fall2013/dunlosky
- Cepeda et al. (2008): https://pubmed.ncbi.nlm.nih.gov/19076480/
- Roediger & Karpicke (2006): https://pubmed.ncbi.nlm.nih.gov/16507066/

**Calificación de ajuste: 5/5** para la teoría (insuficiente sola para la práctica).

---

## 2. Aprendizaje dirigido por preguntas de examen (práctica con pruebas / simulacros)

**Cómo funciona:** Tomas el final pasado (`../Copia de VIZ.pdf`), las guías y soluciones de los parciales y el banco de preguntas. Estudias "al revés": primero intentas responder (o escribir el código), y solo después consultas el material para corregir. Terminas con simulacros cronometrados.

**Plan de 6 días:**
| Día | Actividad |
|---|---|
| D1 (mañana) | **Diagnóstico:** contesta 1–2 preguntas de teoría por bloque **sin estudiar** y trata de escribir P1 del final pasado (gráfica de líneas con `pivot_longer`). Marca rojo/amarillo/verde. |
| D1 (tarde) a D3 | Por bloque, empezando por los rojos: intenta, consulta, **reescribe la respuesta modelo** (teoría: tesis → justificación → ejemplo; código: pipeline mínimo que corre). Al día siguiente, otra vez **sin ver**. |
| D4 | **Simulacro 1** cronometrado (teoría + 2 preguntas de código). |
| D5 | **Simulacro 2**: el final pasado completo con tiempo, en un script en blanco, y después con un dataset distinto (p. ej. `VentasTV.csv`, `EvolXtoresMoore.csv`) para no memorizar. |
| D6 | Repaso de errores y esqueletos de código. Dormir bien. |

**Pros:**
- Entrena **exactamente el formato del examen**; la práctica transfiere mejor cuando se parece al examen.
- El final pasado dice qué importa: líneas, áreas, barras, pirámide, coropleta, Shiny y Tableau.
- Las respuestas modelo y los scripts resueltos sirven como repaso compacto.

**Contras / riesgos:**
- Si el profe cambia el dataset o la gráfica, memorizar el código exacto no sirve. Hay que **reformular** (otra variable, otro geom).
- Los simulacros cansan (2–3 h con corrección).

**Fuerza de la evidencia:** **Muy alta.**
- Adesope, Trevisan & Sundararajan (2017): https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/
- Rowland (2014): https://pubmed.ncbi.nlm.nih.gov/25150680/
- Karpicke & Blunt (2011): https://pubmed.ncbi.nlm.nih.gov/21252317/

**Calificación de ajuste: 5/5**

---

## 3. Técnica Feynman + autoexplicación, y ejemplo trabajado con *fading* para código

**Cómo funciona (teoría):** Eliges una idea ("por qué una codificación puede ser expresiva pero no efectiva", "por qué normalizar una coropleta", "por qué evitar el pastel", "qué hace la reactividad en Shiny"). La explicas en voz alta o por escrito, en lenguaje simple, sin apuntes. Donde te trabas está el hueco: vuelves a la fuente y repites.

**Cómo funciona (código) — 3b:** 
1. **Ejemplo resuelto** completo y comentado (p. ej. P4, la pirámide con barras divergentes).
2. **Mismo código con huecos** (`____`) que completas.
3. **Script en blanco** para una variante (otro dataset u otra variable) y lo corres.
4. Si falla, lees el error y lo explicas antes de corregir (autoexplicación).

**Plan de 6 días:**
| Día | Actividad |
|---|---|
| D1 | Lista de **~15 ideas para explicar** y **~8 esqueletos de código**: líneas, área, barras (count/identity, dodge/stack/fill), pirámide, histograma/caja, coropleta `geom_sf`, Leaflet, Shiny ui/server. |
| D2–D4 | Por día, 4–6 ideas y 2–3 esqueletos: entiende, cierra todo, explica o escribe, compara, corrige. Al final del día repite **sin ver** lo del día anterior. |
| D5 | "Enseñar" a un compañero: uno pide una gráfica, el otro la dicta y la justifica. |
| D6 | Explicación de 1–2 min por idea y repaso de los esqueletos. |

**Pros:**
- Entrena las preguntas de **"explica brevemente / justifica"** y la parte de **código** a la vez.
- El *fading* evita tanto "ver el código y creer que lo sabes" como "frustrarse con la hoja en blanco".

**Contras / riesgos:**
- Es lento. No sirve para memorizar muchos datos sueltos.
- Al hablar es fácil creer que la explicación fue correcta; con el código, **córrelo** siempre.

**Fuerza de la evidencia:** **Moderada a alta**, por componentes.
- Bisra et al. (2018), autoexplicación: https://www.bps.org.uk/research-digest/self-explanation-powerful-learning-technique-according-meta-analysis-64-studies
- Fiorella & Mayer, aprender enseñando: https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-learning-by-teaching-fiorella.pdf
- Worked-example effect: https://en.wikipedia.org/wiki/Worked-example_effect · Salden et al. (2010), *fading*: https://link.springer.com/doi/10.1007/s11251-009-9107-8

**Calificación de ajuste: 5/5** para la parte práctica.

---

## 4. Interrogación elaborativa + práctica intercalada (matrices comparativas de "¿por qué?")

**Cómo funciona:** Intercalas temas parecidos que se confunden y te preguntas *"¿por qué así?"* y *"¿en qué se diferencia de X?"*. Herramienta: **matrices comparativas** que llenas **de memoria**, justificando cada celda.

**Pares y grupos que se confunden en esta materia:**
- Paletas secuencial vs divergente vs cualitativa.
- Histograma vs densidad vs caja vs violín.
- Pastel vs Coxcomb vs radar vs barras.
- `geom_bar()` (count) vs `geom_col()` / `stat = "identity"`; `position` stack vs dodge vs fill.
- Treemap (contención) vs sunburst/icicle (posición) vs nodo-enlace (conexión).
- Redes aleatorias vs mundo pequeño vs libres de escala.
- Vector vs raster; `geom_sf` vs Leaflet `addPolygons`.
- `colorNumeric` vs `colorBin` vs `colorQuantile` vs `colorFactor`; `addCircles` vs `addCircleMarkers`.
- ggplot estático vs Shiny vs Tableau; cuadros de mando estratégicos vs operativos vs analíticos.

**Plan de 6 días:**
| Día | Actividad |
|---|---|
| D1 | Identifica los grupos (lista de arriba). |
| D2–D3 | Arma 4–6 matrices: primero con el material, después en blanco con "¿por qué?". |
| D4 | Sesión intercalada al azar: primero identifica *qué tema* es la pregunta, luego respóndela. |
| D5 | Matrices de memoria + preguntas de relacionar con distractores parecidos. |
| D6 | Solo las celdas falladas. |

**Pros:** ideal para opción múltiple con distractores parecidos; el "¿por qué?" convierte datos sueltos en justificaciones, que es lo que piden las abiertas.

**Contras:** se siente más difícil; funciona sobre todo con categorías **parecidas**.

**Fuerza de la evidencia:** **Moderada.**
- Brunmair & Richter (2019): https://pubmed.ncbi.nlm.nih.gov/31556629/
- Dunlosky et al. (2013): https://www.aft.org/ae/fall2013/dunlosky

**Calificación de ajuste: 4/5**

---

## 5. "Blurting" (recuerdo libre / vaciado de memoria) + bloques con tiempo fijo

**Cómo funciona:** (1) Estudio enfocado de un subtema (~25 min). (2) **Blurting:** cierras todo y escribes todo lo que recuerdas (o un script en blanco con el esqueleto de la gráfica) durante 5–10 min. (3) Comparas con la fuente y corriges en otro color. (4) Descanso corto. Al día siguiente repites el blurting anterior **antes** de empezar algo nuevo.

**Plan de 6 días** (~8 bloques de 25+5 por día):
| Día | Bloques |
|---|---|
| D1 | 2 bloques de planeación + 6 de **fundamentos y percepción**. |
| D2 | 2 de blurting de fundamentos + 6 de **dplyr/ggplot2 y distribuciones**. |
| D3 | 2 de blurting (y código de ggplot sin ver) + 6 de **geo** (sf, coropletas, raster, Leaflet). |
| D4 | 2 de blurting + 6 de **Shiny, cuadros de mando, Tableau, redes y árboles**. |
| D5 | Blurting "de hoja completa" por bloque + lo que falte. |
| D6 | 2–4 bloques de repaso. Tarde libre y dormir 7–9 h. |

**Pros:** estructura diaria clara; el script en blanco es casi idéntico a la parte práctica del examen.

**Contras:** "blurting" y "Pomodoro" son nombres populares (la evidencia viene de recuperación libre y pausas); sin seguimiento es fácil no volver a lo fallado.

**Fuerza de la evidencia:** Alta para la recuperación, baja a moderada para las pausas.
- Karpicke & Blunt (2011): https://pubmed.ncbi.nlm.nih.gov/21252317/
- Biwer et al. (2023): https://pubmed.ncbi.nlm.nih.gov/36859717/

**Calificación de ajuste: 4/5**

---

## Descartadas (y por qué)

- **SQ3R / PQ4R:** mucho tiempo leyendo y releyendo (utilidad baja según Dunlosky). Ajuste: 2/5.
- **Cornell + repaso / hacer apuntes nuevos:** a 6 días se parece a resumir (utilidad baja).
- **Subrayar, releer, resumir, "ver" código resuelto sin escribirlo:** dan ilusión de dominio.

---

## Recomendación final

**Método híbrido con la Metodología 2 (preguntas de examen) como columna vertebral:**

1. **Opción múltiple / relacionar →** Metodología 1 (tarjetas, usando el banco existente) + matrices de la 4.
2. **"Explica / justifica" →** Metodología 3 (Feynman), respuesta con tesis → justificación → ejemplo.
3. **Código →** Metodología 3b (ejemplo resuelto → huecos → script en blanco, siempre corriéndolo).
4. **Organizar las jornadas →** bloques con tiempo fijo y blurting (Metodología 5).

**Esqueleto sugerido:**
| Día | Foco | Cierre del día |
|---|---|---|
| D1 | Diagnóstico + fundamentos y percepción | Blurting + tarjetas |
| D2 | dplyr/ggplot2: líneas, áreas, barras, pirámide (P1–P4) | P1–P4 en script en blanco |
| D3 | Geo: sf, coropleta (P5), CRS, raster, Leaflet | Matriz geom_sf vs Leaflet / funciones de color |
| D4 | Shiny + cuadros de mando (P6) + Tableau (P7) + redes/árboles | Simulacro 1 corto |
| D5 | Simulacro 2 (final pasado cronometrado) + huecos + tarjetas | Explicar elecciones a un compañero |
| D6 | Repaso ligero | **Dormir 7–9 h**, nada nuevo |

**Reglas de oro:**
- Al menos el 50–60 % del tiempo debe ser **recuperación** (contestar, explicar, escribir código sin ver).
- Cada tema **mínimo 2–3 veces**, con 1–2 días entre repasos.
- Intercala temas parecidos desde el D3.
- **No te desveles.**

---

### Fuentes principales
- Dunlosky, J. et al. (2013). https://www.aft.org/ae/fall2013/dunlosky · https://www.pubmed.gov/26173288/
- Roediger & Karpicke (2006). https://pubmed.ncbi.nlm.nih.gov/16507066/
- Karpicke & Blunt (2011). https://pubmed.ncbi.nlm.nih.gov/21252317/
- Cepeda et al. (2008). https://pubmed.ncbi.nlm.nih.gov/19076480/
- Rowland (2014). https://pubmed.ncbi.nlm.nih.gov/25150680/
- Adesope et al. (2017). https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/
- Brunmair & Richter (2019). https://pubmed.ncbi.nlm.nih.gov/31556629/
- Bisra et al. (2018). https://www.bps.org.uk/research-digest/self-explanation-powerful-learning-technique-according-meta-analysis-64-studies
- Fiorella & Mayer. https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-learning-by-teaching-fiorella.pdf
- Worked examples / fading: https://link.springer.com/doi/10.1007/s10648-010-9134-7 · https://link.springer.com/doi/10.1007/s11251-009-9107-8
- Biwer et al. (2023). https://pubmed.ncbi.nlm.nih.gov/36859717/
- Sueño y memoria: https://pmc.ncbi.nlm.nih.gov/articles/PMC8893218/
