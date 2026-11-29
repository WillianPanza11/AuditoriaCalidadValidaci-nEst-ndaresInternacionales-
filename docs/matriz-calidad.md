# Contexto, matriz de calidad y criterios de aceptación — Gestor de tareas

Producto: gestor de tareas de línea de comandos en Node.js con persistencia en un archivo JSON.
Normas de referencia: ISO/IEC 25010:2023 (modelo de calidad del producto) e ISO/IEC/IEEE 29119 (procesos y documentación de pruebas).
Autor: Willian Panza.

Este documento se cerró **antes de ejecutar cualquier prueba**. Los criterios y las reglas de dictamen no se modifican después de ver los resultados.

## 1. Usuarios

| Usuario | Necesidad principal |
|---|---|
| Usuario final (estudiante o profesional) | Registrar sus pendientes, ver qué le falta y marcar avances desde la terminal, sin perder información. |
| Evaluador (docente o revisor) | Instalar la aplicación, ejecutar las pruebas y obtener los mismos resultados a partir del README. |

## 2. Requisitos funcionales

| ID | Requisito |
|---|---|
| RF-01 | Crear una tarea con título obligatorio (1 a 100 caracteres). Se le asigna un ID único y el estado inicial `pendiente`. |
| RF-02 | Consultar todas las tareas, filtrarlas por estado y obtener una por su ID. |
| RF-03 | Cambiar el estado de una tarea a `pendiente`, `en_progreso` o `completada`. |
| RF-04 | Eliminar una tarea por su ID. |
| RF-05 | Conservar las tareas en un archivo JSON entre ejecuciones. |
| RF-06 | Rechazar entradas inválidas con un mensaje claro, sin modificar los datos guardados. |
| RF-07 | Si el archivo de datos está dañado, no terminar con un error no controlado: conservar una copia del archivo dañado y continuar operando. |

## 3. Riesgos de producto

| ID | Riesgo | Prob. | Impacto | Respuesta |
|---|---|---|---|---|
| R-01 | Pérdida de tareas por un archivo JSON dañado o una escritura interrumpida. | Media | Alto | RF-07, escritura en archivo temporal y renombrado, caso de recuperación. |
| R-02 | Se guardan datos inválidos (título vacío, estado inexistente). | Alta | Medio | RF-06 y casos negativos y de límite. |
| R-03 | Se modifica o elimina una tarea equivocada (ID inexistente o duplicado). | Media | Alto | IDs únicos generados por el sistema; error claro con IDs inexistentes. |
| R-04 | Las tareas no se conservan entre ejecuciones. | Baja | Alto | Caso de persistencia que reinicia la aplicación. |
| R-05 | Un cambio rompe funciones que ya operaban. | Media | Medio | Pruebas automatizadas reejecutables y cobertura. |

## 4. Atributos de calidad seleccionados (ISO/IEC 25010)

| Atributo | Subcaracterística | Por qué es pertinente |
|---|---|---|
| Adecuación funcional | Completitud y corrección funcional | Es la razón de ser del producto: si una operación básica falla, la aplicación no sirve. |
| Fiabilidad | Recuperabilidad y tolerancia a fallos | El usuario confía sus pendientes a un archivo; perderlos es el riesgo más grave (R-01). |
| Mantenibilidad | Capacidad de prueba y modularidad | El producto se entregará y modificará después; sin pruebas y módulos claros, cada cambio es un riesgo (R-05). |

No se seleccionaron otros atributos porque el contexto no los hace prioritarios: es una aplicación local de un solo usuario, sin red ni datos sensibles (seguridad), con volúmenes pequeños (eficiencia de desempeño) y sin interfaz gráfica (capacidad de interacción).

## 5. Matriz de calidad y trazabilidad

La columna «Decisión» se completa en la Fase D con la evidencia obtenida.

| Necesidad | Atributo | Requisito | Métrica / criterio | Método de prueba | Evidencia | Decisión |
|---|---|---|---|---|---|---|
| Registrar pendientes | Adecuación funcional (completitud) | RF-01 | Crear devuelve una tarea con ID único y estado `pendiente` | Prueba unitaria automatizada | Salida de Vitest | Pendiente |
| Ver lo que falta | Adecuación funcional (completitud) | RF-02 | Listar, filtrar y consultar devuelven exactamente las tareas esperadas | Prueba unitaria automatizada | Salida de Vitest | Pendiente |
| Marcar avances | Adecuación funcional (corrección) | RF-03 | El estado cambia solo a valores permitidos | Pruebas positivas y negativas automatizadas | Salida de Vitest | Pendiente |
| Quitar tareas | Adecuación funcional (completitud) | RF-04 | Eliminar quita solo la tarea indicada | Prueba unitaria automatizada | Salida de Vitest | Pendiente |
| No perder datos al cerrar | Fiabilidad (tolerancia a fallos) | RF-05 | Las tareas existen tras reiniciar la aplicación | Prueba de integración con archivo real | Salida de Vitest y archivo JSON | Pendiente |
| Datos coherentes | Adecuación funcional (corrección) | RF-06 | Toda entrada inválida produce un error claro y no altera el archivo | Pruebas negativas y de límite | Salida de Vitest | Pendiente |
| Sobrevivir a un archivo dañado | Fiabilidad (recuperabilidad) | RF-07 | Con JSON dañado, la aplicación continúa y conserva una copia del archivo original | Prueba de recuperación con archivo corrupto | Salida de Vitest y copia del archivo | Pendiente |
| Cambiar el código con seguridad | Mantenibilidad (capacidad de prueba) | Todos | Cobertura de líneas ≥ 80 % y de ramas ≥ 70 % | Medición con `npm run coverage` | Reporte de cobertura | Pendiente |

## 6. Criterios de aceptación

Fijados antes de probar. Los umbrales siguen los ejemplos didácticos del enunciado; no son exigencias de las normas.

| ID | Criterio | Umbral |
|---|---|---|
| CA-01 | Operaciones básicas (crear, consultar, actualizar estado, eliminar) con al menos un caso aprobado | 100 % |
| CA-02 | Casos aprobados sobre casos ejecutados | ≥ 80 % |
| CA-03 | Defectos críticos abiertos | 0 |
| CA-04 | Tasa de ejecución: casos ejecutados sobre casos planificados | 100 % |
| CA-05 | Caso de recuperación (RF-07) aprobado | Sí |
| CA-06 | Cobertura de líneas / de ramas | ≥ 80 % / ≥ 70 % |

## 7. Reglas del dictamen

| Dictamen | Condición |
|---|---|
| Aceptable | Se cumplen CA-01 a CA-06 y no hay defectos altos abiertos. |
| Aceptable con condiciones | Se cumplen CA-01, CA-03 y CA-05, pero falla algún otro criterio o quedan defectos altos o medios abiertos con un plan de corrección. |
| Requiere correcciones | Falla CA-01, CA-03 o CA-05. |

Severidad de los defectos:

| Severidad | Significado en este producto |
|---|---|
| Crítica | Pérdida o corrupción de tareas, o una operación básica inutilizable. |
| Alta | Una operación funciona de forma incorrecta, sin alternativa. |
| Media | Comportamiento incorrecto con alternativa o en un caso poco frecuente. |
| Baja | Mensajes, formato o detalles que no afectan los datos. |