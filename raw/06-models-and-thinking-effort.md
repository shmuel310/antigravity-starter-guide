# 06 · 模型選擇與 Thinking Effort：挑對大腦，省時又精準

> 對話框下面有一排模型名稱，旁邊還有 Low / Medium / High / Extra，到底差在哪？這一章用最直覺的方式，讓你 30 秒學會依照任務難度挑對大腦。

- 分類：Part III · 模型、終端機與實戰
- 預估閱讀時間：6 分鐘
- 官方參考文件：https://antigravity.google/docs/getting-started/

## 一、Antigravity 核心模型一覽（誰適合做什麼？）

根據 [Choose a model 官方文件](https://antigravity.google/docs/models/)，各模型定位與方案可用性如下：

| 模型名稱 | 可用方案 | 支援 Thinking Level | 白話定位與最佳使用時機 |
| --- | --- | --- | --- |
| Gemini 4 Hydrogen | ★ 所有方案（含 Free / Plus / Pro 試用預設） | Low / Medium / High / Extra | 快又穩的日常全能手！適合快速改文、寫小腳本、更新文件、建立基礎網頁與單元測試。 |
| Orchestrator（推薦預設） | 付費 Google AI Pro / Ultra / Enterprise | 於設定中分別指定規劃者與執行者深度 | ★ 日常開發首選！自動結合「強大規劃者 + 快速執行者」，品質高、速度快又省額度。 |
| Gemini 4 Neon | 付費 Pro / Ultra / Enterprise（512K 上下文） | Low / Medium / High / Extra | 旗艦主力大腦。適合每一步都需要極高推理深度的複雜架構設計或跨專案大重構。 |
| Gemini 4 Carbon | 付費 Pro / Ultra / Enterprise | Low / Medium / High | 高強度推理模型，適合複雜系統分析與嚴謹除錯（也是 Enterprise 版 Orchestrator 預設規劃者）。 |
| Claude Sonnet 5.5 / Opus 5.5 (Thinking) | 非試用付費 Pro / Ultra / Enterprise | 依版本提供 Low / Medium / High | Anthropic 推理模型，適合偏好 Claude 寫作語感或作為第二意見交互驗證。 |

## 二、什麼是 Orchestrator？為什麼官方強烈推薦？

*(插畫：圖 6-0：Orchestrator 不是「只挑一個模型」，而是讓規劃者（Planner）與執行者（Executor）在同一個任務中自動接力合作。)*

**Orchestrator** 讓 Planner（預設 Gemini 4 Neon）與 Executor（預設 Gemini 4 Hydrogen）在單一對話內自動接力：

1. **1. Planner 先看現場並寫計畫**：Planner 先唯讀探索專案並擬定實作計畫。
2. **2. Executor 高速動手實作**：Executor 接手改檔、建置與測試。
3. **3. 卡關自動回報、完工自動總驗收**：遇錯自動交還 Planner 修正計畫，最後由 Planner 驗收成果。

*(插畫：官方實機截圖 6-1：在 Settings → Models → Orchestrator Settings 中，可分別指定預設的規劃者（Orchestrator Model）與執行者（Executor Model）及各自的思考深度。（來源：<a href="https://antigravity.google/docs/models/" target="_blank" rel="noopener">Choose a model</a>）)*

## 三、Thinking Effort（思考深度）怎麼選？

*(視覺圖解：`model_effort_matrix` — 請於網頁版檢視 SVG 互動圖)*

在 CLI 中可用 [`/effort`](https://antigravity.google/docs/cli/commands/effort/) 開啟刻度尺調整，或啟動時指定 `--effort`：

**可複製指令 · 在 CLI 切換模型與 Thinking Effort**
```bash
# 1. 開啟互動式思考深度刻度尺（← / → 調整，Enter 確認）
/effort

# 2. 開啟互動式模型選單（可選單一模型，或選 Orchestrator 按 Tab 調規劃者/執行者）
/model

# 3. 啟動 CLI 時直接指定模型與最高思考深度 (xhigh)
agy --model gemini-4-neon-xhigh

# 4. 啟動 CLI 時直接指定 Orchestrator
agy --model "Orchestrator (Neon)"
```

> **ℹ️ 小提醒：選用 Orchestrator 時為何 /effort 不能按？**：Orchestrator 的思考深度需在 `/model` 或 App 的 `Orchestrator Settings` 分別設定，因此 `/effort` 不單獨套用。
