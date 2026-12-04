# Módulo 6 — Funciones y Alcance en JavaScript

Objetivo: llevar las conferencias 23–26 y el laboratorio del módulo 6 al estándar de las conferencias 19–22 (ES+PT). Rama: `main` directa. Entrega: commits por conferencia. Runner: `npm run build` + `npm run format:check`.

## Specs

- S1: cada conferencia del módulo 6 se reescribe al estándar de las conferencias 19–22: helpers locales `Code`/`Subhead`/`Preview`/`LivePreview` + `BASE_CSS`/`buildDoc`, y bloques `SectionTitle`, `Subhead`, `Step`, `Callout`, `ConceptCard`, `CodeTabs`, tablas con `tableHead`. Se elimina `CodeBlock` suelto y los `h3`/`h4` planos.
- S2: el alcance de la conferencia 23 es el que fija `src/data/content/../course-content.tsx` — "Funciones I: Declaración y Expresión": qué es una función, declaración de función, parámetros y argumentos, `return`, expresión de función, y la diferencia declaración/expresión (el hoisting solo se anuncia: se enseña en la 25).
- S3: se conserva la tarea existente "La Calculadora Universal": cuatro funciones por declaración (`sumar`, `restar`, `multiplicar`, `dividir`), las mismas cuatro por expresión en constantes aparte, prueba de las ocho con `console.log` descriptivos, y reto opcional de división por cero.
- S4: registro como en las vecinas: ES en tú ("Escribe", "Abre"), igual que 19–22; PT con `seu/sua` e imperativos tipo "Crie", igual que pt 19–22. Nada de voseo en conferencias.
- S5: al menos tres demos en vivo que funcionen de verdad: todo `#id` consultado por el JS debe existir en su HTML, el JS debe ser sintácticamente válido y la salida mostrada debe ser la real.
- S6: paridad ES/PT: mismas secciones, mismo número de `Subhead`, `Step`, `Callout`, `ConceptCard`, tablas y demos, en el mismo orden.
- S7: sin dependencias nuevas; `npm run build` y `npm run format:check` en verde; el componente exportado sigue llamándose `Lecture23Es`/`Lecture23Pt`.

## Tasks

- T1 (S1–S7) Conferencia 23 ES+PT: 6 secciones, 3 ConceptCard, 9 Step, 3 demos en vivo, 1 tabla comparativa declaración/expresión, 5 Callout, tarea de la calculadora. Route: inline. Estado: verificado — `npm run build` OK; `npm run format:check` OK; paridad ES/PT idéntica (SectionTitle 6, Subhead 6, Step 9, Callout 5, ConceptCard 3, CodeTabs 10, LivePreview 3, filas de tabla 4); 3 demos por idioma con sintaxis válida y 10 `#id` consultados, todos presentes en su HTML. Commit: `feat(conf23)` en este commit.
- T2 (S1–S7) Conferencia 24 ES+PT: arrow functions y callbacks. Route: inline. Estado: verificado — 6 secciones, 3 ConceptCard, 8 Step, 3 demos en vivo (arrow vs clásica, callbacks, map/filter/forEach), 2 tablas (métodos de array; `this`/`new`/`arguments`), 6 Callout, 8 CodeTabs; `npm run build` OK; `npm run format:check` OK; paridad ES/PT idéntica (SectionTitle 6, Subhead 4, Step 8, Callout 6, ConceptCard 3, CodeTabs 8, LivePreview 3, filas 8); 3 demos por idioma con sintaxis válida y 13 `#id` consultados, todos presentes en su HTML; ES sin voseo, PT sin español. Commit: `feat(conf24)` en este commit.
- T3 (S1–S7) Conferencia 25 ES+PT: alcance y hoisting. Route: inline. Estado: verificado — 6 secciones, 3 ConceptCard, 7 Step, 3 demos en vivo ejecutadas de verdad con un stub de DOM (bloque `var`/`let` en 3 pasos, hoisting de `var` y funciones, TDZ de `let`/`const`), 2 tablas (var/let/const; hoisting por tipo), 5 Callout, 11 CodeTabs; `npm run build` OK; `npm run format:check` OK; paridad ES/PT idéntica (SectionTitle 6, Subhead 4, Step 7, Callout 5, ConceptCard 3, CodeTabs 11, LivePreview 3, filas 9); 5 `#id` consultados, todos presentes; salidas de las demos comprobadas (incluye `ReferenceError: queda is not defined` y `Cannot access 'edad' before initialization`); ES sin voseo, PT sin español. Commit: `feat(conf25)` en este commit.
- T4 (S1–S7) Conferencia 26 ES+PT: `this`, objetos y clases. Route: inline. Estado: pendiente.
- T5 (S1, S5–S7) Laboratorio del módulo 6 (ids 31–35) + cableado de ruta, sidebar e i18n. Route: inline. Estado: pendiente.

## Log

- L1 (2026-12-04): "seguimos para el módulo 6. Conferencia 23". La `23` actual es contenido viejo (221 líneas, `CodeBlock` suelto, `h3`/`h4` planos, sin demos ni pasos) y está por debajo del estándar de 19–22. Se reescribe ES+PT al estándar, conservando la tarea de la calculadora. Se crea este documento antes del primer write.
- L2 (2026-12-04): "sí" (a seguir con la 24). La 24 era contenido viejo (239/232 líneas, `CodeBlock` suelto, `h3`/`h4` planos, sin demos); reescrita ES+PT al estándar conservando la tarea "Procesador de Datos de Estudiantes". Commit `0d70a9c`.
- L3 (2026-12-04): "sí" (a seguir con la 25). Reescrita ES+PT: 6 secciones, 3 demos que se ejecutan de verdad (bloque, hoisting, TDZ), 2 tablas y la tarea "Predice el Resultado" conservada con sus 3 fragmentos. Se encontró y corrigió un bug en la demo de bloque: el primer diseño hacía un clic por sentencia y el `var` se perdía entre llamadas (cada clic era otra invocación de la función); ahora `calcular()` resuelve las tres líneas en una sola llamada y el botón solo las revela. Las salidas se validaron ejecutando las demos con un stub de DOM: `undefined`, `Hola, Ana` y los dos `ReferenceError` con el mensaje real de V8. Commit `feat(conf25)`.
