# 02 · 零基礎介面大解剖：看懂 Antigravity App 與 IDE

> 很多人第一次打開開發工具（IDE）就被滿螢幕的按鈕和視窗嚇退。其實不管畫面看起來多專業，Antigravity App 和 IDE 的核心邏輯都只有一句話：「左邊找檔案、中間聊需求、右邊看成果」。

- 分類：Part I · 啟動與介面導覽
- 預估閱讀時間：6 分鐘
- 官方參考文件：https://antigravity.google/docs/getting-started/

## 一、Antigravity App 介面四大區域圖解

*(視覺圖解：`app_layout` — 請於網頁版檢視 SVG 互動圖)*

*(插畫：官方實機截圖 2-1：Antigravity App 實際運作畫面，右上角 Overview Panel 清楚列出 Review、Files、Terminal、Plugins 與 AI 產出的 Artifacts（Walkthrough 與 Implementation Plan）。（來源：<a href="https://antigravity.google/docs/side-panel/" target="_blank" rel="noopener">Side panel and Overview panel</a>）)*

*(插畫：官方實機截圖 2-2：右側 Side Panel 支援多分頁並排檢視檔案、Walkthrough 與內建瀏覽器，按 Cmd+T / Ctrl+T 可開啟 New Tab 搜尋專案檔案或網址。（來源：<a href="https://antigravity.google/docs/side-panel/" target="_blank" rel="noopener">Side panel and Overview panel</a>）)*

*(插畫：官方實機截圖 2-3：點擊 Overview Panel 右上角「⋯」開啟 Customize Sections，可自由勾選要顯示或隱藏的區塊（例如 Artifacts、Documents、Subagents）。（來源：<a href="https://antigravity.google/docs/side-panel/" target="_blank" rel="noopener">Side panel and Overview panel</a>）)*

依照 [Side panel and Overview panel 官方文件](https://antigravity.google/docs/side-panel/)，四大區域分工如下：

1. **① 左側邊欄（Sidebar）：你的專案與設定抽屜**：**左側邊欄 Sidebar**：管理 Projects、對話紀錄、Customizations（Skills/Rules/MCP）與 Settings。
2. **② 中央對話區（Conversation）：指揮 AI 的主戰場**：**中央對話區 Conversation**：用自然語言下指令，輸入 `/` 叫出指令、輸入 `@` 引用檔案。
3. **③ 右側總覽面板（Overview Panel）：AI 的工作清單**：**Overview Panel**（`Cmd+Option+O` / `Ctrl+Alt+O`）：顯示 Review、Files、Terminal、Plugins 與 AI 產出的 Artifacts。
4. **④ 側邊檢視面板（Side Panel）：邊聊邊看成品的分頁區**：**Side Panel**（`Cmd+Shift+B` / `Ctrl+Shift+B`）：以分頁顯示檔案、Diff 差異、內建瀏覽器與終端機；`Cmd+D` 可分割視窗。

## 二、那什麼是 IDE？看懂 Antigravity IDE 與 VS Code 擴充套件

**IDE**（整合開發環境）就像專為專案檔案設計的超級編輯器：左邊檔案樹、中間編輯區、右邊 Antigravity Agent Side Panel。

*(視覺圖解：`ide_layout` — 請於網頁版檢視 SVG 互動圖)*

*(插畫：官方實機截圖 2-4：Antigravity IDE 真實介面，左半部為檔案編輯器，右半部為 Agent Side Panel 與模型選擇器。（來源：<a href="https://antigravity.google/docs/getting-started/" target="_blank" rel="noopener">Google Antigravity Docs</a>）)*

> **🎯 新手在 IDE 裡只需要背 2 個快捷鍵！**：IDE 必學 2 鍵：`Cmd+L`（`Ctrl+L`）將選取行送進右側 AI 對話框；`Cmd+Shift+L` 開新對話。

## 三、日常高頻快捷鍵速查表（不用硬背，忘記回來查）

| 功能說明 | macOS 快捷鍵 | Windows / Linux 快捷鍵 |
| --- | --- | --- |
| 搜尋並切換過去的對話 | Cmd + K | Ctrl + K |
| 用檔名快速搜尋並開啟檔案 | Cmd + P | Ctrl + P |
| 開啟指令面板（搜尋任何功能） | Cmd + Shift + P | Ctrl + Shift + P |
| 跳進對話輸入框（IDE 中附帶選取行） | Cmd + L | Ctrl + L |
| 開啟全新的 AI 對話 | Cmd + N（IDE 為 Cmd + Shift + L） | Ctrl + N（IDE 為 Ctrl + Shift + L） |
| 顯示 / 隱藏 Overview 總覽面板 | Cmd + Option + O | Ctrl + Alt + O |
| 顯示 / 隱藏 Side Panel 側邊檢視區 | Cmd + Shift + B | Ctrl + Shift + B |
| 左右分割視窗（同時看兩個對話） | Cmd + D | Ctrl + D |
