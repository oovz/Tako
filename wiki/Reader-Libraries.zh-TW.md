# 在 Komga、Kavita 或 Mihon 閱讀 Tako 儲存的 CBZ

<a name="在漫畫閱讀器裡開啟-cbz"></a>

[English](Reader-Libraries) · [日本語](Reader-Libraries.ja) · [简体中文](Reader-Libraries.zh-CN) · [繁體中文](Reader-Libraries.zh-TW) · [한국어](Reader-Libraries.ko)

要在 Komga、Kavita 或 Mihon 閱讀下載好的漫畫，先用 Tako 將每一話存成一個 CBZ 檔，同一部作品的檔案放在同一個資料夾。Komga 和 Kavita 會在掃描書庫時找到這些章節。使用 Mihon 時，把作品資料夾複製到 Android 裝置的本機來源目錄。

## 用話數為檔案命名

1. 在 Tako 的**選項 → 儲存與檔案**中選取 **CBZ**。開啟**包含 ComicInfo.xml**，閱讀器就能讀取章節資訊。開啟**包含系列封面**後，Tako 也會把能取得的封面存進檔案。
2. 將**儲存子資料夾路徑**設為 `TMD/<SERIES_TITLE>`，將**壓縮檔檔名**設為 `<SERIES_TITLE> ch<CHAPTER_NUMBER_PAD3>`。如果網站只有各話標題，沒有話數，就改用 `<CHAPTER_TITLE>` 當檔名。Tako 會自動加上副檔名。
3. 點選**儲存變更**，再把章節加入佇列。以《Give My Regards to Black Jack》的前三話為例，檔名如下。

```text
TMD/
└── Give My Regards to Black Jack/
    ├── Give My Regards to Black Jack ch001.cbz
    ├── Give My Regards to Black Jack ch002.cbz
    └── Give My Regards to Black Jack ch003.cbz
```

## 將漫畫加入書庫

- **Komga**：將 `TMD` 放在伺服器能存取的位置，把它設為書庫目錄並掃描。Komga 會把同一作品資料夾裡的章節歸在一起。[Komga 書庫掃描說明](https://komga.org/docs/guides/scan-analysis-refresh/)
- **Kavita**：將 `TMD` 加入 Manga 類型的書庫並掃描。如果 CBZ 的中繼資料裡沒有話數，Kavita 可以從檔名中的 `ch001` 判斷這是第幾話。[Kavita 檔案命名說明](https://wiki.kavitareader.com/guides/scanner/managefiles/)
- **Mihon**：在 Android 裝置上，將作品資料夾複製到 Mihon 儲存位置下的 `local`。從**探索 → 來源 → 本機來源**開啟作品。日後加入新章節，在章節清單往下拉即可更新。[Mihon 本機來源說明](https://mihon.app/docs/guides/local-source/)

![《Give My Regards to Black Jack》的三個 CBZ 檔，以及第一話壓縮檔裡的中繼資料和圖片](https://raw.githubusercontent.com/oovz/Tako/main/assets/store/zh_TW/screenshot-03-library-1280x800.png)

## ComicInfo.xml 裡有哪些資料

CBZ 根目錄下的 `ComicInfo.xml` 會記錄作品名稱（`Series`）、章節標題（`Title`）、來源網址（`Web`）、頁數（`PageCount`）、格式（`Format`）、漫畫閱讀方向資訊（`Manga`）和檔案產生紀錄（`Notes`）。如果 CBZ 含有作品封面，`Pages` 中的第一張圖會標上 `FrontCover`。

網站有提供時，Tako 也會寫入以下資料。

- 話數、總話數、卷數及日期：`Number`、`Count`、`Volume`、`Year`、`Month`、`Day`。有章節公開日期時，會優先採用該日期，其次才用作品年份。
- 作者、繪者、出版社、出版品牌和掃譯資訊：`Writer`、`Penciller`、`Publisher`、`Imprint`、`ScanInformation`。
- 簡介、類型、語言、年齡分級、讀者評分和黑白標記：`Summary`、`Genre`、`LanguageISO`、`AgeRating`、`CommunityRating`、`BlackAndWhite`。

各閱讀器顯示的欄位有所不同。其他整理方式請見[資料夾與檔名範本](Template-Macros.zh-TW)。
