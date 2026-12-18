import { readFileSync, writeFileSync } from "node:fs";
import { VERB, analyze, demoText } from "./core.ts";
import { chartSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2);
let lang = "en";
const rest: string[] = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--lang" && args[i + 1]) { lang = args[++i]; } else rest.push(args[i]);
}
const cmd = rest[0] ?? "";
if (cmd === "--version" || cmd === "version") console.log("ara1629 1.0.0");
else if (cmd === "demo") process.stdout.write(demoText(lang));
else if (cmd === VERB || cmd === "analyze") {
  if (!rest[1]) { console.error("missing file"); process.exit(2); }
  try {
    const res = analyze(JSON.parse(readFileSync(rest[1], "utf-8")));
    console.log(JSON.stringify(res, null, 2));
  } catch (e) { console.error(String(e instanceof Error ? e.message : e)); process.exit(1); }
} else if (cmd === "grafico") {
  if (rest[1] && rest[1] !== "-") writeFileSync(rest[1], chartSvg());
  else process.stdout.write(chartSvg());
} else if (cmd === "serve") serve();
else { console.log("Usage: ara1629 [demo|growth <file.json>|grafico [path]|serve|--version] [--lang en|pt|es]"); process.exit(cmd ? 2 : 0); }
