import { expect, test, describe } from "bun:test";
import { gerarCodigo, urlValida } from "../util";

describe("gerarCodigo", () => {
    test("gera com 6 caracteres por padrão", () => {
        expect(gerarCodigo()).toHaveLength(6);
    });

    test("gera com tamanho customizado", () => {
        expect(gerarCodigo(10)).toHaveLength(10);
    });

    test("gera códigos diferentes", () => {
        const c1 = gerarCodigo();
        const c2 = gerarCodigo();
        expect(c1).not.toBe(c2);
    });
});

describe("urlValida", () => {
    test("aceita http", () => {
        expect(urlValida("http://google.com")).toBe(true);
    });

    test("aceita https", () => {
        expect(urlValida("https://ifes.edu.br")).toBe(true);
    });

    test("rejeita sem protocolo", () => {
        expect(urlValida("google.com")).toBe(false);
    });

    test("rejeita string inválida", () => {
        expect(urlValida("abc")).toBe(false);
    });
});