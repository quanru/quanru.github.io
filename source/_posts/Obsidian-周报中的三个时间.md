---
title: 给 AI 三篇 Obsidian 笔记，周报里该写几件事？
date: 2026-12-29 16:50:00
toc: true
categories: 知识管理
tags:
  - Obsidian
  - LifeOS
  - Markdown
description: 在三篇 Markdown 笔记上用 touch 做一个对照实验，看看文件修改时间、任务完成日期和周报范围怎样影响结果。
---

我用 touch 改了两篇笔记的时间。正文一个字都没动，Obsidian LifeOS 里查出来的「最近修改」就从 1 篇变成了 3 篇。

假如这时让 AI 看看这周改过的笔记，帮我写周报，里面正好有三个打了勾的任务。应该写几件？

<!-- more -->

## 先把三篇笔记摊开

周报取 2026 年 12 月 21 日到 27 日。假设要办一场分享会，每篇笔记里只有一个标题和一条任务。

| 文件 | 任务原文 | 这周的周报怎么写 |
| --- | --- | --- |
| Venue.md | `- [x] Book the room ✅ 2026-12-23` | 23 日订好了场地 |
| Invoice.md | `- [x] Pay deposit ✅ 2026-12-15` | 定金上周已付，这周不用再报一次 |
| Poster.md | `- [x] Print posters` | 海报印好了，哪天印的还不知道 |

最容易写错的是第二条。如果 24 日有人打开笔记，把发票抬头改了一下，定金就会被算两次吗？

第三条也挺有意思。把它丢进「下周待办」，就有可能再印一遍海报。

## 用 touch 模拟一次时间变化

我在 Linux 上用 Node.js 和 LifeOS CLI 0.1.22 跑了下面这段 Bash。命令假设已安装这个版本的 CLI。它会新建一个临时目录，只在里面放三篇虚构笔记。两次查询用的是同一个目录。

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

看前两次输出的 `data.items`。第一次只有 Venue.md，第二次 Invoice.md 和 Poster.md 也进来了。这次扫描的 `source` 是 `cli-scan`，`changeType` 是 `unknown`。光看这份结果，连我刚才有没有改过正文都判断不了。

再看最后一次查询的 `items`。三条的 `checked` 都是 `true`，其中两条有 `completionDate`，只有订场地的日期落在这一周。打印海报那条没有这个字段。

## 只改一句提问

我会把「帮我把最近改过的笔记整理成周报」换成下面这段。可以把它拿去测你自己的助手。

> 请写 12 月 21 日到 27 日的周报。先查这段时间改过的笔记，再单独查已完成的任务。写进本周成果的每一项都要给出完成日期、文件名和行号。已打勾但日期不明的单独列出来。最后告诉我，哪些条目被排除了，为什么？

我的验收办法很简单。把 Invoice.md 的修改时间来回挪，周报里都只该有一条本周成果，出处是 `Venue.md:2`。再给 Poster.md 第 2 行补上 `✅ 2026-12-26`，这时才应该变成两条。

这个实验测的是本地文件查询。上面的问题留给读者自己跑，换个模型也可以用同样的两步验收。

[Obsidian LifeOS 开源示例库](https://github.com/quanru/obsidian-example-lifeos) · [LifeOS Skill](https://github.com/quanru/lifeos-skill)

想再试一次？在[求职记录练习](/zh/lifeos/job-follow-up/)里，判断哪些进展能写进本周小结。另有[六份可复制的 Markdown 模板](/zh/lifeos/)。
