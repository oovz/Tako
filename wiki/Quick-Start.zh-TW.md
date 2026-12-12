# 安裝 Tako，下載第一話漫畫

<a name="快速開始"></a>

[English](Quick-Start) · [日本語](Quick-Start.ja) · [简体中文](Quick-Start.zh-CN) · [繁體中文](Quick-Start.zh-TW) · [한국어](Quick-Start.ko)

Tako Manga Downloader 預設每一話會存成一個 CBZ 檔。先在支援的網站開啟漫畫，再到側邊面板或側邊欄勾選想看的章節。

## 安裝 Tako

- **Chrome 150 以上版本。** 開啟 [Chrome 線上應用程式商店的 Tako 頁面](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)，點選「加到 Chrome」。
- **Microsoft Edge 150 以上版本。** 開啟 [Chrome 線上應用程式商店的 Tako 頁面](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)，點選「取得」。如果看到提示，請允許來自其他市集的擴充功能，再選擇「新增擴充功能」。[Microsoft 安裝說明](https://support.microsoft.com/zh-tw/edge/add-turn-off-or-remove-extensions-in-microsoft-edge)
- **桌面版 Firefox 153 以上版本。** 在一般視窗的預設容器中開啟 [Tako 的 Firefox 附加元件頁面](https://addons.mozilla.org/zh-TW/firefox/addon/tako-manga-downloader/)，點選「新增至 Firefox」，再確認安裝。

可以從瀏覽器的擴充功能選單把 Tako 釘選到工具列。其他以 Chromium 為基礎的瀏覽器也可以使用，是否支援側邊面板與自訂資料夾取決於對應瀏覽器。

部分支援網站含有年齡限制的內容。如果 Chrome 線上應用程式商店將 Tako 標為成人內容，請登入符合年齡要求的 Google 帳戶再安裝。

<details>
<summary>在 Chrome 或 Edge 安裝 GitHub 發行版本</summary>

1. 開啟 [GitHub Releases](https://github.com/oovz/Tako/releases)，下載所需版本的 Chrome ZIP 檔案。
2. 將檔案解壓縮至電腦上的資料夾。
3. 在 Chrome 開啟 `chrome://extensions`，或在 Edge 開啟 `edge://extensions`，啟用「開發人員模式」。
4. 點選「載入未封裝項目」，選擇解壓縮後的資料夾。

用這個方式安裝時，解壓縮後的資料夾要留在原處，直到移除 Tako。[本機建置指南（英文）](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#quick-setup) · [Microsoft 側載說明](https://learn.microsoft.com/zh-tw/microsoft-edge/extensions/getting-started/extension-sideloading)

</details>

## 下載第一個章節

1. 開啟[支援網站](Supported-Sites.zh-TW)上的漫畫。大多數網站要開作品頁，Shonen Jump+（少年ジャンプ＋）則要點進其中一話。
2. 點選 Tako 圖示，開啟 Chrome 或 Edge 的側邊面板，或 Firefox 的側邊欄。
3. 開啟「漫畫」頁，選取想要的章節，再點選「下載」。
4. 在「佇列」頁查看進度，開啟「最近」頁查看已儲存的章節。

側邊面板預設開啟「佇列」。目前分頁是支援的漫畫頁面時，就會出現「漫畫」頁。要看完整的下載紀錄，可以從「最近」頁開啟選項。

用預設設定下載後，開啟瀏覽器下載資料夾裡的 `TMD`，再到作品資料夾裡找 CBZ 檔。可以用漫畫閱讀器開啟，也可以[把作品加進書庫](Reader-Libraries.zh-TW)。

> [!TIP]
> MangaDex 預設停用。請在「選項 → 網站整合」中啟用，允許網站存取。使用 Firefox 時，也需要允許 Tako 向 MangaDex 回報圖片下載結果。點選「儲存變更」，再返回作品頁。

## 選擇格式

CBZ 是副檔名為 `.cbz` 的 ZIP 檔，裡面是一話漫畫的各頁圖片。用支援 CBZ 的漫畫閱讀器開啟，就能逐頁閱讀。

| 格式       | 儲存結果                     | 適合怎麼用             |
| ---------- | ---------------------------- | ---------------------- |
| **CBZ**    | 每話一個 `.cbz` 檔           | 用漫畫閱讀器離線看     |
| **ZIP**    | 每話一個 `.zip` 壓縮檔       | 解壓縮後取出章節圖片   |
| **不封存** | 每話一個資料夾，每頁一個圖檔 | 直接開啟或複製其中一頁 |

從側邊面板或 Firefox 側邊欄點選「設定」（或在 Chrome、Edge 的 Tako 圖示上按右鍵選擇「選項」）。在「儲存與檔案」中選擇封存格式，再點選「儲存變更」。

也可以加入作品封面與 `ComicInfo.xml` 中繼資料，供相容的閱讀器使用。[檔名範本](Template-Macros.zh-TW)可設定資料夾結構與章節命名方式。

## 選擇儲存資料夾

在 Chrome 或 Edge 的「選項 → 儲存與檔案」中，預設會存到瀏覽器的下載資料夾。若要直接存到其他資料夾，請開啟「儲存至資料夾」，點選「選擇資料夾」，再按「儲存變更」，並依提示完成資料夾權限設定。[資料夾存取說明](Permissions.zh-TW#資料夾存取)

使用桌面版 Firefox 時，請在 [Firefox 下載設定](https://support.mozilla.org/kb/where-find-and-manage-downloaded-files-firefox)中變更「儲存檔案至」位置。

下載期間也能變更這些預設設定。佇列中的任務會保留各自的資料夾與指定的檔名，重試或重新開始時也一樣。在 Chrome 和 Edge 中，新任務也會記住建立時是否顯示「另存新檔」對話框。若要將章節儲存到其他位置，請變更預設設定並建立新任務。

「資料夾無法使用時使用瀏覽器下載」預設關閉。開啟後，新任務若無法使用指定的資料夾，可以改用瀏覽器下載。一旦任務開始把檔案寫進資料夾，就無法再切換。

## 管理下載

若要再加一批，開啟另一部作品，或在目前的作品多選幾個章節，再點選「下載」。Tako 依佇列逐章處理。下載時請讓瀏覽器保持開啟。想讓某一批章節先下載，可以在「佇列」拖曳等待中任務旁的排序按鈕，或點選按鈕直接輸入順序。

- 使用「重試失敗章節」，再次嘗試任務中未完成的部分。僅儲存部分內容的章節會從頭開始。
- 使用「重新開始任務」，再次下載該任務的所有章節。
- 點選「取消下載」可停止尚未開始的部分。已存好的檔案會保留，瀏覽器已接手的下載也會繼續。
- 開啟「選項 → 活動與紀錄」，查看所有保留的任務。在「章節記錄」中點選「下一頁」，即可查看較早的記錄，每頁 20 筆。清除任務歷史後，章節記錄仍會保留。

資料夾存取錯誤、中斷的任務或「先前已處理」結果，請參閱[疑難排解](Troubleshooting.zh-TW)。
