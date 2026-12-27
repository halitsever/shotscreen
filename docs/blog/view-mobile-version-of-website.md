---
title: "View the Mobile Version of a Website on PC or Mac, Online"
titleTemplate: false
description: "Type an address to open a site in a phone-size window, or use the built-in mobile view in Chrome, Edge, Firefox and Safari. Plus fixes for stubborn sites."
headline: "View the mobile version of a website on your computer"
date: "2026-11-28"
updated: "2026-12-27"
keyword: "view mobile version of website"
faq: [{"q": "Can I view the mobile version of a website online, without developer tools?", "a": "Yes. The viewer at the top of this page opens any address in a window as wide as a phone. It changes the size, not the device your browser reports, so a few sites still send their desktop page."}, {"q": "How do I see the mobile version of a website on my computer?", "a": "Open the browser's developer tools and turn on the device or responsive mode, then pick a phone and reload. In Chrome and Edge press F12 and then Ctrl-Shift-M (Option-Command-I and Shift-Command-M on a Mac). In Firefox press Ctrl-Shift-M (Command-Option-M on a Mac). In Safari choose Develop › Enter Responsive Design Mode (Control-Command-R)."}, {"q": "Is there a shortcut for mobile view in Chrome?", "a": "Yes. With DevTools open and focused, Ctrl-Shift-M on Windows and Linux or Shift-Command-M on a Mac turns the device toolbar on and off. DevTools itself opens with F12 or Ctrl-Shift-I, or Option-Command-I on a Mac."}, {"q": "Why does the site still show the desktop version?", "a": "Some sites choose the mobile page on the server from the user agent. A narrow window or Safari's size presets keep your desktop user agent. Pick a phone from Chrome's or Firefox's device list, or set the user agent by hand, and reload the page."}, {"q": "Can I take a screenshot of the mobile view?", "a": "Yes. Chrome's device toolbar has Capture screenshot in its More options menu, Firefox has a camera button, and Shotscreen saves a PNG at the chosen phone size."}, {"q": "What happened to Google's Mobile-Friendly Test?", "a": "Google retired it in December 2023, and its old address now redirects to the Lighthouse documentation. Lighthouse runs inside Chrome DevTools and checks a page with mobile settings by default."}]
---

<script setup>
import MobileViewer from "../.vitepress/components/MobileViewer.vue";
</script>

# View the mobile version of a website on your computer

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time> · Updated <time datetime="2026-12-27">27 December 2026</time></p>

<p class="lead">Type an address below and the site opens at the size of a phone screen. Most sites then switch to their mobile version by themselves.</p>

<MobileViewer />

The address goes straight from your browser to the site, we don't see it. A test server on your own computer works too, for example `localhost:3000`. Your browser still introduces itself as a computer, so for sites that decide by device use the built-in mode below.

## The built-in way: device mode

To view the mobile version of a website on a PC, press <kbd>F12</kbd> in Chrome or Edge, then <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>M</kbd>, pick a phone from the list at the top and reload the page. On a Mac the keys are <kbd>Option</kbd> <kbd>Command</kbd> <kbd>I</kbd> and then <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>M</kbd>. Firefox and Safari have the same kind of mode, and each can take a screenshot of the result.


## Shortcuts by browser

| Browser | Windows and Linux | Mac |
| --- | --- | --- |
| Chrome | <kbd>F12</kbd>, then <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>M</kbd> | <kbd>Option</kbd> <kbd>Command</kbd> <kbd>I</kbd>, then <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>M</kbd> |
| Edge | <kbd>F12</kbd>, then <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>M</kbd> | <kbd>Option</kbd> <kbd>Command</kbd> <kbd>I</kbd>, then <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>M</kbd> |
| Firefox | <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>M</kbd> | <kbd>Command</kbd> <kbd>Option</kbd> <kbd>M</kbd> |
| Safari | not available | <kbd>Control</kbd> <kbd>Command</kbd> <kbd>R</kbd> |

The second Chrome and Edge shortcut works only while DevTools has focus. Click inside DevTools first if nothing happens.

## Chrome and Edge: Device Mode

1. Open the page and press <kbd>F12</kbd> or <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>I</kbd> (<kbd>Option</kbd> <kbd>Command</kbd> <kbd>I</kbd> on a Mac) to open DevTools.
2. Click **Toggle device toolbar**, the phone and tablet icon at the top of DevTools, or press <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>M</kbd> (<kbd>Shift</kbd> <kbd>Command</kbd> <kbd>M</kbd>).
3. Choose a phone from the **Dimensions** menu, for example an iPhone or a Pixel, or stay on **Responsive** and type a width and height.
4. Reload the page.

The reload matters because of the user agent, the string your browser sends to say which browser and device it is. In Chrome's DevTools source, picking a device from the list sends that device's own user agent, so an iPhone preset tells the server it is Safari on an iPhone. **Responsive** with the default device type **Mobile** sends a generic Android Chrome user agent instead. Both only apply to new requests, so the page you already loaded stays the desktop version until you reload.

Edge uses the same DevTools and calls the feature Device Emulation. Its menus and shortcuts match Chrome's, see [Microsoft's Device Emulation docs](https://learn.microsoft.com/en-us/microsoft-edge/devtools/device-mode/).

To save what you see, open the **More options** menu (three dots) in the device toolbar and choose **Capture screenshot**, or **Capture full size screenshot** for the whole page. Google calls Device Mode "a first-order approximation": the page is laid out at a phone's size, but your code still runs on the desktop's processor. See [Chrome's Device Mode docs](https://developer.chrome.com/docs/devtools/device-mode) and the [Chrome full page screenshot guide](/blog/full-page-screenshot-chrome).

## Firefox: Responsive Design Mode

Press <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>M</kbd> on Windows and Linux or <kbd>Command</kbd> <kbd>Option</kbd> <kbd>M</kbd> on a Mac, or choose **Tools › Browser Tools › Responsive Design Mode**. Then pick a device from the list at the top and reload.

According to [Firefox's documentation](https://firefox-source-docs.mozilla.org/devtools-user/responsive_design_mode/), choosing a device also sets its user agent, its pixel ratio and touch simulation. To see which user agent is in use, turn on **Show user agent** in the mode's settings menu. The camera button saves a screenshot to your downloads folder.

## Safari: Responsive Design Mode

1. In **Safari › Settings › Advanced**, turn on **Show features for web developers**. A **Develop** menu appears.
2. Choose **Develop › Enter Responsive Design Mode**, or press <kbd>Control</kbd> <kbd>Command</kbd> <kbd>R</kbd>.
3. Pick an iPhone or iPad size from the list at the top.

Safari's presets change the size and the pixel ratio, not the user agent. To send an iPhone user agent as well, choose one under **Develop › User Agent** and reload. [Apple's guide to the mode](https://developer.apple.com/documentation/safari-developer-tools/responsive-design-mode) calls the presets an approximation; if Xcode is installed, the Develop menu also lists iOS simulators, which run real mobile Safari.

## Still seeing the desktop site?

Most sites pick their layout with CSS from the width of the window, and any of the modes above shows their mobile version. Some sites decide on the server instead, from the user agent. For those, a narrow window shows a squeezed desktop page.

Wikipedia is one of them. On 10 December 2026, en.wikipedia.org/wiki/Screenshot returned its desktop skin (Vector) to a Mac Chrome user agent and its mobile skin (Minerva) to an iPhone Safari user agent, at the same address, with `Vary: User-Agent` in the response. The old en.m.wikipedia.org address now redirects to en.wikipedia.org, so typing an `m.` address is no longer a way in there.

To send a phone's user agent:

- **Chrome and Edge:** pick a named device in the device toolbar, or open **More tools › Network conditions**, clear **Use browser default** under **User agent** and choose a phone. Steps in [Google's user agent guide](https://developer.chrome.com/docs/devtools/device-mode/override-user-agent).
- **Firefox:** pick a named device in Responsive Design Mode.
- **Safari:** **Develop › User Agent**, then pick an iPhone or iPad entry.

Then reload. Some sites also remember an earlier "desktop site" choice in a cookie. A private window starts without it.

## What these modes do not show

The layout follows the viewport size, and with a phone user agent the server answers as it would to a phone. A few things still differ from a real device:

- **Touch and performance.** Tap targets, scrolling feel and loading speed on a phone's processor and network are only approximated.
- **Browser chrome.** A real phone browser has its own address bar, toolbars and on-screen keyboard that take part of the screen.
- **Rendering engine.** Chrome's iPhone preset still draws the page with Chrome's engine, while Safari on an iPhone uses WebKit. For iPhone-specific bugs use Safari, an iOS simulator or a phone.

For a final check, open the site on an actual phone.

## Shotscreen's phone and tablet presets

[Shotscreen Browser](/) is a free Mac app that shows a page at a fixed viewport size, chosen from a menu: **iPhone 15** (393 x 852), **iPhone 15 Pro Max** (430 x 932), **iPad** (820 x 1180), **iPad Pro 13** (1024 x 1366), **MacBook Air** (1280 x 800), **Desktop** (1440 x 900), **Ultrawide** (1920 x 1080) or a custom size. The window is frameless, so the screenshot holds only the page.

Like Safari's presets, it changes the viewport size, not the user agent, so it shows what a site's responsive CSS does at that width. Press <kbd>Command</kbd> <kbd>Shift</kbd> <kbd>S</kbd> to save a PNG of the visible area or, in Full Page mode, of the whole scroll height. On a Retina display the image has the display's pixel density, which is why the dock shows **PNG @2×**.

## FAQ

### Can I view the mobile version of a website online, without developer tools?

Yes. The viewer at the top of this page opens any address in a window as wide as a phone. It changes the size, not the device your browser reports, so a few sites still send their desktop page.

### How do I see the mobile version of a website on my computer?

Open the browser's developer tools and turn on the device or responsive mode, then pick a phone and reload. In Chrome and Edge press F12 and then Ctrl-Shift-M (Option-Command-I and Shift-Command-M on a Mac). In Firefox press Ctrl-Shift-M (Command-Option-M on a Mac). In Safari choose Develop › Enter Responsive Design Mode (Control-Command-R).

### Is there a shortcut for mobile view in Chrome?

Yes. With DevTools open and focused, Ctrl-Shift-M on Windows and Linux or Shift-Command-M on a Mac turns the device toolbar on and off. DevTools itself opens with F12 or Ctrl-Shift-I, or Option-Command-I on a Mac.

### Why does the site still show the desktop version?

Some sites choose the mobile page on the server from the user agent. A narrow window or Safari's size presets keep your desktop user agent. Pick a phone from Chrome's or Firefox's device list, or set the user agent by hand, and reload the page.

### Can I take a screenshot of the mobile view?

Yes. Chrome's device toolbar has Capture screenshot in its More options menu, Firefox has a camera button, and Shotscreen saves a PNG at the chosen phone size.

### What happened to Google's Mobile-Friendly Test?

Google retired it in December 2023, and its old address now redirects to the [Lighthouse documentation](https://developer.chrome.com/docs/lighthouse/overview). Lighthouse runs inside Chrome DevTools and checks a page with mobile settings by default.

## Related posts

- [Scrolling screenshot on a Mac](/blog/full-page-screenshot-mac)
- [Full page screenshot in Chrome without an extension](/blog/full-page-screenshot-chrome)
- [How to get a higher resolution screenshot on Mac](/blog/higher-resolution-screenshot-mac)
- [All posts](/blog/)
