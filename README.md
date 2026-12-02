<div align="center">

<img src="public/icon/128.png" alt="Tako logo" width="112" />

# Tako Manga Downloader

**Manga downloads, right in your browser.**

Tako is a browser extension for saving manga chapters from supported sites. Pick chapters in the side panel and save them as CBZ, ZIP, or individual page images.

<a href="https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb"><img src="https://developer.chrome.com/static/docs/webstore/branding/image/iNEddTyWiMfLSwFD6qGq.png" alt="Add Tako to Chrome" width="206" /></a>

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

Queue batches of chapters from different series in Chrome’s side panel. Keep browsing while Tako saves them to your library for offline reading.

- 📚 **Read in your favorite app.** Choose CBZ for a comic reader, ZIP to unpack a chapter later, or individual images to keep one file per page. A CBZ can include the series cover and a `ComicInfo.xml` file with chapter titles and release dates when the site provides them.
- 📁 **Organize your library automatically.** Preview the folder and filename templates in **Storage & Files**, then let Tako organize each new download.
- 🔄 **Manage downloads from the side panel.** Reorder waiting tasks in **Queue**, retry unfinished chapters, and find saved chapters in **Recent**.

## Download your first chapters

1. [Install Tako from the Chrome Web Store](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb) in Chrome 150 or later.
2. Open a manga on the [page Tako recognizes for that site](https://github.com/oovz/Tako/wiki/Supported-Sites). Choose chapters you have permission to save and can already read in the site’s web reader.
3. Click the Tako icon. In **Manga**, select the chapters you want, then click **Download**.
4. Keep Chrome running. Follow the download in **Queue** and look in **Recent** for saved chapters.

To change the default CBZ format, open **Options → Storage & Files**, choose a format, and click **Save Changes** before queuing new chapters.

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

### How do I install Tako in Chrome or Firefox?

For Chrome 150 or later, [install Tako from the Chrome Web Store](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb) or [load the Chrome ZIP from GitHub Releases](https://github.com/oovz/Tako/wiki/Quick-Start). On desktop Firefox 153 or later, you can [load a temporary build](CONTRIBUTING.md#load-tako-in-firefox-for-testing) to try the sidebar. The temporary installation ends when you restart Firefox.

The interface is available in English, Japanese, Simplified Chinese, Traditional Chinese, and Korean.

### Why don’t I see the Manga tab?

Open a supported manga page in your active tab. The **Manga** tab can appear while the chapters are still loading. On pixiv COMIC, open the work page. On Shonen Jump+, open an episode. If the page is right, check that the site is enabled in **Options → Site Integrations**. [Find the right page for your site](https://github.com/oovz/Tako/wiki/Supported-Sites).

### How do I save chapters from MangaDex?

MangaDex is off by default. Enable it in **Options → Site Integrations**, grant the requested site access, and click **Save Changes**. Firefox also asks for permission to report image downloads to MangaDex. Open the manga’s title page to choose chapters. [MangaDex setup and language filters](https://github.com/oovz/Tako/wiki/Save-From-MangaDex).

### Where does Tako save my downloads?

By default, look for `TMD/<series title>/<chapter title>.cbz` inside your browser’s downloads folder. In Chrome, choose a different folder for new tasks in **Options → Storage & Files**. Tasks already in the queue keep their original folder. In Firefox, choose the download location in Firefox Settings.

### Does Tako send my reading or download history to its developer?

No. Tako keeps your settings, queue, and download history in your browser. It has no ads or developer analytics. Downloads connect directly to manga sites and their image servers. When MangaDex serves an image through its MangaDex@Home network, Tako reports the download result directly to MangaDex. [Privacy policy](PRIVACY.md).

## Help

[First download](https://github.com/oovz/Tako/wiki/Quick-Start) · [Folders and filenames](https://github.com/oovz/Tako/wiki/Template-Macros) · [Download help](https://github.com/oovz/Tako/wiki/Troubleshooting) · [Permissions](https://github.com/oovz/Tako/wiki/Permissions) · [privacy policy](PRIVACY.md)

[Report a problem or request a site](https://github.com/oovz/Tako/issues/new/choose). For local installation and development, see the [contributor guide](CONTRIBUTING.md).

[MIT software license](LICENSE) · Manga artwork from [Give My Regards to Black Jack — SHUHO SATO](https://www.densho810.com/free/)
