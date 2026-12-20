# Producto y diseño

## Objetivo

Una app para Susy (Mariposa Dorada) y sus alumnas: calcular el material de cada trabajo
de telar y tapiz para **no desperdiciar** material, y opcionalmente ponerle precio.

## Requisitos del usuario (textuales)

- "usemos angular moderno y que la app sea pwa que sea interactivo respnsive first mobile, que no sea una simple calculadora donde poner datos"
- Pedido original: "quiero hacer una calculadora para telar y tapices tengo una conocida que da clases y necesita una calculadora para cada trabajo que necesita para no desperdiciar material"

## Concepto: la app *es* el telar

No hay formularios: se manipulan los objetos del taller.

| Momento | Interacción |
|---|---|
| Elegir el trabajo | Se parte de sus proyectos (ruana, bufanda, muestra, tapiz, chal), con sus números. Nunca de una pantalla vacía |
| Ancho | Se arrastra sobre un peine dibujado y las hebras aparecen en vivo; al cambiar entre madera, estándar o fino se ve la densidad |
| Largo y flecos | Se estira el paño y los flecos crecen; el desperdicio aparece con su SUSYTIP (30 o 40 cm) |
| Compra | El resultado son ovillos dibujados, con el sobrante: así se evita el desperdicio |
| Urdir | Modo taller: un contador gigante de vueltas que agrupa de a 10, para usar con las manos ocupadas |
| Precio | Barra apilada con visibles, desgaste, tiempo y ganancia, y un control deslizante para el % de ganancia |
| Mis trabajos | Se guardan sin conexión (PWA), porque en el taller no siempre hay wifi |

Identidad visual: dorado de mariposa, lana cruda, tinta marrón, terracota y la **guarda pampa**
como motivo (ella vende un cuadernillo de guardas aborígenes).

## Direcciones de diseño (gentle-design)

Carpeta: `design/telar-calculadora/` (manifiesto en `design.json`).

| # | Dirección | Estado | Compromiso |
|---|---|---|---|
| 01 | **Telar vivo**: el telar en SVG ocupa la pantalla y todo se ajusta tocándolo | ✅ artboard hecho | Lo más interactivo y memorable; lo más costoso de construir y accesible solo si los controles tienen alternativa por teclado |
| 02 | **Receta de Susy**: un paso por pantalla, como sus videos, con un tip en cada paso; termina en "Cortá N hebras de X m" | ⏳ pendiente | Lo más didáctico para principiantes; más lento para quien ya sabe |
| 03 | **Mesa de taller**: lista de trabajos y una ficha viva con números editables, modo urdir y precio | ⏳ pendiente | Lo más rápido para uso repetido; menos guiado |

Paleta inicial propuesta, que todavía no es un sistema aprobado:

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#fbf6ec` | Fondo (lana cruda) |
| `--paper-2` | `#f3ead9` | Superficies secundarias |
| `--ink` | `#2b1d14` | Texto principal |
| `--ink-soft` | `#5e4a3b` | Texto secundario |
| `--gold` | `#c8961e` | Marca y hebras |
| `--gold-deep` | `#7d5a0c` | Dorado con contraste suficiente para texto y bordes |
| `--terra` | `#a84a24` | Foco y acento |
| `--line` | `#e3d6bf` | Bordes |
| Tipografía | Georgia para títulos; `system-ui` para el cuerpo | |

## Stack decidido

- **Angular moderno**: standalone components, signals, control flow `@if`/`@for` y zoneless si es viable.
- **PWA**: `@angular/pwa` (service worker y manifest) para que funcione sin conexión y se pueda instalar.
- **Mobile first** y responsive.
- Persistencia local de "Mis trabajos" con IndexedDB.
- El motor de cálculo va en un módulo TypeScript **puro y testeado**, con los casos de `01-conocimiento-susy.md` como pruebas. La interfaz nunca calcula por su cuenta.
- Monetización y MCP quedan fuera del alcance de la v1 (se habló de eso: primero tiene que resolver bien el problema).
