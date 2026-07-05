export const RARITY_CONFIG = {
  COMMON: {
    name: '普通',
    color: '#9CA3AF',
    probability: 0.55,
    glowColor: '#9CA3AF'
  },
  UNCOMMON: {
    name: '优秀',
    color: '#10B981',
    probability: 0.25,
    glowColor: '#10B981'
  },
  RARE: {
    name: '稀有',
    color: '#3B82F6',
    probability: 0.15,
    glowColor: '#3B82F6'
  },
  EPIC: {
    name: '史诗',
    color: '#8B5CF6',
    probability: 0.04,
    glowColor: '#8B5CF6'
  },
  LEGENDARY: {
    name: '传说',
    color: '#F59E0B',
    probability: 0.01,
    glowColor: '#F59E0B'
  }
}

export const CONTAINER_TYPES = {
  WOODEN_BOX: {
    name: '木箱',
    icon: '📦',
    cost: 10,
    dropCount: 3,
    rarityMultiplier: {
      COMMON: 1.2,
      UNCOMMON: 1.0,
      RARE: 0.8,
      EPIC: 0.5,
      LEGENDARY: 0.3
    }
  },
  IRON_CHEST: {
    name: '铁箱',
    icon: '🗄️',
    cost: 50,
    dropCount: 5,
    rarityMultiplier: {
      COMMON: 0.8,
      UNCOMMON: 1.0,
      RARE: 1.2,
      EPIC: 1.0,
      LEGENDARY: 0.5
    }
  },
  GOLDEN_CASE: {
    name: '金箱',
    icon: '✨',
    cost: 200,
    dropCount: 7,
    rarityMultiplier: {
      COMMON: 0.5,
      UNCOMMON: 0.8,
      RARE: 1.0,
      EPIC: 1.5,
      LEGENDARY: 2.0
    }
  },
  MYTHIC_ORB: {
    name: '神话宝珠',
    icon: '💎',
    cost: 1000,
    dropCount: 1,
    rarityMultiplier: {
      COMMON: 0,
      UNCOMMON: 0,
      RARE: 0.3,
      EPIC: 0.4,
      LEGENDARY: 0.3
    }
  }
}

export const ITEM_TYPES = {
  WEAPON: '武器',
  ARMOR: '护甲',
  ACCESSORY: '饰品',
  CONSUMABLE: '消耗品',
  MATERIAL: '材料'
}

export const WEAPONS = [
  { id: 'sword_1', name: '铁剑', type: 'WEAPON', rarity: 'COMMON', damage: 10, icon: '🗡️' },
  { id: 'sword_2', name: '精钢剑', type: 'WEAPON', rarity: 'UNCOMMON', damage: 18, icon: '⚔️' },
  { id: 'sword_3', name: '烈焰之刃', type: 'WEAPON', rarity: 'RARE', damage: 30, icon: '🔥' },
  { id: 'sword_4', name: '暗影剑', type: 'WEAPON', rarity: 'EPIC', damage: 50, icon: '🌑' },
  { id: 'sword_5', name: '神圣裁决', type: 'WEAPON', rarity: 'LEGENDARY', damage: 100, icon: '⚡' },
  { id: 'bow_1', name: '木弓', type: 'WEAPON', rarity: 'COMMON', damage: 8, icon: '🏹' },
  { id: 'bow_2', name: '猎弓', type: 'WEAPON', rarity: 'UNCOMMON', damage: 15, icon: '🎯' },
  { id: 'bow_3', name: '风暴之弓', type: 'WEAPON', rarity: 'RARE', damage: 28, icon: '🌪️' },
  { id: 'staff_1', name: '橡木法杖', type: 'WEAPON', rarity: 'COMMON', damage: 12, icon: '🪄' },
  { id: 'staff_2', name: '元素法杖', type: 'WEAPON', rarity: 'RARE', damage: 35, icon: '🔮' },
  { id: 'staff_3', name: '时间权杖', type: 'WEAPON', rarity: 'LEGENDARY', damage: 120, icon: '⏳' }
]

export const ARMORS = [
  { id: 'armor_1', name: '布甲', type: 'ARMOR', rarity: 'COMMON', defense: 5, icon: '👕' },
  { id: 'armor_2', name: '皮甲', type: 'ARMOR', rarity: 'UNCOMMON', defense: 12, icon: '🥋' },
  { id: 'armor_3', name: '锁子甲', type: 'ARMOR', rarity: 'RARE', defense: 25, icon: '🛡️' },
  { id: 'armor_4', name: '板甲', type: 'ARMOR', rarity: 'EPIC', defense: 45, icon: '🔰' },
  { id: 'armor_5', name: '龙鳞甲', type: 'ARMOR', rarity: 'LEGENDARY', defense: 100, icon: '🐉' },
  { id: 'helmet_1', name: '铁盔', type: 'ARMOR', rarity: 'COMMON', defense: 3, icon: '⛑️' },
  { id: 'helmet_2', name: '骑士头盔', type: 'ARMOR', rarity: 'RARE', defense: 18, icon: '🪖' }
]

export const ACCESSORIES = [
  { id: 'ring_1', name: '铜戒指', type: 'ACCESSORY', rarity: 'COMMON', bonus: '+5%金币', icon: '💍' },
  { id: 'ring_2', name: '银戒指', type: 'ACCESSORY', rarity: 'UNCOMMON', bonus: '+10%经验', icon: '🤍' },
  { id: 'ring_3', name: '火焰戒指', type: 'ACCESSORY', rarity: 'RARE', bonus: '+15%火伤', icon: '🔥' },
  { id: 'ring_4', name: '永恒戒指', type: 'ACCESSORY', rarity: 'LEGENDARY', bonus: '+50%全属性', icon: '💫' },
  { id: 'amulet_1', name: '幸运项链', type: 'ACCESSORY', rarity: 'RARE', bonus: '+20%掉率', icon: '📿' },
  { id: 'amulet_2', name: '生命护符', type: 'ACCESSORY', rarity: 'EPIC', bonus: '+30%生命', icon: '❤️' }
]

export const CONSUMABLES = [
  { id: 'potion_1', name: '小型治疗药', type: 'CONSUMABLE', rarity: 'COMMON', effect: '回复30HP', icon: '🧪' },
  { id: 'potion_2', name: '大型治疗药', type: 'CONSUMABLE', rarity: 'UNCOMMON', effect: '回复100HP', icon: '🍷' },
  { id: 'potion_3', name: '力量药水', type: 'CONSUMABLE', rarity: 'RARE', effect: '攻击+20', icon: '💪' },
  { id: 'scroll_1', name: '传送卷轴', type: 'CONSUMABLE', rarity: 'UNCOMMON', effect: '传送至城镇', icon: '📜' }
]

export const MATERIALS = [
  { id: 'mat_1', name: '铁矿石', type: 'MATERIAL', rarity: 'COMMON', icon: '⚙️' },
  { id: 'mat_2', name: '精金锭', type: 'MATERIAL', rarity: 'RARE', icon: '✨' },
  { id: 'mat_3', name: '龙鳞', type: 'MATERIAL', rarity: 'EPIC', icon: '🐲' },
  { id: 'mat_4', name: '神水晶', type: 'MATERIAL', rarity: 'LEGENDARY', icon: '💎' }
]

export const ALL_ITEMS = [
  ...WEAPONS,
  ...ARMORS,
  ...ACCESSORIES,
  ...CONSUMABLES,
  ...MATERIALS
]