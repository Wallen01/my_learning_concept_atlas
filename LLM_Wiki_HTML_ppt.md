# LLM Wiki → 教學 HTML 簡報：作業規劃與繳交紀錄

> 狀態：簡報、驗證與 GitHub Pages 部署已完成；封面個人資訊與繳交標題待填。紀錄只採用已實際執行的結果。
> 繳交期限：11/23 23:59（遲交：11/24 16:00）

## 〇、作業需求對照（本文件的用途）

作業有四個步驟與六項繳交內容，本文件逐項對應，方便最後直接整理成繳交文字。

| 作業步驟 | 對應章節 | 狀態 |
| --- | --- | --- |
| 步驟一：建立 LLM Wiki（先討論後生成、≥5 篇 ingest） | 一 | 已完成，需整理證據 |
| 步驟二：用 Wiki 製作教學 HTML 簡報 | 四、五 | 已完成（7 頁靜態 HTML 簡報） |
| 步驟三：說明 loop / graph 設計 | 二、三 | 已設計 |
| 步驟四：實際執行後反思 | 七 | 已完成 |

| 繳交項目 | 來源章節 |
| --- | --- |
| 1. Wiki 主題與簡短介紹 | 一 |
| 2. Wiki 連結或成果 | 一 |
| 3. 教學 HTML 簡報連結 | 六 |
| 4. loop / graph 流程圖或文字說明 | 二、三 |
| 5. 一次實際執行的結果或檢查紀錄 | 六 |
| 6. 反思：哪個節點最常出錯、如何調整 | 七 |

繳交標題格式：`學校 學號 系級 姓名 主題`（學校、系級用簡稱；主題可省略）。

## 一、步驟一：既有 LLM Wiki 成果

- Wiki 名稱：Learning Concept Atlas（規則見該專案 `AGENTS.md`、`README.md`）。
- 主題與簡短介紹：本 Wiki 聚焦機器學習與深度學習的可重複使用概念，使用英文術語搭配精確的中文速解。每個概念連回處理過的講義來源，並透過相關概念連結呈現知識關係。
- 建立方式（先討論、後生成）：先與 AI 討論資料夾責任、來源／概念筆記格式、受控主題規則，定稿為 `AGENTS.md` 後，才以「同步 raw」生成筆記。
- 「先討論」的證據（繳交時至少附一項，以真實存在者為準）：
  - 當時討論的聊天截圖或一小段摘要：【待填】
  - Git commit 歷程中 `AGENTS.md` 早於第一批 vault 筆記的提交：【待填：commit ID／日期】
  - 當時確認的決策（資料夾責任、來源格式、受控主題規則）：【待填】
  - 注意：`AGENTS.md` 只能證明規則存在，不能單獨證明有討論。若找不到任何紀錄，改寫成較保守的說法，例如「以 `AGENTS.md` 定義規則後，再依規則生成 Wiki」，不要主張未能證明的過程。
- 資料量：已處理 13 份來源，含來源筆記、概念筆記、主題索引與網站索引。
  - 來源舉例（皆為 lecture slides，處理日期為 2026-11-16）：Attention and Transformers、Attention and Transformers Supplement、Recurrent Neural Networks、CNN Architectures、Neural Networks and Backpropagation。
- Wiki 連結：
  - GitHub Pages 網站：[Learning Concept Atlas](https://wallen01.github.io/my_learning_concept_atlas/)
  - GitHub Repo（vault/）：[Wallen01/my_learning_concept_atlas](https://github.com/Wallen01/my_learning_concept_atlas)
- 不需重新建立或重新 ingest；簡報與 Wiki 在同一專案，簡報流程只唯讀查詢 `vault/`。僅在選定主題缺少可追溯資料時，才回 Wiki 補資料並留下紀錄。

## 二、資訊流程（Graph）

```text
Wiki（既有知識庫）
   ↓ 查詢
選題與來源範圍
   ↓
初版 source-map（主題／段落 → Wiki 來源） ← 檢查 A1：Wiki 依據（前移後的第一道關卡）
   ↓
教學大綱（outline）                       ← 檢查 B：教學順序、單頁單一學習目標
   ↓
投影片內容（slides）                      ← 檢查 C：初學者可理解、範圍
   ↓
補成逐頁 source-map（每個核心主張 → Wiki 來源） ← 檢查 A2：每個主張皆有依據
   ↓
HTML 簡報網站                             ← 檢查 D：技術（翻頁、鍵盤、連結、排版）
   ↓
驗證報告與提交
```

source-map 分兩階段：頁數與順序要等 outline 才確定，所以先以「主題／段落」為單位確認依據（A1），slides 產生後再細化為「逐頁、逐核心主張」（A2）。這樣仍能在寫內容之前就擋下無依據的主題。

### 節點與檢查

| 檢查 | 通過標準 | 未通過時回到 |
| --- | --- | --- |
| A1 依據檢查（段落層） | 每個預定講解的主題／段落對應至少一則 Wiki 概念或來源 | 初版 source-map／Wiki |
| A2 依據檢查（逐頁） | 每頁每個核心主張對應 Wiki 來源；無未驗證延伸 | 投影片內容／Wiki |
| B 結構檢查 | 術語首次出現有解釋；概念順序合理；每頁一個學習目標 | 大綱 |
| C 可理解性與範圍 | 不假設必要前置知識；例子可懂；內容限於選定 Wiki 範圍 | 大綱或投影片內容 |
| D 技術檢查 | 上下頁、方向鍵、空白鍵、頁碼、hash、連結與排版正常 | HTML 產生 |

回退依錯誤類型分流：知識問題回資料層、教學問題回大綱層、網頁問題回呈現層，避免整條流程重做。

## 三、Loop 設計說明（作業步驟三）

**哪些步驟會重複執行？**
只有檢查未通過時才回退，且每項檢查最多修正兩輪。重複的是「檢查 → 修正」小迴圈，不是整條流程。

**哪裡需要檢查或重新生成？**
見上表。依錯誤層級只重做該層及其後續節點，例如大綱修改後須重新產生 slides.json 與網站資料。

**停止條件**
- 兩輪後仍無來源支持的主張：刪除，或回 Wiki 補資料並記錄。
- A1、A2、B、C、D 全數通過才可輸出最終版。

**為什麼這樣設計？**
1. 主要風險是 LLM 補入 Wiki 以外的內容，所以把依據檢查放在最前面，越早發現成本越低。
2. 教學品質與網頁技術是不同類型的錯誤，分開檢查才能精準回退。
3. 限制兩輪可避免無限修正。

## 四、專案結構與可重複實作

**決定：簡報併入 Learning Concept Atlas 同一個專案**，不另開專案。理由：`source-map.json` 可用相對路徑直接指向 `vault/concepts/`、`vault/sources/`；同一個 GitHub Pages 同時給出 Wiki 與簡報連結；驗證腳本可直接檢查對應檔案是否存在。

```text
learning-concept-atlas/
├── AGENTS.md                 # 新增「簡報模式」章節（見下）
├── README.md                 # 補充簡報使用方式
├── vault/                    # 簡報流程只讀
├── website/
│   ├── index.html            # Wiki 首頁，簡報流程不改
│   ├── assets/               # Wiki 用，簡報流程不改
│   └── deck/                 # 簡報：index.html + app.js + style.css + deck.json
├── deck-src/
│   ├── deck-config.json      # 主題、簡報標題、Wiki 範圍
│   ├── source-map.json       # 初版：主題／段落 → 來源；最終：逐頁、逐核心主張 → 來源
│   ├── outline.json          # 投影片順序與學習目標
│   └── slides.json           # 投影片內容
├── scripts/
│   ├── generate_manifest.py  # 原有
│   ├── validate-deck.py      # 新增：檢查來源、欄位、順序
│   └── build-deck.py         # 新增：slides.json → website/deck/deck.json
└── reports/validation-report.md
```

簡報網址：[Transformer 與 Attention：LLM 如何理解序列](https://wallen01.github.io/my_learning_concept_atlas/deck/)。

- 換主題時主要替換 `deck-src/` 的四個檔案。
- `source-map.json` 分兩階段維護：初版為「主題／段落 → Wiki 概念與來源」（outline 前，檢查 A1）；slides 產生後補成「每頁、每個核心主張 → Wiki 概念與來源」（檢查 A2）。
- 驗證腳本在時間不足時可縮減為最小版本：檢查 `source-map` 是否涵蓋每一頁、對應的 vault 檔案是否存在、必要欄位是否齊全。

### A2 的主張層級對照格式

僅記錄「每頁有來源」不足以證明頁面中的每個核心說法都有依據。最終的 `source-map.json` 應在每張投影片下列出核心主張與其對應來源；驗證腳本據此檢查 `slides.json` 的每個核心主張均有至少一個有效的 Wiki 來源。

```json
{
  "slide_id": "slide-03",
  "claims": [
    {
      "text": "Attention 會依內容為不同位置分配權重。",
      "sources": ["vault/concepts/attention.md"]
    }
  ]
}
```

- `slide_id` 必須對應 `slides.json` 中唯一的投影片 ID。
- `claims` 只收錄該頁的核心可驗證主張；標題、過場文字與純提問不必各自建立主張。
- 每個 `sources` 陣列至少含一個存在的 `vault/concepts/` 或 `vault/sources/` 檔案。
- 若一個主張需要多個來源才能完整支持，可列出多個檔案。

### 併入時的衝突處理（寫入 AGENTS.md）

1. 原規則「不需手動修改 `website/`」加例外：簡報模式只可修改 `website/deck/`，不可改 Wiki 首頁與 `assets/`。
2. 自動 commit／push 原本只屬於「同步 raw」。簡報模式另行規定：驗證全部通過後才 commit；不執行同步 raw 流程；驗證失敗時禁止 commit 或 push。
3. `vault/` 預設唯讀；缺資料時才回頭補，且須走原本「同步 raw」流程。
4. 確認 `generate_manifest.py` 只掃描 `vault/`，不把 `deck-src/` 或 `website/deck/` 當成概念或來源。
5. 簡報不貼講義全文，與原有公開內容規則一致。

### 已寫入的「簡報模式」規則

上述規則已寫入專案 [`AGENTS.md`](AGENTS.md) 的第 9 節；未來使用者說「製作簡報」時，會套用同一套輸入、來源追溯、檢查、建置與推送流程。

### 每次執行前須明確輸入

1. 簡報主題：Transformer 與 Attention：LLM 如何理解序列
2. 目標讀者：不熟悉該主題的初學者（作業要求）
3. 時間或頁數上限：7 頁
4. 可使用的 Wiki 範圍：`recurrent-neural-network.md`、`attention.md`、`transformer.md`、`positional-encoding.md`
5. 封面資訊（學校、學號、系級、姓名）：【待填】

## 五、簡報內容與呈現原則

### 教學結構（作業評分重點）

簡報需讓不熟悉主題的人理解基本概念，建議骨架：

1. 封面與學習目標
2. 為什麼需要這個主題（動機）
3. 核心概念（由易到難，每頁一個，術語首次出現即解釋）
4. 概念之間的關係（簡單圖示）
5. 一個具體例子
6. 小結與自我檢查題
7. 來源頁（對應 Wiki）

### 素材

- 不需圖片，也不為填版面生成 AI 圖片。
- 需要視覺化時用 HTML/CSS 製作流程圖或方塊示意圖，或使用可公開的使用者素材。

### 網頁架構

靜態網站即可（`index.html + app.js + style.css + deck.json`），不需資料庫、登入或後端。

- 上一頁／下一頁按鈕、左右方向鍵與空白鍵、頁碼（如 `3 / 8`）
- 可選目錄；每頁折疊式 Wiki 來源註腳
- URL hash 保留頁碼（`#slide-3`）
- 部署：GitHub Pages（需取得簡報連結供繳交）

## 六、實際執行紀錄（繳交項目 5）

使用 `reports/validation-report.md` 的格式，至少記錄：

| 項目 | 內容 |
| --- | --- |
| 執行日期 | 2026-11-23 |
| 投影片數 | 7 |
| 檢查 A1 結果／修正輪次 | 通過／0 輪：3 個預定段落皆連到存在的 Wiki 概念筆記。 |
| 檢查 A2 結果／修正輪次 | 通過／0 輪：封面以外的 6 頁均有核心主張，且每個主張皆連到存在的 Wiki 概念筆記。 |
| 檢查 B 結果／修正輪次 | 通過／0 輪：依「序列問題 → Attention → Transformer → Position → 比較 → 小結」排序，每頁設定一個學習目標。 |
| 檢查 C 結果／修正輪次 | 通過／0 輪：術語首次出現附白話說明，內容限於指定的 4 份概念筆記。 |
| 檢查 D 結果／修正輪次 | 通過／0 輪：本機實測上一頁／下一頁、右方向鍵與 `#slide-2`、`#slide-3` hash；Attention 頁面版面正常。 |
| 被刪除或補資料的主張 | 無 |
| 未解決問題 | 封面個人資訊待填，不影響功能與內容驗證。 |
| 簡報連結 | [GitHub Pages 簡報](https://wallen01.github.io/my_learning_concept_atlas/deck/) |

另附一張「簡報頁／核心主張 ↔ Wiki 概念／來源」對照表（取自 source-map.json），作為 Wiki 與簡報明確對應的證據。

## 七、反思（作業步驟四）

完成一次實際執行後回答，內容須根據真實紀錄：

1. **哪一個節點最常出錯？** 本次首次驗證即通過，沒有實際失敗節點；但最需要人工審視的是「投影片內容 → 逐主張 source-map（A2）」交界，因為語句看似合理仍可能超出 Wiki 支持範圍。
2. **發現問題後，把檢查前移到哪一個步驟？** 在撰寫 slides 前先建立 A1 段落層 source-map，並在 slides 完成後建立 A2 逐主張對照，而不是等 HTML 做好才回頭找來源。
3. **是否修改 workflow / graph？為什麼？** 有。原本只有「每頁有來源」的概念，實作時改成 A1 與 A2 兩道檢查，且 A2 明確要求「每個核心主張 → 至少一份 Wiki 檔案」。這讓驗證腳本能檢查檔案存在性與來源關係，降低 LLM 加入無依據延伸說法的風險。

## 八、待辦與時程

1. 填入封面與繳交標題所需的學校、學號、系級與姓名。
2. 補上可用的「先討論、後生成」聊天紀錄或截圖；若沒有，依第一章的保守說法繳交。
3. 依老師的繳交平台格式貼上本文件的第一、二、三、六、七章與兩個連結。
