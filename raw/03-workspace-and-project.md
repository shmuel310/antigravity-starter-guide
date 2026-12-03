# 03 · Workspace 與 Project 設定：幫 AI 畫好工作邊界

> 把 AI 請進電腦幫忙前，最重要的一步是告訴它「你可以碰哪幾個資料夾、不能碰哪裡」。在 Antigravity 裡，這個邊界就是 Workspace 與升級版的 Project。

- 分類：Part II · 工作區、規則與技能
- 預估閱讀時間：5 分鐘
- 官方參考文件：https://antigravity.google/docs/getting-started/

## 一、Workspace 和 Project 有什麼不同？

根據 [Projects 官方文件](https://antigravity.google/docs/projects/)，Workspace 綁定單一資料夾，而新版 Project 可跨多個資料夾並擁有獨立設定與權限。

*(視覺圖解：`workspace_vs_project` — 請於網頁版檢視 SVG 互動圖)*

| 比較項目 | Workspace（傳統工作區模型） | Project（Antigravity 新專案模型） |
| --- | --- | --- |
| 資料夾範圍 | 嚴格限制在單一個本機資料夾（Repository）內 | 可同時包含 1 個或多個資料夾（例如前端 + 文件素材庫） |
| 設定隔離 | 多數設定沿用整台電腦的全域設定 | 每個 Project 擁有獨立的 Agent 設定，互不干擾 |
| 安全權限 | 較寬鬆的全域權限 | 繼承全域權限（Inherit Global）外，還可針對單一專案微調權限 |
| 資料夾類型 | 本機資料夾 | 支援一般本機資料夾（無 Git）、本機 Git 專案，甚至遠端 SSH Host |

## 二、小步實作：4 步驟建立你的第一個 Project

1. **Step 1：點選左側邊欄的 New Project 圖示**：點擊左側邊欄的 `New Project`（資料夾加 `+` 號）。
2. **Step 2：點擊 Add Folder 選擇你的資料夾**：點 `Add Folder` 選取目標資料夾，按下 `Create`。
3. **Step 3：選擇執行模式（Local Mode vs. New Worktree Mode）**：新手選 **Local Mode** 直接編輯當前資料夾；進階大改版或多代理並行時再選 **New Worktree Mode**。
4. **Step 4：檢查權限預設值（Permissions）**：預設為 `Inherit Global` + `Default` 沙盒模式，安全無虞；高風險操作皆會暫停詢問你。

## 三、補充：在 CLI 終端機裡怎麼切換 Project？

在 CLI 中管理 Project 的常用指令：

**可複製指令 · Antigravity CLI Project 常用啟動參數**
```bash
# 1. 直接啟動（使用預設的 default-cli-project）
agy

# 2. 啟動並立刻建立一個全新的 Project
agy --new-project

# 3. 指定打開某個已存在的 Project
agy --project=<你的project_id>

# 4. 在對話進行中，把目前對話複製移轉到另一個 Project
/fork <目標project_id>
```
