# Tako 支援哪些漫畫網站？要開啟哪個頁面？

<a name="支援網站"></a>

[English](Supported-Sites) · [日本語](Supported-Sites.ja) · [简体中文](Supported-Sites.zh-CN) · [繁體中文](Supported-Sites.zh-TW) · [한국어](Supported-Sites.ko)

Tako Manga Downloader 支援 19 個漫畫網站。多數網站要從作品頁開啟章節清單，少年ジャンプ＋則要先點進其中一話。點選下表的網站名稱，可以查看該站的下載步驟，以及哪些章節可以儲存。

## 網站清單

MangaDex 預設關閉。請先[在選項裡啟用](#啟用選用網站)，再開啟作品頁。

| 網站                                                         | 支援的頁面類型         |
| ------------------------------------------------------------ | ---------------------- |
| [MangaDex](Save-From-MangaDex#繁體中文)                      | 作品頁                 |
| [pixiv COMIC（pixivコミック）](Save-From-pixiv-COMIC)        | 作品頁                 |
| [Shonen Jump+（少年ジャンプ＋）](Save-From-Shonen-Jump-Plus) | 單話頁                 |
| [ManHuaGui（看漫画/漫画柜）](Save-From-ManHuaGui#繁體中文)   | 漫畫詳細資料頁         |
| [COMIC nettai（COMIC熱帯）](Save-From-COMIC-nettai)          | 書籍頁                 |
| [MANGA MILLION](Save-From-MANGA-MILLION)                     | 作品頁                 |
| [FUHOUSE（香香腐宅）](Save-From-FUHOUSE#简体中文)            | 書籍詳細資料頁         |
| [Mangago](Save-From-Mangago)                                 | 作品頁                 |
| [MangaNato](Save-From-MangaNato)                             | 作品頁                 |
| [MangaKakalot](Save-From-MangaKakalot)                       | 作品頁                 |
| [Coolmic](Save-From-Coolmic)                                 | 網頁版作品頁           |
| [MANGA Plus by SHUEISHA](Save-From-MANGA-Plus)               | 網頁版作品頁           |
| [DM5（动漫屋）](Save-From-DM5#简体中文)                      | 作品頁                 |
| [zaimanhua（再漫画）](Save-From-zaimanhua#简体中文)          | 漫畫詳細資料頁或閱讀頁 |
| [copy3000（拷貝漫畫）](Save-From-copy3000#繁體中文)          | 作品頁                 |
| [MYCOMIC（我的漫畫）](Save-From-MYCOMIC#繁體中文)            | 作品頁                 |
| [mangabz（Māngabz）](Save-From-mangabz#繁體中文)             | 作品頁                 |
| [MangaHere](Save-From-MangaHere)                             | 作品頁                 |
| [aimanhua（我爱漫画）](Save-From-aimanhua#简体中文)          | 漫畫詳細資料頁         |

## 網域與章節歷史

- **zaimanhua（再漫画）：** 同一作品與章節的歷史在 `www.zaimanhua.com` 與 `manhua.zaimanhua.com` 之間共用。
- **copy3000（拷貝漫畫）：** 同一作品與章節的歷史在 `www.copy3000.com` 與 `www.copy4000.com` 之間共用。
- **MangaHere：** 請開啟 `newm.mangahere.cc`。舊版 `m.mangahere.cc` 閱讀器不受支援。
- **MangaNato 與 MangaKakalot：** 各自在「選項 → 網站整合」中設有獨立開關，章節歷史也各自獨立。
- **ManHuaGui（看漫画/漫画柜）：** 支援 `www.manhuagui.com` 與 `manhuagui.com`。請開啟漫畫詳細資料頁以選取章節。

## 啟用選用網站

1. 開啟 Tako 的「選項 → 網站整合」。
2. 開啟 MangaDex，允許存取 HTTPS 網站。如果使用 Firefox，還需要同意 Tako 將圖片下載結果直接傳給 MangaDex。
3. 點選「儲存變更」。
4. 返回 MangaDex 作品頁，再開啟 Tako。

MangaDex 使用位址會變動的圖片伺服器，因此瀏覽器會要求存取 HTTPS 網站。詳情請參閱[權限說明](Permissions.zh-TW)。你也可以保持 MangaDex 停用，繼續使用其他網站。

## 網站存取與無法使用的章節

能存下哪些章節，取決於該站的網頁閱讀器開放哪些內容給你。帳號權限和地區限制也會影響結果。有些網站需要先登入，Tako 會沿用瀏覽器裡的登入狀態，下載時請別登出或切換帳號。付費或受限制的章節，請先確認你能在網頁閱讀器裡打開。網頁版和 App 的訂閱規則可能不同。

ManHuaGui（看漫画/漫画柜）除了帳號登入外，另有成人內容同意提示。請先在網站上確認這項提示，再重新開啟漫畫詳細資料頁和 Tako。

copy3000（拷貝漫畫）的章節清單有時會暫時變成空白。在網站上以訪客身分閱讀時，也可能看不到章節。此時請等待網站恢復顯示章節，再於 Tako 重新載入作品頁。

若 Tako 找不到作品，請確認頁面類型符合上方表格。例如，MangaDex 需要作品頁，ManHuaGui（看漫画/漫画柜）需要漫畫詳細資料頁。若仍無法載入清單，請參閱[疑難排解](Troubleshooting.zh-TW)。

網站的頁面與圖片服務可能會變更。請透過[錯誤回報表單](https://github.com/oovz/Tako/issues/new?template=bug_report.md)提供網站名稱及公開範例網址，回報問題。

## 建議新增網站

[在 GitHub 建議支援網站](https://github.com/oovz/Tako/issues/new?template=feature_request.md)。貢獻者可參閱[網站整合指南](Site-Integration-Guide.zh-TW)新增支援。
