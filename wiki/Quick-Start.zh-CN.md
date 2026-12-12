# 安装 Tako，下载第一章漫画

<a name="快速入门"></a>

[English](Quick-Start) · [日本語](Quick-Start.ja) · [简体中文](Quick-Start.zh-CN) · [繁體中文](Quick-Start.zh-TW) · [한국어](Quick-Start.ko)

Tako Manga Downloader 默认每章存成一个 CBZ 文件。在支持的网站打开漫画，再到侧边栏勾选想读的章节。

## 安装 Tako

- **Chrome 150 或更高版本。** 打开 [Tako 的 Chrome 应用商店页面](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)，点击**添加至 Chrome**。
- **Microsoft Edge 150 或更高版本。** 打开 [Tako 的 Chrome 应用商店页面](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)，点击**获取**。如果看到提示，请允许来自其他应用商店的扩展，再选择**添加扩展**。[Microsoft 安装说明](https://support.microsoft.com/zh-cn/edge/add-turn-off-or-remove-extensions-in-microsoft-edge)
- **桌面版 Firefox 153 或更高版本。** 在普通窗口的默认容器中打开 [Tako 的 Firefox 附加组件页面](https://addons.mozilla.org/zh-CN/firefox/addon/tako-manga-downloader/)，点击**添加到 Firefox**，然后确认安装。

可以在浏览器扩展菜单里把 Tako 固定到工具栏。其他基于 Chromium 的浏览器也可以使用，是否支持侧边栏和自定义文件夹取决于对应浏览器。

部分支持的网站含有年龄受限的内容。如果 Chrome 应用商店将 Tako 标为成人内容，请登录符合年龄要求的 Google 账号再安装。

<details>
<summary>在 Chrome 或 Edge 中安装 GitHub 发布版本</summary>

1. 打开 [GitHub Releases](https://github.com/oovz/Tako/releases)，下载所需版本的 Chrome ZIP 文件。
2. 将文件解压到电脑上的一个文件夹。
3. 在 Chrome 中打开 `chrome://extensions`，或在 Edge 中打开 `edge://extensions`，启用**开发者模式**。
4. 点击**加载已解压的扩展程序**，选择解压后的文件夹。

使用这个安装方式时，解压后的文件夹要留在原处，直到卸载 Tako。[本地构建指南（英文）](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#quick-setup) · [Microsoft 旁加载说明](https://learn.microsoft.com/zh-cn/microsoft-edge/extensions/getting-started/extension-sideloading)

</details>

## 下载你的第一章

1. 在[支持的网站](Supported-Sites.zh-CN)打开漫画。多数网站要打开展示整部作品的页面，Shonen Jump+（少年ジャンプ＋）则要打开其中一话。
2. 点击 Tako 图标，打开侧边栏。
3. 打开**漫画**页，选择想要的章节，点击**下载**。
4. 在**队列**页查看进度，打开**最近**页查看已保存的章节。

侧边栏默认打开**队列**。当前标签页是支持的漫画页面时，就会出现**漫画**页。要看完整的下载记录，可以从**最近**页进入选项。

按默认设置下载后，打开浏览器下载目录里的 `TMD`，再到作品文件夹里找 CBZ。可以直接用漫画阅读器打开，也可以[按作品加入书库](Reader-Libraries.zh-CN)。

> [!TIP]
> MangaDex 默认关闭。请在**选项 → 站点集成**中启用，允许网站访问。Firefox 还需要你允许 Tako 向 MangaDex 报告图片下载结果。点击**保存更改**，再返回作品页。

## 选择格式

CBZ 是扩展名为 `.cbz` 的 ZIP 文件，里面装着一章漫画的页面图片。用支持 CBZ 的漫画阅读器打开，就能一页页往下读。

| 格式       | 保存结果                     | 适合怎么用           |
| ---------- | ---------------------------- | -------------------- |
| **CBZ**    | 每章一个 `.cbz` 文件         | 用漫画阅读器离线看   |
| **ZIP**    | 每章一个 `.zip` 压缩包       | 解压后取出章节图片   |
| **不归档** | 每章一个文件夹，每页一张图片 | 直接打开或复制某一页 |

从侧边栏或 Firefox 侧栏点击**设置**图标（或在 Chrome、Edge 中右键点击 Tako 图标选择**选项**）。在**存储与文件**中选择归档格式，然后点击**保存更改**。

还可以附上系列封面和 `ComicInfo.xml` 元数据，供兼容的阅读器使用。[文件名模板](Template-Macros.zh-CN)可设置文件夹结构和章节命名方式。

## 选择保存文件夹

在 Chrome 或 Edge 的**选项 → 存储与文件**中，默认保存到浏览器下载目录。要直接存到其他文件夹，请开启**保存到文件夹**，点击**选择文件夹**，再点击**保存更改**，并按提示完成文件夹权限设置。[文件夹访问说明](Permissions.zh-CN#文件夹访问)

桌面版 Firefox 请在 [Firefox 下载设置](https://support.mozilla.org/kb/where-find-and-manage-downloaded-files-firefox)里修改“保存文件至”目录。

下载过程中也可以修改默认设置。已加入队列的任务会保留各自的文件夹和指定的文件名，重试或重新开始时也一样。在 Chrome 和 Edge 中，新任务还会记住创建时是否显示“另存为”对话框。要将章节保存到其他位置，请修改默认设置并创建新任务。

**文件夹不可用时使用浏览器下载**默认关闭。开启后，新任务如果无法使用所选文件夹，可以改用浏览器下载。一旦任务开始向该文件夹写入文件，就不能再切换。

## 管理下载

要再加一批，打开另一部作品，或在当前作品里多选几章，再点击**下载**。Tako 按队列逐章处理。下载时请保持浏览器运行。要让某一批章节先下载，在**队列**中拖动等待任务旁的排序按钮，也可以点击按钮，直接输入要排在第几位。

- 使用**重试失败章节**再次处理任务中未完成的部分。只保存了部分内容的章节会从头开始。
- 使用**重新开始任务**重新下载该任务中的全部章节。
- 点击**取消下载**可以停止尚未开始的部分。已经保存的文件会保留，浏览器已经接手的下载也会继续。
- 打开**选项 → 活动与记录**，查看保留的所有任务。在**章节记录**中点击**下一页**，可查看更早的记录，每页 20 条。清除任务历史后，章节记录仍会保留。

文件夹权限错误、任务中断或**此前已处理**结果的说明，请参阅[问题排查](Troubleshooting.zh-CN)。
