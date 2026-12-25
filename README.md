# Suguru. 個人教學網站

平常用 GitHub 網頁就能發文、放影片。將變更提交到 `main` 後，Netlify 會用 Astro 建置網站。**不用安裝 Node.js，也不用手動改首頁、文章列表或搜尋索引。**

| 我要做什麼 | 從哪裡開始 | 發布後在哪裡看 |
| --- | --- | --- |
| [新增文章或講義](#新增文章或講義) | [建立新檔案](https://github.com/a19860101/SuguruWeb/new/main)，路徑填 `notes/分類/檔名.md` | 所有文章、課程分類、搜尋 |
| [換首頁精選和封面](#設定首頁精選和封面) | 修改文章開頭的 `featured` 和 `cover` | 首頁橫幅、文章卡片 |
| [新增教學影片](#新增教學影片) | [編輯 videos-data.js](https://github.com/a19860101/SuguruWeb/edit/main/videos-data.js) | 教學影片、搜尋、首頁前三筆 |
| [新增播放清單](#新增播放清單) | 同一份 [videos-data.js](videos-data.js)，類型用 `playlist` | 教學影片 → 播放清單 |
| [新增 HTML 簡報](#新增-html-簡報) | [slides](slides/) 下的分類資料夾 | 課程分類 |
| [預覽和發布](#預覽和發布) | GitHub 的 **Commit changes** | [Netlify 部署紀錄](https://app.netlify.com/projects/classy-jalebi-9437f0/deploys) |

> **這是公開儲存庫。** 私人筆記、未公開的講義與草稿請留在私人儲存庫。分支上的檔案也能被看見。網站會提供 Markdown 原檔下載，`notes/` 和 `slides/` 中的附件也會公開。不要用 `publish: false` 隱藏文章，這個值會讓建置失敗。

## 新增文章或講義

### 第一次發文

1. 打開 [SuguruWeb](https://github.com/a19860101/SuguruWeb)，確認左上方分支為 `main`。在儲存庫最上層選 **Add file → Create new file**。
2. 在檔名欄輸入完整路徑，例如 `notes/python/variables.md`。輸入斜線就能建立子資料夾。如果已經進入 `notes/python/`，只填 `variables.md` 即可。
3. 複製下方範本。從第一行的 `---` 開始，換掉標題、日期、摘要和內文。日期請用實際發布日。
4. 按 **Commit changes**，填入這次更新的說明，例如「新增 Python 變數講義」。依照[預覽和發布](#預覽和發布)選擇直接發布或先看預覽。
5. 部署成功後，到「所有文章」點開新卡片。也可以搜尋「變數」確認標題能找到。

````markdown
---
title: "Python 變數與資料型別"
type: 講義
date: 2026-12-25
summary: "用商品單價和數量練習建立變數，並計算總金額。"
featured: false
---

## 建立變數

把單價和數量分別存入兩個變數。

```python
price = 80
quantity = 3
print(price * quantity)
```

## 課堂練習

把數量改成 5，觀察總金額的變化。
````

範例會產生閱讀頁 `/notes/python/variables.html` 和原檔下載連結 `/notes/python/variables.md`。要更新內容，打開原檔後按鉛筆編輯，保留原本的資料夾和檔名，學生收藏的連結就能繼續使用。

### 選擇文章分類

| 要顯示的分類 | 檔案路徑範例 |
| --- | --- |
| Python | `notes/python/variables.md` |
| AI & Automation | `notes/ai/make-router.md` |
| DaVinci Resolve | `notes/resolve/anim-curves.md` |
| Video Editing | `notes/video_editing/foley.md` |

- `notes/` 下第一層資料夾決定分類。例如 `notes/python/pandas/read-csv.md` 仍歸在 Python。
- 新增 `notes/docker/intro.md` 就會建立 `docker` 分類。想自訂顯示名稱、介紹或順序，可編輯 [src/catalog.js](src/catalog.js) 裡的 `groups`。
- 直接放在 `notes/` 根目錄時，須在檔頭加上 `category: python` 等分類代號才會列入網站。平常建議直接放進分類資料夾。

### 文章開頭的欄位怎麼填

兩條 `---` 之間是文章設定。使用半形冒號，冒號後留一格。文字含有冒號或井字號時，可像範本一樣用半形雙引號包住。

| 欄位 | 填法與作用 |
| --- | --- |
| `title` | 文章卡片、閱讀頁和搜尋使用的標題。省略時會依序取內文第一個 `# 標題`、檔名。 |
| `type` | 可填 `講義` 或 `筆記`，省略時為筆記。兩者都列在「所有文章」。 |
| `date` | 用 `YYYY-MM-DD` 排序。未填日期的文章排在有日期的文章之後。填未來日期也會立刻公開，沒有排程功能。 |
| `summary` | 選填，一兩句文章卡片簡介，不參與搜尋。 |
| `featured` | 用 `true` 或 `false`，不要加引號。省略時為 `false`。 |
| `cover` | 選填，填圖片路徑或 HTTPS 圖片網址。沒有圖片時刪掉整行，網站會用預設插圖。 |
| `publish` | 可省略。保留舊教材的 `publish: true` 也可以。 |

內文可從 `##` 開始分節，閱讀頁會產生目錄。支援標準 Markdown 圖片、表格和程式碼區塊。原始 HTML 不會直接執行。可參考現有的[快捷鍵講義](notes/resolve/shortcut.md)和[音效筆記](notes/video_editing/sfx.md)。

## 設定首頁精選和封面

想讓首頁**跟著最新文章更新**，請將所有文章的 `featured` 改成 `false` 或刪掉這一行。目前可先檢查[快捷鍵講義](notes/resolve/shortcut.md)。首頁會選日期最新的文章。

想**固定推薦一篇文章**，請將該篇設成 `featured: true`，並取消舊精選。若有多篇精選，首頁會選精選之中日期最新的一篇。橫幅下方最多再顯示三篇其他文章。

### 上傳封面和內文圖片

1. 以 `notes/python/variables.md` 為例，在 GitHub 進入同一個 `notes/python/` 資料夾，選 **Add file → Upload files**。上傳 `variables-cover.jpg` 和 `variables-demo.png`，再提交變更。圖片與文章須在同一分支。
2. 在文章開頭兩條 `---` 之間加入 `cover: variables-cover.jpg`。這張圖會用在文章卡片，文章登上橫幅時也會用到。橫幅和卡片裁切比例不同，建議主體不要太靠邊。
3. 在要放截圖的內文位置加入 `![變數執行結果](./variables-demo.png)`。封面不會自動插入內文。

圖片也可放在文章旁的 `images/` 子資料夾，這時填 `cover: images/variables-cover.jpg`。站內絕對路徑可寫成 `/notes/python/images/variables-cover.jpg`。檔名、大小寫與副檔名須和上傳的檔案一致。

## 新增教學影片

網站使用 YouTube 影片 ID 建立播放頁和縮圖。每支影片新增一筆資料，網站不會自動同步 YouTube 頻道。

### 先找出影片 ID

以下用站內已有的影片示範。只取 ID，請勿把整串網址放進 `id`。

| YouTube 網址 | 要複製的部分 |
| --- | --- |
| `https://www.youtube.com/watch?v=pARU-HVBNMw&t=30s` | `pARU-HVBNMw`，從 `v=` 後取到 `&` 前 |
| `https://youtu.be/pARU-HVBNMw?si=abc` | `pARU-HVBNMw`，從最後一個 `/` 後取到 `?` 前 |
| `https://www.youtube.com/shorts/pARU-HVBNMw` | `pARU-HVBNMw`，取 `shorts/` 後的 ID |

### 貼到影片清單最上方

1. 打開 [videos-data.js](videos-data.js)，按右上角鉛筆，或[直接編輯](https://github.com/a19860101/SuguruWeb/edit/main/videos-data.js)。
2. 找到 `const videoLibrary=[`，在它的**下一行、原本第一筆影片之前**貼上下方這一整筆。不要覆蓋原有影片，也不要再加一個 `const videoLibrary`。
3. 把 `YOUR_VIDEO_ID` 換成新影片 ID，改好分類和標題。保留結尾的 `},`，讓新舊兩筆資料用逗號隔開。
4. 按 **Commit changes**。部署後打開「教學影片」，確認縮圖、分類、站內播放及「在 YouTube 觀看」連結。

```js
{
  id: 'YOUR_VIDEO_ID',
  type: 'video',
  category: 'DaVinci Resolve',
  title: 'DaVinci Resolve 動態字幕教學',
  label: 'Subtitle / Tutorial'
},
```

| 欄位 | 填法與作用 |
| --- | --- |
| `id` | 每一筆都要不同，保留 YouTube ID 的大小寫。不要重複加入同一支影片。 |
| `type` | 單支影片填 `'video'`，播放清單填 `'playlist'`。 |
| `category` | 目前可沿用 `'Python'`、`'AI & Automation'`、`'DaVinci Resolve'`。填新名稱會自動新增影片分類按鈕，與文章資料夾分開管理。 |
| `title` | 顯示在卡片和播放器的標題。想讓讀者用「DaVinci Resolve」找到影片，就把這幾個字寫進標題。 |
| `label` | 選填的補充標記，可省略，不參與搜尋。 |

**首頁取清單前 3 筆，包含播放清單。** 想調整順序就移動整筆 `{ ... }`，確認相鄰兩筆之間有逗號。修改標題時保留原本的 ID，舊的 `/videos.html?id=影片ID` 連結仍能使用。標題含英文單引號時，可改用半形雙引號包住整個標題。

## 新增播放清單

在 YouTube 播放清單網址找到 `list=`，複製後方到下一個 `&` 前的字串。同時有 `v=` 和 `list=` 時，前者是單支影片，後者才是整份清單。把下面這筆加進同一個 `videoLibrary`，再更換 ID、分類和標題。

```js
{
  id: 'YOUR_PLAYLIST_ID',
  type: 'playlist',
  category: 'Python',
  title: 'Python 初學者系列',
  label: 'Learning / Playlist'
},
```

播放清單會列在「教學影片 → 播放清單」。若要讓清單內某支影片能被搜尋到，請再用它自己的影片 ID 新增一筆 `video`。

## 新增 HTML 簡報

1. 把可信任的 HTML 簡報與相依的圖片、樣式等附件一起放在 `slides/分類/`，例如 `slides/python/pandas.html`。保留簡報內的相對路徑。
2. 使用 HTML 的 `<title>` 設定名稱，沒有設定時會使用檔名。直接放在 `slides/` 根目錄的簡報不會列入課程。
3. 部署完成後，從首頁下方的課程分類開啟簡報。播放器支援全螢幕、另開視窗和下載 HTML。單獨下載 HTML 不包含外部附件。

## 預覽和發布

- 要**直接發布**，在 GitHub 按 **Commit changes**，選擇直接提交至 `main` 並確認。Netlify 會自動重新建置。
- 要**先預覽再發布**，選擇建立新分支並開啟 Pull Request，目標分支選 `main`。若還要加圖片或修改其他檔案，請切到同一個新分支繼續提交。打開 PR 中 Netlify 提供的 **Deploy Preview**，確認內容後再按 **Merge pull request → Confirm merge**。
- 要**確認正式站**，請到 [Netlify 部署紀錄](https://app.netlify.com/projects/classy-jalebi-9437f0/deploys) 找到對應 `main` 的最新部署。確認發布成功，再打開正式站檢查文章、圖片或影片。預覽網址只用來檢查分支內容。

### 搜尋和常見問題

按右上角放大鏡、`/`、`Ctrl + K` 或 `⌘ + K`。全域搜尋和進階搜尋都**只比對文章與單支教學影片的標題**，不分英文大小寫。多個關鍵字用空格隔開，同一個標題必須包含所有關鍵字。

| 遇到的情況 | 先檢查這裡 |
| --- | --- |
| 正式站仍是舊內容 | 確認變更已進入 `main`，再查看最新部署是否成功。若失敗，開啟部署紀錄查看錯誤檔名和行號。 |
| 找不到文章 | 確認是 `.md` 檔，放在 `notes/分類/` 下。若出現在「所有文章」卻沒出現在首頁，檢查精選設定、日期和前三篇的限制。 |
| 用分類或內文的字找不到 | 改用標題中的字。課程名稱、內文小標、摘要、分類、簡報和播放清單都不列入搜尋。 |
| 文章建置失敗 | 檢查檔頭兩條 `---`、半形冒號後的空格、日期、`type` 和 `featured`。移除空白的 `cover:` 或填入正確路徑。 |
| 影片更新後建置失敗 | 檢查前後兩筆之間的逗號，以及半形引號、大括號和清單最末端的 `];`。 |
| 影片無法播放 | 確認 ID 和類型正確，影片能公開觀看且允許嵌入。也可點「在 YouTube 觀看」核對原片。 |

## 網站維護

- 首頁在 [src/pages/index.astro](src/pages/index.astro)，導覽列和頁尾在 [src/Layout.astro](src/Layout.astro)，配色在 [style.css](style.css)。[文章欄位規則](src/content.config.ts)和[搜尋規則](src/search-index.js)可供維護時查閱。
- 舊的 `course.html`、`reader.html` 會依網址參數導向新頁面。原本的 `notes/python-basics.md` 和 `slides/pandas-intro.html` 仍可透過原網址開啟。
- [netlify.toml](netlify.toml) 指定 Node.js 22、建置指令 `npm run build`、發布目錄 `dist`。網站不需要 Python、額外 CMS 或資料庫。

### 選用的本機預覽

使用 Node.js 22.12 或更新的 22.x 版本。在專案根目錄執行以下指令。

```sh
npm ci
npm run dev
```

依終端機顯示的網址預覽。按 `Ctrl + C` 停止後，可再執行下列指令建置、測試並預覽正式輸出。新增簡報或附件後，請以建置結果確認檔案是否齊全。

```sh
npm test
npm run preview
```

不要把 `node_modules/`、`.astro/` 或 `dist/` 提交到 GitHub。
