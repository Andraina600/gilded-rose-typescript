import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './abstract-item-updater';

/** A normal item loses 1 quality per day, twice as fast once expired. */
export class NormalItemUpdater extends AbstractItemUpdater {
  update(item: Item): void {
    this.decreaseQuality(item);
    this.decreaseSellIn(item);
    if (this.isExpired(item)) {
      this.decreaseQuality(item);
    }
  }
}
