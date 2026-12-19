# Capteurs et mesure

[← Sources publiques](README.md)

> Partie 1 : **sources publiques**. Ces fiches résument des pages publiques (TRUMPF,
> normes, presse technique), avec nos mots. Ce qui est propre à **votre** machine
> (cycles, paramètres, technologie) est dans la partie 2, à constituer avec la doc
> livrée avec la machine ([doc machine](../2-doc-machine/README.md)).

## 1. Mesure par la commande (Siemens)

La commande peut relever la position des axes au déclenchement d'un palpeur ou d'un
capteur (`MEAS`, `MEAW`) et calculer une correction à partir de points mesurés
(`MEAFRAME`) : voir la fiche [Mesure par palpeur](../../../02-sinumerik/mesure-palpeur.md)
et l'[exemple 28](../../../../exemples/28-mesure-palpeur/). ⚠️ Le moyen de mesure présent
sur la machine laser est à vérifier.

## 2. Capteur de hauteur (découpe)

Le capteur capacitif de la buse mesure en continu la distance à la pièce : principe et
limites en 3D dans [Régulation de hauteur](../../decoupe/1-sources-publiques/regulation-hauteur.md).
Les commandes de régulation peuvent aussi s'en servir pour relever des coordonnées de la
pièce (article cité dans cette fiche).

## 3. OCT : profondeur et position du joint (soudage)

TRUMPF décrit publiquement deux capteurs fondés sur la **tomographie par cohérence
optique** (OCT) : un faisceau de mesure (820 à 860 nm), intégré à l'optique de
soudage, mesure des distances avec une grande précision autour du point de travail.

| Capteur (fiche produit) | Ce qu'il mesure | Chiffres publiés |
|---|---|---|
| Mesure de profondeur de soudure | La **profondeur du capillaire** pendant le soudage profond ; un second balayage mesure la **surface du cordon** solidifié | Mesure à 250 kHz ; plage axiale ± 5 mm ; résolution axiale 12 µm ; profondeur typique surveillée 0,5 à 5 mm ; faisceau de mesure 820–860 nm (classe 3B) |
| Suivi de joint | La **position du joint** autour du point de soudage, quelle que soit la direction ; la géométrie du cordon, avec message si une limite est dépassée | Mesure à 70 kHz ; correction à 100 Hz ; plage latérale ± 10 mm ; précision meilleure que ± 50 µm |

- Le capteur de profondeur est intégré au circuit de sécurité du laser ; ses résultats
  sont transmis par bus de terrain.
- Ces deux capteurs sont décrits pour des **optiques scanner** (soudage à distance) et
  certaines sources laser : ⚠️ rien n'indique qu'ils existent sur la machine laser 5 axes
  de référence.

## Et sur la machine ?

Cycles de mesure, capteurs présents, variables lues : ⚠️ à documenter avec la doc machine
([modèle de cycle de mesure](../2-doc-machine/modele-cycle-mesure.md),
[modèle de capteur](../2-doc-machine/modele-capteur.md)).

**Statut** : ✅ mesure Siemens (manuels cités dans les fiches 02) ; principes et chiffres
OCT (fiches produit TRUMPF) / ⚠️ présence de ces capteurs et cycles sur la machine.
**Source** : TRUMPF, fiches produit [mesure de profondeur de soudure par OCT](https://www.trumpf.com/filestorage/TRUMPF_Master/Products/Lasers/02_Brochures/TRUMPF-VisionLine-OCT-Check-flyer-EN.pdf) et
[suivi de joint par OCT](https://www.trumpf.com/filestorage/TRUMPF_Master/Products/Lasers/02_Brochures/TRUMPF-seam-position-control-OCT-flyer-EN.pdf) (PDF publics) ; [article sur le capteur de hauteur](https://www.laserfocusworld.com/industrial-laser-solutions/article/14215281/height-sensing-makes-sense).
