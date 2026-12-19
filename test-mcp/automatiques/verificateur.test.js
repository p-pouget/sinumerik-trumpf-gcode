import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { chargerDepot } from "../../mcp/src/lecture.js";
import { FICHES, verifier } from "../../mcp/src/verificateur.js";

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const depot = chargerDepot(racine);
const programmes = depot.exemples.flatMap((e) => e.programmes.map((p) => ({ ...p, ou: `${e.numero}/${p.nom}` })));
const regles = (t, nom) => verifier(t, { nom }).remarques.map((r) => `${r.niveau}:${r.regle}:${r.ligne}`);
const a = (t, attendu) => assert.ok(regles(t).some((r) => r.startsWith(attendu)), `${attendu} attendu, obtenu ${regles(t)}\n${t}`);
const sans = (t, regle) => assert.ok(!regles(t).some((r) => r.includes(regle)), `${regle} inattendu : ${regles(t)}\n${t}`);

test("chaque règle renvoie vers une fiche qui existe", () => {
  const ids = new Set(depot.entrees.map((e) => e.id));
  for (const [regle, id] of Object.entries(FICHES)) assert.ok(ids.has(id), `${regle} → ${id}`);
});

test("les programmes du dépôt ne donnent aucune fausse alerte", () => {
  assert.equal(programmes.length, 71);
  for (const p of programmes) assert.deepEqual(verifier(p.texte, { nom: p.nom }).remarques, [], p.ou);
});

test("les extraits des fiches n'ont ni diagonale, ni laser oublié, ni arrêt laser allumé", () => {
  let n = 0;
  for (const e of depot.entrees.filter((x) => x.type === "fiche")) {
    for (const m of e.corps.matchAll(/```gcode\n([\s\S]*?)```/g)) {
      // Lignes de syntaxe, et extraits qui réunissent deux fichiers (sous-programme et appelant).
      if (/…|\.\.\./.test(m[1]) || /^\s*; programme principal/m.test(m[1])) continue;
      n++;
      const r = verifier(m[1].replace(/^ {2}/gm, ""), { nom: "EXTRAIT.SPF" }).remarques;
      assert.deepEqual(r.filter((x) => ["diagonale", "tete-inclinee", "arret-laser", "memoire", "rapide", "def", "bloc", "synchrone"].includes(x.regle)), [], e.id);
    }
  }
  assert.ok(n > 300, `${n} extraits`);
});

test("G0 en diagonale", () => {
  const debut = "G90 G54\nG0 X=IC(0) Y=IC(0) Z20\nG0 X0 Y0 Z20\n";
  a(`${debut}G0 X50 Y0 Z1\nM30`, "erreur:diagonale:4");
  a(`${debut}G0 X50.000 Z1\nM30`, "erreur:diagonale:4");
  a(`${debut}G0 X50 Y0 Z100\nM30`, "alerte:diagonale:4");
  a(`${debut}G0 X=IC(5) Y0 Z=IC(-5)\nM30`, "erreur:diagonale:4");
  a(`${debut}G91\nG0 X5 Y0 Z-5\nG90\nM30`, "erreur:diagonale:5");
  a(`${debut}X50 Z1\nM30`, "erreur:diagonale:4");
  a(`${debut}N40 G00 X50 Y0 Z1\nM30`, "erreur:diagonale:4");
  a(`DEFINE RAPIDE AS G0\n${debut}RAPIDE X50 Y0 Z1\nM30`, "erreur:diagonale:5");
  sans(`${debut}G0 X0.000 Y0 Z1\nM30`, "diagonale");
  sans(`${debut}G0 X50 Y0 Z20.0\nG0 X50 Y0 Z1\nM30`, "diagonale");
  sans(`${debut}G1 X50 Y0 Z1 F1000\nM30`, "diagonale");
  sans(`${debut}G0 X50 Y0 Z=20\nM30`, "diagonale");
  sans(`${debut}; G0 X50 Y0 Z1\nMSG("G0 X50 Z1")\nM30`, "diagonale");
  sans(`${debut}G111 X5 Y5\nG0 AP=0 RP=30 Z20\nG0 AP=0 RP=30 Z1\nM30`, "diagonale");
  a(`${debut}G0 AP=0 RP=30 Z1\nM30`, "erreur:diagonale:4");
  a("G90\nG0 X10 Y10 Z5\nM30", "alerte:premier-mouvement:2");
});

test("sabotage : toute descente fusionnée dans les exemples est détectée", () => {
  // On supprime la ligne « au-dessus du point » : la descente qui suit devient diagonale.
  let essais = 0;
  let vus = 0;
  for (const p of programmes) {
    const lignes = p.texte.split("\n");
    for (let i = 1; i < lignes.length; i++) {
      const [ici, avant] = [lignes[i], lignes[i - 1]];
      const xy = (l) => l.match(/\bG0 (X\S+ Y\S+) Z=HAUT_(\w+)/);
      const [m, k] = [xy(ici), xy(avant)];
      if (!m || !k || m[1] !== k[1] || m[2] !== "COUPE" || k[2] !== "SECU" || /IC\(/.test(m[1])) continue;
      // La position d'avant doit être connue et différente, sinon la ligne supprimée ne servait à rien.
      const precedent = lignes.slice(0, i - 1).reverse().find((l) => /^\s*N\d+\s+G[01] X/.test(l));
      if (!precedent || /IC\(/.test(precedent) || precedent.includes(m[1])) continue;
      if (lignes.slice(0, i - 1).slice(-12).some((l) => /^\s*N?\d*\s*(FOR|IF|WHILE|LOOP|REPEAT|TRANS|ATRANS|AROT|MCALL|TROU|[A-Z_]+\s*=|\w+:)/.test(l))) continue;
      essais++;
      const sabote = lignes.filter((_, j) => j !== i - 1).join("\n");
      if (verifier(sabote, { nom: p.nom }).remarques.some((r) => r.regle === (/_3D/.test(p.nom) ? "tete-inclinee" : "diagonale") || r.regle === "diagonale")) vus++;
      else console.log("non vu :", p.ou, ici.trim());
    }
  }
  assert.ok(essais >= 5, `${essais} essais seulement`);
  assert.equal(vus, essais);
});

test("sabotage : une fermeture supprimée dans les exemples est toujours détectée", () => {
  let essais = 0;
  const cas = [[/^\s*(N\d+\s+)?(ENDIF|ENDFOR|ENDWHILE|ENDLOOP)\b/, "bloc"], [/^\s*(N\d+\s+)?TRAFOOF\b/, "transformation"], [/^\s*(N\d+\s+)?MCALL\s*(;.*)?$/, "mcall"], [/^\s*(N\d+\s+)?M30\b/, "fin"]];
  for (const p of programmes) {
    const lignes = p.texte.split("\n");
    for (const [motif, regle] of cas) {
      const trouvees = lignes.map((l, i) => (motif.test(l) ? i : -1)).filter((i) => i >= 0);
      for (const i of regle === "mcall" ? trouvees.slice(-1) : trouvees) {
        essais++;
        const r = verifier(lignes.filter((_, j) => j !== i).join("\n"), { nom: p.nom }).remarques;
        assert.ok(r.some((x) => x.regle === regle), `${p.ou} ligne ${i + 1} : ${lignes[i]}`);
      }
    }
  }
  assert.ok(essais >= 60, `${essais} essais seulement`);
});

test("structures et étiquettes", () => {
  a("IF R1>0\nM30", "erreur:bloc:1");
  a("ENDIF\nM30", "erreur:bloc:1");
  a("FOR R1=1 TO 3\nIF R1>1\nENDFOR\nM30", "erreur:bloc:2");
  a("ELSE\nM30", "erreur:bloc:1");
  sans("IF R1>0 GOTOF FIN\nFIN: M30", "bloc");
  sans("REPEAT\nR1=R1+1\nUNTIL R1>3\nM30", "bloc");
  sans("DEBUT:\nG4 F1\nENDLABEL:\nREPEAT DEBUT P=2\nM30", "bloc");
  a("GOTOF FIN\nM30", "erreur:etiquette:1");
  a("DEBUT:\nGOTOF DEBUT\nM30", "erreur:etiquette:2");
  a("GOTOB FIN\nFIN:\nM30", "erreur:etiquette:1");
  sans("CASE (R1) OF 1 GOTOF AA 2 GOTOF BB DEFAULT GOTOF CC\nAA:\nBB:\nCC:\nM30", "etiquette");
});

test("actions synchrones", () => {
  a("LOCK(1)\nM30", "erreur:synchrone:1");
  a("UNLOCK(1)\nM30", "erreur:synchrone:1");
  a("ID=1 WHEN $AA_IW[X]>5 DO CANCEL(2)\nM30", "erreur:synchrone:1");
  sans("ID=1 WHEN $AA_IW[X]>5 DO LOCK(2)\nCANCEL(1)\nM30", "synchrone");
  a("ID=1 DO $AC_MARKER[1]=1\nID=1 DO $AC_MARKER[1]=2\nM30", "alerte:synchrone-id:2");
  sans("ID=1 DO $AC_MARKER[1]=1\nCANCEL(1)\nID=1 DO $AC_MARKER[1]=2\nM30", "synchrone-id");
  a("ID=1050 DO $AC_MARKER[1]=1\nM30", "alerte:synchrone-id:1");
});

test("états oubliés en fin de programme", () => {
  a("G91\nG1 X5 F100\nM30", "erreur:g91:1");
  a("TRANS X10\nM30", "alerte:frame:1");
  sans("TRANS X10\nTRANS\nM30", "frame");
  sans("PROC ESSAI(REAL L) SAVE\nG91\nTRANS X10\nRET", "frame");
  a("G41 G1 X5 F100\nM30", "alerte:correction:1");
  a("TRAORI\nM30", "alerte:transformation:1");
  a("RNDM=2\nM30", "alerte:rndm:1");
  sans("RNDM=2\nRNDM=0\nM30", "rndm");
  a("G90", "alerte:fin:1");
  a("G90\nDEF REAL L\nM30", "erreur:def:2");
  a("G90\nG1 X5\nM30", "alerte:avance:2");
});

test("laser allumé : arrêts et rapides", () => {
  const on = "TC_LASER_ON(1)\n";
  a(`${on}STOPRE\nTC_LASER_OFF(1)\nM30`, "alerte:arret-laser:2");
  a(`${on}STOPFIFO\nTC_LASER_OFF(1)\nM30`, "alerte:memoire:2");
  a(`${on}M0\nTC_LASER_OFF(1)\nM30`, "alerte:arret-laser:2");
  a("G0 X=IC(0) Y=IC(0) Z5\nG0 X0 Y0 Z5\nTC_LASER_ON\nG0 X50 Y0 Z5\nTC_LASER_OFF\nM30", "alerte:rapide:4");
  a(`${on}M30`, "alerte:arret-laser:1");
  sans("TC_LASER_ON(1)\nTC_LASER_OFF(1)\nSTOPRE\nM30", "arret-laser");
  a(`${on}TC_LASER_OFF(1)\nM30`, "info:cycle:1");
});

test("5 axes : tête inclinée, une diagonale en G0 est une simple information", () => {
  const debut = "G90 G54\nG0 X=IC(0) Y=IC(0) Z50 B=IC(0) C=IC(0)\n";
  const vertical = `${debut}G0 X0 Y0 Z50 B0.000 C0.000\n`;
  const incline = `${debut}G0 X0 Y0 Z50 B45.000 C90.000\n`;
  // Verticale et sûre de l'être : la remarque reste une erreur probable.
  a(`${vertical}G0 X50 Y0 Z1 B0.000 C0.000\nM30`, "erreur:diagonale:4");
  a(`${vertical}G0 X50 Y0 Z1 B0.000 C180.000\nM30`, "erreur:diagonale:4");
  a(`${vertical}G0 X50 Y0 Z1\nM30`, "erreur:diagonale:4");
  a(`${incline}G0 X0 Y0 Z50 B0 C0\nG0 X50 Y0 Z1 B0 C0\nM30`, "erreur:diagonale:5");
  // Inclinée, qui pivote dans le bloc, angle en variable, vecteur d'orientation.
  for (const t of [
    `${incline}G0 X50 Y0 Z1 B45.000 C90.000\nM30`,
    `${incline}G0 X50 Y0 Z1\nM30`,
    `${vertical}G0 X50 Y0 Z1 B30.000 C0.000\nM30`,
    `${incline}G0 X50 Y0 Z1 B0.000 C0.000\nM30`,
    `${vertical}G0 X0 Y0 Z50 B=ANGLE C0.000\nG0 X50 Y0 Z1 B=ANGLE C0.000\nM30`,
    `${vertical}G0 X0 Y0 Z50 B=IC(20) C0.000\nG0 X50 Y0 Z1\nM30`,
    `${vertical}G0 X0 Y0 Z50 A3=1 B3=0 C3=1\nG0 X50 Y0 Z1\nM30`,
    `${vertical}G1 X5 Y0 Z50 B20.000 C0.000 F1000\nG0 X50 Y0 Z90\nM30`,
  ]) {
    a(t, "info:tete-inclinee");
    sans(t, "diagonale");
  }
});

test("5 axes : des centaines de diagonales donnent une seule remarque", () => {
  const corps = Array.from({ length: 300 }, (_, i) => `G0 X${i + 1}.000 Y0.000 Z${(i % 2) + 1}.000 B45.000 C0.000`).join("\n");
  const r = verifier(`G90\nG0 X=IC(0) Y=IC(0) Z50 B=IC(0)\nG0 X0 Y0 Z50 B45 C0\n${corps}\nM30`).remarques;
  assert.equal(r.length, 1);
  assert.match(r[0].message, /^300 G0/);
  assert.match(r[0].message, /ne pas séparer/);
});

test("la correction proposée pour une diagonale est dans le bon ordre", () => {
  const message = (z1, z2) => verifier(`G90\nG0 X=IC(0) Y=IC(0) Z20\nG0 X0 Y0 Z${z1}\nG0 X50 Y20 Z${z2}\nM30`).remarques.find((r) => r.ligne === 4).message;
  assert.match(message(20, 1), /1\. X\/Y.*2\. descendre/);
  assert.match(message(1, 20), /1\. monter.*2\. X\/Y/);
});

test("écriture compacte : même résultat qu'avec des espaces", () => {
  for (const [serre, large] of [
    ["N10G90\nN20G0X0Y0Z50\nN30G0X100Y100Z1\nN40M30", "N10 G90\nN20 G0 X0 Y0 Z50\nN30 G0 X100 Y100 Z1\nN40 M30"],
    ["N10G91G1X10F100\nN20M30", "N10 G91 G1 X10 F100\nN20 M30"],
    ["G42G1X10Y0F100\nM30", "G42 G1 X10 Y0 F100\nM30"],
    ["G0X=IC(0)Y=IC(0)Z20\nG0X0Y0Z20\nG0X5Y0Z1\nM30", "G0 X=IC(0) Y=IC(0) Z20\nG0 X0 Y0 Z20\nG0 X5 Y0 Z1\nM30"],
  ]) {
    assert.deepEqual(regles(serre), regles(large));
    assert.ok(regles(serre).length, serre);
  }
  sans("DEF REAL AB12X3 = 1\nG90\nM30", "nom");
});

test("descente en diagonale juste après une montée, ou après une structure", () => {
  a("G90\nG0 Z100\nG0 X50 Y50 Z2\nM30", "alerte:diagonale:3");
  a("G90\nG0 X0 Y0 Z100\nIF R1==1\nG0 X50 Y50 Z2\nENDIF\nM30", "erreur:diagonale:4");
  a("G90\nG0 X0 Y0 Z100\nIF R1==1\nG0 X9 Y0 Z100\nENDIF\nG0 X0 Y0 Z2\nM30", "alerte:diagonale:6");
  a("G90\nG0 X0 Y0 Z100\nPOS[C1]=90 G0 X50 Y50 Z2\nM30", "erreur:diagonale:3");
  sans("G90\nG0 Z100\nG0 X50 Y50 Z100\nG0 X50 Y50 Z2\nM30", "diagonale");
});

test("traverser en rapide à la hauteur de coupe", () => {
  const coupe = "G90\nG0 Z50\nG0 X0 Y0 Z50\nG0 X0 Y0 Z1\nG1 X10 Y0 Z1 F100\n";
  a(`${coupe}G0 X500 Y500 Z1\nM30`, "alerte:traversee:6");
  a(`${coupe}G0 X500 Y500\nM30`, "alerte:traversee:6");
  sans(`${coupe}G0 X10 Y0 Z50\nG0 X500 Y500 Z50\nM30`, "traversee");
});

test("cote relative après un changement de décalage (SD42440)", () => {
  a("G90 G54\nG0 X=IC(0) Y=IC(0) Z20\nM30", "alerte:relatif:2");
  a("G90\nTRANS X10\nG91 G0 X5\nG90\nTRANS\nM30", "alerte:relatif:3");
  sans("G90 G54\nG0 Z20\nG0 X0 Y0 Z20\nG0 X=IC(5) Y=IC(0) Z20\nM30", "relatif");
});

test("programmes corrects : pas de fausse alerte", () => {
  const aucune = (t, nom) => assert.deepEqual(verifier(t, { nom }).remarques.map((r) => r.message), [], t);
  aucune("%_N_PIECE_MPF\n;$PATH=/_N_MPF_DIR\nDEF REAL HC=1.0\nG90\nM30");
  aucune("G90\nG0 Z100\nG0 X1 Y1 Z100\nG75 X0 Y0 Z0 FP=1\nM30");
  aucune('DEF STRING[32] CIBLE="FIN_P"\nG90\nGOTOF CIBLE\nFIN_P: M30');
  aucune("G90\nG0 SUPA Z0 D0\nG0 X100 Y50 Z100\nM30");
  aucune("G1 X=IC(10) Y=IC(0)\nRET", "MOTIF.SPF");
});

test("noms interdits, G4, écritures Fanuc", () => {
  a("DEF REAL X1=12.0\nM30", "erreur:nom:1");
  a("DEF REAL POS_A, P1_X\nM30", "erreur:nom:1");
  sans("DEF REAL POS_A=1, P_IDEAL[3,3]=SET(1,2,3), _AB\nM30", "nom");
  a("G4 F0.5\nG1 X50\nM30", "alerte:avance:2");
  a("O0001\nG28 X0\nM30", "erreur:fanuc:1");
  a("G90 G43 H1 Z50\nM30", "erreur:fanuc:1");
});

test("autres pièges", () => {
  a("#100=5\nM30", "erreur:fanuc:1");
  sans('R100=5 ; ancien #100\nMSG("PIECE #1")\nM30', "fanuc");
  a("G0 C1 90\nM30", "erreur:adresse:1");
  sans("G0 C1=90\nM30", "adresse");
  a("STOLF=3\nM30", "alerte:stolf:1");
  a("DELAYFSTON\nM0\nDELAYFSTOF\nM30", "erreur:delayfst:2");
  a("R1=5 é\nM30", "alerte:encodage:1");
  sans('MSG("été")\nM30 ; terminé', "encodage");
});

test("textes inattendus : vide, binaire, énorme, fins de ligne Windows", () => {
  for (const t of ["", "\n\n", "\u0000\uFFFF((((", "IF ".repeat(5000), '"'.repeat(999), "X=".repeat(5000)]) assert.ok(Array.isArray(verifier(t).remarques));
  assert.equal(verifier("G90\r\nG91\r\nG90\r\nM30").remarques.length, 0);
  const long = Array.from({ length: 100_000 }, (_, i) => `N${i} G1 X${i}.123 Y${i}.5 Z1.000 B10.000 C${i % 360}.000 F2000`).join("\n");
  const t0 = performance.now();
  verifier(`${long}\nM30`);
  assert.ok(performance.now() - t0 < 10_000, "trop lent");
});
