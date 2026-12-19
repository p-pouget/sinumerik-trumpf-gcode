# Recherche de bloc et reprise en cours de programme

[← Langage SINUMERIK](README.md) · Voir aussi : [Interruptions](interruptions.md) ·
[État au démarrage et au reset](etat-demarrage-reset.md)

> ⚠️ **Sécurité** : redémarrer un programme laser au milieu d'un contour demande de
> **rallumer proprement** (perçage, technologie) : c'est le travail des cycles et de
> l'automate TRUMPF. Après une recherche de bloc, vérifier la position de la tête et du
> vireur **avant** le départ cycle. Ce n'est pas une instruction de programme : la
> recherche de bloc se lance depuis l'interface opérateur.

Source : SIEMENS, *SINUMERIK 840D sl — Fonctions de base* (*Basic Functions*), Function
Manual, 06/2019, chapitre K1, §2.7 et §2.8. Pas d'édition 03/2013 trouvée.

## Le principe

La recherche de bloc permet de **reprendre un programme à presque n'importe quel bloc**.
La CN parcourt le programme très vite, **sans mouvement**, jusqu'au bloc choisi, en
essayant de retrouver l'état qu'elle aurait eu en l'exécutant normalement : positions,
outil, variables, signaux vers l'automate (§2.7).

## Les types de recherche

| Type | Nom | Ce qui se passe au départ cycle | À retenir |
|---|---|---|---|
| 1 | Sans calcul | Rien n'est recalculé : l'état reste celui d'avant la recherche | Le plus rapide ; à réserver aux cas maîtrisés |
| 2 | Avec calcul **sur le contour** | La CN rejoint le départ du bloc cible (ou la fin du bloc précédent), puis suit le contour | Respecte le contour |
| 4 | Avec calcul **au point final** | La CN va au point final du bloc cible avec l'interpolation de ce bloc ; seuls les axes programmés dans ce bloc bougent | **Ne suit pas le contour** : créer d'abord une situation sans collision (mode JOG REPOS) |
| 5 | En test de programme (*SERUPRO*) | La CN exécute le programme en mode « test » jusqu'au bloc cible, puis quitte ce mode | Tient compte des actions synchrones et des autres canaux |

Pendant les types 2 et 4, les actions rencontrées (outil, avance, fonctions M…) sont
**rassemblées** puis transmises à l'automate au départ cycle suivant (§2.7.1). Si le bloc
cible n'est pas trouvé, la recherche est annulée avec une alarme (§2.7.1).

## Sur un laser 5 axes

- **Tête et vireur** : avec le type 4, seuls les axes du bloc cible bougent, et pas le
  long du contour. Une tête inclinée ou un tube tourné peuvent alors croiser la pièce :
  dégager à la main avant de relancer (⚠️).
- **Allumage** : la recherche ne « rallume » pas le laser comme au début d'un contour ;
  la reprise laser est gérée par la machine (⚠️ comportement TRUMPF à vérifier).
- **Repositionnement** : avec *SERUPRO*, un repositionnement sur le contour (`REPOS`)
  suit la recherche (§2.8.2) ; voir aussi [Interruptions](interruptions.md).

## Pièges

- La recherche de bloc ne remplace pas une **simulation** : après la reprise, vérifier
  les origines, le frame actif, la transformation et l'outil (⚠️).
- Les instructions de cycles compilés non prises en charge pendant certaines
  simulations peuvent provoquer une alarme (§2.7) ; à tester sur la machine.
- La configuration de *SERUPRO* (canaux concernés, touche disponible) se règle dans
  l'interface (fichier de configuration de l'IHM, §2.8.1) : réglage constructeur.

**Statut** : ✅ principe (*Fonctions de base* 06/2019, §2.7, §2.8) / ⚠️ comportement sur
la machine TRUMPF (reprise laser, types disponibles).

---

### IPTRLOCK / IPTRUNLOCK — Portion où la reprise est interdite

- **Rôle** : marquer une portion de programme où une reprise par recherche au point
  d'interruption (*SERUPRO*) ne doit pas repartir ; en cas d'interruption, la CN retient
  le bloc qui précède la portion.
- **Syntaxe** :
  ```gcode
  IPTRLOCK        ; debut de la portion non reprenable (ligne seule)
  ...
  IPTRUNLOCK      ; fin de la portion
  ```
- **Paramètres** :

  | Instruction | Effet (*Notions complémentaires* §10.8) |
  |---|---|
  | `IPTRLOCK` | Fige le pointeur d'interruption sur le bloc courant (« bloc de maintien ») ; une recherche après interruption repart de ce bloc |
  | `IPTRUNLOCK` | Le pointeur d'interruption suit de nouveau le bloc courant |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 IPTRLOCK                                  ; reprise interdite dans ce contour
  N40 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X40.000 Y0.000 Z1.000 F2000            ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X40.000 Y20.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X40.000 Y20.000 Z20.000                ; degager
  N80 IPTRUNLOCK                                ; on peut de nouveau reprendre ici
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 Z20.000   ; monter sur place
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N30 IPTRLOCK                                  ; reprise interdite pendant le biseau
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X40.000 Y0.000 Z1.000 B25.000 C0.000 F1500   ; la tete pivote en coupant
  N60 G1 X40.000 Y20.000 Z1.000 B25.000 C90.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X40.000 Y20.000 Z20.000 B25.000 C90.000   ; degager, angles repetes
  N80 G0 X40.000 Y20.000 Z20.000 B0.000 C0.000     ; tete verticale
  N90 IPTRUNLOCK
  ```
- **Où l'insérer** : avant la descente du contour à protéger, et après son dégagement,
  chaque instruction sur sa ligne :
  ```gcode
  N10 G0 Z20.000                ; valeur d'exemple
  N20 G0 X0.000 Y0.000 Z20.000
  N30 IPTRLOCK
  N40 G0 X0.000 Y0.000 Z1.000                   ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X40.000 Y0.000 Z1.000 F2000            ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X40.000 Y0.000 Z20.000
  N70 IPTRUNLOCK
  N80 M30
  ```
- **Pièges** :
  - Ne concerne que la **recherche au point d'interruption** (SERUPRO, voir la page
    [Recherche de bloc](recherche-bloc.md)) : elle repart du bloc de maintien, avant la
    portion.
  - Le manuel montre qu'un `IPTRUNLOCK` implicite ferme la portion en fin de
    sous-programme ; une seconde ouverture à un autre niveau est sans effet.
  - Seulement dans le programme, pas dans une action synchrone.
  - Sur un laser, utile pour un contour qu'on ne veut jamais reprendre en plein milieu
    (biseau 5 axes, petite pièce qui tombe). ⚠️ Reprise réelle sur la machine TRUMPF à
    vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ comportement de la reprise sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §10.8.
