# Identidad de Cay Sarah

## Logotipo (confirmado, F03–F05)
- Monograma **SS** que nace de la abstracción del perfil del catamarán: «Nace del agua. Nace del diseño». Valores del panel de concepto: fluidez, confianza, lujo, familia, experiencia, libertad.
- Wordmark **CAY SSARAH** con las dos S unidas en el monograma, y la línea **PUERTO LA CRUZ** debajo.
- Archivos originales: `CAYSARAH/caysarah.ai`, `CAYSARAH_VECTOR*.ai`, `SVG/Recurso 3GRUPO.svg` (wordmark blanco), `SVG/Recurso 4GRUPO.svg` (monograma blanco). En la app: `public/favicon.svg` (monograma azul) y `public/mono-white.svg`.
- No se redibuja ni se reemplaza. Se usa el archivo original en blanco sobre azul o en azul sobre claro.

## Tipografía
| Uso | Familia | Estado | Evidencia |
|---|---|---|---|
| Títulos | Michroma Regular | **Confirmada** como la fuente usada en los archivos del logo | XMP de `caysarah.ai` (fontFamily Michroma, Michroma-Regular.ttf); el SVG define «PUERTO LA CRUZ» en Michroma |
| Letras del wordmark | Trazadas a vector, con la ligadura SS personalizada | Confirmado que están trazadas; que partan de Michroma es lo más probable, no está probado | `Recurso 3GRUPO.svg` contiene trazos, no texto |
| Texto, etiquetas, botones | Manrope | Elegida por la app; compatible, no es parte del logo | `src/styles.css` |
| Datos técnicos | Manrope con cifras tabulares; JetBrains Mono solo para tablas de registro y lecturas de instrumentos | Provisional | — |

Notas de uso de Michroma:
- Solo tiene peso Regular (400) y es muy ancha: tamaños contenidos, nunca en párrafos.
- Licencia SIL Open Font License 1.1 (uso libre, también comercial).
- Cubre acentos del español, ñ, ü, °, %, ·, ×, ≈ y cifras. **No tiene la flecha «→»**: en títulos con flecha, el navegador la toma de otra fuente. Usar una flecha en SVG o escribir «a» / «–».

## Color (tokens en `tokens.css`)
| Token | Valor | Uso | Estado |
|---|---|---|---|
| `--cs-navy` | #13213A | Fondo de marca, texto principal | Confirmado (monograma azul del favicon, fondo del panel de concepto) |
| `--cs-white` | #FFFFFF | Logo sobre azul | Confirmado |
| `--cs-sand` | #C9B48C | Acento cálido (arena, detalles dorados del concepto) | De la app; tono exacto del concepto por confirmar |
| `--cs-sea` | #2A8C88 | Acento de mar, estados positivos de ruta | De la app |
| `--cs-turquoise` | #3FD3C2 | Agua de Los Roques en piezas nocturnas | Provisional (informe del viaje 1) |
| `--cs-coral` | #FF8A5C | Segundo acento en piezas nocturnas | Provisional |

## Retícula
12 columnas en escritorio (≥ 1100 px), 8 en tablet (700–1099 px), 4 en móvil; márgenes 16–48 px, ancho de contenido hasta 1240 px.

## Glass
Superficies con fondo semiopaco (≥ 72 % en claro, ≥ 64 % en oscuro), borde de 1 px con 12–18 % de opacidad, sombra suave con desplazamiento, desenfoque de 12–16 px, y respaldo sólido si el navegador no soporta `backdrop-filter`. El texto siempre sobre la superficie, nunca directo sobre la foto.
