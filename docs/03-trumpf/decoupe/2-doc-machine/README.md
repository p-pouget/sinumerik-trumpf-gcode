# Découpe laser — partie 2 : doc machine

[← Découpe laser](../README.md)

Cette partie est **vide dans le dépôt public**, volontairement. Elle sert à chaque
utilisateur qui possède la documentation TRUMPF livrée avec sa machine : il y trouve des
**modèles de fiches** et une méthode pour constituer **ses propres fiches**, qu'il garde
sur son poste dans `prive/03-trumpf/decoupe/` (dossier exclu du dépôt par le
`.gitignore`). Le [serveur MCP](../../../../mcp/README.md) lit ces fiches privées en plus de la doc
publique.

| Fichier | Rôle |
|---|---|
| [espace-reserve.md](espace-reserve.md) | Fiche pour l'IA qui consulte le dépôt : cet espace est réservé à la doc machine, confidentielle, absente ici |
| [modele-cycle-tc.md](modele-cycle-tc.md) | Cycle TRUMPF `TC_…` (avec un exemple rempli fictif) |
| [modele-technologie-coupe.md](modele-technologie-coupe.md) | Table de technologie de coupe |
| [modele-alarme.md](modele-alarme.md) | Alarme TRUMPF |
| [modele-reglage-machine.md](modele-reglage-machine.md) | Réglage de la machine (capteur, axe, fonction) |

Méthode complète : [guide d'extraction de la doc machine](../../guide-extraction-doc-machine.md).

> Règles : ne jamais publier une fiche remplie ; reformuler plutôt que recopier ; noter
> la page de la doc ; passer le statut à 🔧 seulement après un essai sur la machine.
