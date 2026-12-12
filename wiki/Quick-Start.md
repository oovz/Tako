# Install Tako and download your first manga chapter

<a name="quick-start"></a>

[English](Quick-Start) · [日本語](Quick-Start.ja) · [简体中文](Quick-Start.zh-CN) · [繁體中文](Quick-Start.zh-TW) · [한국어](Quick-Start.ko)

Tako Manga Downloader saves one CBZ per chapter by default. Open a supported manga page and choose the chapters you want in the side panel or sidebar.

## Install Tako

- **Chrome 150 or later.** Open [Tako on the Chrome Web Store](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb) and select **Add to Chrome**.
- **Microsoft Edge 150 or later.** Open [Tako on the Chrome Web Store](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb) and select **Get** or **Get extension**. If prompted, allow extensions from other stores, then select **Add extension**. [Microsoft’s installation guide](https://support.microsoft.com/en-us/edge/add-turn-off-or-remove-extensions-in-microsoft-edge)
- **Desktop Firefox 153 or later.** In a regular window with the default container, open [Tako on Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/tako-manga-downloader/). Select **Add to Firefox**, then confirm the installation.

Pin the Tako icon to the toolbar from your browser’s Extensions menu. Tako also works in other Chromium-based browsers, with side panel and custom folder support depending on your browser.

Some supported sites carry age-restricted content. If the Chrome Web Store lists Tako as mature, sign in with an eligible adult Google Account to install it.

<details>
<summary>Install a GitHub release in Chrome or Edge</summary>

1. Open [GitHub Releases](https://github.com/oovz/Tako/releases) and download the Chrome ZIP file for the release you want.
2. Extract it to a folder on your computer.
3. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge and turn on **Developer mode**.
4. Click **Load unpacked** and select the extracted folder.

Keep that folder in place while the extension is installed. [Build Tako locally](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#quick-setup) · [Microsoft’s sideloading guide](https://learn.microsoft.com/en-us/microsoft-edge/extensions/getting-started/extension-sideloading)

</details>

## Download your first chapter

1. Open a manga on a [supported site](Supported-Sites). Most sites use the series page; Shonen Jump+ (少年ジャンプ＋) uses an episode page.
2. Click the Tako icon to open the side panel in Chrome or Edge, or the sidebar in Firefox.
3. Open **Manga**, select the chapters you want, and click **Download**.
4. Follow progress in **Queue**. Open **Recent** to see saved chapters.

The side panel opens on **Queue**. The **Manga** tab appears when the active tab contains a supported series. From **Recent**, you can open the full download history in Options.

With the default settings, open your browser’s downloads folder, then `TMD` and the folder for your series. Open the CBZ file in your comic reader or [add the series to your library](Reader-Libraries).

> [!TIP]
> MangaDex is off by default. Enable it in **Options → Site Integrations** and grant site access. In Firefox, also allow Tako to send image delivery reports to MangaDex. Click **Save Changes** before returning to the series page.

## Choose a format

A CBZ is a ZIP archive of comic pages with a `.cbz` extension. A compatible comic reader can open it as a chapter.

| Format         | What Tako saves                                      | When to choose it                         |
| -------------- | ---------------------------------------------------- | ----------------------------------------- |
| **CBZ**        | One `.cbz` file per chapter                          | Read offline in a comic reader            |
| **ZIP**        | One `.zip` file per chapter                          | Unpack the archive to get the page images |
| **No Archive** | One folder per chapter, with one image file per page | Open or copy individual pages directly    |

Open **Settings** from the side panel or Firefox sidebar (or right-click the Tako icon in Chrome or Edge and choose **Options**). In **Storage & Files**, choose an archive format and click **Save Changes**.

You can also include a series cover and `ComicInfo.xml` metadata for compatible readers. [Filename templates](Template-Macros) let you choose how folders and chapter names are organized.

## Choose a save folder

In Chrome or Edge, open **Options → Storage & Files**. By default, Tako saves into your browser’s downloads folder. To save directly into another folder, turn on **Save to a folder**, click **Select folder**, and click **Save Changes**, then finish folder setup when prompted. [Folder access help](Permissions#folder-access)

In desktop Firefox, change the **Save files to** location in [Firefox’s download settings](https://support.mozilla.org/kb/where-find-and-manage-downloaded-files-firefox).

You can change these defaults while a download is running. Queued tasks keep their folder and requested filenames on retry or restart. In Chrome and Edge, each new task also remembers whether to show the Save As dialog. To save a chapter somewhere else, change the default and create a new task.

The optional **Use Browser Downloads if the folder is unavailable** setting applies to new tasks. It is off by default and can only fall back before a task starts its first file write.

## Manage downloads

To queue another batch, open a different series or select more chapters, then click **Download** again. Tako works through the queue one chapter at a time. Keep your browser running while downloads save. To change which batch runs next, drag its handle in **Queue**, or click the handle and enter its new position.

- Use **Retry failed chapters** to try the unfinished parts of a task again. A partially saved chapter starts again from the beginning.
- Use **Restart task** to download every chapter in that task again.
- Use **Cancel download** to stop the task’s remaining work. Files already saved stay on disk, and transfers already accepted by your browser continue.
- Open **Options → Activity & History** to see every retained task. In **Chapter history**, select **Older entries** to go back 20 chapters at a time. Clearing task history leaves these chapter records in place.

For folder access errors, interrupted work, or **Previously processed** results, see [Troubleshooting](Troubleshooting).
