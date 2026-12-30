---
title: "Markdown 日历改期后，待办重复了吗？用四个例子检查笔记变化"
description: "在 Aino Desktop 里给 Obsidian 笔记中的待办改期后，打开原文件和目标文件，按完整编号统计未勾选的记录。想知道 AI 是否只改了指定段落，也可以对比修改前后的原文。"
language: zh-CN
---

在 Aino Desktop 里给 Obsidian 笔记中的待办改期后，打开原文件和目标文件，按完整编号统计未勾选的记录。想知道 AI 是否只改了指定段落，也可以对比修改前后的原文。

## 四组虚构笔记，先自己判断

选择一组，读完再查看依据。所有内容都来自内置例子，不读取你的文件。

<link rel="stylesheet" href="/files/lifeos-plans.css"><div class="lifeos-plan" lang="zh-CN" data-aino-check hidden><button type="button" data-case>改期 A</button><button type="button" data-case>改期 B</button><button type="button" data-case>改写 A</button><button type="button" data-case>改写 B</button><label>对照笔记<textarea readonly rows="10"></textarea></label><div role="status" aria-live="polite"></div><button type="button" data-answer>查看判断依据</button></div><script defer src="/files/aino-check.js"></script>

## 为什么要看两篇日记？

周四有 Q417 和 Q4170 两件事，周五只有 Q417。改期 A 从周四移走了 Q417，改期 B 在周四留下了一份。只看周五，两种结果完全一样。只搜索 Q417 又会把 Q4170 算进去。实际使用时，还要确认日期和完成状态。

## 第二段变短了，第一段呢？

第一段写的预算上限是 750 欧元。改写 B 悄悄改成了 570。改写 A 保住了数字，但把“计划周五发”写成了“周五发”。判断编辑范围只需对照原文，判断能不能承诺周五交付还得问负责人。

## 换自己的例子试试

我是 Aino 的开发者。可以从[任务日历练习](https://aino.md/zh/aino-7-day-capture-schedule-review)开始。使用 AI 前先[核对模型连接](https://aino.md/zh/local-markdown-ai-sovereignty)。想批量检查示例文件，可用[配套 Python 脚本](https://github.com/quanru/quanru/blob/main/examples/aino-markdown/README.zh-CN.md)。

[更多中文练习](/zh/lifeos/)
