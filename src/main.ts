// CLI + local HTTP server (node:http only, 127.0.0.1:10390).
import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { demo, graficoSvg, simulate } from "./core.ts";
import { pageHtml } from "./pagina.ts";
export const PORT = 10390;
export function health(): object { return { ok: true, agente: "ara1039", porta: PORT }; }
function serve(): void {
  const server = createServer((req, res) => {
    const send = (code: number, body: string, ctype = "application/json"): void => {
      res.writeHead(code, { "Content-Type": ctype }); res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, pageHtml(), "text/html; charset=utf-8");
    if (req.method === "GET" && req.url === "/api/health") return send(200, JSON.stringify(health()));
    if (req.method === "GET" && req.url === "/api/demo") return send(200, JSON.stringify(demo()));
    if (req.method === "POST" && (req.url === "/api/simulate" || req.url === "/api/simular")) {
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try { send(200, JSON.stringify(simulate(JSON.parse(body || "{}")))); }
        catch (e) { send(400, JSON.stringify({ error: String(e instanceof Error ? e.message : e) })); }
      });
      return;
    }
    send(404, JSON.stringify({ error: "not found" }));
  });
  server.listen(PORT, "127.0.0.1", () => console.log("ARA 1039 at http://127.0.0.1:" + PORT));
}
function main(argv: string[]): void {
  const args = argv.filter((x, i) => x !== "--lang" && argv[i - 1] !== "--lang");
  const cmd = args[0];
  if (cmd === "--version" || cmd === "-V") { console.log("ara1039 1.0.0"); return; }
  if (cmd === "demo") { console.log(JSON.stringify(demo(), null, 2)); return; }
  if (cmd === "serve") { serve(); return; }
  if (cmd === "grafico") {
    if (args[1]) writeFileSync(args[1], graficoSvg()); else process.stdout.write(graficoSvg());
    return;
  }
  if (cmd === "simulate" || cmd === "simular") {
    if (!args[1]) { console.error("usage: ara1039 simulate <file.json>"); process.exit(2); }
    const data = JSON.parse(readFileSync(args[1], "utf-8"));
    console.log(JSON.stringify(simulate(data), null, 2));
    return;
  }
  console.error("usage: ara1039 [--version] demo|simulate <file>|grafico [path]|serve");
  process.exit(2);
}
main(process.argv.slice(2));
