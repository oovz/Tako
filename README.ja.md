<div align="center">

<img src="public/icon/128.png" alt="Tako のロゴ" width="112" />

# Tako Manga Downloader

**いつものブラウザで、好きな漫画を手元に。**

Chrome・Microsoft Edge・Firefox 対応の無料・オープンソース漫画ダウンローダーです。19 の対応サイトからサイドパネルやサイドバーで話をまとめて選び、表紙と `ComicInfo.xml` 入りの CBZ、ZIP、またはページごとの画像として保存できます。

<a href="https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb"><img src="assets/readme/chrome-web-store-badge.png" alt="Tako を Chrome・Edge に追加" width="206" /></a>
<a href="https://addons.mozilla.org/ja/firefox/addon/tako-manga-downloader/"><img src="assets/readme/firefox-add-ons-badge.svg" alt="Tako を Firefox に追加" width="167" /></a>

Chrome・Microsoft Edge（150 以降） · デスクトップ版 Firefox（153 以降） · [その他のブラウザ](#tako-はどのブラウザに対応していますか)

[![GitHub release](https://img.shields.io/github/v/release/oovz/Tako?style=flat-square)](https://github.com/oovz/Tako/releases/latest) [![CI](https://img.shields.io/github/actions/workflow/status/oovz/Tako/ci.yml?branch=main&style=flat-square)](https://github.com/oovz/Tako/actions/workflows/ci.yml) [![MIT License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[クイックスタート](https://github.com/oovz/Tako/wiki/Quick-Start.ja) · [使い方ガイド](https://github.com/oovz/Tako/wiki/Home.ja)

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

<picture>
  <source media="(prefers-reduced-motion: no-preference)" srcset="assets/readme/tako-overview.ja.webp" />
  <img src="assets/store/ja/screenshot-01-selection-1280x800.png" alt="話を選んでダウンロードを押すと、Tako がキューに切り替わり、進み具合が表示されます。保存した CBZ を開いてオフラインで読みます。" />
</picture>

[Tako の紹介動画を見る（MP4）](assets/readme/tako-overview.ja.mp4)

</div>

## 読みたい話をまとめて保存

サイドパネルやサイドバーから、複数の作品の話を話ごと・巻ごとにまとめてキューに追加できます。保存中もブラウザのログイン状態のまま別ページを見続けられ、広告やトラッキングはありません。

- 📚 **いつもの漫画リーダーですぐ読める。** 初期設定は 1 話ずつの CBZ 形式で、作品の表紙や `ComicInfo.xml`（話タイトル・話数・公開日などのメタデータ）を一緒に収録します。展開しやすい ZIP や、1 ページごとの画像保存にも対応しています。
- 📁 **書庫へそのまま自動整理。** 「ストレージとファイル」でフォルダ構成とファイル名のプレビューを確認してから保存できます。Chrome と Edge では、ダウンロードフォルダを経由せず任意のフォルダに直接保存できます。
- 🔄 **キューをサイドパネルで管理。** 「キュー」で待機タスクの順番を入れ替えたり、失敗した話だけを再ダウンロードしたりできます。保存済みの話は「最近」にまとまります。

## 読みたい話をまとめてダウンロードする

1. [お使いのブラウザに Tako をインストール](#tako-はどのブラウザに対応していますか)します。
2. [サイトごとの案内](https://github.com/oovz/Tako/wiki/Supported-Sites.ja)に沿って、作品ページまたはエピソードページを開きます。
3. Tako のアイコンをクリックし、サイドパネルの「マンガ」で話を選んで「ダウンロード」を押します。
4. 保存が終わるまではブラウザを起動したままにしてください。進み具合は「キュー」、保存した話は「最近」で確認できます。

保存できるのは、各サイトのウェブビューアで自分が閲覧でき、保存が認められている話に限ります。保存形式や保存先フォルダを変える場合は、新しい話をキューに追加する前に「オプション → ストレージとファイル」で変更し、「変更を保存」を押してください。

## いつもの漫画リーダーで読む

CBZ を書庫に取り込むときは、作品ごとにフォルダを作り、その中に 1 話ずつファイルを置きます。

- **Komga・Kavita** — 作品フォルダをライブラリのフォルダに入れ、ライブラリをスキャンします。
- **Mihon・Tachiyomi** — 作品フォルダをローカルソースにコピーします。
- **Panels・YACReader・CDisplayEx** — リーダーで CBZ を開きます。

[リーダーに合わせてフォルダとファイル名を設定する](https://github.com/oovz/Tako/wiki/Reader-Libraries.ja)

## 対応サイト

Tako は次の 19 サイトに対応しています。各サイトでどのページを開くかは[対応サイトのガイド](https://github.com/oovz/Tako/wiki/Supported-Sites.ja)で確認できます。

<details>
<summary>対応する 19 サイトをすべて見る</summary>

| サイト名（英字）                                                                    | サイト名（原語）       |
| ----------------------------------------------------------------------------------- | ---------------------- |
| [aimanhua](https://github.com/oovz/Tako/wiki/Save-From-aimanhua)                    | 我爱漫画               |
| [COMIC nettai](https://github.com/oovz/Tako/wiki/Save-From-COMIC-nettai#日本語)     | COMIC熱帯              |
| [Coolmic](https://github.com/oovz/Tako/wiki/Save-From-Coolmic)                      | Coolmic                |
| [copy3000](https://github.com/oovz/Tako/wiki/Save-From-copy3000)                    | 拷貝漫畫               |
| [DM5](https://github.com/oovz/Tako/wiki/Save-From-DM5)                              | 动漫屋                 |
| [FUHOUSE](https://github.com/oovz/Tako/wiki/Save-From-FUHOUSE)                      | 香香腐宅               |
| [MANGA MILLION](https://github.com/oovz/Tako/wiki/Save-From-MANGA-MILLION#日本語)   | MANGA MILLION          |
| [MANGA Plus by SHUEISHA](https://github.com/oovz/Tako/wiki/Save-From-MANGA-Plus)    | MANGA Plus by SHUEISHA |
| [mangabz](https://github.com/oovz/Tako/wiki/Save-From-mangabz)                      | Māngabz                |
| [MangaDex](https://github.com/oovz/Tako/wiki/Save-From-MangaDex#日本語)             | MangaDex               |
| [Mangago](https://github.com/oovz/Tako/wiki/Save-From-Mangago)                      | Mangago                |
| [MangaHere](https://github.com/oovz/Tako/wiki/Save-From-MangaHere)                  | MangaHere              |
| [MangaKakalot](https://github.com/oovz/Tako/wiki/Save-From-MangaKakalot)            | MangaKakalot           |
| [MangaNato](https://github.com/oovz/Tako/wiki/Save-From-MangaNato)                  | MangaNato              |
| [ManHuaGui](https://github.com/oovz/Tako/wiki/Save-From-ManHuaGui)                  | 看漫画/漫画柜          |
| [MYCOMIC](https://github.com/oovz/Tako/wiki/Save-From-MYCOMIC)                      | 我的漫畫               |
| [pixiv COMIC](https://github.com/oovz/Tako/wiki/Save-From-pixiv-COMIC#日本語)       | pixivコミック          |
| [Shonen Jump+](https://github.com/oovz/Tako/wiki/Save-From-Shonen-Jump-Plus#日本語) | 少年ジャンプ＋         |
| [zaimanhua](https://github.com/oovz/Tako/wiki/Save-From-zaimanhua)                  | 再漫画                 |

</details>

## よくある質問

### Tako はどのブラウザに対応していますか？

- **Chrome と Microsoft Edge（150 以降）。** Chrome ウェブストアから追加するか、GitHub Releases の Chrome 用 ZIP を読み込みます。[インストール手順](https://github.com/oovz/Tako/wiki/Quick-Start.ja#tako-をインストールする)
- **デスクトップ版 Firefox（153 以降）。** Firefox 向けアドオンからインストールします。通常ウィンドウで既定のコンテナーを使います。[Firefox 向けアドオンの Tako](https://addons.mozilla.org/ja/firefox/addon/tako-manga-downloader/)
- **その他の Chromium ベースのブラウザ。** ほかの Chromium 系ブラウザでも利用できます。サイドパネルやカスタムフォルダが使えるかどうかはブラウザの対応状況によります。

表示言語は日本語、英語、簡体字中国語、繁体字中国語、韓国語から選べます。

### 「マンガ」タブが表示されないのはなぜですか？

「マンガ」タブは、現在のタブで Tako が認識できる漫画ページを開いているときだけ表示されます（話の一覧が読み込み中でも先に表示されることがあります）。たとえば pixivコミックでは作品ページ、少年ジャンプ＋ではエピソードページを開いてください。正しいページでも表示されないときは、「オプション → サイト統合」でそのサイトが有効になっているか確認してください。[サイトごとに開くページ](https://github.com/oovz/Tako/wiki/Supported-Sites.ja)

### MangaDex の話を保存するには？

MangaDex は初期設定では無効です。「オプション → サイト統合」で有効にし、サイトへのアクセスを許可して「変更を保存」を押します。Firefox では、画像の取得結果を MangaDex に送る許可も必要です。その後、作品ページを開いて話を選んでください。[MangaDex の設定と言語の絞り込み](https://github.com/oovz/Tako/wiki/Save-From-MangaDex#日本語)

### ダウンロードしたファイルはどこにありますか？

初期設定では、ブラウザのダウンロード先に `TMD/<作品名>/<話のタイトル>.cbz` が作成されます。Chrome と Edge では「オプション → ストレージとファイル」で新しいタスクの保存先を選べます。すでにキューに入っているタスクの保存先は元のフォルダのままです。Firefox ではブラウザの設定でダウンロード先を選びます。

### 読んだ作品やダウンロードの履歴は開発者に送られますか？

いいえ。設定、キュー、ダウンロード履歴はブラウザ内に保存されます。広告や開発者向けの利用状況の解析はありません。Tako は漫画サイトと画像サーバーに直接接続します。MangaDex の画像配信ネットワーク（MangaDex@Home）から画像を取得したときは、その結果を MangaDex に直接送ります。[プライバシーポリシー（英語）](PRIVACY.md)

## ガイド・サポート

[初めてのダウンロード](https://github.com/oovz/Tako/wiki/Quick-Start.ja) · [フォルダとファイル名](https://github.com/oovz/Tako/wiki/Template-Macros.ja) · [ダウンロードのトラブル](https://github.com/oovz/Tako/wiki/Troubleshooting.ja) · [権限について](https://github.com/oovz/Tako/wiki/Permissions.ja) · [プライバシーポリシー（英語）](PRIVACY.md)

[不具合の報告や対応サイトのリクエスト](https://github.com/oovz/Tako/issues/new/choose)を受け付けています。ローカルでのインストールや開発については、[開発者向けガイド（英語）](CONTRIBUTING.md)をご覧ください。

[ソフトウェアのライセンス（MIT）](LICENSE) · 掲載漫画：[ブラックジャックによろしく — 佐藤秀峰](https://www.densho810.com/free/)
