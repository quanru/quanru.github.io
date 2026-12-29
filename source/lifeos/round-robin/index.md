---
title: "Build a round-robin fixture list in Obsidian"
description: "Generate a Markdown schedule in which every pair plays once, with a visible bye for each team when the team count is odd."
language: en
---

Five teams turn up for a board game afternoon. With two tables, one team has to sit out each round. How do you make sure nobody gets two breaks while another team gets none?

## Make a plan you can edit

Enter whole numbers to update the preview. Download the note or copy just the lines you want to keep.

<link rel="stylesheet" href="/files/lifeos-plans.css"><div class="lifeos-plan" lang="en" data-lifeos-tool="round-robin" data-title="Game afternoon"><div class="plan-fields"><label>Teams<input type="number" required step="1" min="2" max="24" value="5" data-label="Teams"></label></div><div role="status" aria-live="polite"></div><label>Markdown note<textarea rows="10" readonly></textarea></label><button type="button">Download note</button><button type="button" data-reset>Reset example</button><noscript>Enable JavaScript to calculate or use the worked example below.</noscript></div><script defer src="/files/lifeos-plans.js"></script>

## Check the example

Five teams need ten matches. Each round covers two matches, so there are five rounds. Each team plays four times and has one bye.

## Check the last round before printing

Number teams in registration order. Keep one position fixed and rotate the others after each round. For an odd count, an extra position stands for a break. The schedule assumes enough tables for all matches in a round and makes no home or away assignment.

## Use this with Obsidian LifeOS

In the English LifeOS Blank Vault from the [open-source Obsidian LifeOS starter](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0), save a new copy as `1. Projects/Game afternoon.md`. Choose another name if the file exists. Link the plan from your daily note and add the actual outcome after the event.

[All exercises](/lifeos/) · [Plan a time-lapse shoot from the length of the final clip](/lifeos/time-lapse/)
