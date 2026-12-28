---
title: "Where Do Screenshots Go on Mac? Find and Change the Save Folder"
titleTemplate: false
description: "Where do screenshots go on Mac? To the desktop by default, screen recordings too. How to find them, change the save folder, and fix a missing one."
headline: "Where do screenshots go on Mac?"
date: "2026-11-28"
updated: "2026-12-08"
keyword: "where do screenshots go on mac"
faq: [{"q": "Where are screenshots saved on a Mac?", "a": "On the desktop, as PNG files named Screenshot followed by the date and time, unless you chose another place under Options in the Screenshot app."}, {"q": "Why can't I find my screenshot on the desktop?", "a": "It may still be waiting behind the floating thumbnail, it may have gone to the clipboard because you held Control, or Save to may point to another folder."}, {"q": "How do I make screenshots save to a folder?", "a": "Press Shift-Command-5, click Options, and choose Other Location under Save to. Pick or create the folder you want."}, {"q": "Where do screen recordings go on Mac?", "a": "To the same place as screenshots, the desktop by default, as .mov files named Screen Recording followed by the date and time. One Save to setting covers both."}]
---

# Where do screenshots go on Mac?

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time></p>

<p class="lead">By default, a Mac saves every screenshot to the desktop as a PNG file whose name starts with "Screenshot" and includes the date and time. Screen recordings go to the same place. You can send both somewhere else in a few clicks, and find old ones with one search.</p>

## The default location: the desktop

Screenshots taken with the keyboard shortcuts are saved to the desktop, the default screenshots folder. In Finder that is the **Desktop** folder in your home folder, `~/Desktop`. Screenshots taken from the Screenshot app (<kbd>Shift</kbd> <kbd>Command</kbd> <kbd>5</kbd>) go to the location chosen in its **Options** menu, which is also the desktop until you change it.

The macOS steps here were checked against Apple's [macOS User Guide](https://support.apple.com/guide/mac-help/take-screenshots-or-screen-recordings-mh26782/mac) for macOS 27 Golden Gate and [Apple's screenshot guide](https://support.apple.com/en-us/102646) in November 2026. They have worked the same way since macOS Mojave unless noted.

## Change where screenshots are saved

1. Press <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>5</kbd> to open the Screenshot app.
2. Click **Options**.
3. Under **Save to**, pick a new save location: one of the preset places, such as Documents, Clipboard, Mail, Messages or Preview, or choose **Other Location** and select any folder.

The choice sticks for later screenshots, including those taken with <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>3</kbd> and <kbd>4</kbd>. A common setup is a **Screenshots** folder inside **Pictures**, so the desktop stays clear.

### From Terminal

The same setting can be changed with one command, which is handy when setting up a new Mac from a script:

```bash
mkdir -p ~/Pictures/Screenshots
defaults write com.apple.screencapture location ~/Pictures/Screenshots
killall SystemUIServer
```

The last line restarts the process that handles screenshots so the change applies at once. To return to the desktop, run `defaults delete com.apple.screencapture location` and the `killall` line again.

The same settings file holds the file format. Screenshots are PNG by default; this switches them to JPEG, which is smaller for photos and busy pages:

```bash
defaults write com.apple.screencapture type jpg
killall SystemUIServer
```

`pdf` and `tiff` also work. `defaults delete com.apple.screencapture type` goes back to PNG.

## Where screen recordings go on Mac

Screen recordings follow the same **Save to** setting as screenshots, so they land on the desktop too unless you changed it. There is one location for both. Each recording is a `.mov` file whose name starts with "Screen Recording" and includes the date and time.

1. Press <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>5</kbd> and pick **Record Entire Screen** or **Record Selected Portion**.
2. Click **Record**, and click the stop button in the menu bar when you are done.
3. The thumbnail appears in the corner, and the file is saved once it goes away.

**File › New Screen Recording** in QuickTime Player opens the same toolbar, so those recordings go to the same place.

## How to find screenshots on a Mac

- **Search by name.** In Finder or Spotlight, search for `Screenshot`. Every screenshot's name starts with that word, or with `Screen Shot` for those taken before macOS Ventura.
- **Search by type.** Spotlight marks screen captures. In Spotlight or a Finder search, `kMDItemIsScreenCapture:1` lists them all, wherever they are.
- **Recents.** Finder's **Recents** shows recently created files, newest first.

## Why a screenshot is not where you expect

- **The floating thumbnail is still showing.** The file is written when the thumbnail in the corner goes away. Wait a few seconds, or click it.
- **You held Control.** With <kbd>Control</kbd> the image goes to the clipboard and no file is made. Paste it into a document, or open Preview and choose **File › New from Clipboard** to save it. [Copy and paste a screenshot on Mac](/blog/copy-paste-screenshot-mac) has the details.
- **Desktop items are hidden.** In **System Settings › Desktop & Dock**, under **Desktop & Stage Manager**, the **Show Items: On Desktop** option can be turned off. The files are still in the Desktop folder, but the desktop shows none of them until you click the wallpaper. Open **Desktop** in the Finder sidebar to see them.
- **Desktop Stacks are on.** With **Use Stacks** (Control-click the desktop), screenshots are grouped into a single **Screenshots** stack instead of lying loose on the desktop. Click the stack to open it.
- **Save to was changed.** Check the location in the Screenshot app's **Options** menu.
- **Your desktop syncs with iCloud.** With **Desktop & Documents Folders** turned on in iCloud Drive, the desktop lives in iCloud Drive. Screenshots are still there, and also on your other devices.

## Where Shotscreen saves website screenshots

[Shotscreen Browser](/) does not use the macOS screenshot folder. Each capture opens a save dialog that suggests your **Pictures** folder and a name such as `shotscreen-2026-05-28T01-52-57-000Z.png`. You can pick any folder. The **clock icon** in the top-right corner lists the shots taken since the app was opened, with the site name, size and time, and a button that copies a file's path. The list starts empty each time the app opens, so the files themselves are the record. The [download page](/download) covers installing it.

## FAQ

### Where are screenshots saved on a Mac?

On the desktop, as PNG files named Screenshot followed by the date and time, unless you chose another place under Options in the Screenshot app.

### Why can't I find my screenshot on the desktop?

It may still be waiting behind the floating thumbnail, it may have gone to the clipboard because you held Control, or Save to may point to another folder.

### How do I make screenshots save to a folder?

Press Shift-Command-5, click Options, and choose Other Location under Save to. Pick or create the folder you want.

### Where do screen recordings go on Mac?

To the same place as screenshots, the desktop by default, as .mov files named Screen Recording followed by the date and time. One Save to setting covers both.

## Related posts

- [Mac screenshot shortcuts: every key combo](/blog/mac-screenshot-shortcuts)
- [Mac screenshot not working: test the keys, then fix it](/blog/screenshot-not-working-mac)
- [Delete screenshots on a Mac and keep the desktop clear](/blog/delete-screenshots-mac)
- [All posts](/blog/)
