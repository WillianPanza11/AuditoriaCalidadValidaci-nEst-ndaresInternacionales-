// Persistencia en un archivo JSON (RF-05) con recuperación ante archivos dañados (RF-07).
import fs from "node:fs";
import path from "node:path";

const DATOS_VACIOS = { ultimoId: 0, tareas: [] };

export class RepositorioJson {
    constructor(rutaArchivo) {
        this.rutaArchivo = rutaArchivo;
    }

    // Devuelve { datos, aviso }. "aviso" informa si hubo que recuperar el archivo.
    cargar() {
        if (!fs.existsSync(this.rutaArchivo)) {
            return { datos: structuredClone(DATOS_VACIOS), aviso: null };
        }

        const contenido = fs.readFileSync(this.rutaArchivo, "utf8");
        try {
            const datos = JSON.parse(contenido);
            if (!esFormatoValido(datos)) {
                throw new Error("Formato no reconocido");
            }
            return { datos, aviso: null };
        } catch {
            // RF-07: no se sobrescribe el archivo dañado; se conserva una copia.
            const copia = `${this.rutaArchivo}.danado-${Date.now()}`;
            fs.renameSync(this.rutaArchivo, copia);
            return {
                datos: structuredClone(DATOS_VACIOS),
                aviso: `El archivo de datos estaba dañado. Se guardó una copia en ${copia} y se inició una lista vacía.`,
            };
        }
    }

    // Escritura atómica: primero un archivo temporal, luego se reemplaza el original.
    // Si el proceso se interrumpe a mitad de la escritura, el archivo original queda intacto.
    guardar(datos) {
        fs.mkdirSync(path.dirname(this.rutaArchivo), { recursive: true });
        const temporal = `${this.rutaArchivo}.tmp`;
        fs.writeFileSync(temporal, JSON.stringify(datos, null, 2), "utf8");
        fs.renameSync(temporal, this.rutaArchivo);
    }
}

function esFormatoValido(datos) {
    return (
        datos !== null &&
        typeof datos === "object" &&
        Number.isInteger(datos.ultimoId) &&
        Array.isArray(datos.tareas)
    );
}