export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

const MAX_QUALITY = 50;
const MIN_QUALITY = 0;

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

function updateAgedBrie(item: Item): void {
  increaseQuality(item);
  decreaseSellIn(item);
  if (isExpired(item)) {
    increaseQuality(item);
  }
}

function updateBackstagePasses(item: Item): void {
  increaseQuality(item);
  if (item.sellIn <= 10) {
    increaseQuality(item);
  }
  if (item.sellIn <= 5) {
    increaseQuality(item);
  }
  decreaseSellIn(item);
  if (isExpired(item)) {
    item.quality = MIN_QUALITY;
  }
}

function updateNormalItem(item: Item): void {
  decreaseQuality(item);
  decreaseSellIn(item);
  if (isExpired(item)) {
    decreaseQuality(item);
  }
}

function updateLegendaryItem(_item: Item): void {
  // legendary item: never sold, never changes
}

/** Updates one item at the end of a day, following the rules of its category. */
type ItemUpdater = (item: Item) => void;

function updaterFor(item: Item): ItemUpdater {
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

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      const update = updaterFor(item);
      update(item);
    }

    return this.items;
  }
}
