import { Item } from '../core/Item';

export interface EffectConfig {
  duration: number;
  scale: number;
  delay: number;
}

export class RewardEffect {
  private static readonly RARITY_EFFECTS: Record<string, EffectConfig> = {
    COMMON: { duration: 300, scale: 1.0, delay: 0 },
    UNCOMMON: { duration: 500, scale: 1.2, delay: 50 },
    RARE: { duration: 700, scale: 1.5, delay: 100 },
    EPIC: { duration: 1000, scale: 2.0, delay: 150 },
    LEGENDARY: { duration: 1500, scale: 2.5, delay: 200 }
  };

  static playOpenEffect(): void {
    console.log('🎬 Container opening animation...');
  }

  static playItemReveal(item: Item, index: number): void {
    const config = this.RARITY_EFFECTS[item.rarity];
    
    setTimeout(() => {
      console.log(`\n${'='.repeat(30)}`);
      console.log(`✨ ${item.icon} ${item.name}`);
      console.log(`   ${item.getRarityName()} | ${item.getTypeLabel()}`);
      
      if (item.damage) console.log(`   ⚔️ 伤害: ${item.damage}`);
      if (item.defense) console.log(`   🛡️ 防御: ${item.defense}`);
      if (item.bonus) console.log(`   ✨ ${item.bonus}`);
      if (item.effect) console.log(`   🧪 ${item.effect}`);
      
      console.log(`   颜色: ${item.getRarityColor()}`);
      console.log('='.repeat(30));
      
      this.playRarityEffect(item);
    }, config.delay + index * 200);
  }

  static playRarityEffect(item: Item): void {
    const effects: Record<string, string[]> = {
      COMMON: ['💨', '普通品质'],
      UNCOMMON: ['🌿', '✨ 优秀品质！'],
      RARE: ['💎', '🌟 稀有品质！'],
      EPIC: ['🌀', '💫 史诗品质！'],
      LEGENDARY: ['🔥', '👑 传说品质！', '🎉 恭喜获得神器！']
    };

    const effectList = effects[item.rarity] || effects.COMMON;
    effectList.forEach((effect, i) => {
      setTimeout(() => {
        console.log(effect);
      }, i * 300);
    });
  }

  static playLegendaryFanfare(): void {
    console.log('\n');
    console.log('🎵🎵🎵🎵🎵🎵🎵🎵🎵🎵🎵🎵');
    console.log('🎵  🌟 传 说 降 临 ！ 🌟  🎵');
    console.log('🎵🎵🎵🎵🎵🎵🎵🎵🎵🎵🎵🎵');
    console.log('\n');
  }

  static playEpicEffect(): void {
    console.log('\n');
    console.log('✨✨✨✨✨✨');
    console.log('   史诗获得！');
    console.log('✨✨✨✨✨✨');
    console.log('\n');
  }

  static playSummary(result: { items: Item[], totalValue: number, hasLegendary: boolean, hasEpic: boolean }): void {
    const total = result.items.length;
    const legendaryCount = result.items.filter(i => i.isLegendary()).length;
    const epicCount = result.items.filter(i => i.isEpic()).length;

    console.log('\n' + '='.repeat(40));
    console.log(`📊 本次开箱结果:`);
    console.log(`   物品总数: ${total}`);
    console.log(`   传说物品: ${legendaryCount}`);
    console.log(`   史诗物品: ${epicCount}`);
    console.log(`   总价值: ${result.totalValue}`);
    console.log('='.repeat(40) + '\n');
  }
}