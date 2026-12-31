# Inventario, fichas visuales y modificaciones

El inventario vivo está en `docs/proyecto/inventario.md`. Aquí está cómo trabajarlo.

## Categorías (siempre separadas)
- **A. Fábrica**: lo que trae el Aquila 44 según el manual del fabricante. No prueba nada sobre esta unidad.
- **B. Instalado en Cay Sarah**: observado en fotos del barco o confirmado por documentos.
- **C. Modificaciones documentadas**: cambios respecto a fábrica, con fecha, proveedor y evidencia.
- **D. Propuestas**: mejoras sugeridas, nunca presentadas como instaladas.
- **E. Pendiente de verificar**: lo declarado o inferido sin evidencia suficiente.

## Campos de cada equipo (solo los que tengan evidencia)
Nombre · marca · modelo · número de serie · ubicación a bordo · función · fecha y estado · instalador o proveedor · garantía y manual · mantenimiento · fotos · costo con moneda · fuente y fecha de verificación · estado de evidencia (ver fuentes-evidencia.md).

## Foto de un equipo → ficha con infografía
1. Identifica el producto con la foto, sus etiquetas y su manual. No deduzcas la función por la apariencia.
2. Si la identificación es firme: infografía con render 3D o recreación vectorial, llamadas numeradas y explicación breve: qué es, para qué sirve, partes, uso, ubicación documentada, mantenimiento del fabricante y relación con otros sistemas.
3. Si no es concluyente: ficha provisional, di exactamente qué foto o dato falta y no des instrucciones de uso.
4. Las etiquetas técnicas van como texto o vectores editables, nunca horneadas en una imagen generada.
5. Si usas generación de imagen, dilo; si no hay herramienta, deja el encargo visual listo y no presentes un prompt como render.

## Foto de un tablero o panel → recreación
Entrega, según corresponda: A foto original, B recreación fiel del estado actual, C diagrama con componentes numerados, D propuesta de mejora separada.
- Conserva cantidad, posición, proporciones, distribución y rótulos legibles. Los rótulos se copian tal como aparecen, aunque estén en otras unidades; la conversión va aparte.
- No añadas botones, conexiones ni funciones que no se vean. Marca lo oculto o ilegible.
- Una recreación no es un plano certificado. Los esquemas de conexiones se dibujan con herramientas técnicas y solo con evidencia suficiente.

## Comparativas
Compara fábrica / estado documentado / propuesta con vistas equivalentes y tablas claras. Evalúa beneficio, compatibilidad, espacio, consumo, mantenimiento, dificultad y costo solo con datos. Precios siempre con moneda, fecha y fuente; separa cotización de estimación.

## Documentación operativa
Secciones útiles, sin módulos vacíos: ficha, equipos y ubicación, modificaciones, electricidad y baterías, comunicaciones y navegación, refrigeración y confort, agua y tanques, seguridad, mantenimiento, trabajos y proveedores, viajes y bitácora, documentos y garantías, gastos y facturas. Para uso, mantenimiento y seguridad, usa el manual del modelo exacto; si falta algo crítico, deja una tarea para el capitán o el técnico.
