/** Contrôles de la documentation et des exemples eux-mêmes (règles de CLAUDE.md). */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ancre } from "../../mcp/src/lecture.js";

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const EXCLUS = new Set(["node_modules", "manuel-siemens", "prive", "resultats", ".git"]);
const lire = (f) => fs.readFileSync(path.join(racine, f), "utf8").replace(/\r\n/g, "\n");

function fichiers(extension, dossier = "") {
  return fs.readdirSync(path.join(racine, dossier), { withFileTypes: true }).flatMap((e) => {
    const f = path.posix.join(dossier, e.name);
    if (e.isDirectory()) return EXCLUS.has(e.name) ? [] : fichiers(extension, f);
    return extension.test(e.name) ? [f] : [];
  });
}
const sansCommentaires = (t) => t.split("\n").map((l) => l.split(";")[0]).join("\n");
const aucun = (problemes) => assert.deepEqual(problemes, [], `\n${problemes.join("\n")}`);
const programmes = fichiers(/\.(MPF|SPF)$/, "exemples").map((f) => ({ f, texte: lire(f), code: sansCommentaires(lire(f)) }));

test("liens internes : fichier et titre visés existent", () => {
  const pb = [];
  const titres = new Map();
  const ancres = (f) => {
    if (!titres.has(f)) {
      const hors = lire(f).replace(/^ *```[\s\S]*?^ *```/gm, "");
      titres.set(f, new Set([...hors.matchAll(/^#+ (.*)$/gm)].map((m) => ancre(m[1]))));
    }
    return titres.get(f);
  };
  for (const f of fichiers(/\.md$/)) {
    // CLAUDE-TOOLS.md est propre au poste de travail, il n'est pas dans le dépôt.
    if (f === "CLAUDE-TOOLS.md") continue;
    for (const [, lien] of lire(f).matchAll(/\]\(([^)]+)\)/g)) {
      if (/^(https?:|mailto:)/.test(lien)) continue;
      const [chemin, titre] = lien.split("#");
      const cible = chemin ? path.posix.join(path.posix.dirname(f), chemin) : f;
      if (!fs.existsSync(path.join(racine, cible))) pb.push(`${f} → ${lien} : fichier absent`);
      else if (titre && cible.endsWith(".md") && !ancres(cible).has(titre)) pb.push(`${f} → ${lien} : titre absent`);
    }
  }
  aucun(pb);
});

test("programmes : ASCII, en-tête de sécurité, TRAORI, 2D et 3D", () => {
  const pb = [];
  for (const { f, texte, code } of programmes) {
    if (/\P{ASCII}/u.test(texte)) pb.push(`${f} : caractère non ASCII`);
    if (!texte.includes("; AVERTISSEMENT : programme d'exemple NON TESTE sur machine.")) pb.push(`${f} : en-tête de sécurité absent`);
    if (!/^[A-Z_]{2}[A-Z0-9_]{0,29}\.(MPF|SPF)$/.test(path.basename(f))) pb.push(`${f} : nom non conforme`);
    if (f.endsWith(".MPF") && !/_[23]D\.MPF$/.test(f)) pb.push(`${f} : suffixe _2D ou _3D absent`);
    if (code.split("TRAORI").length !== code.split("TRAFOOF").length) pb.push(`${f} : TRAORI / TRAFOOF non appariés`);
    if (code.includes("TRAORI") && !f.includes("/15-")) pb.push(`${f} : TRAORI hors de l'exemple 15`);
    if (f.endsWith("_2D.MPF") && !/\bZ/.test(code)) pb.push(`${f} : 2D sans Z`);
    if (f.endsWith("_3D.MPF")) {
      let avecMacros = code;
      for (const [, nom, valeur] of code.matchAll(/^\s*DEFINE\s+(\w+)\s+AS\s+(.*)$/gm)) {
        avecMacros = avecMacros.replace(new RegExp(`^(\\s*(?:N\\d+\\s+)?)${nom}\\b`, "gm"), (_, debut) => debut + valeur);
      }
      const pivote = avecMacros.split("\n").some((l) => /\b(G1|G2|G3|CIP)\b/.test(l) && /(?<![\w$[])[BC](?:=|-?\d)|[ABC]3=/.test(l));
      if (!pivote && !/MCALL|\b[A-Z_]+_(TUBE|BIS)\(/.test(code)) pb.push(`${f} : 3D sans pivot de B/C en coupant`);
    }
  }
  aucun(pb);
});

test("sous-programmes : appels, EXTERN et PROC ont le même nombre d'arguments", () => {
  const compter = (s) => s.split(",").filter((x) => x.trim()).length;
  const pb = [];
  const externs = new Map();
  const procs = new Map();
  for (const { code } of programmes) {
    for (const [, nom, args] of code.matchAll(/^\s*EXTERN\s+(\w+)\(([^)]*)\)/gm)) externs.set(nom, (externs.get(nom) ?? new Set()).add(compter(args)));
    for (const [, nom, args] of code.matchAll(/^\s*PROC\s+(\w+)\(([^)]*)\)/gm)) procs.set(nom, (procs.get(nom) ?? new Set()).add(compter(args)));
  }
  assert.ok(externs.size > 0);
  for (const [nom, nombres] of externs) {
    if (procs.has(nom)) assert.deepEqual(procs.get(nom), nombres, `PROC ${nom} différent de son EXTERN`);
    for (const { f, code } of programmes) {
      for (const [, args] of code.matchAll(new RegExp(`(?<!EXTERN\\s+)\\b${nom}\\(([^)]*)\\)`, "g"))) {
        if (!nombres.has(compter(args)) && !/\b(REAL|INT|BOOL|STRING)\b/.test(args)) pb.push(`${f} : ${nom}(${args})`);
      }
    }
  }
  aucun(pb);
});

/** Format FAO : tous les axes dans chaque bloc, 3 décimales, jamais de G0 en diagonale. */
function controlerFormat(f, code) {
  const pb = [];
  let mode = null;
  let precedent = null;
  let g91 = false;
  let protection = false;
  for (const ligne of code.split("\n")) {
    if (!ligne.trim()) continue;
    if (ligne.includes("CPROTDEF")) protection = true;
    if (ligne.includes("EXECUTE")) {
      protection = false;
      continue;
    }
    if (/\bG91\b/.test(ligne)) g91 = true;
    if (/\bG90\b/.test(ligne)) g91 = false;
    mode = ligne.match(/\b(G0|G1|G2|G3|CIP|CT|BSPLINE|CSPLINE|ASPLINE|POLY|RAPIDE|COUPE)\b/g)?.at(-1) ?? mode;
    if (/^\s*(N\d+\s+)?(TRANS|ATRANS|AROTS|AROT|ROTS|ROT|AMIRROR|MIRROR|G25|G26|G11[012]|DEF|MSG)\b/.test(ligne)) continue;
    // Montée ou descente sur place, depuis une position inconnue : Z seul (voir CLAUDE.md).
    if (/^\s*(N\d+\s+)?G0 Z\S+\s*(G9\s*)?$/.test(ligne)) {
      precedent = [precedent?.[0] ?? null, precedent?.[1] ?? null, ligne.match(/Z(\S+)/)[1]];
      mode = "G0";
      continue;
    }
    const ecrit = (a) => new RegExp(`(?<![\\w$[])${a}(=|-?\\d)`).test(ligne);
    if (!mode || protection || ![..."XYZ"].some(ecrit) || /\b(AP|RP)=/.test(ligne)) continue;
    const ou = `${f} | ${ligne.trim().slice(0, 90)}`;
    for (const [, , cote] of ligne.matchAll(/(?<![\w$[=(.])([XYZBC])(-?\d+(?:\.\d+)?)(?![\d.=\w\]])/g)) if (!/\.\d{3}$/.test(cote)) pb.push(`${ou} : 3 décimales`);
    if (f.endsWith("_2D.MPF") && ![..."XYZ"].every(ecrit)) pb.push(`${ou} : X Y Z attendus`);
    if (f.endsWith("_3D.MPF") && ![..."XYZBC"].every(ecrit) && !/[ABC]3=/.test(ligne)) pb.push(`${ou} : X Y Z B C attendus`);
    const valeur = (a) => ligne.match(new RegExp(`(?<![\\w$[])${a}(=?[-\\w.()[\\]+*/]+)`))?.[1] ?? null;
    const [x, y, z] = [..."XYZ"].map(valeur);
    if (precedent && ["G0", "RAPIDE"].includes(mode) && !g91 && x && y && z && !ligne.includes("IC(")) {
      const [px, py, pz] = precedent;
      if (px && py && pz && z !== pz && (x !== px || y !== py)) pb.push(`${ou} : G0 en diagonale`);
    }
    precedent = [x ?? precedent?.[0] ?? null, y ?? precedent?.[1] ?? null, z ?? precedent?.[2] ?? null];
  }
  return pb;
}

test("programmes : format FAO (tous les axes, 3 décimales, une ligne = un mouvement)", () => {
  aucun(programmes.flatMap(({ f, code }) => controlerFormat(f, code)));
});

test("le contrôle du format détecte bien chaque défaut", () => {
  const defaut = (f, code, motif) => assert.ok(controlerFormat(f, code).some((p) => p.includes(motif)), `${motif} : ${code}`);
  defaut("A_2D.MPF", "G0 X1.0 Y0.000 Z0.000", "3 décimales");
  defaut("A_2D.MPF", "G0 X1.000 Y0.000", "X Y Z attendus");
  defaut("A_3D.MPF", "G1 X1.000 Y0.000 Z0.000 B0.000", "X Y Z B C attendus");
  defaut("A_2D.MPF", "G0 X1.000 Y0.000 Z9.000\nG0 X2.000 Y0.000 Z1.000", "diagonale");
});

/** Les fiches des sections 01 et 02 : un Exemple 2D et un Exemple 3D conformes. */
test("fiches 01 et 02 : Exemple 2D et Exemple 3D conformes aux conventions", () => {
  const pb = [];
  for (const f of fichiers(/\.md$/, "docs").filter((x) => /^docs\/0[12]-/.test(x))) {
    for (const fiche of lire(f).split(/^(?=### )/m).slice(1)) {
      const titre = fiche.split("\n")[0];
      const dire = (m) => pb.push(`${f} | ${titre} : ${m}`);
      const champ = (nom) => fiche.match(new RegExp(`^- \\*\\*${nom}\\*\\*[\\s\\S]*?(?=^- \\*\\*|(?![\\s\\S]))`, "m"))?.[0] ?? "";
      const extrait = (c) => [...c.matchAll(/```gcode\n([\s\S]*?)```/g)].map((m) => m[1]).join("\n");
      const champs = ["Exemple 2D", "Exemple 3D", "Où l'insérer"].map((nom) => [nom, champ(nom)]);
      for (const [nom, c] of champs) {
        if (!c) dire(`${nom} absent`);
        const brut = extrait(c);
        const code = sansCommentaires(brut);
        if (/\b(G1|G2|G3|CIP|CT)\b/.test(code) && !/\bZ/.test(code) && !/SPF|PROC/.test(brut)) dire(`${nom} : coupe sans Z`);
        if (/allumage/i.test(brut) && !brut.includes("regulation de hauteur")) dire(`${nom} : allumage sans ligne de régulation de hauteur`);
        const traori = code.includes("TRAORI");
        if ((traori || /\b[ABC]3=/.test(code)) && !titre.startsWith("### TRAORI") && !(f.includes("orientation-tete") && !traori)) dire(`${nom} : TRAORI ou A3/B3/C3 hors de sa fiche`);
        if (nom !== "Où l'insérer" && c.includes("exemples/")) dire(`${nom} : renvoi vers exemples/`);
      }
      let mode = null;
      const pivote = sansCommentaires(extrait(champs[1][1])).split("\n").some((l) => {
        mode = l.match(/\b(G0|G1|G2|G3|CIP|CT|COUPE|[ABC]SPLINE|POLY)\b/g)?.at(-1) ?? mode;
        return mode && mode !== "G0" && /(?<![\w$[])[BC](?:=|-?\d)|TILT=[1-9]/.test(l);
      });
      if (!pivote) dire("Exemple 3D sans pivot de B/C en coupant");
    }
  }
  aucun(pb);
});

const tousLesCodes = () => [
  ...programmes.map(({ f, code }) => ({ ou: f, code })),
  ...fichiers(/\.md$/).filter((f) => !f.startsWith("test-mcp")).flatMap((f) => [...lire(f).matchAll(/```gcode\n([\s\S]*?)```/g)].map((m) => ({ ou: f, code: sansCommentaires(m[1]) }))),
];

test("monter sur place : Z seul, jamais X=IC(0) Y=IC(0) (décalage parcouru, SD42440)", () => {
  const pb = [];
  for (const { ou, code } of tousLesCodes()) for (const l of code.split("\n")) if (/\bG0\b.*X=IC\(0\)\s+Y=IC\(0\)/.test(l)) pb.push(`${ou} | ${l.trim()}`);
  aucun(pb);
});

test("noms de variables : deux lettres ou _ en tête, pas une instruction", () => {
  const pb = [];
  for (const { ou, code } of tousLesCodes()) {
    for (const [, liste] of code.matchAll(/^\s*DEF\s+(?:REAL|INT|BOOL|CHAR|AXIS|FRAME|STRING\[\d+\])\s+(.*)$/gm)) {
      // Ni les valeurs, ni les indices : seulement les noms déclarés.
      const noms = liste.replace(/"[^"]*"|\([^)]*\)|\[[^\]]*\]/g, "").split(",").map((x) => x.split("=")[0].trim());
      for (const nom of noms) if (nom && (!/^[A-Z_]{2}\w{0,29}$/i.test(nom) || /^(ANG|THETA|PHI|AC|IC|DC|RT|AX)$/i.test(nom))) pb.push(`${ou} | DEF ${nom}`);
    }
  }
  aucun(pb);
});

test("un contrôle raté (SETAL) n'est jamais suivi d'une découpe", () => {
  const pb = [];
  for (const { ou, code } of tousLesCodes()) {
    const lignes = code.split("\n").map((l) => l.replace(/^\s*(N\d+\s+)?/, "").trim()).filter(Boolean);
    lignes.forEach((l, i) => {
      if (!l.startsWith("SETAL(") || !/^\d+$/.test(l.slice(6, 11))) return;
      // Permis : une branche ELSE, un drapeau qui interdit la découpe, ou un saut vers la fin.
      const suite = lignes.slice(i + 1).find((x) => !/^M0\b/.test(x));
      if (suite === "ENDIF" && lignes.slice(i + 1).some((x) => /\bG1\b/.test(x)) && !/\b(OK|MES_OK) = FALSE/.test(code)) pb.push(`${ou} | ${l}`);
    });
  }
  aucun(pb);
});

test("biseau 3D : B et C ne changent pas le long d'un côté droit", () => {
  // Pivot voulu le long du trait : arcs, splines, petits blocs, points calculés, tubes.
  const permis = /\/(02|04|10|11|12|15|17|20|23|26|29|30)-/;
  const pb = [];
  for (const { f, code } of programmes.filter((p) => p.f.endsWith("_3D.MPF") && !permis.test(p.f))) {
    let avant = null;
    let mode = null;
    for (const l of code.split("\n")) {
      mode = l.match(/\b(G0|G1|G2|G3|CIP|RAPIDE|COUPE|PIVOT|[ABC]SPLINE)\b/g)?.at(-1) ?? mode;
      const m = l.match(/ X(\S+) Y(\S+) Z\S+ B(\S+) C(\S+)/);
      if (!m) continue;
      const [, x, y, b, c] = m;
      // Une amorce ou une sortie courte (F1000) peut incliner la tête hors du contour utile.
      const surPlace = x === "=IC(0)" && y === "=IC(0)";
      if (["G1", "COUPE"].includes(mode) && avant && !surPlace && !/F1000\b/.test(l) && (x !== avant[0] || y !== avant[1]) && (b !== avant[2] || c !== avant[3])) pb.push(`${f} | ${l.trim()}`);
      avant = [x, y, b, c];
    }
  }
  aucun(pb);
});

test("README des exemples : les blocs cités sont identiques aux programmes", () => {
  const pb = [];
  const net = (l) => l.split(";")[0].replace(/\s+/g, " ").trim();
  for (const readme of fichiers(/^README\.md$/, "exemples").filter((f) => f.split("/").length === 3)) {
    const dossier = path.posix.dirname(readme);
    const blocs = new Set(programmes.filter((p) => p.f.startsWith(`${dossier}/`)).flatMap((p) => p.code.split("\n").map(net)));
    for (const [, extrait] of lire(readme).matchAll(/```gcode\n([\s\S]*?)```/g)) {
      for (const l of extrait.split("\n").map(net)) if (/^N\d+ /.test(l) && !/…|\.\.\./.test(l) && !blocs.has(l)) pb.push(`${readme} | ${l}`);
    }
  }
  aucun(pb);
});

test("les index citent tous les exemples", () => {
  const dossiers = fs.readdirSync(path.join(racine, "exemples")).filter((d) => /^\d\d-/.test(d));
  aucun(dossiers.filter((d) => !lire("exemples/README.md").includes(d)).map((d) => `exemples/README.md : ${d}`));
  // Le README principal renvoie aux sommaires de section : chacun doit citer toutes ses pages.
  for (const section of ["00-introduction", "01-base-iso", "02-sinumerik", "05-avance"]) {
    const index = lire(`docs/${section}/README.md`);
    assert.ok(lire("README.md").includes(`docs/${section}/README.md`), section);
    aucun(fs.readdirSync(path.join(racine, "docs", section)).filter((f) => f !== "README.md" && !index.includes(f)).map((f) => `docs/${section}/README.md : ${f}`));
  }
});

test("anonymat : aucun modèle de machine TRUMPF ni module de FAO cité", () => {
  const motif = /\b(TruLaser|TruTops|TruMatic|TruMark|TruDisk|TruFiber|TruFlow)\b/i;
  aucun([...fichiers(/\.(md|MPF|SPF|js|json)$/), "LICENSE-DOCS"].filter((f) => !/^(CLAUDE|package-lock)|automatiques\/depot/.test(f) && motif.test(lire(f))));
});
