# 在 Komga、Kavita 或 Mihon 里读 Tako 保存的 CBZ

<a name="在漫画阅读器里打开-cbz"></a>

[English](Reader-Libraries) · [日本語](Reader-Libraries.ja) · [简体中文](Reader-Libraries.zh-CN) · [繁體中文](Reader-Libraries.zh-TW) · [한국어](Reader-Libraries.ko)

要在 Komga、Kavita 或 Mihon 里读下载好的漫画，先用 Tako 把每章存成一个 CBZ，同一部作品的文件放在同一个文件夹里。Komga 和 Kavita 通过扫描书库找到这些章节。用 Mihon 时，把作品文件夹复制到 Android 设备的本地图源目录。

## 用章节编号命名文件

1. 在 Tako 的**选项 → 存储与文件**中选择 **CBZ**。开启**包含 ComicInfo.xml**，阅读器就能读取章节信息。开启**包含系列封面**后，Tako 也会把能获取到的封面存入文件。
2. 将**保存子文件夹路径**设为 `TMD/<SERIES_TITLE>`，将**压缩包文件名**设为 `<SERIES_TITLE> ch<CHAPTER_NUMBER_PAD3>`。如果网站只有章节标题，没有章节编号，就用 `<CHAPTER_TITLE>` 作为文件名。扩展名由 Tako 自动添加。
3. 点击**保存更改**，再把章节加入队列。以《Give My Regards to Black Jack》的前三章为例，文件名如下。

```text
TMD/
└── Give My Regards to Black Jack/
    ├── Give My Regards to Black Jack ch001.cbz
    ├── Give My Regards to Black Jack ch002.cbz
    └── Give My Regards to Black Jack ch003.cbz
```

## 把漫画加入书库

- **Komga**：将 `TMD` 放在服务器能访问的位置，把它设为书库目录并扫描。Komga 会把同一作品文件夹里的章节归在一起。[Komga 书库扫描说明](https://komga.org/docs/guides/scan-analysis-refresh/)
- **Kavita**：将 `TMD` 加入 Manga 类型的书库并扫描。如果 CBZ 的元数据里没有章节编号，Kavita 可以从文件名中的 `ch001` 识别章序。[Kavita 文件命名说明](https://wiki.kavitareader.com/guides/scanner/managefiles/)
- **Mihon**：在 Android 设备上，把作品文件夹复制到 Mihon 存储目录下的 `local`。打开**浏览 → 图源 → 本地图源**即可找到这部漫画。以后加入新章节，在章节列表中下拉刷新即可。[Mihon 本地图源说明](https://mihon.app/docs/guides/local-source/)

![《Give My Regards to Black Jack》的三个 CBZ 文件，以及第一章压缩包里的元数据和图片](https://raw.githubusercontent.com/oovz/Tako/main/assets/store/zh_CN/screenshot-03-library-1280x800.png)

## ComicInfo.xml 里有哪些信息

CBZ 根目录下的 `ComicInfo.xml` 记录作品名（`Series`）、章节标题（`Title`）、来源网址（`Web`）、页数（`PageCount`）、格式（`Format`）、漫画阅读方向信息（`Manga`）和文件生成记录（`Notes`）。如果 CBZ 包含作品封面，`Pages` 中的第一张图会标为 `FrontCover`。

网站提供相应信息时，Tako 还会写入以下字段。

- 章节编号、总章数、卷号和日期：`Number`、`Count`、`Volume`、`Year`、`Month`、`Day`。有章节发布日期时，优先采用这个日期，其次才用作品年份。
- 作者、画师、出版社、出版品牌和扫译信息：`Writer`、`Penciller`、`Publisher`、`Imprint`、`ScanInformation`。
- 简介、类别、语言、年龄分级、读者评分和黑白标记：`Summary`、`Genre`、`LanguageISO`、`AgeRating`、`CommunityRating`、`BlackAndWhite`。

不同阅读器显示的字段各有不同。若要按其他方式整理文件，见[文件夹和文件名模板](Template-Macros.zh-CN)。
