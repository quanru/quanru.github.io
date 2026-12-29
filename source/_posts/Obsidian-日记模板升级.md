---
title: 更新 Obsidian LifeOS，怎样保住自己改过的日记模板？
date: 2026-12-30 01:30:00
permalink: 2026/12/30/Obsidian-LifeOS-template-update/
language: zh-CN
toc: true
categories: 知识管理
tags:
  - Obsidian
  - LifeOS
  - Markdown
description: 用三份 Daily.md 分辨本地修改与上游变化。附一段只读 Python 脚本和一组可以手算的对照例子。
---

给日记模板加过一行「明天先做什么」，下次下载新版示例库时，这一行怎么保住？

把新版解压到另一个文件夹。要判断一处差异是谁改的，最好再找出当初下载的原版。三份 `Daily.md` 放到一起，很多时候根本不用合并。

<!-- more -->

## 先确定要更新什么

[早期用户问过有新版本时怎么更新](https://github.com/quanru/obsidian-example-lifeos/issues/21)，当时的回复建议更新插件。插件负责运行功能。你亲手写进 `Daily.md` 的提问，保存在库里的 Markdown 文件中。只想更新插件时，先留一份完整备份，无需拿新下载的示例库覆盖工作目录。

如果看中了新版模板里的某个段落，再做下面的对照。以 [Obsidian LifeOS 简中示例](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0) 为例，目标文件是 `LifeOS Vault/0. 周期笔记/Templates/Daily.md`。三份文件要选同一种库、同一种语言。

## 把三份文件排成一行

下面的变化是演示用的。原版日记有「日常记录」「项目列表」「习惯」三个二级标题。

| 旧版原件 | 我的日记模板 | 新版原件 | 怎样处理 |
| --- | --- | --- | --- |
| 原样 | 加了明天的问题 | 原样 | 保留自己的提问 |
| 原样 | 原样 | 新增回顾段落 | 读一遍新段落，决定是否采用 |
| 原样 | 加了明天的问题 | 新增回顾段落 | 分别看两处改动，手动合并 |
| 原样 | 新增回顾段落 | 新增同样的回顾段落 | 不用复制第二遍 |

如果找不到当时的原件，只比较现用版和新版也可以。遇到差异，逐段决定要不要保留。仅凭两份文件很难区分「我以前删过」和「新版刚加上」。

## 让电脑先分一下类

把下面代码保存为 `compare.py`。它只读三份文件，忽略常见的换行符和 UTF-8 文件头差异，不会回写笔记，也不会把内容发到网络上。

```python
from pathlib import Path
import sys

def classify(old, mine, new):
    if mine == new:
        return "两份相同"
    if new == old:
        return "保留本地改动"
    if mine == old:
        return "检查新版改动"
    return "两边都改过，逐段核对"

if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit("用法：python3 compare.py 旧模板 我的模板 新模板")
    paths = [Path(p) for p in sys.argv[1:]]
    if any(not p.is_file() or p.suffix.lower() != ".md" for p in paths):
        sys.exit("请指定三份存在的 Markdown 文件")
    texts = [p.read_text(encoding="utf-8-sig") for p in paths]
    print(classify(*texts))
```

将三份模板的副本放在同一个练习目录，依次命名为 old.md、mine.md、new.md。在该目录运行下面的命令。

```sh
python3 compare.py old.md mine.md new.md
```

例如把原件复制三份，只在 mine.md 末尾加一行「明天先做什么」，运行结果应为「保留本地改动」。接着在 new.md 加一句不同的提问，结果就会变成「两边都改过，逐段核对」。脚本按整份文件分类，两边改的可能是完全不同的段落。

## 合并后先做一篇试写

在工作库的副本里手动合并想要的内容。新建一天的日记，确认自己的提问只出现一次，写一条记录，再回到原来的周报检查一条已知记录。新旧笔记都能按预期使用，再把选好的改动带回工作库。

[模板路径核对方法](https://github.com/quanru/obsidian-example-lifeos/blob/main/daily-template-path.md) · [开源模板仓库](https://github.com/quanru/obsidian-example-lifeos)

## 延伸阅读

- [Obsidian 新建 PARA 时总看到旧标签，去哪里找？](/2026/12/30/Obsidian-PARA-tag-trace/)
- [Obsidian 周报有日常记录，为什么没有项目列表？](/2026/12/30/Obsidian-LifeOS-review-blocks/)
