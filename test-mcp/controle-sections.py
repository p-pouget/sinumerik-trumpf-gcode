"""Controle les sections citees (« Notions de base », §9.4) dans les manuels Siemens.

Usage, depuis la racine du depot : python -I -X utf8 test-mcp/controle-sections.py
Demande les manuels convertis en texte dans manuel-siemens/ (voir references/sources.md) :
ce controle n'est donc pas dans « npm test ». Une ligne « ABSENTE » ou « A VOIR » est a
verifier a la main : la mise en page des manuels trompe parfois la lecture.
"""
import glob
import re
import sys

MANUELS = {"base": "PGsl_0313_en_en-US.txt", "compl": "PGAsl_0313_en_en-US.txt"}
TITRE = re.compile(r"^\s*(\d{1,2}(?:\.\d{1,2}){1,5})\s+([A-Z0-9].{3,})$")


def charger(nom):
    try:
        with open(f"manuel-siemens/{nom}", encoding="utf-8", errors="replace") as f:
            lignes = f.read().split("\n")
    except FileNotFoundError:
        sys.exit(f"manuel-siemens/{nom} introuvable : voir references/sources.md")
    debuts, titres = {}, {}
    for i, ligne in enumerate(lignes):
        m = TITRE.match(ligne)
        if not m:
            continue
        if "...." in ligne:
            titres.setdefault(m[1], m[2].split("...")[0])
        else:
            debuts.setdefault(m[1], []).append(i)
    return lignes, debuts, titres


manuels = {cle: charger(nom) for cle, nom in MANUELS.items()}
citation = re.compile(r"\*(?:840D sl — )?(Notions de base|Notions\s+complémentaires)\*([^*\n]*(?:\n +[^*\n-][^*\n]*)?)")
total = a_voir = 0
for fichier in sorted(glob.glob("docs/0[12]*/*.md") + glob.glob("exemples/*/README.md") + ["references/aide-memoire.md"]):
    with open(fichier, encoding="utf-8") as f:
        texte = f.read()
    for m in citation.finditer(texte):
        cle = "base" if "base" in m[1] else "compl"
        lignes, debuts, titres = manuels[cle]
        for section, noms in re.findall(r"§\s?(\d+(?:\.\d+)+)(?:\s*\(([^)]*)\))?", m[2]):
            total += 1
            contenu = titres.get(section, "") + "".join("\n".join(lignes[i : i + 70]) for i in debuts.get(section, []))
            absents = [n for n in re.findall(r"`([$A-Z_0-9]{2,})", noms) if n not in contenu]
            if not contenu or absents:
                a_voir += 1
                print("ABSENTE" if not contenu else "A VOIR", fichier, cle, f"§{section}", *absents)
print(f"{total} citations, {a_voir} a verifier a la main")
