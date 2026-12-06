// Errores propios del dominio. Permiten distinguir un error del usuario
// (dato inválido, tarea inexistente) de un fallo inesperado del programa.

export class ErrorValidacion extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = "ErrorValidacion";
    }
}

export class ErrorTareaNoEncontrada extends Error {
    constructor(id) {
        super(`No existe una tarea con ID ${id}`);
        this.name = "ErrorTareaNoEncontrada";
    }
}