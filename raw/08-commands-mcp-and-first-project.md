# 08 · 必學 Slash Commands、MCP 與 10 分鐘實戰專案

> 觀念都打通了，最後來裝備 Antigravity 最強大的內建斜線指令（Slash Commands）與 MCP 外部擴充能力，然後用 10 分鐘親手做出你的第一個網頁！

- 分類：Part III · 模型、終端機與實戰
- 預估閱讀時間：7 分鐘
- 官方參考文件：https://antigravity.google/docs/getting-started/

## 一、零基礎最有感的 6 個 Slash Commands

在 App 與 CLI 皆可使用的 6 個高頻 Slash Commands：

| 指令 | 白話功能 | 零基礎使用場景舉例 |
| --- | --- | --- |
| /grill-me | ★ 讓 AI 先訪談你！ | 你腦中只有模糊點子、不知怎麼寫 Prompt 時，打 /grill-me 讓 AI 一步步問你問題幫你釐清規格。 |
| /plan | 先寫計畫書再動工 | 改版前先請 AI 列出要動哪些檔案、做什麼改變，你點頭同意它才開始寫。 |
| /goal | 設定目標自動跑完 | 把明確的驗收標準交給 AI，讓它一路自主完成與檢查，不用每步停下來問。 |
| /learn | 把這次糾正變成永久規則 | 剛才提醒 AI「以後表格都要對齊」？打 /learn 讓它自動幫你寫進 Rules 或 Skills！ |
| /browser | 派出內建瀏覽器檢查畫面 | 叫 AI 自己打開剛做好的網頁、截圖檢查排版有沒有跑掉，甚至幫你測試按鈕。 |
| /diff（CLI） | 互動式檢視修改差異 | 一眼看清 AI 剛才新增了哪些綠字、刪除了哪些紅字。 |

## 二、白話認識 MCP（Model Context Protocol）：幫 AI 接上外部工具的萬用插座

**MCP（Model Context Protocol）** 就像 AI 的 USB-C 萬用接口，讓 Antigravity 能安全連接外部工具（Google Drive、GitHub、Notion、資料庫等）。

MCP 設定檔位置：全域 `~/.gemini/config/mcp_config.json`、專案 `<workspace>/.agents/mcp_config.json`（亦可從 App 的 Marketplace 一鍵安裝）。

**範例結構 · ~/.gemini/config/mcp_config.json（支援本機 command 或遠端 url）**
```json
{
  "mcpServers": {
    "my-remote-tool": {
      "url": "https://example.com/mcp"
    },
    "my-local-tool": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/folder"]
    }
  }
}
```

## 三、10 分鐘實戰：一句話做出你的「個人名片網頁」

1. **Step 1：打開你的 Project（例如 antigravity-sandbox）**：打開 Project，選擇 `Gemini 4 Hydrogen` 或 `Orchestrator`（`Medium`）。
2. **Step 2：複製下方實戰 Prompt 貼進對話框**：替換下方 Prompt 內的個人資訊並送出：

**可複製實戰 Prompt · 打造個人極簡名片網頁**
```text
/plan
我想在目前這個資料夾裡做一個單頁式的「個人簡介名片網頁 (index.html)」。

我的資訊：
- 名字：[輸入你的名字或暱稱]
- 一句話自我介紹：[例如：熱愛學習 AI 工具與跨領域創作]
- 三個我正在關注的主題：[主題一、主題二、主題三]

設計要求：
1. 全部寫在單一 index.html 檔案裡（不需要安裝任何複雜套件），我雙擊就能用瀏覽器打開。
2. 視覺風格乾淨清爽（白底黑字、點綴藍色 #00669e），附帶一個「深淺色模式切換」按鈕。
3. 請先給我簡短的實作計畫，我確認後再幫我建立檔案，完成後用內建瀏覽器幫我檢查畫面有沒有跑版。
```

> **🎉 恭喜！你已經完成第一個 AI 協作專案**：完成後直接雙擊 `index.html` 即可在瀏覽器預覽，並隨時用中文對話微調。
