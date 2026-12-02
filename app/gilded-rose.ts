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

function updateItem(item: Item): void {
  if (item.name === SULFURAS) {
    return; // legendary item: never sold, never changes
  }

  if (item.name === AGED_BRIE) {
    updateAgedBrie(item);
  } else if (item.name === BACKSTAGE_PASSES) {
    updateBackstagePasses(item);
  } else {
    updateNormalItem(item);
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      updateItem(item);
    }

    return this.items;
  }
}
