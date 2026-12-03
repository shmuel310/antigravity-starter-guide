# Antigravity 零基礎入門指南

給完全沒有寫程式經驗、也不熟悉 IDE 介面的零基礎學習者打造的 **Google Antigravity** 繁體中文多頁入門網站（同時支援人類圖文閱讀與 AI 讀取 `llms.txt`）。

## 特色
- **10 頁循序漸進教學**：從下載啟動、介面解剖（App & IDE）、Workspace / Project、AGENTS.md / Rules、Project & Global Skills、模型與 Thinking Effort、Antigravity CLI (`agy`)、到 Slash Commands、MCP 與第一個實戰網頁。
- **一鍵複製 Prompt 與指令**：所有提示詞、設定檔範本與終端機指令皆附一鍵複製按鈕。
- **清晰圖解與深淺色切換**：內建 8 張適應深淺色主題的 SVG 介面解剖圖 + 2 張編輯感插畫，以及 `⌘K` 全站即時搜尋與瀏覽器學習進度追蹤。
- **Human & AI Readable**：內建 `/llms.txt`、`/llms-full.txt` 與各章節 `/raw/*.md` 純文字鏡像。

## 3 分鐘部署到 GitHub Pages（零基礎步驟）
1. 在 GitHub 建立一個新的公開儲存庫（Repository），例如 `antigravity-starter-guide`。
2. 將本資料夾內的所有檔案（包含 `index.html`、`pages/`、`assets/`、`raw/`、`llms.txt`、`.nojekyll`）上傳到該儲存庫的 `main` 分支根目錄。
3. 進入儲存庫的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 選擇 `Deploy from a branch`，Branch 選 `main`、資料夾選 `/ (root)`，點擊 **Save**。
5. 等待約 1–2 分鐘，即可透過 `https://<你的帳號>.github.io/antigravity-starter-guide/` 瀏覽完整網站！

## 參考來源
- [Google Antigravity Official Docs](https://antigravity.google/docs/getting-started/)
