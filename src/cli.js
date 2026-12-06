// Interfaz de línea de comandos. Traduce argumentos a llamadas al gestor
// y convierte los errores en mensajes claros con código de salida 1.
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ErrorTareaNoEncontrada, ErrorValidacion } from "./errores.js";
import { GestorTareas } from "./gestor.js";
import { RepositorioJson } from "./repositorio.js";
import { ESTADOS } from "./validacion.js";

const AYUDA = `Uso: npm start -- <comando> [argumentos]

Comandos:
  agregar "<título>"          Crea una tarea pendiente
  listar [estado]             Lista las tareas (opcional: ${ESTADOS.join(" | ")})
  ver <id>                    Muestra una tarea
  estado <id> <estado>        Cambia el estado de una tarea
  eliminar <id>               Elimina una tarea
  ayuda                       Muestra esta ayuda

Archivo de datos: variable TAREAS_ARCHIVO o datos/tareas.json`;

function formatear(tarea) {
    return `#${tarea.id} [${tarea.estado}] ${tarea.titulo}`;
}

// Ejecuta un comando y devuelve { codigo, salida, error } sin escribir en consola.
// Separarlo de la consola permite probar la interfaz con pruebas automatizadas.
export function ejecutar(argumentos, rutaArchivo) {
    const [comando, ...resto] = argumentos;
    const salida = [];

    try {
        if (comando === undefined || comando === "ayuda") {
            return { codigo: 0, salida: AYUDA, error: "" };
        }

        const gestor = new GestorTareas(new RepositorioJson(rutaArchivo));
        if (gestor.aviso) {
            salida.push(`Aviso: ${gestor.aviso}`);
        }

        switch (comando) {
            case "agregar":
                salida.push(`Creada: ${formatear(gestor.crear(resto.join(" ")))}`);
                break;
            case "listar": {
                const tareas = gestor.listar(resto[0]);
                salida.push(tareas.length === 0 ? "No hay tareas." : tareas.map(formatear).join("\n"));
                break;
            }
            case "ver":
                salida.push(formatear(gestor.obtener(resto[0])));
                break;
            case "estado":
                salida.push(`Actualizada: ${formatear(gestor.cambiarEstado(resto[0], resto[1]))}`);
                break;
            case "eliminar":
                salida.push(`Eliminada: ${formatear(gestor.eliminar(resto[0]))}`);
                break;
            default:
                return { codigo: 1, salida: salida.join("\n"), error: `Comando desconocido: "${comando}". Use "ayuda".` };
        }
        return { codigo: 0, salida: salida.join("\n"), error: "" };
    } catch (error) {
        if (error instanceof ErrorValidacion || error instanceof ErrorTareaNoEncontrada) {
            return { codigo: 1, salida: salida.join("\n"), error: `Error: ${error.message}` };
        }
        return { codigo: 2, salida: salida.join("\n"), error: `Error inesperado: ${error.message}` };
    }
}

// Punto de entrada: solo se ejecuta al llamar al archivo directamente, no al importarlo.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const ruta = process.env.TAREAS_ARCHIVO ?? path.join(process.cwd(), "datos", "tareas.json");
    const { codigo, salida, error } = ejecutar(process.argv.slice(2), ruta);
    if (salida) console.log(salida);
    if (error) console.error(error);
    process.exitCode = codigo;
}