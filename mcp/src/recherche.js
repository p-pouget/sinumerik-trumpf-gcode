/**
 * Recherche dans les entrées : nom exact d'instruction d'abord, puis mots du titre, du
 * rôle et du texte, avec tolérance aux accents, aux pluriels et aux fautes de frappe.
 */
const MOTS_VIDES = new Set(
  (
    "a ai au aux avec ce ces cette comment dans de des du elle en est et etre faire fait il je la le les leur " +
    "ma mais me mes mon ne nous on ou par pas pour pourquoi quand que quel quelle quels quoi qui sa sans se ses si " +
    "son sont sur ta te tes ton tu un une vers vous y sinumerik code programme instruction fiche exemple utiliser the of"
  ).split(" "),
);

export function normaliser(texte) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/œ/g, "oe");
}

/** Rapproche singulier/pluriel et verbe/nom : arrondir, arrondi, arrondis → arrond. */
function racineMot(mot) {
  if (mot.length <= 4 || /\d|_|\$/.test(mot)) return mot;
  const singulier = mot.replace(/[sx]$/, "");
  return singulier.length > 5 ? singulier.replace(/(er|ir|ee|e|i)$/, "") : singulier;
}

/** Mots utiles d'un texte, sous leur forme comparable. */
export function mots(texte) {
  return (normaliser(texte).match(/\$?[a-z0-9_]+/g) ?? []).map(racineMot);
}

/** Termes d'une question : les noms d'instructions gardent leur casse d'origine. */
function termesQuestion(question) {
  // « #100 » est une variable Fanuc : sans ce mot, la question perdrait son sens.
  const texte = /#\d/.test(question) ? `${question} Fanuc variables` : question;
  const bruts = texte.match(/\$?[\p{L}\p{N}_]+|<<|[;/]/gu) ?? [];
  return bruts
    .map((brut) => ({ brut, mot: racineMot(normaliser(brut)), majuscules: brut === brut.toUpperCase() }))
    .filter(({ brut, mot, majuscules }) => {
      if (MOTS_VIDES.has(normaliser(brut))) return majuscules && brut.length > 1;
      return mot.length > 1 || (majuscules && /^[A-Z;/]$/.test(brut));
    });
}

/** Une seule faute de frappe : lettre en trop, en moins, changée, ou deux inversées. */
export function presque(a, b) {
  if (Math.abs(a.length - b.length) > 1 || a === b) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i)) return true;
  return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
}

const POIDS_TYPE = { fiche: 1.25, "cycle-trumpf": 1.25, exemple: 1, terme: 0.95, page: 0.9, modele: 0.6, guide: 0.6, "espace-reserve": 0.5 };

export class Index {
  constructor(entrees) {
    this.entrees = entrees;
    this.parNom = new Map();
    this.frequence = new Map();
    this.docs = entrees.map((e) => {
      for (const nom of e.noms) {
        const cle = nom.toUpperCase();
        if (!this.parNom.has(cle)) this.parNom.set(cle, []);
        this.parNom.get(cle).push(e);
      }
      const compte = new Map();
      const liste = mots(`${e.corps} ${(e.programmes ?? []).map((p) => p.texte).join(" ")}`);
      for (const m of liste) compte.set(m, (compte.get(m) ?? 0) + 1);
      const titre = new Set(mots(`${e.titre} ${e.page}`));
      const role = new Set(mots(e.role));
      for (const m of new Set([...compte.keys(), ...titre])) this.frequence.set(m, (this.frequence.get(m) ?? 0) + 1);
      return { e, compte, titre, role, longueur: liste.length };
    });
    this.moyenne = this.docs.reduce((s, d) => s + d.longueur, 0) / (this.docs.length || 1);
  }

  /** Fiches qui documentent exactement cette instruction. */
  instruction(nom) {
    return this.parNom.get(nom.trim().replace(/[=()\s]+$/, "").toUpperCase()) ?? [];
  }

  /** Corrige un mot absent de la doc s'il n'est qu'à une faute d'un mot connu. */
  #corriger(mot) {
    if (this.frequence.has(mot) || mot.length < 4 || /\d/.test(mot)) return mot;
    let meilleur = mot;
    let score = 0;
    for (const [m, n] of this.frequence) {
      if (m.length >= 4 && n > score && presque(mot, m)) [meilleur, score] = [m, n];
    }
    return meilleur;
  }

  chercher(question, { limite = 8, type } = {}) {
    const termes = termesQuestion(question).map((t) => ({ ...t, corrige: this.#corriger(t.mot) }));
    if (!termes.length) return [];
    const resultats = [];
    for (const d of this.docs) {
      if (type && d.e.type !== type) continue;
      let score = 0;
      let trouves = 0;
      for (const t of termes) {
        const nom = t.corrige === t.mot ? t.brut.toUpperCase() : t.corrige.toUpperCase();
        // Un mot courant en minuscules (« pour », « or ») ne désigne pas une instruction.
        const exact = d.e.noms.includes(nom) && (t.majuscules || nom.length > 3 || /\d|_|\$/.test(nom));
        const n = d.compte.get(t.corrige) ?? 0;
        const dansTitre = d.titre.has(t.corrige);
        if (!exact && !n && !dansTitre) continue;
        trouves++;
        const idf = Math.log(1 + this.docs.length / (this.frequence.get(t.corrige) ?? 1));
        if (exact) score += 60;
        if (dansTitre) score += 5 * idf;
        if (d.role.has(t.corrige)) score += 2.5 * idf;
        score += idf * ((n * 2.2) / (n + 1.2 * (0.4 + (0.6 * d.longueur) / this.moyenne)));
      }
      if (!trouves) continue;
      const bonus = d.e.prive ? 1.3 : (POIDS_TYPE[d.e.type] ?? 1);
      resultats.push({ entree: d.e, score: score * (trouves / termes.length) ** 1.5 * bonus });
    }
    return resultats.sort((a, b) => b.score - a.score).slice(0, limite);
  }
}
