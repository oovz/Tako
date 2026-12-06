# Tako Manga Downloader の構成

<a name="アーキテクチャ"></a>

[English](Architecture) · [日本語](Architecture.ja) · [简体中文](Architecture.zh-CN) · [繁體中文](Architecture.zh-TW) · [한국어](Architecture.ko)

Tako Manga Downloader は WXT と Manifest V3 を使い、デスクトップ版 Chrome と Edge 150 以降、および Firefox 153 以降に対応しています。どちらのビルドもダウンロードキューを保存します。Chrome と Edge は同じビルドを使用します。このビルドではサービスワーカーがキューを管理し、オフスクリーンドキュメントが各話を処理します。Firefox ではバックグラウンドのイベントページがキューを管理し、その中の非表示フレームで各話を処理します。

ダウンロードの操作は[クイックスタート](Quick-Start.ja)と[トラブルシューティング](Troubleshooting.ja)をご覧ください。

## 拡張機能の構成

| 構成要素                 | 役割                                                                              |
| ------------------------ | --------------------------------------------------------------------------------- |
| サイドパネルとオプション | 話の選択、ダウンロードの進捗、履歴、設定                                          |
| バックグラウンド         | キュー、保存済みの状態、権限、ブラウザのダウンロードを管理                        |
| 各話の処理               | ページ画像の取得と処理、アーカイブの作成、Chrome と Edge での指定フォルダへの保存 |
| サイト統合機能           | サイトの識別、作品情報、話一覧、画像の取り扱い                                    |

## ソースの案内

| 作業対象                   | 参照先                                                                                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| サイドパネルとオプション   | [`entrypoints/sidepanel/`](https://github.com/oovz/Tako/tree/main/entrypoints/sidepanel), [`entrypoints/options/`](https://github.com/oovz/Tako/tree/main/entrypoints/options) |
| バックグラウンドのタスク   | [`entrypoints/background/`](https://github.com/oovz/Tako/tree/main/entrypoints/background)                                                                                     |
| 画像処理とアーカイブ作成   | [`entrypoints/offscreen/`](https://github.com/oovz/Tako/tree/main/entrypoints/offscreen)                                                                                       |
| サイト対応                 | [`src/site-integrations/`](https://github.com/oovz/Tako/tree/main/src/site-integrations)                                                                                       |
| ドメインロジック           | [`src/domain/`](https://github.com/oovz/Tako/tree/main/src/domain)                                                                                                             |
| 設定と履歴の保存           | [`src/storage/`](https://github.com/oovz/Tako/tree/main/src/storage)                                                                                                           |
| 共通のランタイム機能       | [`src/runtime/`](https://github.com/oovz/Tako/tree/main/src/runtime)                                                                                                           |
| 統合機能のインターフェース | [`src/types/site-integrations.ts`](https://github.com/oovz/Tako/blob/main/src/types/site-integrations.ts)                                                                      |

環境の準備やテストの手順は[開発者向けガイド](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md)に、サイトの追加方法は[サイト統合ガイド](Site-Integration-Guide.ja)にまとめています。

## 参考資料

- [Chrome 拡張機能の Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate)
- [Chrome サイドパネル API](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)
- [Chrome オフスクリーン API](https://developer.chrome.com/docs/extensions/reference/api/offscreen)
- [Chrome ダウンロード API](https://developer.chrome.com/docs/extensions/reference/api/downloads)
- [Microsoft Edge API](https://learn.microsoft.com/en-us/microsoft-edge/extensions/developer-guide/api-support)
- [Firefox のバックグラウンドスクリプト](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Background_scripts)
- [Firefox のサイドバー](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/user_interface/Sidebars)
