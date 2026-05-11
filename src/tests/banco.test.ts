import { expect, test, describe, beforeEach } from "bun:test";
import { Database } from "bun:sqlite";
import {
    inserirUrl,
    buscarPorCodigo,
    registrarAcesso,
    listarUrls
} from "../banco";

// abre o mesmo arquivo que o banco usa
const db = new Database("data/urls.db");

beforeEach(() => {
    db.run("DELETE FROM urls");
});

describe("banco", () => {
    test("insere e busca", () => {
        inserirUrl("abc123", "https://google.com");

        const r = buscarPorCodigo("abc123");

        expect(r).not.toBeNull();
        expect(r?.urlOriginal).toBe("https://google.com");
    });

    test("retorna null se não existir", () => {
        const r = buscarPorCodigo("xpto");

        expect(r).toBeNull();
    });

    test("incrementa acessos", () => {
        inserirUrl("abc123", "https://google.com");

        registrarAcesso("abc123");
        registrarAcesso("abc123");

        const r = buscarPorCodigo("abc123");

        expect(r?.acessos).toBe(2);
    });

    test("lista urls", () => {
        inserirUrl("a1", "https://a.com");
        inserirUrl("b2", "https://b.com");

        const lista = listarUrls();

        expect(lista.length).toBe(2);
    });
});