import { rotaApi } from "./routes/api";
import { rotaStats } from "./routes/stats";
import { rotaRedirect } from "./routes/redirect";
import { rotaStatic } from "./routes/static";

export async function router(req: Request): Promise<Response | null> {
    return (
        await rotaStatic(req) ||
        await rotaApi(req) ||
        await rotaStats(req) ||
        await rotaRedirect(req)
    );
}