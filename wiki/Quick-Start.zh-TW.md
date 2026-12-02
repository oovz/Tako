# 在 Chrome 安裝 Tako，下載第一話漫畫

<a name="快速開始"></a>

[English](Quick-Start) · [日本語](Quick-Start.ja) · [简体中文](Quick-Start.zh-CN) · [繁體中文](Quick-Start.zh-TW) · [한국어](Quick-Start.ko)

在 Chrome 裡用 Tako Manga Downloader 下載漫畫，預設每一話會存成一個 CBZ 檔。先在支援的網站開啟漫畫，再到側邊面板勾選想看的章節。使用桌面版 Firefox 時，請參考[暫時安裝步驟](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#load-tako-in-firefox-for-testing)。

## 安裝 Tako

1. 使用 Chrome 150 或更新版本，開啟 [Chrome 線上應用程式商店的 Tako 頁面](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)。
2. 點選「加到 Chrome」。
3. 開啟 Chrome 擴充功能選單並固定 Tako，方便找到它的圖示。

部分支援網站含有年齡限制的內容。如果 Chrome 線上應用程式商店將 Tako 標為成人內容，請登入符合年齡要求的 Google 帳戶再安裝。

<details>
<summary>安裝 GitHub 發行版本</summary>

1. 開啟 [GitHub Releases](https://github.com/oovz/Tako/releases)，下載所需版本的 Chrome ZIP 檔案。
2. 將檔案解壓縮至電腦上的資料夾。
3. 開啟 `chrome://extensions`，啟用「開發人員模式」。
4. 點選「載入未封裝項目」，選擇解壓縮後的資料夾。

用這個方式安裝時，解壓縮後的資料夾要留在原處，直到移除 Tako。本機建置方式請參閱[貢獻者設定指南](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#quick-setup)。

</details>

## 下載第一個章節

1. 開啟[支援網站](Supported-Sites.zh-TW)上的漫畫。大多數網站要開作品頁，Shonen Jump+（少年ジャンプ＋）則要點進其中一話。
2. 點選 Tako 圖示，開啟 Chrome 側邊面板。
3. 開啟「漫畫」頁，選取想要的章節，再點選「下載」。
4. 在「佇列」頁查看進度，開啟「最近」頁查看已儲存的章節。

側邊面板預設開啟「佇列」。目前分頁是支援的漫畫頁面時，就會出現「漫畫」頁。要看完整的下載紀錄，可以從「最近」頁開啟選項。

用預設設定下載後，開啟 Chrome 下載資料夾裡的 `TMD`，再到作品資料夾裡找 CBZ 檔。可以用漫畫閱讀器開啟，也可以[把作品加進書庫](Reader-Libraries.zh-TW)。

> [!TIP]
> MangaDex 預設停用。請在「選項 → 網站整合」中啟用，同意 Chrome 的網站存取要求並點選「儲存變更」，再返回作品頁。

## 選擇格式

CBZ 是副檔名為 `.cbz` 的 ZIP 檔，裡面是一話漫畫的各頁圖片。用支援 CBZ 的漫畫閱讀器開啟，就能逐頁閱讀。

| 格式       | 儲存結果                     | 適合怎麼用             |
| ---------- | ---------------------------- | ---------------------- |
| **CBZ**    | 每話一個 `.cbz` 檔           | 用漫畫閱讀器離線看     |
| **ZIP**    | 每話一個 `.zip` 壓縮檔       | 解壓縮後取出章節圖片   |
| **不封存** | 每話一個資料夾，每頁一個圖檔 | 直接開啟或複製其中一頁 |

從側邊面板開啟「設定」，或在 Tako 圖示上按滑鼠右鍵並選擇「選項」。在「儲存與檔案」中選擇封存格式，再點選「儲存變更」。

也可以加入作品封面與 ComicInfo.xml 中繼資料，供相容的閱讀器使用。[檔名範本](Template-Macros.zh-TW)可設定資料夾結構與章節命名方式。

## 選擇儲存資料夾

在「選項 → 儲存與檔案」中，保留「使用瀏覽器下載」即可使用 Chrome 的下載位置。若要存到其他位置，請選擇「使用自訂資料夾（File System Access）」並選取資料夾。點選「儲存變更」。如果選擇了自訂資料夾，請在選項中完成設定，並在 Chrome 再次要求存取權限時選擇每次造訪都允許。

使用桌面版 Firefox 時，到 [Firefox 的下載設定](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#find-files-saved-by-firefox)更改儲存位置。

下載期間也能變更這些預設設定。佇列中的任務會保留各自的資料夾與指定的檔名，重試或重新開始時也一樣。若要將章節儲存到其他位置，請變更預設設定並建立新任務。

「資料夾無法使用時使用 Chrome 下載」預設關閉。開啟後，新任務若無法使用指定的資料夾，可以改用 Chrome 下載。一旦任務嘗試把檔案寫進資料夾，就無法再切換。

## 管理下載

若要再加一批，開啟另一部作品，或在目前的作品多選幾個章節，再點選「下載」。Tako 依佇列逐章處理。下載時請保持 Chrome 執行。 想讓某一批章節先下載，可以在「佇列」拖曳等待中任務旁的排序按鈕，或點選按鈕直接輸入順序。

- 使用「重試失敗章節」，再次嘗試任務中未完成的部分。僅儲存部分內容的章節會從頭開始。
- 使用「重新開始任務」，再次下載該任務的所有章節。
- 點選「取消下載」可停止剩下的工作。已存好的檔案會保留，Chrome 已接手的下載也會繼續。
- 在選項中開啟「活動與記錄」，查看過往的任務與章節紀錄。

資料夾存取錯誤、中斷的工作或「先前已處理」結果，請參閱[疑難排解](Troubleshooting.zh-TW)。

> 本頁由[英文原文](Quick-Start)機器翻譯而成。
