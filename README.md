# 🎁 摸奖大作战 — 开箱模拟器 PWA

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-5.4-blue.svg" alt="TypeScript">
  <img src="https://img.shields.io/badge/PWA-Ready-purple.svg" alt="PWA">
  <img src="https://img.shields.io/badge/Service_Worker-✓-green.svg" alt="Service Worker">
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License">
</p>

## 📖 项目简介

**摸奖大作战** 是一款沉浸式开箱模拟器，模拟了游戏中开箱/抽卡的完整体验。支持多种容器类型、完整保底机制、掉落记录统计、传说特效动画。

> 🎯 **核心体验**：还原游戏中最让人心跳加速的开箱时刻——从木箱到神话宝珠，从普通到传说，每一次开箱都是未知的惊喜。

## 🎮 功能特性

### 四种容器
| 容器 | 图标 | 容量 | 掉落数 | 特点 |
|------|------|------|--------|------|
| 📦 木箱 | 基础 | 3×3 | 3 件 | 高概率普通/优秀 |
| 🗄️ 铁箱 | 进阶 | 4×4 | 5 件 | 概率均衡 |
| ✨ 金箱 | 稀有 | 5×5 | 7 件 | 高概率稀有/史诗 |
| 💎 神话宝珠 | 顶级 | 1×1 | 1 件 | 必出稀有以上 |

### 物品系统
| 稀有度 | 颜色 | 概率 | 类型示例 |
|--------|------|------|----------|
| ⚪ 普通 | 灰色 | 55% | 铁剑、布甲、铜戒指 |
| 🟢 优秀 | 绿色 | 25% | 精钢剑、皮甲 |
| 🔵 稀有 | 蓝色 | 15% | 烈焰之刃、元素法杖 |
| 🟣 史诗 | 紫色 | 4% | 暗影剑、板甲 |
| 🟠 传说 | 金色 | 1% | 神圣裁决、龙鳞甲、时间权杖 |

### 保底机制
- **传说保底**：50 抽必出传说（进度可视化）
- **史诗保底**：10 抽起概率递增
- **自适应概率**：越接近保底，高稀有度概率越高

### 特色功能
- 📊 **开箱统计**：累计开箱数、传说计数、史诗计数
- 📋 **历史记录**：完整开箱记录面板，支持回顾
- 🎉 **传说特效**：获得传说物品时全屏金色动画
- 📱 **PWA 支持**：可安装到手机桌面，离线也能玩

## 🏗️ 技术架构

```
搜索/
├── index.html             # 主页面
├── style.css              # UI 样式
├── script.js              # 原生 JS 业务逻辑
├── sw.js                  # Service Worker（离线缓存）
├── manifest.json          # PWA 应用清单
├── pages/                 # 多页面（预留）
└── src/
    ├── config/
    │   └── config.ts      # 物品/稀有度/容器配置
    ├── core/
    │   ├── Item.ts        # 物品模型
    │   ├── Container.ts   # 容器模型
    │   └── LootSystem.ts  # 核心开箱引擎
    ├── effects/
    │   └── RewardEffect.ts# 传说/史诗特效
    ├── scenes/
    │   └── TestScene.ts   # 测试场景
    └── ui/                # UI 组件（预留 TypeScript 重构）
```

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 编译 TypeScript
npm run build

# 直接在浏览器打开 index.html
# 或使用任意本地服务器
npx serve .
```

## 📸 技术特点

- **TypeScript 核心引擎**：LootSystem 用 TS 编写，类型安全
- **保底系统**：完整的 pity counter 机制，概率自适应调整
- **PWA 全栈支持**：manifest.json + Service Worker 实现离线可用
- **渐进式重构**：核心逻辑 TS 化，UI 层渐进迁移
- **移动端优先**：响应式设计，支持触摸操作

## 🔮 未来方向

- [ ] 完整 TypeScript + React 重写
- [ ] 更多容器类型和物品系列
- [ ] 音效系统（开箱音效）
- [ ] 集换式图鉴系统
- [ ] 排行榜和分享功能

## 📄 License

MIT
