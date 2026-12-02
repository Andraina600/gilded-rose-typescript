import { Item, GildedRose } from '@/gilded-rose';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED_MANA_CAKE = 'Conjured Mana Cake';

/** Runs one day of updates on a single item and returns it. */
function updateOneDay(name: string, sellIn: number, quality: number): Item {
  const item = new Item(name, sellIn, quality);
  new GildedRose([item]).updateQuality();
  return item;
}

function expectItem(item: Item, expectedSellIn: number, expectedQuality: number): void {
  expect({ sellIn: item.sellIn, quality: item.quality }).toEqual({
    sellIn: expectedSellIn,
    quality: expectedQuality,
  });
}

describe('Gilded Rose', () => {
  describe('normal item', () => {
    it('decreases sellIn and quality by one', () => {
      expectItem(updateOneDay('Elixir', 10, 20), 9, 19);
    });

    it('degrades twice as fast once the sell by date has passed', () => {
      expectItem(updateOneDay('Elixir', 0, 20), -1, 18);
    });

    it('degrades twice as fast when already expired', () => {
      expectItem(updateOneDay('Elixir', -5, 20), -6, 18);
    });

    it('never has a negative quality', () => {
      expectItem(updateOneDay('Elixir', 5, 0), 4, 0);
    });

    it('never has a negative quality when expired', () => {
      expectItem(updateOneDay('Elixir', 0, 1), -1, 0);
    });
  });

  describe('Aged Brie', () => {
    it('increases in quality with age', () => {
      expectItem(updateOneDay(AGED_BRIE, 5, 10), 4, 11);
    });

    it('increases twice as fast once the sell by date has passed', () => {
      expectItem(updateOneDay(AGED_BRIE, 0, 10), -1, 12);
    });

    it('never has a quality above 50', () => {
      expectItem(updateOneDay(AGED_BRIE, 5, 50), 4, 50);
    });

    it('is capped at 50 when expired', () => {
      expectItem(updateOneDay(AGED_BRIE, 0, 49), -1, 50);
    });
  });

  describe('Sulfuras', () => {
    it('never changes sellIn or quality', () => {
      expectItem(updateOneDay(SULFURAS, 5, 80), 5, 80);
    });

    it('never changes even when expired', () => {
      expectItem(updateOneDay(SULFURAS, -1, 80), -1, 80);
    });
  });

  describe('Backstage passes', () => {
    it('increases by 1 when more than 10 days are left', () => {
      expectItem(updateOneDay(BACKSTAGE_PASSES, 11, 20), 10, 21);
    });

    it('increases by 2 when 10 days are left', () => {
      expectItem(updateOneDay(BACKSTAGE_PASSES, 10, 20), 9, 22);
    });

    it('increases by 2 when 6 days are left', () => {
      expectItem(updateOneDay(BACKSTAGE_PASSES, 6, 20), 5, 22);
    });

    it('increases by 3 when 5 days are left', () => {
      expectItem(updateOneDay(BACKSTAGE_PASSES, 5, 20), 4, 23);
    });

    it('increases by 3 on the last day', () => {
      expectItem(updateOneDay(BACKSTAGE_PASSES, 1, 20), 0, 23);
    });

    it('drops to 0 after the concert', () => {
      expectItem(updateOneDay(BACKSTAGE_PASSES, 0, 20), -1, 0);
    });

    it('never has a quality above 50', () => {
      expectItem(updateOneDay(BACKSTAGE_PASSES, 5, 49), 4, 50);
    });

    it('is capped at 50 with a double increase', () => {
      expectItem(updateOneDay(BACKSTAGE_PASSES, 10, 49), 9, 50);
    });
  });

  describe('Conjured item', () => {
    it('degrades twice as fast as normal items', () => {
      expectItem(updateOneDay(CONJURED_MANA_CAKE, 3, 6), 2, 4);
    });

    it('degrades four times as fast once the sell by date has passed', () => {
      expectItem(updateOneDay(CONJURED_MANA_CAKE, 0, 6), -1, 2);
    });

    it('never has a negative quality', () => {
      expectItem(updateOneDay(CONJURED_MANA_CAKE, 5, 1), 4, 0);
    });

    it('never has a negative quality when expired', () => {
      expectItem(updateOneDay(CONJURED_MANA_CAKE, 0, 3), -1, 0);
    });

    it('applies to any item whose name starts with "Conjured"', () => {
      expectItem(updateOneDay('Conjured Elixir', 3, 6), 2, 4);
    });
  });

  it('updates every item in the inventory', () => {
    const elixir = new Item('Elixir', 10, 20);
    const brie = new Item(AGED_BRIE, 5, 10);

    new GildedRose([elixir, brie]).updateQuality();

    expectItem(elixir, 9, 19);
    expectItem(brie, 4, 11);
  });

  it('returns the updated items', () => {
    const items = [new Item('Elixir', 10, 20)];

    expect(new GildedRose(items).updateQuality()).toBe(items);
  });
});
