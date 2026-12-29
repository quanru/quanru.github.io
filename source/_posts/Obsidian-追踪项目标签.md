---
title: Obsidian 新建 PARA 时总看到旧标签，去哪里找？
date: 2026-12-30 01:28:00
permalink: 2026/12/30/Obsidian-PARA-tag-trace/
language: zh-CN
toc: true
categories: 知识管理
tags:
  - Obsidian
  - LifeOS
  - Markdown
description: 跟着简体中文示例库查找一个旧标签。三篇笔记里有六处记录，只改项目首页会漏掉五处。
---

删掉项目首页里的标签，第二天新建项目时又看到它。还要删哪篇笔记？

先别删文件。拿 Obsidian LifeOS 简体中文示例里的 `lifeos/first-project` 来说，项目首页只占六处中的一处。剩下五处，有四处在同一篇日记里。

<!-- more -->

## 在示例库里找一遍

[有人问过，怎样让新建 PARA 的下拉框只留下用得到的标签](https://github.com/quanru/obsidian-example-lifeos/issues/33)。可以先在整个库里搜标签名，看看哪些笔记还在用它。

下载 [1.21.0 的 LifeOS_ZH.zip](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0)，解压后打开 **LifeOS Vault**。在搜索框里输入 `lifeos/first-project`，先不加井号。这样能同时找到正文里的标签和属性里的写法。

| 从库根目录开始的文件名 | 行号 | 内容 |
| --- | --- | --- |
| `1. 项目/First project/README.md` | 2 | tags 属性 |
| `1. 项目/First project/Notes.md` | 2 | tags 属性 |
| `0. 周期笔记/2026/Daily/10/2026-10-07.md` | 5、6、7、15 | 两条任务和两条普通记录 |

打开第 15 行就能看出，标签跟在任务后面。即使项目文件夹已经移走，这条任务仍可能留在日记里。

## 在副本里试一次

1. 复制示例库，在副本中打开项目首页。从 tags 列表移除这一项，保留其他标签。
2. 再按原字符串查找。现在应当剩两篇笔记、五处文本。
3. 打开 Notes.md 和那篇日记。先看每条记录要不要保留。如果任务仍有用，只改标签，保留原来的任务描述和勾选状态。
4. 再次搜索，点开剩余命中。正文里引用的示例代码、相似的长标签，也可能被普通文本搜索命中。

这里统计的是 Markdown 文件中的文字。要判断下拉框有没有变化，还要在自己的库里打开新建面板确认。如果文本已经清零，先记下插件版本和仍显示的完整标签名，别靠继续删笔记试错。

## 还没开始写笔记？

同一个压缩包里的 **LifeOS Blank Vault** 保留了周期模板。这次搜索在它的 Markdown 文件里得到零处命中。如果你只想借用目录结构，可以直接从这份空白库开始。

[查看开源示例库](https://github.com/quanru/obsidian-example-lifeos) · [练习父标签与子标签筛选](https://github.com/quanru/quanru/blob/main/labs/field-tags.md)

## 延伸阅读

- [Obsidian 周报有日常记录，为什么没有项目列表？](/2026/12/30/Obsidian-LifeOS-review-blocks/)
- [更新 Obsidian LifeOS，怎样保住自己改过的日记模板？](/2026/12/30/Obsidian-LifeOS-template-update/)
