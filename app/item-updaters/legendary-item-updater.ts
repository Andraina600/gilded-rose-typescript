import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './abstract-item-updater';

/** A legendary item ("Sulfuras") is never sold and never changes in quality. */
export class LegendaryItemUpdater extends AbstractItemUpdater {
  update(_item: Item): void {
    // nothing changes
  }
}
