# Metodologías basadas en evidencia para explicar conceptos (Visualización de Información)

**Contexto:** un tutor de IA ayuda a un estudiante a preparar el examen final de Visualización de Información (fundamentos y percepción, ggplot2/dplyr, distribuciones, redes y árboles, datos geoespaciales, Shiny, cuadros de mando y Tableau). Falta menos de una semana. El examen tiene preguntas de teoría (opción múltiple, relacionar, "explica brevemente") y preguntas prácticas donde hay que **escribir código R** que produzca una gráfica concreta.

**Ejemplos que se usan a lo largo del documento:**
- **Datos anchos → largos para ggplot** (pregunta 1 del final pasado): `pivot_longer()` + `geom_line()` con una línea por tecnología.
- **Coropleta normalizada** (pregunta 5 del final pasado): unir un shapefile/GeoJSON con datos (`left_join`), calcular una tasa, clasificarla y pintarla con una paleta secuencial.

---

## Resumen ejecutivo

La evidencia apunta a lo mismo desde varios lados:
- El estudiante aprende mejor cuando recibe primero la idea central.
- Le ayuda un mapa de dónde encaja el concepto.
- El mecanismo (o el pipeline de código) debe ir en pasos pequeños y numerados, acompañados de un diagrama o de la forma de los datos en cada paso.
- Los pasos deben atarse a una analogía concreta que luego se "desvanece" hasta llegar al vocabulario técnico.
- Al final, el estudiante tiene que **reconstruir** la explicación o **reescribir el código** por su cuenta (recuperación y autoexplicación).

Las siete opciones de abajo son piezas. La plantilla recomendada (sección final) las combina en un orden fijo.

---

## Opción 1. Ejemplo trabajado y segmentado (Teoría de la Carga Cognitiva)

**Qué es.** La memoria de trabajo es muy limitada. Un novato aprende más estudiando un ejemplo resuelto paso a paso que tratando de deducirlo solo (*worked-example effect*, Sweller, 1988). Rosenshine: "presenta material nuevo en pasos pequeños" y "da modelos y ejemplos trabajados". Cuando el estudiante domina, se retiran pasos (*fading*, problemas de compleción); si no, el ejemplo completo estorba (*expertise reversal*, Kalyuga). En programación es especialmente útil: ejemplo resuelto → código con huecos → código desde cero.

**Plantilla:**
1. Estado inicial concreto: cómo luce el data frame (columnas, una fila de ejemplo).
2. Objetivo: qué gráfica hay que producir.
3. Pasos numerados. Cada paso dice qué función actúa, qué hace y cómo cambia la tabla.
4. Estado final: la tabla lista y la gráfica.
5. Variante con huecos: el estudiante completa lo que falta.

**Ejemplo (anchos → largos):**
- **Estado inicial:** `df` tiene una fila por año y columnas `Año, Computadora, Celular, InetTot` (personas).
1. `mutate(across(c(Computadora, Celular, InetTot), ~ . / 1e6))` → mismas filas, valores en millones.
2. `pivot_longer(cols = c(Computadora, Celular, InetTot), names_to = "Tecnología", values_to = "Millones")` → la tabla pasa de 10 a 30 filas: una por (año, tecnología); las tres columnas se vuelven `Tecnología` + `Millones` y el resto se repite.
3. `ggplot(df_long, aes(x = Año, y = Millones, color = Tecnología))` → el **color** se mapea a una variable categórica, así ggplot agrupa y dibuja una línea por tecnología.
4. `+ geom_line() + geom_point()` → marcadores: líneas y puntos.
5. `+ labs(title = ..., x = ..., y = ..., color = ...)` → títulos y leyenda.
- **Versión con huecos:** `pivot_longer(cols = ____, names_to = "____", values_to = "____")` y "¿qué va en `aes()` para tener una línea por tecnología?".

**Pros.** Calca la forma de la respuesta práctica; reduce carga cognitiva; muy fácil de repasar.

**Contras.** No explica el *por qué* (por qué ggplot necesita formato largo); estorba al que ya domina; riesgo de memorizar sin entender.

**Evidencia:**
- https://en.wikipedia.org/wiki/Worked-example_effect
- https://link.springer.com/doi/10.1007/s10648-010-9134-7 (revisión, *Educational Psychology Review*, 2010)
- https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf (Kalyuga 2007)
- https://link.springer.com/doi/10.1007/s11251-009-9107-8 (Salden et al. 2010, *fading* adaptativo)
- https://www.aft.org/sites/default/files/GuidedInstruction.pdf (Rosenshine 2012)

---

## Opción 2. Codificación dual y principios multimedia de Mayer

**Qué es.**
- **Codificación dual (Paivio):** la información se guarda mejor si entra por la vía verbal y la visual. En una materia de visualización esto es doblemente natural: la explicación debe ir acompañada de la gráfica (o de un boceto ASCII) que produce.
- **Principios de Mayer:** *coherencia* (nada no esencial), *señalización* (resaltar estructura y términos), *contigüidad espacial* (texto junto a la parte del diagrama), *segmentación*, *pre-entrenamiento* (nombres de las piezas antes del mecanismo).

**Plantilla:**
1. Pre-entrenamiento: las piezas, una línea cada una.
2. Diagrama mínimo con flechas numeradas.
3. Leyenda con los mismos números.
4. Términos clave en negritas.

**Ejemplo (coropleta normalizada):**
```
 MapaMexico.geojson          EndutihEntidad2024.csv
 (sf: ENTIDAD + geometry)    (ENTIDAD, Internet, Celular)
          │                          │
          └──── (1) left_join(by = "ENTIDAD") ───┐
                                                 ▼
                    mapa (sf con datos)  ──(2) tasa = Internet / población
                                                 │
                                   (3) cut(tasa, breaks = 5)  → clases
                                                 │
                     (4) geom_sf(aes(fill = clase)) + scale_fill_brewer("Blues")
                                                 ▼
                                      mapa coloreado por entidad
```
- **Piezas:** **sf** (data frame con columna `geometry`), **join por clave** (nombre o clave de entidad), **tasa** (normalizar), **clasificación** (`cut`, cuantiles), **paleta secuencial**.
- (1) Une geometrías y datos por la clave; si los nombres no coinciden, quedan `NA`.
- (2) Normaliza: los totales absolutos solo reflejan población.
- (3) Agrupa en clases para que el ojo distinga niveles.
- (4) `fill` mapea la clase a una paleta **secuencial** (datos ordenados, de menos a más).

**Pros.** Hace visible el flujo de datos; el estudiante puede reproducir el boceto en el examen.

**Contras.** Diagramas recargados confunden (*seductive details*); el ASCII tiene límites.

**Evidencia:**
- https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- https://services.dartmouth.edu/TDClient/1806/Portal/KB/PrintArticle?ID=171655
- https://learningscientists.org/learning-scientists-podcast/2018/2/7/episode-12-dual-coding
- https://plato.stanford.edu/archives/spr2008/entries/mental-imagery/theories-memory.html

---

## Opción 3. Respuesta primero: Pirámide de Minto y BLUF

**Qué es.** **BLUF**: la conclusión en la primera frase. **Minto**: debajo, 3–4 argumentos; debajo de cada uno, los detalles. En un examen el corrector ve en la primera línea que el estudiante conoce la idea central.

**Plantilla:**
1. Frase-tesis: qué es, para qué sirve, cuál es el truco.
2. Tres pilares: problema, mecanismo, consecuencia.
3. Detalle bajo cada pilar.

**Ejemplo (coropleta normalizada):**
- **Tesis:** "En una coropleta hay que pintar una **tasa** (por habitante, por km², porcentaje), no un total, porque las áreas grandes o muy pobladas dominarían el mapa aunque su intensidad real sea baja."
- **Pilar 1, problema:** el color se lee como intensidad; un total absoluto mezcla tamaño de población con el fenómeno.
- **Pilar 2, mecanismo:** unir geometría y datos, dividir entre la base, clasificar (intervalos iguales / cuantiles) y usar paleta secuencial.
- **Pilar 3, consecuencia:** el mapa compara entidades de forma justa; la elección de clases cambia el mensaje (riesgo de "mentir" con los cortes).

**Pros.** Protege la nota si se acaba el tiempo; esqueleto mental; fácil de aplicar.

**Contras.** Evidencia de práctica profesional, no experimental; necesita el mecanismo debajo.

**Evidencia:**
- https://untools.co/minto-pyramid/
- https://en.wikipedia.org/wiki/BLUF_(communication)
- https://lethain.com/pyramid-principle/

---

## Opción 4. Organizador previo y profundidad progresiva (Ausubel + Feynman/ELI5 por capas)

**Qué es.**
- **Organizador previo (Ausubel):** un marco general antes del detalle. En el meta-análisis de Schroeder et al. (2017), los mapas conceptuales dan g = 0.58; construirlos (g ≈ 0.72) rinde más que estudiarlos (g ≈ 0.43).
- **Profundidad progresiva:** capa ELI5 → capa estudiante → capa examen (casos borde, comparaciones).

**Plantilla:**
1. **¿Dónde vive esto?** tema → subtema → *concepto* → vecinos.
2. **Capa 0 (ELI5).**
3. **Capa 1:** el mecanismo.
4. **Capa 2:** detalles, variantes, comparaciones.

**Ejemplo (anchos → largos):**
- **Mapa:** ggplot2 → preparar datos (dplyr/tidyr) → **`pivot_longer`** ↔ `aes(color/fill/group)`, `facet_wrap`, `pivot_wider`.
- **Capa 0:** "ggplot quiere que cada cosa que vas a distinguir con un color sea un *valor* de una columna, no el *nombre* de varias columnas."
- **Capa 1:** los pasos 1–5 de la opción 1.
- **Capa 2:** formato *tidy* (cada variable una columna, cada observación una fila); la alternativa sin pivotear (un `geom_line` por columna) no genera leyenda automática; lo mismo aplica a `geom_area` (P2) y a la pirámide (P4).

**Pros.** Permite parar en el nivel que pide el examen; ayuda con "compara".

**Contras.** Alarga la explicación; el ELI5 puede simplificar de más.

**Evidencia:**
- https://link.springer.com/doi/10.1007/s10648-017-9403-9 (Schroeder et al. 2017)
- https://www.sfu.ca/~jcnesbit/research/nesbitadesope2006.htm (Nesbit y Adesope 2006)
- https://link.springer.com/article/10.1007/s10648-024-09877-y (meta-análisis 2024)

---

## Opción 5. Analogía + concreteness fading (de lo concreto a lo abstracto)

**Qué es.**
- **Concreteness fading** (Fyfe, McNeil, Nathan): concreto → icónico → abstracto, haciendo explícita la correspondencia.
- **Analogías** (Richland y colaboradores): ayudan **solo si** el mapeo es explícito, fuente y objetivo están visibles y se dice dónde se rompe.
- **Casos contrastantes:** d ≈ 0.50 (Alfieri et al. 2013).

**Plantilla:**
1. Analogía cotidiana.
2. Tabla de mapeo analogía → término técnico.
3. Mecanismo con vocabulario técnico.
4. Dónde falla la analogía.
5. Opcional: caso contrastante.

**Ejemplo (anchos → largos):**
- **Concreto:** una lista de asistencia con una columna por semana se "despega" en tarjetas: una tarjeta por (alumno, semana) con el dato anotado. Ahora puedes agrupar las tarjetas por semana y pintarlas de colores.

| Analogía | ggplot/tidyr |
|---|---|
| Columnas "semana 1, 2, 3" | Columnas `Computadora`, `Celular`, `InetTot` |
| Una tarjeta por (alumno, semana) | Una fila por (Año, Tecnología) |
| Lo que dice la etiqueta de la columna | `names_to = "Tecnología"` |
| El número anotado | `values_to = "Millones"` |
| Pintar tarjetas por semana | `aes(color = Tecnología)` |

- **Dónde falla:** `pivot_longer` no "pierde" información ni crea filas nuevas de datos; solo reorganiza. Y las columnas que no pivoteas (`Año`) se repiten en cada fila.
- **Contraste:** sin pivotear, tres `geom_line()` con colores fijos dan la gráfica, pero sin leyenda ni escala automática.

**Pros.** La analogía es el gancho que se recuerda; la tabla es rápida de repasar.

**Contras.** Una analogía mal mapeada crea errores; no da puntos por sí sola.

**Evidencia:**
- https://scholarworks.iu.edu/dspace/items/f1ea5994-0d9f-4215-abec-152a03149277 (Fyfe y Nathan 2018)
- https://pubmed.ncbi.nlm.nih.gov/17525320 (Richland, Zur y Holyoak 2007)
- https://learninglab.uchicago.edu/Publications_files/Richland%26Simms_WIREs.pdf
- https://www.lrdc.pitt.edu/Schunn/papers/ContrastingCasesMeta-AlfieriEtAl2013.pdf (Alfieri et al. 2013)

---

## Opción 6. Narrativa causal ("la historia del concepto")

**Qué es.** Protagonista → conflicto → intento ingenuo que falla → solución → precio. Willingham: las historias son "psicológicamente privilegiadas". La evidencia es **mixta** (meta-análisis 2021), así que se usa como estructura, no como adorno.

**Plantilla:** contexto · conflicto · intento ingenuo · solución · precio.

**Ejemplo (coropleta normalizada):**
1. Un analista quiere mostrar dónde hay más acceso a Internet en México.
2. **Conflicto:** el Estado de México y CDMX tienen muchos usuarios porque tienen mucha gente.
3. **Intento ingenuo:** pintar el número de usuarios. El mapa resulta ser un mapa de población.
4. **Solución:** dividir entre la población (o el total de la base), clasificar la tasa y usar una paleta secuencial.
5. **Precio:** se pierde la magnitud absoluta (se puede añadir en un popup o en una barra aparte) y los cortes elegidos influyen en el mensaje.

**Pros.** Responde al "¿por qué?", que distingue una buena respuesta abierta.

**Contras.** Alarga; la evidencia es mixta.

**Evidencia:**
- https://www.aft.org/periodical/american-educator/summer-2004/ask-cognitive-scientist (Willingham)
- https://pubmed.ncbi.nlm.nih.gov/33410100/ (meta-análisis 2021)
- https://link.springer.com/article/10.3758/s13421-021-01178-x

---

## Opción 7. Tutoría socrática + recuperación + autoexplicación (andamiaje que se retira)

**Qué es.**
- **Andamiaje** (Wood, Bruner y Ross 1976): apoyo dinámico que se retira.
- **Dunlosky et al. (2013):** recuperación = utilidad alta; interrogación elaborativa y autoexplicación = moderada.
- **ICAP (Chi y Wylie 2014):** Interactivo > Constructivo > Activo > Pasivo.
- **Kestin et al. (2025):** un tutor de IA con estas pautas (guiar sin regalar, pasos pequeños, retroalimentación inmediata) superó al aprendizaje activo en clase.

**Plantilla:**
1. **Predicción:** "Antes de explicarte, ¿qué crees que dibuja `ggplot(df, aes(Año, Computadora)) + geom_line()`?"
2. Mini-explicación de un paso.
3. Pregunta "¿por qué?".
4. **Recuperación:** "Sin mirar, escribe el pipeline completo."
5. Retroalimentación concreta (y correr el código).
6. Al día siguiente, la misma tarea mezclada con otras.

**Ejemplo (anchos → largos):**
- Tutor: "¿Cómo le dices a ggplot que quieres tres líneas de colores?" Estudiante: "Pongo tres `geom_line`." Tutor: "Funciona, pero ¿de dónde saldría la leyenda? ¿Qué tendría que ser `color` dentro de `aes()`?"
- Tutor: "¿Por qué `color = Tecnología` va dentro de `aes()` y `size = 1.2` va fuera?" Respuesta esperada: dentro de `aes` se mapea una variable; fuera se fija una constante.
- Tutor: "Si te piden barras apiladas en vez de líneas, ¿qué cambias?" Respuesta esperada: `geom_col()` (o `geom_bar(stat = "identity")`) y `fill` en lugar de `color`.

**Pros.** La evidencia más fuerte para la retención; detecta errores; es el formato del examen.

**Contras.** Consume tiempo; frustra sin base (dar antes el ejemplo trabajado).

**Evidencia:**
- https://www.aft.org/ae/fall2013/dunlosky
- https://scholars.duke.edu/publication/954654
- https://csi.asu.edu/wp-content/uploads/2018/01/ChiWylie2014ICAP.pdf
- https://pmc.ncbi.nlm.nih.gov/articles/PMC10652002/ (crítica a ICAP)
- https://pubmed.ncbi.nlm.nih.gov/932126/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC12179260/ (Kestin et al. 2025)
- https://www.educationnext.org/two-sigma-tutoring-separating-science-fiction-from-science-fact/

---

## Tabla comparativa

| # | Opción | Fuerza de la evidencia | Mejor para | Costo en tiempo |
|---|---|---|---|---|
| 1 | Ejemplo trabajado segmentado | Alta | El *cómo*: pipelines de código | Bajo |
| 2 | Codificación dual / Mayer | Alta (Mayer), media (Paivio en aula) | Flujo de datos, mapas, gráficas | Bajo-medio |
| 3 | Pirámide / BLUF | Indirecta | Estructura de la respuesta escrita | Muy bajo |
| 4 | Organizador previo + capas | Media-alta | Ubicar el concepto, comparar | Medio |
| 5 | Analogía + concreteness fading | Media | Intuición y memoria | Bajo-medio |
| 6 | Narrativa causal | Mixta | El *por qué* de una recomendación | Medio |
| 7 | Socrático + recuperación | Alta | Retención y detección de errores | Alto |

---

## Recomendación: plantilla fija para cada concepto

Primero la respuesta, luego el mecanismo concreto y visual (o el código con la forma de los datos), al final que el estudiante reconstruya. La explicación cabe en una pantalla (~300–450 palabras + diagrama/código); la parte activa va al final y es corta.

```
### <Concepto>

0. DÓNDE VIVE  (organizador previo, 1 línea)
   Tema → subtema → **concepto** ↔ vecinos con los que se compara.

1. EN UNA FRASE  (BLUF / ELI5)
   Qué es + qué problema resuelve + cuál es el truco.

2. POR QUÉ EXISTE  (mini-narrativa, 2–3 líneas)
   Problema → solución ingenua y por qué falla → idea clave.

3. ANALOGÍA → MAPEO  (concreteness fading)
   Analogía cotidiana + tabla de 3–5 filas + "dónde se rompe".

4. EL MECANISMO PASO A PASO  (ejemplo trabajado + dual coding)
   Teoría: diagrama ASCII con flechas numeradas (dato → canal → percepción).
   Código: pipeline numerado; para cada paso, función → qué hace → cómo
   queda la tabla (columnas, nº de filas). Estado inicial y final explícitos,
   y la gráfica que resulta (boceto o descripción).

5. COSTO / TRADE-OFF Y CONTRASTE  (casos contrastantes)
   p. ej. pastel vs barras, total vs tasa, ggplot vs Leaflet, Shiny vs Tableau.

6. TRAMPAS DE EXAMEN  (2–3 viñetas)
   ("geom_bar() sin stat = 'identity' cuenta filas" ✗, paleta arcoíris ✗…)

7. RESPUESTA MODELO DE EXAMEN
   Teoría: tesis + justificación + ejemplo (3–6 líneas).
   Código: el chunk mínimo que corre, probado.

8. TU TURNO  (recuperación + autoexplicación + andamiaje)
   a) Pregunta "¿por qué...?"
   b) "Sin mirar, reescribe el código / los pasos" o "completa los huecos"
   c) Una variante (otro dataset, otro geom, otra paleta)
   → Retroalimentación; el concepto vuelve mezclado al día siguiente.
```

**Reglas para el tutor:**
1. **Coherencia (Mayer):** nada decorativo.
2. **Señalización:** mismos encabezados siempre; negritas solo en términos que van en la respuesta.
3. **Segmentación:** un concepto por mensaje; pipelines de más de ~7 pasos se dividen.
4. **Expertise reversal:** si el estudiante ya responde bien la sección 8, saltar 2 y 3 e ir directo al código con huecos.
5. **Precisión antes que metáfora:** la respuesta modelo usa vocabulario técnico y código real.
6. **El código se corre** antes de darlo por bueno.
7. **Prioridad con poco tiempo:** conservar 1, 4, 7 y 8.

### Ejemplo compacto de la plantilla aplicada (anchos → largos, P1 del final)

- **0. Dónde vive:** ggplot2 → preparar datos → **`pivot_longer`** ↔ `aes(color)`, `geom_area` (P2), pirámide (P4).
- **1. En una frase:** ggplot distingue grupos por los *valores* de una columna, así que primero convertimos las columnas de tecnologías en filas con `pivot_longer` y luego mapeamos esa columna a `color`.
- **2. Por qué existe:** los datos vienen "anchos" (una columna por serie); dibujar cada serie a mano no da leyenda ni escala común. Pivotar a formato *tidy* resuelve todo con un solo `geom`.
- **3. Analogía:** lista de asistencia → tarjetas (tabla de la opción 5). **Dónde se rompe:** no se pierden datos; las columnas no pivoteadas se repiten.
- **4. Mecanismo:** pasos 1–5 de la opción 1 (10 filas → 30 filas → una línea por tecnología).
- **5. Contraste:** tres `geom_line()` con colores fijos vs un `geom_line()` con `aes(color = Tecnología)`.
- **6. Trampas:**
  - Poner `color = "Tecnología"` (texto entre comillas) en vez de la variable.
  - Olvidar convertir `Año` a numérico/entero: con texto, `geom_line` no une los puntos sin `group`.
  - Confundir `names_to` (nombres de columnas) con `values_to` (los números).
- **7. Respuesta modelo:**
  ```r
  df_long <- df %>%
    mutate(across(c(Computadora, Celular, InetTot), ~ .x / 1e6)) %>%
    pivot_longer(c(Computadora, Celular, InetTot),
                 names_to = "Tecnología", values_to = "Millones")
  ggplot(df_long, aes(Año, Millones, color = Tecnología)) +
    geom_line(linewidth = 1.2) + geom_point(size = 2) +
    labs(title = "Uso de tecnologías 2015–2024", y = "Millones de personas")
  ```
- **8. Tu turno:**
  - ¿Por qué `color` va dentro de `aes()`?
  - Reescribe el pipeline sin mirar.
  - Haz la misma gráfica como áreas apiladas (`geom_area`, `fill`).

---

## Fuentes principales (todas)

- Worked-example effect: https://en.wikipedia.org/wiki/Worked-example_effect · https://link.springer.com/doi/10.1007/s10648-010-9134-7
- Expertise reversal: https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf · https://link.springer.com/doi/10.1007/s11251-009-9107-8
- Rosenshine: https://www.aft.org/sites/default/files/GuidedInstruction.pdf
- Mayer: https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf · https://services.dartmouth.edu/TDClient/1806/Portal/KB/PrintArticle?ID=171655
- Codificación dual: https://learningscientists.org/learning-scientists-podcast/2018/2/7/episode-12-dual-coding · https://plato.stanford.edu/archives/spr2008/entries/mental-imagery/theories-memory.html
- Minto / BLUF: https://untools.co/minto-pyramid/ · https://en.wikipedia.org/wiki/BLUF_(communication) · https://lethain.com/pyramid-principle/
- Mapas conceptuales / organizadores: https://link.springer.com/doi/10.1007/s10648-017-9403-9 · https://www.sfu.ca/~jcnesbit/research/nesbitadesope2006.htm · https://link.springer.com/article/10.1007/s10648-024-09877-y
- Concreteness fading / analogías: https://scholarworks.iu.edu/dspace/items/f1ea5994-0d9f-4215-abec-152a03149277 · https://pubmed.ncbi.nlm.nih.gov/17525320 · https://learninglab.uchicago.edu/Publications_files/Richland%26Simms_WIREs.pdf · https://www.lrdc.pitt.edu/Schunn/papers/ContrastingCasesMeta-AlfieriEtAl2013.pdf
- Narrativa: https://www.aft.org/periodical/american-educator/summer-2004/ask-cognitive-scientist · https://pubmed.ncbi.nlm.nih.gov/33410100/ · https://link.springer.com/article/10.3758/s13421-021-01178-x
- Recuperación / ICAP / andamiaje / tutoría con IA: https://www.aft.org/ae/fall2013/dunlosky · https://scholars.duke.edu/publication/954654 · https://csi.asu.edu/wp-content/uploads/2018/01/ChiWylie2014ICAP.pdf · https://pmc.ncbi.nlm.nih.gov/articles/PMC10652002/ · https://pubmed.ncbi.nlm.nih.gov/932126/ · https://pmc.ncbi.nlm.nih.gov/articles/PMC12179260/ · https://www.educationnext.org/two-sigma-tutoring-separating-science-fiction-from-science-fact/

*Nota sobre las fuentes:* varias cifras (tamaños de efecto, fechas) se tomaron de resúmenes y páginas secundarias, no del texto completo. Antes de citarlas formalmente, conviene verificarlas en el artículo original.
