# Tako 擴充功能的架構與下載流程

<a name="架構"></a>

[English](Architecture) · [日本語](Architecture.ja) · [简体中文](Architecture.zh-CN) · [繁體中文](Architecture.zh-TW) · [한국어](Architecture.ko)

Tako Manga Downloader 採用 WXT 和 Manifest V3，支援桌面版 Chrome 和 Edge 150 以上版本，以及 Firefox 153 以上版本。兩種版本都會儲存下載佇列。Chrome 和 Edge 使用同一個版本，由背景服務工作執行緒管理佇列，在螢幕外文件（offscreen）中處理章節。Firefox 則由背景事件頁面管理佇列，在頁面裡的隱藏框架中處理章節。

下載章節的操作請見[快速開始](Quick-Start.zh-TW)與[疑難排解](Troubleshooting.zh-TW)。

## 擴充功能組成

| 元件           | 職責                                                           |
| -------------- | -------------------------------------------------------------- |
| 側邊面板與選項 | 章節選取、下載進度、歷史紀錄與設定                             |
| 背景程序       | 管理佇列、已儲存的狀態、權限和瀏覽器下載                       |
| 章節處理       | 取得及處理圖片、建立壓縮檔，在 Chrome 和 Edge 中寫入自選資料夾 |
| 網站整合       | 識別網站、解析作品資料與章節清單、處理圖片                     |

## 原始碼導覽

| 修改內容           | 起點                                                                                                                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 側邊面板與選項     | [`entrypoints/sidepanel/`](https://github.com/oovz/Tako/tree/main/entrypoints/sidepanel), [`entrypoints/options/`](https://github.com/oovz/Tako/tree/main/entrypoints/options) |
| 背景任務           | [`entrypoints/background/`](https://github.com/oovz/Tako/tree/main/entrypoints/background)                                                                                     |
| 圖片處理與封存     | [`entrypoints/offscreen/`](https://github.com/oovz/Tako/tree/main/entrypoints/offscreen)                                                                                       |
| 網站支援           | [`src/site-integrations/`](https://github.com/oovz/Tako/tree/main/src/site-integrations)                                                                                       |
| 領域邏輯           | [`src/domain/`](https://github.com/oovz/Tako/tree/main/src/domain)                                                                                                             |
| 設定與歷史紀錄儲存 | [`src/storage/`](https://github.com/oovz/Tako/tree/main/src/storage)                                                                                                           |
| 共用執行階段服務   | [`src/runtime/`](https://github.com/oovz/Tako/tree/main/src/runtime)                                                                                                           |
| 網站介面           | [`src/types/site-integrations.ts`](https://github.com/oovz/Tako/blob/main/src/types/site-integrations.ts)                                                                      |

開發環境設定與測試請見[貢獻指南](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md)。新增網站支援請參閱[網站整合指南](Site-Integration-Guide.zh-TW)。

## 參考資料

- [Chrome 擴充功能 Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate)
- [Chrome 側邊面板 API](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)
- [Chrome 螢幕外文件（Offscreen）API](https://developer.chrome.com/docs/extensions/reference/api/offscreen)
- [Chrome 下載 API](https://developer.chrome.com/docs/extensions/reference/api/downloads)
- [Microsoft Edge API](https://learn.microsoft.com/en-us/microsoft-edge/extensions/developer-guide/api-support)
- [Firefox 背景指令碼](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Background_scripts)
- [Firefox 側邊欄](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/user_interface/Sidebars)
