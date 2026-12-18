import { createServer, type Server } from "node:http";
import { AGENT, PORT, VERB, analyze, demo } from "./core.ts";
import { PAGE_HTML } from "./pagina.ts";

export function makeServer(): Server {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    const json = (status: number, v: unknown) => {
      res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(v));
    };
    if (url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGE_HTML);
    } else if (url === "/api/health") {
      json(200, { ok: true, agente: AGENT, porta: PORT });
    } else if (url === "/api/demo") {
      json(200, demo());
    } else if (url === "/api/" + VERB || url === "/api/analyze") {
      if (req.method !== "POST") return json(405, { error: "POST only" });
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try { json(200, analyze(JSON.parse(body))); }
        catch (e) { json(400, { error: String(e instanceof Error ? e.message : e) }); }
      });
    } else {
      json(404, { error: "not found" });
    }
  });
}

export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => console.log("ARA 1629 at http://127.0.0.1:" + PORT));
}
