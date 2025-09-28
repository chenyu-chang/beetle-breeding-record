# 甲蟲飼育記錄管理系統
## Beetle Breeding Record Management System

### 專案簡介

甲蟲飼育記錄管理系統是一個專為甲蟲愛好者和專業飼育者設計的Web應用程式。本系統提供完整的甲蟲飼育記錄功能，從幼蟲到成蟲的完整生命週期追蹤，幫助飼育者提高飼育成功率和品質。

### 主要功能

#### 🐛 甲蟲檔案管理
- 建立和管理個別甲蟲檔案
- 記錄基本資訊（種類、產地、性別、血統）
- 照片上傳和管理
- 生命週期狀態追蹤

#### 📝 飼育記錄系統
- **幼蟲記錄**：體重、頭幅、體長、齡期、食材類型、容器規格等
- **成蟲記錄**：羽化、進食、交配、產卵等繁殖記錄
- 時間軸式記錄展示
- 多種記錄類型支援

#### 📊 統計分析
- 生長曲線圖表
- 飼育統計報表
- 各階段存活率分析
- 體型分布統計

#### ⚙️ 系統管理
- 種類和食材自定義管理
- 資料備份與恢復
- 響應式設計支援各種設備
- 完整中文本地化

### 技術特色

- **純前端應用**：使用HTML5、CSS3、JavaScript開發
- **本地儲存**：LocalStorage數據持久化
- **響應式設計**：支援桌面、平板、手機設備
- **圖表支援**：整合Chart.js進行數據視覺化
- **模組化架構**：良好的代碼組織和維護性

### 快速開始

#### 系統需求
- 現代瀏覽器（Chrome 70+、Firefox 65+、Safari 12+、Edge 79+）
- 支援JavaScript和LocalStorage

#### 安裝和部署

1. **下載專案**
```bash
git clone https://github.com/username/beetle-breeding-record.git
cd beetle-breeding-record
```

2. **本地開發**
```bash
# 使用簡單HTTP伺服器
python -m http.server 8000
# 或使用Node.js http-server
npx http-server ./src
```

3. **訪問應用程式**
```
http://localhost:8000
```

#### 生產部署

直接將`src`資料夾內容上傳到Web伺服器即可，無需額外配置。

### 專案結構

```
beetle-breeding-record/
├── README.md                    # 專案說明文件
├── LICENSE                      # 授權文件
├── CHANGELOG.md                 # 變更日誌
├── package.json                 # 專案配置（可選）
├── .gitignore                   # Git忽略文件
├── docs/                        # 文件目錄
│   ├── user-guide.md           # 使用者手冊
│   ├── development.md          # 開發文件
│   └── api-reference.md        # API參考
├── src/                         # 源代碼目錄
│   ├── index.html              # 主頁面
│   ├── css/                    # 樣式文件
│   │   └── style.css
│   ├── js/                     # JavaScript文件
│   │   ├── app.js              # 主應用程式邏輯
│   │   ├── models/             # 數據模型
│   │   ├── views/              # 視圖組件
│   │   └── utils/              # 工具函數
│   ├── assets/                 # 靜態資源
│   │   ├── images/             # 圖片資源
│   │   └── icons/              # 圖標資源
│   └── data/                   # 數據文件
│       └── sample-data.json    # 範例數據
├── tests/                       # 測試文件
│   ├── unit/                   # 單元測試
│   └── integration/            # 整合測試
├── scripts/                     # 構建和部署腳本
│   ├── build.js                # 構建腳本
│   └── deploy.js               # 部署腳本
└── .vscode/                     # VS Code配置
    └── settings.json           # 編輯器設定
```

### 使用說明

#### 新增甲蟲
1. 點擊「甲蟲管理」頁面的「新增甲蟲」按鈕
2. 填寫基本資料：編號、種類、產地、性別等
3. 選擇當前生長階段
4. 可選擇上傳甲蟲照片
5. 儲存即完成建檔

#### 記錄飼育過程
1. 在甲蟲列表中選擇要記錄的個體
2. 進入「飼育記錄」頁面
3. 根據甲蟲當前階段選擇對應的記錄表單
4. 填寫相關數據（體重、食材、環境等）
5. 儲存記錄

#### 查看統計分析
1. 進入「統計分析」頁面
2. 選擇要分析的甲蟲或時間範圍
3. 查看生長曲線、統計圖表等資訊

### 開發指南

#### 代碼風格
- 使用ES6+語法
- 遵循JSDoc註解規範
- CSS使用BEM命名規範
- HTML語義化標記

#### 貢獻方式
1. Fork專案
2. 創建功能分支：`git checkout -b feature/新功能`
3. 提交變更：`git commit -m '新增某功能'`
4. 推送到分支：`git push origin feature/新功能`
5. 提交Pull Request

### 常見問題

**Q: 數據會不會遺失？**
A: 系統使用瀏覽器LocalStorage儲存數據，請定期使用備份功能。

**Q: 可以匯出數據嗎？**
A: 可以，在設定頁面提供JSON格式的數據匯出功能。

**Q: 支援多用戶使用嗎？**
A: 目前版本為單機版，每個瀏覽器獨立儲存數據。

### 版本更新

查看 [CHANGELOG.md](CHANGELOG.md) 了解版本更新內容。

### 授權資訊

本專案採用MIT授權條款，詳見 [LICENSE](LICENSE) 文件。

### 聯絡資訊

- 專案維護者：[您的名字]
- 電子郵件：[您的郵箱]
- 專案網站：[專案網址]
- Issue回報：[GitHub Issues連結]

### 致謝

感謝所有甲蟲飼育愛好者的建議和回饋，讓這個系統更加完善。

---

**注意**：本系統僅供甲蟲飼育記錄使用，請遵守當地相關法規進行甲蟲飼育活動。