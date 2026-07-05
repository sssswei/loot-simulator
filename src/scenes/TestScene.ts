import { Container, ContainerType } from '../core/Container';
import { LootSystem } from '../core/LootSystem';
import { RewardEffect } from '../effects/RewardEffect';
import { CONTAINER_TYPES } from '../config/config';

export class TestScene {
  private lootSystem: LootSystem;
  private playerCoins: number;

  constructor() {
    this.lootSystem = new LootSystem();
    this.playerCoins = 1000;
  }

  start(): void {
    console.log('\n' + '='.repeat(50));
    console.log('🎮 开箱模拟器 v1.0');
    console.log('='.repeat(50));
    this.showMainMenu();
  }

  private showMainMenu(): void {
    console.log('\n💰 你的金币: ' + this.playerCoins);
    console.log('\n📦 选择要打开的容器:');
    
    let index = 1;
    const containerList: ContainerType[] = [];
    
    (Object.keys(CONTAINER_TYPES) as ContainerType[]).forEach((type) => {
      const container = new Container(type);
      containerList.push(type);
      const cost = container.getCost();
      const available = this.playerCoins >= cost ? '✅' : '❌';
      console.log(`${index}. ${container.getIcon()} ${container.getName()} - ${cost}金币 ${available}`);
      index++;
    });
    
    console.log(`${index}. 📊 查看抽卡统计`);
    console.log(`${index + 1}. 🔄 重置统计`);
    console.log(`${index + 2}. ❌ 退出`);
    
    this.promptChoice(containerList);
  }

  private promptChoice(containerList: ContainerType[]): void {
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    rl.question('\n请输入选项编号: ', (choice: string) => {
      const num = parseInt(choice);
      
      if (num >= 1 && num <= containerList.length) {
        const containerType = containerList[num - 1];
        this.openContainer(containerType);
      } else if (num === containerList.length + 1) {
        this.showStats();
      } else if (num === containerList.length + 2) {
        this.resetStats();
      } else if (num === containerList.length + 3) {
        console.log('👋 再见！');
        rl.close();
        return;
      } else {
        console.log('❌ 无效选项，请重新输入');
      }
      
      rl.close();
      setTimeout(() => this.showMainMenu(), 500);
    });
  }

  private openContainer(type: ContainerType): void {
    const container = new Container(type);
    const cost = container.getCost();

    if (this.playerCoins < cost) {
      console.log('❌ 金币不足！');
      return;
    }

    this.playerCoins -= cost;
    console.log(`\n🔓 正在打开 ${container.getIcon()} ${container.getName()}...`);
    
    RewardEffect.playOpenEffect();
    
    setTimeout(() => {
      const result = this.lootSystem.openContainer(container);
      
      if (result.hasLegendary) {
        RewardEffect.playLegendaryFanfare();
      } else if (result.hasEpic) {
        RewardEffect.playEpicEffect();
      }
      
      result.items.forEach((item, index) => {
        RewardEffect.playItemReveal(item, index);
      });
      
      setTimeout(() => {
        RewardEffect.playSummary(result);
      }, result.items.length * 200 + 1000);
    }, 800);
  }

  private showStats(): void {
    const stats = this.lootSystem.getSessionStats();
    console.log('\n' + '='.repeat(40));
    console.log('📊 抽卡统计');
    console.log('='.repeat(40));
    console.log(`   开箱次数: ${stats.pulls}`);
    console.log(`   史诗保底进度: ${stats.pityCounter}/10`);
    console.log(`   传说保底进度: ${stats.legendaryPity}/50`);
    console.log('='.repeat(40));
  }

  private resetStats(): void {
    this.lootSystem.resetSession();
    this.playerCoins = 1000;
    console.log('🔄 已重置统计和金币！');
  }
}

const scene = new TestScene();
scene.start();