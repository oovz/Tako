# Tako 支持哪些漫画网站？要打开哪个页面？

<a name="支持的网站"></a>

[English](Supported-Sites) · [日本語](Supported-Sites.ja) · [简体中文](Supported-Sites.zh-CN) · [繁體中文](Supported-Sites.zh-TW) · [한국어](Supported-Sites.ko)

Tako Manga Downloader 支持 19 个漫画网站。大多数网站要在作品页打开章节列表，少年ジャンプ＋则要先打开其中一话。点击下表的网站名，可以查看该站的下载步骤，以及哪些章节可以保存。

## 网站列表

MangaDex 默认关闭。先[在选项里启用](#启用可选网站)，再打开作品页。

| 网站                                                         | 支持的页面类型     |
| ------------------------------------------------------------ | ------------------ |
| [MangaDex](Save-From-MangaDex#简体中文)                      | 漫画作品页面       |
| [pixiv COMIC（pixivコミック）](Save-From-pixiv-COMIC)        | 作品页面           |
| [Shonen Jump+（少年ジャンプ＋）](Save-From-Shonen-Jump-Plus) | 单话页面           |
| [ManHuaGui（看漫画/漫画柜）](Save-From-ManHuaGui#简体中文)   | 漫画详情页         |
| [COMIC nettai（COMIC熱帯）](Save-From-COMIC-nettai)          | 书籍页面           |
| [MANGA MILLION](Save-From-MANGA-MILLION)                     | 作品页面           |
| [FUHOUSE（香香腐宅）](Save-From-FUHOUSE#简体中文)            | 书籍详情页         |
| [Mangago](Save-From-Mangago)                                 | 作品页             |
| [MangaNato](Save-From-MangaNato)                             | 作品页             |
| [MangaKakalot](Save-From-MangaKakalot)                       | 作品页             |
| [Coolmic](Save-From-Coolmic)                                 | 网页端作品页       |
| [MANGA Plus by SHUEISHA](Save-From-MANGA-Plus)               | 网页端作品页       |
| [DM5（动漫屋）](Save-From-DM5#简体中文)                      | 作品页             |
| [zaimanhua（再漫画）](Save-From-zaimanhua#简体中文)          | 漫画详情页或阅读页 |
| [copy3000（拷貝漫畫）](Save-From-copy3000#简体中文)          | 作品页             |
| [MYCOMIC（我的漫畫）](Save-From-MYCOMIC#繁體中文)            | 作品页             |
| [mangabz（Māngabz）](Save-From-mangabz#繁體中文)             | 作品页             |
| [MangaHere](Save-From-MangaHere)                             | 作品页             |
| [aimanhua（我爱漫画）](Save-From-aimanhua#简体中文)          | 漫画详情页         |

## 域名与章节历史

- **zaimanhua（再漫画）：** 同一系列和章节的历史在 `www.zaimanhua.com` 与 `manhua.zaimanhua.com` 之间共用。
- **copy3000（拷貝漫畫）：** 同一系列和章节的历史在 `www.copy3000.com` 与 `www.copy4000.com` 之间共用。
- **MangaHere：** 请打开 `newm.mangahere.cc`。旧版 `m.mangahere.cc` 阅读器不受支持。
- **MangaNato 和 MangaKakalot：** 在**选项 → 站点集成**中各有独立开关，章节历史也各自独立。
- **ManHuaGui（看漫画/漫画柜）：** 同时识别 `www.manhuagui.com` 和 `manhuagui.com`。请打开漫画详情页选择章节。

## 启用可选网站

1. 打开 Tako 的**选项 → 站点集成**。
2. 开启 MangaDex，允许访问 HTTPS 网站。如果使用 Firefox，还需同意 Tako 将图片下载结果直接发送给 MangaDex。
3. 点击**保存更改**。
4. 返回 MangaDex 作品页面，打开 Tako。

MangaDex 使用地址会变化的图片服务器，因此浏览器会请求 HTTPS 网站访问权限。详情请参阅[权限说明](Permissions.zh-CN)。也可以保持 MangaDex 关闭，使用其他网站。

## 网站访问与不可用章节

能保存哪些章节，要看该站的网页阅读器向你开放了哪些内容。账号权限和地区限制都会影响结果。有些网站需要先登录，Tako 会沿用浏览器里的登录状态，下载中请别退出或切换账号。对于付费或受限章节，请确认自己能在网页阅读器里打开。网页版和 App 的订阅规则可能不同。

ManHuaGui（看漫画/漫画柜）除了账户登录，还有成人内容同意提示。请先在网站上确认这条提示，再重新打开漫画详情页和 Tako。

copy3000（拷貝漫畫）的章节列表有时会暂时变空。在网站上以访客身份阅读时，也可能看不到章节。遇到这种情况，请等待网站重新显示章节，再在 Tako 中重新加载系列页面。

如果 Tako 找不到系列，请检查上表中的页面类型。例如，MangaDex 需要作品页面，ManHuaGui（看漫画/漫画柜）需要漫画详情页。如果列表仍无法加载，请参阅[问题排查](Troubleshooting.zh-CN)。

网站的页面和图片服务可能发生变化。遇到问题时，请通过[错误报告表单](https://github.com/oovz/Tako/issues/new?template=bug_report.md)提供网站名称和公开的示例网址。

## 申请支持其他网站

[在 GitHub 上建议新网站](https://github.com/oovz/Tako/issues/new?template=feature_request.md)。贡献者可以按照[站点集成指南](Site-Integration-Guide.zh-CN)添加支持。

> 本页由[英文原文](Supported-Sites)机器翻译而来。
