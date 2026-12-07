import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './abstract-item-updater';

/** A "Conjured" item degrades twice as fast as a normal item. */
export class ConjuredItemUpdater extends AbstractItemUpdater {
  update(item: Item): void {
    this.decreaseQuality(item);
    this.decreaseQuality(item);
    this.decreaseSellIn(item);
    if (this.isExpired(item)) {
      this.decreaseQuality(item);
      this.decreaseQuality(item);
    }
  }
}
