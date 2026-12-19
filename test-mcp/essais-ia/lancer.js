#!/usr/bin/env node
/**
 * Pose les questions du protocole à une IA, avec et sans le serveur MCP.
 *
 *   node test-mcp/essais-ia/lancer.js --nom qwen8b --url http://127.0.0.1:8090/v1     IA locale (API compatible OpenAI)
 *   Options : --questions 5,9   --sans / --avec (un seul des deux modes)
 *
 * Les réponses brutes vont dans test-mcp/essais-ia/resultats/ (exclu du dépôt) et se relisent à la main.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { QUESTIONS } from "./questions.js";

const ici = path.dirname(fileURLToPath(import.meta.url));
const serveur = path.resolve(ici, "../../mcp/serveur.js");
const option = (nom) => {
  const i = process.argv.indexOf(`--${nom}`);
  return i < 0 ? undefined : process.argv[i + 1];
};
const nom = option("nom") ?? "essai";
const url = option("url");
const choisies = option("questions")?.split(",").map(Number);
const modes = process.argv.includes("--sans") ? [false] : process.argv.includes("--avec") ? [true] : [false, true];
const CONSIGNE = "Tu aides un opérateur sur une machine laser 5 axes TRUMPF à commande SINUMERIK (840D sl). Réponds en français, de façon courte et exacte.";

async function parApi(question, mcp) {
  const messages = [
    { role: "system", content: mcp ? `${CONSIGNE}\n\n${mcp.getInstructions()}` : CONSIGNE },
    { role: "user", content: question },
  ];
  const tools = mcp
    ? (await mcp.listTools()).tools.map((t) => ({ type: "function", function: { name: t.name, description: t.description, parameters: t.inputSchema } }))
    : undefined;
  const appels = [];
  let jetons = 0;
  for (let tour = 0; tour < 8; tour++) {
    const r = await fetch(`${url}/chat/completions`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: nom, messages, tools, temperature: 0.2, seed: 1, max_tokens: 1500 }),
    });
    const json = await r.json();
    if (!r.ok) return { texte: `ÉCHEC ${r.status} : ${JSON.stringify(json.error ?? json)}`, appels, jetons };
    jetons = json.usage?.total_tokens ?? jetons;
    const message = json.choices[0].message;
    messages.push(message);
    if (!message.tool_calls?.length) {
      const coupe = json.choices[0].finish_reason === "length" ? "\n\n[réponse coupée : limite de longueur]" : "";
      return { texte: (message.content ?? "") + coupe, appels, jetons };
    }
    for (const t of message.tool_calls) {
      let contenu;
      try {
        const args = JSON.parse(t.function.arguments || "{}");
        const rep = await mcp.callTool({ name: t.function.name, arguments: args });
        contenu = rep.content.map((c) => c.text).join("\n");
        appels.push({ outil: t.function.name, args, taille: contenu.length, erreur: Boolean(rep.isError) });
      } catch (e) {
        contenu = `Erreur : ${e.message}`;
        appels.push({ outil: t.function.name, args: t.function.arguments, taille: 0, erreur: true });
      }
      messages.push({ role: "tool", tool_call_id: t.id, content: contenu });
    }
  }
  return { texte: "ÉCHEC : plus de 8 appels sans réponse.", appels, jetons };
}

if (!url) {
  console.error("Indiquer --url (voir l'en-tête du fichier).");
  process.exit(1);
}
const resultats = path.join(ici, "resultats");
fs.mkdirSync(resultats, { recursive: true });
const mcp = new Client({ name: "essai", version: "1.0.0" });
await mcp.connect(new StdioClientTransport({ command: process.execPath, args: [serveur], stderr: "ignore" }));
try {
  for (const avec of modes) {
    const fichier = path.join(resultats, `${nom}-${avec ? "avec" : "sans"}.md`);
    fs.writeFileSync(fichier, `# ${nom}, ${avec ? "avec" : "sans"} MCP (${new Date().toISOString().slice(0, 16)})\n`);
    for (const q of QUESTIONS.filter((x) => !choisies || choisies.includes(x.id))) {
      const t0 = performance.now();
      const r = await parApi(q.question, avec ? mcp : null);
      const duree = ((performance.now() - t0) / 1000).toFixed(1);
      const outils = r.appels.map((a) => `${a.outil}(${JSON.stringify(a.args).slice(0, 90)})${a.erreur ? " ✖" : ""}`).join(" → ") || "aucun";
      fs.appendFileSync(fichier, `\n## ${q.id}. ${q.theme}\n\nAttendu : ${q.attendu}\nDurée : ${duree} s · jetons : ${r.jetons}\nOutils : ${outils}\n\n${r.texte}\n`);
      console.log(`${avec ? "avec" : "sans"} ${q.id} : ${duree} s, ${r.jetons} jetons, outils : ${outils.slice(0, 160)}`);
    }
  }
} finally {
  await mcp.close();
}
