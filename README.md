# AuditoriaCalidadValidaci-nEst-ndaresInternacionales-
# Gestor de tareas

Aplicación de línea de comandos en Node.js para crear, consultar, cambiar de estado y eliminar tareas, con persistencia en un archivo JSON. Su calidad se evalúa con ISO/IEC 25010 e ISO/IEC/IEEE 29119.

Actividad de la Unidad 4 de Verificación y Validación de Software, Universidad Politécnica Salesiana.
Autor: Willian Panza.

## Requisitos previos

| Herramienta | Versión | Comprobar con |
|---|---|---|
| Node.js | 20.19 o superior | `node -v` |
| npm | Incluido con Node.js | `npm -v` |
| Git | Cualquier versión reciente | `git --version` |

## Instalación

```bash
git clone https://github.com/TU_USUARIO/vvs-u4-gestor-tareas.git
cd vvs-u4-gestor-tareas
npm ci
```

La aplicación no tiene dependencias de ejecución: solo usa módulos de Node.js. `npm ci` instala Vitest, que se usa para las pruebas.

## Uso

```bash
npm start -- agregar "Estudiar para el examen"
npm start -- agregar "Preparar informe"
npm start -- listar
npm start -- estado 1 en_progreso
npm start -- listar en_progreso
npm start -- ver 2
npm start -- eliminar 2
npm start -- ayuda
```

Los dos guiones `--` separan los argumentos de npm de los de la aplicación.

| Comando | Acción |
|---|---|
| `agregar "<título>"` | Crea una tarea en estado `pendiente` (título de 1 a 100 caracteres) |
| `listar [estado]` | Lista todas las tareas, o solo las de un estado |
| `ver <id>` | Muestra una tarea |
| `estado <id> <estado>` | Cambia el estado a `pendiente`, `en_progreso` o `completada` |
| `eliminar <id>` | Elimina una tarea |

Las tareas se guardan en `datos/tareas.json`. Para usar otro archivo, defina la variable `TAREAS_ARCHIVO`.

**Códigos de salida:** `0` operación correcta, `1` error del usuario (dato inválido o tarea inexistente), `2` error inesperado.

**Archivo dañado:** si `tareas.json` no es un JSON válido, la aplicación no se detiene. Renombra el archivo como `tareas.json.danado-<fecha>`, avisa al usuario y continúa con una lista vacía, de modo que los datos originales no se pierden.

## Pruebas

```bash
npm test
npm run coverage
```

El reporte de cobertura detallado se genera en `coverage/index.html`.

## Arquitectura

```
src/
├── cli.js          Interfaz: interpreta los comandos y muestra resultados
├── gestor.js       Lógica: crear, listar, consultar, cambiar estado, eliminar
├── repositorio.js  Persistencia: lectura y escritura del archivo JSON
├── validacion.js   Reglas de validación de título, estado e ID
└── errores.js      Errores propios del dominio
```

Cada módulo tiene una sola responsabilidad. El gestor recibe el repositorio como parámetro, de modo que la lógica se puede probar con archivos temporales sin tocar los datos reales.

## Documentación

| Documento | Contenido |
|---|---|
| `docs/matriz-calidad.md` | Usuarios, requisitos, riesgos, atributos ISO/IEC 25010, matriz de calidad, criterios de aceptación y reglas del dictamen |# vvsU4
# vvsU4
