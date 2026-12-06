// Validación de entradas (RF-06). Cada función devuelve el valor normalizado
// o lanza ErrorValidacion con un mensaje que nombra el campo.
import { ErrorValidacion } from "./errores.js";

export const ESTADOS = ["pendiente", "en_progreso", "completada"];
export const TITULO_MAXIMO = 100;

export function validarTitulo(titulo) {
  if (typeof titulo !== "string") {
    throw new ErrorValidacion("El título debe ser un texto");
  }
  const limpio = titulo.trim();
  if (limpio.length === 0) {
    throw new ErrorValidacion("El título no puede estar vacío");
  }
  if (limpio.length > TITULO_MAXIMO) {
    throw new ErrorValidacion(
      `El título no puede superar ${TITULO_MAXIMO} caracteres (tiene ${limpio.length})`
    );
  }
  return limpio;
}

export function validarEstado(estado) {
  if (!ESTADOS.includes(estado)) {
    throw new ErrorValidacion(
      `Estado no válido: "${estado}". Use uno de: ${ESTADOS.join(", ")}`
    );
  }
  return estado;
}

// Acepta números o textos formados solo por dígitos, como "3" (la línea de comandos
// entrega textos). Formatos como "0x1" o "1e0" se rechazan: Number() los convertiría en 1.
export function validarId(id) {
  const numero = typeof id === "string" && /^\d+$/.test(id.trim()) ? Number(id) : id;
  if (!Number.isInteger(numero) || numero <= 0) {
    throw new ErrorValidacion(`El ID debe ser un número entero positivo; se recibió "${id}"`);
  }
  return numero;
}