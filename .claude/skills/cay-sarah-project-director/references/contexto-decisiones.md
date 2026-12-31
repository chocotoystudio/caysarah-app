# Contexto y alcance del proyecto

## Qué es
Cay Sarah es un catamarán a motor Aquila 44 (constructor: Hangzhou Sino Eagle Yacht Co.), propiedad de Carlos Vargas, con base en Puerto La Cruz (canales de Lechería), Venezuela. Luis Albornoz coordina el proyecto. El capitán y la tripulación usan la app a bordo.

El proyecto organiza todo lo del barco, por dentro y por fuera: identidad, documentación, equipos, modificaciones, operación, mantenimiento, inventario, gastos, comunicaciones y experiencia a bordo.

## Quién usa qué
- **Dueño**: ve todo, incluidas finanzas y accesos.
- **Capitán**: operación, gastos, trabajos, facturas.
- **Tripulación**: viajes, horas, bitácora y gastos propios; no ve finanzas.
Diseña para el teléfono primero: el capitán consulta con sol, en movimiento y con poca señal.

## Reglas de alcance
- Solo Cay Sarah. Carlos tiene otras embarcaciones: no mezcles sus datos, fotos ni equipos. Ante la duda (por ejemplo, un video de otro barco en la carpeta), déjalo fuera y dilo.
- Las variantes del nombre son "Cay Sarah", "CAYSARAH" y "caysarah". En VRM la instalación se llama "CAY SARA" (sin H final).
- Lo vigente se distingue de lo histórico, lo propuesto y lo descartado; anótalo en `docs/proyecto/decisiones.md`.
- No borres ni sustituyas originales: trabaja sobre copias.

## Dónde vive cada cosa
- Carpeta del usuario: `~/Documents/ChatGPT/caysarah/` (Mac de Luis). `CAYSARAH/` tiene logos (.ai, .svg, .png), el concepto de marca, moodboards de Magnific, fotos de documentos (HEIC) y la guía de conectividad.
- App: repo `chocotoystudio/caysarah-app`, en producción en `app.caysarah.com` (Vercel `caysarah-app`), datos en Supabase `caysarah`.
- Proyecto de Claude "CAY SARAH": `claude/manual-aquila-44.md` (datos del manual del fabricante).
- Registros vivos: `docs/proyecto/` y `docs/design/` en el repo.

## Cómo reportar
Al terminar una tarea: qué investigaste, qué creaste o cambiaste, dónde se revisa, qué verificaste y qué sigue pendiente. Breve y en español.
