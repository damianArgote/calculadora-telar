# Mariposa Dorada · Calculadora de telar y tapiz

App mobile-first (Angular + PWA) para calcular el material de cada trabajo de telar y tapiz
sin desperdiciar, con las fórmulas que enseña Susy D'Ippolito (Mariposa Dorada, taller de telar y tapiz aborigen).

## Documentación

| Archivo | Contenido |
|---|---|
| [`docs/01-conocimiento-susy.md`](docs/01-conocimiento-susy.md) | Fórmulas, casos de prueba y fuentes (transcripciones de sus videos) |
| [`docs/02-producto-y-diseno.md`](docs/02-producto-y-diseno.md) | Requisitos, concepto interactivo, direcciones de diseño, paleta y stack |
| [`AGENTS.md`](AGENTS.md) | Estado actual y próximos pasos para la siguiente sesión |
| `design/telar-calculadora/` | Artboards HTML de gentle-design (`01-telar-vivo.html`) |

## Estado

v1 en la rama `feat/telar-vivo`: la dirección **Telar vivo** implementada en Angular 22 como PWA.

- Telar dibujado que se arrastra (ancho, largo y flecos), con alternativa por teclado.
- Conteo de dientes del peine propio en un tramo a elección (Madera, Estándar y Fino son solo puntos de partida).
- Ovillos a comprar con peso y metros por kilo editables (solo urdimbre, sin trama).
- Próxima entrega: "Mis trabajos" (IndexedDB), modo urdir y precio.

## Desarrollo

| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias |
| `npm start` | Servidor de desarrollo en `http://localhost:4200` |
| `npm test` | Pruebas (Vitest): motor de cálculo con los casos de Susy y la pantalla |
| `npm run build` | Build de producción con service worker en `dist/telar/browser` |

Código:

| Ruta | Contenido |
|---|---|
| `src/app/engine/warp.ts` | Motor de cálculo puro (fórmulas de `docs/01`) |
| `src/app/loom/` | Telar en SVG con arrastre y teclado |
| `src/app/stepper/` | Campo numérico con botones − / + |
| `src/app/presets.ts` | Trabajos de partida: muestra, bufanda y ruana corta |
| `odd/tasks/telar-vivo.md` | Especificación y registro de esta entrega |
