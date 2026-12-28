---
title: "Mac Screenshot Not Working? Test Your Keys Here"
titleTemplate: false
description: "Press Shift Command 4 on this page and see why your Mac takes no screenshot: the shortcut is off, another app has it, or the file went to another folder."
headline: "Mac screenshot not working: test the keys, then fix it"
date: "2026-11-28"
updated: "2026-12-28"
keyword: "mac screenshot not working"
faq: [{"q": "Why is Shift-Command-4 not working on my Mac?", "a": "The shortcut may be turned off or changed. Check System Settings › Keyboard › Keyboard Shortcuts › Screenshots, and make sure no other app uses the same keys."}, {"q": "Why can't I find the screenshot I just took?", "a": "It may have gone to another folder or the clipboard, set under Options › Save to in the Screenshot app, or it may still be waiting behind the floating thumbnail."}, {"q": "Why is my screenshot black?", "a": "Some apps don't let you capture their windows. Apple names DVD Player as an example."}, {"q": "How do I turn screenshots back on, on a Mac?", "a": "Open System Settings › Keyboard › Keyboard Shortcuts › Screenshots and tick the lines, or click Restore Defaults."}]
---

# Mac screenshot not working: test the keys, then fix it

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time>, updated <time datetime="2026-12-28">28 December 2026</time></p>

<p class="lead">Either the shortcut does nothing, or it works and the file is somewhere else. This test tells you which:</p>

<KeyTest />

It works because macOS takes a screenshot shortcut before the browser sees it. If the number reaches this page, macOS didn't want it. Your keys are not sent anywhere.

## 1. The shortcut is off

1. Open **Apple menu › System Settings › Keyboard**.
2. Click **Keyboard Shortcuts** and choose **Screenshots** in the sidebar.
3. Tick every line. **Restore Defaults** brings the usual keys back.

A warning icon next to a line means that two shortcuts use the same keys.

## 2. Another app takes the keys

Screenshot, clipboard and window apps can use the same keys. Check their settings, or quit them one by one and run the test again.

Need a screenshot right now? Open **Screenshot** in **Applications › Utilities**. It needs no shortcut.

## 3. It works, but there is no file

- **It goes to another folder.** Press <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>5</kbd>, click **Options** and look under **Save to**. More on this in [where screenshots go on a Mac](/blog/where-do-screenshots-go-on-mac).
- **You held Control.** That copies the picture and makes no file. [Paste it here to save it](/blog/copy-paste-screenshot-mac).
- **The thumbnail is still there.** The file is saved when the small picture in the corner disappears. Swipe it to the right to save at once.
- **The folder is gone.** If you deleted or renamed the folder under **Save to**, choose Desktop again.

## 4. The screenshot is black

Some apps don't let you capture their windows. Apple names DVD Player as an example. Your Mac is fine.

## 5. Only one screenshot app fails

Apps other than Apple's need permission to see the screen. Open **Apple menu › System Settings › Privacy & Security**, scroll down, click **Screen & System Audio Recording** and turn the app on. The built-in shortcuts do not need this permission, so if only the third-party app fails, this is the place to look.

## 6. Restart

If the test says the keys are fine and still nothing happens, restart the Mac.

The steps were checked against Apple's [macOS User Guide](https://support.apple.com/guide/mac-help/take-screenshots-or-screen-recordings-mh26782/mac) and its [screenshot page](https://support.apple.com/en-us/102646) in December 2026.

## Website screenshots

If what you are trying to capture is a web page, [Shotscreen Browser](/) avoids most of these steps: it captures the page from its own frameless window with <kbd>Command</kbd> <kbd>Shift</kbd> <kbd>S</kbd> and always opens a save dialog, so you choose where the PNG goes every time.

## FAQ

### Why is Shift-Command-4 not working on my Mac?

The shortcut may be turned off or changed. Check System Settings › Keyboard › Keyboard Shortcuts › Screenshots, and make sure no other app uses the same keys.

### Why can't I find the screenshot I just took?

It may have gone to another folder or the clipboard, set under Options › Save to in the Screenshot app, or it may still be waiting behind the floating thumbnail.

### Why is my screenshot black?

Some apps don't let you capture their windows. Apple names DVD Player as an example.

### How do I turn screenshots back on, on a Mac?

Open System Settings › Keyboard › Keyboard Shortcuts › Screenshots and tick the lines, or click Restore Defaults.

## Related posts

- [Mac screenshot shortcuts: every key combo](/blog/mac-screenshot-shortcuts)
- [Where do screenshots go on Mac?](/blog/where-do-screenshots-go-on-mac)
- [Paste a screenshot on a Mac, or turn it into a file](/blog/copy-paste-screenshot-mac)
- [All posts](/blog/)

<script setup>
import KeyTest from "../.vitepress/components/KeyTest.vue";
</script>
