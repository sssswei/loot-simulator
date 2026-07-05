const RARITY_CONFIG = {
    COMMON: { name: '普通', color: '#9CA3AF', probability: 0.55, searchTime: 1000 },
    UNCOMMON: { name: '优秀', color: '#10B981', probability: 0.25, searchTime: 1500 },
    RARE: { name: '稀有', color: '#3B82F6', probability: 0.15, searchTime: 2500 },
    EPIC: { name: '史诗', color: '#8B5CF6', probability: 0.04, searchTime: 4000 },
    LEGENDARY: { name: '传说', color: '#F59E0B', probability: 0.01, searchTime: 6000 }
};

const RARITY_ORDER = ['COMMON', 'UNCOMMON', 'RARE', 'EPIC', 'LEGENDARY'];

const CONTAINER_TYPES = {
    WOODEN_BOX: { name: '木箱', icon: '📦', rows: 3, cols: 3, maxItems: 4 },
    IRON_CHEST: { name: '铁箱', icon: '🗄️', rows: 4, cols: 4, maxItems: 6 },
    GOLDEN_CASE: { name: '金箱', icon: '✨', rows: 5, cols: 5, maxItems: 8 }
};

const ALL_ITEMS = [
    { id: 'pistol', name: '手枪', type: 'WEAPON', rarity: 'COMMON', damage: 25, icon: '🔫', width: 1, height: 2 },
    { id: 'rifle', name: '步枪', type: 'WEAPON', rarity: 'RARE', damage: 45, icon: '🔫', width: 1, height: 3 },
    { id: 'sniper', name: '狙击枪', type: 'WEAPON', rarity: 'EPIC', damage: 80, icon: '🎯', width: 1, height: 4 },
    { id: 'shotgun', name: '霰弹枪', type: 'WEAPON', rarity: 'UNCOMMON', damage: 60, icon: '🔫', width: 1, height: 2 },
    { id: 'sword', name: '近战武器', type: 'WEAPON', rarity: 'COMMON', damage: 15, icon: '🗡️', width: 1, height: 2 },
    { id: 'knife', name: '匕首', type: 'WEAPON', rarity: 'COMMON', damage: 10, icon: '🔪', width: 1, height: 1 },
    { id: 'grenade', name: '手雷', type: 'WEAPON', rarity: 'UNCOMMON', damage: 40, icon: '💣', width: 1, height: 1 },
    { id: 'armor_helmet', name: '头盔', type: 'ARMOR', rarity: 'COMMON', defense: 10, icon: '🪖', width: 1, height: 1 },
    { id: 'armor_vest', name: '防弹背心', type: 'ARMOR', rarity: 'RARE', defense: 30, icon: '🦺', width: 2, height: 2 },
    { id: 'armor_pants', name: '战术裤', type: 'ARMOR', rarity: 'COMMON', defense: 8, icon: '👖', width: 1, height: 2 },
    { id: 'armor_boots', name: '战术靴', type: 'ARMOR', rarity: 'UNCOMMON', defense: 5, icon: '👢', width: 1, height: 1 },
    { id: 'med_kit', name: '医疗包', type: 'CONSUMABLE', rarity: 'RARE', effect: '回复100HP', icon: '🩹', width: 2, height: 2 },
    { id: 'bandage', name: '绷带', type: 'CONSUMABLE', rarity: 'COMMON', effect: '回复30HP', icon: '🩹', width: 1, height: 1 },
    { id: 'energy_drink', name: '能量饮料', type: 'CONSUMABLE', rarity: 'COMMON', effect: '恢复体力', icon: '🥤', width: 1, height: 1 },
    { id: 'ammo_box', name: '弹药箱', type: 'CONSUMABLE', rarity: 'UNCOMMON', effect: '50发子弹', icon: '📦', width: 2, height: 1 },
    { id: 'scope', name: '瞄准镜', type: 'ACCESSORY', rarity: 'RARE', bonus: '+20%精准', icon: '🔍', width: 1, height: 1 },
    { id: 'suppressor', name: '消音器', type: 'ACCESSORY', rarity: 'EPIC', bonus: '无声射击', icon: '🔇', width: 1, height: 1 },
    { id: 'grip', name: '握把', type: 'ACCESSORY', rarity: 'UNCOMMON', bonus: '-10%后坐', icon: '🖐️', width: 1, height: 1 },
    { id: 'magazine', name: '扩容弹匣', type: 'ACCESSORY', rarity: 'RARE', bonus: '+30发子弹', icon: '📥', width: 1, height: 2 },
    { id: 'gold_bar', name: '金条', type: 'MATERIAL', rarity: 'LEGENDARY', icon: '🥇', width: 1, height: 1 },
    { id: 'diamond', name: '钻石', type: 'MATERIAL', rarity: 'LEGENDARY', icon: '💎', width: 1, height: 1 },
    { id: 'cash', name: '现金', type: 'MATERIAL', rarity: 'COMMON', icon: '💵', width: 1, height: 1 },
    { id: 'document', name: '机密文件', type: 'MATERIAL', rarity: 'EPIC', icon: '📄', width: 2, height: 2 },
    { id: 'watch', name: '名表', type: 'MATERIAL', rarity: 'RARE', icon: '⌚', width: 1, height: 1 },
    { id: 'ring', name: '钻戒', type: 'MATERIAL', rarity: 'EPIC', icon: '💍', width: 1, height: 1 },
    { id: 'legendary_sword', name: '圣剑', type: 'WEAPON', rarity: 'LEGENDARY', damage: 150, icon: '⚔️', width: 1, height: 3 },
    { id: 'legendary_armor', name: '龙鳞甲', type: 'ARMOR', rarity: 'LEGENDARY', defense: 80, icon: '🐉', width: 2, height: 3 }
];

class Item {
    constructor(data) {
        this.id = data.id;
        this.instanceId = Date.now() + Math.random();
        this.name = data.name;
        this.type = data.type;
        this.rarity = data.rarity;
        this.icon = data.icon;
        this.width = data.width || 1;
        this.height = data.height || 1;
        this.damage = data.damage;
        this.defense = data.defense;
        this.bonus = data.bonus;
        this.effect = data.effect;
        this.x = 0;
        this.y = 0;
        this.searched = false;
    }

    getRarityName() { return RARITY_CONFIG[this.rarity].name; }
    getRarityColor() { return RARITY_CONFIG[this.rarity].color; }
    getSearchTime() { return RARITY_CONFIG[this.rarity].searchTime; }
    isLegendary() { return this.rarity === 'LEGENDARY'; }
    isEpic() { return this.rarity === 'EPIC'; }

    clone() {
        const copy = new Item(this);
        copy.instanceId = this.instanceId;
        copy.x = this.x;
        copy.y = this.y;
        copy.searched = this.searched;
        return copy;
    }
}

class Container {
    constructor(type) {
        this.type = type;
        this.config = CONTAINER_TYPES[type];
        this.items = [];
        this.grid = [];
        this.initializeGrid();
    }

    getName() { return this.config.name; }
    getIcon() { return this.config.icon; }
    getRows() { return this.config.rows; }
    getCols() { return this.config.cols; }
    getMaxItems() { return this.config.maxItems; }

    initializeGrid() {
        this.grid = [];
        for (let r = 0; r < this.config.rows; r++) {
            this.grid[r] = [];
            for (let c = 0; c < this.config.cols; c++) {
                this.grid[r][c] = null;
            }
        }
    }

    canPlaceItem(item, x, y) {
        if (y + item.height > this.config.rows) return false;
        if (x + item.width > this.config.cols) return false;

        for (let dy = 0; dy < item.height; dy++) {
            for (let dx = 0; dx < item.width; dx++) {
                if (this.grid[y + dy][x + dx] !== null) return false;
            }
        }
        return true;
    }

    placeItem(item) {
        for (let y = 0; y < this.config.rows; y++) {
            for (let x = 0; x < this.config.cols; x++) {
                if (this.canPlaceItem(item, x, y)) {
                    item.x = x;
                    item.y = y;
                    for (let dy = 0; dy < item.height; dy++) {
                        for (let dx = 0; dx < item.width; dx++) {
                            this.grid[y + dy][x + dx] = item;
                        }
                    }
                    this.items.push(item);
                    return true;
                }
            }
        }
        return false;
    }

    getItemAt(x, y) {
        return this.grid[y]?.[x] || null;
    }

    getBestItem() {
        if (this.items.length === 0) return null;
        return this.items.reduce((best, item) => {
            if (!best) return item;
            const bestIndex = RARITY_ORDER.indexOf(best.rarity);
            const itemIndex = RARITY_ORDER.indexOf(item.rarity);
            return itemIndex > bestIndex ? item : best;
        }, null);
    }

    clone() {
        const copy = new Container(this.type);
        copy.items = this.items.map(item => item.clone());
        copy.grid = this.grid.map(row => row.map(cell => {
            if (!cell) return null;
            return copy.items.find(item => item.instanceId === cell.instanceId);
        }));
        return copy;
    }
}

class LootSystem {
    constructor() {
        this.session = { pulls: 0, pityCounter: 0, legendaryPity: 0 };
        this.LEGENDARY_PITY_THRESHOLD = 50;
        this.EPIC_PITY_THRESHOLD = 10;
    }

    rollRarity() {
        const roll = Math.random();
        let cumulative = 0;
        for (const [rarity, config] of Object.entries(RARITY_CONFIG)) {
            cumulative += config.probability;
            if (roll <= cumulative) return rarity;
        }
        return 'COMMON';
    }

    getItemByRarity(targetRarity) {
        const itemsOfRarity = ALL_ITEMS.filter(item => item.rarity === targetRarity);
        if (itemsOfRarity.length === 0) {
            return new Item(ALL_ITEMS[Math.floor(Math.random() * ALL_ITEMS.length)]);
        }
        const randomIndex = Math.floor(Math.random() * itemsOfRarity.length);
        return new Item(itemsOfRarity[randomIndex]);
    }

    generateContainer(containerType) {
        const container = new Container(containerType);
        const itemCount = Math.floor(Math.random() * container.getMaxItems()) + 1;

        for (let i = 0; i < itemCount; i++) {
            const rarity = this.rollRarityWithPity();
            const item = this.getItemByRarity(rarity);

            if (!container.placeItem(item)) {
                break;
            }

            if (rarity === 'LEGENDARY') {
                this.session.legendaryPity = 0;
                this.session.pityCounter = 0;
            } else if (rarity === 'EPIC') {
                this.session.pityCounter = 0;
                this.session.legendaryPity++;
            } else {
                this.session.pityCounter++;
                this.session.legendaryPity++;
            }
        }

        this.session.pulls++;
        return container;
    }

    rollRarityWithPity() {
        const adjusted = { ...RARITY_CONFIG };

        if (this.session.legendaryPity >= this.LEGENDARY_PITY_THRESHOLD) {
            adjusted.LEGENDARY.probability = 1.0;
        } else {
            const progress = this.session.legendaryPity / this.LEGENDARY_PITY_THRESHOLD;
            const bonus = progress * 0.1;
            adjusted.LEGENDARY.probability += bonus;
        }

        if (this.session.pityCounter >= this.EPIC_PITY_THRESHOLD) {
            const bonus = Math.min(0.3, (this.session.pityCounter - this.EPIC_PITY_THRESHOLD) * 0.05);
            adjusted.EPIC.probability += bonus;
        }

        const total = Object.values(adjusted).reduce((sum, config) => sum + config.probability, 0);
        const roll = Math.random() * total;

        let cumulative = 0;
        for (const [rarity, config] of Object.entries(adjusted)) {
            cumulative += config.probability;
            if (roll <= cumulative) return rarity;
        }
        return 'COMMON';
    }

    getSessionStats() { return { ...this.session }; }
    resetSession() { this.session = { pulls: 0, pityCounter: 0, legendaryPity: 0 }; }
}

class Game {
    constructor() {
        this.lootSystem = new LootSystem();
        this.currentContainer = null;
        this.selectedContainerType = 'WOODEN_BOX';
        this.isSearching = false;
        this.isOpening = false;
        this.isViewingHistory = false;
        this.currentSearchingItem = null;
        this.cellSize = 64;
        this.gap = 4;
        this.history = [];
        this.currentHistoryIndex = -1;
        this.animationId = null;

        this.initUI();
    }

    initUI() {
        this.pullsElement = document.getElementById('pulls');
        this.containerGrid = document.getElementById('containerGrid');
        this.containerSelector = document.getElementById('containerSelector');
        this.searchInfo = document.getElementById('searchInfo');
        this.resultArea = document.getElementById('resultArea');
        this.historyStats = document.getElementById('historyStats');
        this.historyList = document.getElementById('historyList');
        this.historyToggle = document.getElementById('historyToggle');
        this.historyPanel = document.getElementById('historyPanel');
        this.historyCount = document.getElementById('historyCount');
        this.closeHistory = document.getElementById('closeHistory');
        this.legendaryOverlay = document.getElementById('legendaryOverlay');
        this.containers = document.querySelectorAll('.container-card');

        this.containers.forEach(card => {
            card.addEventListener('click', () => this.selectAndOpenContainer(card));
        });

        this.historyToggle.addEventListener('click', () => this.toggleHistoryPanel());
        this.closeHistory.addEventListener('click', () => this.closeHistoryPanel());

        this.updateUI();
        this.updateHistory();
    }

    selectAndOpenContainer(card) {
        if (this.isOpening || this.isSearching) return;

        const type = card.dataset.type;

        this.containers.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.selectedContainerType = type;

        this.openContainer();
    }

    openContainer() {
        if (this.isOpening || this.isSearching) return;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }

        this.isOpening = true;
        this.isViewingHistory = false;
        this.currentSearchingItem = null;
        this.containerSelector.style.pointerEvents = 'none';
        this.containers.forEach(c => c.classList.add('disabled'));

        this.currentContainer = this.lootSystem.generateContainer(this.selectedContainerType);

        this.renderContainerGrid();
        this.resultArea.classList.remove('show');
        this.legendaryOverlay.classList.remove('show');
        this.searchInfo.textContent = '';

        this.updateUI();

        if (this.currentContainer.items.length > 0) {
            this.startAutoSearch();
        }
    }

    startAutoSearch() {
        const nextItem = this.currentContainer.items.find(item => !item.searched);
        if (nextItem) {
            this.searchItem(nextItem);
        }
    }

    checkAllSearched() {
        if (!this.currentContainer) return;
        const allSearched = this.currentContainer.items.every(item => item.searched);
        if (allSearched) {
            this.isOpening = false;
            this.isViewingHistory = false;
            this.containerSelector.style.pointerEvents = 'auto';
            this.containers.forEach(c => c.classList.remove('disabled'));
            this.addToHistory(this.currentContainer);
        }
    }

    renderContainerGrid() {
        const container = this.currentContainer;
        this.containerGrid.innerHTML = '';

        const cols = container.getCols();
        const rows = container.getRows();
        const cellSize = this.cellSize;
        const gap = this.gap;

        const gridWidth = cols * cellSize + (cols - 1) * gap;
        const gridHeight = rows * cellSize + (rows - 1) * gap;

        this.containerGrid.style.position = 'relative';
        this.containerGrid.style.width = gridWidth + 'px';
        this.containerGrid.style.height = gridHeight + 'px';
        this.containerGrid.style.background = 'rgba(0, 0, 0, 0.3)';
        this.containerGrid.style.borderRadius = '15px';
        this.containerGrid.style.border = '2px solid rgba(255, 255, 255, 0.15)';

        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                const cell = document.createElement('div');
                cell.className = 'grid-cell empty';
                cell.style.position = 'absolute';
                cell.style.left = x * (cellSize + gap) + 'px';
                cell.style.top = y * (cellSize + gap) + 'px';
                cell.style.width = cellSize + 'px';
                cell.style.height = cellSize + 'px';
                this.containerGrid.appendChild(cell);
            }
        }

        container.items.forEach(item => {
            const itemDiv = document.createElement('div');

            if (this.isViewingHistory) {
                itemDiv.className = `item-overlay ${item.rarity.toLowerCase()} searched`;
                itemDiv.textContent = item.icon;
                itemDiv.title = `${item.name} (${item.getRarityName()})`;
                itemDiv.style.cursor = 'pointer';
                itemDiv.addEventListener('click', () => this.showItemDetail(item));
            } else {
                if (item.searched) {
                    itemDiv.className = `item-overlay ${item.rarity.toLowerCase()} searched`;
                    itemDiv.textContent = item.icon;
                    itemDiv.style.cursor = 'pointer';
                    itemDiv.addEventListener('click', () => this.showItemDetail(item));
                } else if (this.currentSearchingItem && this.currentSearchingItem.instanceId === item.instanceId) {
                    itemDiv.className = `item-overlay loading`;
                    itemDiv.innerHTML = `<div class="loading-spinner"></div>`;
                } else {
                    itemDiv.className = `item-overlay unsearched`;
                }
                itemDiv.title = item.searched ? `${item.name} (${item.getRarityName()})` : '???';
            }

            itemDiv.style.position = 'absolute';
            itemDiv.style.left = item.x * (cellSize + gap) + 'px';
            itemDiv.style.top = item.y * (cellSize + gap) + 'px';
            itemDiv.style.width = (item.width * cellSize + (item.width - 1) * gap) + 'px';
            itemDiv.style.height = (item.height * cellSize + (item.height - 1) * gap) + 'px';

            this.containerGrid.appendChild(itemDiv);
        });
    }

    showItemDetail(item) {
        this.resultArea.classList.add('show');
        const resultDiv = document.getElementById('itemResult');
        resultDiv.innerHTML = `
            <div class="item-card large ${item.rarity.toLowerCase()}">
                <div class="item-icon">${item.icon}</div>
                <div class="item-name" style="color: ${item.getRarityColor()}">${item.name}</div>
                <div class="item-rarity">${item.getRarityName()}</div>
                <div class="item-desc">
                    ${item.damage ? `<span>⚔️ ${item.damage}</span>` : ''}
                    ${item.defense ? `<span>🛡️ ${item.defense}</span>` : ''}
                    ${item.bonus ? `<span>✨ ${item.bonus}</span>` : ''}
                    ${item.effect ? `<span>🧪 ${item.effect}</span>` : ''}
                </div>
                <div class="item-size">尺寸: ${item.width}×${item.height}</div>
            </div>
        `;
    }

    searchItem(item) {
        if (this.isSearching || item.searched) return;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }

        this.isSearching = true;
        this.currentSearchingItem = item;
        this.renderContainerGrid();
        const searchTime = item.getSearchTime();
        this.searchInfo.textContent = `搜索中...`;

        const startTime = Date.now();

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / searchTime, 1);

            if (progress < 1) {
                this.animationId = requestAnimationFrame(animate);
            } else {
                this.animationId = null;
                this.completeSearch(item);
            }
        };

        this.animationId = requestAnimationFrame(animate);
    }

    completeSearch(item) {
        item.searched = true;
        this.currentSearchingItem = null;

        if (item.isLegendary()) {
            this.showLegendaryOverlay();
            setTimeout(() => this.hideLegendaryOverlay(), 2500);
        }

        this.renderContainerGrid();
        this.showItemResult(item);

        this.searchInfo.textContent = `发现: ${item.icon} ${item.name} (${item.getRarityName()})`;

        setTimeout(() => {
            this.searchInfo.textContent = '';
        }, 2500);

        this.isSearching = false;
        this.updateHistoryItem(this.currentHistoryIndex);

        const nextItem = this.currentContainer.items.find(i => !i.searched);
        if (nextItem) {
            setTimeout(() => this.startAutoSearch(), 300);
        } else {
            this.checkAllSearched();
        }
    }

    showItemResult(item) {
        this.resultArea.classList.add('show');
        const resultDiv = document.getElementById('itemResult');
        resultDiv.innerHTML = `
            <div class="item-card large ${item.rarity.toLowerCase()}">
                <div class="item-icon">${item.icon}</div>
                <div class="item-name" style="color: ${item.getRarityColor()}">${item.name}</div>
                <div class="item-rarity">${item.getRarityName()}</div>
                <div class="item-desc">
                    ${item.damage ? `<span>⚔️ ${item.damage}</span>` : ''}
                    ${item.defense ? `<span>🛡️ ${item.defense}</span>` : ''}
                    ${item.bonus ? `<span>✨ ${item.bonus}</span>` : ''}
                    ${item.effect ? `<span>🧪 ${item.effect}</span>` : ''}
                </div>
                <div class="item-size">尺寸: ${item.width}×${item.height}</div>
            </div>
        `;
    }

    addToHistory(container) {
        const record = {
            pullNumber: this.lootSystem.getSessionStats().pulls,
            containerType: container.getName(),
            containerIcon: container.getIcon(),
            containerData: container.clone(),
            items: container.items.map(item => ({
                icon: item.icon,
                name: item.name,
                rarity: item.rarity,
                rarityName: item.getRarityName(),
                color: item.getRarityColor(),
                searched: item.searched
            })),
            bestItem: container.getBestItem()
        };
        this.history.unshift(record);
        this.currentHistoryIndex = 0;
        if (this.history.length > 50) {
            this.history.pop();
        }
        this.updateHistory();
    }

    updateHistoryItem(index) {
        if (index < 0 || index >= this.history.length) return;
        const record = this.history[index];
        const container = record.containerData;

        record.items = container.items.map(item => ({
            icon: item.icon,
            name: item.name,
            rarity: item.rarity,
            rarityName: item.getRarityName(),
            color: item.getRarityColor(),
            searched: item.searched
        }));
        record.bestItem = container.getBestItem();
        this.updateHistory();
    }

    toggleHistoryPanel() {
        if (this.historyPanel.classList.contains('show')) {
            this.closeHistoryPanel();
        } else {
            this.historyPanel.classList.add('show');
            this.historyToggle.classList.add('active');
        }
    }

    closeHistoryPanel() {
        this.historyPanel.classList.remove('show');
        this.historyToggle.classList.remove('active');
    }

    updateHistory() {
        const stats = this.calculateStats();
        this.historyCount.textContent = this.history.length;

        this.historyStats.innerHTML = `
            <div class="stat-row">
                <span class="stat-item">总计: <strong>${stats.total}</strong> 件</span>
                <span class="stat-item common">普通: ${stats.common}</span>
                <span class="stat-item uncommon">优秀: ${stats.uncommon}</span>
                <span class="stat-item rare">稀有: ${stats.rare}</span>
                <span class="stat-item epic">史诗: ${stats.epic}</span>
                <span class="stat-item legendary">传说: ${stats.legendary}</span>
            </div>
        `;

        this.historyList.innerHTML = '';
        this.history.forEach((record, index) => {
            const entry = document.createElement('div');
            entry.className = 'history-entry';
            if (index === this.currentHistoryIndex) {
                entry.classList.add('current');
            }

            const bestItem = record.bestItem;
            const bestItemHtml = bestItem
                ? `<span class="best-item" style="color: ${bestItem.getRarityColor()}">${bestItem.icon} ${bestItem.name}</span>`
                : '<span class="best-item">-</span>';

            entry.innerHTML = `
                <div class="history-header">
                    <span class="history-num">#${record.pullNumber}</span>
                    <span class="history-container">${record.containerIcon} ${record.containerType}</span>
                    <span class="history-count">${record.items.length}件</span>
                    ${bestItemHtml}
                </div>
                <div class="history-items">
                    ${record.items.map(item =>
                        `<span class="history-item ${item.rarity.toLowerCase()}" title="${item.name} (${item.rarityName})">${item.icon}</span>`
                    ).join('')}
                </div>
            `;

            entry.addEventListener('click', () => this.viewHistoryEntry(index));
            this.historyList.appendChild(entry);
        });
    }

    viewHistoryEntry(index) {
        const record = this.history[index];
        if (!record) return;

        this.currentHistoryIndex = index;
        this.currentContainer = record.containerData;
        this.isOpening = false;
        this.isSearching = false;
        this.currentSearchingItem = null;
        this.isViewingHistory = true;
        this.containerSelector.style.pointerEvents = 'auto';
        this.containers.forEach(c => c.classList.remove('disabled'));

        this.renderContainerGrid();
        this.updateHistory();

        this.closeHistoryPanel();
    }

    calculateStats() {
        const stats = { total: 0, common: 0, uncommon: 0, rare: 0, epic: 0, legendary: 0 };
        this.history.forEach(record => {
            record.items.forEach(item => {
                stats.total++;
                stats[item.rarity.toLowerCase()]++;
            });
        });
        return stats;
    }

    updateUI() {
        const stats = this.lootSystem.getSessionStats();
        this.pullsElement.textContent = stats.pulls;
    }

    showLegendaryOverlay() {
        this.legendaryOverlay.classList.add('show');
    }

    hideLegendaryOverlay() {
        this.legendaryOverlay.classList.remove('show');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Game();
});