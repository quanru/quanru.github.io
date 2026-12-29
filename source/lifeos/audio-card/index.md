---
title: "Will a field recording fit on one memory card?"
description: "Estimate uncompressed PCM audio size from sample rate, channel count and bit depth, then save an Obsidian recording log."
language: en
---

A recorder shows 2 GB free. You need ninety minutes of stereo audio at 48 kHz and 24 bits per sample. A second microphone is useful, but how much space does the second channel actually add?

## Make a plan you can edit

Enter whole numbers to update the preview. Download the note or copy just the lines you want to keep.

<link rel="stylesheet" href="/files/lifeos-plans.css"><div class="lifeos-plan" lang="en" data-lifeos-tool="audio-card" data-title="PCM field notes"><div class="plan-fields"><label>Sample rate in Hz<input type="number" required step="1" min="8000" max="384000" value="48000" data-label="Sample rate in Hz"></label><label>Bits per sample (16, 24 or 32)<input type="number" required step="1" min="16" max="32" value="24" data-label="Bits per sample (16, 24 or 32)"></label><label>Channels<input type="number" required step="1" min="1" max="32" value="2" data-label="Channels"></label><label>Minutes<input type="number" required step="1" min="1" max="1440" value="90" data-label="Minutes"></label><label>Free decimal GB<input type="number" required step="1" min="1" max="9999" value="2" data-label="Free decimal GB"></label></div><div role="status" aria-live="polite"></div><label>Markdown note<textarea rows="10" readonly></textarea></label><button type="button">Download note</button><button type="button" data-reset>Reset example</button><noscript>Enable JavaScript to calculate or use the worked example below.</noscript></div><script defer src="/files/lifeos-plans.js"></script>

## Check the example

At 48,000 samples per second, two channels and three bytes per sample, the payload is 288,000 bytes per second. Over 5,400 seconds it uses 1.5552 GB. A separate mono take with the same settings would use half as much.

## Check the recorder before a long take

Use this estimate for tightly packed, uncompressed audio. Some devices pad 24-bit samples to 32 bits. Headers, filesystem limits, sidecar files and a second backup recording can change the total. The estimate uses decimal GB. Verify the displayed remaining duration on the actual device.

## Use this with Obsidian LifeOS

In the English LifeOS Blank Vault from the [open-source Obsidian LifeOS starter](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0), save a new copy as `3. Resources/PCM field notes.md`. Choose another name if the file exists. Link the plan from your daily note and add the actual outcome after the event.

[All exercises](/lifeos/) · [How many copies of a zine can a small press promise?](/lifeos/print-run/)
