# 05 · Project Skills 與 Global Skills：幫 AI 裝備可重複使用的技能包

> 如果說 AGENTS.md 是 AI 的「長期家規」，那麼 Skills（技能）就是 AI 的「標準作業流程手冊（SOP）」。做過一次滿意的流程，打包成 Skill，以後只要打一個斜線指令就能一鍵重現！

- 分類：Part II · 工作區、規則與技能
- 預估閱讀時間：6 分鐘
- 官方參考文件：https://antigravity.google/docs/getting-started/

## 一、一秒分辨：什麼該寫成 Rule？什麼該做成 Skill？

[Antigravity 官方文件](https://antigravity.google/docs/rules/) 的黃金區分準則：

| 比較維度 | Rules（例如 AGENTS.md） | Agent Skills（SKILL.md 資料夾包） |
| --- | --- | --- |
| 白話比喻 | 公司的「員工守則與紀律」 | 特定任務的「多步驟 SOP 技能包」 |
| 適合放什麼？ | 固定約束與不變原則（例如：永遠用繁體中文、禁止硬寫密碼） | 可重複執行的工作流（例如：自動整理會議紀錄、發布 GitHub Pages、檢查網頁排版） |
| 檔案結構 | 單一 Markdown 檔案 | 獨立資料夾：<skill-name>/SKILL.md + 可附帶 scripts/、references/、examples/ |
| 載入方式 | 常駐或依條件載入系統提示 | 漸進式載入（Progressive Context Loading）：平時只讀名稱與簡介，用到才讀全文！ |
| 呼叫方式 | 自動生效（或 manual 模式用 @ 呼叫） | AI 依語意自動啟動，或你直接輸入 /<skill-name> 手動召喚 |

## 二、Project Skills vs. Global Skills 路徑圖解

Antigravity 採用 Open Agent Skills Standard（參考 [Workflows to Skills](https://antigravity.google/docs/migration/workflows-to-skills/)），依存放路徑分為 Project Skill 與 Global Skill：

*(視覺圖解：`skills_tree` — 請於網頁版檢視 SVG 互動圖)*

| 技能類型 | 存放路徑（macOS / Linux） | 存放路徑（Windows） | 適用情境 |
| --- | --- | --- | --- |
| Project Skill（專案技能） | .agents/skills/<技能名稱>/SKILL.md | .agents\skills\<技能名稱>\SKILL.md | 只屬於這個專案的流程（如本網站發布 SOP），可隨 Git 分享給團隊。 |
| Global Skill（全域技能） | ~/.gemini/config/skills/<技能名稱>/SKILL.md | C:\Users\<使用者>\.gemini\config\skills\<技能名稱>\SKILL.md | 你個人的萬用武器（如寫作風格、個人週報模板），在電腦裡任何專案都能呼叫！ |

## 三、小步實作：動手做你的第一個 Skill（網頁檢查小幫手）

1. **Step 1：建立技能資料夾（可用終端機，或直接請 AI 建）**：建立技能資料夾 `.agents/skills/beginner-page-check/` 或 `~/.gemini/config/skills/beginner-page-check/`。
2. **Step 2：放入標準 SKILL.md（必備 name 與 description）**：在資料夾內建立 `SKILL.md`，開頭務必包含 `name` 與 `description`：

**可複製範本 · .agents/skills/beginner-page-check/SKILL.md**
```markdown
---
name: beginner-page-check
description: 檢查目前專案中的 HTML 網頁是否適合新手與手機閱讀，確認連結有效、圖片有替代文字且沒有破版。當使用者說「幫我檢查網頁」或準備發布網站前使用。
---

# 網頁發布前檢查 SOP

請依序執行以下檢查，並用繁體中文條列回報結果：

1. **標題與語系檢查**：確認每個 HTML 都有 `<title>` 與 `lang="zh-Hant"`。
2. **連結檢查**：檢查所有內部相對連結（href / src）指向的檔案是否真實存在。
3. **行動裝置友善度**：確認 `<meta name="viewport" ...>` 存在，且沒有固定超寬元素導致手機橫向捲動。
4. **總結建議**：先列出「已通過項目」，再列出「建議修復項目」並詢問是否由你直接修復。
```

**Step 3：測試召喚你的新技能！**
```text
/beginner-page-check
```

> **ℹ️ 如果你以前用過舊版的 Workflows？**：舊版 `.agents/workflows/*.md` 可在 Antigravity App v2.12.0+ 輸入 `/migrate-workflows` 一鍵自動遷移為 Skills。
