---
title: "用 Obsidian 记裁布方案，一块余布能裁几个收纳袋面片？"
description: "按布料可用尺寸、成品尺寸和缝份比较两个统一裁剪方向，列出整行整列的面片数。"
language: zh-CN
---

余布有 90 厘米宽、60 厘米长。每个袋子需要两片相同的布。成品正面 18 厘米宽、23 厘米高，每条边另留 1 厘米。你会先沿哪一边排？

## 生成一份可以改的计划

输入整数，结果会随数字变化。下载后可用文本编辑器打开，也可以复制其中几行放进已有笔记。

<link rel="stylesheet" href="/files/lifeos-plans.css"><div class="lifeos-plan" lang="zh-CN" data-lifeos-tool="fabric-grid" data-title="收纳袋裁剪"><div class="plan-fields"><label>布宽（厘米）<input type="number" required step="1" min="1" max="3000" value="90" data-label="布宽（厘米）"></label><label>布长（厘米）<input type="number" required step="1" min="1" max="3000" value="60" data-label="布长（厘米）"></label><label>面宽<input type="number" required step="1" min="1" max="500" value="18" data-label="面宽"></label><label>面高<input type="number" required step="1" min="1" max="500" value="23" data-label="面高"></label><label>每边缝份<input type="number" required step="1" min="0" max="10" value="1" data-label="每边缝份"></label></div><div role="status" aria-live="polite"></div><label>Markdown 笔记<textarea rows="10" readonly></textarea></label><button type="button">下载笔记</button><button type="button" data-reset>恢复示例</button><noscript>互动计算需要 JavaScript，下方有手算示例。</noscript></div><script defer src="/files/lifeos-plans.js"></script>

## 核对默认示例

每片实际要裁 20 × 25 厘米。正排是 4 列 2 行，共 8 片。旋转后是 3 列 3 行，共 9 片，两种都够做 4 个袋子。

## 先看花纹和布纹

只比较所有面片同向排成矩形的两种摆法，不保证混排时的最大数量。若印花有方向或布纹有要求，先剔除不能旋转的方案。尺寸要扣除布边和破损处，计算不含内衬、提手和额外裁切间距。

## 放进 Obsidian LifeOS

在 [Obsidian LifeOS 开源模板](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0) 的简中 LifeOS Blank Vault 里，可以把下载文件另存为 `1. 项目/收纳袋裁剪.md`。如果同名笔记已经存在，先换一个名字。在当天的日记里链接这篇计划，执行后补上实际结果。

[返回练习目录](/zh/lifeos/) · [钢琴练习日志怎么写？用 Obsidian 记录能稳定弹完的速度](/zh/lifeos/piano-practice/)
