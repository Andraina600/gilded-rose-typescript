import type { Item } from './gilded-rose';

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const CONJURED_PREFIX = 'Conjured';

const MAX_QUALITY = 50;
const MIN_QUALITY = 0;

const BACKSTAGE_DOUBLE_INCREASE_DAYS = 10;
const BACKSTAGE_TRIPLE_INCREASE_DAYS = 5;

/** Updates one item at the end of a day, following the rules of its category. */
export type ItemUpdater = (item: Item) => void;

// ---- Rules shared by every category ----

function increaseQuality(item: Item): void {
  if (item.quality < MAX_QUALITY) {
    item.quality = item.quality + 1;
  }
}

function decreaseQuality(item: Item): void {
  if (item.quality > MIN_QUALITY) {
    item.quality = item.quality - 1;
  }
}

function decreaseSellIn(item: Item): void {
  item.sellIn = item.sellIn - 1;
}

function isExpired(item: Item): boolean {
  return item.sellIn < 0;
}

// ---- One updater per category ----

/** A normal item loses 1 quality per day, twice as fast once expired. */
function updateNormalItem(item: Item): void {
  decreaseQuality(item);
  decreaseSellIn(item);
  if (isExpired(item)) {
    decreaseQuality(item);
  }
}

/** "Aged Brie" increases in quality the older it gets, twice as fast once expired. */
function updateAgedBrie(item: Item): void {
  increaseQuality(item);
  decreaseSellIn(item);
  if (isExpired(item)) {
    increaseQuality(item);
  }
}

/**
 * "Backstage passes" increase in quality as the concert approaches
 * (+2 at 10 days or less, +3 at 5 days or less) and drop to 0 after it.
 */
function updateBackstagePasses(item: Item): void {
  increaseQuality(item);
  if (item.sellIn <= BACKSTAGE_DOUBLE_INCREASE_DAYS) {
    increaseQuality(item);
  }
  if (item.sellIn <= BACKSTAGE_TRIPLE_INCREASE_DAYS) {
    increaseQuality(item);
  }
  decreaseSellIn(item);
  if (isExpired(item)) {
    item.quality = MIN_QUALITY;
  }
}

/** A "Conjured" item degrades twice as fast as a normal item. */
function updateConjuredItem(item: Item): void {
  decreaseQuality(item);
  decreaseQuality(item);
  decreaseSellIn(item);
  if (isExpired(item)) {
    decreaseQuality(item);
    decreaseQuality(item);
  }
}

/** A legendary item ("Sulfuras") is never sold and never changes in quality. */
function updateLegendaryItem(_item: Item): void {
  // nothing changes
}

export function updaterFor(item: Item): ItemUpdater {
  // Conjured items are a family ("Conjured Mana Cake", ...), so match on the prefix.
  if (item.name.startsWith(CONJURED_PREFIX)) {
    return updateConjuredItem;
  }
  switch (item.name) {
    case SULFURAS:
      return updateLegendaryItem;
    case AGED_BRIE:
      return updateAgedBrie;
    case BACKSTAGE_PASSES:
      return updateBackstagePasses;
    default:
      return updateNormalItem;
  }
}
