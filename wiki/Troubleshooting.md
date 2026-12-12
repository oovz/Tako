# Fix chapter loading and download errors in Tako

<a name="troubleshooting"></a>

[English](Troubleshooting) · [日本語](Troubleshooting.ja) · [简体中文](Troubleshooting.zh-CN) · [繁體中文](Troubleshooting.zh-TW) · [한국어](Troubleshooting.ko)

If the **Manga** tab is missing, start with the [chapter list checks](#the-chapter-list-wont-load). If a chapter seems to be missing after a download, [check its save result](#what-do-the-save-results-mean) before trying again. For help installing Tako, see [Quick Start](Quick-Start).

## The chapter list won't load

1. Check that you’re on a [supported page](Supported-Sites). Most sites need the series or book page; Shonen Jump+ (少年ジャンプ＋) uses an episode page.
2. Check **Options → Site Integrations** to make sure the site is enabled. For MangaDex, grant site access and save the change. Firefox also asks for permission to send image delivery reports to MangaDex.
3. If the panel shows **Couldn’t load this series**, click **Retry series**.

If the problem remains, open the page normally and check whether the site itself is available. Chapter access can also depend on your account or region.

## What do the save results mean?

| Result                   | Meaning                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| **Saved**                | The browser confirmed that it finished saving all required files                                |
| **Saved to folder**      | All required files were written to the task’s chosen folder                                     |
| **Previously processed** | A record of earlier processing exists, but final saving was not confirmed                       |
| **Failed / Partial**     | The task ended before all required files were saved; check the task’s error and chapter results |
| **Skipped**              | That chapter was not processed, for example after cancellation or a folder-save failure         |

**Saved** records what happened at the time of the download. Look in your browser’s download list or in the task’s save folder. The history entry remains if you later move or delete the files.

<a name="tako-is-waiting-for-chrome-downloads"></a>

## Tako is waiting for the browser to save a file

Open your browser’s downloads list and look for a paused transfer or a save dialog that needs your response. Tako marks a chapter saved after the browser confirms completion.

If Tako says saving **could not be confirmed**, check the browser’s download list and your save folder before retrying. The file may already exist. Retry and Restart warn about possible duplicates.

## Folder access was lost

These steps apply to custom folders in Chrome and Edge. In desktop Firefox, Tako uses the **Save files to** folder in [Firefox’s download settings](https://support.mozilla.org/kb/where-find-and-manage-downloaded-files-firefox).

1. Find the failed task in the side panel or **Options → Activity & History**.
2. Open its folder actions and choose **Grant access again**.
3. After access is restored, choose **Retry failed chapters** or **Restart task**.

Granting access restores permission for that task’s original folder.

If its original destination is unavailable, choose a folder in **Options → Storage & Files**, click **Save Changes**, and create a new task. Existing tasks keep their original save location.

## A download failed or saved only some files

If a chapter is incomplete, check the task’s error and any files already saved before starting it again.

- **Retry failed chapters**, when available, keeps completed chapters and tries failed, partially saved, and eligible skipped chapters again. A partially saved chapter starts from the beginning.
- **Restart task** tries every chapter again.

Both actions use the task’s original filenames, save location, and file-conflict setting.

A folder-save error ends the task and skips the remaining chapters. Already saved files stay on disk. Turn on **Use Browser Downloads if the folder is unavailable** before creating a task to allow it to switch destinations. Tako can switch only before the first attempt to write to the folder.

To check how many images a site downloads at once and how long it waits between requests, choose the site under **Options → Network & Speed → Pacing for**. To change these values, open the site in **Site Integrations**. All current sites have their own defaults, so changing **Global fallback** alone has no effect on them.

Set **Image Retries** and **Chapter Retries** under **Options → Network & Speed**. For a single site, set an override under **Site Integrations**. You can save a value above a site’s recommended limit. Changes apply to newly queued tasks.

How retries behave by format:

- Tako automatically retries temporary chapter loading errors and missing image responses such as HTTP 404.
- **CBZ and ZIP:** While a required page retries, Tako pauses newly queued pages (pages already in flight can still finish). If retries run out, Tako cancels the remaining requests and discards the incomplete archive. This applies to both Browser Downloads and custom folders.
- **No Archive:** Pages that succeed can still be saved individually.

## Work was interrupted by a browser restart

Tako restores queue and history records when it starts and checks work that may still be running. After a full browser restart, unfinished images and archives need to be downloaded again. Use **Retry failed chapters** for unfinished chapters or **Restart task** to try the full selection again.

If saving is unconfirmed, check for existing files first to avoid duplicates.

<a name="canceling-didnt-stop-a-chrome-transfer"></a>

## Canceling a task left a transfer running

Canceling a task stops Tako’s remaining work. Transfers already accepted by the browser continue. Use the browser’s download list to pause or cancel them. Files already saved stay on disk.

## Clear history without deleting files

In **Options → Activity & History**, use **Clear task history** to remove finished, failed, and canceled task records. Use **Clear chapter history** to remove chapter records for all series.

The controls work independently: clearing task history preserves chapter history, and both leave downloaded files on disk.

## Report a problem

1. Reproduce the problem, then open **Options → Diagnostics** in the same browser profile. If settings fail to load, choose **Diagnostics** on the loading or error screen.
2. Filter to the time of the problem and choose **Export JSON**. The report can still contain titles and URL paths. Review it before sharing.
3. [Open a bug report](https://github.com/oovz/Tako/issues/new?template=bug_report.md) with the report, your Tako and browser versions, the site, and the steps that led to the problem.

You can pause live updates while you read. The browser keeps saved diagnostic entries across restarts, though very recent entries can be lost if the browser closes before writing finishes. **Clear logs** removes the retained diagnostic entries.
