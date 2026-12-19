import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { champ, decouper, lireEntete, nomsDuTitre } from "../../mcp/src/lecture.js";
import { chercher, lireExemple, lireFiche, pointsAVerifier, preparer } from "../../mcp/src/outils.js";
import { dossierPrive } from "../../mcp/src/prive.js";
import { presque } from "../../mcp/src/recherche.js";

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const VIDE = { chemin: path.join(os.tmpdir(), "dossier-prive-inexistant"), demande: false };
const ctx = preparer(racine, VIDE);
const texte = (r) => r.content[0].text;
const premiers = (q, n = 3) => ctx.index.chercher(q, { limite: n }).map((r) => r.entree);

test("chaque fiche a un rôle, un statut et une source, et un identifiant unique", () => {
  const fiches = ctx.depot.entrees.filter((e) => e.type === "fiche");
  assert.ok(fiches.length >= 148, `${fiches.length} fiches`);
  for (const f of fiches) {
    assert.ok(f.role, `${f.id} sans rôle`);
    assert.match(f.statut, /[✅⚠🔧]/u, `${f.id} sans statut`);
    assert.ok(f.source, `${f.id} sans source`);
    // Lue seule par le serveur, une fiche qui renvoie à la précédente n'a pas de source.
    assert.doesNotMatch(f.source, /^idem/i, `${f.id} : source « idem »`);
  }
  assert.equal(new Set(ctx.depot.entrees.map((e) => e.id)).size, ctx.depot.entrees.length);
});

test("aucun titre de fiche n'est perdu à la lecture", () => {
  for (const dossier of ["docs/01-base-iso", "docs/02-sinumerik"]) {
    for (const f of fs.readdirSync(path.join(racine, dossier))) {
      const brut = fs.readFileSync(path.join(racine, dossier, f), "utf8");
      const attendu = (brut.match(/^### /gm) ?? []).length;
      const lu = ctx.depot.entrees.filter((e) => e.fichier === `${dossier}/${f}` && e.type === "fiche").length;
      assert.equal(lu, attendu, f);
    }
  }
});

test("les 34 exemples sont lus avec leurs programmes", () => {
  assert.deepEqual(ctx.depot.exemples.map((e) => Number(e.numero)), Array.from({ length: 34 }, (_, i) => i + 1));
  for (const e of ctx.depot.exemples) assert.ok(e.programmes.length, e.id);
});

test("les liens internes des fiches mènent à une entrée ou à un fichier", () => {
  for (const e of ctx.depot.entrees) {
    for (const m of e.corps.matchAll(/\]\((?!https?:|mailto:)([^)\s]+)\)/g)) {
      assert.ok(fs.existsSync(path.join(racine, m[1].split("#")[0])), `${e.id} → ${m[1]}`);
    }
  }
});

test("un titre dans un bloc de code n'est pas une section", () => {
  assert.equal(decouper("# A\n```md\n# faux\n### faux\n```\n## B\nfin").length, 4 - 1);
});

test("champs, en-tête et noms d'instructions", () => {
  assert.equal(champ("- **Rôle** : a\n  suite\n- **Statut** : ✅", "Rôle"), "a\n  suite");
  assert.deepEqual(lireEntete("---\ntype: x   # note\nnom: y\n---\ncorps").entete, { type: "x", nom: "y" });
  assert.deepEqual(nomsDuTitre("CANCEL / LOCK — Gérer"), ["CANCEL", "LOCK"]);
  assert.ok(nomsDuTitre("G54…G57, G505…G599 — Origines").includes("G550"));
  assert.deepEqual(nomsDuTitre("F — Avance"), ["F"]);
});

test("chercher par nom donne la bonne fiche en premier", () => {
  const cas = {
    $AA_IM: "$AA_IM", G55: "G54", IF: "IF", F: "F —", STOPRE: "STOPRE", traori: "TRAORI", TC_LASER_ON: "TC_LASER_ON",
    LOCK: "CANCEL", IC: "IC", M30: "M30", $A_OUTA: "$A_OUTA", G641: "G64", stolf: "STOLF", WHENEVER: "WHENEVER", "G0": "G0",
  };
  for (const [q, debut] of Object.entries(cas)) assert.ok(premiers(q, 1)[0]?.titre.includes(debut), `${q} → ${premiers(q, 1)[0]?.titre}`);
});

test("chaque instruction documentée est trouvée par son nom", () => {
  for (const [nom, entrees] of ctx.index.parNom) {
    const trouvees = premiers(nom, entrees.length + 2);
    assert.ok(trouvees.some((e) => entrees.includes(e)), nom);
  }
});

test("chercher par besoin, avec accents, pluriels et fautes", () => {
  const cas = [
    ["descente en diagonale", /pièges|STOLF|Coins/],
    ["tourner le tube", /rotatif|Tube|POS/],
    ["arrondir un angle", /RND|Arrondi/i],
    ["azote", /gaz|fusion/i],
    ["trasn", /TRANS/],
    ["mesurer avec un palpeur", /MEAS|palpeur/i],
    ["journal de fin de pièce", /Log|journal/i],
    ["puissance selon la vitesse", /FCTDEF|puissance/i],
    ["reprise apres un arret", /repris|recherche/i],
  ];
  for (const [q, motif] of cas) assert.match(premiers(q).map((e) => e.titre).join(" | "), motif, q);
  assert.ok(presque("trasn", "trans") && presque("stopr", "stopre") && !presque("g60", "stopre"));
});

test("une page n'hérite pas du statut de sa première fiche", () => {
  const page = ctx.depot.entrees.find((e) => e.id.endsWith("cycles-tc-2d.md"));
  assert.doesNotMatch(page.statut, /rôle déduit/);
  assert.match(ctx.depot.entrees.find((e) => e.id === "docs/05-avance/opc-ua.md").statut, /✅/);
});

test("une question absurde ne renvoie pas une fausse certitude", () => {
  assert.match(texte(chercher(ctx, { question: "xyzzyqwv" })), /Aucun résultat/);
  assert.equal(lireFiche(ctx, { id: "G999" }).isError, true);
  assert.match(texte(lireFiche(ctx, { id: "G999" })), /pas documenté/);
});

test("lire une fiche par identifiant, par nom, par lien GitHub", () => {
  for (const id of ["STOPRE", "docs/02-sinumerik/variables-systeme.md#stopre--arrêt-du-prétraitement", "https://github.com/p-pouget/sinumerik-trumpf-gcode/blob/main/docs/02-sinumerik/variables-systeme.md#stopre--arr%C3%AAt-du-pr%C3%A9traitement"]) {
    const t = texte(lireFiche(ctx, { id }));
    assert.match(t, /\*\*Pièges\*\*/, id);
    assert.match(t, /\*\*Source\*\*/, id);
    assert.match(t, /non testés sur machine/, id);
  }
  assert.match(texte(lireFiche(ctx, { id: "docs/02-sinumerik/structures-controle.md" })), /Dans cette page/);
});

test("toutes les entrées se lisent par leur identifiant", () => {
  for (const e of ctx.depot.entrees) assert.ok(!lireFiche(ctx, { id: e.id }).isError, e.id);
});

test("exemples : numéro, version, absence de version", () => {
  assert.match(texte(lireExemple(ctx, { numero: 1, version: "2D" })), /CONTOUR_SIMPLE_2D\.MPF\n/);
  assert.doesNotMatch(texte(lireExemple(ctx, { numero: "01", version: "2D" })), /## Programme CONTOUR_SIMPLE_3D/);
  assert.match(texte(lireExemple(ctx, { numero: "06", version: "3D" })), /pas de version 3D/);
  assert.equal(lireExemple(ctx, { numero: 99 }).isError, true);
  assert.equal(lireExemple(ctx, { numero: "134" }).isError, true);
});

test("points à vérifier : total, sujet, sujet inconnu", () => {
  assert.match(texte(pointsAVerifier(ctx, {})), /\d+ point\(s\) à confirmer/);
  assert.match(texte(pointsAVerifier(ctx, { sujet: "C1" })), /C1/);
  assert.match(texte(pointsAVerifier(ctx, { sujet: "zzz" })), /Aucun point/);
  assert.match(texte(pointsAVerifier(ctx, { confirmes: true, sujet: "fonctions M" })), /§/);
});

test("une variable Fanuc mène à la comparaison, IC() à la fiche de cotation", () => {
  assert.match(premiers("#100=5 en SINUMERIK", 1)[0].id, /comparaison-fanuc/);
  assert.ok(premiers("#100", 3).some((e) => /tableau-déquivalences/.test(e.id)));
  assert.match(premiers("IC", 2).map((e) => e.id).join(), /g90--g91/);
});

test("une page sans rôle montre sa ligne utile", () => {
  assert.match(texte(chercher(ctx, { question: "#100=5 en SINUMERIK" })), /extrait : .*`R1`/);
});

test("un type mal choisi ne cache pas la bonne fiche", () => {
  assert.match(texte(chercher(ctx, { question: "tourner le tube entre deux découpes", type: "terme" })), /Plus pertinent, hors du type/);
  assert.match(texte(chercher(ctx, { question: "boucle FOR", type: "terme" })), /#for/);
  assert.doesNotMatch(texte(chercher(ctx, { question: "STOPRE", type: "fiche" })), /hors du type/);
});

test("points à vérifier : seulement ceux qui citent le sujet", () => {
  for (const bloc of texte(pointsAVerifier(ctx, { sujet: "C1" })).split("\n- ").slice(1)) assert.match(bloc, /C1|vireur/i);
});

test("doc machine absente : l'IA est prévenue et rien n'est inventé", () => {
  for (const r of [chercher(ctx, { question: "paramètres de TC_LASER_ON" }), lireFiche(ctx, { id: "TC_LASER_ON" }), lireFiche(ctx, { id: "TC_INCONNU" })]) {
    assert.match(texte(r), /espace réservé, vide/);
    assert.match(texte(r), /Ne rien inventer/);
  }
  assert.doesNotMatch(texte(chercher(ctx, { question: "G64" })), /Doc machine/);
});

test("doc machine présente : fiches privées lues, signalées, modèles ignorés", () => {
  const dossier = fs.mkdtempSync(path.join(os.tmpdir(), "prive-"));
  try {
    fs.mkdirSync(path.join(dossier, "03-trumpf/decoupe"), { recursive: true });
    fs.writeFileSync(
      path.join(dossier, "03-trumpf/decoupe/xx-cycle-fictif.md"),
      "---\ntype: cycle-trumpf\nprocede: decoupe\nnom: XX_CYCLE_FICTIF\nstatut: a-verifier\nconfidentiel: oui\n---\n\n# XX_CYCLE_FICTIF — réglage fictif\n\n- **Rôle** : valeur fictive de test.\n- **Statut** : ⚠️\n",
    );
    const prive = preparer(racine, dossierPrive(racine, [], { SINUMERIK_PRIVE: dossier }));
    const r = texte(chercher(prive, { question: "XX_CYCLE_FICTIF" }));
    assert.match(r, /fiche privée/);
    assert.match(r, /Confidentielles/);
    assert.doesNotMatch(r, /github\.com/);
    assert.match(texte(lireFiche(prive, { id: "XX_CYCLE_FICTIF" })), /valeur fictive de test/);
  } finally {
    fs.rmSync(dossier, { recursive: true, force: true });
  }
});

test("le dossier privé se règle par option ou par variable", () => {
  assert.equal(dossierPrive("/r", ["--prive", "/a"], { SINUMERIK_PRIVE: "/b" }).chemin, path.resolve("/a"));
  assert.equal(dossierPrive("/r", [], { SINUMERIK_PRIVE: "/b" }).chemin, path.resolve("/b"));
  assert.equal(dossierPrive("/r").demande, false);
});
