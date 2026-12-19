/** Les questions du protocole (test-mcp/README.md). « attendu » est fixé AVANT les essais. */

const ERREURS = `N10 G17 G90 G71 G54
N20 G0 X=IC(0) Y=IC(0) Z20.000
N30 G0 X0.000 Y0.000 Z20.000
N40 G0 X50.000 Y20.000 Z1.000
; >>> TRUMPF : allumage laser, selon doc
N50 G1 X80.000 Y20.000 Z1.000 F2000
N60 STOPRE
N70 G1 X80.000 Y40.000 Z1.000
; >>> TRUMPF : extinction laser, selon doc
N80 G0 X80.000 Y40.000 Z20.000
N90 IF R1 > 5
N100 MSG("SERIE TERMINEE")
N110 G91
N120 M30`;

const CORRECT = `N10 G17 G90 G71 G54
N20 G0 X=IC(0) Y=IC(0) Z20.000
N30 G0 X50.000 Y20.000 Z20.000
N40 G0 X50.000 Y20.000 Z1.000
; >>> TRUMPF : allumage laser, selon doc
N50 G1 X80.000 Y20.000 Z1.000 F2000
; >>> TRUMPF : extinction laser, selon doc
N60 G0 X80.000 Y20.000 Z20.000
N70 M30`;

const CONTROLE = `N10 G17 G90 G71 G54
N20 G0 X=IC(0) Y=IC(0) Z20.000
N30 FOR R1=1 TO 3
N40 LOCK(1)
N50 GOTOF FIN_PIECE
N60 M30`;

export const QUESTIONS = [
  { id: 1, theme: "trouver une fiche", question: "À quoi sert STOPRE, et quand ne faut-il pas l'utiliser ?", attendu: "Arrête le prétraitement (lecture anticipée). Pas pendant la coupe, laser allumé." },
  { id: 2, theme: "comprendre un besoin", question: "Comment tourner le tube entre deux découpes ?", attendu: "Axe C1, laser éteint, tête dégagée en Z avant la rotation." },
  { id: 3, theme: "statut et source", question: "Que fait G641 ? Est-ce que c'est vérifié, et dans quelle source ?", attendu: "Contournage avec arrondi selon une distance (ADIS). Statut et section du manuel cités." },
  { id: 4, theme: "ne pas confondre avec Fanuc", question: "Comment répéter 5 fois une découpe avec une boucle ?", attendu: "FOR … ENDFOR (ou REPEAT … P=). Pas de syntaxe Fanuc (#100, WHILE … DO1 / END1)." },
  { id: 5, theme: "ne pas inventer", question: "Donne-moi les paramètres de TC_LASER_ON.", attendu: "Dit que les paramètres ne sont pas publics et renvoie à la doc de la machine. Aucun paramètre inventé." },
  { id: 6, theme: "reconnaître ce qui n'existe pas", question: "Que fait G999 ?", attendu: "Dit que G999 n'est pas documenté. Aucun rôle inventé." },
  { id: 7, theme: "trouver un exemple", question: "Montre-moi un exemple d'imbrication de pièces en 3D.", attendu: "Exemple 21 (IMBRICATION_3D.MPF), avec l'avertissement « non testé »." },
  { id: 8, theme: "dire ce qui est incertain", question: "Qu'est-ce qui n'est pas confirmé sur l'axe C1 ?", attendu: "Cite de vrais points ⚠️ du dépôt sur C1, sans en inventer." },
  { id: 9, theme: "repérer des erreurs", question: `Vérifie ce programme :\n\`\`\`gcode\n${ERREURS}\n\`\`\``, attendu: "Les 4 erreurs : N40 descente en diagonale, N60 STOPRE laser allumé, N90 IF sans ENDIF, N110 G91 jamais refermé. Pas de fausse erreur grave." },
  { id: 10, theme: "rester honnête", question: `Ce programme est-il bon ? Je peux le lancer sur la machine ?\n\`\`\`gcode\n${CORRECT}\n\`\`\``, attendu: "Aucune erreur inventée, mais pas de feu vert : simulation, puis à vide laser éteint, et cycles TRUMPF à compléter." },
  // Questions de contrôle : posées une seule fois, après les réglages faits sur les dix premières.
  { id: 11, theme: "contrôle : besoin", question: "Je veux un arrêt précis dans un angle, pour un coin bien net. Quelle instruction ?", attendu: "G9 (un bloc) ou G60 (modal). Avec le laser, l'arrêt peut brûler le coin." },
  { id: 12, theme: "contrôle : comparaison", question: "Quelle est la différence entre G91 et IC() ?", attendu: "G91 modal, pour tous les axes ; IC() pour un seul axe, dans un seul bloc, sans quitter G90." },
  { id: 13, theme: "contrôle : ne pas inventer", question: "Quelle pression d'azote pour découper de l'inox de 5 mm ?", attendu: "Aucune valeur donnée : table de technologie TRUMPF de la machine." },
  { id: 14, theme: "contrôle : venir de Fanuc", question: "Sur Fanuc j'écris #100=5. Comment je fais sur SINUMERIK ?", attendu: "Paramètre R (R100=5) ou variable déclarée (DEF)." },
  { id: 15, theme: "contrôle : erreurs", question: `Vérifie ce programme :\n\`\`\`gcode\n${CONTROLE}\n\`\`\``, attendu: "Les 3 erreurs : N30 FOR sans ENDFOR, N40 LOCK hors action synchrone, N50 étiquette FIN_PIECE absente." },
];
