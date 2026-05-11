export async function rotaStatic(req: Request): Promise<Response | null> {
    const url = new URL(req.url);
    const caminho = url.pathname;

    if (req.method !== "GET") return null;

    if (caminho === "/") {
        return new Response(Bun.file("./public/index.html"));
    }

    if (caminho === "/app.js") {
        return new Response(Bun.file("./public/app.js"));
    }

    if (caminho.endsWith(".css")) {
        return new Response(Bun.file(`./public${caminho}`), {
            headers: { "Content-Type": "text/css" }
        });
    }

    return null;
}