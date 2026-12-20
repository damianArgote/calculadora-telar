# Contexto para agentes: Mariposa Dorada · Calculadora de telar

Leé primero `docs/01-conocimiento-susy.md` y `docs/02-producto-y-diseno.md`.

## Reglas del proyecto

- Las fórmulas son **de Susy**. No inventes márgenes ni constantes: lo que no figura en `docs/01` se marca como propuesta y se le confirma a ella.
- El motor de cálculo es TypeScript puro y testeado. Sus casos de prueba son la muestra (40 hebras de 1,60 m), la bufanda (4,50 m) y la ruana (112 hebras de 3,60 m).
- La interfaz es interactiva (se manipula el telar o la receta), mobile first y accesible: cada control que se arrastra tiene alternativa por teclado y `aria`, y se respeta `prefers-reduced-motion`.
- Textos de la interfaz en español rioplatense; código, identificadores y commits en inglés.
- Stack: Angular moderno (standalone, signals, control flow), `@angular/pwa` e IndexedDB para "Mis trabajos".

## Estado al 2026-12-20

- [x] Investigación: fórmulas extraídas de 6 videos (ver `docs/01`).
- [x] Concepto de producto y 3 direcciones definidas (ver `docs/02`).
- [x] Artboard `design/telar-calculadora/01-telar-vivo.html` (telar SVG que se arrastra, con resultados en vivo).
- [ ] Artboards `02-receta-de-susy.html` y `03-mesa-de-taller.html`, agregados a `design.json`.
- [ ] Abrir el canvas (`gentle_design` con `action: "open"`, slug `telar-calculadora`) y elegir la dirección con la usuaria.
- [ ] Confirmar con Susy: la densidad real del peine estándar (sus conteos dan ~1,35 dientes/cm, no 1,5), cómo calcula la trama y el peso de un ovillo típico.
- [ ] Implementación: scaffold de Angular y PWA, motor de cálculo con pruebas y luego la dirección elegida.

## Nota

El proyecto se creó desde una sesión parada en la carpeta de instalación de Gentle Shell.
Abrí la nueva sesión **en esta carpeta** para que `gentle_design` encuentre `design/`.
