import type { Item } from '../gilded-rose';
import type { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassesUpdater } from './backstage-passes-updater';
import { ConjuredItemUpdater } from './conjured-item-updater';
import { LegendaryItemUpdater } from './legendary-item-updater';
import { NormalItemUpdater } from './normal-item-updater';

export type { ItemUpdater } from './item-updater';

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const CONJURED_PREFIX = 'Conjured';

/** Picks the updater that holds the rules of the item's category. */
export function updaterFor(item: Item): ItemUpdater {
  // Conjured items are a family ("Conjured Mana Cake", ...), so match on the prefix.
  if (item.name.startsWith(CONJURED_PREFIX)) {
    return new ConjuredItemUpdater();
  }
  switch (item.name) {
    case SULFURAS:
      return new LegendaryItemUpdater();
    case AGED_BRIE:
      return new AgedBrieUpdater();
    case BACKSTAGE_PASSES:
      return new BackstagePassesUpdater();
    default:
      return new NormalItemUpdater();
  }
}
