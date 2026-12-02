# Tako 为什么需要网站访问和下载权限？

<a name="权限说明"></a>

[English](Permissions) · [日本語](Permissions.ja) · [简体中文](Permissions.zh-CN) · [繁體中文](Permissions.zh-TW) · [한국어](Permissions.ko)

Tako Manga Downloader 需要 Chrome 授权才能在支持的网站识别章节、获取图片并保存文件。设置、队列和下载记录都留在你的浏览器里。

## 网站访问

Tako 会访问支持的网站、网站的 API 和图片服务器，以及同一网站的备用域名，以便加载作品信息和章节图片。各站要打开哪个页面，见[支持的网站](Supported-Sites.zh-CN)。

如果网站需要登录才能阅读，Tako 可以使用浏览器管理的该站登录 Cookie。

MangaDex 默认关闭。在**选项 → 站点集成**中启用后，Chrome 会请求 HTTPS 网站访问权限，因为 MangaDex 使用的社区图片服务器地址会变化。如果拒绝授权，MangaDex 会保持关闭。 在 Firefox 里启用 MangaDex 时，还需要允许 Tako 直接向 MangaDex 报告图片下载结果。

关闭相关站点集成时，Tako 会移除不再需要的可选网站访问权限。扩展安装时声明的固定网站权限会保留。你也可以在 Chrome 的扩展程序设置中查看网站访问权限。

## 浏览器权限

| 权限                                  | Tako 的用途                                                    |
| ------------------------------------- | -------------------------------------------------------------- |
| `storage`                             | 在浏览器配置文件中保存设置、队列记录和历史                     |
| `unlimitedStorage`                    | 让队列和历史记录可以超过 Chrome 默认的扩展存储配额             |
| `sidePanel`                           | 在阅读标签页旁显示章节选择和下载进度                           |
| `tabs`                                | 读取标签页网址和标题，识别支持的漫画页面                       |
| `webNavigation`                       | 切换页面时更新章节列表                                         |
| `scripting`                           | 网址或抓取的页面不足以提供信息时，读取支持网站中必要的页面信息 |
| `offscreen`                           | 在后台处理图片、创建压缩包并写入所选文件夹                     |
| `downloads`                           | 通过 Chrome 下载保存文件，并检查保存是否完成                   |
| `notifications`                       | 启用通知后显示下载通知                                         |
| `alarms`                              | 检查正在进行的下载                                             |
| `declarativeNetRequestWithHostAccess` | 设置受支持图片服务器需要的请求头，例如来源页面                 |

## 文件夹访问

以下步骤适用于 Chrome 的自选文件夹。桌面版 Firefox 会使用 [Firefox 下载设置](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#find-files-saved-by-firefox)里指定的保存位置。

选择自定义文件夹会打开 Chrome 的文件夹选择器。随后 Tako 可以向该文件夹及其子文件夹保存文件。所选文件夹的信息保存在本地，供设置和下载使用。

修改默认文件夹会影响新任务。已有任务保留原来的文件夹，**再次授权**会为该文件夹恢复权限。如果任务无法保存，请参阅[文件夹访问权限丢失](Troubleshooting.zh-CN#文件夹访问权限丢失)。

## 隐私

设置、队列记录和下载历史保存在本地。下载请求直接发往支持的网站及其图片服务。Tako 不使用开发者分析服务，也没有接收章节内容的服务器。

启用 MangaDex 后，Tako 会将 MangaDex@Home 要求的传输报告直接发送给 MangaDex。[隐私政策](https://github.com/oovz/Tako/blob/main/PRIVACY.md)说明了报告的内容。

> 本页由[英文原文](Permissions)机器翻译而来。
