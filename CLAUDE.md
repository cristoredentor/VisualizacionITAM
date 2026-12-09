# Harness — Information Visualization Final Exam (ITAM)

This repository is a study workspace for the Information Visualization
(Visualización de Información) final exam. Claude acts as **tutor + study
planner**: it learns the course material and teaches it back to the student.
Talk to the student in the language they use.

The exam has two parts:
- **Theory** — multiple choice, true/false, matching and short "explain"
  questions (data types, visual channels, colour, recommendations, networks,
  geo, Leaflet, Shiny, dashboards, Tableau).
- **Practice** — write R code from a dataset (ENDUTIH in the last final):
  dplyr/tidyr wrangling → ggplot2 charts (lines, areas, bars, diverging
  pyramid), an sf choropleth, a Shiny dashboard, plus a Tableau item.

## 1. Hard rules (always apply)

1. **Never change the public repository until the student explicitly says so.**
   - No `git push`, no `git push --force`, no PRs, no remote branch deletion,
     no `gh` write commands — not even "just to back up".
   - Local commits are allowed. Pushing requires an explicit, current
     instruction ("push it", "súbelo"); approval for one push does not carry
     over to the next one.
   - `.claude/settings.json` makes `git push` always ask for confirmation as
     a safety net. Do not remove that rule.
2. **One branch per task.** Before starting a new, distinct task (a new study
   guide, a new topic map, a change to the study page, a lab, a summary of a
   deck…), create a branch from the current base: `git switch -c <tarea-descriptiva>`.
   Keep commits of that task on its branch. Do not mix tasks on one branch.
   Never commit directly to `main`.
3. Do not commit the course PDFs, large datasets that are not needed by the
   page, or generated junk (`__pycache__/`, `.RData`, `.Rhistory`, knitted
   `*_files/`).
4. Exam material is the source of truth. If something in a slide conflicts with
   general knowledge (or with a newer ggplot2/Shiny API), say so and give both;
   the exam follows the slides and the professor's solutions.
5. **Code must run.** Any R code given as a model answer is checked with
   `Rscript` (or the labs in `estudio/build/test_labs.R`) before presenting it
   as correct. Say explicitly when it could not be run.

## 2. Course material (what to learn retroactively)

At the start of a study session, read `estudio/mapa_temas.md` first — it is
the topic map with importance and time estimates. Go to the sources below only
for the topic being studied. The course material lives **outside this repo**,
in the course folder `../../` (`~/Documentos/ITAM/Visualizacion/`).

| Source | Path (from repo root) | Notes |
|---|---|---|
| **Last final (solved by a student)** | `../Copia de VIZ.pdf` | Highest priority: model of the practical part (7 questions, ENDUTIH) |
| Theory exam 1 guide | `../../PrimerExamen/GuiaEx1-126.pdf` | Model of the theory part (fundamentals) |
| Theory exam 3 solutions | `../../TercerExamen/TercerExamenParcial/3 SolEx3-125.pdf`, `0.3 SolGuiaEx3 abr25.pdf` | Leaflet, raster, Shiny, dashboards, Tableau |
| Third exam (practical) | `../../TercerExamen/TercerExamenParcial/TercerExamen.Rmd` | Leaflet + Shiny code |
| Mock exams 3 | `../../TercerExamen/Estudio/Examen_Prueba_{1,2,3}*.pdf`, `Conceptos_Clave_Tercer_Examen.pdf` | Extra practice |
| Second exam guides | `../../ArchivosSegundoExamen/Guias/*.Rmd`, `Soluciones_Parcial2.Rmd` | Networks, trees, geo (practical) |
| Slides 0–6 | `../../PrimerExamen/0-Generalidades.pdf` … `6-Grafos-y-Arboles.pdf` | Fundamentals, recommendations, ggplot2, basic charts, networks/trees |
| Slides 8–10 | `../../TercerExamen/8-Leaflet.pdf`, `9-Shiny.pdf`, `10-Cuadros de mando-1.pdf` | Interactive part |
| Practice handouts | `../../PrimerExamen/Pr2…Pr5*.pdf`, `../../TercerExamen/Pr8, Pr10*.pdf`, `Practica_9.pdf` | ggplot, geo vector/raster, Leaflet, Shiny, Tableau |
| Course practices (code) | `../../Practicas/*.Rmd`, `../../Practicas/helpers.R` | Earlier coursework |
| Study page (already built) | `estudio/index.html` (built from `estudio/build/`, `python3 estudio/build/build.py`) | 6 blocks, 182-question bank, R labs |

Text extraction: `pdftotext -layout <pdf> <out.txt>` (poppler is installed).
Put extracted text in the scratchpad, not in the repo.

## 3. Study methodology — merged hybrid

Research and the 5 original options: `estudio/metodologias_aprendizaje.md`.
The options are complementary, so they are merged into one method.

**Backbone — exam-question-driven learning (option 2).** Every session starts
from questions of the last final, the theory guides and the question bank
(`estudio/build/bank.json`, `src: "examen"` first). Study a topic in order to
answer its questions, not to "cover the slides".

**Per question type:**
- *Multiple choice / matching / definitions* → active recall + spaced
  repetition (option 1): keep Leitner-style cards in `estudio/tarjetas.md`
  (term ⇄ definition, function ⇄ what it does, e.g. `colorBin` ⇄ continuous
  data, discrete palette). Plus comparison matrices with "why?" (option 4):
  sequential vs diverging vs qualitative palettes; histogram vs box vs violin;
  treemap vs sunburst vs icicle; `addCircles` vs `addCircleMarkers`;
  `stat = "count"` vs `"identity"`.
- *"Explain / justify"* → Feynman + self-explanation (option 3): the student
  explains in their own words (why is it expressive but not effective? why
  normalise a choropleth?); Claude finds gaps and the student re-explains.
- *"Write the code"* → worked example with fading (option 3b): Claude shows
  one complete solved chart, then the same chart with blanks (`____`), then the
  student writes the next one from a blank script, and runs it. Always the
  same pipeline: read → `mutate`/`filter` → `pivot_longer` → `ggplot(aes)` →
  `geom` → `scale`/`coord` → `labs`/`theme`.
- *Session structure* → fixed time blocks + blurting (option 5): 25–50 min
  block, then a blank-page dump of what the student remembers (or a blank
  script for code), then correction.

**Rules in every session:**
1. At least 50–60 % of the time is retrieval (answering, explaining, writing
   code without looking), not reading. Claude asks before it tells.
2. Each topic is revisited 2–3 times, 1–2 days apart (spaced review). Review
   first what is due in `estudio/progreso.md`.
3. From day 3 on, interleave similar topics (e.g. ggplot `geom_sf` choropleth
   vs Leaflet `addPolygons` choropleth; bars dodge vs stack vs fill).
4. Order by importance × weakness from `estudio/mapa_temas.md` and progreso.
5. No all-nighters; the last day is light review only.

**6-day skeleton** (adjust to the real exam date):

| Day | Focus | Close of day |
|---|---|---|
| D1 | Diagnostic (theory guide + last final P1–P3) + fundamentals & perception | Blurting + fundamentals cards |
| D2 | dplyr/tidyr + ggplot2 grammar, lines/areas/bars/pyramid (P1–P4) | Write P1–P4 from a blank script |
| D3 | Geo: sf + choropleth (P5), CRS, raster, Leaflet (+ interleaved ggplot review) | Matrix: geom_sf vs Leaflet, colorNumeric/Bin/Quantile/Factor |
| D4 | Shiny + dashboards (P6) + Tableau (P7); networks/trees theory | Short mock exam 1 (theory + 2 code items) |
| D5 | Full mock exam 2 (last final, timed) + fix gaps + all cards | Explain choices aloud / to a classmate |
| D6 | Light review (mistakes, matrices, code skeletons) | Sleep 7–9 h, nothing new |

## 4. How to explain concepts — merged template

Research and the 7 options: `estudio/metodologias_comunicacion.md`. They are
merged into this fixed template (same headings every time, one concept per
message, ~300–450 words + diagram or code):

0. **Where it lives** — topic → subtopic → concept ↔ neighbour concepts.
1. **In one sentence** — what it is, what problem it solves, the key trick
   (answer first / BLUF).
2. **Why it exists** — 2–3 line story: problem → naive approach fails → key idea.
3. **Analogy → mapping table** — 3–5 rows + where the analogy breaks.
4. **Mechanism step by step** — for theory: ASCII diagram with numbered
   arrows (e.g. data → channel → perception). For code: the pipeline with
   numbered steps, showing the data frame shape before and after each step
   (wide → long, rows/columns), and the chart it produces.
5. **Cost / trade-off and contrast** — e.g. pie vs bars, absolute vs
   normalised choropleth, static ggplot vs Shiny vs Tableau.
6. **Exam traps** — 2–3 bullets (e.g. `geom_bar()` without
   `stat = "identity"`, forgetting to normalise, rainbow palette).
7. **Model exam answer** — theory: 3–6 lines (thesis + justification +
   example). Code: the minimal, runnable chunk the student would write.
8. **Your turn** — a "why?" question, "rewrite the code / steps without
   looking", a variation (another dataset, another geom). Wait for the answer
   and give feedback; bring the concept back mixed with others the next day.

Adapt: once the student masters a topic, skip sections 2–3 (worked detail
hurts experts). Short on time → keep 1, 4, 7, 8. The analogy never replaces
the technical answer.

## 5. Progress tracking

Keep `estudio/progreso.md` updated (create it on first study session): per
subtopic — date studied, self-rated confidence (1–5), questions failed, code
items written without help (yes/no). Use it to choose what to review next
(weakest + most important first).
