# Macros

[← Langage SINUMERIK](README.md) · Voir aussi : [Variables](variables.md) ·
[Sous-programmes](sous-programmes.md)

> ⚠️ **Prudence** : le manuel avertit qu'une macro peut **changer profondément** le
> langage de la commande. Sur une machine TRUMPF, des macros constructeur existent
> peut-être déjà : ne pas en redéfinir. Extraits **non testés sur machine**.

---

### DEFINE … AS — Macro

- **Rôle** : donner un **nom** à une suite d'instructions ; écrire ce nom dans le
  programme exécute ces instructions.
- **Syntaxe** :
  ```gcode
  DEFINE NOM_MACRO AS instruction1 instruction2 ...   ; definition
  NOM_MACRO                                           ; appel
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `NOM_MACRO` | Identificateur ; peut aussi être une fonction G, M ou H, ou un nom de programme L |
  | `instruction…` | Instructions exécutées à l'appel, dans l'ordre |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEFINE COUPE AS G1 G94 F2000                  ; macro en tete de programme
  N10 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 COUPE X100.000 Y0.000 Z1.000              ; = G1 G94 F2000 X100 Y0 Z1
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEFINE COUPE AS G1 G94 F2000                  ; macro en tete de programme
  N10 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 COUPE X100.000 Y0.000 Z1.000 B20.000 C0.000   ; la tete pivote en coupant
  N45 X150.000 Y0.000 Z1.000 B30.000 C0.000         ; G1 reste actif apres la macro (modal)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X150.000 Y0.000 Z20.000 B30.000 C0.000     ; degager
  N60 G0 X150.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  ```
- **Où l'insérer** : en **tête du programme**, ou dans un fichier de macros chargé dans
  la CN (répertoire des définitions). L'appel se place ensuite partout.
- **Pièges** :
  - Les mots-clés et noms réservés ne peuvent pas être redéfinis (*Notions
    complémentaires*, §1.25).
  - Les macros **ne s'imbriquent pas** : une macro ne peut pas en appeler une autre
    (§1.25).
  - Une macro qui redéfinit une fonction **G** ne peut être définie que dans un fichier
    de macros, globalement pour toute la commande (§1.25).
  - Un fichier de macros doit être **chargé dans la CN** avant que ses macros soient
    utilisables (§1.25).
  - Un programme plein de macros devient illisible pour quelqu'un qui ne connaît pas
    leurs définitions : préférer un nom explicite et commenter l'appel.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ macros déjà définies par TRUMPF sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.25.

---

## Cas pratique : correctif en `X` calculé selon l'angle de `C1`

Statut : 🔧 technique testée sur machine par l'utilisateur (décembre 2026). Les valeurs
ci-dessous sont des **valeurs d'exemple** : les écarts réels se mesurent sur chaque
machine et ne sont pas publiés ici.

**Le besoin.** Sur un tube tourné par le vireur, la position en `X` doit être corrigée
d'un écart qui dépend de l'angle de `C1`. On mesure l'écart à quelques angles, puis on
veut que le programme calcule tout seul le bon correctif pour chaque bloc.

**Des mesures à la formule.** Si l'écart est maximal à 0°, nul à 180° et vaut la moitié
du maximum à 90° et 270°, les points suivent la forme :

```text
correctif = -K * (1 + COS(C1))
```

avec `K` = la moitié de l'écart maximal. Exemple avec `K = 0.1` (valeur d'exemple) :

| `C1` | Correctif `X` |
|---|---|
| 0° | −0,2 |
| 90° | −0,1 |
| 180° | 0 |
| 270° | −0,1 |

**La macro.** On met la formule dans une macro déclarée en tête de programme, avec les
`DEF`, et on lit l'angle de `C1` avec `$P_EP[C1]` (voir
[Variables système](variables-systeme.md)) :

```gcode
DEFINE CORR_X AS (-0.1*(1+COS($P_EP[C1])))   ; K = 0.1 : VALEUR D'EXEMPLE
N10 G0 X=IC(0) Y=IC(0) Z50.000               ; monter sur place (valeur d'exemple)
N20 G0 X40.000 Y0.000 Z50.000 C1=DC(90)      ; C1 programme AVANT d'utiliser CORR_X
N30 G0 X=40+CORR_X Y0.000 Z50.000            ; X corrige pour C1 = 90
```

**Points à retenir**
- La macro est **recalculée à chaque endroit** où on écrit son nom, avec l'angle de
  `C1` du moment.
- Les **parenthèses autour de toute la formule** sont indispensables : sans elles,
  `X=40+CORR_X` donne une erreur de syntaxe.
- `$P_EP[C1]` donne la position **programmée** de `C1` au bloc précédent : il faut
  programmer `C1` dans un bloc **avant** celui qui utilise la macro.
- `COS` travaille en degrés ; la formule reste juste au-delà de 360° et pour des angles
  négatifs, puisque le cosinus se répète tous les 360°.
- Toujours un **point** comme séparateur décimal.
- **Validation** : essai à vide, en bloc par bloc, avec une amplitude volontairement
  exagérée (par exemple `K = 1`) pour voir l'effet, puis remettre la vraie valeur.

Programme complet, en version 2D et 3D :
[exemple 26](../../exemples/26-correctif-x-c1/).
