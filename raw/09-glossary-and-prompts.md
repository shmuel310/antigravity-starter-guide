# 09 · 零基礎英中名詞詞典 & 一鍵複製 Prompt 百寶箱

> 看到英文縮寫就腦袋當機？把這頁加入書籤！上半部用最接地氣的生活比喻解釋所有必懂專有名詞，下半部提供 5 組零基礎最常需要的「一鍵複製 Prompt」。

- 分類：附錄 · 詞典與提示詞庫
- 預估閱讀時間：5 分鐘
- 官方參考文件：https://antigravity.google/docs/getting-started/

## 一、零基礎必懂英文專有名詞白話詞典

| 英文名詞 | 白話翻譯與生活比喻 | 在 Antigravity 裡怎麼碰到它？ |
| --- | --- | --- |
| IDE | 整合開發環境，就是「寫程式專用的超級 Word」 | Antigravity IDE 或 VS Code，左邊檔案、中間編輯、右邊 AI 對話。 |
| CLI / Terminal | 命令列介面 / 終端機，純打字指揮電腦的視窗 | 在 Terminal 輸入 agy 啟動 Antigravity CLI。 |
| Prompt | 提示詞，就是你打給 AI 的「需求說明」 | 你在中央對話框輸入的每一段中文指示。 |
| Agent（AI 代理） | 不只回答文字、還會自己讀檔、改檔、跑工具的 AI 助手 | Antigravity 裡幫你規劃與實作的主角。 |
| Workspace / Project | 工作區 / 專案，畫定 AI 可以存取的資料夾邊界 | 在左側邊欄按 New Project 加入你的工作資料夾。 |
| Rules / AGENTS.md | 長期家規說明書，寫一次讓 AI 每次開工都自動遵守 | 放在專案根目錄的 AGENTS.md 或 ~/.gemini/AGENTS.md。 |
| Skills (SKILL.md) | 可重複使用的多步驟 SOP 技能包，需要時才載入 | 放在 .agents/skills/（專案）或 ~/.gemini/config/skills/（全域）。 |
| MCP | Model Context Protocol，讓 AI 連接外部 App 的「USB-C 萬用接口」 | 用來讓 Antigravity 讀取 Google Drive、GitHub、Notion 等外部資料。 |
| API / API Key | 程式之間互相溝通的「點餐窗口」與「專屬通行證密碼」 | 串接外部服務或使用 SDK 時需要，切記絕對不可公開分享 API Key！ |
| Git / Worktree | 檔案的「無限次存檔與時光機」/ 隔離出來的平行分身資料夾 | Project 裡可選 Local Mode 或 New Worktree Mode 防修改打架。 |
| Context Window / Token | AI 當下能同時記住的「短期桌面大小」/ 文字計量單位 | 聊太久桌面變亂時，輸入 /compact 幫它整理桌面！ |
| Sandbox（沙盒） | 安全防護罩，讓 AI 測試指令時不會弄壞你電腦其他系統檔 | Antigravity 預設開啟 Terminal Sandbox 保護你的電腦。 |

## 二、零基礎一鍵複製 Prompt 百寶箱

**寶箱 1 · 腦中只有模糊想法，讓 AI 訪談我（最推！）**
```text
/grill-me
我有一個初步想法：[簡短寫下你想做的工具或網頁]。
我完全不會寫程式，請一次只問我 2–3 個簡單選擇題，幫我把需求釐清清楚，等我們對齊後再開始規劃。
```

**寶箱 2 · 看不懂專案裡一堆檔案，請 AI 當導遊**
```text
我剛打開這個專案資料夾，看不太懂裡面的檔案結構。
請用完全零程式背景也能懂的繁體中文，列出最重要的 5 個檔案分別負責什麼，並告訴我如果想改畫面文字應該看哪一個檔。暫時不要修改任何檔案。
```

**寶箱 3 · 畫面報錯或跑版了！新手萬用除錯急救**
```text
剛才測試時遇到了這個問題：[貼上錯誤訊息，或直接 Ctrl+V 貼上截圖]。
請先用白話告訴我「為什麼會發生這個問題」，給我 1–2 個修正方案，我同意後再幫我修好並驗證。
```

**寶箱 4 · 把剛才滿意的流程自動打包成 Global Skill**
```text
剛才我們一起完成的這個流程非常好用！
請幫我把它整理成一個標準的 Global Skill，存放在 ~/.gemini/config/skills/[輸入英文技能名]/SKILL.md，加上清楚的 YAML name 與 description，讓我以後在任何專案輸入 /[輸入英文技能名] 就能直接呼叫。
```

**寶箱 5 · 把整個專案部署上線成免費 GitHub Pages 網站**
```text
我想把目前這個資料夾裡的靜態網頁放到 GitHub Pages 免費公開分享。
我是新手，請幫我檢查是否已備妥 index.html 與 .nojekyll 檔、確認所有連結都是相對路徑，並一步步告訴我在 GitHub 網頁上該點哪幾個按鈕開啟 GitHub Pages。
```
