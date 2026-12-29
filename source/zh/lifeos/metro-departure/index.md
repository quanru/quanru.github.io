---
title: "赶车前几点出门？把倒推时间表放进 Obsidian"
description: "从约定到站时刻倒推步行、乘车和预留时间，跨过午夜时标出前一天。"
language: zh-CN
---

早上 7 点 20 分要到车站大厅，路上要走 12 分钟、坐 38 分钟地铁。你还想留 15 分钟应对等车和换乘。闹钟该设在几点？

## 生成一份可以改的计划

输入整数，结果会随数字变化。下载后可用文本编辑器打开，也可以复制其中几行放进已有笔记。

<link rel="stylesheet" href="/files/lifeos-plans.css"><div class="lifeos-plan" lang="zh-CN" data-lifeos-tool="metro-departure" data-title="出行倒计时"><div class="plan-fields"><label>目标时（24 小时制）<input type="number" required step="1" min="0" max="23" value="7" data-label="目标时（24 小时制）"></label><label>目标分<input type="number" required step="1" min="0" max="59" value="20" data-label="目标分"></label><label>步行分钟<input type="number" required step="1" min="0" max="360" value="12" data-label="步行分钟"></label><label>车程分钟<input type="number" required step="1" min="0" max="720" value="38" data-label="车程分钟"></label><label>预留分钟<input type="number" required step="1" min="0" max="300" value="15" data-label="预留分钟"></label></div><div role="status" aria-live="polite"></div><label>Markdown 笔记<textarea rows="10" readonly></textarea></label><button type="button">下载笔记</button><button type="button" data-reset>恢复示例</button><noscript>互动计算需要 JavaScript，下方有手算示例。</noscript></div><script defer src="/files/lifeos-plans.js"></script>

## 核对默认示例

总共需要 65 分钟。按 6 点 15 分离家、6 点 27 分走到地铁站来安排。若早班车不够早，需要另外选路线。

## 用一次实际行程校准

在日记里分开记下离家、上车和到站的时间。回程后只改估算偏差最大的那一段。这里不查询实时班次，也不计算检票时间，目标时刻应按你希望到达大厅的时间填写。

## 放进 Obsidian LifeOS

在 [Obsidian LifeOS 开源模板](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0) 的简中 LifeOS Blank Vault 里，可以把下载文件另存为 `1. 项目/出行倒计时.md`。如果同名笔记已经存在，先换一个名字。在当天的日记里链接这篇计划，执行后补上实际结果。

[返回练习目录](/zh/lifeos/) · [Obsidian 手冲咖啡记录，换了粉量怎么保持注水比例？](/zh/lifeos/pour-over/)
