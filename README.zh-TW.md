<div align="center">

<img src="public/icon/128.png" alt="Tako 標誌" width="112" />

# Tako Manga Downloader

**看到喜歡的漫畫，直接從網頁存下來。**

免費開源的瀏覽器漫畫下載擴充功能，支援 Chrome、Microsoft Edge 與 Firefox。在側邊面板就能批次勾選 19 個支援網站的章節，存成含封面與 `ComicInfo.xml` 的 CBZ、ZIP，或每一頁單獨存成圖檔。

<a href="https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb"><img src="assets/readme/chrome-web-store-badge.png" alt="將 Tako 加入 Chrome 或 Edge" width="206" /></a>
<a href="https://addons.mozilla.org/zh-TW/firefox/addon/tako-manga-downloader/"><img src="assets/readme/firefox-add-ons-badge.svg" alt="將 Tako 加入 Firefox" width="167" /></a>

Chrome 與 Microsoft Edge（150+） · 桌面版 Firefox（153+） · [其他瀏覽器](#tako-支援哪些瀏覽器)

[![GitHub release](https://img.shields.io/github/v/release/oovz/Tako?style=flat-square)](https://github.com/oovz/Tako/releases/latest) [![CI](https://img.shields.io/github/actions/workflow/status/oovz/Tako/ci.yml?branch=main&style=flat-square)](https://github.com/oovz/Tako/actions/workflows/ci.yml) [![MIT License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[快速開始](https://github.com/oovz/Tako/wiki/Quick-Start.zh-TW) · [使用說明](https://github.com/oovz/Tako/wiki/Home.zh-TW)

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

<picture>
  <source media="(prefers-reduced-motion: no-preference)" srcset="assets/readme/tako-overview.zh-TW.webp" />
  <img src="assets/store/zh_TW/screenshot-01-selection-1280x800.png" alt="勾選章節並按下下載後，Tako 會切到佇列顯示下載進度。完成後打開 CBZ 檔，離線看漫畫。" />
</picture>

[觀看 Tako 功能介紹影片（MP4）](assets/readme/tako-overview.zh-TW.mp4)

</div>

## 收藏想讀的章節

逛漫畫網站時，可以把不同作品的章節依話或依卷加進側邊面板的佇列。下載時照樣能繼續逛，並直接沿用瀏覽器登入狀態，沒有廣告，也不做使用追蹤。

- 📚 **直接用習慣的漫畫閱讀器看。** 預設每章存成一個 CBZ 檔，可附上封面與 `ComicInfo.xml` 中繼資料（含網站提供的章節標題、話數、發布日期與作品資訊）。也能選 ZIP 壓縮檔，或每一頁分開存成圖檔。
- 📁 **自動整理並直存書庫。** 在「儲存與檔案」先預覽資料夾與檔名範本，設定好後新下載就會自動歸檔。使用 Chrome 或 Edge 時，還可直接指定自訂資料夾，不必再從下載資料夾搬移檔案。
- 🔄 **在側邊面板掌控下載。** 在「佇列」調整等待任務的順序，只重試失敗章節而不用重抓已完成的部分，剛存好的章節可在「最近」找到。

## 批次下載漫畫章節

1. [在你的瀏覽器中安裝 Tako](#tako-支援哪些瀏覽器)。
2. 到支援的網站打開漫畫。漫畫櫃（ManHuaGui）要開作品頁，其他網站可查[各站使用指南](https://github.com/oovz/Tako/wiki/Supported-Sites.zh-TW)。
3. 點選 Tako 圖示，在側邊面板的「漫畫」分頁勾選章節，再按「下載」。
4. 下載時請讓瀏覽器保持開啟。在「佇列」可以看進度，要找剛存好的章節就打開「最近」。

請只下載你能在該站網頁閱讀器裡直接閱讀，也有權儲存的章節。預設格式是 CBZ；要更換格式或指定資料夾，先開啟「選項 → 儲存與檔案」，修改後按「儲存變更」，再把新章節加進佇列。

## 用習慣的漫畫閱讀器看

以 CBZ 整理書庫時，每部作品建一個資料夾，每一話放一個檔案。

- 使用 **Komga 或 Kavita** 時，將作品資料夾放進書庫目錄，再掃描新章節。
- 使用 **Mihon 或 Tachiyomi** 時，將作品資料夾複製到本機來源的目錄。
- 用 **Panels、YACReader 或 CDisplayEx** 直接開啟 CBZ。

[依閱讀器設定資料夾和檔名](https://github.com/oovz/Tako/wiki/Reader-Libraries.zh-TW)。

## 支援網站

Tako 支援以下 19 個網站。各站適用的頁面不同，請參閱[網站使用指南](https://github.com/oovz/Tako/wiki/Supported-Sites.zh-TW)。

<details>
<summary>查看全部 19 個支援網站</summary>

| 網站英文名稱                                                                     | 網站原名               |
| -------------------------------------------------------------------------------- | ---------------------- |
| [aimanhua](https://github.com/oovz/Tako/wiki/Save-From-aimanhua#简体中文)        | 我爱漫画               |
| [COMIC nettai](https://github.com/oovz/Tako/wiki/Save-From-COMIC-nettai)         | COMIC熱帯              |
| [Coolmic](https://github.com/oovz/Tako/wiki/Save-From-Coolmic)                   | Coolmic                |
| [copy3000](https://github.com/oovz/Tako/wiki/Save-From-copy3000#繁體中文)        | 拷貝漫畫               |
| [DM5](https://github.com/oovz/Tako/wiki/Save-From-DM5#简体中文)                  | 动漫屋                 |
| [FUHOUSE](https://github.com/oovz/Tako/wiki/Save-From-FUHOUSE#简体中文)          | 香香腐宅               |
| [MANGA MILLION](https://github.com/oovz/Tako/wiki/Save-From-MANGA-MILLION)       | MANGA MILLION          |
| [MANGA Plus by SHUEISHA](https://github.com/oovz/Tako/wiki/Save-From-MANGA-Plus) | MANGA Plus by SHUEISHA |
| [mangabz](https://github.com/oovz/Tako/wiki/Save-From-mangabz#繁體中文)          | Māngabz                |
| [MangaDex](https://github.com/oovz/Tako/wiki/Save-From-MangaDex#繁體中文)        | MangaDex               |
| [Mangago](https://github.com/oovz/Tako/wiki/Save-From-Mangago)                   | Mangago                |
| [MangaHere](https://github.com/oovz/Tako/wiki/Save-From-MangaHere)               | MangaHere              |
| [MangaKakalot](https://github.com/oovz/Tako/wiki/Save-From-MangaKakalot)         | MangaKakalot           |
| [MangaNato](https://github.com/oovz/Tako/wiki/Save-From-MangaNato)               | MangaNato              |
| [ManHuaGui](https://github.com/oovz/Tako/wiki/Save-From-ManHuaGui#繁體中文)      | 看漫画/漫画柜          |
| [MYCOMIC](https://github.com/oovz/Tako/wiki/Save-From-MYCOMIC#繁體中文)          | 我的漫畫               |
| [pixiv COMIC](https://github.com/oovz/Tako/wiki/Save-From-pixiv-COMIC)           | pixivコミック          |
| [Shonen Jump+](https://github.com/oovz/Tako/wiki/Save-From-Shonen-Jump-Plus)     | 少年ジャンプ＋         |
| [zaimanhua](https://github.com/oovz/Tako/wiki/Save-From-zaimanhua#简体中文)      | 再漫画                 |

</details>

## 常見問題

### Tako 支援哪些瀏覽器？

- **Chrome 和 Microsoft Edge（150 以上版本）。** 從 Chrome 線上應用程式商店安裝，或手動載入 GitHub Releases 的 Chrome 壓縮檔。[安裝步驟](https://github.com/oovz/Tako/wiki/Quick-Start.zh-TW#安裝-tako)
- **桌面版 Firefox（153 以上版本）。** 從 Firefox 附加元件網站安裝 Tako。請使用一般視窗和預設容器。[Tako 的 Firefox 附加元件頁面](https://addons.mozilla.org/zh-TW/firefox/addon/tako-manga-downloader/)
- **其他以 Chromium 為基礎的瀏覽器。** 同樣可以使用；是否支援側邊面板與自訂資料夾取決於對應瀏覽器。

介面提供繁體中文、簡體中文、日文、韓文和英文。

### 打開網站後，為什麼側邊面板沒有「漫畫」分頁？

只有在目前分頁開啟 Tako 支援的漫畫頁面時，側邊面板才會顯示「漫畫」分頁（章節清單還在載入時也可能先出現）。例如，pixiv COMIC 要開作品頁，Shonen Jump+（少年ジャンプ＋）要點進其中一話。若開對了頁面仍看不到「漫畫」分頁，可到「選項 → 網站整合」確認該站是否已啟用。[查看各站要開哪個頁面](https://github.com/oovz/Tako/wiki/Supported-Sites.zh-TW)。

### 如何下載 MangaDex 的章節？

MangaDex 預設關閉。到「選項 → 網站整合」啟用，依提示允許存取網站，再按「儲存變更」。使用 Firefox 時，也需要同意 Tako 向 MangaDex 回報圖片下載結果。設定好之後，就能在 MangaDex 的作品頁勾選章節。[MangaDex 設定與章節語言篩選](https://github.com/oovz/Tako/wiki/Save-From-MangaDex#繁體中文)。

### 下載的漫畫存在哪裡？

預設會存到瀏覽器下載資料夾裡的 `TMD/<作品名>/<章節標題>.cbz`。使用 Chrome 或 Edge 時，可以在「選項 → 儲存與檔案」替新任務指定資料夾。已經加入佇列的任務仍會存到原來的資料夾。使用 Firefox 時，請在瀏覽器設定裡變更下載位置。

### Tako 會把我的閱讀或下載紀錄傳給開發者嗎？

不會。設定、佇列和下載紀錄都存在瀏覽器裡。Tako 沒有廣告，也不會傳送使用統計給開發者。下載時會直接連到漫畫網站和圖片伺服器。如果圖片由 MangaDex 的圖片網路 MangaDex@Home 提供，Tako 會依該站要求，直接回報圖片下載結果。[隱私權政策（英文）](PRIVACY.md)

## 說明與支援

[第一次下載](https://github.com/oovz/Tako/wiki/Quick-Start.zh-TW) · [資料夾與檔名](https://github.com/oovz/Tako/wiki/Template-Macros.zh-TW) · [下載疑難排解](https://github.com/oovz/Tako/wiki/Troubleshooting.zh-TW) · [權限說明](https://github.com/oovz/Tako/wiki/Permissions.zh-TW) · [隱私權政策（英文）](PRIVACY.md)

[回報問題或建議支援網站](https://github.com/oovz/Tako/issues/new/choose)。本機安裝與開發方式，請參閱[貢獻指南（英文）](CONTRIBUTING.md)。

[軟體授權（MIT）](LICENSE) · 漫畫原作 [Give My Regards to Black Jack — SHUHO SATO](https://www.densho810.com/free/)
