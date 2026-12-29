---
title: "Obsidian 阅读计划怎么排？算出每天读几页，留出机动日"
description: "从下一页算起，把剩余页数分到实际能读书的日子里，生成每天可勾选的页码表。"
language: zh-CN
---

书签停在第 41 页之前，最后一页是 160。距离读书会还有 9 天，周末两天要出门。先把两天空出来，剩下 7 天才是能安排阅读的时间。

## 生成一份可以改的计划

输入整数，结果会随数字变化。下载后可用文本编辑器打开，也可以复制其中几行放进已有笔记。

<link rel="stylesheet" href="/files/lifeos-plans.css"><div class="lifeos-plan" lang="zh-CN" data-lifeos-tool="reading-calendar" data-title="读书会"><div class="plan-fields"><label>下一页<input type="number" required step="1" min="1" max="99999" value="41" data-label="下一页"></label><label>末页<input type="number" required step="1" min="1" max="99999" value="160" data-label="末页"></label><label>剩余天数<input type="number" required step="1" min="1" max="366" value="9" data-label="剩余天数"></label><label>机动天数<input type="number" required step="1" min="0" max="365" value="2" data-label="机动天数"></label></div><div role="status" aria-live="polite"></div><label>Markdown 笔记<textarea rows="10" readonly></textarea></label><button type="button">下载笔记</button><button type="button" data-reset>恢复示例</button><noscript>互动计算需要 JavaScript，下方有手算示例。</noscript></div><script defer src="/files/lifeos-plans.js"></script>

## 核对默认示例

七个阅读日要分完 120 页。前一天读 18 页，另外六天各读 17 页。第一天从 41 到 58，最后一天读到 160。

## 读到一半怎么调整

把书签挪到下一页未读的地方，重新填剩余天数。比如第 41 页已经看完，起点应填 42。原来的勾选留在日记里，把新表替换到项目笔记的未读部分。

## 放进 Obsidian LifeOS

在 [Obsidian LifeOS 开源模板](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0) 的简中 LifeOS Blank Vault 里，可以把下载文件另存为 `1. 项目/读书会.md`。如果同名笔记已经存在，先换一个名字。在当天的日记里链接这篇计划，执行后补上实际结果。

[返回练习目录](/zh/lifeos/) · [用 Obsidian 做小册子拼版，封面和末页怎样配对？](/zh/lifeos/booklet-layout/)
