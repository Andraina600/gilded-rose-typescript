import type { Item } from '../gilded-rose';

/** Updates one item at the end of a day, following the rules of its category. */
export interface ItemUpdater {
  update(item: Item): void;
}
