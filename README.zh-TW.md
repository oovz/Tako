<div align="center">

<img src="public/icon/128.png" alt="Tako 標誌" width="112" />

# Tako Manga Downloader

**看到喜歡的漫畫，直接從網頁存下來。**

Tako 是下載漫畫的瀏覽器擴充功能。在側邊面板選好章節，可以把每一話存成一個 CBZ 或 ZIP 檔，也可以把每一頁分開存成圖檔。

<a href="https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb"><img src="https://developer.chrome.com/static/docs/webstore/branding/image/iNEddTyWiMfLSwFD6qGq.png" alt="將 Tako 加入 Chrome" width="206" /></a>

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

逛漫畫網站時，可以把不同作品想看的章節陸續加進 Chrome 側邊面板的佇列。下載時可以繼續逛，存好後就能離線看。

- 📚 **用喜歡的應用程式閱讀。** 想用漫畫閱讀器看就選 CBZ，想解壓縮後看各頁圖片就選 ZIP，也可以把每一頁分開存成圖檔。CBZ 還能附上封面，用 `ComicInfo.xml` 記下網站提供的章節標題、發布日期等資料。
- 📁 **自動整理書庫。** 在「儲存與檔案」裡預覽資料夾和檔名。設定好範本，新下載的章節就會照這個規則存放。
- 🔄 **在側邊面板管理下載。** 在「佇列」調整還在排隊的下載順序，或重試還沒下載完的章節。想找剛存好的章節，打開「最近」就能看到。

## 批次下載漫畫章節

1. 使用 Chrome 150 以上版本，[從 Chrome 線上應用程式商店安裝 Tako](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)。
2. 到支援的網站打開漫畫。漫畫櫃（ManHuaGui）要開作品頁，其他網站可查[各站使用指南](https://github.com/oovz/Tako/wiki/Supported-Sites.zh-TW)。請只下載你有權儲存、也能在該站網頁閱讀器裡讀到的章節。
3. 點選 Tako 圖示，在側邊面板的「漫畫」頁勾選章節，再按「下載」。
4. 下載時請讓 Chrome 保持開啟。在「佇列」可以看進度，要找剛存好的章節就打開「最近」。

預設格式是 CBZ。要換格式，先開啟「選項 → 儲存與檔案」，選好格式並按「儲存變更」，再把章節加進佇列。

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

### Chrome 和 Firefox 都可以安裝 Tako 嗎？

Chrome 150 以上版本可以[從 Chrome 線上應用程式商店安裝](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)，也可以[手動載入 GitHub Releases 的 Chrome 壓縮檔](https://github.com/oovz/Tako/wiki/Quick-Start.zh-TW)。桌面版 Firefox 153 以上版本可以[暫時安裝測試版](CONTRIBUTING.md#load-tako-in-firefox-for-testing)，試用側邊欄。重新啟動 Firefox 後，需要重新載入擴充功能。

介面提供繁體中文、簡體中文、日文、韓文和英文。

### 打開網站後，為什麼側邊面板沒有「漫畫」分頁？

請在目前分頁打開 Tako 支援的漫畫頁面。章節清單還在載入時，側邊面板就可能顯示「漫畫」。例如，pixiv COMIC 要開作品頁，少年ジャンプ＋則要點進其中一話。若開對了頁面仍看不到「漫畫」，可到「選項 → 網站整合」確認該站是否已啟用。[查看各站要開哪個頁面](https://github.com/oovz/Tako/wiki/Supported-Sites.zh-TW)。

### 如何下載 MangaDex 的章節？

MangaDex 預設關閉。到「選項 → 網站整合」啟用，依提示允許存取網站，再按「儲存變更」。使用 Firefox 時，也需要同意 Tako 向 MangaDex 回報圖片下載結果。設定好之後，就能在 MangaDex 的作品頁勾選章節。[MangaDex 設定與章節語言篩選](https://github.com/oovz/Tako/wiki/Save-From-MangaDex#繁體中文)。

### 下載的漫畫存在哪裡？

預設會存到瀏覽器下載資料夾裡的 `TMD/<作品名>/<章節標題>.cbz`。使用 Chrome 時，可以在「選項 → 儲存與檔案」替新工作指定資料夾。已經加入佇列的工作仍會存到原來的資料夾。使用 Firefox 時，請在瀏覽器設定裡變更下載位置。

### Tako 會把我的閱讀或下載記錄傳給開發者嗎？

不會。設定、佇列和下載記錄都存在瀏覽器裡。Tako 沒有廣告，也不會傳送使用統計給開發者。下載時會直接連到漫畫網站和圖片伺服器。如果圖片由 MangaDex 的圖片網路 MangaDex@Home 提供，Tako 會依該站要求，直接回報圖片下載結果。[隱私權政策（英文）](PRIVACY.md)

## 需要協助時

[第一次下載](https://github.com/oovz/Tako/wiki/Quick-Start.zh-TW) · [資料夾與檔名](https://github.com/oovz/Tako/wiki/Template-Macros.zh-TW) · [下載疑難排解](https://github.com/oovz/Tako/wiki/Troubleshooting.zh-TW) · [權限說明](https://github.com/oovz/Tako/wiki/Permissions.zh-TW) · [隱私權政策](PRIVACY.md)

[回報問題或建議支援網站](https://github.com/oovz/Tako/issues/new/choose)。本機安裝與開發方式，請參閱[貢獻指南](CONTRIBUTING.md)。

[軟體授權（MIT）](LICENSE) · 漫畫原作 [Give My Regards to Black Jack — SHUHO SATO](https://www.densho810.com/free/)
