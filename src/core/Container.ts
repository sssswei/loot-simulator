import { CONTAINER_TYPES, RARITY_CONFIG } from '../config/config';
import type { RarityType } from './Item';

export type ContainerType = keyof typeof CONTAINER_TYPES;

export interface ContainerConfig {
  name: string;
  icon: string;
  cost: number;
  dropCount: number;
  rarityMultiplier: Record<RarityType, number>;
}

export class Container {
  public type: ContainerType;
  public config: ContainerConfig;

  constructor(type: ContainerType) {
    this.type = type;
    this.config = CONTAINER_TYPES[type];
  }

  getName(): string {
    return this.config.name;
  }

  getIcon(): string {
    return this.config.icon;
  }

  getCost(): number {
    return this.config.cost;
  }

  getDropCount(): number {
    return this.config.dropCount;
  }

  getAdjustedProbabilities(): Record<RarityType, number> {
    const adjusted: Record<RarityType, number> = {} as Record<RarityType, number>;
    let total = 0;

    (Object.keys(RARITY_CONFIG) as RarityType[]).forEach(rarity => {
      adjusted[rarity] = RARITY_CONFIG[rarity].probability * this.config.rarityMultiplier[rarity];
      total += adjusted[rarity];
    });

    (Object.keys(RARITY_CONFIG) as RarityType[]).forEach(rarity => {
      adjusted[rarity] = adjusted[rarity] / total;
    });

    return adjusted;
  }

  toJSON() {
    return {
      type: this.type,
      name: this.config.name,
      icon: this.config.icon,
      cost: this.config.cost,
      dropCount: this.config.dropCount
    };
  }
}