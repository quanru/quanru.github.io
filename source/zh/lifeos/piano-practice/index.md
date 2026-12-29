---
title: "钢琴练习日志怎么写？用 Obsidian 记录能稳定弹完的速度"
description: "把起始速度、目标速度和每次增幅变成分档练习表，区分偶然弹对与连续弹稳。"
language: zh-CN
---

一段八小节的练习曲，昨天在每分钟 92 拍时弹对了一次，今天却总在第六小节停下来。只记最高速度，明天依然不知道从哪一档开始。

## 生成一份可以改的计划

输入整数，结果会随数字变化。下载后可用文本编辑器打开，也可以复制其中几行放进已有笔记。

<link rel="stylesheet" href="/files/lifeos-plans.css"><div class="lifeos-plan" lang="zh-CN" data-lifeos-tool="piano-practice" data-title="钢琴练习"><div class="plan-fields"><label>起始 BPM<input type="number" required step="1" min="20" max="300" value="68" data-label="起始 BPM"></label><label>目标 BPM<input type="number" required step="1" min="20" max="300" value="90" data-label="目标 BPM"></label><label>每档增加 BPM<input type="number" required step="1" min="1" max="50" value="6" data-label="每档增加 BPM"></label></div><div role="status" aria-live="polite"></div><label>Markdown 笔记<textarea rows="10" readonly></textarea></label><button type="button">下载笔记</button><button type="button" data-reset>恢复示例</button><noscript>互动计算需要 JavaScript，下方有手算示例。</noscript></div><script defer src="/files/lifeos-plans.js"></script>

## 核对默认示例

从 68 拍开始，每次增加 6 拍，目标 90 拍。最后一步只加 4 拍，表格依次列出 68、74、80、86 和 90。

## 给明天留下起点

同一段落、同一指法、同一节拍单位下，连续弹稳三遍才勾选。当天只完成两档也可以停下，把错音出现的小节记在下一档旁边。三遍是这次练习的记录规则，可自行调整。

## 放进 Obsidian LifeOS

在 [Obsidian LifeOS 开源模板](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0) 的简中 LifeOS Blank Vault 里，可以把下载文件另存为 `2. 领域/钢琴练习.md`。如果同名笔记已经存在，先换一个名字。在当天的日记里链接这篇计划，执行后补上实际结果。

[返回练习目录](/zh/lifeos/) · [Obsidian 阅读计划怎么排？算出每天读几页，留出机动日](/zh/lifeos/reading-calendar/)
