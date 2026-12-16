# Módulo 9 — Formularios Avanzados con JavaScript

Objetivo: llevar las conferencias 35–38 y el laboratorio del módulo 9 al estándar de las conferencias 19–34 (ES+PT). Rama: `main` directa. Entrega: commits por conferencia. Runner: `npm run build` + `npm run format:check`.

## Specs

- S1: cada conferencia se reescribe al estándar: helpers locales `Code`/`Subhead`/`Preview`/`LivePreview` + `BASE_CSS`/`buildDoc`, bloques `SectionTitle`, `Subhead`, `Step`, `Callout`, `ConceptCard`, `CodeTabs` y una tabla con `tableHead`. Se elimina `CodeBlock` suelto y los `h3`/`h4` planos.
- S2: el alcance lo fija `src/data/course-content.tsx` para el módulo 9: 35 "Interactividad de Formularios I: Captura y Envío de Datos" (`submit`, `event.preventDefault()`, `FormData`, acceso a campos); 36 "Interactividad de Formularios II: Validación del lado del Cliente" (HTML5, pseudo-clases CSS, validación JS personalizada); 37 "Interactividad de Formularios III: Servicios Externos" (API, `fetch`, envío de formulario a Formspree); 38 "Almacenamiento del Lado del Cliente y JSON" (JSON, `stringify`/`parse`, `localStorage`).
- S3: se conservan las cuatro tareas originales con sus consignas: ES "📝 Tarea: Formulario de Registro Básico" (35), "📝 Tarea: Mejorando el Formulario de Registro" (36), "📝 Tarea: Conecta tu Formulario de Contacto" (37), "📝 Tarea: Guardando las Preferencias del Usuario" (38); en PT "📝 Tarefa: Formulário de Registo Básico", "📝 Tarefa: Melhorando o Formulário de Registo", "📝 Tarefa: Conecte o seu Formulário de Contato", "📝 Tarefa: Guardando as Preferências do Utilizador".
- S4: registro ES en voseo ("Creá", "Movés"), igual que 27–34; PT con `seu/sua` e imperativos em você ("Crie"/"Escreva") en las conferencias y em tu ("Cria"/"Confirma") en el laboratorio.
- S5: al menos tres demos que se ejecuten de verdad por conferencia: todo `#id` que consulta el JS existe en su HTML, JS válido, salida real. Imprime la salida en un elemento con clase `salida`.
- S6: paridad ES/PT exacta: mismas secciones y mismo número de `SectionTitle`, `Subhead`, `Step`, `Callout`, `ConceptCard`, `CodeTabs`, `LivePreview`, tabla y filas, en el mismo orden.
- S7: sin dependencias nuevas; `npm run build` y `npm run format:check` en verde; exports `Lecture35Es`/`Lecture35Pt` (y análogos 36–38) sin cambios.
- S8: `LivePreview` usa `iframe sandbox="allow-scripts"` (origen opaco, sin `allow-same-origin`): `localStorage` tira `SecurityError` en el preview. La conferencia 38 usa un store en memoria con la misma API dentro de la demo y un `Callout` que lo aclara. No se afloja el `sandbox`.
- S9: la conferencia 37 enseña el contrato formulario → servicio (`FormData` → POST → estado de éxito/error), no la mecánica de Promises/`async`/`await` ni el API de `fetch`: eso pertenece a 39–42 (módulo 10). El endpoint externo no existe en el preview, así que las demos usan un servicio simulado determinista y un `Callout` lo dice explícitamente.
- S10: el módulo 9 incluye laboratorio con ids 46–50 (continúa el 45 del módulo 8) cableado en `App.tsx`, `laboratorio-page.tsx`, `sidebar.tsx`, `src/locales/translations.ts` y casos 46–50 en `expected-previews.tsx`. El laboratorio del módulo 6 (ids 31–35) sigue sin existir ni cablearse.

## Tasks

- T1 (S5, S8, S9) Extensión del arnés `verify-live.cjs` antes de escribir: `FormData` sobre el mini-DOM, store tipo `localStorage`, `fetch` thenable sincrónico, `window` y disparo sobre `input` de email/password y `textarea`. Route: inline. Estado: verificado — regresión sobre 31 y 34: 6 demos, 0 fallas.
- T2 (S1–S7) Conferencia 35 ES+PT: captura y envío. Route: delegada (unit paralela, archivos propios). Estado: verificado — paridad exacta (Step 20 tras completar 3 steps en PT), 3 demos por idioma, 0 fallas.
- T3 (S1–S7) Conferencia 36 ES+PT: validación HTML5 y JS. Route: delegada (unit paralela, archivos propios). Estado: verificado por spot check — paridad exacta (SectionTitle 13, Subhead 11, Step 20, Callout 6, ConceptCard 3, CodeTabs 5, LivePreview 3, table 1, tr 4), 3 demos por idioma, 0 fallas. Nota: dos tokens cirílicos `не` corruptos en la consigna PT original se normalizaron a `não`.
- T4 (S1–S7, S9) Conferencia 37 ES+PT: servicio externo simulado. Route: delegada (unit paralela, archivos propios). Estado: verificado — paridad exacta (Subhead 9, Step 19, CodeTabs 3, LivePreview 3, table 1, tr 5), 3 demos por idioma, 0 fallas. El arnés exponía `fetch` como parámetro y chocaba con `const fetch` de la demo; se corrigió el arnés para exponer los globals en `window`.
- T5 (S1–S7, S8) Conferencia 38 ES+PT: JSON y store simulado. Route: delegada (unit paralela, archivos propios). Estado: verificado — paridad exacta (Step 20, CodeTabs 5, LivePreview 3, table 1, tr 5), 3 demos por idioma, 0 fallas. Corregido `#nombre` huérfano en PT 38 (HTML usa `#nome`); el arnés aprendió `form.reset()`.
- T6 (S10) Laboratorio del módulo 9 (ids 46–50) + cableado de ruta, sidebar, i18n y previews. Route: inline. Estado: escrito — `labModulo9` con ids 46–50, ruta `/laboratorio/modulo-9`, gate en sidebar, claves `lab.module9`/`lab.subtitle9` en ES y PT, casos 46–50 en `expected-previews.tsx`. Pendiente de verificación con build.
- T7 (S7) Cierre: paridad ES/PT, demos ejecutadas, ids, `format:check` y `build`. Route: inline. Estado: verificado — 8 archivos con paridad exacta, 24 demos con 0 fallas, `npm run format:check` en verde, `npm run build` en verde (tsc + vite, 2887 módulos). Las 8 tareas originales conservadas.

Forecast: 4 conferencias × ~680 líneas × 2 idiomas + laboratorio ≈ 6.200 líneas autoradas. Estrategia de entrega: `ask-on-risk` (al pedir push/PR, elegir cadena de PRs).

## Log

- L1 (2026-12-16): "módulo 9". Análisis: el módulo 9 son las conferencias 35–38, las cuatro en estado legacy (194–226 líneas por idioma, 4–5 `CodeBlock`, `h3`/`h4` planos, 0 demos, 0 tablas) con tarea propia. No hay laboratorio del módulo 9; por numeración (el módulo 8 cerró en 45) le corresponden los ids 46–50. Dos restricciones nuevas frente al módulo 8: el `sandbox` del preview bloquea `localStorage` y la conferencia 37 usa `fetch` que solapa con el módulo 10.
- L2 (2026-12-16): aprobación del usuario: "Plan completo (Recommended)" al plan 35 → 36 → 37 → 38 → laboratorio 46–50, con store simulado en la 38, servicio simulado en la 37, ambos aclarados en el material, y límite duro con el módulo 10. Decisión: extender el arnés antes de escribir; no aflojar el `sandbox` del iframe.
- L3 (2026-12-16): espejo Engram pendiente: `mem_save` respondió "could not confirm Engram session registration" al crear el documento. El archivo local es la fuente y se resincronizará cuando el servicio responda. Los tres workers restantes (35, 37, 38) se cortaron por "Free usage limit reached" después de escribir los archivos; el cierre se hizo inline: se completaron 3 Steps en PT 35, se corrigió `#nombre` en PT 38 y se ajustó el arnés (`fetch`/`localStorage`/`FormData` como globals de window, `form.reset()`). Confirmación del usuario: "sigue" y "pushea".
- L4 (2026-12-16): cierre verificado. Paridad exacta en 35–38 ES/PT; 24 demos ejecutadas con 0 fallas; `npm run format:check` y `npm run build` en verde. Módulo 9 completo: conferencias 35–38 + laboratorio 46–50 cableado. No se pushea hasta la orden explícita del usuario (dada en este turno).

Locator: odd/tasks/modulo-9-formularios.md
