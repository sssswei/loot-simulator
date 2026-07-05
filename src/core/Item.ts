import { RARITY_CONFIG, ITEM_TYPES } from '../config/config';

export type RarityType = keyof typeof RARITY_CONFIG;
export type ItemType = keyof typeof ITEM_TYPES;

export interface ItemData {
  id: string;
  name: string;
  type: ItemType;
  rarity: RarityType;
  icon: string;
  damage?: number;
  defense?: number;
  bonus?: string;
  effect?: string;
}

export class Item {
  public id: string;
  public name: string;
  public type: ItemType;
  public rarity: RarityType;
  public icon: string;
  public damage?: number;
  public defense?: number;
  public bonus?: string;
  public effect?: string;

  constructor(data: ItemData) {
    this.id = data.id;
    this.name = data.name;
    this.type = data.type;
    this.rarity = data.rarity;
    this.icon = data.icon;
    this.damage = data.damage;
    this.defense = data.defense;
    this.bonus = data.bonus;
    this.effect = data.effect;
  }

  getRarityName(): string {
    return RARITY_CONFIG[this.rarity].name;
  }

  getRarityColor(): string {
    return RARITY_CONFIG[this.rarity].color;
  }

  getGlowColor(): string {
    return RARITY_CONFIG[this.rarity].glowColor;
  }

  getTypeLabel(): string {
    return ITEM_TYPES[this.type];
  }

  isLegendary(): boolean {
    return this.rarity === 'LEGENDARY';
  }

  isEpic(): boolean {
    return this.rarity === 'EPIC';
  }

  getDescription(): string {
    const parts: string[] = [];
    if (this.damage) parts.push(`伤害: ${this.damage}`);
    if (this.defense) parts.push(`防御: ${this.defense}`);
    if (this.bonus) parts.push(this.bonus);
    if (this.effect) parts.push(this.effect);
    return parts.join(' | ');
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      type: this.type,
      rarity: this.rarity,
      icon: this.icon,
      damage: this.damage,
      defense: this.defense,
      bonus: this.bonus,
      effect: this.effect
    };
  }
}