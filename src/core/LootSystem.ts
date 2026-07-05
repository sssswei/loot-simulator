import { ALL_ITEMS, RARITY_CONFIG } from '../config/config';
import { Item, type RarityType } from './Item';
import { Container } from './Container';

export interface LootResult {
  items: Item[];
  totalValue: number;
  hasLegendary: boolean;
  hasEpic: boolean;
}

export interface LootSession {
  pulls: number;
  pityCounter: number;
  legendaryPity: number;
}

export class LootSystem {
  private session: LootSession;
  private readonly LEGENDARY_PITY_THRESHOLD = 50;
  private readonly EPIC_PITY_THRESHOLD = 10;

  constructor() {
    this.session = {
      pulls: 0,
      pityCounter: 0,
      legendaryPity: 0
    };
  }

  private rollRarity(probabilities: Record<RarityType, number>): RarityType {
    const roll = Math.random();
    let cumulative = 0;

    for (const [rarity, prob] of Object.entries(probabilities)) {
      cumulative += prob;
      if (roll <= cumulative) {
        return rarity as RarityType;
      }
    }

    return 'COMMON';
  }

  private getItemByRarity(targetRarity: RarityType): Item {
    const itemsOfRarity = ALL_ITEMS.filter(item => item.rarity === targetRarity);
    
    if (itemsOfRarity.length === 0) {
      return new Item(ALL_ITEMS[Math.floor(Math.random() * ALL_ITEMS.length)]);
    }

    const randomIndex = Math.floor(Math.random() * itemsOfRarity.length);
    return new Item(itemsOfRarity[randomIndex]);
  }

  private calculatePityBonus(): Partial<Record<RarityType, number>> {
    const bonus: Partial<Record<RarityType, number>> = {};
    
    if (this.session.legendaryPity >= this.LEGENDARY_PITY_THRESHOLD) {
      bonus.LEGENDARY = 1.0;
    } else {
      const progress = this.session.legendaryPity / this.LEGENDARY_PITY_THRESHOLD;
      bonus.LEGENDARY = progress * 0.1;
    }

    if (this.session.pityCounter >= this.EPIC_PITY_THRESHOLD) {
      bonus.EPIC = Math.min(0.3, (this.session.pityCounter - this.EPIC_PITY_THRESHOLD) * 0.05);
    }

    return bonus;
  }

  private applyPity(probabilities: Record<RarityType, number>): Record<RarityType, number> {
    const bonus = this.calculatePityBonus();
    const modified = { ...probabilities };
    let bonusSum = 0;

    for (const [rarity, bonusValue] of Object.entries(bonus)) {
      if (bonusValue) {
        modified[rarity as RarityType] += bonusValue;
        bonusSum += bonusValue;
      }
    }

    const commonReduction = bonusSum * 0.6;
    const uncommonReduction = bonusSum * 0.3;
    const rareReduction = bonusSum * 0.1;

    modified.COMMON = Math.max(0.1, modified.COMMON - commonReduction);
    modified.UNCOMMON = Math.max(0.05, modified.UNCOMMON - uncommonReduction);
    modified.RARE = Math.max(0.02, modified.RARE - rareReduction);

    const total = Object.values(modified).reduce((a, b) => a + b, 0);
    for (const key of Object.keys(modified) as RarityType[]) {
      modified[key] = modified[key] / total;
    }

    return modified;
  }

  openContainer(container: Container): LootResult {
    const result: LootResult = {
      items: [],
      totalValue: 0,
      hasLegendary: false,
      hasEpic: false
    };

    const baseProbabilities = container.getAdjustedProbabilities();
    const dropCount = container.getDropCount();

    for (let i = 0; i < dropCount; i++) {
      const probabilities = this.applyPity(baseProbabilities);
      const rarity = this.rollRarity(probabilities);
      const item = this.getItemByRarity(rarity);

      result.items.push(item);

      if (rarity === 'LEGENDARY') {
        result.hasLegendary = true;
        this.session.legendaryPity = 0;
        this.session.pityCounter = 0;
      } else if (rarity === 'EPIC') {
        result.hasEpic = true;
        this.session.pityCounter = 0;
        this.session.legendaryPity++;
      } else {
        this.session.pityCounter++;
        this.session.legendaryPity++;
      }

      const rarityMultiplier = this.getRarityValueMultiplier(rarity);
      result.totalValue += rarityMultiplier;
    }

    this.session.pulls++;

    return result;
  }

  private getRarityValueMultiplier(rarity: RarityType): number {
    const multipliers: Record<RarityType, number> = {
      COMMON: 1,
      UNCOMMON: 2,
      RARE: 5,
      EPIC: 15,
      LEGENDARY: 50
    };
    return multipliers[rarity];
  }

  getSessionStats(): LootSession {
    return { ...this.session };
  }

  resetSession(): void {
    this.session = {
      pulls: 0,
      pityCounter: 0,
      legendaryPity: 0
    };
  }

  simulatePulls(containerType: string, count: number): LootResult[] {
    const container = new Container(containerType as any);
    const results: LootResult[] = [];

    for (let i = 0; i < count; i++) {
      results.push(this.openContainer(container));
    }

    return results;
  }
}