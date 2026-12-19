# Structure d'un programme (.MPF / .SPF)

[← La machine laser 5 axes](machine-laser-5-axes.md) · Suivant : [01 — Base ISO →](../01-base-iso/README.md)

## Deux types de fichiers

| Extension | Nom | Rôle | Fin de programme |
|---|---|---|---|
| `.MPF` | *Main Program File*, programme principal | Le programme que l'opérateur sélectionne et lance | `M30` (ou `M2`) |
| `.SPF` | *Sub Program File*, sous-programme | Appelé par un autre programme, il peut recevoir des paramètres | `M17` ou `RET` |

Un sous-programme s'appelle **par son nom**, comme une instruction :

```gcode
LOG_PIECE              ; appelle LOG_PIECE.SPF
```

La CN cherche d'abord le sous-programme dans le répertoire du programme appelant,
puis dans les répertoires de sous-programmes et de cycles (`SPF.DIR`, `CUS.DIR`,
`CMA.DIR`, `CST.DIR`). Détails dans [Sous-programmes](../02-sinumerik/sous-programmes.md).

> **`M17` ou `RET` ?** Les deux terminent un sous-programme. `M17` est transmis à
> l'automate. `RET` ne l'est pas, et n'interrompt donc pas un enchaînement en contournage
> continu (`G64`). Voir [Sous-programmes](../02-sinumerik/sous-programmes.md).

## Anatomie d'un bloc

```
N40 G1 X50 Y20 F2000 ; découpe du premier côté
│   │  │       │     └ commentaire (ignoré par la CN)
│   │  │       └ avance
│   │  └ cotes de fin de déplacement
│   └ fonction G
└ numéro de bloc (facultatif, sert de repère)
```

| Élément | Exemple | Remarque |
|---|---|---|
| Numéro de bloc | `N40` | Facultatif. Utile pour se repérer et pour la recherche de bloc. |
| Numéro de bloc principal | `:40` | Variante marquant un bloc « principal » |
| Commentaire | `; texte` | Jusqu'à la fin de la ligne |
| Saut de bloc | `/N50 …` | Le bloc est ignoré si l'opérateur active le saut de bloc |
| Étiquette (*label*) | `DEBUT:` | Cible d'un saut `GOTOF` / `GOTOB` (voir [Structures de contrôle](../02-sinumerik/structures-controle.md)) |

## Ordre type d'un programme principal

Un programme bien structuré suit toujours le même ordre :

1. **En-tête de commentaires** : but, auteur, date, prérequis (origine, tôle, technologie).
2. **Déclarations** de variables (`DEF …`). Elles doivent impérativement se trouver
   **en début de programme**, avant tout bloc exécutable.
3. **États initiaux** : plan de travail, cotation absolue, unité
   (`G17 G90 G71`). Ne jamais supposer l'état laissé par le programme précédent.
4. **Origine pièce** (`G54` …) et frames éventuels.
5. **Sélection de la technologie** : cycles TRUMPF (`TC_…`).
6. **Contours** : approche en rapide **à une hauteur de sécurité**, descente à la
   hauteur de coupe (régulation de hauteur TRUMPF), allumage du laser, découpe,
   extinction, remontée. Le premier mouvement du programme **monte sur place**
   (`G0 Z…` seul, voir
   [pourquoi](../01-base-iso/plans-cotes-unites.md#g90--g91--ac--ic--cotation-absolue--relative)), et **une ligne = un mouvement** : on ne descend ni ne
   remonte jamais en même temps qu'on se déplace en `X`/`Y`. Souvent un sous-programme par contour. En 3D (5 axes), un
   programme FAO donne `X Y Z B C` dans chaque bloc ; la façon de piloter la tête
   (axes directs ou transformation, voir [Orientation de la tête](../02-sinumerik/orientation-tete.md))
   est à vérifier sur la machine (⚠️).
7. **Fin** : dégagement, retour en position sûre, éventuellement log (voir
   [exemple 03](../../exemples/03-log-fin-de-piece/)), puis `M30`.

## Squelette commenté

```gcode
; ============================================================
; AVERTISSEMENT : programme d'exemple NON TESTE sur machine.
; A valider en simulation, puis a vide (laser eteint, avance
; reduite), par une personne habilitee, avant tout usage reel.
; ============================================================
; PROGRAMME : SQUELETTE.MPF
; BUT       : montrer l'ordre type d'un programme principal
; PREREQUIS : origine piece en G54, Z0 sur le DESSUS de la tole,
;             plan XY
; VERSION   : 2D = tole a plat, tete verticale, X Y Z
; ------------------------------------------------------------

; --- 2. Declarations (toujours en tete) ---
DEF INT NB_CONTOURS = 0
DEF REAL HAUT_COUPE = 1.0    ; hauteur de coupe : VALEUR D'EXEMPLE
DEF REAL HAUT_SECU  = 20.0   ; hauteur de deplacement : VALEUR D'EXEMPLE

; --- 3. Etats initiaux ---
N10 G17 G90 G71          ; plan XY, cotes absolues, unite mm
; --- 4. Origine piece ---
N20 G54                  ; origine piece reglee par l'operateur
N25 G0 Z=HAUT_SECU   ; monter sur place AVANT tout autre mouvement

; --- 5. Technologie ---
; appel du cycle TRUMPF de selection de technologie :
; parametres selon la documentation Trumpf de la machine

; --- 6. Contour ---
N30 G0 X10.000 Y10.000 Z=HAUT_SECU    ; approche en rapide au-dessus du point de percage
N35 G0 X10.000 Y10.000 Z=HAUT_COUPE   ; descente a la hauteur de coupe (valeur d'exemple)
; regulation de hauteur par cycle TC_ : selon la doc Trumpf
; allumage laser par cycle TC_ : parametres selon la doc Trumpf
N40 G1 X50.000 Y10.000 Z=HAUT_COUPE F2000   ; decoupe
N50 X50.000 Y40.000 Z=HAUT_COUPE
N60 X10.000 Y40.000 Z=HAUT_COUPE
N70 X10.000 Y10.000 Z=HAUT_COUPE
; extinction laser par cycle TC_ : parametres selon la doc Trumpf
N75 G0 X10.000 Y10.000 Z=HAUT_SECU    ; remonter avant de se deplacer
N80 NB_CONTOURS = NB_CONTOURS + 1

; --- 7. Fin ---
N90 M30                  ; fin de programme
```

> Les appels aux cycles `TC_…` sont volontairement laissés en commentaire : leurs
> paramètres dépendent de la machine et de la documentation TRUMPF (voir
> [Cycles TC_](../03-trumpf/decoupe/1-sources-publiques/cycles-tc-2d.md)).

## Squelette d'un sous-programme

```gcode
; LOG_PIECE.SPF : sous-programme sans parametre
PROC LOG_PIECE           ; facultatif sans parametre, obligatoire avec parametres
; ... instructions ...
RET                      ; retour au programme appelant
```

## Pièges courants

- **Hériter des états du programme précédent** : les fonctions G modales restent
  actives. Réinitialisez-les explicitement en début de programme.
- **Déclarer une variable au milieu du programme** : la CN refuse le programme
  avec une alarme. Toutes les déclarations `DEF` vont en tête.
- **Oublier `M30`** en fin de programme principal, ou `M17`/`RET` en fin de
  sous-programme.
- **Accents et caractères spéciaux** dans les commentaires : ils peuvent poser des
  problèmes d'encodage lors des transferts. Ce dépôt les évite dans les fichiers CN.
- **Origines sur machine TRUMPF** : les programmes générés par la FAO peuvent gérer
  les origines et les frames à leur manière. ⚠️ Ne pas ajouter de `G54` dans un
  programme FAO sans avoir compris ce qu'il fait déjà.

## Noms de fichiers et format de transfert

- Ce dépôt nomme les programmes en MAJUSCULES, avec lettres, chiffres et `_`, en
  commençant par une lettre (convention du projet, voir [CLAUDE.md](../../CLAUDE.md)).
  Règle de la CN : **les deux premiers caractères sont des lettres**, puis des
  lettres, chiffres ou `_`, **31 caractères au plus**. Majuscules et minuscules ne sont
  pas distinguées (*Notions complémentaires* 03/2013, §1.24.1.2).
- En interne, la CN complète le nom en `_N_NOM_MPF` ou `_N_NOM_SPF`, et accepte
  toutes ces formes à l'appel (§1.24.1.2). Lors
  d'un échange de fichiers au « format bande perforée », un fichier peut commencer
  par un en-tête comme `%_N_NOM_MPF` suivi d'une ligne `;$PATH=/_N_MPF_DIR`.
  ⚠️ À vérifier selon le mode de transfert utilisé (clé USB, réseau, FAO TRUMPF).

---

**Statut** : ✅ types `.MPF`/`.SPF`, fins de programme, structure d'un bloc,
déclarations en tête, `M17`/`RET`. ⚠️ Format de transfert,
gestion des origines dans les programmes FAO TRUMPF.
**Source** : SIEMENS, *SINUMERIK 840D sl — Manuel de programmation, Notions de base*
(structure et contenu d'un programme CN) et *Notions complémentaires* (sous-programmes,
définition de variables).
