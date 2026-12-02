<div align="center">

<img src="public/icon/128.png" alt="Tako のロゴ" width="112" />

# Tako Manga Downloader

**いつものブラウザで、好きな漫画を手元に。**

Tako は漫画を保存するブラウザ拡張機能です。サイドパネルで読みたい話を選び、1 話ずつ CBZ や ZIP にまとめたり、ページごとに画像を保存したりできます。

<a href="https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb"><img src="https://developer.chrome.com/static/docs/webstore/branding/image/iNEddTyWiMfLSwFD6qGq.png" alt="Tako を Chrome に追加" width="206" /></a>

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

Chrome のサイドパネルで、別々の作品から読みたい話をまとめてキューに追加できます。ダウンロード中もほかの作品を探せます。保存した話はオフラインでも読めます。

- 📚 **いつものアプリで読める。** リーダーで読むなら CBZ、あとで展開するなら ZIP を選べます。ページごとに画像を保存することもできます。CBZ には作品の表紙を入れられます。サイトが各話のタイトルや公開日を提供していれば、`ComicInfo.xml` に記録できます。
- 📁 **書庫を自動で整理。** 「ストレージとファイル」で、保存先のフォルダやファイル名の例を確認できます。一度テンプレートを決めておけば、次のダウンロードからその名前が使われます。
- 🔄 **サイドパネルでダウンロードを管理。** 「キュー」で待機中のタスクを並べ替えたり、途中で止まった話をもう一度ダウンロードしたりできます。保存した話は「最近」に表示されます。

## 読みたい話をまとめてダウンロードする

1. Chrome 150 以降で [Chrome ウェブストアから Tako をインストール](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)します。
2. [サイトごとの案内](https://github.com/oovz/Tako/wiki/Supported-Sites.ja)に沿って、作品ページまたはエピソードページを開きます。保存してよい話で、そのサイトのウェブビューアで自分が読めるものを選んでください。
3. Tako のアイコンをクリックし、サイドパネルの「マンガ」で話を選んで「ダウンロード」を押します。
4. 保存が終わるまでは Chrome を起動したままにしてください。進み具合は「キュー」、保存した話は「最近」で確認できます。

初期設定は CBZ です。形式を変えるには、新しい話をキューに追加する前に「オプション → ストレージとファイル」で保存形式を選び、「変更を保存」を押します。

## いつもの漫画リーダーで読む

CBZ を書庫に取り込むときは、作品ごとにフォルダを作り、その中に 1 話ずつファイルを置きます。

- **Komga・Kavita** — 作品フォルダをライブラリのフォルダに入れ、ライブラリをスキャンします。
- **Mihon・Tachiyomi** — 作品フォルダをローカルソースにコピーします。
- **Panels・YACReader・CDisplayEx** — リーダーで CBZ を開きます。

[リーダーに合わせてフォルダとファイル名を設定する](https://github.com/oovz/Tako/wiki/Reader-Libraries.ja)。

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

### Chrome と Firefox にはどうやってインストールしますか？

Chrome 150 以降なら、[Chrome ウェブストアから追加](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)できます。[GitHub Releases の Chrome 用 ZIP を読み込む方法](https://github.com/oovz/Tako/wiki/Quick-Start.ja)もあります。デスクトップ版 Firefox 153 以降では、[テスト用に一時インストール](CONTRIBUTING.md#load-tako-in-firefox-for-testing)してサイドバーを試せます。Firefox を再起動すると、一時インストールした Tako は削除されます。

表示言語は日本語、英語、簡体字中国語、繁体字中国語、韓国語から選べます。

### 「マンガ」タブが表示されないのはなぜですか？

対応する漫画ページを今のタブで開いてください。「マンガ」タブが先に表示され、話の一覧はあとから読み込まれることもあります。pixivコミックでは作品ページを、少年ジャンプ＋ではエピソードページを開いてください。ページが合っていても表示されないときは、「オプション → サイト統合」でそのサイトが有効か確認します。[サイトごとに開くページ](https://github.com/oovz/Tako/wiki/Supported-Sites.ja)

### MangaDex の話を保存するには？

MangaDex は初期設定では無効です。「オプション → サイト統合」で有効にし、サイトへのアクセスを許可して「変更を保存」を押します。Firefox では、画像の取得結果を MangaDex に送る許可も必要です。その後、作品ページを開いて話を選んでください。[MangaDex の設定と言語の絞り込み](https://github.com/oovz/Tako/wiki/Save-From-MangaDex#日本語)

### ダウンロードしたファイルはどこにありますか？

初期設定では、ブラウザのダウンロード先に `TMD/<作品名>/<話のタイトル>.cbz` ができます。Chrome では「オプション → ストレージとファイル」で新しいタスクの保存先を選べます。すでにキューに入っているタスクの保存先は元のフォルダのままです。Firefox ではブラウザの設定でダウンロード先を選びます。

### 読んだ作品やダウンロードの履歴は開発者に送られますか？

いいえ。設定、キュー、ダウンロード履歴はブラウザ内に保存されます。広告や開発者向けの利用状況の解析はありません。Tako は漫画サイトと画像サーバーに直接接続します。MangaDex の画像配信ネットワーク（MangaDex@Home）から画像を取得したときは、その結果を MangaDex に直接送ります。[プライバシーポリシー（英語）](PRIVACY.md)

## 困ったときのガイド

[初めてのダウンロード](https://github.com/oovz/Tako/wiki/Quick-Start.ja) · [フォルダとファイル名](https://github.com/oovz/Tako/wiki/Template-Macros.ja) · [ダウンロードのトラブル](https://github.com/oovz/Tako/wiki/Troubleshooting.ja) · [権限について](https://github.com/oovz/Tako/wiki/Permissions.ja) · [プライバシーポリシー（英語）](PRIVACY.md)

[不具合の報告や対応サイトのリクエスト](https://github.com/oovz/Tako/issues/new/choose)を受け付けています。ローカルでのインストールや開発については、[開発者向けガイド（英語）](CONTRIBUTING.md)をご覧ください。

[ソフトウェアのライセンス（MIT）](LICENSE) · 掲載漫画　[ブラックジャックによろしく — 佐藤秀峰](https://www.densho810.com/free/)
