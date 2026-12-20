# Serveur MCP

[← Sommaire](../README.md)

Ce serveur donne à une IA (Claude, ou tout client compatible MCP) un accès direct à la
documentation de ce dépôt. Elle répond alors à partir des fiches, avec leur **statut**
(✅ / ⚠️ / 🔧) et leur **source**, au lieu de répondre de mémoire.

C'est un **assistant de programmation** : il aide à chercher, à comprendre et à relire. Le
programmeur garde la main sur le programme.

Il est en **lecture seule** : il ne modifie aucun fichier, n'accède pas au réseau et ne
communique jamais avec une machine.

## Installation

Il faut [Node.js](https://nodejs.org) 18 ou plus récent.

> Le paquet n'est **pas encore publié sur npm** : pour l'instant, utiliser la version locale.

### Version locale (depuis une copie du dépôt)

```powershell
npm install
claude mcp add sinumerik -- node C:/chemin/vers/sinumerik-trumpf-gcode/mcp/serveur.js
```

Pour un client qui se configure par fichier JSON (Claude Desktop, par exemple) :

```json
{
  "mcpServers": {
    "sinumerik": {
      "command": "node",
      "args": ["C:/chemin/vers/sinumerik-trumpf-gcode/mcp/serveur.js"]
    }
  }
}
```

### Avec `npx` (une fois le paquet publié)

```json
{
  "mcpServers": {
    "sinumerik": {
      "command": "npx",
      "args": ["-y", "sinumerik-trumpf-gcode@latest"]
    }
  }
}
```

Sous Windows, si le client ne trouve pas `npx`, passer par `cmd` :
`"command": "cmd"`, `"args": ["/c", "npx", "-y", "sinumerik-trumpf-gcode@latest"]`.

## Les cinq outils

| Outil | Rôle | Exemple de demande |
|---|---|---|
| `chercher` | Trouver une fiche, un exemple ou un terme | « Comment tourner le tube entre deux découpes ? » |
| `lire_fiche` | Lire une fiche complète | « Explique `STOPRE` » |
| `lire_exemple` | Lire un des 34 exemples, en 2D ou en 3D | « Montre l'exemple 21 en 3D » |
| `points_a_verifier` | Lister ce qui reste ⚠️ | « Qu'est-ce qui n'est pas confirmé sur `C1` ? » |
| `verifier_programme` | Chercher des pièges connus dans un programme | « Vérifie ce programme » |

## Le vérificateur de programmes

Il applique des **règles fixes**, sans IA : le même programme donne toujours le même
résultat. Chaque remarque cite la ligne et la fiche qui explique le problème.

- **Mouvements** : `G0` qui change `Z` en même temps que `X`/`Y` tête verticale, premier
  mouvement depuis une position inconnue, déplacement rapide à la hauteur de coupe, cote
  relative juste après un changement d'origine, coupe sans avance `F`. **Tête inclinée** (5 axes),
  ces diagonales sont normales : elles donnent une seule information pour tout le programme.
  `B` à 0 est supposé vertical (⚠️ convention des exemples).
- **Habitudes Fanuc** : variables `#100`, numéro `O…`, `G28`, `G43`, `G8x`…
- **Noms de variables** : deux lettres ou `_` obligatoires en tête.
- **Structure** : `IF`, `FOR`, `WHILE`, `LOOP`, `REPEAT` mal fermés, étiquettes absentes ou du
  mauvais côté, `DEF` mal placé, fin de programme absente.
- **États oubliés en fin de programme** : `G91`, `G41`/`G42`, décalages et rotations,
  `TRAORI`, `MCALL`, `RNDM`.
- **Laser allumé** : `STOPRE`, `STOPFIFO`, `FIFOCTRL`, `M0`/`M1` ou rapide pendant la coupe. Il
  suit `TC_LASER_ON` / `TC_LASER_OFF`, ou les commentaires d'allumage des exemples.
- **Actions synchrones** : `LOCK`, `UNLOCK` et `CANCEL` au mauvais endroit, numéro déjà pris
  ou réservé.

Il ne suit ni les sous-programmes, ni les cycles, ni la valeur des variables : après un appel,
il considère la position comme inconnue.

> ⚠️ **Il ne prouve pas qu'un programme est bon.** Il ne connaît ni la machine, ni les
> collisions, ni les cycles `TC_`. Sans remarque, le programme doit quand même passer en
> simulation, puis à vide (laser éteint), par une personne habilitée.
>
> **Il ne prouve pas non plus qu'un programme est mauvais.** Il est testé sur les programmes
> de ce dépôt, pas sur de vrais programmes FAO : de fausses alertes sont possibles. Ses
> remarques sont des **indications** à regarder, pas des verdicts, et ne bloquent pas le
> travail. Le serveur demande à l'IA de les signaler, de continuer, et de ne rien corriger
> sans votre accord. En cas de désaccord, la documentation de la machine passe avant.

## Fiches privées (doc de votre machine)

Le dépôt ne contient aucun paramètre de cycle TRUMPF. Si vous avez rédigé vos propres
fiches avec le [guide d'extraction](../docs/03-trumpf/guide-extraction-doc-machine.md),
indiquez leur dossier :

```json
{
  "mcpServers": {
    "sinumerik": {
      "command": "npx",
      "args": ["-y", "sinumerik-trumpf-gcode@latest"],
      "env": { "SINUMERIK_PRIVE": "C:/chemin/vers/prive" }
    }
  }
}
```

L'option `--prive <dossier>` fait la même chose. Depuis une copie locale du dépôt, le
dossier `prive/` est lu automatiquement. Sans fiche privée, le serveur prévient l'IA que
cet espace est vide et qu'elle ne doit rien inventer.

> ⚠️ **Confidentialité** : le serveur lit tout sur votre poste, mais **ce qu'il renvoie est
> transmis à l'IA que vous utilisez**, donc à son fournisseur. Cela vaut pour vos fiches
> privées et pour les programmes à vérifier. Vérifiez que votre entreprise et vos
> engagements envers TRUMPF le permettent.

## Avec une IA locale

Le serveur marche aussi avec une IA installée sur le poste (llama.cpp, par exemple), via un
client MCP : dans ce cas, rien ne sort de l'ordinateur. Le modèle doit savoir appeler des
outils. Essais faits avec Qwen3-VL 8B et 4B : [résultats](../test-mcp/README.md#3-résultats--ia-locale-décembre-2026).

## Développement

Tests et essais sont à part, dans [test-mcp](../test-mcp/README.md) :

```powershell
npm test
```

| Fichier | Rôle |
|---|---|
| `serveur.js` | Point d'entrée, lancé par le client |
| `src/lecture.js` | Découpe les fichiers Markdown en fiches et lit leurs champs |
| `src/recherche.js` | Recherche par nom, par mots, avec tolérance aux fautes |
| `src/prive.js` | Lit les fiches privées |
| `src/verificateur.js` | Règles du vérificateur |
| `src/outils.js` | Les cinq outils et les consignes données à l'IA |

Essais avec de vraies IA, résultats et limites : [test-mcp](../test-mcp/README.md).

Les métadonnées (nom, rôle, disponibilité, statut, source) sont **lues dans les fiches** au
démarrage : rien n'est recopié, donc modifier une fiche suffit.

Licence : MIT pour le code, CC BY 4.0 pour la documentation
([détails](../README.md#licence)).
