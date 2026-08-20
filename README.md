# 📦 搬家打包清單 · Moving Checklist

一個給租屋族 / 搬家族的互動式打包清單。全部資料存在瀏覽器 localStorage，不用登入、不會上傳，換裝置也不會外洩。

## ✨ 功能

- 十個常用分類（盥洗、寢具、衣物、3C、廚房、清潔、文件、醫療、工具、隨身）共約 100 項預設項目
- 勾選 / 取消，動畫、刪除線與音效般的彈跳回饋
- 每個分類獨立進度條 + 整體進度條，帶漸層與 shimmer
- 支援搜尋、摺疊分類
- 每個分類都能自訂新增項目，也能刪除不需要的預設項目
- 一鍵「清除勾選」與「重設所有」（含二次確認）
- 完成 100% 會撒五彩紙屑 🎉 並彈出完成提示
- 深色模式（跟隨系統，也能手動切換）
- 全部狀態自動存在 localStorage，重新整理仍在

## 🧰 技術

- Vue 3 + `<script setup lang="ts">`
- Vite 8
- Tailwind CSS 4（透過 `@tailwindcss/vite` 外掛）
- 純前端，無後端

## 🚀 開發

```bash
npm install
npm run dev
```

## 📦 建置

```bash
npm run build
npm run preview
```

## 🌐 部署到 GitHub Pages

專案已附上 `.github/workflows/deploy.yml`，只要：

1. 在 GitHub 建立新 repo，例：`moving-checklist`
2. 把整個專案推上去
   ```bash
   git init
   git add .
   git commit -m "init: moving checklist"
   git branch -M main
   git remote add origin https://github.com/<your-account>/moving-checklist.git
   git push -u origin main
   ```
3. 在 repo → **Settings → Pages → Build and deployment** 把 Source 選為 **GitHub Actions**
4. Action 跑完後，網址會是：
   `https://<your-account>.github.io/<repo-name>/`

Workflow 會自動用 repo 名稱設定 Vite 的 `base`，所以 repo 改名也不用改 code。

### 想用自己的網域或不同名稱？

- 本地開發時可以覆寫 base：`VITE_BASE=/ npm run build`
- 或直接編輯 `vite.config.ts` 裡的 base 預設值

## 💡 建議的 GitHub Repository 名稱

依你想呈現的風格挑一個：

- `moving-checklist` — 直白，SEO 友善
- `pack-and-go` — 好記、有畫面感
- `rent-ready` — 針對租屋族
- `hoome` — home + move 的合體字，短
- `boxie` — 有小盒子的可愛感
- `neso-list` — new + nesto（築巢）的組合
- `hellonewhome` — 用做 GitHub Pages 網址也很好看
- `packmate` — 打包夥伴

我個人偏好 **`moving-checklist`**（清楚）或 **`hellonewhome`**（有溫度、當 Pages 網址念起來很棒）。

## 📁 專案結構

```
src/
├── App.vue                     # 主畫面
├── main.ts
├── style.css                   # Tailwind + 全域樣式
├── composables/
│   ├── useChecklist.ts         # 狀態、localStorage、CRUD
│   └── useConfetti.ts          # 完成時的五彩紙屑
└── data/
    └── defaultItems.ts         # 預設分類與項目
```

新家見 🏡✨
