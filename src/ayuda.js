// Utilidades compartidas: cada prueba trabaja con un archivo temporal propio,
// así no depende de otras pruebas ni toca los datos reales (independencia, Clase 8).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export function crearRutaTemporal() {
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), "tareas-"));
  return path.join(carpeta, "tareas.json");
}

export function borrarCarpeta(rutaArchivo) {
  fs.rmSync(path.dirname(rutaArchivo), { recursive: true, force: true });
}