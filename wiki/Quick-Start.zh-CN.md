# 在 Chrome 里安装 Tako，下载第一章漫画

<a name="快速入门"></a>

[English](Quick-Start) · [日本語](Quick-Start.ja) · [简体中文](Quick-Start.zh-CN) · [繁體中文](Quick-Start.zh-TW) · [한국어](Quick-Start.ko)

在 Chrome 里用 Tako Manga Downloader 下载漫画时，默认每章存成一个 CBZ 文件。在支持的网站打开漫画，再到侧边栏勾选想读的章节即可。使用桌面版 Firefox 时，请按[临时安装步骤](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#load-tako-in-firefox-for-testing)操作。

## 安装 Tako

1. 在 Chrome 150 或更新版本中打开 [Tako 的 Chrome 应用商店页面](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)。
2. 点击**添加至 Chrome**。
3. 打开 Chrome 的扩展程序菜单，将 Tako 固定到工具栏，方便找到图标。

部分支持的网站含有年龄受限的内容。如果 Chrome 应用商店将 Tako 标为成人内容，请登录符合年龄要求的 Google 账号再安装。

<details>
<summary>安装 GitHub 发布版本</summary>

1. 打开 [GitHub Releases](https://github.com/oovz/Tako/releases)，下载所需版本的 Chrome ZIP 文件。
2. 将文件解压到电脑上的一个文件夹。
3. 打开 `chrome://extensions`，启用**开发者模式**。
4. 点击**加载已解压的扩展程序**，选择解压后的文件夹。

使用这个安装方式时，解压后的文件夹要留在原处，直到卸载 Tako。本地构建请参阅[贡献者环境配置指南](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#quick-setup)。

</details>

## 下载你的第一章

1. 在[支持的网站](Supported-Sites.zh-CN)打开漫画。多数网站要打开展示整部作品的页面，Shonen Jump+（少年ジャンプ＋）则要打开其中一话。
2. 点击 Tako 图标，打开 Chrome 侧边栏。
3. 打开**漫画**页，选择想要的章节，点击**下载**。
4. 在**队列**页查看进度，打开**最近**页查看已保存的章节。

侧边栏默认打开**队列**。当前标签页是支持的漫画页面时，就会出现**漫画**页。要看完整的下载记录，可以从**最近**页进入选项。

按默认设置下载后，打开 Chrome 下载目录里的 `TMD`，再到作品文件夹里找 CBZ。可以直接用漫画阅读器打开，也可以[按作品加入书库](Reader-Libraries.zh-CN)。

> [!TIP]
> MangaDex 默认关闭。请在**选项 → 站点集成**中启用，接受 Chrome 的网站访问请求，点击**保存更改**，再返回系列页面。

## 选择格式

CBZ 是扩展名为 `.cbz` 的 ZIP 文件，里面装着一章漫画的页面图片。用支持 CBZ 的漫画阅读器打开，就能一页页往下读。

| 格式       | 保存结果                     | 适合怎么用           |
| ---------- | ---------------------------- | -------------------- |
| **CBZ**    | 每章一个 `.cbz` 文件         | 用漫画阅读器离线看   |
| **ZIP**    | 每章一个 `.zip` 压缩包       | 解压后取出章节图片   |
| **不归档** | 每章一个文件夹，每页一张图片 | 直接打开或复制某一页 |

从侧边栏打开**设置**，或右键点击 Tako 图标并选择**选项**。在**存储与文件**中选择压缩格式，然后点击**保存更改**。

还可以附上系列封面和 ComicInfo.xml 元数据，供兼容的阅读器使用。[文件名模板](Template-Macros.zh-CN)可设置文件夹结构和章节命名方式。

## 选择保存文件夹

在**选项 → 存储与文件**中，保留**使用浏览器下载**即可使用 Chrome 的下载位置。要保存到其他位置，请选择**使用自定义文件夹（File System Access）**并选取文件夹。点击**保存更改**。如果选择了自定义文件夹，请在选项中完成设置，并在 Chrome 再次请求访问权限时选择**每次访问时都允许**。

桌面版 Firefox 的保存位置要在 [Firefox 下载设置](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#find-files-saved-by-firefox)里修改。

下载过程中也可以修改默认设置。已加入队列的任务会保留各自的文件夹和指定的文件名，重试或重新开始时也一样。要将章节保存到其他位置，请修改默认设置并创建新任务。

**文件夹不可用时使用 Chrome 下载**默认关闭。开启后，新任务如果无法使用所选文件夹，可以改用 Chrome 下载。一旦任务尝试往文件夹写入文件，就不能再切换。

## 管理下载

要再加一批，打开另一部作品，或在当前作品里多选几章，再点击**下载**。Tako 按队列逐章处理。下载时请保持 Chrome 运行。 要让某一批章节先下载，在**队列**中拖动等待任务旁的排序按钮，也可以点击按钮，直接输入要排在第几位。

- 使用**重试失败章节**再次处理任务中未完成的部分。只保存了部分内容的章节会从头开始。
- 使用**重新开始任务**重新下载该任务中的全部章节。
- 点击**取消下载**可以停止剩下的工作。已经保存的文件会保留，Chrome 已经接手的下载也会继续。
- 在选项中打开**活动与记录**，查看以往的任务和章节记录。

文件夹权限错误、任务中断或**此前已处理**结果的说明，请参阅[问题排查](Troubleshooting.zh-CN)。

> 本页由[英文原文](Quick-Start)机器翻译而来。
