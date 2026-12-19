import assert from "node:assert/strict";
import path from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

/** Vrai client MCP, vrai processus. SERVEUR permet de tester le paquet installé. */
const serveur = process.env.SERVEUR ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../mcp/serveur.js");
const client = new Client({ name: "test", version: "1.0.0" });
const appeler = async (name, args) => client.callTool({ name, arguments: args });

before(() => client.connect(new StdioClientTransport({ command: process.execPath, args: [serveur], stderr: "ignore" })));
after(() => client.close());

test("le serveur se présente avec ses consignes et ses cinq outils", async () => {
  assert.equal(client.getServerVersion().name, "sinumerik-trumpf-gcode");
  assert.match(client.getInstructions(), /ne rien inventer/);
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ["chercher", "lire_exemple", "lire_fiche", "points_a_verifier", "verifier_programme"]);
  for (const t of tools) assert.equal(t.annotations.readOnlyHint, true, t.name);
});

test("chaque outil répond par le protocole", async () => {
  assert.match((await appeler("chercher", { question: "descente en diagonale" })).content[0].text, /id : `docs\//);
  assert.match((await appeler("lire_fiche", { id: "STOPRE" })).content[0].text, /Pièges/);
  assert.match((await appeler("lire_exemple", { numero: "01", version: "3D" })).content[0].text, /CONTOUR_SIMPLE_3D/);
  assert.match((await appeler("points_a_verifier", {})).content[0].text, /à confirmer/);
  const r = await appeler("verifier_programme", { programme: "G90\nG0 X=IC(0) Y=IC(0) Z20\nG0 X0 Y0 Z20\nG0 X50 Y20 Z1\nM30" });
  assert.match(r.content[0].text, /Ligne 4.*diagonale/s);
  assert.match(r.content[0].text, /Indications, pas verdicts.*Ligne 4/s);
  const bon = await appeler("verifier_programme", { programme: "G90\nM30" });
  assert.match(bon.content[0].text, /Même sans remarque/);
  assert.match(client.getInstructions(), /indications, pas des verdicts/);
});

test("arguments invalides : une erreur claire, et le serveur reste en vie", async () => {
  assert.equal((await appeler("chercher", {}).catch(() => ({ isError: true }))).isError, true);
  const interdit = await appeler("lire_fiche", { id: "../../../CLAUDE.md" });
  assert.equal(interdit.isError, true);
  // isError ne suffit pas : un plantage le met aussi. C'est le message qui protège de l'invention.
  for (const id of ["M6", "M98", "G28", "G43", "gaz", "perçage"]) {
    assert.match((await appeler("lire_fiche", { id })).content[0].text, /pas documenté sous ce nom/, id);
  }
  assert.ok((await appeler("chercher", { question: "G64" })).content[0].text);
});
