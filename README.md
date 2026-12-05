# TextSnap

Point your phone at the Boeing 777 cockpit display (datalink messages: ATIS, departure clearance, loadsheet…). TextSnap finds the screen, waits until the phone is steady, scans it once and keeps only the message: the header (time, title, status) and the text, without the ATC / Flight Information / Company / Review / Manager / New Messages buttons or Print / Return / Exit. Lines and columns stay as on the screen. Then tap **Copy text** or **Share**.

Printed pages work too: the scanner looks for a page when there's no screen in view.

- Works offline after the first visit. Pictures and text never leave the device. There's no account and no tracking.
- It's a web app: it runs in Safari on iPhone and iPad, and in Chrome on Android. Add it to the Home Screen to use it like an app.

**Open it:** https://guizimm777.github.io/TextSnap/

## Install on iPhone or iPad

1. Open the link above in **Safari**, connected to the internet.
2. Allow camera access when asked.
3. Tap **Share**, then **Add to Home Screen**.
4. Open TextSnap from the Home Screen once and leave it open for a minute while it stores its files (about 12 MB).
   **Settings → About → Works offline** shows **Yes, ready** when it's done.

After that it works in airplane mode. Use the Home Screen icon: Safari can clear the stored files of websites you haven't visited in a while, but not of Home Screen apps.

On Android, open the link in Chrome, then use the menu and **Add to Home screen** (or **Install app**).

## Using it

| Screen | What you can do |
|---|---|
| **Scanner** (opens first) | Hold the phone so the screen fills most of the view. The outline turns green and a bar fills while you hold steady; after about a second it scans by itself. **Scan now** captures straight away; if a screen or page is outlined, only that is kept. **Take photo** opens the phone's own camera (sharper, focuses up close) and reads the photo the same way. **Photos** picks a picture from the photo library and reads it the same way. **Settings** has automatic scanning on/off, the appearance, the language of printed pages, and About. |
| **Text** | The text appears in an editable box (text from a screen in evenly spaced letters, so columns line up, sized so the longest line fits the box; wide gaps in the header line are narrowed). **Copy text** copies what's in the box, including your edits, and shows "Copied". **Share** opens the phone's share sheet (Messages, Mail, Notes, WhatsApp…) with the text; it's hidden in browsers that can't share. **Choose text on the picture** opens the screen below. After choosing, a note says only part of the page is shown, with **Show all text** to go back. **New scan** clears everything and reopens the camera; if you changed the text and haven't copied or shared it, it asks first. If no text was found, it says why and offers **Try again**, **Take photo** and **Crop the picture and read it again**. If a screen was too blurred to read (no message header found and the reader unsure), it says so and suggests holding the phone about 30 cm away or using **Take photo**, rather than showing wrong text. |
| **Choose text** | The scanned picture, with two tools. **Highlight**: swipe a finger over the words you want, like a highlighter pen; the highlight snaps to the printed lines, only the words you pass over are kept, and tapping a highlighted word removes it. **Undo**, **Clear**, then **Use N words**. **Crop**: drag the corners (or the box, or draw a new one) around the text you want, then **Read this area**: that part is read again, enlarged, which helps with small print. Pinch with two fingers to zoom and move around. If you edited the text and haven't copied it, it asks before replacing it. |

Prompts on the camera: *Point the camera at the screen*, *Move closer to the screen*, *Hold steady*, *No text found on the screen*; for paper, *Move back to fit the page*, *Move closer to the page*, *No text found on the page*.

## How it works

| Part | File | What it does |
|---|---|---|
| Screen finding | `js/screen.js` | Ten times a second, a small copy of the camera frame is searched for the largest dark area (the screen glass; its lettering leaves holes that are ignored), and its four corners are found. A screen running off the edge of the frame still counts. If there's no screen, the page finder below is used. |
| Reading a screen | `js/screen.js`, `js/ocr.js` | The screen is cut out a little wider than its outline and straightened. Large light patches (the panel, the lit buttons) are blanked out, the light-on-dark lettering is turned into dark-on-white and evened out. The lines on these displays sit very close, so each line of lettering is found and the lines are copied apart with white space between them. Tesseract reads the result twice, in two layout modes, with only the characters these displays use allowed; for each line the surer, fuller reading is kept, and a known word from one reading replaces a misread one from the other. Only what lies between the header line (it starts with the time, like 2243z) and the Print/Return row is kept; words on light backgrounds and lone specks are dropped. Look-alike letters are put right in aviation words (RHY→RWY, ONH→QNH, SEWT→SENT, S81→581); codes such as OTHH, D129 or BUNDU3E are left alone. Gaps between words follow the screen's evenly spaced lettering, at most 6 spaces. |
| Page finding | `js/vision.js` | Ten times a second, a small copy of the camera frame is searched for the largest bright four-sided area that stands out from the background. A straight line is fitted to each edge to find the corners precisely. A page touching the frame edge counts as "not fully in view". |
| Text check | `js/vision.js` | Before counting down, the page is straightened from a sharper frame and checked for rows of letter-like marks. |
| Steadiness | `js/app.js` | The one-second countdown restarts whenever a corner moves more than 1.2% of the frame diagonal from where it was when the countdown began. It also restarts if the page leaves the frame. |
| Camera | `js/app.js` | The back camera, asked for 4K. On iPhones with several back lenses, the combined camera ("Back Triple Camera", "Back Dual Wide Camera" or "Back Dual Camera") is chosen when the browser offers it, because it switches to the close-focus lens by itself; the plain back camera can't focus closer than about 20 cm. The choice is remembered. |
| Capture | `js/app.js` | Four full-resolution frames, 90 ms apart; the sharpest (most difference between neighbouring pixels inside the outline) is kept. The screen or page is cut out and its perspective corrected (`warp`). The camera then stops. A photo from **Take photo** or **Photos** goes through the same steps, with the screen or page looked for in the photo. |
| Reading a page | `js/ocr.js`, `js/text.js` | Lighting is evened out, then Tesseract (tesseract.js 5.1.1, running in the browser) reads the page. If it's unsure, it tries again on the plain picture and keeps the surer result. Lines that were wrapped are joined, short lines (lists, receipts) stay separate, paragraphs are separated by a blank line, and isolated specks are dropped. |
| Choosing text | `js/pick.js` | The words' positions from the text reader are grouped into printed lines. Each point of a finger's swipe snaps to the nearest line within reach and marks the word under it, so a slightly crooked swipe still marks one line. The kept words go through the same text assembly as the whole page. Crop cuts the area from the full-size straightened page, enlarges small areas up to 3×, and reads it again. |
| Offline | `sw.js` | A service worker stores every file of the release, including the text reader and its English and Portuguese language data, in `vendor/`. |
| Release info | `release.json` | Version, release date and notes shown in **About**. They come from the installed files, so the date is the release date, not today's date. |

## Releasing an update

1. Change the code.
2. In `release.json`, raise `version`, set `released` to the release date (`YYYY-MM-DD`) and replace `notes`.
3. In `sw.js`, set `VERSION` to the same version. The tests check that they match.
4. Run the tests (below), commit and push. GitHub Pages publishes within a minute or two. Phones pick up the new version the next time the app is opened online, and use it from the following launch.

## Running and testing on Windows

Requires Windows PowerShell 5.1 and Microsoft Edge. There's no build step.

```powershell
# serve the folder at http://localhost:8840/ (localhost may use the camera)
powershell -ExecutionPolicy Bypass -File test\serve.ps1

# unit tests: screen finding and message reading, page finding, straightening, text detection, text assembly, highlighting and crop, release metadata
powershell -ExecutionPolicy Bypass -File test\run-unit.ps1

# acceptance test in headless Edge with a fake camera (makes a ~90 MB test video in %TEMP% the first time)
powershell -ExecutionPolicy Bypass -File test\e2e.ps1
```

`test\e2e.ps1` plays a fake camera video of a page on a desk: first with one corner out of frame, then moving into view, then steady. It checks:
- the app waits while the corner is out
- it captures exactly once when the page is steady
- the text can be edited, and a correction reaches the clipboard
- Reset / New scan reopens the camera
- the "Discard your edits?" question
- the missing-flashlight message
- Day / Night / Match phone settings, and that the choice is remembered
- the About screen
- a full scan with the web server switched off
- the instructions shown when camera access is refused

## What has been verified, and what still needs a real device

Tested on 4 December 2026, in headless Microsoft Edge on Windows, with a fake camera and a computer-generated page. **Nothing has been tested on a physical iPhone, iPad or Android phone yet.**

| Feature | Verified with fake camera and test page | Needs testing on a real device |
|---|---|---|
| Opens straight to the scanner, auto scan on | Yes | |
| Waits while a corner is outside the frame; prompts | Yes | Real paper, lighting and backgrounds |
| Captures exactly once after about 1 s steady; pauses | Yes | Hand shake, autofocus, slow phones |
| Crop and perspective correction | Yes (corners within about 1 px) | Curled pages, books, pages on a white table |
| Text reading, paragraphs, reading order | Yes (45 of 45 words, no junk, on a clean printed page) | Real photos: small print, glare, columns, receipts |
| Edit, Copy text, "Copied" | Yes (clipboard checked) | Pasting into Notes |
| Share | Yes, in emulated Chromium with the share sheet simulated (v1.1.0, 5 Dec 2026) | The real share sheet on iPhone and Android |
| Choose text: highlight, tap to remove, Undo, Use N words | Yes, with a mouse on an emulated iPhone screen (v1.1.0) | Real fingers on small print |
| Choose text: crop and read the area again, Show all text | Yes (v1.1.0) | |
| Pinch to zoom on the picture | Yes, with simulated two-finger touches (v1.1.0) | Real pinching in Safari and Chrome |
| Reset / New scan, unsaved-edit question | Yes | |
| No readable text → Try again | Built, not tested end to end | Yes |
| Photos button; screen text sized to fit, header no longer cut off; close lines kept whole (v2.2.0) | Yes: six real photos chosen through Photos, all read correctly, longest line fits the box | Choosing a photo from the iPhone library |
| Too blurred to read → message instead of wrong text; Take photo (v2.1.0) | Yes, with a blurred copy of a real photo, and a real photo chosen as the camera picture | The iPhone camera app opening and returning the photo |
| Combined iPhone camera chosen for close focus (v2.1.0) | No (needs an iPhone) | Yes: check scans are sharp when held close |
| 777 screen: found, auto scan, message only, columns (v2.0.0, 5 Dec 2026) | Yes: four real photos (two ATIS, departure clearance, loadsheet) played as the camera; all four read without a single wrong character | Live camera in the cockpit: glare, angles, other message pages. The four test photos are the ones the reading was tuned on, so new pages may still show mistakes |
| Day / Night / Match phone, remembered, follows the phone | Yes | |
| About: version, Last updated, notes | Yes, also offline | |
| Offline (airplane mode) | Yes, with the web server switched off | Yes: iOS storage rules for Home Screen apps |
| Camera refused → how to enable it | Yes (refusal simulated) | The real browser prompts |
| Screen reader labels and announcements | Labels in place, not tested with a screen reader | VoiceOver and TalkBack |

## Known limits

- Screen reading is tuned on six photos of the 777 datalink pages. Strong glare, a very steep angle, or the screen filling only a small part of the view will cause mistakes.
- Only capitals, digits and `. , / - : + ( ) %` are read on screens; other symbols on a screen won't appear.
- If the reader gets a digit of the header time wrong (2432 for 2243z), it can't be rebuilt.
- Page finding expects a light page on a darker background. On a white table, use **Scan now**.
- The text reader is weaker than Apple's or Google's built-in ones, especially on small, blurry or glossy print and on handwriting (which it can't read).
- The first scan after opening the app takes a few seconds longer while the reader starts.

## Licences

The text reader in `vendor/` is tesseract.js and tesseract.js-core (Apache License 2.0; licence files included), with Tesseract language data (Apache License 2.0).
