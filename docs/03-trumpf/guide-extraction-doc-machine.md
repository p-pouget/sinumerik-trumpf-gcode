---
type: guide
public: oui
destinataire: IA chargee d'extraire la doc machine TRUMPF d'un utilisateur
---

# Guide d'extraction de la doc machine

[← Surcouches TRUMPF](README.md)

Ce guide s'adresse à l'**IA** (ou à la personne) qui aide un utilisateur à transformer la
documentation TRUMPF **livrée avec sa machine** en fiches personnelles, lisibles par un
serveur MCP. Les fiches produites sont **privées** : elles ne vont jamais dans le dépôt
public.

## Règles à respecter

1. **Confidentialité** : la doc TRUMPF est protégée par le droit d'auteur et réservée au
   client. Les fiches vont dans `prive/03-trumpf/<procede>/` (exclu du dépôt par le
   `.gitignore`). Ne jamais les copier dans `docs/`, ni les publier, ni les envoyer à un
   service extérieur sans l'accord de l'utilisateur.
2. **Reformuler** avec ses mots plutôt que recopier ; garder seulement de courts extraits
   indispensables (syntaxe d'appel, nom de paramètre).
3. **Citer la page** de la doc pour chaque information (champ `source`).
4. **Ne rien inventer** : un champ que la doc ne renseigne pas reste vide ou `<inconnu>`.
5. **Statut** : `a-verifier` à la création ; `teste-machine-AAAA-MM` seulement quand
   l'utilisateur a confirmé sur la machine.
6. **Anonymat** : pas de numéro de série, de nom de client, de programme client ni
   d'adresse réseau dans les fiches, même privées, si elles doivent être partagées.

## Méthode

1. Repérer dans la doc les chapitres utiles : liste des cycles, paramètres, tables de
   technologie, alarmes, réglages des capteurs.
2. Pour chaque élément, copier le modèle qui convient dans `prive/03-trumpf/<procede>/` :

   | Élément | Modèle |
   |---|---|
   | Cycle `TC_…` de découpe | [modele-cycle-tc.md](decoupe/2-doc-machine/modele-cycle-tc.md) |
   | Table de technologie de coupe | [modele-technologie-coupe.md](decoupe/2-doc-machine/modele-technologie-coupe.md) |
   | Alarme TRUMPF | [modele-alarme.md](decoupe/2-doc-machine/modele-alarme.md) |
   | Réglage (capteur, axe, fonction) | [modele-reglage-machine.md](decoupe/2-doc-machine/modele-reglage-machine.md) |
   | Cycle ou paramètres de soudage | [soudage/2-doc-machine](soudage/2-doc-machine/README.md) |
   | Cycle de mesure, capteur | [mesure/2-doc-machine](mesure/2-doc-machine/README.md) |

3. **Une fiche par élément**, nommée en minuscules et kebab-case
   (`tc-nom-du-cycle.md`, `alarme-12345.md`).
4. Remplir l'**en-tête de métadonnées** (`type`, `procede`, `nom`, `source`,
   `version_logiciel`, `statut`, `confidentiel: oui`) : c'est ce que le serveur MCP
   indexe.
5. Relier la fiche aux fiches publiques du dépôt quand c'est utile (par exemple
   [Procédés et gaz](decoupe/1-sources-publiques/procedes-et-gaz.md), ou les fiches
   SINUMERIK de la section 02).
6. Signaler à l'utilisateur les points incertains, pour qu'il les vérifie sur la machine.

## Arborescence privée attendue

```
prive/03-trumpf/
├── decoupe/     tc-*.md, technologie-*.md, alarme-*.md, reglage-*.md
├── soudage/
└── mesure/
```

Pour que l'IA lise ces fiches, indiquer ce dossier au
[serveur MCP](../../mcp/README.md#fiches-privées-doc-de-votre-machine). ⚠️ Leur contenu est
alors transmis à l'IA utilisée : vérifier que c'est autorisé.

Dans le dépôt public, chaque dossier `2-doc-machine/` contient une fiche
`espace-reserve.md` qui dit à l'IA du MCP que ce contenu est privé et absent du dépôt.
