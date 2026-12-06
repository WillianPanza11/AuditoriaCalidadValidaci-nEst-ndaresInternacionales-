// Lógica del gestor de tareas (RF-01 a RF-04). No sabe nada de archivos ni de la
// terminal: recibe un repositorio, lo que permite probarlo de forma aislada.
import { ErrorTareaNoEncontrada } from "./errores.js";
import { validarEstado, validarId, validarTitulo } from "./validacion.js";

export class GestorTareas {
    #repositorio;
    #datos;

    constructor(repositorio) {
        this.#repositorio = repositorio;
        const { datos, aviso } = repositorio.cargar();
        this.#datos = datos;
        this.aviso = aviso;
    }

    // RF-01
    crear(titulo) {
        const tituloValido = validarTitulo(titulo);
        const tarea = {
            id: this.#datos.ultimoId + 1,
            titulo: tituloValido,
            estado: "pendiente",
            creada: new Date().toISOString(),
        };
        this.#datos.ultimoId = tarea.id;
        this.#datos.tareas.push(tarea);
        this.#guardar();
        return { ...tarea };
    }

    // RF-02
    listar(estado) {
        const filtro = estado === undefined ? null : validarEstado(estado);
        return this.#datos.tareas
            .filter((t) => filtro === null || t.estado === filtro)
            .map((t) => ({ ...t }));
    }

    // RF-02
    obtener(id) {
        return { ...this.#buscar(id) };
    }

    // RF-03
    cambiarEstado(id, estado) {
        const tarea = this.#buscar(id);
        tarea.estado = validarEstado(estado);
        this.#guardar();
        return { ...tarea };
    }

    // RF-04
    eliminar(id) {
        const tarea = this.#buscar(id);
        this.#datos.tareas = this.#datos.tareas.filter((t) => t.id !== tarea.id);
        this.#guardar();
        return { ...tarea };
    }

    #buscar(id) {
        const idValido = validarId(id);
        const tarea = this.#datos.tareas.find((t) => t.id === idValido);
        if (!tarea) {
            throw new ErrorTareaNoEncontrada(idValido);
        }
        return tarea;
    }

    #guardar() {
        this.#repositorio.guardar(this.#datos);
    }
}