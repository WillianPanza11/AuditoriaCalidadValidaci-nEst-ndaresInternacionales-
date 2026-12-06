import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { ErrorTareaNoEncontrada, ErrorValidacion } from "../src/errores.js";
import { GestorTareas } from "../src/gestor.js";
import { RepositorioJson } from "../src/repositorio.js";
import { borrarCarpeta, crearRutaTemporal } from "./ayuda.js";

let ruta;
let gestor;

beforeEach(() => {
  ruta = crearRutaTemporal();
  gestor = new GestorTareas(new RepositorioJson(ruta));
});

afterEach(() => {
  borrarCarpeta(ruta);
});

describe("Casos positivos", () => {
  test("CP-01 (RF-01): crea una tarea con ID único y estado pendiente", () => {
    const tarea = gestor.crear("  Estudiar para el examen  ");

    expect(tarea).toMatchObject({ id: 1, titulo: "Estudiar para el examen", estado: "pendiente" });
  });

  test("CP-02 (RF-02): lista todas las tareas y filtra por estado", () => {
    gestor.crear("A");
    gestor.crear("B");
    gestor.cambiarEstado(2, "completada");

    expect(gestor.listar().map((t) => t.titulo)).toEqual(["A", "B"]);
    expect(gestor.listar("completada").map((t) => t.titulo)).toEqual(["B"]);
  });

  test("CP-03 (RF-03): cambia el estado de una tarea", () => {
    gestor.crear("Informe");

    gestor.cambiarEstado(1, "en_progreso");

    expect(gestor.obtener(1).estado).toBe("en_progreso");
  });

  test("CP-04 (RF-04): elimina solo la tarea indicada y no reutiliza su ID", () => {
    gestor.crear("A");
    gestor.crear("B");

    gestor.eliminar(2);
    const nueva = gestor.crear("C");

    expect(gestor.listar().map((t) => t.id)).toEqual([1, 3]);
    expect(nueva.id).toBe(3);
  });

  test("CP-05 (RF-05): las tareas se conservan al reiniciar la aplicación", () => {
    gestor.crear("Persistente");

    const reiniciado = new GestorTareas(new RepositorioJson(ruta));

    expect(reiniciado.listar().map((t) => t.titulo)).toEqual(["Persistente"]);
  });
});

describe("Casos negativos y de límite", () => {
  test("CP-06 (RF-06): rechaza un título vacío sin modificar el archivo", () => {
    gestor.crear("Existente");
    const antes = fs.readFileSync(ruta, "utf8");

    expect(() => gestor.crear("   ")).toThrow(ErrorValidacion);
    expect(fs.readFileSync(ruta, "utf8")).toBe(antes);
  });

  test("CP-07 (RF-06): acepta un título de 100 caracteres y rechaza uno de 101", () => {
    expect(gestor.crear("a".repeat(100)).titulo).toHaveLength(100);
    expect(() => gestor.crear("a".repeat(101))).toThrow(/100 caracteres/);
  });

  test("CP-08 (RF-06): rechaza un estado no permitido", () => {
    gestor.crear("Tarea");

    expect(() => gestor.cambiarEstado(1, "terminada")).toThrow(ErrorValidacion);
    expect(gestor.obtener(1).estado).toBe("pendiente");
  });

  test.each(["abc", "0", "-1", "1.5", "0x1", "1e0"])(
    "CP-09 (RF-06): rechaza el ID con formato inválido %s",
    (id) => {
      gestor.crear("Tarea 1");

      expect(() => gestor.obtener(id)).toThrow(ErrorValidacion);
    }
  );

  test("CP-10 (RF-06): informa cuando la tarea no existe", () => {
    expect(() => gestor.eliminar(99)).toThrow(ErrorTareaNoEncontrada);
  });
});

describe("Caso de recuperación", () => {
  test("CP-11 (RF-07): con un JSON dañado continúa operando y conserva una copia", () => {
    fs.writeFileSync(ruta, "{ esto no es json", "utf8");

    const recuperado = new GestorTareas(new RepositorioJson(ruta));
    recuperado.crear("Después de recuperar");

    const copias = fs.readdirSync(path.dirname(ruta)).filter((f) => f.includes(".danado-"));
    expect(recuperado.aviso).toMatch(/dañado/);
    expect(copias).toHaveLength(1);
    expect(fs.readFileSync(path.join(path.dirname(ruta), copias[0]), "utf8")).toBe("{ esto no es json");
    expect(recuperado.listar().map((t) => t.titulo)).toEqual(["Después de recuperar"]);
  });
});