# Feature: Telar vivo (v1)

Implement design direction 01 "Telar vivo" as an Angular PWA with a pure, tested calculation engine.
Source of formulas: `docs/01-conocimiento-susy.md`. Design: `design/telar-calculadora/01-telar-vivo.html`.

## Specs

- S1 Stack: "usemos angular moderno y que la app sea pwa que sea interactivo respnsive first mobile, que no sea una simple calculadora donde poner datos". Standalone components, signals, control flow, `@angular/pwa`.
- S2 Scope (user choice): "Telar vivo + motor + PWA (recomendado)" — "Scaffold de Angular y PWA, motor testeado, la pantalla del telar con presets de trabajos. Guardar y Urdir quedan para la próxima entrega".
- S3 Engine is pure TypeScript and tested; the UI never calculates by itself. Test cases from `docs/01`:
  - Muestra: ancho 30, largo 50, sin flecos, desperdicio 30 → "40 hebras de 1,60 m; en el urdidor medir 80 cm; con 2 ovillos, 20 vueltas" (comb counted: 40 teeth in 32 cm).
  - Bufanda: largo 180, flecos 15, desperdicio 30 → "hebra de 4,50 m (225 × 2)".
  - Ruana corta: "ancho 80 → 82; largo 120, flecos 20, desperdicio 40; peine estándar" → "112 hebras de 3,60 m; en el urdidor medir 1,80 m; con 4 ovillos, 28 vueltas" (comb counted: 112 teeth in 82 cm).
- S4 Formulas: ancho real = ancho + 1 cm por lado; hebras = dientes que entran en el ancho real, medidos desde el centro hacia cada lado; largo de hebra = (largo + flecos + desperdicio) × 2; urdidor = la mitad; vueltas con N ovillos = hebras ÷ N; desperdicio 30 cm, 40 en piezas grandes.
- S5 Comb density (user choice): "Dientes contados en un tramo a elección" — "Por ejemplo 112 dientes en 82 cm. Es lo que hace Susy y da su número exacto". Madera/Estándar/Fino load 15/30/50 teeth in 20 cm as starting values.
- S6 Yarn (user choice): "Editables, con 100 g y 4/7 por defecto" — "La alumna ajusta el peso del ovillo y los metros por kilo de su etiqueta". gramos = metros ÷ (metros por kilo) × 1000; ovillos = ceil(gramos ÷ gramos por ovillo) [PROPUESTA], showing leftover.
- S7 Interaction like the artboard: drag the comb handles for width, the bottom handles for length and fringe; every dragged control has keyboard alternative and `aria`; respect `prefers-reduced-motion`; waste toggle 30/40 always reflects the value used.
- S8 UI copy in Rioplatense Spanish; code, identifiers and commits in English.

## Tasks

| ID | Specs | Route | Commit |
|---|---|---|---|
| T0 | — | inline: commit existing docs/design | |
| T1 | S1 | inline: scaffold Angular 22 + PWA | |
| T2 | S3 S4 S5 S6 | inline, test-first: `src/app/engine` | |
| T3 | S2 S5 S6 S7 S8 | inline: telar vivo screen + presets | |
| T4 | — | inline: README/AGENTS update, close | |

## Log

- L1 (user): "me gusto el diseño implementemos"
- L2 decisions: scope "Telar vivo + motor + PWA (recomendado)"; comb "Dientes contados en un tramo a elección"; yarn "Editables, con 100 g y 4/7 por defecto".
- L3 interpretation [CONFIRMAR CON SUSY]: teeth per side = floor(half real width × teeth/span) (teeth that fit), hebras = 2 × per side. Bufanda preset width 20 cm is a starting value [PROPUESTA], not from Susy.
