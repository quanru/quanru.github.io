(() => {
  const box = document.querySelector("[data-aino-check]");
  if (!box) return;
  const zh = box.lang === "zh-CN";
  const t = (cn, en) => (zh ? cn : en);
  const task = "- [ ] Q417 " + t("发送报价单", "Send the quote");
  const similar = "- [ ] Q4170 " + t("联系供应商", "Call supplier");
  const budget = t("预算上限为 750 欧元。", "The budget limit is EUR 750.");
  const shorter = t("周五发报价。", "Send the quote Friday.");
  const oldNote =
    budget +
    "\n\n" +
    t(
      "我们计划在周五把新报价发出去。",
      "We plan to send the revised quote on Friday.",
    );
  const cases = [
    [task + "\n" + similar, similar, task],
    [task + "\n" + similar, task + "\n" + similar, task],
    [oldNote, budget + "\n\n" + shorter],
    [oldNote, budget.replace("750", "570") + "\n\n" + shorter],
  ];
  const buttons = [...box.querySelectorAll("button[data-case]")];
  const view = box.querySelector("textarea");
  const answer = box.querySelector("[role=status]");
  const reveal = box.querySelector("[data-answer]");
  let current;
  function select(i) {
    current = i;
    buttons.forEach((button, j) =>
      button.setAttribute("aria-pressed", String(i === j)),
    );
    const [before, after, friday] = cases[i];
    view.value =
      t("操作前", "Before") +
      (friday ? " · Thu.md" : "") +
      "\n" +
      before +
      "\n\n" +
      t("操作后", "After") +
      (friday ? " · Thu.md" : "") +
      "\n" +
      after +
      (friday ? "\n\nFri.md\n" + friday : "");
    answer.textContent = friday
      ? t("操作后，Q417 有几条未完成记录？", "How many open Q417 tasks remain?")
      : t(
          "只要求缩短第二段。可以接受吗？",
          "Only paragraph two may change. Would you accept?",
        );
  }
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => select(i)),
  );
  reveal.addEventListener("click", () => {
    const [before, after, friday] = cases[current];
    if (friday) {
      const count = (after + "\n" + friday)
        .split("\n")
        .filter((line) => line.startsWith("- [ ] Q417 ")).length;
      answer.textContent =
        count === 1
          ? t(
              "1 条。Q417 已移到周五，Q4170 是另一件事。",
              "One. Q417 moved to Friday. Q4170 is unrelated.",
            )
          : t(
              "2 条。周四、周五各留了一条 Q417。",
              "Two. Both Thursday and Friday still contain Q417.",
            );
    } else {
      answer.textContent =
        before.split("\n")[0] === after.split("\n")[0]
          ? t(
              "第一段没变。但“计划”被删了，请确认语气是否合适。",
              "Paragraph one survived. Check whether dropping “plan” changes the commitment.",
            )
          : t(
              "拒绝。第一段的预算从 750 变成了 570 欧元。",
              "Reject. The budget changed from EUR 750 to EUR 570.",
            );
    }
  });
  select(0);
  box.hidden = false;
})();
