# Visualización 3D de Cay Sarah

Procedimiento para ver la embarcación en 3D con todo lo que sabemos de ella, y para llevar una escena 3D a un acabado realista. Los datos de definición (medidas, colores, equipos visibles, referencias de forma) no viven aquí: están en `docs/proyecto/modelo-3d.md` y en `docs/proyecto/inventario.md`.

## 1. Construir el modelo con lo que sabemos

1. Lee `modelo-3d.md`. Cada parte del modelo lleva su estado de evidencia:
   - **Documentado**: sale del manual o de un documento, como las medidas principales.
   - **Observado**: se ve en una foto o un video de Cay Sarah.
   - **Aproximado**: forma deducida de fotos, sin medida.
   - **Pendiente**: no hay referencia; se deja como volumen neutro.
2. Escala real en metros. Las medidas documentadas mandan: eslora, manga y calado no se ajustan "a ojo" para que se vea mejor.
3. Modela solo lo que tiene evidencia de Cay Sarah: antenas, radar, domo, toldos, neveras, tanque de proa. No agregues equipos del catálogo del modelo ni de otros barcos de Carlos.
4. Lo no verificado se marca en la escena: material neutro gris claro, o una etiqueta "por confirmar". Nunca se presenta como real.
5. Separa las variantes, igual que en las fichas:
   - **Estado actual**: solo lo observado y documentado.
   - **Propuesta**: en otra escena o capa, rotulada como propuesta.
6. Respeta la identidad: el nombre y el logo se aplican como textura a partir del archivo original (SVG o PNG), sin redibujarlos, y solo donde una foto muestra que están rotulados.
7. Registra lo que faltó para mejorar la fidelidad en `pendientes.md`: la foto, la vista o la medida concreta que hace falta.

Una recreación 3D no es un plano naval ni un plano de líneas certificado. No se usa para decidir trabajos físicos.

## 2. Fuentes de forma, en orden de confianza

1. Planos o dibujos del fabricante (plano general, vistas de perfil y planta del manual).
2. Fotos de Cay Sarah con vistas limpias: perfil de babor y estribor, proa, popa, cubierta, flybridge.
3. Fotogramas del video de salida y de las tomas de dron.
4. Fotos genéricas del Aquila 44, solo para la forma del casco y siempre marcadas como "forma del modelo, no de esta unidad".

## 3. Herramientas

- **Modelado y escena web**: three.js (glTF/GLB) dentro de la app, o el tipo de artefacto 3D si está disponible. Para formas de casco, primitivas y curvas con medidas, no imágenes generativas.
- **Renders fijos e infografías**: generación de imagen solo a partir del modelo o de fotos de referencia, y con las etiquetas técnicas como texto o vector editable encima.
- **Esquemas de sistemas** (tuberías, cables, tanques): dibujo técnico vectorial con evidencia suficiente, nunca render generativo.

## 4. Mejora de realismo por fases

Úsala cuando haya una escena 3D del barco (o cualquier escena del proyecto) y se pida más realismo.

**No cambies la composición, la cámara, los modelos ni la animación.** Trabaja fase por fase y entrega el antes y después de cada una, con la misma cámara y la misma luz de exposición, para que la comparación sea justa.

### Fase 1 · Superficies

1. **Ruido procedural**: rompe superficies lisas y repetidas con variación de forma, color y escala (fBm de 4 a 6 octavas). En el barco: gelcoat con micro variación de tono, teca con veta, inox con rayado fino. Que la variación sea sutil: el gelcoat nuevo no se ve sucio.
2. **Normal maps**: relieve fino en cada material sin sumar polígonos (antideslizante de cubierta, costuras de tapicería, malla de toldos, veta de teca).
3. **Roughness map**: varía el brillo. Mojado 0,05–0,2; seco 0,7–0,95. Gelcoat pulido seco queda bajo (≈ 0,15–0,3) aunque esté seco; antideslizante, lona y teca, alto.
4. **Oclusión ambiental**: sombra de contacto en juntas, esquinas, bajo los equipos y en la unión del casco con el agua, sin halos negros (radio corto, intensidad moderada).

### Fase 2 · Luz

5. **Cielo HDRI**: ilumina y refleja con un entorno (atardecer, estudio o nublado, según la pieza). Alinea el sol o la luz principal con la dirección del sol del HDRI. Para escenas de Lechería o Los Roques, un cielo tropical despejado o de atardecer.
6. **Sombras suaves**: nítidas junto al objeto y más difusas al alejarse (sombras de contacto o PCSS en web; sol con radio angular en render).

### Fase 3 · Materiales y entorno

7. **Reflejo planar**: en agua, vidrio o piso pulido, con Fresnel y una leve distorsión. En mar abierto con oleaje, el reflejo planar no es correcto: usa un shader de agua con Fresnel, normales animadas y reflejo del cielo. El planar sirve para agua quieta de marina, vidrios y la pantalla de mando.
8. **Subsurface scattering**: para materiales que la luz atraviesa. En el barco casi no aplica: como mucho, lona clara del bimini al contraluz, defensas de vinilo o la cresta de una ola con luz de atardecer. Si no hay nada de eso en cuadro, no se usa.
9. **Partículas**: deben nacer de un contacto real. En el barco: rocío y espuma en la proa y estela de los cascos cuando navega; humo de escape solo si se ve en las fotos. Tamaño y duración variables. En el barco fondeado o en muelle, no aplican.
10. **Luz volumétrica**: rayos visibles con niebla ligera, solo si hay algo que los corte (toldo, flybridge, mástil de radar) y el sol está bajo. Al mediodía en el Caribe no se justifica.

### Fase 4 · Cámara y acabado

11. **Motion blur**: según la velocidad real de la cámara o del barco, con obturador de 180 grados. Si la escena es fija o la cámara solo gira lento, no aplica.
12. **Etalonaje**: tone mapping ACES o AgX, contraste suave y viñeta leve, sin quemar blancos (el gelcoat blanco al sol es el primer riesgo) ni tapar negros.

Si una técnica no aplica a la escena, no la fuerces: di cuál y por qué, en una línea.

### Entrega de cada fase

- Captura de antes y de después, mismo encuadre, una al lado de la otra.
- Qué técnicas se aplicaron y con qué valores.
- Qué técnica se omitió y por qué.
- En web: coste medido de la fase (fps o tiempo de cuadro en un teléfono medio).

## 5. Escena 3D en la app (web)

- No cargues el modelo en la pantalla inicial. Muestra primero un póster estático (render fijo, WebP/AVIF) y carga el 3D al tocar "Ver en 3D".
- GLB comprimido (Draco o meshopt), texturas KTX2, presupuesto orientativo de 5 MB para el teléfono. Mapas procedurales horneados a textura cuando sea posible, para no calcular ruido en cada cuadro.
- Niveles de calidad: en teléfono, sin luz volumétrica ni reflejo planar en tiempo real (usa el reflejo del HDRI) y con sombras horneadas. Más efectos solo si el dispositivo mantiene la fluidez.
- Animación fluida: objetivo de 60 fps en escritorio y tablet, 30 fps estables como mínimo en teléfono. Si un efecto baja de ahí, se reduce o se apaga en ese nivel.
- Respeta `prefers-reduced-motion`: sin rotación automática ni olas animadas.
- Controles accesibles: botones para girar y acercar, además del gesto, y una vista por defecto que se recupera con un toque.
- Las etiquetas de equipos van en HTML encima del canvas, no dentro de la textura, para que se lean y se traduzcan.
