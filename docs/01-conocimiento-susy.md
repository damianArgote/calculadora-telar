# Conocimiento de dominio: fórmulas de Susy D'Ippolito (Mariposa Dorada)

Fuente única de verdad para los cálculos de la app. Todo lo que figura acá sale de
transcripciones de sus videos (extraídas el 2026-12-20). Lo que NO sale de ella está
marcado como **[PROPUESTA]** o **[CONFIRMAR CON SUSY]**.

## Quién es

- **Mariposa Dorada — Taller de telar y tapiz aborigen** (Llamkellamke Millán, en mapuche).
- Docente: Susy D'Ippolito. Firma sus consejos como **SUSYTIPS**.
- YouTube: `@mariposadoradatallerdetela5621` (~50 videos).
- Instagram: `@mariposadoradatelarytapiz` y `@mariposadoradataller`.
- Facebook: `facebook.com/SusyDIppolito`, grupo "Mariposa Dorada".
- Tienda: `mariposadorada2.mitiendanube.com` (vende el "Cuadernillo Guardas aborigen", 50+ patrones, $12.000).
- `mariposadorada.com.ar` ya no resuelve (DNS). La nota de Facebook sobre la técnica en telar María requiere iniciar sesión.

## 1. Urdimbre en telar de peine (telar María)

Videos: `Xx6BX16Gx5k` (Arrancamos el curso de telar María: urdimos), `B2RtQV5iLFE` (Ruana corta, parte I).

1. **Ancho real** = ancho deseado + **1 cm por lado**, por la merma que produce la tensión de la trama.
   - Cita: "siempre calculamos un centímetro de más de cada lado".
2. **Cantidad de hebras** = dientes del peine que entran en el ancho real.
   - Se mide desde la **marca del centro** del peine hacia cada lado (la mitad del ancho real).
   - SUSYTIP: marcarle al peine una seña cada 10 dientes para no contar cada vez.
3. **Largo de cada hebra** = `(largo + flecos + desperdicio) × 2`.
   - Es × 2 porque la hebra "entra por orificio y sale por ranura" (va y vuelve).
4. **Desperdicio** = **30 cm**, "ni más ni menos".
   - Excepción: en piezas grandes o de varias partes (por ejemplo la ruana, con espalda y delantera) deja **40 cm**: "prefiero que me sobre y no que me falte".
5. **Urdidor**: se mide **la mitad** del largo de la hebra, porque en el urdidor la hebra va y vuelve.
6. SUSYTIP: si urdís con **N ovillos juntos**, las vueltas son `hebras ÷ N` (112 ÷ 4 = 28).
7. SUSYTIP: si no tenés urdidor, alcanza con dos palitos en la tierra, en una maceta o en los travesaños de una silla, separados a la medida.

### Casos de prueba (números exactos de los videos)

| Caso | Entrada | Resultado según Susy |
|---|---|---|
| Muestra | ancho 30 cm, largo 50 (rodillo a rodillo), sin flecos, desperdicio 30 | **40 hebras** de **1,60 m**; en el urdidor medir 80 cm; con 2 ovillos, 20 vueltas |
| Bufanda | largo 180, flecos 15, desperdicio 30 | hebra de **4,50 m** (225 × 2) |
| Ruana corta | ancho 80 → 82; largo 120, flecos 20, desperdicio 40; peine estándar | **112 hebras** de **3,60 m**; en el urdidor medir 1,80 m; con 4 ovillos, 28 vueltas |

## 2. Peines y densidad

Video: `bDNpTcmT050` (Qué peine uso para este hilado).

| Peine | Nombre | Dientes en 20 cm | Para qué hilados |
|---|---|---|---|
| Madera | "de 15" | 15 | Gordos, mecha, flamé, cinta, sintéticos con pelo, hilos de 9 cabos |
| Estándar metálico (o de plástico) | "de 30" | 30 | Lanas medianas, como la de llama fina |
| Fino | "de 50" | 50 | Hilo peruano, macramé, cashmilon de bebé |

- **La trama puede ser de cualquier hilado**, porque no pasa por el peine. Pero con una trama muy gruesa conviene el peine de madera.
- **[CONFIRMAR CON SUSY]** En sus propios conteos el estándar da unos 1,35 dientes por cm (40 en 30 cm y 112 en 82 cm), no 1,5 (30 ÷ 20). La app tiene que permitir **cargar los dientes contados** del peine propio, y usar 15/30/50 solo como valores por defecto.

## 3. Hilados: de metros a gramos

- La etiqueta **"4/7"** significa **4 cabos** y **7.000 metros por kilo**. Ese segundo número da el grosor.
- `gramos = metros ÷ (metros por kilo) × 1000`.
- Los hilados vegetales (algodón, lino) pesan más que la lana: con el mismo peso rinden **menos metros**.
- Cuidados: polillas en las lanas naturales; lavar a mano en agua tibia o fría, nunca en el lavarropas.
- **[PROPUESTA]** `ovillos = ceil(gramos ÷ gramos por ovillo)` y mostrar el sobrante.

## 4. Bastidores (tapiz mural y bastidor cuadrado)

Videos: `-SlW0LKyERE` (Tapiz, parte II), `HsaImU7VS7M` (Bastidor cuadrado, parte I).

- Bastidor de clavos: los clavos van a **1 cm** de distancia y la urdimbre es **continua** (sin cortar hebras), con hilo de **6 cabos o más**.
- Tensión media: ni tan floja que toque la mesa ni tan dura que no se mueva.
- Bastidor cuadrado de 40 × 40: listones de 46 cm, **41 clavos por lado** más los 4 de las esquinas. Variantes de 30 × 30 (listones de 36 cm, 31 clavos por lado) y de 50 × 50 (listones de 56 cm).
- En bastidor recomienda lana **semigorda**; una gruesa queda pesada y rígida, y rinde poco.
- **No da una fórmula de cantidad** para bastidores. **[PROPUESTA]** calcular por muestra: pesar un cuadrado tejido y multiplicar por la cantidad de cuadrados, más un margen.

## 5. Precio de venta de una artesanía

Video: `eaoqYlRVlWU` (Cómo calculamos el valor de nuestras artesanías).

```
visibles    = material (gramos × precio/kg) + envoltorio, etiquetas, moño
desgaste    = 20% de visibles          (herramientas)
invisibles  = horas × valor_hora       (diseño, compra, producción, fotos y redes)
            + transporte + luz
costo       = visibles + desgaste + invisibles
precio      = costo + ganancia%        (ganancia sobre el costo; redondear)
```

- Ejemplo de la blusa (precios de 2021): 360 + 30 = 390; desgaste 78; 4 h × $150 = 600; transporte 60 → **costo 1.128**; +20% → **~$1.350**.
- Rechaza explícitamente "cobrar el material × 3": dos piezas con el mismo hilo pero distinta complejidad no valen lo mismo.
- La ganancia depende de la calidad de los materiales, la originalidad, la presentación y la puntualidad.
- El costo se reinvierte en el emprendimiento y la ganancia es para la artesana.

## Videos no revisados todavía (posibles fuentes)

Alfombra de trapillo (`GnidIoZ0vJM`), "Se terminó la urdimbre y te faltan 25 cm" (`JVpXcEyImoM`),
barracán (`idUYXowg-B4`), ruana parte II y III, guardas aborígenes (`pwxY6WQyKdI`, `8_VGs58Izgc`).

## Cómo extraer más transcripciones

En esta máquina no hay Python ni yt-dlp, y la API `timedtext` de YouTube devuelve vacío.
Lo que funciona: abrir el video en el navegador integrado (`browser`), hacer clic en `#expand`
y después en el botón "Mostrar transcripción", y leer los nodos
`ytd-transcript-segment-renderer, transcript-segment-view-model` del DOM.
