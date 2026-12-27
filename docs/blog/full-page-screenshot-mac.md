---
title: "Scrolling Screenshot on Mac: Safari, Chrome and Any App"
titleTemplate: false
description: "Take a scrolling screenshot on Mac: save a full page from Safari, Chrome or Firefox, capture chats and other apps, and avoid Chrome's 16,384 px limit."
headline: "Scrolling screenshot on a Mac: capture a full page"
date: "2026-11-28"
updated: "2026-12-27"
keyword: "scrolling screenshot mac"
faq: [{"q": "Can a Mac take a scrolling screenshot?", "a": "Not with the built-in Screenshot app. For a web page, use Safari's Save As with the PNG format, Chrome DevTools or Firefox's Take Screenshot. For a chat or another app, use an app with scrolling capture such as Shottr."}, {"q": "Why does my long Chrome screenshot repeat the top of the page?", "a": "Chrome's capture stops at 16,384 pixels in height and then starts again from the top. On a Retina display that is 8,192 pixels of page. Capturing on a display without Retina scaling gets twice as far. Beyond that, save the page as a PDF or capture it in parts."}, {"q": "How do I screenshot a whole chat on a Mac?", "a": "Messages and other apps have no full page option. Use an app that scrolls the window and joins the parts, such as Shottr, or choose File, Print and Save as PDF where the app offers it."}, {"q": "Where does Chrome save a full size screenshot?", "a": "In your Downloads folder, as a PNG named after the page."}]
---

# Scrolling screenshot on a Mac: capture a full page

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time>, updated <time datetime="2026-12-27">27 December 2026</time></p>

<p class="lead">macOS has no scrolling screenshot shortcut. For a web page you do not need one: Safari, Chrome and Firefox can each save the whole page, top to bottom, with nothing to install. For a chat or any other app, you need a capture tool that scrolls for you.</p>

| What you capture | Use | You get |
| --- | --- | --- |
| Web page, quickest | Firefox: Take Screenshot | PNG or copy |
| Web page in Safari | Save As, PNG | PNG |
| Web page in Chrome | DevTools command | PNG, up to a height limit |
| Clean page, no cookie banner | [Shotscreen Browser](/) | PNG |
| Chat or any other app | Shottr | PNG |
| Document | Print, Save as PDF | PDF |

## The built-in tool captures the screen only

The Screenshot app (<kbd>Shift</kbd> <kbd>Command</kbd> <kbd>5</kbd>) offers the entire screen, a window or a portion of the screen. Apple's [macOS User Guide](https://support.apple.com/guide/mac-help/take-screenshots-or-screen-recordings-mh26782/mac) for macOS 27 Golden Gate lists no scrolling capture, so for anything taller than the window you need the browser or another app.

## Safari

In Safari 26 and later:

1. Scroll to the bottom of the page once, so every image loads.
2. Choose **File › Save As**.
3. Set **Format** to **PNG** and save.

[The Eclectic Light Company](https://eclecticlight.co/2025/11/17/how-to-save-web-pages-using-safari/) compared Safari's formats and got a 43.5 MB PNG from one page, so expect a big file.

If PNG is not in the Format menu, Safari's Web Inspector does the same job.

1. Turn on the developer tools once: **Safari › Settings › Advanced**, then tick **Show features for web developers** (called **Show Develop menu in menu bar** in older versions).
2. Open the page and press <kbd>Option</kbd> <kbd>Command</kbd> <kbd>I</kbd> to open Web Inspector.
3. In the **Elements** tab, right-click the `<html>` line at the top of the tree.
4. Choose **Capture Screenshot**. Safari saves a PNG of the whole element, which is the whole page.

For a document rather than an image, **File › Export as PDF** saves the page as one long PDF page.

## Chrome

1. Press <kbd>Option</kbd> <kbd>Command</kbd> <kbd>I</kbd> to open DevTools.
2. Press <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>P</kbd> to open the Command Menu.
3. Type `screenshot` and choose **Capture full size screenshot**.

The PNG goes to your Downloads folder. On a very long page, check the lower part of the image, because of the limit below. The [Chrome guide](/blog/full-page-screenshot-chrome) has more detail, including how to capture at a phone's size.

## Firefox

Right-click an empty part of the page, choose **Take Screenshot**, then **Save full page**. You can download the image or copy it.

## Chrome repeats the page after 16,384 pixels

We captured striped test pages of different heights with Chrome 159 on a Mac, using the DevTools capture command, and looked for the first stripe that was wrong.

| Display | Page height | Result |
| --- | --- | --- |
| Retina (2x) | 8,000 px | complete |
| Retina (2x) | 9,000 px | starts over at 8,190 px |
| Standard (1x) | 16,000 px | complete |
| Standard (1x) | 17,000 px | starts over at 16,380 px |

The image had the right height every time, but past 16,384 image pixels it showed the top of the page again. A Retina display uses two image pixels per page pixel, so the limit comes at half the height. Nothing warns you. Moving the Chrome window to a display without Retina scaling gets you twice as far. Beyond that, save the page as a PDF or capture it in parts. We tested Chrome only, so scroll through a very long image from any tool before you send it.

## Chats, documents and other apps

Browsers can only capture web pages. For a long Messages thread, a Slack channel or a settings window:

- **A scrolling capture app.** [Shottr](https://shottr.cc/) scrolls any window and joins the parts into one image. It needs macOS 12 or later.
- **Print to PDF.** In an app that can print, choose **File › Print**, then **Save as PDF** from the PDF menu. You get the whole document with text you can select, split into pages.
- **Several normal screenshots.** For two or three screens, <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>4</kbd> with a little overlap is often quicker than either.

## Things that go wrong on long pages

- **Lazy-loaded images** only load when you scroll to them. Scroll to the bottom and back before capturing, or the lower half may be blank.
- **Sticky headers and chat buttons** are fixed to the window. Depending on the tool they appear once at the top, or not at all.
- **Cookie banners** sit on top of the page and end up in the image.
- **Animations** can be caught halfway through.

## In one step: Shotscreen Browser

[Shotscreen Browser](/) is a free, frameless Mac browser for website screenshots. Choose **Full Page** in the dock and press <kbd>Command</kbd> <kbd>Shift</kbd> <kbd>S</kbd>. It measures the page's full scroll height, makes the view that tall, captures it, and puts the view back. Before the capture it also:

- hides cookie and consent banners (**Hide Cookies**, on by default),
- shortens CSS animations and transitions so nothing is caught mid-motion,
- can force the page into dark mode and wait 3, 5 or 10 seconds first.

Set the width with a viewport preset, from iPhone 15 (393 px) to Ultrawide (1920 px), so the page lays out the way it would on that device. Because the view is stretched to the page's height, sections sized to the window height (CSS `vh` units) grow with it, so check pages with full-screen hero sections. The release build runs on Apple Silicon Macs; the [download page](/download) has the steps.

## FAQ

### Can a Mac take a scrolling screenshot?

Not with the built-in Screenshot app. For a web page, use Safari's Save As with the PNG format, Chrome DevTools or Firefox's Take Screenshot. For a chat or another app, use an app with scrolling capture such as Shottr.

### Why does my long Chrome screenshot repeat the top of the page?

Chrome's capture stops at 16,384 pixels in height and then starts again from the top. On a Retina display that is 8,192 pixels of page. Capturing on a display without Retina scaling gets twice as far. Beyond that, save the page as a PDF or capture it in parts.

### How do I screenshot a whole chat on a Mac?

Messages and other apps have no full page option. Use an app that scrolls the window and joins the parts, such as Shottr, or choose File, Print and Save as PDF where the app offers it.

### Where does Chrome save a full size screenshot?

In your Downloads folder, as a PNG named after the page.

## Related posts

- [Mac screenshot shortcuts: every key combo](/blog/mac-screenshot-shortcuts)
- [Full page screenshot in Chrome without an extension](/blog/full-page-screenshot-chrome)
- [How to get a higher resolution screenshot on Mac](/blog/higher-resolution-screenshot-mac)
- [All posts](/blog/)
