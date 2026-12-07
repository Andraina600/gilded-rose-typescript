import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './abstract-item-updater';

/** "Aged Brie" increases in quality the older it gets, twice as fast once expired. */
export class AgedBrieUpdater extends AbstractItemUpdater {
  update(item: Item): void {
    this.increaseQuality(item);
    this.decreaseSellIn(item);
    if (this.isExpired(item)) {
      this.increaseQuality(item);
    }
  }
}
