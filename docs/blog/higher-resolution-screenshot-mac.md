---
title: "High Resolution Screenshots on Mac: 4 Ways That Work"
titleTemplate: false
description: "Check how many pixels your screenshot has and get more: zoom first, use a Retina display, save a web page at 3x or turn a PDF into a large, sharp PNG."
headline: "Get a higher resolution screenshot on a Mac"
date: "2026-11-28"
updated: "2026-12-31"
keyword: "macos screenshot how can i get a higher resolution screenshot"
faq: [{"q": "Are Mac screenshots full resolution?", "a": "Yes. A screenshot keeps every pixel macOS draws, as a PNG. On a Retina display that is two pixels for each point, in both directions."}, {"q": "Why is my screenshot smaller on an external monitor?", "a": "A standard monitor has one pixel for each point. A window captured there has half the width and height, in pixels, of the same window on a Retina screen."}, {"q": "Does More Space give a sharper screenshot?", "a": "Not for a single window. The whole screen gets more pixels because more fits on it, but each window still has two pixels per point."}, {"q": "Can I raise the resolution of a screenshot I already have?", "a": "Not really. Making it larger only stretches the pixels. If you can, take it again with one of the ways above."}]
---

<script setup>
import SharpCheck from "../.vitepress/components/SharpCheck.vue";
</script>

# Get a higher resolution screenshot on a Mac

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time>, updated <time datetime="2026-12-31">31 December 2026</time></p>

<p class="lead">macOS has no setting for screenshot quality. It saves every pixel it draws, so the way to get more is to make the thing you capture larger first: zoom in, or move the window to a Retina display. Web pages and PDFs can also be saved larger than your screen.</p>

<SharpCheck />

## 1. Zoom in, then capture

In a browser, press <kbd>Command</kbd> <kbd>+</kbd> until the part you need fills the window. Then press <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>4</kbd> and drag over it. At 200% every letter gets twice the pixels in both directions.

This works in any app that draws its text again when you zoom, such as Preview with a PDF. It does not help with a photo that has no more detail to show.

## 2. Move the window to a Retina display

A Retina display draws two pixels for each point, in both directions. The same window captured there has four times as many pixels as on a standard monitor. So drag it to the MacBook's own screen before you take the picture.

| Display | Looks like | Full screenshot |
| --- | --- | --- |
| Retina | 1440 x 900 | 2880 x 1800 |
| Retina, More Space | 1680 x 1050 | 3360 x 2100 |
| Standard monitor | 1920 x 1080 | 1920 x 1080 |

**More Space** in **System Settings › Displays** makes the full screenshot larger only because more fits on the screen. One window has the same number of pixels as before.

## 3. Save a web page at 3x

In Chrome's device toolbar you can set a pixel ratio of 3 and choose **Capture full size screenshot**. The [Chrome guide](/blog/full-page-screenshot-chrome) shows the clicks.

Or let Chrome do it from Terminal:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --user-data-dir="$(mktemp -d)" --window-size=1280,800 --force-device-scale-factor=3 --screenshot="$HOME/Desktop/page.png" https://example.com
```

This saves 3840 x 2400 pixels, on any monitor. It shows the page as a visitor who is not signed in would see it.

## 4. Turn a PDF into a large PNG

For a document or a slide, do not capture the screen. Save it as a PDF, then make an image of the first page:

```bash
qlmanage -t -s 3300 -o ~/Desktop document.pdf
```

`3300` is the length of the longer side in pixels, which is 300 dots per inch for a US Letter page. The file is named `document.pdf.png`.

`sips`, the other image command on a Mac, is no good for this. In our test it drew the PDF at 612 x 792 pixels and then stretched it, so the text came out soft. `qlmanage` drew the same page sharp.

## Why a screenshot looks blurry

- **It was stretched.** A picture 720 pixels wide in a place 1440 pixels wide looks soft. The box above tells you how wide yours can go.
- **An app made it smaller.** Chat apps and some websites shrink images or turn them into JPEGs. Send the file in a zip.
- **Your Mac saves JPEGs.** Someone may have changed the format. This goes back to PNG:

```bash
defaults write com.apple.screencapture type png && killall SystemUIServer
```

The shortcuts and settings here are in Apple's [guide to screenshots](https://support.apple.com/guide/mac-help/take-screenshots-or-screen-recordings-mh26782/mac).

## Screenshots of websites at an exact size

[Shotscreen Browser](/) opens a page at the size you choose, from iPhone 15 (393 x 852) to Ultrawide (1920 x 1080), and saves it as a PNG. On a Retina display the image has two pixels per point. You do not have to [crop](/blog/how-to-crop-a-screenshot-on-mac) it afterwards.

## FAQ

### Are Mac screenshots full resolution?

Yes. A screenshot keeps every pixel macOS draws, as a PNG. On a Retina display that is two pixels for each point, in both directions.

### Why is my screenshot smaller on an external monitor?

A standard monitor has one pixel for each point. A window captured there has half the width and height, in pixels, of the same window on a Retina screen.

### Does More Space give a sharper screenshot?

Not for a single window. The whole screen gets more pixels because more fits on it, but each window still has two pixels per point.

### Can I raise the resolution of a screenshot I already have?

Not really. Making it larger only stretches the pixels. If you can, take it again with one of the ways above.

## Related posts

- [Where do screenshots go on Mac?](/blog/where-do-screenshots-go-on-mac)
- [How to crop a screenshot on Mac](/blog/how-to-crop-a-screenshot-on-mac)
- [Full page screenshot in Chrome without an extension](/blog/full-page-screenshot-chrome)
- [All posts](/blog/)
