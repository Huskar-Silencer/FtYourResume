# FtYourResume · 簡歷編輯器

一個現代化、精美、可中英雙語的在線簡歷編輯器，基於 **React 19 + TypeScript + Vite + Ant Design 6** 構建。參考 [magic-resume](https://github.com/JOYCEQL/magic-resume) 的交互設計與功能理念重新實現。

## ✨ 功能特性

- **8 種精美模板**：經典單欄、現代佈局、極簡風格、時間軸、優雅風格、瑞士風格（包豪斯）、鮮明標題（色塊）、畫報風格（襯線×無襯線）
- **三欄即時編輯**：左側模塊/設置面板 · 中間表單編輯 · 右側 A4 實時預覽
- **拖拽排序**：模塊與條目均可拖拽排序（`@dnd-kit`）
- **預覽點擊跳轉**：點擊預覽中的模塊可直接跳轉到對應編輯表單
- **頁數提示**：實時顯示「共 N 頁」並標註分頁虛線；**自動一頁**一鍵壓縮到單頁（參考 magic-resume 邏輯）
- **Markdown 編輯**：所有描述/詳情/技能/自我評價字段支持 Markdown，內置「編輯/預覽」切換
- **撤銷 / 重做**：`Ctrl+Z` / `Ctrl+Shift+Z`，按簡歷維度持久歷史
- **草稿管理**：多份簡歷草稿，新建 / 複製 / 刪除 / 切換
- **導入 / 導出**：導出 PDF（獨立打印 iframe）、JSON、Markdown；導入 JSON
- **基本信息自定義**：12 個可隱藏字段 + 任意自定義字段
- **自定義模塊**：自由添加模塊與條目
- **主題與字體**：主題色、17 種字體（含打包的阿里巴巴普惠体 / MiSans / 思源黑體 / 思源宋體）
- **深色模式**：一鍵切換，antd `darkAlgorithm` + CSS 變量適配
- **中英雙語**：整體 UI、示例內容、導出內容隨語言切換
- **自動保存**：數據持久化到 localStorage

## 🚀 快速開始

```bash
# 安裝依賴
npm install

# 啟動開發服務
npm run dev

# 生產構建
npm run build

# 預覽構建產物
npm run preview

# 代碼檢查
npm run lint
```

訪問 `http://localhost:5173`（默認端口）。

## 🗂️ 項目結構

```
src/
├── App.tsx                    # 應用入口：開始頁 / 編輯器切換、antd 主題與語言
├── components/
│   ├── Landing.tsx            # 開始頁（首頁）
│   ├── ResumeEditor.tsx       # 三欄編輯器主體
│   ├── editor/
│   │   ├── SectionMenu.tsx    # 左側模塊列表（拖拽/顯隱/自定義）
│   │   ├── SettingsPanel.tsx  # 全局設置（模板/主題/字體/間距/自動一頁）
│   │   ├── EditPanel.tsx      # 按當前模塊分派編輯器
│   │   ├── DraftsModal.tsx    # 草稿管理 + JSON 導入
│   │   ├── dateInputs.tsx     # 統一日期選擇組件（年月 / 年月範圍）
│   │   ├── MarkdownEditor.tsx # Markdown 編輯/預覽
│   │   ├── Sortable.tsx       # 拖拽排序封裝
│   │   └── sections/          # 各模塊編輯器
│   └── Preview/
│       ├── ResumePreview.tsx  # A4 預覽、縮放、分頁、自動一頁
│       └── templates/         # 8 種模板 + 共享渲染組件 + 註冊表
├── store/                     # Zustand stores（簡歷、語言、主題）
├── i18n/                      # 中英翻譯字典 + useI18n
├── types/resume.ts            # 數據類型
├── config/initialResumeData.ts# 中英示例/空白簡歷
└── utils/                     # markdown 生成、JSON 導入、打印導出、字體
```

## 🛠️ 技術棧

- **React 19** + **TypeScript** + **Vite**
- **Ant Design 6**（UI 組件 + 深色算法 + 中英 locale）
- **Zustand**（狀態管理，localStorage 持久化）
- **framer-motion**（絲滑過渡動畫）
- **@dnd-kit**（拖拽排序）
- **react-resizable-panels**（面板拖拽縮放 / 收起）
- **react-markdown + remark-gfm**（Markdown 渲染）
- **dayjs**（日期處理）

## 📄 導出說明

- **PDF**：使用隱藏 iframe 構建獨立的 A4 打印文檔（`@page` + `box-decoration-break: clone`），保證紙張、內容位置、頁數與預覽一致；支持 `print-color-adjust` 打印主題色背景與打包字體
- **JSON**：完整簡歷數據，可重新導入
- **Markdown**：按當前語言生成字段標籤的 Markdown 文檔

## 🧩 自定義擴展

**新增模板**：在 `src/components/Preview/templates/` 新建模板組件，於 `registry.tsx` 註冊一行即可（參考 `VividTemplate.tsx` / `LuxuryTemplate.tsx`）。

**新增翻譯**：在 `src/i18n/index.ts` 的中英字典中對應分組添加鍵值即可。

## 📝 License

僅供個人學習與使用。
