#!/usr/bin/env node
/**
 * Serveur MCP de la documentation SINUMERIK / TRUMPF. Lancé par le client (Claude…),
 * il lui parle par l'entrée et la sortie standard.
 *
 * La sortie standard est réservée au protocole : tout message va sur la sortie d'erreur.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { INSTRUCTIONS, declarerOutils, preparer } from "./src/outils.js";
import { dossierPrive } from "./src/prive.js";

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { name, version } = JSON.parse(fs.readFileSync(path.join(racine, "package.json"), "utf8"));
const args = process.argv.slice(2);

if (args.includes("--version")) {
  console.log(version);
} else if (args.includes("--help")) {
  console.log(
    `${name} ${version}\n\nServeur MCP : il est lancé par un client (Claude, etc.), pas à la main.\n\nOptions :\n  --prive <dossier>   fiches privées de votre doc machine (ou variable SINUMERIK_PRIVE)\n  --version\n  --help`,
  );
} else {
  const ctx = preparer(racine, dossierPrive(racine, args, process.env));
  if (ctx.prive.demande && !ctx.prive.actif) console.error("Dossier privé introuvable ou vide : seules les fiches publiques sont disponibles.");
  for (const f of ctx.prive.ignorees) console.error(`Fiche privée ignorée : ${f}`);

  const serveur = new McpServer({ name, version }, { instructions: INSTRUCTIONS });
  declarerOutils(serveur, ctx);
  await serveur.connect(new StdioServerTransport());
  console.error(`${name} ${version} : ${ctx.index.entrees.length} entrées, ${ctx.prive.entrees.length} fiche(s) privée(s).`);
}
