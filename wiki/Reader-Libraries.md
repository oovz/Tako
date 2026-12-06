# Read Tako’s CBZ files in Komga, Kavita, or Mihon

<a name="read-your-cbz-files-in-a-library"></a>

[English](Reader-Libraries) · [日本語](Reader-Libraries.ja) · [简体中文](Reader-Libraries.zh-CN) · [繁體中文](Reader-Libraries.zh-TW) · [한국어](Reader-Libraries.ko)

To read Tako downloads in Komga, Kavita, or Mihon, save one CBZ per chapter and keep each series in its own folder. Komga and Kavita scan a library folder. For Mihon, copy the series folder into the local source on your Android device.

## Set up chapter filenames

1. In Tako’s **Options → Storage & Files**, select **CBZ**. Leave **Include ComicInfo.xml** on so your reader can use chapter metadata. **Include Series Cover** adds the cover when one is available.
2. Set **Save subfolder path** to `TMD/<SERIES_TITLE>` and **Archive filename** to `<SERIES_TITLE> ch<CHAPTER_NUMBER_PAD3>`. If the site lists titles without chapter numbers, use `<CHAPTER_TITLE>` instead. Tako adds the file extension.
3. Click **Save Changes**, then queue the chapters. This example shows the first three chapters of _Give My Regards to Black Jack_.

```text
TMD/
└── Give My Regards to Black Jack/
    ├── Give My Regards to Black Jack ch001.cbz
    ├── Give My Regards to Black Jack ch002.cbz
    └── Give My Regards to Black Jack ch003.cbz
```

## Add the series to your reader

- **Komga.** Make the `TMD` folder accessible to the server and scan it as a library. Komga groups the files in the series folder together. [Komga library scans](https://komga.org/docs/guides/scan-analysis-refresh/)
- **Kavita.** Add `TMD` to a Manga library and scan it. The `ch001` marker gives Kavita a chapter number to read from the filename when the archive has no number in its metadata. [Kavita file naming](https://wiki.kavitareader.com/guides/scanner/managefiles/)
- **Mihon.** On your Android device, copy just the series folder into `local` under Mihon’s storage location. Open **Browse → Sources → Local source**. If you add more chapters, pull down on the chapter list to refresh it. [Mihon local source](https://mihon.app/docs/guides/local-source/)

![Three Give My Regards to Black Jack CBZ files and the metadata and images inside the first chapter archive](https://raw.githubusercontent.com/oovz/Tako/main/assets/store/en/screenshot-03-library-1280x800.png)

## What’s inside ComicInfo.xml

When **Include ComicInfo.xml** is on (enabled by default), Tako writes `ComicInfo.xml` at the root of each CBZ with the series (`Series`), chapter title (`Title`), source URL (`Web`), page count (`PageCount`), format (`Format`), manga reading mode (`Manga`), and a generation note (`Notes`). If the archive includes a series cover, `Pages` marks the first image as `FrontCover`.

Tako adds the following details when the site provides them:

- `Number`, `Count`, and `Volume` record the chapter number, total chapter count, and volume. For `Year`, `Month`, and `Day`, Tako uses the chapter release date when available. Otherwise it uses the series year if known.
- Credits and publication details appear in `Writer`, `Penciller`, `Publisher`, `Imprint`, and `ScanInformation`.
- `Summary`, `Genre`, `LanguageISO`, `AgeRating`, `CommunityRating`, and `BlackAndWhite` describe the work and its audience.

Each reader chooses which fields to display. For other ways to organize the files, see [folder and filename templates](Template-Macros).
