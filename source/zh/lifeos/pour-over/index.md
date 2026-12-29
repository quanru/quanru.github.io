---
title: "Obsidian 手冲咖啡记录，换了粉量怎么保持注水比例？"
description: "按粉水比和分段百分比算出秤上的累计读数，用同一张笔记比较两次冲煮。"
language: zh-CN
---

上次用了 15 克咖啡粉，今天只剩 12 克。还想照着上次的节奏冲，手边的记录却只有第一段 45 克、第二段累计 135 克。

## 生成一份可以改的计划

输入整数，结果会随数字变化。下载后可用文本编辑器打开，也可以复制其中几行放进已有笔记。

<link rel="stylesheet" href="/files/lifeos-plans.css"><div class="lifeos-plan" lang="zh-CN" data-lifeos-tool="pour-over" data-title="手冲记录"><div class="plan-fields"><label>咖啡粉（克）<input type="number" required step="1" min="1" max="100" value="12" data-label="咖啡粉（克）"></label><label>每克粉配水（克）<input type="number" required step="1" min="1" max="40" value="15" data-label="每克粉配水（克）"></label><label>第一段百分比<input type="number" required step="1" min="1" max="98" value="20" data-label="第一段百分比"></label><label>第二段百分比<input type="number" required step="1" min="1" max="98" value="40" data-label="第二段百分比"></label></div><div role="status" aria-live="polite"></div><label>Markdown 笔记<textarea rows="10" readonly></textarea></label><button type="button">下载笔记</button><button type="button" data-reset>恢复示例</button><noscript>互动计算需要 JavaScript，下方有手算示例。</noscript></div><script defer src="/files/lifeos-plans.js"></script>

## 核对默认示例

按 1 比 15，12 克粉需要 180 克水。三段按 20%、40%、40% 分配，秤的读数依次是 36、108、180 克。

## 把累计重量写清楚

先把分享壶和滤杯放好，按自己平时的方式归零。分段之间不要把累计读数当成本段新增的重量。这里计算注入的水量，滤纸和咖啡粉会留下部分水，杯中成品重量需另称。

## 放进 Obsidian LifeOS

在 [Obsidian LifeOS 开源模板](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0) 的简中 LifeOS Blank Vault 里，可以把下载文件另存为 `2. 领域/手冲记录.md`。如果同名笔记已经存在，先换一个名字。在当天的日记里链接这篇计划，执行后补上实际结果。

[返回练习目录](/zh/lifeos/) · [用 Obsidian 记裁布方案，一块余布能裁几个收纳袋面片？](/zh/lifeos/fabric-grid/)
