<div align="center">

<img src="public/icon/128.png" alt="Tako logo" width="112" />

# Tako Manga Downloader

**Manga downloads, right in your browser.**

Tako is a free, open-source browser extension for Chrome, Microsoft Edge, and Firefox. Queue chapters from 19 supported sites in the side panel or sidebar, and save them as reader-ready CBZ (with `ComicInfo.xml` and covers), ZIP, or individual page images.

<a href="https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb"><img src="assets/readme/chrome-web-store-badge.png" alt="Add Tako to Chrome or Edge" width="206" /></a>
<a href="https://addons.mozilla.org/en-US/firefox/addon/tako-manga-downloader/"><img src="assets/readme/firefox-add-ons-badge.svg" alt="Add Tako to Firefox" width="167" /></a>

Chrome and Microsoft Edge (150+) · Desktop Firefox (153+) · [Other browsers](#which-browsers-does-tako-support)

[![GitHub release](https://img.shields.io/github/v/release/oovz/Tako?style=flat-square)](https://github.com/oovz/Tako/releases/latest) [![CI](https://img.shields.io/github/actions/workflow/status/oovz/Tako/ci.yml?branch=main&style=flat-square)](https://github.com/oovz/Tako/actions/workflows/ci.yml) [![MIT License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[Quick start](https://github.com/oovz/Tako/wiki/Quick-Start) · [User guide](https://github.com/oovz/Tako/wiki)

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

<picture>
  <source media="(prefers-reduced-motion: no-preference)" srcset="assets/readme/tako-overview.webp" />
  <img src="assets/store/en/screenshot-01-selection-1280x800.png" alt="Clicking Download in Tako’s side panel opens Queue and shows the selected chapter’s progress. The saved CBZ opens for offline reading." />
</picture>

[Watch the Tako overview (MP4)](assets/readme/tako-overview.mp4)

</div>

## Keep the chapters you want to read

Queue chapters by episode or volume across multiple series in the side panel or sidebar. Keep browsing while Tako downloads in the background using your existing browser session, with no ads or tracking.

- 📚 **Ready for your comic reader.** Save one CBZ per chapter with the series cover and `ComicInfo.xml` metadata (chapter titles, numbers, release dates, and series details when the site provides them). You can also export ZIP archives or one image file per page.
- 📁 **Organized straight into your library.** Preview folder and filename templates in **Storage & Files** before you save. On Chrome and Edge, point Tako directly at a custom folder instead of moving files out of Downloads.
- 🔄 **Stay in control of the queue.** Reorder waiting batches in **Queue**, retry only failed chapters without re-downloading finished ones, and find saved chapters in **Recent**.

## Download your first chapters

1. [Install Tako in your browser](#which-browsers-does-tako-support).
2. Open a manga on the [page Tako recognizes for that site](https://github.com/oovz/Tako/wiki/Supported-Sites).
3. Click the Tako icon. In **Manga**, select the chapters you want, then click **Download**.
4. Keep your browser running while files save. Follow progress in **Queue** and check **Recent** for saved chapters.

Save only chapters you can already read in the site’s web reader and have permission to keep. To switch from the default CBZ format or pick a custom folder, open **Options → Storage & Files** and click **Save Changes** before queuing new tasks.

## Read in your own library

For a CBZ library, keep each series in its own folder and each chapter in its own file.

- **Komga or Kavita** — put the series folder inside your library folder and scan for new chapters.
- **Mihon or Tachiyomi** — copy the series folder into your local source.
- **Panels, YACReader, or CDisplayEx** — open the CBZ in your reader.

[Set up folders and filenames for your reader](https://github.com/oovz/Tako/wiki/Reader-Libraries).

## Supported sites

Tako recognizes the 19 sites below. The [supported sites guide](https://github.com/oovz/Tako/wiki/Supported-Sites) shows which page to open for each one.

<details>
<summary>See all 19 supported sites</summary>

| Site                                                                             | Native name            |
| -------------------------------------------------------------------------------- | ---------------------- |
| [aimanhua](https://github.com/oovz/Tako/wiki/Save-From-aimanhua)                 | 我爱漫画               |
| [COMIC nettai](https://github.com/oovz/Tako/wiki/Save-From-COMIC-nettai)         | COMIC熱帯              |
| [Coolmic](https://github.com/oovz/Tako/wiki/Save-From-Coolmic)                   | Coolmic                |
| [copy3000](https://github.com/oovz/Tako/wiki/Save-From-copy3000)                 | 拷貝漫畫               |
| [DM5](https://github.com/oovz/Tako/wiki/Save-From-DM5)                           | 动漫屋                 |
| [FUHOUSE](https://github.com/oovz/Tako/wiki/Save-From-FUHOUSE)                   | 香香腐宅               |
| [MANGA MILLION](https://github.com/oovz/Tako/wiki/Save-From-MANGA-MILLION)       | MANGA MILLION          |
| [MANGA Plus by SHUEISHA](https://github.com/oovz/Tako/wiki/Save-From-MANGA-Plus) | MANGA Plus by SHUEISHA |
| [mangabz](https://github.com/oovz/Tako/wiki/Save-From-mangabz)                   | Māngabz                |
| [MangaDex](https://github.com/oovz/Tako/wiki/Save-From-MangaDex)                 | MangaDex               |
| [Mangago](https://github.com/oovz/Tako/wiki/Save-From-Mangago)                   | Mangago                |
| [MangaHere](https://github.com/oovz/Tako/wiki/Save-From-MangaHere)               | MangaHere              |
| [MangaKakalot](https://github.com/oovz/Tako/wiki/Save-From-MangaKakalot)         | MangaKakalot           |
| [MangaNato](https://github.com/oovz/Tako/wiki/Save-From-MangaNato)               | MangaNato              |
| [ManHuaGui](https://github.com/oovz/Tako/wiki/Save-From-ManHuaGui)               | 看漫画/漫画柜          |
| [MYCOMIC](https://github.com/oovz/Tako/wiki/Save-From-MYCOMIC)                   | 我的漫畫               |
| [pixiv COMIC](https://github.com/oovz/Tako/wiki/Save-From-pixiv-COMIC)           | pixivコミック          |
| [Shonen Jump+](https://github.com/oovz/Tako/wiki/Save-From-Shonen-Jump-Plus)     | 少年ジャンプ＋         |
| [zaimanhua](https://github.com/oovz/Tako/wiki/Save-From-zaimanhua)               | 再漫画                 |

</details>

## FAQ

### Which browsers does Tako support?

- **Chrome and Microsoft Edge (150 or later).** Install Tako from the Chrome Web Store or load the Chrome ZIP from GitHub Releases. [Installation steps](https://github.com/oovz/Tako/wiki/Quick-Start#install-tako)
- **Desktop Firefox (153 or later).** Install Tako from Firefox Add-ons. Use a regular window and the default container. [Tako on Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/tako-manga-downloader/)
- **Other Chromium-based browsers.** Tako also works on other Chromium-based browsers; side panel and custom folder support depend on what your browser provides.

The interface is available in English, Japanese, Simplified Chinese, Traditional Chinese, and Korean.

### Why don’t I see the Manga tab?

The **Manga** tab appears only when your active tab is on a page Tako recognizes (it can show up while chapters are still loading). For example, open the work page on pixiv COMIC or an episode page on Shonen Jump+. If you’re on the right page, check that the site is enabled in **Options → Site Integrations**. [Find the right page for your site](https://github.com/oovz/Tako/wiki/Supported-Sites).

### How do I save chapters from MangaDex?

MangaDex is off by default. Enable it in **Options → Site Integrations**, grant the requested site access, and click **Save Changes**. Firefox also asks for permission to report image downloads to MangaDex. Open the manga’s title page to choose chapters. [MangaDex setup and language filters](https://github.com/oovz/Tako/wiki/Save-From-MangaDex).

### Where does Tako save my downloads?

By default, look for `TMD/<series title>/<chapter title>.cbz` inside your browser’s downloads folder. In Chrome or Edge, choose a different folder for new tasks in **Options → Storage & Files**. Tasks already in the queue keep their original folder. In Firefox, choose the download location in Firefox Settings.

### Does Tako send my reading or download history to its developer?

No. Tako keeps your settings, queue, and download history in your browser. It has no ads or developer analytics. Downloads connect directly to manga sites and their image servers. When MangaDex serves an image through its MangaDex@Home network, Tako reports the download result directly to MangaDex. [Privacy policy](PRIVACY.md).

## Help

[First download](https://github.com/oovz/Tako/wiki/Quick-Start) · [Folders and filenames](https://github.com/oovz/Tako/wiki/Template-Macros) · [Download help](https://github.com/oovz/Tako/wiki/Troubleshooting) · [Permissions](https://github.com/oovz/Tako/wiki/Permissions) · [Privacy policy](PRIVACY.md)

[Report a problem or request a site](https://github.com/oovz/Tako/issues/new/choose). For local installation and development, see the [contributor guide](CONTRIBUTING.md).

[MIT software license](LICENSE) · Manga artwork from [Give My Regards to Black Jack — SHUHO SATO](https://www.densho810.com/free/)
