/**
 * Fiches privées de l'utilisateur (doc de sa machine). Lues sur son poste seulement,
 * jamais copiées ni modifiées. Voir docs/03-trumpf/guide-extraction-doc-machine.md.
 */
import fs from "node:fs";
import path from "node:path";
import { entreesDuFichier, fichiersMarkdown } from "./lecture.js";

const TAILLE_MAX = 2_000_000;

/**
 * Dossier privé à lire : option --prive, variable SINUMERIK_PRIVE, ou dossier prive/
 * quand le serveur tourne depuis une copie locale du dépôt.
 */
export function dossierPrive(racine, args = [], env = {}) {
  const i = args.indexOf("--prive");
  const demande = (i >= 0 && args[i + 1]) || env.SINUMERIK_PRIVE;
  if (demande) return { chemin: path.resolve(demande), demande: true };
  return { chemin: path.join(racine, "prive"), demande: false };
}

/** Charge les fiches privées. Un dossier absent n'est pas une erreur : il n'y a rien à lire. */
export function chargerPrive({ chemin, demande }) {
  if (!fs.existsSync(chemin) || !fs.statSync(chemin).isDirectory()) {
    return { actif: false, demande, entrees: [], ignorees: [] };
  }
  const entrees = [];
  const ignorees = [];
  for (const complet of fichiersMarkdown(chemin)) {
    const relatif = `prive/${path.relative(chemin, complet).split(path.sep).join("/")}`;
    try {
      if (fs.statSync(complet).size > TAILLE_MAX) throw new Error("fichier trop gros");
      entrees.push(...entreesDuFichier(relatif, fs.readFileSync(complet, "utf8"), { prive: true }));
    } catch (e) {
      ignorees.push(`${relatif} : ${e.message}`);
    }
  }
  return { actif: entrees.length > 0, demande, entrees, ignorees };
}
