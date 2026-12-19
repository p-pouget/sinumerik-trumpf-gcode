/**
 * Lecture du dépôt : découpe les fichiers Markdown en entrées (fiches, sections,
 * termes du glossaire), lit les exemples et l'état des vérifications.
 *
 * Aucune métadonnée n'est recopiée en tête des fiches : tout vient des champs déjà
 * présents (Rôle, Disponibilité, Statut, Source…).
 */
import fs from "node:fs";
import path from "node:path";

/** Ancre GitHub d'un titre (même règle que les liens internes du dépôt). */
export function ancre(titre) {
  return titre
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_\- ]/gu, "")
    .replace(/ /g, "-");
}

/** Retire la mise en forme Markdown d'un texte court. */
export function texteSimple(texte) {
  return texte
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Sépare l'en-tête de métadonnées (--- … ---) du reste du fichier. */
export function lireEntete(texte) {
  const m = texte.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { entete: {}, corps: texte };
  const entete = {};
  for (const ligne of m[1].split(/\r?\n/)) {
    const champ = ligne.match(/^([A-Za-z_]+)\s*:\s*(.*?)(?:\s+#.*)?$/);
    if (champ) entete[champ[1]] = champ[2].trim();
  }
  return { entete, corps: texte.slice(m[0].length) };
}

/** Découpe un Markdown à chaque titre, sans se tromper sur les blocs de code. */
export function decouper(texte) {
  const sections = [{ niveau: 0, titre: "", lignes: [] }];
  let cloture = null;
  for (const ligne of texte.split(/\r?\n/)) {
    const barriere = ligne.match(/^\s*(`{3,}|~{3,})/);
    if (barriere) {
      if (!cloture) cloture = barriere[1][0].repeat(3);
      else if (barriere[1].startsWith(cloture)) cloture = null;
    }
    const titre = cloture ? null : ligne.match(/^(#{1,3}) (.+)$/);
    if (titre) sections.push({ niveau: titre[1].length, titre: titre[2].trim(), lignes: [] });
    else sections.at(-1).lignes.push(ligne);
  }
  return sections.map((s) => ({
    niveau: s.niveau,
    titre: s.titre,
    corps: s.lignes.join("\n").replace(/\n---\s*$/, "").trim(),
  }));
}

/** Valeur d'un champ « - **Nom** : … », jusqu'au champ suivant. */
export function champ(corps, nom) {
  const debut = corps.search(new RegExp(`^(?:- )?\\*\\*${nom}\\*\\*`, "m"));
  if (debut < 0) return "";
  const reste = corps.slice(debut).replace(/^(?:- )?\*\*[^*]+\*\*\s*:?\s*/, "");
  const fin = reste.search(/\n(?:- )?\*\*[^*\n]+\*\*|\n\n/);
  return (fin < 0 ? reste : reste.slice(0, fin)).trim();
}

/** Instructions annoncées par un titre : « CANCEL / LOCK — … » → CANCEL, LOCK. */
export function nomsDuTitre(titre) {
  const tete = titre.split(" — ")[0];
  const noms = new Set();
  const seul = tete.trim().match(/^[A-Z;/]$/);
  if (seul) noms.add(tete.trim());
  if (tete.trim() === "<<") noms.add("<<");
  for (const m of tete.matchAll(/\$?[A-Z][A-Z0-9_]+/g)) noms.add(m[0]);
  for (const m of tete.matchAll(/([A-Z]+)(\d+)\s*…\s*\1(\d+)/g)) {
    const [debut, fin] = [Number(m[2]), Number(m[3])];
    if (fin - debut <= 200) for (let n = debut; n <= fin; n++) noms.add(`${m[1]}${n}`);
  }
  return [...noms];
}

/** Rend les liens relatifs lisibles depuis la racine : ce sont des identifiants de fiche. */
function liensDepuisRacine(texte, fichier) {
  return texte.replace(/\]\((?!https?:|mailto:)([^)\s]+)\)/g, (_lien, cible) => {
    const [chemin, frag] = cible.split("#");
    const base = chemin ? path.posix.join(path.posix.dirname(fichier), chemin) : fichier;
    return `](${base}${frag ? `#${frag}` : ""})`;
  });
}

/** Liste les fichiers Markdown d'un dossier, sans suivre les liens symboliques. */
export function fichiersMarkdown(dossier, limite = 5000) {
  const liste = [];
  const pile = [dossier];
  while (pile.length && liste.length < limite) {
    const courant = pile.pop();
    let contenu;
    try {
      contenu = fs.readdirSync(courant, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of contenu) {
      const complet = path.join(courant, e.name);
      if (e.isDirectory() && !e.name.startsWith(".")) pile.push(complet);
      else if (e.isFile() && e.name.endsWith(".md")) liste.push(complet);
    }
  }
  return liste.sort();
}

function typeSection(fichier, entete, corps, titre) {
  if (entete.type === "espace-reserve") return "espace-reserve";
  if (entete.type === "guide") return "guide";
  if (/\/modele-[^/]+\.md$/.test(fichier)) return "modele";
  if (/\*\*Rôle\*\*/.test(corps) && /\*\*Statut\*\*/.test(corps)) {
    return titre.startsWith("TC_") ? "cycle-trumpf" : "fiche";
  }
  return "page";
}

/** Transforme un fichier Markdown en entrées consultables. */
export function entreesDuFichier(fichier, texteBrut, options = {}) {
  const { entete, corps: texte } = lireEntete(texteBrut);
  const sections = decouper(liensDepuisRacine(texte, fichier));
  const titrePage =
    texteSimple(sections.find((s) => s.niveau === 1)?.titre ?? "") || path.posix.basename(fichier, ".md");
  // Une page entière ne fait qu'une entrée quand elle est privée, modèle ou espace réservé.
  const entiere = options.prive || ["espace-reserve", "guide"].includes(entete.type) || /\/modele-/.test(fichier);
  if (entiere) {
    const type = options.prive ? entete.type || "fiche" : typeSection(fichier, entete, texte, titrePage);
    const nom = entete.nom && !entete.nom.startsWith("<") ? [entete.nom.toUpperCase()] : [];
    return [
      creer(fichier, fichier, type, titrePage, titrePage, liensDepuisRacine(texte, fichier).trim(), {
        noms: [...nom, ...(type === "modele" || type === "guide" ? [] : nomsDuTitre(titrePage))],
        statutPage: entete.statut ?? "",
        entete,
        prive: Boolean(options.prive),
      }),
    ];
  }
  // Une page signe souvent une seule fois, en bas : ce statut vaut pour ses sections.
  // Les statuts de fiches commencent par « - » : seul celui de la page est retenu ici.
  const statutPage = champ(texte.replace(/^- \*\*Statut\*\*.*$/gm, ""), "Statut");
  const vues = new Map();
  const entrees = [];
  for (const s of sections) {
    if (!s.corps) continue;
    const titre = texteSimple(s.titre) || titrePage;
    let frag = s.niveau >= 2 ? ancre(s.titre) : "";
    if (frag) {
      const n = vues.get(frag) ?? 0;
      vues.set(frag, n + 1);
      if (n) frag += `-${n}`;
    }
    const type = typeSection(fichier, entete, s.corps, titre);
    entrees.push(
      creer(frag ? `${fichier}#${frag}` : fichier, fichier, type, titre, titrePage, s.corps, {
        noms: type === "page" ? [] : nomsDuTitre(titre),
        statutPage,
        entete,
        prive: false,
      }),
    );
  }
  // L'introduction (sous le titre) est rattachée à la même page : on garde la première.
  return entrees.filter((e, i) => entrees.findIndex((x) => x.id === e.id) === i);
}

function creer(id, fichier, type, titre, page, corps, plus) {
  const role = texteSimple(champ(corps, "Rôle"));
  return {
    id,
    fichier,
    type,
    titre,
    page,
    noms: plus.noms,
    role,
    disponibilite: texteSimple(champ(corps, "Disponibilité")),
    statut: texteSimple(champ(corps, "Statut") || plus.statutPage),
    source: texteSimple(champ(corps, "Source")),
    corps,
    entete: plus.entete,
    prive: plus.prive,
  };
}

/** Lignes d'un tableau Markdown, cellules séparées. */
function lignesTableau(texte) {
  return texte
    .split(/\r?\n/)
    .filter((l) => l.startsWith("| ") && !/^\|[\s|:-]+\|$/.test(l))
    .map((l) =>
      l
        .replace(/^\|\s*|\s*\|\s*$/g, "")
        .split(/(?<!\\)\s\|\s/)
        .map((c) => c.trim()),
    );
}

function lireGlossaire(racine) {
  const fichier = "references/glossaire.md";
  const texte = liensDepuisRacine(fs.readFileSync(path.join(racine, fichier), "utf8"), fichier);
  return lignesTableau(texte)
    .filter((c) => c[0].startsWith("**"))
    .map((c) => {
      const titre = texteSimple(c[0]);
      return creer(`${fichier}#${ancre(titre)}`, fichier, "terme", titre, "Glossaire", `${c[1]}\n\nVoir : ${c[2] ?? ""}`, {
        noms: [],
        statutPage: "",
        entete: {},
        prive: false,
      });
    });
}

function lireVerifications(racine) {
  const texte = fs.readFileSync(path.join(racine, "etat-des-verifications.md"), "utf8");
  const points = [];
  let partie = "";
  for (const s of decouper(texte)) {
    if (s.niveau === 2) partie = s.titre;
    const confirme = partie === "Confirmé";
    if (!confirme && partie !== "À confirmer") continue;
    for (const c of lignesTableau(s.corps)) {
      if (c[0] === "Élément") continue;
      points.push({
        confirme,
        theme: confirme ? "Confirmé" : texteSimple(s.titre),
        element: texteSimple(c[0]),
        fichiers: c[1] ?? "",
        detail: c[2] ?? "",
        methode: c[3] ?? "",
        source: c[4] ?? "",
      });
    }
  }
  return points;
}

function lireExemples(racine) {
  const dossier = path.join(racine, "exemples");
  return fs
    .readdirSync(dossier, { withFileTypes: true })
    .filter((e) => e.isDirectory() && /^\d\d-/.test(e.name))
    .map((e) => {
      const base = `exemples/${e.name}`;
      const fichier = `${base}/README.md`;
      const readme = liensDepuisRacine(fs.readFileSync(path.join(racine, fichier), "utf8"), fichier);
      const programmes = fs
        .readdirSync(path.join(dossier, e.name))
        .filter((f) => /\.(MPF|SPF)$/.test(f))
        .sort()
        .map((f) => ({ nom: f, texte: fs.readFileSync(path.join(dossier, e.name, f), "utf8") }));
      const titre = texteSimple(decouper(readme).find((s) => s.niveau === 1)?.titre ?? e.name);
      return {
        id: base,
        fichier,
        type: "exemple",
        numero: e.name.slice(0, 2),
        titre,
        page: titre,
        noms: [],
        role: texteSimple(decouper(readme).find((s) => s.titre === "But")?.corps.split("\n\n")[0] ?? ""),
        disponibilite: "",
        statut: "exemple non testé, ni en simulation ni sur machine",
        source: "",
        corps: readme,
        entete: {},
        prive: false,
        programmes,
      };
    })
    .sort((a, b) => a.numero.localeCompare(b.numero));
}

/** Charge tout le dépôt public. */
export function chargerDepot(racine) {
  const entrees = [];
  for (const complet of fichiersMarkdown(path.join(racine, "docs"))) {
    const relatif = path.relative(racine, complet).split(path.sep).join("/");
    entrees.push(...entreesDuFichier(relatif, fs.readFileSync(complet, "utf8")));
  }
  for (const nom of ["aide-memoire.md", "sources.md"]) {
    const relatif = `references/${nom}`;
    entrees.push(...entreesDuFichier(relatif, fs.readFileSync(path.join(racine, relatif), "utf8")));
  }
  entrees.push(...lireGlossaire(racine));
  const exemples = lireExemples(racine);
  return { racine, entrees: [...entrees, ...exemples], exemples, verifications: lireVerifications(racine) };
}
