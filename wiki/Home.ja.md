<p align="center">
  <img src="https://raw.githubusercontent.com/oovz/Tako/main/public/icon/128.png" width="80" alt="Tako のロゴ">
</p>

# Tako Manga Downloader の使い方

<a name="tako-ヘルプ"></a>

[English](Home) · [日本語](Home.ja) · [简体中文](Home.zh-CN) · [繁體中文](Home.zh-TW) · [한국어](Home.ko)

Tako Manga Downloader は、対応サイトで読める漫画を話ごとに保存する拡張機能です。Chrome のサイドパネルや Firefox のサイドバーで話を選んだら、そのまま別の作品を探せます。初期設定では 1 話につき 1 つの CBZ ファイルになります。ZIP やページごとの画像も選べます。

## Tako を入手する

[Chrome ウェブストア](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)からインストールできます。Chrome 150 以降が必要です。表示言語は英語、日本語、簡体字中国語、繁体字中国語、韓国語から選べます。

Firefox 版を試すには、デスクトップ版 Firefox 153 以降で[一時インストールの手順](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#load-tako-in-firefox-for-testing)に従ってください。

**[初めてのダウンロード →](Quick-Start.ja)**

## 読者向けガイド

| ガイド                                        | 内容                                                       |
| --------------------------------------------- | ---------------------------------------------------------- |
| [対応サイト](Supported-Sites.ja)              | サイトごとに開くページや閲覧に必要な条件を確認する         |
| [保存形式の選び方](Quick-Start.ja#形式を選ぶ) | CBZ、ZIP、ページごとの画像の違いを確認する                 |
| [保存先とファイル名](Template-Macros.ja)      | 作品別のフォルダや話数入りのファイル名を設定する           |
| [リーダーで読む](Reader-Libraries.ja)         | 保存した CBZ を Komga、Kavita、Mihon に取り込む            |
| [トラブルシューティング](Troubleshooting.ja)  | 失敗した話や保存先を確認し、フォルダへのアクセスを復旧する |
| [権限](Permissions.ja)                        | サイトへのアクセスと MangaDex への報告に必要な権限         |

設定、キューの記録、ダウンロード履歴はブラウザ内に保存されます。Tako は対応サイトとその画像配信サービスに直接接続します。画像を取得したときに MangaDex へ送る情報など、詳しくは[プライバシーポリシー](https://github.com/oovz/Tako/blob/main/PRIVACY.md)をご覧ください。

## 開発に参加する方へ

環境の準備と検証の手順は[開発者向けガイド](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md)をご覧ください。[アーキテクチャ](Architecture.ja)では拡張機能の構成を、[サイト統合ガイド](Site-Integration-Guide.ja)ではサイトの追加方法を説明しています。

このページは[英語版](Home)から機械翻訳されています。
