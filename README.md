# Learning Concept Atlas

將零散的講義、文章與論文整理為可連結的學習概念庫。原始檔案只需放入 `raw/`；整理後的 Markdown 可由 Obsidian 直接開啟，公開網站則以 GitHub Pages 呈現。

## 使用方式

1. 將新檔案放入 `raw/`。
2. 對 AI 說「同步 raw」。AI 必須依 [`AGENTS.md`](AGENTS.md) 的流程處理；驗證成功後會自動 commit、推送至 `main`，並觸發 GitHub Pages 部署。
3. 本機以 Obsidian 開啟 `vault/`。
4. 本機預覽網站：`python3 -m http.server 8000 -d website`。

## 教學 HTML 簡報

簡報內容存放於 `deck-src/`，由 `vault/` 的概念與來源筆記支援。執行下列指令可先驗證內容，再產生靜態簡報資料：

```sh
python3 scripts/validate-deck.py
python3 scripts/build-deck.py
python3 -m http.server 8000 -d website
```

開啟 `http://localhost:8000/deck/` 瀏覽。詳細的 loop、graph 與繳交規劃見 [LLM_Wiki_HTML_ppt.md](LLM_Wiki_HTML_ppt.md)。

## 資料夾

- `raw/`：尚未處理的資料；不會提交至 GitHub。
- `source-archive/`：已成功處理的原始檔本機備份；不會提交至 GitHub。
- `vault/`：Obsidian 相容的 Markdown 知識庫。
- `website/`：不依賴框架的靜態 GitHub Pages 網站。公開首頁會從 GitHub API 自動讀取 Vault 資料夾，Obsidian 與 GitHub Markdown 則閱讀同一批筆記。
- `scripts/`：協助檢查待處理來源的工具。

詳細規則請見 [`AGENTS.md`](AGENTS.md)。

