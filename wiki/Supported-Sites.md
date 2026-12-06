# Which manga sites does Tako support?

<a name="supported-sites"></a>

[English](Supported-Sites) · [日本語](Supported-Sites.ja) · [简体中文](Supported-Sites.zh-CN) · [繁體中文](Supported-Sites.zh-TW) · [한국어](Supported-Sites.ko)

Tako Manga Downloader supports 19 manga sites. On most sites, open the series page so Tako can show its chapters. On Shonen Jump+ (少年ジャンプ＋), open an episode instead. Choose your site below for its download steps and access requirements.

## Sites

MangaDex starts disabled. [Enable it in Options](#enable-an-optional-site) before opening a title page.

| Site                                                        | Page to open                 |
| ----------------------------------------------------------- | ---------------------------- |
| [MangaDex](Save-From-MangaDex)                              | Title page                   |
| [pixiv COMIC (pixivコミック)](Save-From-pixiv-COMIC)        | Work page                    |
| [Shonen Jump+ (少年ジャンプ＋)](Save-From-Shonen-Jump-Plus) | Episode page                 |
| [ManHuaGui (看漫画/漫画柜)](Save-From-ManHuaGui)            | Comic details page           |
| [COMIC nettai (COMIC熱帯)](Save-From-COMIC-nettai)          | Book page                    |
| [MANGA MILLION](Save-From-MANGA-MILLION)                    | Title page                   |
| [FUHOUSE (香香腐宅)](Save-From-FUHOUSE)                     | Book details page            |
| [Mangago](Save-From-Mangago)                                | Series page                  |
| [MangaNato](Save-From-MangaNato)                            | Series page                  |
| [MangaKakalot](Save-From-MangaKakalot)                      | Series page                  |
| [Coolmic](Save-From-Coolmic)                                | Website title page           |
| [MANGA Plus by SHUEISHA](Save-From-MANGA-Plus)              | Website title page           |
| [DM5 (动漫屋)](Save-From-DM5)                               | Series page                  |
| [zaimanhua (再漫画)](Save-From-zaimanhua)                   | Comic details or reader page |
| [copy3000 (拷貝漫畫)](Save-From-copy3000)                   | Series page                  |
| [MYCOMIC (我的漫畫)](Save-From-MYCOMIC)                     | Series page                  |
| [mangabz (Māngabz)](Save-From-mangabz)                      | Series page                  |
| [MangaHere](Save-From-MangaHere)                            | Series page                  |
| [aimanhua (我爱漫画)](Save-From-aimanhua)                   | Comic details page           |

## Domains and chapter history

- **zaimanhua (再漫画):** The same series and chapters share history across `www.zaimanhua.com` and `manhua.zaimanhua.com`.
- **copy3000 (拷貝漫畫):** The same series and chapters share history across `www.copy3000.com` and `www.copy4000.com`.
- **MangaHere:** Open `newm.mangahere.cc`. The older `m.mangahere.cc` reader is unsupported.
- **MangaNato and MangaKakalot:** Each has its own switch in **Options → Site Integrations** and its own chapter history.
- **ManHuaGui (看漫画/漫画柜):** Both `www.manhuagui.com` and `manhuagui.com` are recognized. Open the comic details page to select chapters.

## Enable an optional site

1. Open Tako’s **Options → Site Integrations**.
2. Turn on MangaDex and grant access to HTTPS sites. In Firefox, also allow Tako to report image download results directly to MangaDex.
3. Click **Save Changes**.
4. Return to a MangaDex title page and open Tako.

MangaDex uses image servers with changing addresses, so the browser asks for access to HTTPS sites. See [Permissions](Permissions) for details. You can leave MangaDex disabled and use the other sites.

## Website access and unavailable chapters

Chapter availability depends on the site’s web reader, your access, and regional or account restrictions. Some sites reuse your browser’s signed-in session. Sign in on the site when needed and keep that session active while downloads run. For paid or restricted chapters, access must also be available through the site’s web reader. Website and app subscriptions can have different terms.

ManHuaGui (看漫画/漫画柜) has an adult-content consent prompt as well as account login. Complete the prompt on the site before reopening its comic details page in Tako.

copy3000 (拷貝漫畫) can temporarily return an empty chapter list, including in its own guest web reader. If this happens, wait until the website displays the chapters again, then reload the series page in Tako.

If Tako can’t find a series, check the page type in the table above. For example, MangaDex needs a title page and ManHuaGui (看漫画/漫画柜) needs a comic details page. Use [Troubleshooting](Troubleshooting) if the list still won’t load.

Sites can change their pages and image services. Report a problem with the site name and a public example URL through the [bug report form](https://github.com/oovz/Tako/issues/new?template=bug_report.md).

## Request another site

[Suggest a site on GitHub](https://github.com/oovz/Tako/issues/new?template=feature_request.md). Contributors can use the [Site Integration Guide](Site-Integration-Guide) to add support.
