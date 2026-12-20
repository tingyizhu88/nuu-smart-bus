# 聯大智能班車查詢系統

以 Node.js + Express 提供 API 與靜態網站，前端使用 HTML 與 Tailwind CSS。學生可依出發地、目的地和日期情境查詢路線方向與搭乘限制。

## 專案目錄

```text
.
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── server.js
├── src/
│   └── data/
│       └── routes.js
└── public/
    ├── app.js
    ├── index.html
    └── styles.css
```

## 本機執行

需求：Node.js 20、npm。

```bash
npm install
npm start
```

瀏覽 `http://localhost:3000`。若要使用其他埠，設定 `PORT` 環境變數。`npm run dev` 會使用 Node 的 watch 模式。

## API

- `GET /api/health`：服務健康狀態。
- `GET /api/routes`：取得路線資料與資料提醒。
- `GET /api/search?from=八甲校區&to=二坪山校區&dayType=class_day`：依出發地、目的地及日期情境篩選路線。

日期情境值：`class_day`、`holiday`、`makeup_workday`、`return_day`。

## 資料維護

路線設定位於 `src/data/routes.js`。目前資料是依使用者訪談整理的路線規則，`timetable` 留空；畫面會明確說明未載入核實時刻表，不會生成虛構時間。正式上線前，請依學校與苗栗客運公告核對路線方向、每日營運類型、站序、上下車限制和收休日規則，再補入完整班次與來源資訊。

## 推送至 GitHub

在 GitHub 建立空白 repository，然後於專案目錄執行：

```bash
git init
git add .
git commit -m "Build NUK shuttle query MVP"
git branch -M main
git remote add origin https://github.com/你的帳號/你的repository.git
git push -u origin main
```

請勿提交 `.env` 或任何秘密值；`.gitignore` 已排除 `.env` 與 `node_modules`。

## 部署到 Render Web Service

1. 登入 Render，選擇 **New + → Web Service**，連接上述 GitHub repository。
2. Runtime 選 **Node**，Build Command 填 `npm install`。
3. Start Command 填 `npm start`。
4. 建立服務並等待部署完成。伺服器會綁定 `0.0.0.0`，並使用 Render 注入的 `PORT`。
5. 開啟 Render 提供的網址，確認首頁正常；也可檢查 `/api/health`。

Render 環境變數通常不必手動設定 `PORT`。本機可複製 `.env.example` 為 `.env`，並填入 `PORT=3000`；目前程式以平台環境變數或預設 3000 埠啟動，不依賴 dotenv 套件。

## 架構

```mermaid
flowchart LR
  Student[學生手機／桌面瀏覽器] --> UI[HTML + Tailwind CSS]
  UI --> Express[Node.js + Express]
  Express --> API[路線查詢 API]
  API --> Data[(src/data/routes.js)]
  School[學校公告／路線資料] -.人工核對更新.-> Data
  Bus[苗栗客運公告／5815資料] -.人工核對更新.-> Data
  Express --> Render[Render Web Service]
  GitHub[GitHub Repository] --> Render
```
