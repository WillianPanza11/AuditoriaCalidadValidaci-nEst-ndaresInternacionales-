import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { ejecutar } from "../src/cli.js";
import { borrarCarpeta, crearRutaTemporal } from "./ayuda.js";

let ruta;

beforeEach(() => {
  ruta = crearRutaTemporal();
});

afterEach(() => {
  borrarCarpeta(ruta);
});

describe("Interfaz de línea de comandos", () => {
  test("CP-12: un flujo completo termina con código 0", () => {
    expect(ejecutar(["agregar", "Estudiar", "VVS"], ruta)).toMatchObject({
      codigo: 0,
      salida: "Creada: #1 [pendiente] Estudiar VVS",
    });
    expect(ejecutar(["estado", "1", "completada"], ruta).codigo).toBe(0);
    expect(ejecutar(["listar"], ruta).salida).toBe("#1 [completada] Estudiar VVS");
  });

  test("CP-13: un error del usuario termina con código 1 y un mensaje claro", () => {
    const resultado = ejecutar(["estado", "1", "terminada"], ruta);

    expect(resultado.codigo).toBe(1);
    expect(resultado.error).toMatch(/^Error: /);
  });
});