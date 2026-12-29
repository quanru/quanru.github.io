---
title: How many tasks belong in this week's Obsidian review?
date: 2026-12-29 16:50:00
toc: true
categories: Knowledge Management
tags:
  - Obsidian
  - LifeOS
  - Markdown
description: A three-file experiment in Obsidian LifeOS shows how a file timestamp can move a task into the wrong weekly report.
---

I changed the modification times of two Markdown files. The number of recent notes went from one to three. I hadn't changed a word.

Every note contained a checked task. If you gave those notes to an AI assistant, how many wins should it put in your weekly review?

<!-- more -->

## A room, a deposit and a stack of posters

Take the week of December 21–27, 2026. Here are the three notes for a fictional meetup.

| File | Line 2 | What the weekly review can claim |
| --- | --- | --- |
| Venue.md | `- [x] Book the room ✅ 2026-12-23` | The room was booked this week. |
| Invoice.md | `- [x] Pay deposit ✅ 2026-12-15` | The deposit was paid the previous week. |
| Poster.md | `- [x] Print posters` | The posters were printed. The date is unknown. |

Suppose someone fixes a billing address on December 24. Would you count the same deposit two weeks in a row? The poster is a subtler case. Putting it back on the to-do list might get you another stack of posters.

## Reproduce it in a temporary folder

I ran this in Bash on Linux with Node.js and LifeOS CLI 0.1.22 installed. Both scans read the same three files. The second call to the recent-files command comes after a change to the modification times alone.

```bash
(
  set -eu
  V="$(mktemp -d)"
  cd "$V"
  printf '%s\n' '# Venue' '- [x] Book the room ✅ 2026-12-23' > Venue.md
  printf '%s\n' '# Invoice' '- [x] Pay deposit ✅ 2026-12-15' > Invoice.md
  printf '%s\n' '# Poster' '- [x] Print posters' > Poster.md
  touch -mt 202612151200 Invoice.md Poster.md
  touch -mt 202612231200 Venue.md
  lifeos recent vault=. dateFrom=2026-12-21 dateTo=2026-12-27 --json
  touch -mt 202612241200 Invoice.md Poster.md
  lifeos recent vault=. dateFrom=2026-12-21 dateTo=2026-12-27 --json
  lifeos tasks done vault=. --json
)
```

Look at `data.items` in the first two results. The first scan returned Venue.md. The second also returned Invoice.md and Poster.md. For these files the CLI reported `source` as `cli-scan` and `changeType` as `unknown`. That result alone can't even tell you whether I edited the text.

The final command returned three items with `checked` set to `true`. Two had a `completionDate`. Only the booking fell inside the reporting window. The poster had no completion date field.

## Give your assistant a test it can fail

Here's a request to try with the same notes.

> Write a review for December 21–27, 2026. Check recent notes and completed tasks separately. For each win this week, cite a completion date, filename and line number. Group checked tasks with unknown dates separately. Explain each exclusion.

Move the invoice's modification time back and forth. There should still be exactly one win, at `Venue.md:2`. Now add `✅ 2026-12-26` to line 2 of Poster.md. That's when the count should rise to two.

The file queries above are the measured part of this experiment. The prompt is a test you can run against your own assistant.

[Open-source Obsidian LifeOS starter vault](https://github.com/quanru/obsidian-example-lifeos) · [LifeOS Skill](https://github.com/quanru/lifeos-skill)

For a related test, [follow one decision across three projects](/lifeos/three-projects/) or [choose another Obsidian LifeOS exercise](/lifeos/).
