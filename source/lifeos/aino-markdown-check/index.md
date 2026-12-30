---
title: "How to check for duplicate Markdown tasks and unexpected AI edits"
description: "After rescheduling a task in Aino Desktop, open the original and destination notes in your Obsidian vault. Count unchecked lines with the exact task ID. To review an AI edit, compare the paragraphs you wanted to keep as well as the one you asked to change."
language: en
---

After rescheduling a task in Aino Desktop, open the original and destination notes in your Obsidian vault. Count unchecked lines with the exact task ID. To review an AI edit, compare the paragraphs you wanted to keep as well as the one you asked to change.

## Try four fictional notes

Pick a case and make a prediction before revealing the explanation. The exercise uses built-in examples and never reads your files.

<link rel="stylesheet" href="/files/lifeos-plans.css"><div class="lifeos-plan" lang="en" data-aino-check hidden><button type="button" data-case>Calendar A</button><button type="button" data-case>Calendar B</button><button type="button" data-case>Edit A</button><button type="button" data-case>Edit B</button><label>Compare notes<textarea readonly rows="10"></textarea></label><div role="status" aria-live="polite"></div><button type="button" data-answer>Show reasoning</button></div><script defer src="/files/aino-check.js"></script>

## Why check both days?

Friday looks identical in Calendar A and B. In A, Thursday lost Q417. In B, Thursday still has an open copy. A substring search could also count Q4170, a separate errand. Check the full ID, the scheduled date and the checkbox state.

## Can a shorter sentence still be wrong?

Edit B changes a budget from EUR 750 to EUR 570 in a paragraph that should have stayed untouched. Edit A preserves the amount but drops “plan” from the next paragraph. A diff can locate the change. Only the person responsible can confirm whether Friday is a commitment.

## Try this in a scratch vault

I build Aino. Start with the [calendar walkthrough](https://aino.md/aino-7-day-capture-schedule-review) and [check the model endpoint](https://aino.md/local-markdown-ai-sovereignty) before trying an AI edit. For a repeatable check across files, use the [Python companion](https://github.com/quanru/quanru/tree/main/examples/aino-markdown).

[More exercises](/lifeos/)
