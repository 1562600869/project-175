/**
 * 无障碍 Tab 切换组件
 * 遵循 WAI-ARIA Authoring Practices — Tabs Pattern
 * https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
 */
(function () {
  "use strict";

  const tablist = document.querySelector('[role="tablist"]');
  if (!tablist) return;

  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) =>
    document.getElementById(tab.getAttribute("aria-controls"))
  );

  /**
   * 激活指定索引的 tab
   * @param {number} index - 要激活的 tab 索引
   * @param {boolean} setFocus - 是否将焦点移到该 tab
   */
  function activateTab(index, setFocus) {
    if (index < 0 || index >= tabs.length) return;

    // 1. 取消所有 tab 的选中状态
    tabs.forEach(function (tab, i) {
      tab.setAttribute("aria-selected", "false");
      // 非选中 tab 从 Tab 序列中移除
      tab.setAttribute("tabindex", "-1");
      panels[i].setAttribute("hidden", "");
    });

    // 2. 设置新选中 tab
    tabs[index].setAttribute("aria-selected", "true");
    // 选中的 tab 保留在 Tab 序列中
    tabs[index].setAttribute("tabindex", "0");
    panels[index].removeAttribute("hidden");

    // 3. 移动焦点
    if (setFocus) {
      tabs[index].focus();
    }
  }

  // ===== 点击事件 =====
  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activateTab(index, false);
    });
  });

  // ===== 键盘导航 =====
  tablist.addEventListener("keydown", function (e) {
    var currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex === -1) return;

    var newIndex;

    switch (e.key) {
      // 右方向键：移到下一个 tab
      case "ArrowRight":
        newIndex = (currentIndex + 1) % tabs.length;
        e.preventDefault();
        activateTab(newIndex, true);
        break;

      // 左方向键：移到上一个 tab
      case "ArrowLeft":
        newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        e.preventDefault();
        activateTab(newIndex, true);
        break;

      // Home：移到第一个 tab
      case "Home":
        e.preventDefault();
        activateTab(0, true);
        break;

      // End：移到最后一个 tab
      case "End":
        e.preventDefault();
        activateTab(tabs.length - 1, true);
        break;

      // Enter / Space：激活当前获得焦点的 tab
      case "Enter":
      case " ":
        e.preventDefault();
        activateTab(currentIndex, true);
        break;

      default:
        break;
    }
  });
})();
