import type { RespostaErro } from "./tipos";
import { router } from "./router";
 
function json(dados: unknown, status: number = 200): Response {
    return new Response(JSON.stringify(dados, null, 2), {
        status,
        headers: { "Content-Type": "application/json; charset=utf-8" },
    });
}
function erro(mensagem: string, status: number): Response {
    const resp: RespostaErro = { erro: mensagem };
    return json(resp, status);
}

const PORT = process.env.PORTA;

const servidor = Bun.serve({
    port: PORT,
    async fetch(req: Request): Promise<Response> {
        const resposta = await router(req);

        if (resposta) return resposta;

        return new Response("Rota não encontrada", { status: 404 });
    },
});

console.log(`■ Servidor pronto em http://localhost:${servidor.port}`);
