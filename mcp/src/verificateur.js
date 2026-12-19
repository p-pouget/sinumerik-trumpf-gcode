/**
 * Vérificateur de programmes CN (.MPF / .SPF) : cherche des pièges connus, décrits dans
 * les fiches du dépôt. Règles fixes, sans IA. Il ne prouve pas qu'un programme est bon :
 * il ne connaît ni la machine, ni les collisions, ni les cycles TC_.
 *
 * Niveaux : « erreur » (refusé par la CN, ou dangereux tel quel), « alerte » (à regarder),
 * « info » (à savoir).
 */

const S = "docs/02-sinumerik";
const B = "docs/01-base-iso";

/** Fiche qui explique chaque règle (les tests vérifient que ces identifiants existent). */
export const FICHES = {
  diagonale: "docs/06-securite-bonnes-pratiques.md#2-les-pièges-les-plus-dangereux",
  "premier-mouvement": "docs/06-securite-bonnes-pratiques.md#6-règles-décriture-qui-évitent-les-erreurs",
  g91: `${B}/plans-cotes-unites.md#g90--g91--ac--ic--cotation-absolue--relative`,
  bloc: `${S}/structures-controle.md#règles-communes`,
  etiquette: `${S}/structures-controle.md#gotof--gotob--goto--gotoc--sauts`,
  synchrone: `${S}/actions-synchrones.md#cancel--lock--unlock--reset--gérer-les-actions-modales`,
  "synchrone-id": `${S}/actions-synchrones.md#when--whenever--from--every--do`,
  traversee: "docs/06-securite-bonnes-pratiques.md#2-les-pièges-les-plus-dangereux",
  relatif: `${B}/plans-cotes-unites.md#g90--g91--ac--ic--cotation-absolue--relative`,
  nom: `${S}/variables.md#def--variables-typées`,
  fanuc: "docs/04-comparaison-fanuc.md#tableau-déquivalences",
  "tete-inclinee": "docs/06-securite-bonnes-pratiques.md#2-les-pièges-les-plus-dangereux",
  adresse: `${B}/adresses-fonctions-h.md#adresses-et-affectation-de-valeurs`,
  "arret-laser": `${S}/variables-systeme.md#stopre--arrêt-du-prétraitement`,
  memoire: `${S}/trajectoire-vitesse.md#stopfifo--startfifo--fifoctrl--remplir-la-mémoire-de-prétraitement`,
  rapide: `${B}/deplacements.md#g0--déplacement-en-rapide`,
  stolf: `${S}/trajectoire-vitesse.md#stolf--tolérance-des-mouvements-en-rapide`,
  frame: `${S}/origines-frames.md#trans--atrans--décalage-programmable`,
  transformation: `${S}/orientation-tete.md#traori--trafoof--transformation-dorientation`,
  correction: `${S}/correction-saignee.md#g40--g41--g42--activation-de-la-correction`,
  mcall: `${S}/sous-programmes.md#mcall--appel-modal`,
  rndm: `${S}/elements-contour.md#rndm--arrondi-modal`,
  def: `${S}/variables.md#def--variables-typées`,
  fin: `${B}/fonctions-m.md#m2--m30--fin-de-programme-principal`,
  avance: `${B}/avance-blocs-commentaires.md#f--avance`,
  delayfst: `${S}/interruptions.md#delayfston--delayfstof--portion-protégée-des-arrêts--doux-`,
  encodage: "docs/00-introduction/structure-programme.md#noms-de-fichiers-et-format-de-transfert",
  cycle: "docs/03-trumpf/decoupe/2-doc-machine/espace-reserve.md",
};

const ORDRE = { erreur: 0, alerte: 1, info: 2 };
const FERMETURE = { ENDIF: "IF", ENDFOR: "FOR", ENDWHILE: "WHILE", ENDLOOP: "LOOP", UNTIL: "REPEAT" };
const MVT = /\b(G0?0|G0?1|G0?2|G0?3|G[123]4[78]|CIP|CT|ASPLINE|BSPLINE|CSPLINE|POLY)\b/g;

/** Écriture compacte (« G0X100Y50Z1 », « G1X=IC(5)Y0 ») : une espace entre les mots. */
function aerer(net) {
  if (/^(DEF|PROC|EXTERN|DEFINE)\b/.test(net)) return net;
  const mot = "[GMFXYZABCIJKSTDHP][-+]?\\d*\\.?\\d+";
  const compact = new RegExp(`(?<![\\w$.\\["])((?:${mot}){2,}(?:[XYZABCIJKF](?=\\s*=))?|(?:${mot})+[XYZABCIJKF](?=\\s*=))(?![\\w.])`, "g");
  return net
    .replace(/\)(?=[A-Z])/g, ") ")
    .replace(compact, (bloc) => bloc.replace(/(?<=[\d.])(?=[A-Z])/g, " "));
}

/** Sépare code et commentaire, et vide les chaînes « "…" » pour ne pas y lire du code. */
function separer(ligne) {
  let code = "";
  let dansChaine = false;
  for (let i = 0; i < ligne.length; i++) {
    const c = ligne[i];
    if (c === '"') {
      dansChaine = !dansChaine;
      code += c;
    } else if (c === ";" && !dansChaine) {
      return { code, commentaire: ligne.slice(i + 1) };
    } else if (!dansChaine) code += c;
  }
  return { code, commentaire: "" };
}

/** Valeur d'un axe dans un bloc : « 10.000 », « IC(0) », « POS_X+5 », ou null. */
function valeurAxe(code, axe) {
  const direct = code.match(new RegExp(`(?<![\\w$\\[.])${axe}\\s?([-+]?(?:\\d+\\.?\\d*|\\.\\d+))(?![\\w.=])`));
  if (direct) return String(Number(direct[1]));
  const affecte = code.match(new RegExp(`(?<![\\w$\\[.])${axe}\\s*=\\s*`));
  if (!affecte) return null;
  let i = affecte.index + affecte[0].length;
  let profondeur = 0;
  let valeur = "";
  for (; i < code.length; i++) {
    const c = code[i];
    if (c === "(" || c === "[") profondeur++;
    if (c === ")" || c === "]") profondeur--;
    if (/\s/.test(c) && profondeur <= 0) {
      // Une expression peut contenir des espaces autour d'un opérateur.
      const suite = code.slice(i).match(/^\s*([-+*/])\s*/);
      const avant = /[-+*/]$/.test(valeur);
      if (!suite && !avant) break;
      if (suite && suite[0].trimStart().length === 1 && /^\s+[-+]\S/.test(code.slice(i))) break;
      continue;
    }
    valeur += c;
  }
  const n = Number(valeur);
  return valeur !== "" && Number.isFinite(n) ? String(n) : valeur;
}

/** Déplacement demandé sur un axe : immobile, relatif, ou position absolue. */
function deplacement(valeur, g91) {
  if (valeur === null) return { bouge: false };
  const ic = valeur.match(/^IC\((.*)\)$/);
  if (ic || (g91 && !/^(AC|DC|ACP|ACN)\(/.test(valeur))) {
    const v = ic ? ic[1] : valeur;
    return Number(v) === 0 ? { bouge: false } : { bouge: true, relatif: true, delta: Number(v) };
  }
  // POLY : PO(fin, coefficients…), le premier terme est la position d'arrivée.
  const poly = valeur.match(/^PO\(([^,)]*)/);
  if (poly) return { bouge: true, absolu: Number.isFinite(Number(poly[1])) ? String(Number(poly[1])) : poly[1] };
  return { bouge: true, absolu: valeur.replace(/^AC\((.*)\)$/, "$1") };
}

/** Contrôle un programme et renvoie la liste des remarques, dans l'ordre des lignes. */
export function verifier(texte, { nom = "" } = {}) {
  const lignes = texte.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
  const remarques = [];
  const dire = (niveau, ligne, regle, message) => remarques.push({ niveau, ligne, regle, message });

  // --- Première lecture : macros et étiquettes ------------------------------------
  const macros = [];
  const etiquettes = new Map();
  const blocs = lignes.map((brut, i) => {
    const { code, commentaire } = separer(brut);
    let net = code.toUpperCase().replace(/^\s*\/\d?\s*/, "").replace(/^\s*(?:N\d+|:\d+)\s*/, "").trim();
    const macro = net.match(/^DEFINE\s+(\w+)\s+AS\s+(.+)$/);
    if (macro) macros.push([macro[1], macro[2].trim()]);
    const etiquette = net.match(/^([A-Z_][A-Z0-9_]+):/);
    if (etiquette) {
      etiquettes.set(etiquette[1], i + 1);
      net = net.slice(etiquette[0].length).trim();
    }
    // En-tête de transfert « %_N_NOM_MPF » : ce n'est pas un bloc de programme.
    if (/^%_N_/.test(net)) net = "";
    net = aerer(net);
    const numero = code.toUpperCase().match(/^\s*(?:\/\d?\s*)?(N\d+|:\d+)/);
    if (numero) etiquettes.set(numero[1], i + 1);
    return { n: i + 1, brut, net, commentaire, estMacro: Boolean(macro) };
  });
  for (const b of blocs) {
    if (b.estMacro) continue;
    for (const [mot, remplacement] of macros) {
      b.net = b.net.replace(new RegExp(`(?<![\\w$])${mot}(?![\\w])`, "g"), () => remplacement);
    }
  }

  // --- Seconde lecture : état du programme ----------------------------------------
  const pile = [];
  const etat = {
    mode: null,
    g91: 0,
    position: { X: null, Y: null, Z: null },
    premierMouvement: true,
    laser: 0,
    correction: 0,
    frame: 0,
    transformation: 0,
    mcall: 0,
    rndm: 0,
    lissage: false,
    avance: false,
    decalage: { X: 0, Y: 0, Z: 0 },
    zCoupe: null,
    executable: 0,
    zone: false,
    delayfst: 0,
    fin: 0,
    sauve: false,
    polaire: null,
  };
  const chaines = new Set();
  const actions = new Map();
  const cycles = new Map();
  let fonctionsH = 0;
  // Tête inclinée, la buse s'approche dans son axe : X, Y et Z bougent alors ensemble.
  // « 0 » : B à 0, supposé vertical ; null : inclinée, ou angle inconnu.
  const ORIENTATION = /(?<![\w$\[.])(?:[ABC][2-7]\s*=|B\s?[-+]?[\d.]|B\s*=)/;
  const blocsInclines = [];
  let angleB = blocs.some((b) => !b.estMacro && ORIENTATION.test(b.net)) ? null : "0";
  const sousProgramme = /\.SPF$/i.test(nom) || blocs.some((b) => /^PROC\b/.test(b.net));
  const oublier = (...axes) => {
    for (const a of axes) etat.position[a] = null;
  };

  for (const { n, brut, net, commentaire, estMacro } of blocs) {
    // Repères d'allumage : cycles TC_ du programme, ou commentaires des exemples du dépôt.
    const repere = commentaire.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (!net) {
      if (/^\s*(>>> trumpf : )?allumage laser/.test(repere)) etat.laser = n;
      if (/^\s*(>>> trumpf : )?extinction laser/.test(repere)) etat.laser = 0;
      continue;
    }
    if (estMacro) continue;
    if (/\P{ASCII}/u.test(separer(brut).code)) {
      dire("alerte", n, "encodage", "Caractère accentué ou spécial dans le code (hors chaîne) : risque de refus par la commande.");
    }

    // L'action synchrone s'exécute à part : elle ne change pas l'état du programme.
    const synchrone = /(?<![\w$])DO(?![\w])/.test(net);
    if (synchrone) {
      const [avant, apres] = net.split(/(?<![\w$])DO(?![\w])/);
      if (/(?<![\w$])CANCEL\s*\(/.test(apres)) {
        dire("erreur", n, "synchrone", "CANCEL ne s'écrit que dans le programme, pas dans une action synchrone (utiliser LOCK ou RESET).");
      }
      const id = avant.match(/(?<![\w$])(IDS?)\s*=\s*(\d+)/);
      if (id) {
        const numero = Number(id[2]);
        if (numero >= 1000 && numero <= 1399) {
          dire("alerte", n, "synchrone-id", `Numéro ${numero} réservé au ${numero < 1200 ? "constructeur de la machine" : "fabricant Siemens"} : rester entre 1 et 999.`);
        }
        if (actions.has(numero)) {
          dire("alerte", n, "synchrone-id", `Le numéro ${numero} est déjà pris ligne ${actions.get(numero)} : cette action remplace la première.`);
        }
        actions.set(numero, n);
      }
      etat.executable ||= n;
      continue;
    }
    if (/(?<![\w$])(LOCK|UNLOCK)\s*\(|^RESET\s*\(/.test(net)) {
      const mot = net.match(/(UNLOCK|LOCK|RESET)\s*\(/)[1];
      dire("erreur", n, "synchrone", `${mot} ne s'écrit que dans une action synchrone (après DO). Depuis le programme, utiliser CANCEL.`);
    }
    for (const m of net.matchAll(/(?<![\w$])CANCEL\s*\(([^)]*)\)/g)) {
      for (const id of m[1].split(",")) actions.delete(Number(id));
    }

    // --- Déclarations -------------------------------------------------------------
    if (/^DEF\b/.test(net)) {
      const [, type, liste] = net.match(/^DEF\s+(\w+(?:\[[^\]]*\])?)\s*(.*)$/) ?? [null, "", ""];
      for (const morceau of liste.replace(/"[^"]*"|\([^)]*\)|\[[^\]]*\]/g, "").split(",")) {
        const nom = morceau.split("=")[0].trim();
        if (type.startsWith("STRING")) chaines.add(nom);
        if (nom && !/^[A-Z_]{2}/.test(nom)) dire("erreur", n, "nom", `Nom de variable ${nom} interdit : les deux premiers caractères doivent être des lettres ou « _ ».`);
      }
      if (etat.executable) {
        dire("erreur", n, "def", `Déclaration DEF après le premier bloc exécutable (ligne ${etat.executable}) : les DEF se placent en tête de programme.`);
      }
      continue;
    }
    if (/^(PROC|EXTERN)\b/.test(net)) {
      // SAVE restaure au retour les fonctions G modales et le frame.
      if (/^PROC\b.*\)?\s*\bSAVE\b/.test(net)) etat.sauve = true;
      continue;
    }
    etat.executable ||= n;

    // --- Structures de contrôle ---------------------------------------------------
    const structure = net.match(/^(IF|FOR|WHILE|LOOP|REPEAT|ELSE|ENDIF|ENDFOR|ENDWHILE|ENDLOOP|UNTIL)(?![\w])/)?.[1];
    if (structure === "IF" && !/(?<![\w$])GOTO[FBCS]?(?![\w])/.test(net)) pile.push({ mot: "IF", n, avant: { ...etat.position } });
    else if (["FOR", "WHILE", "LOOP"].includes(structure)) pile.push({ mot: structure, n });
    else if (net === "REPEAT") pile.push({ mot: "REPEAT", n });
    else if (structure === "ELSE") {
      const si = pile.at(-1);
      if (si?.mot !== "IF") dire("erreur", n, "bloc", "ELSE sans IF ouvert.");
      else {
        // La branche ELSE repart de la position d'avant le IF.
        si.alors = { ...etat.position };
        etat.position = { ...si.avant };
      }
    } else if (FERMETURE[structure]) {
      const attendu = FERMETURE[structure];
      const i = pile.map((p) => p.mot).lastIndexOf(attendu);
      if (i < 0) dire("erreur", n, "bloc", `${structure} sans ${attendu} ouvert.`);
      else {
        const [bloc] = pile.slice(i, i + 1);
        if (structure === "ENDIF") {
          // Après ENDIF, une position n'est sûre que si les deux branches finissent au même endroit.
          const autre = bloc.alors ?? bloc.avant;
          for (const a of ["X", "Y", "Z"]) if (etat.position[a] !== autre[a]) oublier(a);
        }
        for (const p of pile.splice(i).slice(1)) {
          dire("erreur", p.n, "bloc", `${p.mot} non refermé avant ${structure} (ligne ${n}).`);
        }
      }
    }
    // D'une branche ou d'un tour à l'autre, la position de départ n'est plus certaine.
    if (structure && !["IF", "ELSE", "ENDIF"].includes(structure)) oublier("X", "Y");

    for (const m of net.matchAll(/(?<![\w$])GOTO([FB]?)\s+([A-Z_]\w+|N\d+)/g)) {
      const cible = etiquettes.get(m[2]);
      if (chaines.has(m[2])) continue; // Saut vers une étiquette dont le nom est dans une chaîne.
      if (!cible) dire("erreur", n, "etiquette", `Étiquette ${m[2]} introuvable dans le programme.`);
      else if (m[1] === "F" && cible <= n) dire("erreur", n, "etiquette", `GOTOF cherche vers la fin, mais ${m[2]} est avant (ligne ${cible}) : utiliser GOTOB.`);
      else if (m[1] === "B" && cible >= n) dire("erreur", n, "etiquette", `GOTOB cherche vers le début, mais ${m[2]} est après (ligne ${cible}) : utiliser GOTOF.`);
    }

    // --- États modaux -------------------------------------------------------------
    if (/\bG91\b/.test(net)) etat.g91 = n;
    if (/\bG90\b/.test(net)) etat.g91 = 0;
    if (/\bG4[12]\b/.test(net)) etat.correction = n;
    if (/\bG40\b/.test(net)) etat.correction = 0;
    if (/\b(G64[1-5]|COMPON|COMPCURV|COMPCAD)\b/.test(net)) etat.lissage = true;
    if (!/^G4\b/.test(net) && /(?<![\w$])F\s*(=|\d)/.test(net)) etat.avance = true;
    if (/(?<![\w$])TRAORI\b/.test(net)) [etat.transformation, etat.position] = [n, { X: null, Y: null, Z: null }];
    if (/(?<![\w$])TRAFOOF\b/.test(net)) [etat.transformation, etat.position] = [0, { X: null, Y: null, Z: null }];
    const frame = net.match(/^(A?)(TRANS|ROTS?|SCALE|MIRROR)(?![\w])\s*(.*)$/);
    if (frame) {
      // Sans « A », l'instruction remplace tout le frame programmable ; seule, elle l'annule.
      if (frame[1] || frame[3]) etat.frame = n;
      else etat.frame = 0;
      oublier("X", "Y", "Z");
      etat.decalage = { X: n, Y: n, Z: n };
      continue;
    }
    if (/\bG5(0[05]|[4-9])\b|\bG5\d\d\b/.test(net)) {
      oublier("X", "Y", "Z");
      etat.decalage = { X: n, Y: n, Z: n };
    }
    const rndm = net.match(/(?<![\w$])RNDM\s*=\s*([\w.]+)/);
    if (rndm) etat.rndm = Number(rndm[1]) === 0 ? 0 : n;
    if (/^MCALL(?![\w])/.test(net)) {
      etat.mcall = net === "MCALL" ? 0 : n;
      oublier("X", "Y", "Z");
      continue;
    }
    const stolf = net.match(/(?<![\w$])STOLF\s*=\s*([\d.]+)/);
    if (stolf && Number(stolf[1]) > 1) {
      dire("alerte", n, "stolf", "STOLF supérieur à 1 : avec un lissage actif, la CN peut arrondir l'angle entre deux G0 et recréer une descente en diagonale.");
    }
    if (/^DELAYFSTON\b/.test(net)) etat.delayfst = n;
    if (/^DELAYFSTOF\b/.test(net)) etat.delayfst = 0;
    if (etat.delayfst && /\bM0*[01]\b/.test(net)) {
      dire("erreur", n, "delayfst", `M0 / M1 interdit entre DELAYFSTON (ligne ${etat.delayfst}) et DELAYFSTOF.`);
    }

    // --- Cycles TRUMPF et fonctions H ---------------------------------------------
    for (const m of net.matchAll(/(?<![\w$])(TC_\w+)/g)) {
      if (!cycles.has(m[1])) cycles.set(m[1], n);
      if (/^TC_LASER_ON/.test(m[1])) [etat.laser, etat.avance] = [n, true];
      if (/^TC_LASER_OFF/.test(m[1])) etat.laser = 0;
    }
    if (/(?<![\w$])H\s*\d*\s*(=|\d)/.test(net)) fonctionsH ||= n;

    // --- Ce qui ne doit pas arriver laser allumé ------------------------------------
    if (etat.laser) {
      const depuis = `laser allumé depuis la ligne ${etat.laser}`;
      if (/(?<![\w$])STOPRE\b/.test(net)) dire("alerte", n, "arret-laser", `STOPRE pendant la coupe (${depuis}) : arrêt en plein contour, risque de brûlure.`);
      if (/^(STOPFIFO|FIFOCTRL)\b/.test(net)) dire("alerte", n, "memoire", `${net} pendant la coupe (${depuis}) : la buse s'arrête le temps de remplir la mémoire.`);
      if (/(?<![\w$])M0*[01]\b/.test(net)) dire("alerte", n, "arret-laser", `Arrêt programmé pendant la coupe (${depuis}).`);
    }

    // --- Mouvements ---------------------------------------------------------------
    if (/^CPROTDEF|^NPROTDEF|^CONTPRON|^CONTDCON/.test(net)) etat.zone = true;
    if (/^EXECUTE\b/.test(net)) etat.zone = false;
    if (/#\s*[\d[]/.test(net)) dire("erreur", n, "fanuc", "« # » est une variable Fanuc, inconnue de SINUMERIK : écrire un paramètre R (R100=5) ou une variable DEF.");
    if (/^O\d{3,}$|^\(|(?<![\w$])G(28|43|49|8[0-3]|92)(?!\d)/.test(net) && !etat.fanuc) {
      etat.fanuc = n;
      dire("erreur", n, "fanuc", "Écriture Fanuc / ISO (numéro O…, commentaire entre parenthèses, G28, G43, G8x…) : absente du langage SINUMERIK. Programme prévu pour une autre commande ?");
    }
    if (etat.zone) continue;
    if (/(?<![\w$\[])C1\s+[-+]?\d/.test(net)) {
      dire("erreur", n, "adresse", "C1 s'écrit avec « = » (C1=90) : une adresse terminée par un chiffre l'exige.");
    }
    const modes = [...net.matchAll(MVT)].map((m) => m[1].replace(/^G0(\d)$/, "G$1"));
    if (modes.length) etat.mode = modes.at(-1);

    // Une affectation change la valeur des cotes écrites avec cette variable.
    const affectation = net.match(/^(\$?[A-Z_]\w+)(?:\[[^\]]*\])?\s*=/);
    if (affectation && !/^([XYZABC]\d?|POSA?|FA)$/.test(affectation[1])) {
      const variable = new RegExp(`(?<![\\w$])${affectation[1].replace(/\$/g, "\\$")}(?!\\w)`);
      for (const a of ["X", "Y", "Z"]) if (variable.test(etat.position[a] ?? "")) oublier(a);
      continue;
    }
    if (/^(IF|ELSE|FOR|WHILE|LOOP|REPEAT|UNTIL|END\w+|GOTO\w?|CASE|MSG|G4|G25|G26|G110|G111|G112|SETAL|WRITE|READ)\b/.test(net)) {
      if (!/^(G4|MSG)\b/.test(net) && !structure) oublier("X", "Y");
      continue;
    }

    const angleAvant = angleB;
    const b = deplacement(valeurAxe(net, "B")?.replace(/^(?:DC|ACP|ACN)\((.*)\)$/, "AC($1)") ?? null, etat.g91);
    if (b.bouge) angleB = b.absolu !== undefined && Number(b.absolu) === 0 ? "0" : null;
    if (/(?<![\w$\[.])[ABC][2-7]\s*=/.test(net)) angleB = null;
    const verticale = angleAvant === "0" && angleB === "0";

    const cotesPolaires = net.match(/(?<![\w$])(AP|RP)\s*=\s*[^\s;]+/g);
    const polaire = Boolean(cotesPolaires);
    const point = polaire ? cotesPolaires.sort().join(" ") : null;
    const axes = { X: valeurAxe(net, "X"), Y: valeurAxe(net, "Y"), Z: valeurAxe(net, "Z") };
    const ecrits = Object.values(axes).some((v) => v !== null) || polaire;
    if (!ecrits) {
      // Appel de sous-programme ou de cycle : la position au retour n'est pas connue.
      if (/^[A-Z_]\w+(\s*\(.*\))?(\s+P\d+)?$/.test(net) && !/^(G\d+|M\d+|STOPRE|TRAFOOF|SUPA)$/.test(net) && !modes.length) {
        // Allumer ou éteindre le laser ne change pas la position programmée.
        if (!/^(TC_LASER_O|SET|CLR|DEF|WALIM|OR[IC]|OS|COMP|SOFT|BRISK|FFW|CFC|CFTCP|CFIN|STOPFIFO|STARTFIFO|FIFOCTRL|DELAYF|IPTR|CANCEL|CPROT|NORM|KONT|SBL|EN?ABLE|DISABLE|WAITP|FCTDEF|FGROUP)/.test(net)) oublier("X", "Y", "Z");
      }
      continue;
    }
    // Positions données dans le repère machine : rien à en déduire pour la suite.
    if (/\b(G53|SUPA|G153|G7[45])\b/.test(net)) {
      oublier("X", "Y", "Z");
      etat.premierMouvement = false;
      continue;
    }

    const d = Object.fromEntries(["X", "Y", "Z"].map((a) => [a, deplacement(axes[a], etat.g91)]));
    const fautifs = ["X", "Y", "Z"].filter((a) => axes[a] !== null && etat.decalage[a] && (/^IC\(/.test(axes[a]) || (etat.g91 && !/^AC\(/.test(axes[a]))));
    if (fautifs.length) {
      dire("alerte", n, "relatif", `Cote relative en ${fautifs.join(", ")} juste après un changement d'origine ou de décalage (ligne ${etat.decalage[fautifs[0]]}) : selon le réglage SD42440, l'axe peut parcourir aussi le décalage. Programmer d'abord une cote absolue ; pour monter, écrire Z seul.`);
    }
    for (const a of ["X", "Y", "Z"]) if (axes[a] !== null) etat.decalage[a] = 0;
    if (etat.mode === "G0") {
      const bouge = (a) => {
        if (!d[a].bouge) return "non";
        if (d[a].relatif) return "oui";
        if (etat.position[a] === null) return "inconnu";
        return etat.position[a] === d[a].absolu ? "non" : "oui";
      };
      const [x, y, z] = [bouge("X"), bouge("Y"), bouge("Z")];
      const plan = polaire ? (point === etat.polaire ? "non" : "oui") : x === "oui" || y === "oui" ? "oui" : x === "inconnu" || y === "inconnu" ? "inconnu" : "non";
      if (z === "oui" && plan === "oui" && !verticale) blocsInclines.push(n);
      else if (z === "oui" && plan === "oui") {
        const [av, ap] = [Number(etat.position.Z ?? NaN), Number(d.Z.absolu ?? NaN)];
        const delta = d.Z.relatif ? d.Z.delta : ap - av;
        const sens = delta < 0 ? "Descente" : delta > 0 ? "Montée" : "Mouvement de Z";
        dire(
          delta > 0 ? "alerte" : "erreur",
          n,
          "diagonale",
          `${sens} en diagonale : ce G0 change Z en même temps que X/Y. Séparer en deux lignes (${delta > 0 ? "1. monter en Z sans bouger X/Y ; 2. X/Y une fois en haut" : "1. X/Y en gardant le Z de sécurité ; 2. descendre en Z sur place, jamais l'inverse"}).`,
        );
      } else if (z === "oui" && plan === "inconnu" && verticale && !etat.premierMouvement && Number(d.Z.absolu) < Number(etat.position.Z)) {
        dire("alerte", n, "diagonale", "Descente en Z avec X/Y écrits dans le même G0 : si X/Y changent, c'est une diagonale. 1. X/Y en gardant le Z de sécurité ; 2. descendre en Z sur place, jamais l'inverse.");
      } else if (plan === "oui" && z !== "oui" && verticale && !etat.laser && etat.zCoupe !== null && etat.position.Z === etat.zCoupe && (d.Z.absolu ?? etat.zCoupe) === etat.zCoupe) {
        dire("alerte", n, "traversee", "Déplacement rapide à la hauteur de coupe, sans remonter : la buse peut accrocher la tôle ou une chute. Monter en Z avant de se déplacer.");
      } else if (etat.premierMouvement && z !== "non" && plan !== "non" && !sousProgramme) {
        dire("alerte", n, "premier-mouvement", "Premier mouvement depuis une position inconnue, avec Z et X/Y ensemble : monter d'abord sur place (G0 X=IC(0) Y=IC(0) Z…).");
      }
      if (etat.laser && (plan !== "non" || z !== "non")) {
        dire("alerte", n, "rapide", `Déplacement en rapide alors que le laser semble allumé (ligne ${etat.laser}).`);
      }
    } else if (etat.mode && !etat.avance && !sousProgramme) {
      dire("alerte", n, "avance", "Mouvement de coupe sans avance F définie avant : la CN refuse un G1 sans avance.");
      etat.avance = true;
    }
    etat.premierMouvement = false;
    for (const a of ["X", "Y", "Z"]) {
      if (!d[a].bouge) continue;
      etat.position[a] = d[a].absolu ?? null;
    }
    if (etat.mode !== "G0") etat.zCoupe = etat.position.Z;
    if (polaire || /(?<![\w$])A(R|NG)\s*=/.test(net)) oublier("X", "Y");
    if (polaire || d.X.bouge || d.Y.bouge) etat.polaire = point;
    if (d.X.relatif || d.Y.relatif) for (const a of ["X", "Y"]) if (d[a].relatif) oublier(a);
  }

  // --- Bilan de fin de programme ----------------------------------------------------
  for (const p of pile) dire("erreur", p.n, "bloc", `${p.mot} jamais refermé : il manque ${p.mot === "REPEAT" ? "UNTIL" : `END${p.mot}`}.`);
  for (const b of blocs) if (/(?<![\w$])M0*(2|17|30)\b|^RET\b/.test(b.net)) etat.fin = b.n;
  if (!etat.fin) dire("alerte", lignes.length, "fin", "Aucune fin de programme (M30, ou M17 / RET pour un sous-programme).");
  if (etat.g91 && !etat.sauve) dire(sousProgramme ? "alerte" : "erreur", etat.g91, "g91", `G91 jamais refermé par G90 : les cotes absolues qui suivent seraient lues en relatif${sousProgramme ? ", sauf si le programme appelant remet G90" : ""}.`);
  if (etat.correction && !etat.sauve) dire("alerte", etat.correction, "correction", "Correction G41/G42 encore active en fin de programme (G40 manquant).");
  if (etat.frame && !etat.sauve) dire("alerte", etat.frame, "frame", "Décalage ou rotation programmable encore actif en fin de programme (TRANS seul manquant).");
  if (etat.transformation) dire("alerte", etat.transformation, "transformation", "TRAORI encore active en fin de programme (TRAFOOF manquant).");
  if (etat.mcall) dire("alerte", etat.mcall, "mcall", "Appel modal encore actif en fin de programme (MCALL seul manquant).");
  if (etat.rndm) dire("alerte", etat.rndm, "rndm", "Arrondi modal encore actif en fin de programme (RNDM=0 manquant).");
  if (etat.delayfst) dire("alerte", etat.delayfst, "delayfst", "DELAYFSTON sans DELAYFSTOF.");
  if (etat.laser) dire("alerte", etat.laser, "arret-laser", "Laser allumé ici, sans extinction repérée ensuite.");
  if (blocsInclines.length) {
    const liste = `${blocsInclines.slice(0, 10).join(", ")}${blocsInclines.length > 10 ? "…" : ""}`;
    dire("info", blocsInclines[0], "tete-inclinee", `${blocsInclines.length} G0 changent Z en même temps que X/Y avec la tête inclinée, qui pivote, ou d'angle inconnu (lignes ${liste}). Normal pour une approche ou un dégagement dans l'axe de la buse : ne pas séparer ces mouvements, contrôler la trajectoire en simulation.`);
  }
  if (cycles.size) {
    const liste = [...cycles].map(([c, n]) => `${c} (ligne ${n})`).join(", ");
    dire("info", Math.min(...cycles.values()), "cycle", `Cycles TRUMPF non contrôlés, leurs paramètres ne sont pas publics : ${liste}.`);
  }
  if (fonctionsH) dire("info", fonctionsH, "adresse", "Fonction H : son effet dépend de la machine, à vérifier dans sa documentation.");

  return {
    lignes: lignes.length,
    remarques: remarques
      .sort((a, b) => a.ligne - b.ligne || ORDRE[a.niveau] - ORDRE[b.niveau])
      .map((r) => ({ ...r, fiche: FICHES[r.regle], extrait: (lignes[r.ligne - 1] ?? "").trim().slice(0, 120) })),
  };
}
