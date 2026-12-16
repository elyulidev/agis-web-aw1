# Módulo 8 — Recorrido del DOM y Eventos de Usuario

Objetivo: llevar las conferencias 31–34 y el laboratorio del módulo 8 al estándar de las conferencias 19–30 (ES+PT). Rama: `main` directa. Entrega: commits por conferencia. Runner: `npm run build` + `npm run format:check`.

## Specs

- S1: cada conferencia se reescribe al estándar de 19–30: helpers locales `Code`/`Subhead`/`Preview`/`LivePreview` + `BASE_CSS`/`buildDoc`, y bloques `SectionTitle`, `Subhead`, `Step`, `Callout`, `ConceptCard`, `CodeTabs`, tablas con `tableHead`. Se elimina `CodeBlock` suelto y los `h3`/`h4` planos.
- S2: el alcance es el que fija `src/data/course-content.tsx` para el módulo 8: 31 "Recorrido del DOM" (parentElement, closest, children, first/lastElementChild, next/previousElementSibling, childNodes vs children), 32 "Eventos I: addEventListener" (registro, `removeEventListener`, objeto `event`, `preventDefault`), 33 "Eventos II: tipos comunes" (mouse, teclado, formulario, ventana/documento), 34 "Eventos III: delegación y optimización" (burbujeo, `target` vs `currentTarget`, delegación, beneficios).
- S3: se conservan las cuatro tareas originales: "Deconstruyendo una Tarjeta" (31), "Saludo Personalizado" (32), "Contador de Caracteres" (33) y "Lista de Tareas con Eliminación Delegada" (34), con sus consignas.
- S4: registro ES en voseo ("Creá", "Movés"), igual que las conferencias 27–30; PT con `seu/sua` e imperativos en você ("Crie"/"Escreva") en las conferencias y en tu ("Cria"/"Confirma") en el laboratorio.
- S5: al menos tres demos en vivo que funcionen de verdad por conferencia: todo `#id` consultado por el JS existe en su HTML, el JS es válido y la salida mostrada es la real.
- S6: paridad ES/PT: mismas secciones, mismo número de `Subhead`, `Step`, `Callout`, `ConceptCard`, tablas y demos, en el mismo orden.
- S7: sin dependencias nuevas; `npm run build` y `npm run format:check` en verde; los componentes exportados siguen llamándose `Lecture31Es`/`Lecture31Pt` (y análogos).
- S8: el módulo 8 incluye el laboratorio (ids 41–45, continúa el 40 del módulo 7) y su cableado en `App.tsx`, `laboratorio-page.tsx`, `sidebar.tsx` y `locales/translations.ts`, más los casos 41–45 en `ExpectedPreview`. El laboratorio del módulo 6 (ids 31–35) sigue pendiente y sin cablear.
- S9: sin solapamiento entre 32, 33 y 34. 32 enseña a registrar/quitar listeners, el objeto `event` y `preventDefault`; 33 es el catálogo de tipos con demos de mouse, teclado y formulario; 34 es burbujeo, `target` vs `currentTarget`, delegación y cuándo no delegar. Ninguna repite la teoría de otra.

## Tasks

- T1 (S1–S7) Conferencia 31 ES+PT + extensión del arnés a eventos. Route: inline. Estado: verificado — 6 secciones ("Ver el árbol, no solo el elemento", "Subir: parentElement y closest", "Bajar: children y sus atajos", "Lateral: hermanos y la trampa del texto", "Qué método usar", tarea), 3 ConceptCard (subir/bajar/lateral), 20 Step, 3 demos ejecutadas con el arnés (demo 1: `parentElement: p`, `closest(".tarjeta-cuerpo"): tarjeta-cuerpo`, `closest(".tarjeta"): tarjeta`, `closest(".inexistente"): null`; demo 2: `children.length: 3` frente a `childNodes.length: 7`, `firstElementChild: Manzana`, `lastElementChild: Plátano`, `después del for: Naranja (fruta)`; demo 3: `previousElementSibling: Caja uno`, `nextElementSibling: Caja tres`, `nextSibling: nodo de texto`), 1 tabla de 4 columnas × 6 filas, 6 Callout, 5 CodeTabs, 13 apariciones de `SectionTitle`; `npm run build` OK; paridad ES/PT idéntica (SectionTitle 13, Subhead 7, Step 20, Callout 6, ConceptCard 3, CodeTabs 5, LivePreview 3, tabla 1, tr 7); todos los `#id` consultados por el JS existen en su HTML. El arnés sumó `closest`, `matches`, `firstElementChild`, `nextSibling`, `previousSibling`, `nextElementSibling`, `previousElementSibling`, `removeEventListener`, `getElementById` y un `dispatch` con burbujeo, `currentTarget`, `preventDefault`/`defaultPrevented` y `stopPropagation`. Commit `feat(conf31)`.
- T2 (S1–S7) Conferencia 32 ES+PT: `addEventListener`, `removeEventListener`, objeto `event`, `preventDefault`. Route: inline. Estado: pendiente.
- T3 (S1–S7) Conferencia 33 ES+PT: tipos de eventos comunes. Route: inline. Estado: pendiente.
- T4 (S1–S7) Conferencia 34 ES+PT: burbujeo y delegación. Route: inline. Estado: pendiente.
- T5 (S1, S5–S9) Laboratorio del módulo 8 (ids 41–45) + cableado de ruta, sidebar, i18n y previews. Route: inline. Estado: pendiente.
- T6 (S8) Cierre del módulo: build, format:check, paridad ES/PT de las cuatro conferencias y verificación de demos. Route: inline. Estado: pendiente.

Forecast: 4 conferencias × ~680 líneas × 2 idiomas + laboratorio ≈ 6.200 líneas autoradas. Estrategia de entrega: `ask-on-risk` (al pedir push/PR, elegir cadena de PRs).

## Log

- L1 (2026-12-16): "pasemos al siguiente módulo. Analiza y dime lo que piensas". Análisis: el módulo 8 son las conferencias 31–34 (Recorrido del DOM, Eventos I, Eventos II, Eventos III), las cuatro en estado legacy (186–238 líneas por idioma, 3–7 `CodeBlock` cada una, `h3` planos, 0 demos, 0 tablas) y con tarea propia en cada una. El laboratorio del módulo 8 no existe; siguiendo la numeración (módulo 7 usa 36–40) le corresponden los ids 41–45. Los laboratorios del módulo 6 (31–35) siguen sin existir.
- L2 (2026-12-16): aprobación del usuario: "sí" al orden 31 → 32 → 33 → 34 → laboratorio, con el mismo estándar (6 secciones, 3 demos ejecutadas) y documento ODD del módulo 8. Decisión técnica: extender el arnés de demos a eventos antes de escribir las conferencias, porque `LivePreview` solo sabía despachar `click` sin burbujeo y sin `preventDefault`, `closest`, hermanos ni teclado; sin eso las demos de este módulo no se pueden ejecutar, que es la regla que se viene respetando. Decisión de alcance: 32 = registro y objeto `event`; 33 = catálogo de tipos; 34 = burbujeo y delegación, para no repetir teoría (S9).

Locator: odd/tasks/modulo-8-eventos.md
