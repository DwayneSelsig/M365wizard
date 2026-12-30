---
title: OneDrive Sync Problems With SharePoint Files
sidebar_position: 8
roles: [EndUser, KeyUser, IT]
level: beginner
license: ""
tags: [scenario, onedrive, sharepoint, files]
accent: default
prereqs: []
---

# OneDrive Sync Problems With SharePoint Files

You saved the budget, but a colleague still sees yesterday's figures. **Protect any unsynced edits first.** Ask your colleague to pause edits while you compare the files.

For shared documents, I start in SharePoint or Teams. If a task requires File Explorer, I use a OneDrive shortcut to the folder I need. I reserve full library sync for approved exceptions.

## Check What Reached SharePoint

1. If your latest edits exist only on your device, save a copy under a unique name. Use an approved location outside the synced folder. If you can't save safely, leave the file open and contact IT.
2. Open the team's library in your browser. Check the folder and file name with your colleague. Compare the actual figures, comments, or other changes. Check [version history](https://support.microsoft.com/en-us/sharepoint/data-and-lists/view-the-version-history-of-an-item-or-file-in-a-list-or-library) to see what SharePoint received and when.
3. Select the OneDrive cloud icon on the device where you edited the file. Check the work account, pending changes, and [sync status or errors](https://support.microsoft.com/en-us/onedrive/what-do-the-onedrive-icons-mean). Note the exact message.

:::warning[Deleting a Synced File Can Affect Everyone]

Keep both copies until you've checked the contents. A newer date alone can't tell you which edits to keep. OneDrive can [sync a deletion](https://support.microsoft.com/en-us/onedrive/sync-your-computer-s-files-and-folders-with-onedrive) to SharePoint and your colleagues' devices.

:::

## What Do You See?

| Symptom | What to do next |
| --- | --- |
| Your edits are missing from SharePoint | Check your connection. If OneDrive is paused, select **Resume syncing** when you're ready to upload. Check the figures in SharePoint again. If they're still missing, contact IT. |
| Two copies contain different edits | Ask the document owner to review both with the authors. Combine the intended changes in one file. Reopen it in SharePoint and verify the result together. Share the link everyone should use. |
| The copy's name includes your computer name | Ask IT to check [saved sign-in credentials](https://support.microsoft.com/en-us/onedrive/duplicate-files-in-onedrive). |
| OneDrive shows a red circle with a white cross | Read the error for that file. If an app [has the file open](https://support.microsoft.com/en-us/onedrive/troubleshoot-onedrive-error-this-file-can-t-be-synced), save your work, close the file, and check whether sync resumes. |
| OneDrive keeps [processing changes](https://support.microsoft.com/en-us/onedrive/troubleshoot-onedrive-sync-issues-stuck-on-processing-changes) | Check whether the queue is shrinking. Look for an open file, a large upload, or a recent move involving many files. If the same file stays stuck, give IT its path and the error message. |
| An old folder reappears | Check both locations for recent edits. Ask who moved the folder and who still had a file open. Agree on the working folder before anyone moves files again. |

If you can't open the file in SharePoint, ask the site owner to check the location and your access.

If the copies still differ, tell IT which device, app, and account you used. Include the SharePoint link, the time of your last edit, and whether others see the same problem.

I check these details before [resetting OneDrive](https://support.microsoft.com/en-us/onedrive/reset-onedrive). A reset can resolve a client problem. It also starts a full sync, which can take time.

## Why Copies Can Differ

Each device tracks its own changes. Even your personal files can [have conflicting edits](https://support.microsoft.com/en-us/onedrive/restrictions-and-limitations-in-onedrive-and-sharepoint) when you use two devices. A laptop can go to sleep during an upload. In a shared library, colleagues can also edit files and move folders while that laptop is offline.

### Two People Edit the Budget

You open `Budget.xlsx` in a synced project folder. Your Wi-Fi or VPN connection drops and you lose access to SharePoint. You change the travel budget and save locally. A colleague opens the workbook in SharePoint and updates the cost of materials. So far, SharePoint has received only your colleague's changes.

When you reconnect, the app may [merge the edits through co-authoring](https://support.microsoft.com/en-us/sharepoint/get-started-with-sharepoint/document-collaboration-and-co-authoring). The outcome depends on the app, file format, and timing. You may need to resolve a conflict or save a separate copy. Even after the upload finishes, check both amounts. If you both changed the same figure, agree which amount to use.

### Someone Moves a Folder While You Work

You still have `Budget.xlsx` open on your laptop. A colleague moves `Projects/Project A` to `Completed/Project A`. SharePoint processes the move before your laptop receives it.

Some apps follow the move. If your app writes a new file at the old path, you can end up with two files. Part of the old folder structure may reappear. Before moving many files, agree on a time to stop editing. Give everyone time to save, close the files, and finish syncing.

## Choose How to Open Shared Files

| What the task requires | What I recommend |
| --- | --- |
| Quick access to a project | Bookmark the SharePoint folder or open it from Teams. |
| A desktop app | Try [Open in app](https://support.microsoft.com/en-us/sharepoint/sync/open-a-onedrive-or-sharepoint-file-in-the-desktop-app-instead-of-the-browser) from SharePoint. This option requires the OneDrive sync app and Files On-Demand. |
| File Explorer | Add a OneDrive shortcut to `Project A`. A shortcut can also cover [the entire library](https://support.microsoft.com/en-us/onedrive/add-shortcuts-to-shared-folders-in-onedrive). Selecting the project folder limits how much you sync. |
| Work without internet access | In Windows, select [Always keep on this device](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) for the approved files. Wait for the download and test offline access before leaving. A blue cloud means the file is still online only. |

For File Explorer, both shortcuts and **Sync** use OneDrive. A shortcut follows your account across devices. **Sync** connects a library to one device. [Microsoft recommends shortcuts](https://learn.microsoft.com/en-us/sharepoint/sharepoint-sync) and reports better performance. Offline edits can still conflict either way.

:::warning[Choose One Method per Library]

You [can't combine Sync and Add shortcut to My files](https://learn.microsoft.com/en-us/troubleshoot/sharepoint/sync/cannot-sync-shortcut-folder) for the same SharePoint library. This also applies to a shortcut to one folder in that library.

:::

## When the Problem Keeps Coming Back

Ask a key user to walk through the task with IT. If several people report delays, check each person's OneDrive and synced libraries. Compare their total item count and longest file paths with [Microsoft's sync guidance](https://support.microsoft.com/en-us/onedrive/restrictions-and-limitations-in-onedrive-and-sharepoint).

If an Excel import fails even when both files are current, check the source path. It may point to a colleague's Windows profile. Have the application owner [test the connection and sign-in with a second user](../admin-and-governance/migrate-file-server-to-sharepoint.md#distinguish-user-data-from-application-data).

If an app requires a fixed path or exclusive access, [review where its data belongs](../admin-and-governance/migrate-file-server-to-sharepoint.md#map-work-process-dependencies). A different sync client still has to reconcile offline and online edits. Before buying one, test it with the same edits and folder moves. Check compatibility, security, support, and licensing costs.

## Related Guides

- [Collaborate On Documents](./collaborate-on-documents.md)
- [Protect Downloads And Synced Copies](../admin-and-governance/govern-sharing-in-sharepoint.md#protect-downloads-and-synced-copies)
- [Test Sync Before a File Server Migration](../admin-and-governance/migrate-file-server-to-sharepoint.md#more-situations-to-include-in-the-pilot)
