# Tako 為什麼需要網站存取與下載權限？

<a name="權限說明"></a>

[English](Permissions) · [日本語](Permissions.ja) · [简体中文](Permissions.zh-CN) · [繁體中文](Permissions.zh-TW) · [한국어](Permissions.ko)

Tako Manga Downloader 需要 Chrome 的授權，才能在支援的網站辨識章節、取得圖片並存檔。設定、佇列和下載紀錄都留在你的瀏覽器裡。

## 網站存取

Tako 會存取支援的網站、網站的 API 和圖片伺服器，也會用到同一網站的其他網域，以便載入作品資料與章節圖片。各站要開啟哪個頁面，可查閱[支援網站](Supported-Sites.zh-TW)。

如果網站需要登入才能閱讀，Tako 可以使用瀏覽器管理的該站登入 Cookie。

MangaDex 預設停用。若在「選項 → 網站整合」中啟用，Chrome 會要求存取 HTTPS 網站，因為 MangaDex 使用位址會變動的社群圖片伺服器。若拒絕，MangaDex 會保持停用。 在 Firefox 裡啟用 MangaDex 時，還要允許 Tako 直接向 MangaDex 回報圖片下載結果。

停用相關整合後，Tako 會移除不再需要的選用網站存取權限。擴充功能安裝時宣告的固定網站權限會保留。你也可以在 Chrome 的擴充功能設定中查看網站存取權限。

## 瀏覽器權限

| 權限                                  | Tako 的用途                                                    |
| ------------------------------------- | -------------------------------------------------------------- |
| `storage`                             | 在瀏覽器設定檔中保留設定、佇列與歷史紀錄                       |
| `unlimitedStorage`                    | 讓佇列與歷史紀錄可超過 Chrome 預設的擴充功能儲存配額           |
| `sidePanel`                           | 在閱讀分頁旁顯示章節選取與下載進度                             |
| `tabs`                                | 讀取分頁網址與標題，以識別支援的漫畫頁面                       |
| `webNavigation`                       | 切換網頁時更新章節清單                                         |
| `scripting`                           | 網址或擷取的頁面不足以提供資料時，讀取支援網站上的必要頁面資訊 |
| `offscreen`                           | 在背景處理圖片、建立封存檔並寫入選定資料夾                     |
| `downloads`                           | 透過 Chrome 下載功能儲存檔案，並確認儲存是否完成               |
| `notifications`                       | 啟用通知時顯示下載通知                                         |
| `alarms`                              | 檢查正在進行的下載                                             |
| `declarativeNetRequestWithHostAccess` | 設定支援圖片伺服器要求的標頭，例如來源頁面                     |

## 資料夾存取

以下步驟適用於 Chrome 的自訂資料夾。桌面版 Firefox 會使用 [Firefox 的下載設定](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#find-files-saved-by-firefox)裡指定的儲存位置。

選擇自訂資料夾時，Chrome 會開啟資料夾選擇器。之後 Tako 可儲存至該資料夾及其子資料夾。所選資料夾的資訊保留在本機，供設定與下載使用。

變更預設資料夾會套用至新任務。現有任務保留原本的資料夾，「再次授權」可恢復該資料夾的存取權限。若任務無法儲存，請參閱[疑難排解](Troubleshooting.zh-TW#資料夾存取權已失效)。

## 隱私權

設定、佇列紀錄與下載歷史都保留在本機。下載請求直接傳送至支援網站與圖片服務。Tako 不使用開發者分析服務，也沒有接收章節內容的伺服器。

啟用 MangaDex 時，Tako 會將 MangaDex@Home 要求的傳輸回報直接傳送至 MangaDex。[隱私權政策](https://github.com/oovz/Tako/blob/main/PRIVACY.md)說明了回報包含的資料。

> 本頁由[英文原文](Permissions)機器翻譯而成。
