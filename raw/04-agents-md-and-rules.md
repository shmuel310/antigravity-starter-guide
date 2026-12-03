# 04 · AGENTS.md 與 Rules：寫給 AI 的長期家規說明書

> 你是否常覺得每次開一個新對話，都要重新跟 AI 說「請用繁體中文」、「不要改我原本的配色」、「解釋要白話」？把這些固定規矩寫進 AGENTS.md，Antigravity 每次啟動就會自動背起來！

- 分類：Part II · 工作區、規則與技能
- 預估閱讀時間：6 分鐘
- 官方參考文件：https://antigravity.google/docs/getting-started/

## 一、AGENTS.md 是什麼？放在哪裡才會自動生效？

根據 [Rules 官方文件](https://antigravity.google/docs/rules/)，`AGENTS.md`（或 `GEMINI.md`）是不需 YAML 表頭的純 Markdown 規則檔，預設 `always_on` 永遠生效。

*(視覺圖解：`agents_md_hierarchy` — 請於網頁版檢視 SVG 互動圖)*

> **⚠️ 新手最常踩的 3 個小坑（官方文件重點提醒）**：三大注意事項：1) 不掃描子資料夾；2) `.agents/rules/` 僅扁平掃描第一層 `.md`；3) `trigger` 必須用 snake_case（`always_on`、`model_decision`、`glob`、`manual`）。

## 二、開箱即用：複製你的第一份零基礎萬用 AGENTS.md

可直接複製下方範本，儲存為專案根目錄的 `AGENTS.md`（或全域 `~/.gemini/AGENTS.md`）：

**可複製範本 · AGENTS.md（零基礎友善通用版）**
```markdown
# 專案協作規則 (AGENTS.md)

## 1. 語言與溝通風格
- 一律使用**繁體中文**與我對話和撰寫文件註解。
- 技術專有名詞（如 IDE、CLI、API、MCP、Git、HTML、CSS、Skills）請保留英文原文，不要硬翻中文。
- 我是零程式基礎的學習者，解釋技術概念時請用日常比喻，避免堆疊術語。

## 2. 修改檔案前的安全守則
- 在進行超過 1 個檔案的修改或刪除動作前，請先用條列式說明你的計畫，等我說「好」再動手。
- 絕對不要把任何 API Key、密碼或個人私密資訊寫進公開檔案中。

## 3. 視覺與排版偏好
- 網頁字體優先使用 Noto Sans TC 與無襯線字體，確保中文閱讀舒適。
- 每個完成的頁面都要同時支援電腦與手機螢幕（Responsive Design）。
- 完成修改後，請主動告訴我「你改了哪些檔案」以及「我該怎麼打開檢查結果」。
```

**懶人捷徑 · 直接叫 Antigravity 幫你建好 AGENTS.md**
```text
請幫我在目前這個 Project 的根目錄建立一個名為 AGENTS.md 的檔案，內容記錄：一律使用繁體中文回覆（技術專有名詞保留英文）、動手改多個檔案前先給我簡短計畫確認、以及完成後主動告訴我怎麼檢查成果。
```

## 三、進階一點點：模組化規則檔與引用外部文件

大型專案可拆分至 `.agents/rules/*.md` 並搭配 YAML `trigger` 控制載入時機（上限單檔 24 KB、總計 20,000 tokens）：

**可複製範例 · .agents/rules/web-design.md（只在改網頁檔時觸發）**
```yaml
---
trigger: glob
globs: "*.html, *.css"
description: "網頁視覺設計與無障礙對比度規範"
---
# 網頁設計規則
1. 主色使用工程藍 #00669e，背景保持乾淨留白。
2. 內文字級不小於 16px，確保深淺色模式文字對比清晰。
3. 參考設計指南：@[設計規範](../docs/design-notes.md)
```

> **ℹ️ 在哪裡檢查目前載入了哪些 Rules？**：可在 App 的 `Customizations > Installed > Skills & Rules` 或 IDE 面板頂端 `⋯ > Customizations > Rules` 查看與新增。
