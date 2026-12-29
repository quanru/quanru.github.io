---
title: Rehearse a Notion to Obsidian migration with a tiny Markdown export
description: Two pages share a title in a practice export. Download a small Obsidian LifeOS practice vault and check your answer.
language: en
---

When two exported pages have the same title, flattening the folders can silently change which plan a link opens. Try the move on a fictional export before choosing a folder layout for your own notes.

[Download the 5-note exercise](/files/lifeos/markdown-migration.zip) · [All seven exercises](/lifeos/)

## Start here

Unzip into a new folder and open the folder named `markdown-migration` as a vault in Obsidian. These fictional notes use plain Markdown. Start at `Export/Export index.md`. You can also read the exercise below.

Open the export index and follow both Plan links. Record the two different identifiers and inspect the checklist link from the field plan. Which three paths need checking if you rename both plans?

## Inside the vault

### Export/Export index.md

```markdown
Synthetic Markdown export

- [Field plan](Field/Plan.md)
- [Office plan](Office/Plan.md)

Keep this tree intact as a reference while you rehearse on a copy.
```

### Export/Field/Plan.md

```markdown
Identifier: F-42

Trip supplies: [Packing list](Packing.md).

- [ ] Check battery count against the packing list.
```

### Export/Office/Plan.md

```markdown
Identifier: O-17

- [ ] Reserve a quiet room for the interviews.
```

### Export/Field/Packing.md

```markdown
Two spare batteries and a charger. This is the field checklist.
```

### 1. Projects/Move log.md

```markdown
| Old path | New path | Original ID | Links tested |
| --- | --- | --- | --- |
| | | | |

Retain the original export until both plans and the checklist can be opened.
```

## Check your answer

<details>
<summary>Show the reasoning</summary>
<p>The office plan is O-17 and the field plan is F-42. The index contains two outgoing links. The field plan has a third link to the packing list. Preserve all three links before moving any files.</p>
</details>

## Change one condition

Work on a second copy. Move the office plan to Projects and give it a unique filename. Check that the index still opens O-17, the field link still opens F-42 and the field checklist still opens the battery note. This small export tests relative links only. It cannot verify databases, attachments or sharing permissions in a real export.

## Use it in Obsidian LifeOS

Start with a separate blank vault. Keep the exported tree as a reference while testing moves on copies of a few pages. The ZIP is a standalone exercise. For the complete workspace, see [quanru’s open-source Obsidian LifeOS starter](https://github.com/quanru/obsidian-example-lifeos).

[Next exercise](/lifeos/three-projects/)
