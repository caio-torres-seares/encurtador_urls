import { inserirUrl, listarUrls } from "../banco";
import { gerarCodigo, urlValida } from "../util";

export async function rotaApi(req: Request): Promise<Response | null> {
    const url = new URL(req.url);
    const caminho = url.pathname;

    if (req.method === "POST" && caminho === "/api/encurtar") {
        const corpo = await req.json() as { urlOriginal?: string };

        if (!corpo.urlOriginal || !urlValida(corpo.urlOriginal)) {
            return new Response("URL inválida", { status: 400 });
        }

        const codigo = gerarCodigo();
        const registro = inserirUrl(codigo, corpo.urlOriginal);

        return Response.json(registro, { status: 201 });
    }

    if (req.method === "GET" && caminho === "/api/urls") {
        return Response.json(listarUrls());
    }

    return null;
}