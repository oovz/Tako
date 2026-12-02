# Tako で保存した CBZ を Komga、Kavita、Mihon で読む

<a name="保存した-cbz-をリーダーで読む"></a>

[English](Reader-Libraries) · [日本語](Reader-Libraries.ja) · [简体中文](Reader-Libraries.zh-CN) · [繁體中文](Reader-Libraries.zh-TW) · [한국어](Reader-Libraries.ko)

Komga、Kavita、Mihon で読むには、Tako で 1 話ずつ CBZ に保存し、作品ごとにフォルダーを分けます。Komga と Kavita ではライブラリをスキャンします。Mihon では作品のフォルダーを Android 端末のローカルソースにコピーしてください。

## 話数をファイル名に入れる

1. Tako の**オプション → ストレージとファイル**で **CBZ** を選びます。リーダーに各話の情報を渡すには、**ComicInfo.xml を含める**をオンにします。**シリーズカバーを含める**をオンにすると、取得できた表紙も入ります。
2. **保存先内のフォルダーパス**に `TMD/<SERIES_TITLE>`、**アーカイブのファイル名**に `<SERIES_TITLE> ch<CHAPTER_NUMBER_PAD3>` を入力します。話数の情報がなく各話のタイトルだけがあるサイトでは、ファイル名に `<CHAPTER_TITLE>` を使います。拡張子は自動で付きます。
3. **変更を保存**してからダウンロードを始めます。たとえば『ブラックジャックによろしく』の最初の 3 話は次のように並びます。

```text
TMD/
└── ブラックジャックによろしく/
    ├── ブラックジャックによろしく ch001.cbz
    ├── ブラックジャックによろしく ch002.cbz
    └── ブラックジャックによろしく ch003.cbz
```

## ライブラリに追加する

- **Komga** では、サーバーからアクセスできる場所に `TMD` を置き、このフォルダーをライブラリとしてスキャンします。作品フォルダー内のファイルが同じ作品にまとまります。[Komga のスキャンガイド](https://komga.org/docs/guides/scan-analysis-refresh/)
- **Kavita** では、Manga タイプのライブラリに `TMD` を追加してスキャンします。メタデータに話数がない場合も、ファイル名の `ch001` から話数を読み取れます。[Kavita のファイル命名規則](https://wiki.kavitareader.com/guides/scanner/managefiles/)
- **Mihon** では、Android 端末で 作品フォルダーだけを、Mihon の保存先にある `local` にコピーします。**ブラウズ → ソース → ローカルソース** から作品を開けます。後から話を追加したら、話の一覧を下に引いて更新します。[Mihon のローカルソース](https://mihon.app/docs/guides/local-source/)

![『ブラックジャックによろしく』の CBZ ファイル 3 件と、第 1 話のファイルに入っているメタデータと画像](https://raw.githubusercontent.com/oovz/Tako/main/assets/store/ja/screenshot-03-library-1280x800.png)

## ComicInfo.xml に入る情報

CBZ の直下にある `ComicInfo.xml` には、作品名（`Series`）、各話のタイトル（`Title`）、掲載ページ（`Web`）、ページ数（`PageCount`）、形式（`Format`）、漫画の読み方向に関する情報（`Manga`）、生成時の記録（`Notes`）が入ります。作品の表紙を保存した場合、`Pages` の先頭画像に `FrontCover` が付きます。

サイトから取得できる場合は、次の項目も記録します。

- 話数、全話数、巻数、年月日：`Number`、`Count`、`Volume`、`Year`、`Month`、`Day`。各話の公開日がある場合は、作品の年よりもそちらを優先します。
- 著者、作画、出版社、レーベル、スキャン情報：`Writer`、`Penciller`、`Publisher`、`Imprint`、`ScanInformation`。
- あらすじ、ジャンル、言語、年齢区分、読者評価、白黒の区別：`Summary`、`Genre`、`LanguageISO`、`AgeRating`、`CommunityRating`、`BlackAndWhite`。

表示される項目はリーダーによって異なります。保存先や名前を変える例は[テンプレートマクロ](Template-Macros.ja)にあります。
