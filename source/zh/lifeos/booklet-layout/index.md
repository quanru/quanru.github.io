---
title: "用 Obsidian 做小册子拼版，封面和末页怎样配对？"
description: "根据总页数补齐空白页，列出左侧装订、双面印刷的小册子每张纸正反两面的页码。"
language: zh-CN
---

社团做了一本 14 页的小刊物，封面也算一页。对折后，一张纸可以容纳四页。直接按 1、2、3、4 的顺序排，折起来就会发现页码接不上。

## 生成一份可以改的计划

输入整数，结果会随数字变化。下载后可用文本编辑器打开，也可以复制其中几行放进已有笔记。

<link rel="stylesheet" href="/files/lifeos-plans.css"><div class="lifeos-plan" lang="zh-CN" data-lifeos-tool="booklet-layout" data-title="社刊试印"><div class="plan-fields"><label>总页数（含封面）<input type="number" required step="1" min="1" max="400" value="14" data-label="总页数（含封面）"></label></div><div role="status" aria-live="polite"></div><label>Markdown 笔记<textarea rows="10" readonly></textarea></label><button type="button">下载笔记</button><button type="button" data-reset>恢复示例</button><noscript>互动计算需要 JavaScript，下方有手算示例。</noscript></div><script defer src="/files/lifeos-plans.js"></script>

## 核对默认示例

14 页补到 16 页，用纸 4 张。最外张正面左边是空白的第 16 页，右边是 1。反面是 2 和空白的第 15 页。

## 先折一张样纸

按左侧装订、从左到右翻阅来排。把每一面朝向自己阅读时的左右页码写在纸上，套在一起对折。打印机翻边设置各异，先用样纸试方向。这里默认空白页加在末尾，若末页是指定封底，排版前先把空页移到封底之前并重编号。

## 放进 Obsidian LifeOS

在 [Obsidian LifeOS 开源模板](https://github.com/quanru/obsidian-example-lifeos/releases/tag/1.21.0) 的简中 LifeOS Blank Vault 里，可以把下载文件另存为 `1. 项目/社刊试印.md`。如果同名笔记已经存在，先换一个名字。在当天的日记里链接这篇计划，执行后补上实际结果。

[返回练习目录](/zh/lifeos/) · [赶车前几点出门？把倒推时间表放进 Obsidian](/zh/lifeos/metro-departure/)
