# Módulo 7 — Introducción al DOM (Document Object Model)

Objetivo: llevar las conferencias 27–30 y el laboratorio del módulo 7 al estándar de las conferencias 19–26 (ES+PT). Rama: `main` directa. Entrega: commits por conferencia. Runner: `npm run build` + `npm run format:check`.

## Specs

- S1: cada conferencia del módulo 7 se reescribe al estándar de las conferencias 19–26: helpers locales `Code`/`Subhead`/`Preview`/`LivePreview` + `BASE_CSS`/`buildDoc`, y bloques `SectionTitle`, `Subhead`, `Step`, `Callout`, `ConceptCard`, `CodeTabs`, tablas con `tableHead`. Se elimina `CodeBlock` suelto y los `h3`/`h4` planos.
- S2: el alcance de la conferencia 27 es el que fija `src/data/course-content.tsx`: "¿Qué es el DOM? y Selección de Elementos" / "O que é o DOM? e Seleção de Elementos". Se enseña: qué es el DOM (árbol de nodos), el objeto global `document`, selección clásica (`getElementById`, `getElementsByClassName`, `getElementsByTagName`) y moderna (`querySelector`, `querySelectorAll` con selectores CSS), `null` cuando no encuentra, y `HTMLCollection` (viva) vs `NodeList` (estática).
- S3: se conserva la tarea "Selecciona Todo" / "Selecione Tudo" con sus 6 consignas: `<h1>` por su ID, todos los `.nav-link`, todas las `<section>`, el `footer` con `querySelector` y su ID, el primer párrafo con clase `parrafo`/`paragrafo`, y todos los `<a>` dentro del `footer`. Se conservan los pares de archivos `selector_practice.html`/`selector_practice.js` (ES) y `pratica_seletores.html`/`pratica_seletores.js` (PT).
- S4: registro ES en tú ("Escribe", "Abre"), igual que 19–26; PT con `seu/sua` e imperativos tipo "Crie"/"Escreva", sin voseo y sin español.
- S5: al menos tres demos en vivo que funcionen de verdad: todo `#id` consultado por el JS debe existir en su HTML, el JS debe ser sintácticamente válido y la salida mostrada debe ser la real.
- S6: paridad ES/PT: mismas secciones, mismo número de `Subhead`, `Step`, `Callout`, `ConceptCard`, tablas y demos, en el mismo orden.
- S7: sin dependencias nuevas; `npm run build` y `npm run format:check` en verde; los componentes exportados siguen llamándose `Lecture27Es`/`Lecture27Pt` (y análogos).
- S8: el módulo 7 incluye el laboratorio (ids 36–40, siguiendo la numeración: lab 5 usa 26–30) y su cableado en `App.tsx`, `laboratorio-page.tsx`, `sidebar.tsx` y `locales/translations.ts`, porque hoy la app solo soporta los módulos 1–5. El laboratorio del módulo 6 (ids 31–35) sigue pendiente y sin cablear; no se da por hecho.

## Tasks

- T1 (S1–S7) Conferencia 27 ES+PT: qué es el DOM y selección de elementos. Route: inline. Estado: verificado — 6 secciones, 3 ConceptCard, 18 Step, 3 demos en vivo ejecutadas con un DOM mínimo (el árbol imprime `<div>`, `<h1>`, `<p>` → `<a>`, `<ul>` → 2 `<li>`; el buscador devuelve `2 elemento(s) → a, a` para `#lista a`, `2` para `p`, `1` para `.destacado` y `SyntaxError` para `##`; la colección viva pasa 3→4→5 mientras la estática queda en 3), 1 tabla (4 columnas × 3 filas), 6 Callout, 7 CodeTabs, 13 apariciones de `SectionTitle`; `npm run build` OK; `npm run format:check` OK; paridad ES/PT idéntica (SectionTitle 13, Subhead 7, Step 18, Callout 6, ConceptCard 3, CodeTabs 7, LivePreview 3, tabla 1, tr 4); 10 `#id` por idioma consultados por el JS, todos presentes en su HTML; los 3 demos de cada idioma compilan con `new Function`. Commit `feat(conf27)`.
- T2 (S1–S7) Conferencia 28 ES+PT: manipulación de contenido. Route: inline. Estado: pendiente.
- T3 (S1–S7) Conferencia 29 ES+PT: atributos, clases y estilos. Route: inline. Estado: pendiente.
- T4 (S1–S7) Conferencia 30 ES+PT: creación, eliminación y reemplazo de nodos. Route: inline. Estado: pendiente.
- T5 (S1, S5–S8) Laboratorio del módulo 7 (ids 36–40) + cableado de ruta, sidebar e i18n. Route: inline. Estado: pendiente.
- T6 (S8) Cierre del módulo: `npm run build`, `npm run format:check`, paridad ES/PT de las cuatro conferencias y verificación de demos. Estado: pendiente.

Forecast: ~4 conferencias × ~600 líneas × 2 idiomas + laboratorio ≈ 5.000 líneas autoradas. Estrategia de entrega: `ask-on-risk` (al pedir push/PR, elegir cadena de PRs).

## Log

- L1 (2026-12-09): "Trabajemos ahora en el módulo 7 primera conferencia. Analiza y dime". Análisis: la 27 actual es legacy (237 líneas por idioma, 3 secciones con `h3`/`h4`, 6 `CodeBlock`, 0 demos, 0 `Step`/`Callout`/`ConceptCard`/`CodeTabs`). El módulo 7 son las conferencias 27–30 y los labs solo están cableados para 1–5 (`App.tsx:44-60`, `laboratorio-page.tsx:106`, `sidebar.tsx:113-117`, `translations.ts`).
- L2 (2026-12-09): decisión del usuario: "Commitear 20 y 26 primero". Se commitearon `3f0ad10` (conf 20, problemas con `var`), `f60c4d5` (conf 26, POO al estándar) y `39559a0` (cierre de T4 del módulo 6 con evidencia). La 26 se verificó antes: 3 demos por idioma, sintaxis válida, todos los `#id` presentes, paridad ES/PT idéntica.
- L3 (2026-12-09): T1 reescrita ES+PT (237 → ~640 líneas por idioma): 6 secciones, 3 ConceptCard, 18 Step, 3 demos reales (árbol del DOM, buscador de selectores, colección viva vs estática), 1 tabla de `HTMLCollection`/`NodeList` y la tarea "Selecciona Todo" conservada con sus 6 consignas en `Step`. Las demos se validaron ejecutándolas contra un DOM mínimo propio (parser + motor de selectores + colección viva por Proxy), no solo con chequeo de sintaxis: `npm run build` y `npm run format:check` en verde, paridad ES/PT idéntica y 10 `#id` por idioma presentes en su HTML.
