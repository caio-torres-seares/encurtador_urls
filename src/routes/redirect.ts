import { buscarPorCodigo, registrarAcesso } from "../banco";

export async function rotaRedirect(req: Request): Promise<Response | null> {
    const url = new URL(req.url);
    const caminho = url.pathname;

    if (req.method !== "GET") return null;

    const match = caminho.match(/^\/([A-Za-z0-9]{4,10})$/);
    if (!match) return null;

    const codigo = match[1];
    if (!codigo) return null;
    
    const registro = buscarPorCodigo(codigo);

    if (!registro) {
        return new Response("Código não encontrado", { status: 404 });
    }

    registrarAcesso(codigo);

    return Response.redirect(registro.urlOriginal, 302);
}