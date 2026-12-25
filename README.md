# Suguru. 個人教學網站

Astro 負責產生靜態網頁。GitHub 儲存文章與網站程式碼，Netlify 只發布 `dist/`。日常更新可以直接使用 GitHub 網頁或 GitHub.dev，不必在電腦安裝 Node.js。

## 發布教材

1. 在網站儲存庫選擇 `notes/python/`、`notes/ai/`、`notes/resolve/` 或 `notes/video_editing/`。資料夾還不存在時，在建立檔案的欄位直接輸入完整路徑。
2. 新增 Markdown，例如 `notes/python/variables.md`。可直接寫內文，也可以在第一行開始加入下面的檔頭。
3. 提交到 Netlify 的正式分支。建置完成後，課程目錄、筆記與搜尋索引會一起更新。上例的閱讀網址是 `/notes/python/variables.html`，原檔仍可從 `/notes/python/variables.md` 下載。

```markdown
---
title: Python 變數
type: 講義
publish: true
date: 2026-12-25
featured: false
---

# Python 變數

## 建立變數

使用等號將數值指派給變數。
```

- 標題依序採用 title、第一個一級標題、檔名。type 可填「講義」或「筆記」，預設為筆記。內文支援表格、程式碼與相對圖片路徑，請一併上傳圖片。使用標準 Markdown，原始 HTML 不會直接執行。
- 新增第一層資料夾就會建立新分類，支援中文與子資料夾。分類名稱與排序可在 `src/catalog.js` 修改。保留原路徑和檔名，避免既有連結失效。
- 可信任的 HTML 簡報與附件放在 `slides/分類/`，例如 `slides/python/pandas.html`。頁面使用 title 標籤或檔名作標題。簡報播放器可全螢幕、另開或下載 HTML，下載不包含外部附件。
- 根目錄的兩份舊範例仍可用原網址直接開啟。未分類的檔案不會列入課程。直接放在 notes 下的 Markdown 可用 category 指定分類。
- **此儲存庫是公開的。** 私人筆記和草稿請留在獨立的私人儲存庫。publish 設為 false 會讓建置失敗，無法隱藏已提交的檔案。notes 和 slides 的附件也會隨網站公開。

## 首頁與文章封面

- 在 Markdown 檔頭加入 `featured: true` 就能指定精選文章。只要保留一篇精選即可。若有多篇，顯示日期最新的一篇。若都未指定，顯示最新文章。
- `date` 請填發布日期，格式為 YYYY-MM-DD。未填日期的文章排在有日期的文章之後。建立新文章時記得換成該篇的日期。
- `summary` 是選填的簡介，會顯示在文章卡片。
- 想用自己的封面時，將圖片放在文章旁，檔頭填 `cover: cover.jpg`。也能用以 / 開頭的站內網址或 HTTPS 圖片。沒有設定時，網站使用原站色系的預設插圖。
- 首頁下方顯示最多三篇其他文章，不會重複橫幅上的內容。所有文章頁會列出完整清單。獨立簡報可從課程分類找到。

## 維護網站

- 首頁與「最新文章」在 `src/pages/index.astro`。共用導覽列、頁尾在 `src/Layout.astro`。配色及版面在 `style.css`。
- 影片與播放清單在 `videos-data.js`，首頁顯示前三筆。使用放大鏡、斜線鍵或 Ctrl / Command + K 開啟搜尋，只比對文章和單支教學影片的標題。課程、簡報與播放清單不會出現在搜尋結果中。
- 舊的 course.html 和 reader.html 會依網址參數導向新頁面。播放簡報、影片及搜尋仍可使用原本網址。開啟本機 Markdown 時由瀏覽器解析檔案。
- Netlify 的指令由 `netlify.toml` 設定為 `npm run build`，發布目錄為 `dist`。網站不需要 Python、額外 CMS 或資料庫。

## 選用的本機預覽

使用 Node.js 22.12 或更新的 22.x 版本。第一次執行 `npm ci`，再執行 `npm run dev`。要檢查正式輸出，執行 `npm test` 和 `npm run preview`。更新簡報或附件後請重新建置確認。不要將 node_modules、.astro 和 dist 提交到 GitHub。
