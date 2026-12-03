# 07 · Antigravity CLI (agy) 零基礎入門：別怕黑底白字

> 很多人覺得終端機（Terminal / CLI）是駭客才用的東西。其實 Antigravity CLI（指令叫 agy）就是「沒有多餘按鈕、啟動超快的純文字版 Antigravity」，學會 5 個指令就能像高手一樣飛快工作！

- 分類：Part III · 模型、終端機與實戰
- 預估閱讀時間：6 分鐘
- 官方參考文件：https://antigravity.google/docs/getting-started/

## 一、怎麼打開終端機並安裝 Antigravity CLI（agy）？

1. **Step 1：打開你電腦內建的終端機**：macOS 開啟 `Terminal`；Windows 開啟 `PowerShell`。
2. **Step 2：貼上官方一鍵安裝指令**：貼上官方安裝指令（來源：[Getting Started](https://antigravity.google/docs/getting-started/)）：

**macOS / Linux 一鍵安裝指令**
```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash

# 安裝完後輸入這行檢查版本，看到版本號就代表成功！
agy --version
```

**Windows (PowerShell) 一鍵安裝指令**
```bash
irm https://antigravity.google/cli/install.ps1 | iex

# 檢查是否安裝成功
agy --version
```

## 二、看懂 agy 互動畫面與三種啟動姿勢

*(視覺圖解：`cli_tui` — 請於網頁版檢視 SVG 互動圖)*

**可複製指令 · 三種最常用的 agy 啟動方式**
```bash
# 姿勢 1：先進入專案資料夾，再啟動互動聊天介面
cd ~/Desktop/antigravity-sandbox
agy

# 姿勢 2：啟動同時先丟出第一句話（互動模式）
agy -i "請幫我看看這個資料夾裡有哪些檔案"

# 姿勢 3：只問一個問題、印出答案就自動結束（單次模式 -p）
agy -p "請幫我寫一句專業的 Git commit 訊息"
```

> **💡 超實用小技巧：在對話框裡打 ! 與 @**：CLI 必學技巧：`@` 自動補全檔案路徑、`!` 直接跑 shell 指令、`Ctrl+V` 直接貼上截圖除錯。

## 三、新手 CLI 救命四寶 & 權限安全設定

依據 [CLI Best Practices](https://antigravity.google/docs/cli/best-practices/)，掌握以下四個控制指令即可安心操作：

| 救命招式 | 什麼時候用？ | 效果說明 |
| --- | --- | --- |
| 按 Esc 鍵 | 看到 AI 正在做你不想要的搜尋或改檔 | 立刻中斷當前回合，把游標還給你重新下指令！ |
| 輸入 /rewind（或 /undo） | AI 連改了好幾步結果把網頁改壞了 | 時光倒流！把對話與狀態回溯到上一個正常的時間點。 |
| 輸入 /compact | 同一個視窗聊了很久、覺得 AI 開始忘東忘西 | 把前面冗長的對話壓縮成精華摘要，讓記憶視窗重新變清爽。 |
| 輸入 /fork | 想大膽實驗一種新設計，又怕毀掉目前進度 | 複製出一個平行實驗分支；實驗失敗就用 /resume 切回原本的主線！ |

按 `Shift+Tab` 可切換執行模式，輸入 `/config` 或 `/permissions` 可管理安全權限（設定檔位於 `~/.gemini/antigravity-cli/settings.json`）。
