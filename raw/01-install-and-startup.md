# 01 · 安裝、登入與第一次啟動 Antigravity

> 萬事起頭難，所以這一章只做三件極小的事：下載安裝 Antigravity App、登入 Google 帳號、以及做出第一次啟動時最關鍵的「介面佈局選擇」。照著做，5 分鐘內就能送出你的第一句指令。

- 分類：Part I · 啟動與介面導覽
- 預估閱讀時間：5 分鐘
- 官方參考文件：https://antigravity.google/docs/getting-started/

## 一、下載並安裝 Antigravity App（零基礎建議先裝這個）

根據 [Google Antigravity Getting Started 官方文件](https://antigravity.google/docs/getting-started/)，前往 `antigravity.google/download` 依作業系統下載安裝檔：

| 作業系統 | 系統需求 | 安裝方式（一句話照做） |
| --- | --- | --- |
| macOS | macOS 13 (Ventura) 以上（Apple Silicon M 系列或 Intel） | 打開下載的 Antigravity.dmg，把圖示拖進 Applications（應用程式）資料夾；升級時請選 Replace。 |
| Windows | Windows 10 (64-bit) 或 Windows 11（x64 / ARM64） | 雙擊下載的 .exe 安裝檔，照著安裝精靈一路按下一步完成。 |
| Linux | Ubuntu 20+ / Debian 10+ / Fedora 36+ / RHEL 8+ | 解壓縮 tar -xzf Antigravity.tar.gz 後執行 ./Antigravity。 |

> **ℹ️ 如果你偏好直接用 VS Code 或獨立 IDE？**：Antigravity 同時支援獨立 Antigravity IDE 與 VS Code、JetBrains 等 7 大 IDE 擴充套件。零基礎新手建議先從 Antigravity App 開始。

## 二、登入帳號與首次啟動關鍵選擇：Knowledge Work vs. Software Engineering

個人 Google 帳號（v2.30.0+）首次登入時會詢問工作類型，決定你的初始 Interface Layout（參考 [Getting Started](https://antigravity.google/docs/getting-started/)）：

| 介面佈局 (Interface Layout) | 哪些角色選項會套用？ | 介面長什麼樣子？ | 適合誰？ |
| --- | --- | --- | --- |
| Knowledge Work（知識工作佈局） | Knowledge Work、Science、Design、Other | 介面更清爽！隱藏 Git Worktree 選擇與 Terminal 雜訊，把 Files 顯示為 Folders，聚焦於文件、產出物與連結。 | ★ 完全零程式經驗新手、文字/企劃/研究/設計工作者 |
| Software Engineering（軟體工程佈局） | Software Engineering、Data & Analytics（或直接點 Skip） | 顯示完整的程式碼差異 Review、終端機 Terminal、Git Worktree 選項，以及從 Cursor / Claude Code 匯入設定的功能。 | 想開始寫網頁、用 Git 版本控制、或要學完整開發流程時 |

*(插畫：官方實機截圖 1-1：首次啟動 Antigravity App 時的「What best describes your work?」角色選擇畫面。新手選擇 Knowledge Work 後點 Continue，介面最清爽。（來源：<a href="https://antigravity.google/docs/getting-started/" target="_blank" rel="noopener">Google Antigravity Docs</a>）)*

*(插畫：官方實機截圖 1-2：完成設定後的主畫面對話框（Home message box），上方會提供 3 個可直接點擊套用的 Starter Prompts，幫新手無痛踏出第一步。（來源：<a href="https://antigravity.google/docs/getting-started/" target="_blank" rel="noopener">Google Antigravity Docs</a>）)*

> **💡 選錯完全沒關係！隨時可以一鍵切換**：隨時可在 `Settings > General > Interface Layout` 即時切換，無須重啟。

## 三、立刻動手：複製你的第一個「破冰 Prompt」

1. **Step 1：在桌面建立一個空資料夾**：在桌面建立名為 `antigravity-sandbox` 的空資料夾（建議用英文命名）。
2. **Step 2：在 Antigravity App 中開啟對話**：將下方破冰 Prompt 貼進對話框並送出：

**可複製 Prompt · 第一次啟動破冰測試**
```text
你好！我是完全沒有寫程式經驗的新手，這是我第一次使用 Google Antigravity。
請用繁體中文（專有名詞保留英文）簡短告訴我：
1. 你現在可以看到我電腦裡的哪些資料夾或檔案？
2. 如果我想在 10 分鐘內做出一個極簡的個人介紹網頁，接下來建議我做的第一步是什麼？
請先回答我，暫時不要修改任何檔案。
```

> **🛡️ 新手安全好習慣：加上「暫時不要修改任何檔案」**：初期練習時加上「暫時不要修改任何檔案」，能安心觀察 AI 行為。
