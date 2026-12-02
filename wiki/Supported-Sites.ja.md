# Tako で漫画を保存できるサイトと対応ページ

<a name="対応サイト"></a>

[English](Supported-Sites) · [日本語](Supported-Sites.ja) · [简体中文](Supported-Sites.zh-CN) · [繁體中文](Supported-Sites.zh-TW) · [한국어](Supported-Sites.ko)

Tako Manga Downloader は 19 の漫画サイトに対応しています。多くのサイトでは作品ページで話の一覧を読み込みます。少年ジャンプ＋では、読みたい話のページを開いてください。サイト名を選ぶと、そのサイトで保存できる話の条件と手順が分かります。

## 対応サイト一覧

MangaDex は初期設定では無効です。作品ページを開く前に、[オプションで有効にしてください](#任意のサイトを有効にする)。

| サイト                                                              | 対応ページの種類       |
| ------------------------------------------------------------------- | ---------------------- |
| [MangaDex](Save-From-MangaDex#日本語)                               | 漫画の作品ページ       |
| [pixivコミック（pixiv COMIC）](Save-From-pixiv-COMIC#日本語)        | 作品ページ             |
| [少年ジャンプ＋（Shonen Jump+）](Save-From-Shonen-Jump-Plus#日本語) | エピソードページ       |
| [ManHuaGui（看漫画/漫画柜）](Save-From-ManHuaGui)                   | 漫画の詳細ページ       |
| [COMIC熱帯（COMIC nettai）](Save-From-COMIC-nettai#日本語)          | 書籍ページ             |
| [MANGA MILLION](Save-From-MANGA-MILLION#日本語)                     | 作品ページ             |
| [FUHOUSE（香香腐宅）](Save-From-FUHOUSE)                            | 書籍詳細               |
| [Mangago](Save-From-Mangago)                                        | 作品ページ             |
| [MangaNato](Save-From-MangaNato)                                    | 作品ページ             |
| [MangaKakalot](Save-From-MangaKakalot)                              | 作品ページ             |
| [Coolmic](Save-From-Coolmic)                                        | ウェブ版の作品ページ   |
| [MANGA Plus by SHUEISHA](Save-From-MANGA-Plus)                      | ウェブ版の作品ページ   |
| [DM5（动漫屋）](Save-From-DM5)                                      | 作品ページ             |
| [zaimanhua（再漫画）](Save-From-zaimanhua)                          | 漫画詳細またはリーダー |
| [copy3000（拷貝漫畫）](Save-From-copy3000)                          | 作品ページ             |
| [MYCOMIC（我的漫畫）](Save-From-MYCOMIC)                            | 作品ページ             |
| [mangabz（Māngabz）](Save-From-mangabz)                             | 作品ページ             |
| [MangaHere](Save-From-MangaHere)                                    | 作品ページ             |
| [aimanhua（我爱漫画）](Save-From-aimanhua)                          | 漫画詳細               |

## ドメインとエピソード履歴

- **zaimanhua（再漫画）：** 同じ作品・話の履歴は、`www.zaimanhua.com` と `manhua.zaimanhua.com` で共通です。
- **copy3000（拷貝漫畫）：** 同じ作品・話の履歴は、`www.copy3000.com` と `www.copy4000.com` で共通です。
- **MangaHere：** `newm.mangahere.cc` を開いてください。旧 `m.mangahere.cc` リーダーは未対応です。
- **MangaNato と MangaKakalot：** **オプション → サイト統合**にそれぞれ有効・無効のスイッチがあり、エピソード履歴も独立しています。
- **ManHuaGui（看漫画/漫画柜）：** `www.manhuagui.com` と `manhuagui.com` の両方を認識します。話を選択するには漫画の詳細ページを開いてください。

## 任意のサイトを有効にする

1. Tako の**オプション → サイト統合**を開きます。
2. MangaDex を有効にし、HTTPS サイトへのアクセスを許可します。Firefox では、画像のダウンロード結果を Tako が MangaDex に送信することにも同意してください。
3. **変更を保存**をクリックします。
4. MangaDex の作品ページに戻り、Tako を開きます。

MangaDex はアドレスが変わる画像サーバーを使用するため、ブラウザーは HTTPS サイトへのアクセス権を求めます。詳しくは[権限](Permissions.ja)をご覧ください。MangaDex を無効のままにして、ほかのサイトを使うこともできます。

## ウェブサイトへのアクセスと利用できない話

保存できるのは、サイトのウェブ版リーダーで自分が読める話です。配信地域やアカウントの条件によって、読める話は変わります。サイトによってはブラウザのログイン状態を引き継ぐので、ログインが必要な場合は、ダウンロード中にログアウトしたりアカウントを切り替えたりしないでください。有料の話や閲覧制限のある話も、ウェブ版で読めることを先に確認してください。アプリ版とは購読条件が異なる場合があります。

ManHuaGui（看漫画/漫画柜）には、アカウントへのログインとは別に成人向けコンテンツへの同意画面があります。サイトで同意を済ませてから、Tako で漫画の詳細ページを開き直してください。

copy3000（拷貝漫畫）では、ログインしていない状態のウェブ版リーダーを含め、一時的に話の一覧が空になることがあります。その場合は、サイト側で話の一覧が表示されるようになるまで待ってから、Tako で作品ページを再読み込みしてください。

作品が見つからない場合は、上の表でページの種類を確認してください。例えば、MangaDex は作品ページ、ManHuaGui（看漫画/漫画柜）は漫画の詳細ページを使います。それでも読み込めない場合は、[トラブルシューティング](Troubleshooting.ja)をご覧ください。

サイトのページや画像配信サービスは変更されることがあります。問題が起きた場合は、サイト名と公開ページの URL を添えて、[不具合報告フォーム](https://github.com/oovz/Tako/issues/new?template=bug_report.md)からお知らせください。

## サイトの追加をリクエストする

[GitHub でサイトを提案](https://github.com/oovz/Tako/issues/new?template=feature_request.md)できます。開発に参加する方は、[サイト統合ガイド](Site-Integration-Guide.ja)に沿って対応サイトを追加できます。

このページは[英語版](Supported-Sites)から機械翻訳されています。
