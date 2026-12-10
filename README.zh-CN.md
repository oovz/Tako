<div align="center">

<img src="public/icon/128.png" alt="Tako 标志" width="112" />

# Tako Manga Downloader

**在网页上看漫画，想留哪章就存哪章。**

免费开源的浏览器漫画下载扩展，支持 Chrome、Microsoft Edge 和 Firefox。在侧边栏就能批量勾选 19 个支持网站的章节，存成带封面和 `ComicInfo.xml` 的 CBZ、ZIP，或每页一张图片。

<a href="https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb"><img src="assets/readme/chrome-web-store-badge.png" alt="将 Tako 添加到 Chrome 或 Edge" width="206" /></a>
<a href="https://addons.mozilla.org/zh-CN/firefox/addon/tako-manga-downloader/"><img src="assets/readme/firefox-add-ons-badge.svg" alt="将 Tako 添加到 Firefox" width="167" /></a>

Chrome 与 Microsoft Edge（150+） · 桌面版 Firefox（153+） · [其他浏览器](#tako-支持哪些浏览器)

[![GitHub release](https://img.shields.io/github/v/release/oovz/Tako?style=flat-square)](https://github.com/oovz/Tako/releases/latest) [![CI](https://img.shields.io/github/actions/workflow/status/oovz/Tako/ci.yml?branch=main&style=flat-square)](https://github.com/oovz/Tako/actions/workflows/ci.yml) [![MIT License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[快速入门](https://github.com/oovz/Tako/wiki/Quick-Start.zh-CN) · [使用指南](https://github.com/oovz/Tako/wiki/Home.zh-CN)

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

<picture>
  <source media="(prefers-reduced-motion: no-preference)" srcset="assets/readme/tako-overview.zh-CN.webp" />
  <img src="assets/store/zh_CN/screenshot-01-selection-1280x800.png" alt="勾选章节并点击下载后，Tako 自动切到队列，显示下载进度。完成后打开 CBZ 文件，离线看漫画。" />
</picture>

[观看 Tako 功能演示（MP4）](assets/readme/tako-overview.zh-CN.mp4)

</div>

## 留下想读的章节

看漫画时，可以把不同作品的章节按章或按卷加入侧边栏的队列。下载时继续逛网站，扩展直接复用浏览器登录状态，没有广告，也不做数据追踪。

- 📚 **适配常用漫画阅读器。** 默认每章存成一个 CBZ 文件，并可写入作品封面和 `ComicInfo.xml` 元数据（包含网站提供的章节标题、话数、发布日期和作品简介）。也可以选 ZIP 压缩包，或每页单独存一张图片。
- 📁 **自动整理并直存书库。** 在“存储与文件”里先预览文件夹和文件名模板，设好后新下载会自动归档。用 Chrome 或 Edge 时，还能直接指定自定义保存文件夹，省去从下载目录搬运文件的麻烦。
- 🔄 **在侧边栏掌控队列。** 在“队列”里调整等待任务的顺序，只重试失败的章节而不用重下已完成的部分，在“最近”里随时查看刚存好的章节。

## 批量下载漫画章节

1. [在你的浏览器中安装 Tako](#tako-支持哪些浏览器)。
2. 在支持的网站打开漫画。拷贝漫画（copy3000）要打开作品页，其他网站可以查[各站使用指南](https://github.com/oovz/Tako/wiki/Supported-Sites.zh-CN)。
3. 点击 Tako 图标，在侧边栏的“漫画”标签页勾选想要的章节，然后点击“下载”。
4. 下载时保持浏览器运行。在“队列”里看进度，在“最近”里找刚存好的章节。

请只保存你能直接在网站阅读器里看到、且有权保存的章节。默认格式为 CBZ；要更换格式或指定保存文件夹，先打开“选项 → 存储与文件”，修改后点击“保存更改”，再将新章节加入队列。

## 在常用的漫画阅读器里看

用 CBZ 整理书库时，每部作品建一个文件夹，每章放一个文件。

- 在 **Komga 或 Kavita** 中，把作品文件夹放进书库目录，再扫描新章节。
- 使用 **Mihon 或 Tachiyomi** 时，把作品文件夹复制到本地图源目录。
- 用 **Panels、YACReader 或 CDisplayEx** 直接打开 CBZ。

[为阅读器设置文件夹和文件名](https://github.com/oovz/Tako/wiki/Reader-Libraries.zh-CN)。

## 支持的网站

Tako 支持 19 个网站。每个网站该打开哪一页，可以查[网站使用指南](https://github.com/oovz/Tako/wiki/Supported-Sites.zh-CN)。

<details>
<summary>查看全部 19 个支持的网站</summary>

| 网站英文名                                                                       | 网站原名               |
| -------------------------------------------------------------------------------- | ---------------------- |
| [aimanhua](https://github.com/oovz/Tako/wiki/Save-From-aimanhua#简体中文)        | 我爱漫画               |
| [COMIC nettai](https://github.com/oovz/Tako/wiki/Save-From-COMIC-nettai)         | COMIC熱帯              |
| [Coolmic](https://github.com/oovz/Tako/wiki/Save-From-Coolmic)                   | Coolmic                |
| [copy3000](https://github.com/oovz/Tako/wiki/Save-From-copy3000#简体中文)        | 拷貝漫畫               |
| [DM5](https://github.com/oovz/Tako/wiki/Save-From-DM5#简体中文)                  | 动漫屋                 |
| [FUHOUSE](https://github.com/oovz/Tako/wiki/Save-From-FUHOUSE#简体中文)          | 香香腐宅               |
| [MANGA MILLION](https://github.com/oovz/Tako/wiki/Save-From-MANGA-MILLION)       | MANGA MILLION          |
| [MANGA Plus by SHUEISHA](https://github.com/oovz/Tako/wiki/Save-From-MANGA-Plus) | MANGA Plus by SHUEISHA |
| [mangabz](https://github.com/oovz/Tako/wiki/Save-From-mangabz#繁體中文)          | Māngabz                |
| [MangaDex](https://github.com/oovz/Tako/wiki/Save-From-MangaDex#简体中文)        | MangaDex               |
| [Mangago](https://github.com/oovz/Tako/wiki/Save-From-Mangago)                   | Mangago                |
| [MangaHere](https://github.com/oovz/Tako/wiki/Save-From-MangaHere)               | MangaHere              |
| [MangaKakalot](https://github.com/oovz/Tako/wiki/Save-From-MangaKakalot)         | MangaKakalot           |
| [MangaNato](https://github.com/oovz/Tako/wiki/Save-From-MangaNato)               | MangaNato              |
| [ManHuaGui](https://github.com/oovz/Tako/wiki/Save-From-ManHuaGui#简体中文)      | 看漫画/漫画柜          |
| [MYCOMIC](https://github.com/oovz/Tako/wiki/Save-From-MYCOMIC#繁體中文)          | 我的漫畫               |
| [pixiv COMIC](https://github.com/oovz/Tako/wiki/Save-From-pixiv-COMIC)           | pixivコミック          |
| [Shonen Jump+](https://github.com/oovz/Tako/wiki/Save-From-Shonen-Jump-Plus)     | 少年ジャンプ＋         |
| [zaimanhua](https://github.com/oovz/Tako/wiki/Save-From-zaimanhua#简体中文)      | 再漫画                 |

</details>

## 常见问题

### Tako 支持哪些浏览器？

- **Chrome 和 Microsoft Edge（150 或更高版本）。** 从 Chrome 应用商店安装，或手动加载 GitHub Releases 的 Chrome 压缩包。[安装步骤](https://github.com/oovz/Tako/wiki/Quick-Start.zh-CN#安装-tako)
- **桌面版 Firefox（153 或更高版本）。** 从 Firefox 附加组件网站安装 Tako。请使用普通窗口和默认容器。[Tako 的 Firefox 附加组件页面](https://addons.mozilla.org/zh-CN/firefox/addon/tako-manga-downloader/)
- **其他基于 Chromium 的浏览器。** 同样可以使用；是否支持侧边栏和自定义文件夹取决于对应浏览器。

界面支持简体中文、繁体中文、日语、韩语和英语。

### 打开网站后，为什么看不到“漫画”标签页？

只有当前标签页处于 Tako 识别的漫画页面时，侧边栏才会出现“漫画”标签页（章节列表还在加载时它也可能先显示出来）。例如，pixiv COMIC 要打开作品页，Shonen Jump+（少年ジャンプ＋）要点进具体的一话。如果页面没错，请到“选项 → 站点集成”确认该网站已启用。[查看各站该打开哪一页](https://github.com/oovz/Tako/wiki/Supported-Sites.zh-CN)。

### 怎么下载 MangaDex 的章节？

MangaDex 默认关闭。在“选项 → 站点集成”里启用，按提示允许网站访问，再点“保存更改”。Firefox 还需要你同意 Tako 向 MangaDex 报告图片下载结果。设置好以后，打开 MangaDex 的作品页选章节。[MangaDex 设置和章节语言筛选](https://github.com/oovz/Tako/wiki/Save-From-MangaDex#简体中文)。

### 下载的漫画存在哪里？

默认在浏览器下载目录下，路径是 `TMD/<作品名>/<章节标题>.cbz`。用 Chrome 或 Edge 时，可以在“选项 → 存储与文件”给新任务选一个文件夹。已经排队的任务还会存到原来的文件夹。用 Firefox 时，请在浏览器设置里更改下载目录。

### Tako 会把我的阅读或下载记录发给开发者吗？

不会。设置、队列和下载记录都保存在浏览器里。Tako 没有广告，也不向开发者发送使用统计。下载时会直接连接漫画网站和图片服务器。如果图片由 MangaDex 的图片网络 MangaDex@Home 提供，Tako 会按要求向 MangaDex 报告图片下载结果。[隐私政策（英文）](PRIVACY.md)

## 帮助与文档

[首次下载](https://github.com/oovz/Tako/wiki/Quick-Start.zh-CN) · [文件夹与文件名](https://github.com/oovz/Tako/wiki/Template-Macros.zh-CN) · [下载问题排查](https://github.com/oovz/Tako/wiki/Troubleshooting.zh-CN) · [权限说明](https://github.com/oovz/Tako/wiki/Permissions.zh-CN) · [隐私政策（英文）](PRIVACY.md)

[报告问题或申请支持新网站](https://github.com/oovz/Tako/issues/new/choose)。本地安装和开发说明请见[贡献指南（英文）](CONTRIBUTING.md)。

[软件许可（MIT）](LICENSE) · 漫画原作 [Give My Regards to Black Jack — SHUHO SATO](https://www.densho810.com/free/)
