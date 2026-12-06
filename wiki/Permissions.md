# Why Tako needs site access and download permissions

<a name="permissions"></a>

[English](Permissions) · [日本語](Permissions.ja) · [简体中文](Permissions.zh-CN) · [繁體中文](Permissions.zh-TW) · [한국어](Permissions.ko)

Tako Manga Downloader uses browser permissions to find chapters on supported sites, fetch their images, and save files to your device. Your settings, queue, and download history stay in your browser profile.

## Website access

To load a series and its pages, Tako accesses the site, its APIs, its image servers, and any supported alternative domains. Check [Supported Sites](Supported-Sites) to see which page to open.

When a site requires an existing session, Tako can use the browser-managed cookies from your sign-in on that site.

MangaDex is disabled by default. If you enable it in **Options → Site Integrations**, your browser asks for access to HTTPS sites because MangaDex uses community image servers whose addresses change. If you decline, MangaDex stays disabled. In Firefox, enabling MangaDex also requires permission to send image delivery reports directly to MangaDex.

Optional website access that is no longer needed is removed when you disable the relevant site. Built-in access for the other supported sites stays enabled. You can also review site access in your browser’s extension settings.

## Browser permissions

| Permission                            | Why Tako uses it                                                                                     |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `storage`                             | Keep settings, queue records, and history in your browser profile                                    |
| `unlimitedStorage`                    | Allow queue and history records to grow beyond the browser’s default extension-storage quota         |
| `sidePanel`                           | Show chapter selection and download progress beside your reading tab in Chrome and Edge              |
| `tabs`                                | Read the tab URL and title to identify a supported manga page                                        |
| `webNavigation`                       | Update the chapter list when you move to another page                                                |
| `scripting`                           | Read necessary page information on supported sites when a URL or fetched page is insufficient        |
| `offscreen`                           | Process images, create archives, and write to a selected folder in the background in Chrome and Edge |
| `downloads`                           | Save files through the browser and check whether saving finished                                     |
| `notifications`                       | Show download notifications when notifications are enabled                                           |
| `alarms`                              | Check ongoing downloads                                                                              |
| `declarativeNetRequestWithHostAccess` | Set headers required by supported image servers, such as the referring page                          |

## Folder access

These steps apply to custom folders in Chrome and Edge. In desktop Firefox, Tako uses the **Save files to** folder selected in [Firefox’s download settings](https://support.mozilla.org/kb/where-find-and-manage-downloaded-files-firefox).

Turn on **Save to a folder** in **Options → Storage & Files**, select a folder, click **Save Changes**, and finish folder setup. The tab briefly switches pages to verify access and returns to Options. Choose **Allow on every visit** when your browser offers it. **Folder ready** confirms access stays granted after you close Options.

If the browser offers only temporary access after you install or reinstall Tako, allow access and reopen the prompt from Options. If it still offers temporary access, quit the browser completely and reopen it. Return to **Options → Storage & Files**, click **Open browser permission prompt**, and grant persistent access.

Changing the default folder affects new tasks. Existing tasks keep their original folder, and **Grant access again** renews access to that folder. See [Troubleshooting](Troubleshooting#folder-access-was-lost) if a task cannot save.

## Privacy

Settings, queue records, and download history stay local. Download requests go directly to the supported sites and their image services. Tako runs without developer analytics or a server that receives chapter contents.

When MangaDex is enabled, Tako sends the delivery reports required by MangaDex@Home directly to MangaDex. The [privacy policy](https://github.com/oovz/Tako/blob/main/PRIVACY.md) explains what those reports contain.
