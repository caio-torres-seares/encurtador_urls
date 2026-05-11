import { buscarPorCodigo } from "../banco";

export async function rotaStats(req: Request): Promise<Response | null> {
    const url = new URL(req.url);
    const caminho = url.pathname;

    if (req.method !== "GET") return null;

    const match = caminho.match(/^\/stats\/([A-Za-z0-9]{4,10})$/);
    if (!match) return null;

    const codigo = match[1];
    if (!codigo) return null;

    const registro = buscarPorCodigo(codigo);

    if (!registro) {
        return new Response("Código não encontrado", { status: 404 });
    }

    const urlCurta = `${url.origin}/${registro.codigo}`;
    const qr = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(urlCurta)}`;

    const html = `
      <h1>Stats</h1>
      <p>${registro.urlOriginal}</p>
      <img src="${qr}" />
    `;

    return new Response(html, {
        headers: { "Content-Type": "text/html" }
    });
}