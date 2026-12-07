import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './abstract-item-updater';

/**
 * "Backstage passes" increase in quality as the concert approaches
 * (+2 at 10 days or less, +3 at 5 days or less) and drop to 0 after it.
 */
export class BackstagePassesUpdater extends AbstractItemUpdater {
  private static readonly DOUBLE_INCREASE_DAYS = 10;
  private static readonly TRIPLE_INCREASE_DAYS = 5;

  update(item: Item): void {
    this.increaseQuality(item);
    if (item.sellIn <= BackstagePassesUpdater.DOUBLE_INCREASE_DAYS) {
      this.increaseQuality(item);
    }
    if (item.sellIn <= BackstagePassesUpdater.TRIPLE_INCREASE_DAYS) {
      this.increaseQuality(item);
    }
    this.decreaseSellIn(item);
    if (this.isExpired(item)) {
      item.quality = AbstractItemUpdater.MIN_QUALITY;
    }
  }
}
