# Gilded Rose – TypeScript

Refactoring du kata [Gilded Rose](https://github.com/emilybache/GildedRose-Refactoring-Kata) en TypeScript, puis ajout de la fonctionnalité **Conjured**.
Les règles métier sont dans [`GildedRoseRequirements.md`](GildedRoseRequirements.md) (version française : [`GildedRoseRequirements_fr.md`](GildedRoseRequirements_fr.md)).

## Lancer le projet

Prérequis : Node.js et npm.

```sh
npm install
npm test              # Jest : tests unitaires + golden master (snapshot)
```

Les tests de référence sont ceux de `test/jest/`. Les dossiers `test/mocha` et `test/vitest` sont les exemples d'origine du kata et n'ont pas été utilisés.

## Démarche : de petits pas, protégés par des tests

L'historique git raconte le raisonnement : **un pas = un commit**, chaque pas étant vérifié par les tests.

1. **Les tests d'abord.** Avant de toucher au code, des tests de caractérisation (`test/jest/gilded-rose.spec.ts`) et un golden master (`test/jest/approvals.spec.ts`, snapshot sur 30 jours) figent le comportement existant.
2. **Refactoring par petites étapes**, tests verts à chaque commit :
   - boucle `for...of` dans `updateQuality` ;
   - noms d'items extraits en constantes, égalité stricte ;
   - helpers de bornes de qualité (0 et 50) ;
   - extraction d'une fonction `updateItem` ;
   - logique organisée par type d'item ;
   - une fonction *updater* par catégorie, choisie par `updaterFor` ;
   - règles déplacées dans le module `app/item-updaters.ts`.
3. **Ajout de Conjured (ouvert/fermé).** Une nouvelle fonction `updateConjuredItem` et une ligne dans `updaterFor`, sans modifier les autres catégories.
4. **Passage aux classes.** Chaque updater devient une classe qui implémente l'interface `ItemUpdater`, avec les règles communes dans `AbstractItemUpdater` (même conception que la version PHP).

## Architecture

```
app/
├── gilded-rose.ts                    # Item (intouchable) + GildedRose qui applique l'updater de chaque item
└── item-updaters/
    ├── item-updater.ts               # interface ItemUpdater { update(item) }
    ├── abstract-item-updater.ts      # règles communes (bornes 0/50, sellIn, expiration)
    ├── normal-item-updater.ts
    ├── aged-brie-updater.ts
    ├── backstage-passes-updater.ts
    ├── legendary-item-updater.ts     # Sulfuras
    ├── conjured-item-updater.ts
    └── index.ts                      # fabrique updaterFor
```

La contrainte « `Item` intouchable » empêche de mettre le comportement dans l'item lui-même. Elle justifie donc des **updaters externes** : une classe par catégorie (pattern Strategy), choisie par la fabrique `updaterFor`. `GildedRose` ne dépend que de l'interface `ItemUpdater`.

Pour ajouter une catégorie (ouvert/fermé) : créer une classe qui étend `AbstractItemUpdater`, puis ajouter une ligne dans `updaterFor`.
