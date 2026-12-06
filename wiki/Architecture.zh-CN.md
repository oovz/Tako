# Tako 扩展的架构与下载流程

<a name="架构"></a>

[English](Architecture) · [日本語](Architecture.ja) · [简体中文](Architecture.zh-CN) · [繁體中文](Architecture.zh-TW) · [한국어](Architecture.ko)

Tako Manga Downloader 使用 WXT 和 Manifest V3，支持桌面版 Chrome 和 Edge 150 及以上版本，以及 Firefox 153 及以上版本。两种构建都会保存下载队列。Chrome 和 Edge 使用同一个构建，由后台服务工作线程管理队列，在离屏文档中处理章节。Firefox 由后台事件页面管理队列，在页面内的隐藏框架中处理章节。

下载章节的操作见[快速入门](Quick-Start.zh-CN)和[问题排查](Troubleshooting.zh-CN)。

## 扩展组成

| 组件         | 职责                                                           |
| ------------ | -------------------------------------------------------------- |
| 侧边栏与选项 | 章节选择、下载进度、历史和设置                                 |
| 后台         | 管理队列、已保存的状态、权限和浏览器下载                       |
| 章节处理     | 获取和处理图片、生成压缩包，在 Chrome 和 Edge 中写入自选文件夹 |
| 站点集成     | 识别网站、解析系列信息和章节列表、处理图片                     |

## 源码索引

| 修改内容       | 入口                                                                                                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 侧边栏与选项   | [`entrypoints/sidepanel/`](https://github.com/oovz/Tako/tree/main/entrypoints/sidepanel), [`entrypoints/options/`](https://github.com/oovz/Tako/tree/main/entrypoints/options) |
| 后台任务       | [`entrypoints/background/`](https://github.com/oovz/Tako/tree/main/entrypoints/background)                                                                                     |
| 图片处理和打包 | [`entrypoints/offscreen/`](https://github.com/oovz/Tako/tree/main/entrypoints/offscreen)                                                                                       |
| 网站支持       | [`src/site-integrations/`](https://github.com/oovz/Tako/tree/main/src/site-integrations)                                                                                       |
| 领域逻辑       | [`src/domain/`](https://github.com/oovz/Tako/tree/main/src/domain)                                                                                                             |
| 设置和历史存储 | [`src/storage/`](https://github.com/oovz/Tako/tree/main/src/storage)                                                                                                           |
| 共享运行时服务 | [`src/runtime/`](https://github.com/oovz/Tako/tree/main/src/runtime)                                                                                                           |
| 站点接口       | [`src/types/site-integrations.ts`](https://github.com/oovz/Tako/blob/main/src/types/site-integrations.ts)                                                                      |

环境配置和测试见[贡献指南](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md)。添加网站支持请参阅[站点集成指南](Site-Integration-Guide.zh-CN)。

## 参考资料

- [Chrome 扩展 Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate)
- [Chrome 侧边栏 API](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)
- [Chrome 离屏 API](https://developer.chrome.com/docs/extensions/reference/api/offscreen)
- [Chrome 下载 API](https://developer.chrome.com/docs/extensions/reference/api/downloads)
- [Microsoft Edge API](https://learn.microsoft.com/en-us/microsoft-edge/extensions/developer-guide/api-support)
- [Firefox 后台脚本](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Background_scripts)
- [Firefox 侧栏](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/user_interface/Sidebars)
