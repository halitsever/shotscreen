---
title: "How to Paste a Screenshot on Mac, or Save It as a File"
titleTemplate: false
description: "Take the screenshot with Control Shift Command 4, then press Command V where you want it. Paste it here to check the clipboard or save it as a PNG or JPG."
headline: "Paste a screenshot on a Mac, or turn it into a file"
date: "2026-11-28"
updated: "2026-12-28"
keyword: "how to paste screenshot on mac"
faq: [{"q": "How do I copy a screenshot to the clipboard on a Mac?", "a": "Add Control to the shortcut: Control-Shift-Command-3 for the whole screen or Control-Shift-Command-4 for an area. Then paste with Command-V."}, {"q": "How do I save a pasted screenshot as a file?", "a": "In Preview, choose File › New from Clipboard and save it. Or paste it into the box on this page and press Save as PNG or Save as JPG."}, {"q": "Where is the clipboard on a Mac?", "a": "It has no window of its own. In Finder, Edit › Show Clipboard shows what is on it, and Preview's File › New from Clipboard opens a copied image."}, {"q": "Can I stop Mac screenshots from saving files?", "a": "Yes. In the Screenshot app (Shift-Command-5), open Options and choose Clipboard under Save to. The shortcuts then copy instead of saving."}]
---

# Paste a screenshot on a Mac, or turn it into a file

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time>, updated <time datetime="2026-12-28">28 December 2026</time></p>

<p class="lead">Hold Control while you take the screenshot: <kbd>Control</kbd> <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>4</kbd>, then drag. Click where the picture should go and press <kbd>Command</kbd> <kbd>V</kbd>. Try it here:</p>

<PasteBox />

If the picture shows up, your clipboard is fine. You can also save it as a file, for example when a website wants an upload. The picture stays in your browser.

## Screenshot to the clipboard

| Shortcut | Copies |
| --- | --- |
| <kbd>Control</kbd> <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>3</kbd> | The entire screen |
| <kbd>Control</kbd> <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>4</kbd>, then drag | The selected area |
| <kbd>Control</kbd> <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>4</kbd>, then <kbd>Space</kbd>, then click | One window |

Then click where the image should go and press <kbd>Command</kbd> <kbd>V</kbd> to paste it. This works in Mail, Messages, Notes, Pages, Slack, Google Docs in a browser and most other apps that accept images. The clipboard holds one thing at a time, so the next copy replaces the screenshot.

The macOS steps here were checked against Apple's [macOS User Guide](https://support.apple.com/guide/mac-help/take-screenshots-or-screen-recordings-mh26782/mac) for macOS 27 Golden Gate and [Apple's screenshot guide](https://support.apple.com/en-us/102646) in November 2026. They have worked the same way since macOS Mojave unless noted.

## Make the clipboard the default

If you almost never want the files, change where the shortcuts save:

1. Press <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>5</kbd> to open the Screenshot app.
2. Click **Options**.
3. Under **Save to**, choose **Clipboard**.

From now on <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>3</kbd> and <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>4</kbd> copy instead of saving, without holding Control. Choose **Desktop** again to go back.

## Copy a screenshot you already took

- **While the thumbnail is showing**, Control-click it and choose **Save to Clipboard**. You can also drag the thumbnail straight into the window where you want the image.
- **From a saved file**, select it in Finder and press <kbd>Command</kbd> <kbd>C</kbd>. Most apps that accept images paste the picture; a few paste the file instead. To be sure you copy the pixels, open the file in Preview, press <kbd>Command</kbd> <kbd>A</kbd> to select all and then <kbd>Command</kbd> <kbd>C</kbd>.

## When paste does not work

- **Find out which side fails.** Paste into the box at the top. If the picture appears there, the other app is the problem. If not, take the screenshot again.
- **The app does not accept images.** Plain text fields, such as a Terminal window or a code editor set to plain text, cannot take a picture.
- **You pressed the shortcut without Control.** The screenshot went to a file instead. Look on the desktop or in the folder set under **Save to**, as described in [where screenshots go on Mac](/blog/where-do-screenshots-go-on-mac).
- **Something else was copied afterwards.** Take the screenshot again.

## Website screenshots

[Shotscreen Browser](/) saves every website capture as a file, because it is built for clean PNGs you keep and reuse. Its history panel (the clock icon) has a button that copies a shot's file path, which you can paste into a terminal, a script or a file dialog.

## FAQ

### How do I copy a screenshot to the clipboard on a Mac?

Add Control to the shortcut: Control-Shift-Command-3 for the whole screen or Control-Shift-Command-4 for an area. Then paste with Command-V.

### How do I save a pasted screenshot as a file?

In Preview, choose File › New from Clipboard and save it. Or paste it into the box on this page and press Save as PNG or Save as JPG.

### Where is the clipboard on a Mac?

It has no window of its own. In Finder, Edit › Show Clipboard shows what is on it, and Preview's File › New from Clipboard opens a copied image.

### Can I stop Mac screenshots from saving files?

Yes. In the Screenshot app (Shift-Command-5), open Options and choose Clipboard under Save to. The shortcuts then copy instead of saving.

## Related posts

- [Mac screenshot shortcuts: every key combo](/blog/mac-screenshot-shortcuts)
- [Where do screenshots go on Mac?](/blog/where-do-screenshots-go-on-mac)
- [Is there a Snipping Tool on Mac?](/blog/snipping-tool-mac)
- [All posts](/blog/)

<script setup>
import PasteBox from "../.vitepress/components/PasteBox.vue";
</script>
