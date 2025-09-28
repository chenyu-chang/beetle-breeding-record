// 甲蟲飼育記錄管理系統
class BeetleBreedingApp {
    constructor() {
        this.beetles = [];
        this.records = [];
        this.currentBeetle = null;
        this.isEditing = false;
        this.editingBeetleId = null;
        
        // 初始化數據
        this.beetleTypes = [
            "獨角仙", "鍬形蟲", "兜蟲", "金龜子", "長戟大兜蟲", 
            "南洋大兜蟲", "毛象大兜蟲", "戰神大兜蟲", "大鍬形蟲", "扁鍬形蟲"
        ];
        
        this.beetleStages = [
            "卵", "L1（一齡幼蟲）", "L2（二齡幼蟲）", "L3（三齡幼蟲）", 
            "前蛹", "蛹", "成蟲", "死亡"
        ];
        
        this.foodTypes = [
            "腐植土", "菌瓶", "木屑", "發酵木屑", "大兜土", "V2土", 
            "廢菌", "產木", "昆蟲果凍", "水果"
        ];
        
        this.recordTypes = {
            larva: ["狀態檢查", "換土", "餵食", "轉齡", "體重測量", "其他"],
            adult: ["羽化", "進食開始", "交配", "產卵", "狀態檢查", "死亡", "其他"]
        };
        
        this.containerSizes = [
            "250cc", "500cc", "1L", "1.5L", "2L", "3L", "4L", "5L以上"
        ];
        
        this.init();
    }
    
    init() {
        this.loadData();
        this.initializeUI();
        this.bindEvents();
        this.showPage('home');
        this.updateStatistics();
    }
    
    // 數據管理
    loadData() {
        const beetlesData = localStorage.getItem('beetles');
        const recordsData = localStorage.getItem('records');
        
        if (beetlesData) {
            this.beetles = JSON.parse(beetlesData);
        }
        
        if (recordsData) {
            this.records = JSON.parse(recordsData);
        }
    }
    
    saveData() {
        localStorage.setItem('beetles', JSON.stringify(this.beetles));
        localStorage.setItem('records', JSON.stringify(this.records));
    }
    
    // UI 初始化
    initializeUI() {
        this.populateSelects();
        this.setDefaultDate();
    }
    
    populateSelects() {
        // 填充甲蟲種類選單
        const typeSelects = ['beetle-type', 'type-filter'];
        typeSelects.forEach(id => {
            const select = document.getElementById(id);
            if (select) {
                if (id === 'type-filter') {
                    select.innerHTML = '<option value="">所有種類</option>';
                }
                this.beetleTypes.forEach(type => {
                    const option = document.createElement('option');
                    option.value = type;
                    option.textContent = type;
                    select.appendChild(option);
                });
            }
        });
        
        // 填充甲蟲狀態選單
        const stageSelects = ['beetle-stage', 'stage-filter'];
        stageSelects.forEach(id => {
            const select = document.getElementById(id);
            if (select) {
                if (id === 'stage-filter') {
                    select.innerHTML = '<option value="">所有狀態</option>';
                }
                this.beetleStages.forEach(stage => {
                    const option = document.createElement('option');
                    option.value = stage;
                    option.textContent = stage;
                    select.appendChild(option);
                });
            }
        });
        
        // 填充食材類型選單
        const foodSelect = document.getElementById('larva-food');
        if (foodSelect) {
            this.foodTypes.forEach(food => {
                const option = document.createElement('option');
                option.value = food;
                option.textContent = food;
                foodSelect.appendChild(option);
            });
        }
        
        // 填充容器大小選單
        const containerSelect = document.getElementById('larva-container');
        if (containerSelect) {
            this.containerSizes.forEach(size => {
                const option = document.createElement('option');
                option.value = size;
                option.textContent = size;
                containerSelect.appendChild(option);
            });
        }
    }
    
    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        const dateInputs = ['beetle-acquire-date', 'record-date'];
        dateInputs.forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.value = today;
            }
        });
    }
    
    // 事件綁定
    bindEvents() {
        // 導航按鈕
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = e.target.dataset.page;
                this.showPage(page);
            });
        });
        
        // 表單提交
        const beetleForm = document.getElementById('beetle-form');
        if (beetleForm) {
            beetleForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveBeetle();
            });
        }
        
        const recordForm = document.getElementById('record-form');
        if (recordForm) {
            recordForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveRecord();
            });
        }
        
        // 篩選器
        ['type-filter', 'stage-filter', 'search-filter'].forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('change', () => this.filterBeetles());
                element.addEventListener('input', () => this.filterBeetles());
            }
        });
        
        // 記錄類型變更
        const recordTypeSelect = document.getElementById('record-type');
        if (recordTypeSelect) {
            recordTypeSelect.addEventListener('change', () => this.updateRecordFields());
        }
        
        // 確認對話框
        const confirmYes = document.getElementById('confirm-yes');
        const confirmNo = document.getElementById('confirm-no');
        
        if (confirmYes) {
            confirmYes.addEventListener('click', () => this.executeConfirmAction());
        }
        
        if (confirmNo) {
            confirmNo.addEventListener('click', () => this.hideConfirmModal());
        }
    }
    
    // 頁面導航
    showPage(pageId) {
        // 隱藏所有頁面
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // 更新導航按鈕狀態
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // 顯示目標頁面
        const targetPage = document.getElementById(`${pageId}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        // 更新導航按鈕
        const activeBtn = document.querySelector(`[data-page="${pageId}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        // 頁面特定初始化
        switch (pageId) {
            case 'home':
                this.updateStatistics();
                this.loadRecentRecords();
                break;
            case 'beetles':
                this.loadBeetles();
                break;
            case 'add-beetle':
                this.resetBeetleForm();
                break;
            case 'statistics':
                this.loadStatistics();
                break;
            case 'records':
                this.loadBeetleRecords();
                break;
            case 'add-record':
                this.resetRecordForm();
                break;
        }
    }
    
    // 統計更新
    updateStatistics() {
        const totalBeetles = this.beetles.length;
        const larvaCount = this.beetles.filter(b => this.isLarva(b.stage)).length;
        const adultCount = this.beetles.filter(b => b.stage === '成蟲').length;
        
        document.getElementById('total-beetles').textContent = totalBeetles;
        document.getElementById('larva-count').textContent = larvaCount;
        document.getElementById('adult-count').textContent = adultCount;
    }
    
    isLarva(stage) {
        return ['L1（一齡幼蟲）', 'L2（二齡幼蟲）', 'L3（三齡幼蟲）'].includes(stage);
    }
    
    // 最近記錄載入
    loadRecentRecords() {
        const container = document.getElementById('recent-records-list');
        if (!container) return;
        
        const recentRecords = this.records
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);
        
        if (recentRecords.length === 0) {
            container.innerHTML = '<div class="empty-state">暫無記錄</div>';
            return;
        }
        
        container.innerHTML = recentRecords.map(record => {
            const beetle = this.beetles.find(b => b.id === record.beetleId);
            const beetleName = beetle ? `${beetle.number} (${beetle.type})` : '未知甲蟲';
            
            return `
                <div class="record-item">
                    <div class="record-info">
                        <div class="record-beetle">${beetleName}</div>
                        <div class="record-type">${record.type}</div>
                    </div>
                    <div class="record-date">${this.formatDate(record.date)}</div>
                </div>
            `;
        }).join('');
    }
    
    // 甲蟲管理
    loadBeetles() {
        this.filterBeetles();
    }
    
    filterBeetles() {
        const typeFilter = document.getElementById('type-filter').value;
        const stageFilter = document.getElementById('stage-filter').value;
        const searchFilter = document.getElementById('search-filter').value.toLowerCase();
        
        let filteredBeetles = this.beetles;
        
        if (typeFilter) {
            filteredBeetles = filteredBeetles.filter(b => b.type === typeFilter);
        }
        
        if (stageFilter) {
            filteredBeetles = filteredBeetles.filter(b => b.stage === stageFilter);
        }
        
        if (searchFilter) {
            filteredBeetles = filteredBeetles.filter(b => 
                b.number.toLowerCase().includes(searchFilter) || 
                (b.notes && b.notes.toLowerCase().includes(searchFilter))
            );
        }
        
        this.renderBeetles(filteredBeetles);
    }
    
    renderBeetles(beetles) {
        const container = document.getElementById('beetles-list');
        if (!container) return;
        
        if (beetles.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🪲</div><p>暫無甲蟲記錄</p></div>';
            return;
        }
        
        container.innerHTML = beetles.map(beetle => `
            <div class="beetle-card" onclick="app.viewBeetleRecords('${beetle.id}')">
                <div class="beetle-header">
                    <div class="beetle-number">${beetle.number}</div>
                    <div class="beetle-actions">
                        <button class="action-btn" onclick="event.stopPropagation(); app.editBeetle('${beetle.id}')" title="編輯">
                            ✏️
                        </button>
                        <button class="action-btn" onclick="event.stopPropagation(); app.confirmDeleteBeetle('${beetle.id}')" title="刪除">
                            🗑️
                        </button>
                    </div>
                </div>
                <div class="beetle-info">
                    <div class="beetle-type">${beetle.type}</div>
                    <div class="beetle-details">
                        <div>產地: ${beetle.origin || '未知'}</div>
                        <div>性別: ${beetle.gender || '不明'}</div>
                        <div>取得: ${this.formatDate(beetle.acquireDate)}</div>
                    </div>
                    <div class="beetle-stage">
                        <span class="stage-badge ${this.getStageClass(beetle.stage)}">
                            ${beetle.stage}
                        </span>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    getStageClass(stage) {
        if (this.isLarva(stage)) return 'stage-larva';
        if (stage === '成蟲') return 'stage-adult';
        return 'stage-other';
    }
    
    // 甲蟲表單處理
    resetBeetleForm() {
        const form = document.getElementById('beetle-form');
        if (form) {
            form.reset();
            this.setDefaultDate();
        }
        
        document.getElementById('beetle-form-title').textContent = this.isEditing ? '編輯甲蟲' : '新增甲蟲';
    }
    
    editBeetle(beetleId) {
        const beetle = this.beetles.find(b => b.id === beetleId);
        if (!beetle) return;
        
        this.isEditing = true;
        this.editingBeetleId = beetleId;
        
        // 填充表單
        document.getElementById('beetle-number').value = beetle.number;
        document.getElementById('beetle-type').value = beetle.type;
        document.getElementById('beetle-origin').value = beetle.origin || '';
        document.getElementById('beetle-gender').value = beetle.gender || '';
        document.getElementById('beetle-stage').value = beetle.stage;
        document.getElementById('beetle-acquire-date').value = beetle.acquireDate || '';
        document.getElementById('beetle-father').value = beetle.father || '';
        document.getElementById('beetle-mother').value = beetle.mother || '';
        document.getElementById('beetle-notes').value = beetle.notes || '';
        
        this.showPage('add-beetle');
    }
    
    saveBeetle() {
        const formData = {
            number: document.getElementById('beetle-number').value.trim(),
            type: document.getElementById('beetle-type').value,
            origin: document.getElementById('beetle-origin').value.trim(),
            gender: document.getElementById('beetle-gender').value,
            stage: document.getElementById('beetle-stage').value,
            acquireDate: document.getElementById('beetle-acquire-date').value,
            father: document.getElementById('beetle-father').value.trim(),
            mother: document.getElementById('beetle-mother').value.trim(),
            notes: document.getElementById('beetle-notes').value.trim()
        };
        
        if (!formData.number || !formData.type || !formData.stage) {
            alert('請填寫必填欄位（甲蟲編號、種類、當前狀態）');
            return;
        }
        
        if (this.isEditing) {
            // 編輯模式
            const beetleIndex = this.beetles.findIndex(b => b.id === this.editingBeetleId);
            if (beetleIndex !== -1) {
                this.beetles[beetleIndex] = { ...this.beetles[beetleIndex], ...formData };
            }
            this.isEditing = false;
            this.editingBeetleId = null;
        } else {
            // 新增模式
            const newBeetle = {
                id: this.generateId(),
                ...formData,
                createdAt: new Date().toISOString()
            };
            this.beetles.push(newBeetle);
        }
        
        this.saveData();
        this.updateStatistics();
        this.showPage('beetles');
    }
    
    confirmDeleteBeetle(beetleId) {
        this.pendingAction = () => this.deleteBeetle(beetleId);
        this.showConfirmModal('刪除甲蟲', '確定要刪除這隻甲蟲及其所有記錄嗎？此操作無法復原。');
    }
    
    deleteBeetle(beetleId) {
        this.beetles = this.beetles.filter(b => b.id !== beetleId);
        this.records = this.records.filter(r => r.beetleId !== beetleId);
        this.saveData();
        this.updateStatistics();
        this.loadBeetles();
    }
    
    // 記錄管理
    viewBeetleRecords(beetleId) {
        this.currentBeetle = this.beetles.find(b => b.id === beetleId);
        if (!this.currentBeetle) return;
        
        this.showPage('records');
    }
    
    loadBeetleRecords() {
        if (!this.currentBeetle) return;
        
        // 更新標題
        document.getElementById('records-title').textContent = `${this.currentBeetle.number} 的飼育記錄`;
        
        // 顯示甲蟲摘要
        this.renderBeetleSummary();
        
        // 載入記錄
        const beetleRecords = this.records
            .filter(r => r.beetleId === this.currentBeetle.id)
            .sort((a, b) => new Date(b.date) - new Date(a.date));
        
        this.renderRecordsTimeline(beetleRecords);
    }
    
    renderBeetleSummary() {
        const container = document.getElementById('beetle-summary');
        if (!container || !this.currentBeetle) return;
        
        const beetleRecords = this.records.filter(r => r.beetleId === this.currentBeetle.id);
        const recordCount = beetleRecords.length;
        const latestRecord = beetleRecords.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
        
        container.innerHTML = `
            <div class="summary-header">
                <div class="summary-number">${this.currentBeetle.number}</div>
                <div class="stage-badge ${this.getStageClass(this.currentBeetle.stage)}">
                    ${this.currentBeetle.stage}
                </div>
            </div>
            <div class="summary-details">
                <div class="summary-item">
                    <div class="summary-label">種類</div>
                    <div class="summary-value">${this.currentBeetle.type}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">性別</div>
                    <div class="summary-value">${this.currentBeetle.gender || '不明'}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">產地</div>
                    <div class="summary-value">${this.currentBeetle.origin || '未知'}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">記錄次數</div>
                    <div class="summary-value">${recordCount}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">最後記錄</div>
                    <div class="summary-value">${latestRecord ? this.formatDate(latestRecord.date) : '無記錄'}</div>
                </div>
            </div>
        `;
    }
    
    renderRecordsTimeline(records) {
        const container = document.getElementById('records-timeline');
        if (!container) return;
        
        if (records.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📋</div><p>暫無飼育記錄</p></div>';
            return;
        }
        
        container.innerHTML = records.map(record => `
            <div class="timeline-item">
                <div class="timeline-header">
                    <div class="timeline-date">${this.formatDate(record.date)}</div>
                    <div class="timeline-type">${record.type}</div>
                </div>
                <div class="timeline-content">
                    ${record.notes ? `<p>${record.notes}</p>` : ''}
                    ${this.renderRecordData(record)}
                </div>
            </div>
        `).join('');
    }
    
    renderRecordData(record) {
        const dataItems = [];
        
        // 通用資料
        if (record.temperature) dataItems.push({ label: '溫度', value: `${record.temperature}°C` });
        if (record.humidity) dataItems.push({ label: '濕度', value: `${record.humidity}%` });
        
        // 幼蟲資料
        if (record.weight) dataItems.push({ label: '體重', value: `${record.weight}g` });
        if (record.headWidth) dataItems.push({ label: '頭幅', value: `${record.headWidth}mm` });
        if (record.bodyLength) dataItems.push({ label: '體長', value: `${record.bodyLength}mm` });
        if (record.instar) dataItems.push({ label: '齡期', value: record.instar });
        if (record.food) dataItems.push({ label: '食材', value: record.food });
        if (record.container) dataItems.push({ label: '容器', value: record.container });
        if (record.appearance) dataItems.push({ label: '外觀狀態', value: record.appearance });
        
        // 成蟲資料
        if (record.adultLength) dataItems.push({ label: '體長', value: `${record.adultLength}mm` });
        if (record.feeding) dataItems.push({ label: '進食', value: record.feeding });
        if (record.activity) dataItems.push({ label: '活動', value: record.activity });
        if (record.mate) dataItems.push({ label: '交配對象', value: record.mate });
        if (record.eggCount) dataItems.push({ label: '產卵數', value: `${record.eggCount}顆` });
        if (record.health) dataItems.push({ label: '健康狀況', value: record.health });
        
        if (dataItems.length === 0) return '';
        
        return `
            <div class="timeline-data">
                ${dataItems.map(item => `
                    <div class="data-item">
                        <div class="data-label">${item.label}</div>
                        <div class="data-value">${item.value}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    // 記錄表單處理
    resetRecordForm() {
        const form = document.getElementById('record-form');
        if (form) {
            form.reset();
            this.setDefaultDate();
        }
        
        // 確保有當前甲蟲才能新增記錄
        if (!this.currentBeetle) {
            console.error('No current beetle selected');
            return;
        }
        
        this.updateRecordTypeOptions();
        this.updateRecordFields();
    }
    
    updateRecordTypeOptions() {
        const select = document.getElementById('record-type');
        if (!select || !this.currentBeetle) {
            console.error('Record type select not found or no current beetle');
            return;
        }
        
        const isLarvaStage = this.isLarva(this.currentBeetle.stage);
        const options = isLarvaStage ? this.recordTypes.larva : this.recordTypes.adult;
        
        // 清空並重新填充選項
        select.innerHTML = '<option value="">請選擇記錄類型</option>';
        options.forEach(type => {
            const option = document.createElement('option');
            option.value = type;
            option.textContent = type;
            select.appendChild(option);
        });
    }
    
    updateRecordFields() {
        const recordType = document.getElementById('record-type').value;
        const larvaFields = document.getElementById('larva-fields');
        const adultFields = document.getElementById('adult-fields');
        
        if (!this.currentBeetle || !larvaFields || !adultFields) return;
        
        const isLarvaStage = this.isLarva(this.currentBeetle.stage);
        
        if (isLarvaStage) {
            larvaFields.style.display = 'block';
            adultFields.style.display = 'none';
        } else {
            larvaFields.style.display = 'none';
            adultFields.style.display = 'block';
        }
    }
    
    saveRecord() {
        if (!this.currentBeetle) {
            alert('請先選擇甲蟲');
            return;
        }
        
        const recordDate = document.getElementById('record-date').value;
        const recordType = document.getElementById('record-type').value;
        const recordNotes = document.getElementById('record-notes').value.trim();
        
        if (!recordDate || !recordType) {
            alert('請填寫必填欄位（記錄日期、記錄類型）');
            return;
        }
        
        const newRecord = {
            id: this.generateId(),
            beetleId: this.currentBeetle.id,
            date: recordDate,
            type: recordType,
            notes: recordNotes,
            createdAt: new Date().toISOString()
        };
        
        // 根據甲蟲狀態添加對應欄位
        if (this.isLarva(this.currentBeetle.stage)) {
            // 幼蟲記錄欄位
            const weight = document.getElementById('larva-weight').value;
            const headWidth = document.getElementById('larva-head').value;
            const bodyLength = document.getElementById('larva-length').value;
            const instar = document.getElementById('larva-instar').value;
            const food = document.getElementById('larva-food').value;
            const container = document.getElementById('larva-container').value;
            const temperature = document.getElementById('larva-temperature').value;
            const humidity = document.getElementById('larva-humidity').value;
            const appearance = document.getElementById('larva-appearance').value.trim();
            
            if (weight) newRecord.weight = parseFloat(weight);
            if (headWidth) newRecord.headWidth = parseFloat(headWidth);
            if (bodyLength) newRecord.bodyLength = parseFloat(bodyLength);
            if (instar) newRecord.instar = instar;
            if (food) newRecord.food = food;
            if (container) newRecord.container = container;
            if (temperature) newRecord.temperature = parseInt(temperature);
            if (humidity) newRecord.humidity = parseInt(humidity);
            if (appearance) newRecord.appearance = appearance;
        } else {
            // 成蟲記錄欄位
            const adultLength = document.getElementById('adult-length').value;
            const feeding = document.getElementById('adult-feeding').value;
            const activity = document.getElementById('adult-activity').value;
            const mate = document.getElementById('adult-mate').value.trim();
            const eggCount = document.getElementById('adult-eggs').value;
            const health = document.getElementById('adult-health').value;
            
            if (adultLength) newRecord.adultLength = parseFloat(adultLength);
            if (feeding) newRecord.feeding = feeding;
            if (activity) newRecord.activity = activity;
            if (mate) newRecord.mate = mate;
            if (eggCount) newRecord.eggCount = parseInt(eggCount);
            if (health) newRecord.health = health;
        }
        
        this.records.push(newRecord);
        this.saveData();
        this.showPage('records');
        this.loadBeetleRecords();
    }
    
    goBackToRecords() {
        this.showPage('records');
        this.loadBeetleRecords();
    }
    
    // 統計分析
    loadStatistics() {
        this.renderGrowthChart();
        this.renderDistributionStats();
    }
    
    renderGrowthChart() {
        const canvas = document.getElementById('growthChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        
        // 收集所有有體重記錄的數據
        const growthData = [];
        this.beetles.forEach(beetle => {
            const beetleRecords = this.records
                .filter(r => r.beetleId === beetle.id && r.weight)
                .sort((a, b) => new Date(a.date) - new Date(b.date));
            
            if (beetleRecords.length > 0) {
                growthData.push({
                    label: `${beetle.number} (${beetle.type})`,
                    data: beetleRecords.map(r => ({
                        x: r.date,
                        y: r.weight
                    })),
                    borderColor: this.getRandomColor(),
                    fill: false,
                    tension: 0.1
                });
            }
        });
        
        // 銷毀舊圖表
        if (this.growthChart) {
            this.growthChart.destroy();
        }
        
        this.growthChart = new Chart(ctx, {
            type: 'line',
            data: {
                datasets: growthData
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: '甲蟲生長曲線'
                    },
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    x: {
                        type: 'time',
                        time: {
                            parser: 'YYYY-MM-DD',
                            displayFormats: {
                                day: 'MM/DD'
                            }
                        },
                        title: {
                            display: true,
                            text: '日期'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: '體重 (公克)'
                        },
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    renderDistributionStats() {
        // 階段分佈統計
        const stageDistribution = {};
        this.beetleStages.forEach(stage => {
            stageDistribution[stage] = this.beetles.filter(b => b.stage === stage).length;
        });
        
        const stageContainer = document.getElementById('stage-distribution');
        if (stageContainer) {
            stageContainer.innerHTML = Object.entries(stageDistribution)
                .filter(([stage, count]) => count > 0)
                .map(([stage, count]) => `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <span>${stage}</span>
                        <span style="font-weight: bold;">${count}</span>
                    </div>
                `).join('');
        }
        
        // 種類分佈統計
        const typeDistribution = {};
        this.beetleTypes.forEach(type => {
            typeDistribution[type] = this.beetles.filter(b => b.type === type).length;
        });
        
        const typeContainer = document.getElementById('type-distribution');
        if (typeContainer) {
            typeContainer.innerHTML = Object.entries(typeDistribution)
                .filter(([type, count]) => count > 0)
                .map(([type, count]) => `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <span>${type}</span>
                        <span style="font-weight: bold;">${count}</span>
                    </div>
                `).join('');
        }
    }
    
    // 數據管理功能
    exportData() {
        const data = {
            beetles: this.beetles,
            records: this.records,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `beetle-records-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
    }
    
    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    if (data.beetles && data.records) {
                        this.beetles = data.beetles;
                        this.records = data.records;
                        this.saveData();
                        this.updateStatistics();
                        alert('數據匯入成功！');
                        location.reload();
                    } else {
                        alert('無效的數據格式！');
                    }
                } catch (error) {
                    alert('檔案解析失敗！');
                }
            };
            reader.readAsText(file);
        });
        input.click();
    }
    
    clearAllData() {
        this.pendingAction = () => {
            this.beetles = [];
            this.records = [];
            this.saveData();
            this.updateStatistics();
            alert('所有數據已清除！');
            location.reload();
        };
        this.showConfirmModal('清除所有數據', '確定要清除所有甲蟲和記錄數據嗎？此操作無法復原。');
    }
    
    // 確認對話框
    showConfirmModal(title, message) {
        document.getElementById('confirm-title').textContent = title;
        document.getElementById('confirm-message').textContent = message;
        document.getElementById('confirm-modal').classList.remove('hidden');
    }
    
    hideConfirmModal() {
        document.getElementById('confirm-modal').classList.add('hidden');
        this.pendingAction = null;
    }
    
    executeConfirmAction() {
        if (this.pendingAction) {
            this.pendingAction();
        }
        this.hideConfirmModal();
    }
    
    // 工具函數
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('zh-TW');
    }
    
    getRandomColor() {
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
}

// 全局變數和函數
let app;

// 初始化應用
document.addEventListener('DOMContentLoaded', () => {
    app = new BeetleBreedingApp();
});

// 全局函數（供 HTML 調用）
function showPage(pageId) {
    app.showPage(pageId);
}

function goBackToRecords() {
    app.goBackToRecords();
}

function exportData() {
    app.exportData();
}

function importData() {
    app.importData();
}

function clearAllData() {
    app.clearAllData();
}