# Suguru. 個人教學網站
解壓縮後，直接開啟 index.html，不需要安裝任何開發環境。
- index.html：網站結構、個人簡介
- style.css：字體、配色、動畫、響應式設計
- script.js：課程分類、資源路徑、影片及更新列表
資源目前為示意資料；將 script.js 中的空字串換成實際檔案路徑即可開啟筆記、講義或 Marp HTML 簡報。影片連結採用先前曾提供的 YouTube URL，標題暫用通用名稱。
Google Fonts 需網路連線，離線會使用系統備用字體。
可將三個網站檔案放進同一個 GitHub 網站儲存庫部署。不要把私人 Obsidian 筆記直接公開。

## V1.2 教學資源內頁
- course.html：共用課程內頁，透過網址的 id 選擇不同課程。
- courses.js：集中管理課程與資源，新增章節不需修改 HTML。
- course.js：產生章節列表、課程側欄及資源類型篩選。
例如將 Python 基礎講義放在 notes/python.html，再將對應的空網址改為 notes/python.html。
尚未提供實際教材的項目會顯示「準備中」，不會產生無效連結。

## V1.3 Markdown 閱讀器
Python 基礎已有範例講義。首頁 → Python → 開啟資源。
- 將 Obsidian 的公開 .md 檔複製至 notes/，在 courses.js 設定路徑。
- 部署後可直接讀取 Markdown。若直接雙擊 index.html，範例可讀取；其他教材請用閱讀器的本機開啟功能，或在網站資料夾執行 python -m http.server 8000，再開啟 http://localhost:8000。
- Markdown 解析、安全清理、程式碼高亮採用 CDN（Marked、DOMPurify、highlight.js），需要網路；離線安全降級為原始文字。
- 支援一般 Markdown、GFM 表格、標準圖片語法、任務清單與 YAML 標題；Obsidian 專用的 wiki links、嵌入、Dataview、插件語法尚未支援。圖片請使用標準相對連結並一起上傳。
- 本機選取檔案只在瀏覽器內讀取，不會上傳。

## V1.4 簡報閱讀器
首頁 → Python → Pandas 資料整理 → 開啟資源。
附有四頁純 HTML 示範簡報（不是 Marp 實際匯出檔），可直接測試翻頁、全螢幕、另開及下載。
將可信任的 Marp 匯出 HTML 放入 slides/（相關圖片等資源也要一起複製），在 courses.js 設定 ['教材名稱','簡報','slides/example.html']，即可使用 presentation.html 閱讀。
嵌入採用限制權限的 iframe；部分 Marp 匯出檔可能因腳本或資源限制而需按「另開簡報」使用原始播放功能。不要發布未審查的 HTML。下載 HTML 不會自動打包外部圖片或其他資源。正式部署或本機 HTTP 伺服器可避免部分 file:// 限制。

## V1.5 YouTube 影音教學
- videos.html：獨立影音頁，分類、影片／播放清單篩選、站內播放與全螢幕。
- videos-data.js：集中維護影片資料，首頁自動顯示前三筆；不需 API key。
- videos-page.js：影片列表與播放器互動。
目前使用先前提供的兩支影片及一個播放清單 ID，標題為暫用名稱。Python / AI 分類尚無影片；不捏造影片連結。播放清單用品牌文字封面，單支影片自動載入 YouTube 縮圖。
新增影片：在 videoLibrary 加入 {id:'影片ID',type:'video',category:'Python',title:'影片名稱',label:'Programming'}。
播放清單請使用 type:'playlist' 與播放清單 ID。YouTube 影片與縮圖需網路，嵌入播放也受影片權限及瀏覽器限制；若遇到錯誤請點「在 YouTube 觀看」或以本機 HTTP 伺服器測試。

## V1.6 全站資源搜尋
各頁導覽列新增「搜尋」，可即時搜尋課程、教材名稱、分類、描述和影音資料；支援多關鍵字（空格分隔）、大小寫不敏感、資源類型篩選、搜尋網址及空結果提示。
搜尋索引直接由 courses.js 與 videos-data.js 建立，不需手動維護。尚未上傳的教材會標示準備中並返回課程，不會產生無效連結。
目前是資料索引搜尋，不包含 Markdown 或簡報全文。純前端搜尋可直接雙擊 HTML 測試。

## V1.7 自動教材索引（Netlify）
僅將已確認可公開的檔案放入網站儲存庫。不要同步私人 Vault。publish:true 只是標記，並不是存取控制；任何放入網站根目錄的檔案都可能被公開。發現 publish:false 的掃描筆記會使建置失敗，但不能保護已提交或已部署的資料。

分類資料夾：
- notes/python/、notes/ai/、notes/resolve/：Markdown
- slides/python/、slides/ai/、slides/resolve/：已輸出的可信任 HTML
- 檔名採英文、數字、連字號、底線；支援各分類第一層。
- Markdown 可用 YAML 的 title、type（講義或筆記），缺少時使用 H1 或檔名；HTML 使用 title 標籤。
- 圖片與附件仍須手動一起複製並使用相對連結。不要放入未確認可公開的文件。
- netlify.toml 會設定 Python 建置指令，產出 courses.js；不需要 Node.js 或第三方 Python 套件。
- 本機先執行 python tools/build_catalog.py 再啟動 python -m http.server 8000。
- 既有三個課程及範例保留。新增課程類別可改 tools/build_catalog.py 的 GROUPS；courses.js 為生成檔，不再手動編輯它。
- 如 Netlify 建置失敗，查看 Deploy log，確認 Python 可用與檔名規範。
