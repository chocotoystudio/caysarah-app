# Fuentes, evidencia y datos pendientes

Registros vivos: `docs/proyecto/fuentes.md` (procedencia) y `docs/proyecto/pendientes.md` (qué falta).

## Estado de evidencia de cada dato
| Estado | Significa | Ejemplo |
|---|---|---|
| Observado | Se ve en una foto o pantalla del barco | Pantalla Volvo Penta con 139 gal |
| Documentado | Lo dice un documento (manual, factura, registro) | Tanques 2 × 550 L en el manual |
| Declarado | Lo dijo el usuario o la tripulación | 500 L en el depósito de proa |
| Inferido | Lo deduces de otros datos | Consumo total ≈ 34 L/h × 17 h |
| Pendiente | Falta evidencia | Modelo exacto de los motores |

Para inventario usa además: Instalado · Verificado · Reportado · Propuesto · Pendiente.

## Registrar una fuente
Cada entrada de `fuentes.md` lleva: identificador corto, qué es, dónde está (ruta o enlace), fecha del original, quién lo aportó y qué datos salen de ella. No copies datos personales, documentos de identidad, códigos de acceso ni claves: anota solo que existen y dónde.

## Contradicciones
Cuando dos fuentes no coinciden (por ejemplo, horas de la planta en la app frente al horómetro), no elijas una en silencio: anota ambas con su fuente en `pendientes.md` y pide la verificación a quien corresponda (capitán, técnico).

## Conversión de unidades
El barco trabaja en litros y °C. Cuando un equipo muestre galones o °F, conserva el valor original en la recreación del equipo y presenta la conversión aparte, redondeada con criterio (1 gal EE. UU. = 3,785 L; °C = (°F − 32) × 5/9).

## Telemetría
Todo dato en vivo muestra fuente, hora de lectura y estado de actualización. Nunca presentes valores simulados o viejos como actuales.
