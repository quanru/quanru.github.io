---
title: Obsidian 周报有日常记录，为什么没有项目列表？
date: 2026-12-30 01:29:00
permalink: 2026/12/30/Obsidian-LifeOS-review-blocks/
language: zh-CN
toc: true
categories: 知识管理
tags:
  - Obsidian
  - LifeOS
  - Markdown
description: 逐份对照 Obsidian LifeOS 十种语言、四十个库中的 160 份复盘模板，查明周报和年报分别有哪些查询。
---

两个人下载同一版 Obsidian LifeOS，一个人的周报底下有「项目」，另一个人的周报到「日常记录」就结束了。

如果你遇到这个情况，先打开 `Weekly.md` 看最后一段。主题库的默认周报到第三个查询就结束了。即使昨天记了十个项目，它也没有第四段用来显示项目列表。

<!-- more -->

## 四种库，实际有两套复盘结构

这次对照的是[开源示例库 1.21.0](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0)。十个语言包各有四个库，每个库取周、月、季、年四份模板，一共 160 份。只读模板里的 `LifeOSOpen` 代码块，不根据标题翻译判断用途。

| 模板 | LifeOS Vault 和 LifeOS Blank Vault | LifeOS Theme Vault 和 LifeOS Theme Blank Vault |
| --- | --- | --- |
| Weekly.md | 4 段，最后是项目 | 3 段 |
| Monthly.md | 4 段，最后是项目 | 3 段 |
| Quarterly.md | 4 段，最后是项目 | 3 段 |
| Yearly.md | 5 段，最后是领域 | 3 段 |

每个单元格对应 20 份模板。空白库与同类型示例库的查询顺序相同。比如，换到空白主题库并不会多出一个项目区。

## 看源码，分清缺少哪一段

在简体中文库打开 `0. 周期笔记/Templates/Weekly.md`，切到源码视图。前面三段依次是下面这些名字。

- `TaskRecordListByTime` 对应记录的任务。
- `TaskDoneListByTime` 对应完成的任务。
- `BulletRecordListByTime` 对应日常记录。

在 PARA 周报里，接下来会看到这样一段。

````markdown
## 项目

```LifeOSOpen
ProjectListByTime
```
````

再打开同一库的 `Yearly.md`，末尾还有 `AreaListByTime`。这也解释了为什么年报里有领域，而月报里找不到。

## 现在该查哪个文件？

**整段都没有。** 先确认解压时打开了哪个库，再比较模板与已经生成的那篇周报。想保留主题工作流，可以另加一段手写的「本周推进」，列出最重要的两三个主题链接。

**有查询，结果为空。** 先找一篇你确定属于本周的项目记录，记下它的位置、日期和关联项目。用同一条记录对照周报和项目页，排除看错周次的情况。重复粘贴相同查询只会让排查更难。

**只有旧周报缺这一段。** 在副本里新建一篇周报，再跟旧文件比较。模板和已经保存的 Markdown 是两份文件，核对时要分别打开。

这次对照只覆盖下载包里的源文件。自定义过的模板和插件实际返回的记录，需要用自己的样例检查。

[挑选开源工作库](https://github.com/quanru/obsidian-lifeos/blob/main/docs/choose-a-starter.md) · [周报里三个时间怎么核对](/2026/12/29/Obsidian-周报中的三个时间/)

## 延伸阅读

- [Obsidian 新建 PARA 时总看到旧标签，去哪里找？](/2026/12/30/Obsidian-PARA-tag-trace/)
- [更新 Obsidian LifeOS，怎样保住自己改过的日记模板？](/2026/12/30/Obsidian-LifeOS-template-update/)
