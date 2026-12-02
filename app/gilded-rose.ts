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

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (item.name !== AGED_BRIE && item.name !== BACKSTAGE_PASSES) {
        if (item.name !== SULFURAS) {
          decreaseQuality(item);
        }
      } else {
        increaseQuality(item);
        if (item.name === BACKSTAGE_PASSES) {
          if (item.sellIn < 11) {
            increaseQuality(item);
          }
          if (item.sellIn < 6) {
            increaseQuality(item);
          }
        }
      }
      if (item.name !== SULFURAS) {
        item.sellIn = item.sellIn - 1;
      }
      if (item.sellIn < 0) {
        if (item.name !== AGED_BRIE) {
          if (item.name !== BACKSTAGE_PASSES) {
            if (item.name !== SULFURAS) {
              decreaseQuality(item);
            }
          } else {
            item.quality = MIN_QUALITY;
          }
        } else {
          increaseQuality(item);
        }
      }
    }

    return this.items;
  }
}
