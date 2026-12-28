---
title: "How to Crop a Screenshot on Mac: Paste, Crop, Copy"
titleTemplate: false
description: "Crop a screenshot on Mac: paste it here with Command V, drag a box and copy the result. Or use the thumbnail, Preview with Command K, or Photos."
headline: "How to crop a screenshot on Mac, here or in Preview"
date: "2026-11-28"
updated: "2026-12-28"
keyword: "how to crop a screenshot on mac"
faq: [{"q": "How do I crop a screenshot on a Mac?", "a": "Open it in Preview, drag over the part to keep and press Command-K. Right after the shot, click the floating thumbnail and use its Crop button."}, {"q": "What is the shortcut to crop on a Mac?", "a": "Command-K in Preview, after you select an area. It runs Tools, Crop."}, {"q": "How do I take a cropped screenshot on a Mac?", "a": "Press Shift-Command-4 and drag over the area. Only that part is captured. Add Control to copy it instead of saving a file."}, {"q": "Can I undo a crop in Preview?", "a": "Yes, with Edit, Undo, or later with File, Revert To if macOS kept an earlier version. Duplicate the file first when you need the original."}]
---

<script setup>
import CropBox from "../.vitepress/components/CropBox.vue";
</script>

# How to crop a screenshot on Mac, here or in Preview

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time> · Updated <time datetime="2026-12-28">28 December 2026</time></p>

<p class="lead">Copy the screenshot, paste it here with <kbd>Command</kbd> <kbd>V</kbd> and drag over the part you want to keep:</p>

<CropBox />

The image never leaves your browser, and the file on your Mac stays as it is. To get a screenshot onto the clipboard, add <kbd>Control</kbd> when you take it, as in <kbd>Control</kbd> <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>4</kbd>. For one that is already saved, select it in Finder and drop it on the box.

macOS can crop too, without any extra app:

| Where | How |
| --- | --- |
| Before the shot | <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>4</kbd>, then drag |
| Right after it | Click the thumbnail, then Crop |
| Saved file | Open in Preview, select, <kbd>Command</kbd> <kbd>K</kbd> |
| In Photos | Edit, then Crop |

## Crop right after the shot, from the thumbnail

1. Take the screenshot. A thumbnail appears in the bottom-right corner.
2. Click the thumbnail. It opens in a Markup window.
3. Click the **Crop** button in the toolbar. Handles appear on the edges.
4. Drag the handles to the area you want to keep.
5. Click **Done**. The cropped image is saved in place of the original.

The thumbnail only stays for a few seconds. If it is gone, use Preview. If it never shows, it was turned off under **Options › Show Floating Thumbnail** in the Screenshot app (<kbd>Shift</kbd> <kbd>Command</kbd> <kbd>5</kbd>).

The macOS steps here were checked against Apple's [macOS User Guide](https://support.apple.com/guide/mac-help/take-screenshots-or-screen-recordings-mh26782/mac) for macOS 27 Golden Gate and [Apple's screenshot guide](https://support.apple.com/en-us/102646) in November 2026. They have worked the same way since macOS Mojave unless noted.

## Crop a saved screenshot in Preview

1. Double-click the screenshot. It opens in Preview.
2. Drag over the part you want to keep. If dragging does not draw a box, choose **Tools › Rectangular Selection** first.
3. Choose **Tools › Crop**, or press <kbd>Command</kbd> <kbd>K</kbd>.
4. Save with <kbd>Command</kbd> <kbd>S</kbd>.

Preview changes the file itself. To keep the original, use **File › Duplicate** before cropping. **Tools › Adjust Size** sets an exact width and height in pixels after the crop.

## Crop a screenshot in Photos

If the screenshot is in Photos, open it, click **Edit**, then **Crop**. Drag the corners, or pick a fixed ratio such as square or 16:9 from the aspect menu. Click **Done**. Photos keeps the original, so **Revert to Original** undoes the crop later.

## Take a cropped screenshot in the first place

- <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>4</kbd> and drag captures only the selected area, which is a crop made before the shot. Hold <kbd>Space</kbd> while dragging to move the box.
- <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>4</kbd>, then <kbd>Space</kbd>, captures one window and nothing around it.
- In the Screenshot app, **Options › Remember Last Selection** reuses the same box, so a series of shots all have the same size.

## Website screenshots without cropping

The usual reason to crop a screenshot of a web page is to remove the browser: tabs, address bar, bookmarks and the window frame. Then you have to crop it again to the size the image is meant for, such as a phone mockup or a slide.

[Shotscreen Browser](/) avoids both crops. It is a frameless browser, so there is no browser interface in the capture, and the viewport menu sets the page to an exact size before you press <kbd>Command</kbd> <kbd>Shift</kbd> <kbd>S</kbd>:

| Preset | Size |
| --- | --- |
| iPhone 15 | 393 x 852 |
| iPad | 820 x 1180 |
| MacBook Air | 1280 x 800 |
| Desktop | 1440 x 900 |
| Ultrawide | 1920 x 1080 |

A custom width and height can be typed in too. More on the presets is in the [guide](/#viewport).

## FAQ

### How do I crop a screenshot on a Mac?

Open it in Preview, drag over the part to keep and press Command-K. Right after the shot, click the floating thumbnail and use its Crop button.

### What is the shortcut to crop on a Mac?

Command-K in Preview, after you select an area. It runs Tools, Crop.

### How do I take a cropped screenshot on a Mac?

Press Shift-Command-4 and drag over the area. Only that part is captured. Add Control to copy it instead of saving a file.

### Can I undo a crop in Preview?

Yes, with Edit, Undo, or later with File, Revert To if macOS kept an earlier version. Duplicate the file first when you need the original.

## Related posts

- [Mac screenshot shortcuts: every key combo](/blog/mac-screenshot-shortcuts)
- [Where do screenshots go on Mac?](/blog/where-do-screenshots-go-on-mac)
- [How to get a higher resolution screenshot on Mac](/blog/higher-resolution-screenshot-mac)
- [All posts](/blog/)
