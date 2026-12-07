import type { Item } from '../gilded-rose';
import type { ItemUpdater } from './item-updater';

/** Holds the rules shared by every item category. */
export abstract class AbstractItemUpdater implements ItemUpdater {
  protected static readonly MAX_QUALITY = 50;
  protected static readonly MIN_QUALITY = 0;

  abstract update(item: Item): void;

  protected increaseQuality(item: Item): void {
    if (item.quality < AbstractItemUpdater.MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  protected decreaseQuality(item: Item): void {
    if (item.quality > AbstractItemUpdater.MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }

  protected decreaseSellIn(item: Item): void {
    item.sellIn = item.sellIn - 1;
  }

  protected isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }
}
