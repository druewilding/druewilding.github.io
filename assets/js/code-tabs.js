// Turns the code blocks inside each .code-tabs into klods tabs, one for each
// language. Without JavaScript, they stay as they are: one under the other.

(function () {
  const NAMES = { html: "HTML", js: "JavaScript", ruby: "Ruby", ts: "TypeScript" };

  document.querySelectorAll(".code-tabs").forEach((box, number) => {
    const list = document.createElement("div");
    list.className = "klods-tabs__list";
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", "Languages");

    const tabs = [...box.children].map((block, index) => {
      const language = block.className.match(/language-(\S+)/)?.[1];
      const tab = document.createElement("button");
      tab.type = "button";
      tab.id = `code-tab-${number}-${index}`;
      tab.textContent = NAMES[language] ?? language;
      tab.setAttribute("role", "tab");

      const panel = document.createElement("div");
      panel.id = `code-panel-${number}-${index}`;
      panel.className = "klods-tabs__panel";
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      tab.setAttribute("aria-controls", panel.id);
      // So that the arrow keys can scroll long code
      block.querySelector("pre").tabIndex = 0;

      block.replaceWith(panel);
      panel.append(block);
      list.append(tab);
      return { tab, panel };
    });

    const show = (chosen) => {
      tabs.forEach(({ tab, panel }, index) => {
        const active = index === chosen;
        tab.className = active ? "klods-tabs__tab klods-tabs__tab--active" : "klods-tabs__tab";
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        panel.hidden = !active;
      });
    };

    tabs.forEach(({ tab }, index) => {
      tab.addEventListener("click", () => show(index));
      tab.addEventListener("keydown", (event) => {
        const last = tabs.length - 1;
        const next = {
          ArrowLeft: index === 0 ? last : index - 1,
          ArrowRight: index === last ? 0 : index + 1,
          Home: 0,
          End: last,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        show(next);
        tabs[next].tab.focus();
      });
    });

    box.classList.add("klods-tabs");
    box.prepend(list);
    show(0);
  });
})();
