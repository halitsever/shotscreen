---
title: "How to Delete Screenshots on a Mac: One, All or Old Ones"
titleTemplate: false
description: "Delete one screenshot with Command Delete, find every screenshot on your Mac whatever its name, or move the ones older than 30 days to the Trash."
headline: "Delete screenshots on a Mac and keep the desktop clear"
date: "2026-11-28"
updated: "2026-12-31"
keyword: "how to delete screenshots on mac"
faq: [{"q": "How do I delete all screenshots on my Mac at once?", "a": "Press Command-F in Finder, choose This Mac and type kMDItemIsScreenCapture:1. Check the list, select the files and press Command-Delete, then empty the Trash."}, {"q": "How do I delete a screenshot on a MacBook Air or Pro?", "a": "The same way as on any Mac: click the file on the desktop or in Finder and press Command-Delete. It goes to the Trash."}, {"q": "Can I delete a screenshot right after taking it?", "a": "Yes. Click the floating thumbnail and use the Delete button in the window that opens."}, {"q": "How do I stop screenshots saving to my desktop?", "a": "Press Shift-Command-5, click Options and choose another folder or Clipboard under Save to."}]
---

<script setup>
import CleanupCommand from "../.vitepress/components/CleanupCommand.vue";
</script>

# Delete screenshots on a Mac and keep the desktop clear

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time>, updated <time datetime="2026-12-31">31 December 2026</time></p>

<p class="lead">Click the screenshot on your desktop or in Finder and press <kbd>Command</kbd> <kbd>Delete</kbd>. To clear many at once, search for everything macOS has marked as a screenshot, or use the command below to move only the old ones to the Trash.</p>

## Delete a screenshot you just took

While the floating thumbnail is in the corner, click it to open the preview window. There is a **Delete** button (a trash can) in that window. If the thumbnail is already gone, the file is saved, so delete it in Finder as below.

The macOS steps here were checked against Apple's [macOS User Guide](https://support.apple.com/guide/mac-help/take-screenshots-or-screen-recordings-mh26782/mac) for macOS 27 Golden Gate and [Apple's screenshot guide](https://support.apple.com/en-us/102646) in November 2026. They have worked the same way since macOS Mojave unless noted.

## Delete one screenshot in Finder

Select the file on the desktop or in Finder and press <kbd>Command</kbd> <kbd>Delete</kbd>, or drag it to the Trash. It stays in the Trash until you empty it, so you can still put it back.

## Find and delete every screenshot

macOS marks each screenshot it takes, so you can find them even after renaming them or when the file name is in another language.

1. Open a Finder window and press <kbd>Command</kbd> <kbd>F</kbd>.
2. Choose **This Mac** to search everywhere, or the folder where your screenshots are saved.
3. Type `kMDItemIsScreenCapture:1` in the search field.
4. Check the list, select the files you want to remove (<kbd>Command</kbd> <kbd>A</kbd> selects all) and press <kbd>Command</kbd> <kbd>Delete</kbd>.

Look before you delete everything: the list also holds screenshots you put in a project folder on purpose. A screenshot someone sent you may not carry the mark. To find those, type `Screenshot` and choose **Name matches: Screenshot**.

## Delete old screenshots with one command

Choose a folder and an age, then paste the first command into Terminal to see the files. If the list is right, run the second one.

<CleanupCommand />

Both commands use Spotlight's index, so they find nothing in a folder or on a disk that Spotlight does not search. The age is counted from the day the file was created. The commands were tested on macOS 26 with renamed screenshots, subfolders, and spaces and an apostrophe in the folder name.

## Group them with Stacks first

If your screenshots are on the desktop, click the desktop and choose **View › Use Stacks**. macOS gathers them into a single **Screenshots** stack, which you can open and clear in one place.

## Stop them from collecting on the desktop

- **Save somewhere else.** Press <kbd>Shift</kbd> <kbd>Command</kbd> <kbd>5</kbd>, click **Options**, and under **Save to** choose **Other Location** and pick a folder, such as a Screenshots folder in Pictures. The same menu has **Clipboard**, which saves no file at all.
- **Copy instead of saving.** Add <kbd>Control</kbd> to the shortcut when you only need to paste the image somewhere. See [copy and paste a screenshot on Mac](/blog/copy-paste-screenshot-mac).

[Where screenshots go on Mac](/blog/where-do-screenshots-go-on-mac) covers the save location in more detail, including a Terminal command.

## Shotscreen's shot history

[Shotscreen Browser](/) keeps a list of the website shots taken since the app was opened, behind the clock icon. The trash button at the top of that list clears the list only. The PNG files stay wherever you saved them, so delete those in Finder like any other file.

## FAQ

### How do I delete all screenshots on my Mac at once?

Press Command-F in Finder, choose This Mac and type kMDItemIsScreenCapture:1. Check the list, select the files and press Command-Delete, then empty the Trash.

### How do I delete a screenshot on a MacBook Air or Pro?

The same way as on any Mac: click the file on the desktop or in Finder and press Command-Delete. It goes to the Trash.

### Can I delete a screenshot right after taking it?

Yes. Click the floating thumbnail and use the Delete button in the window that opens.

### How do I stop screenshots saving to my desktop?

Press Shift-Command-5, click Options and choose another folder or Clipboard under Save to.

## Related posts

- [Mac screenshot shortcuts: every key combo](/blog/mac-screenshot-shortcuts)
- [Where do screenshots go on Mac?](/blog/where-do-screenshots-go-on-mac)
- [Paste a screenshot on a Mac, or turn it into a file](/blog/copy-paste-screenshot-mac)
- [All posts](/blog/)
