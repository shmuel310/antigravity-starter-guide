/* ==========================================================================
   Antigravity Starter Guide — Interactive Shell (Theme, Progress, ⌘K Search, Copy)
   ========================================================================== */
(function () {
  const THEME_KEY = "agy_guide_theme";
  const PROG_KEY = "agy_guide_progress_v1";
  const TOTAL_PAGES = 10;

  const root = document.documentElement;
  const pageId = document.body.dataset.pageId || "page_00";
  const rootPrefix = document.body.dataset.rootPrefix || "";

  // 1. Theme Toggle
  const themeBtn = document.getElementById("theme-toggle-btn");
  function renderThemeIcon() {
    if (!themeBtn) return;
    const isDark = root.dataset.theme === "dark";
    themeBtn.innerHTML = isDark
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    themeBtn.title = isDark ? "切換為淺色模式" : "切換為深色模式";
  }
  renderThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem(THEME_KEY, JSON.stringify(next)); } catch (e) {}
      renderThemeIcon();
    });
  }

  // 2. Mobile Sidebar Drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const sidebar = document.getElementById("cookbook-sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  function closeDrawer() {
    if (sidebar) sidebar.classList.remove("is-open");
    if (backdrop) backdrop.classList.remove("is-open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn && sidebar && backdrop) {
    menuBtn.addEventListener("click", () => {
      const open = !sidebar.classList.contains("is-open");
      sidebar.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    backdrop.addEventListener("click", closeDrawer);
  }

  // 3. Reading Progress Tracker
  function loadProgress() {
    try {
      const arr = JSON.parse(localStorage.getItem(PROG_KEY) || "[]");
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) { return new Set(); }
  }
  function saveProgress(set) {
    try { localStorage.setItem(PROG_KEY, JSON.stringify([...set])); } catch (e) {}
  }

  const doneSet = loadProgress();
  const completeBtn = document.getElementById("mark-complete-btn");
  const topBadge = document.getElementById("topbar-done-badge");
  const progCount = document.getElementById("sidebar-progress-count");
  const progFill = document.getElementById("sidebar-progress-fill");

  function syncProgressUI() {
    document.querySelectorAll(".lesson-link[data-page-target]").forEach((el) => {
      el.classList.toggle("is-done", doneSet.has(el.dataset.pageTarget));
    });
    const isDone = doneSet.has(pageId);
    if (topBadge) topBadge.classList.toggle("is-visible", isDone);
    if (completeBtn) {
      completeBtn.classList.toggle("is-done", isDone);
      completeBtn.innerHTML = isDone ? "✓ 本章已完成（點擊可取消）" : "標記本章為已完成 ✓";
    }
    if (progCount) progCount.innerHTML = doneSet.size + " <span>/ " + TOTAL_PAGES + "</span>";
    if (progFill) progFill.style.width = Math.round((doneSet.size / TOTAL_PAGES) * 100) + "%";
  }
  syncProgressUI();

  if (completeBtn) {
    completeBtn.addEventListener("click", () => {
      if (doneSet.has(pageId)) doneSet.delete(pageId);
      else doneSet.add(pageId);
      saveProgress(doneSet);
      syncProgressUI();
    });
  }

  // Reset Dialog
  const resetBtn = document.getElementById("reset-progress-btn");
  const resetDlg = document.getElementById("reset-dialog");
  const resetCancel = document.getElementById("reset-cancel-btn");
  const resetConfirm = document.getElementById("reset-confirm-btn");
  if (resetBtn && resetDlg) {
    resetBtn.addEventListener("click", () => resetDlg.showModal());
    if (resetCancel) resetCancel.addEventListener("click", () => resetDlg.close());
    if (resetConfirm) {
      resetConfirm.addEventListener("click", () => {
        doneSet.clear();
        saveProgress(doneSet);
        syncProgressUI();
        resetDlg.close();
      });
    }
  }

  // 4. Copy Buttons for Prompts & Code
  document.querySelectorAll(".copy-btn[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const text = target.innerText;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.innerText;
        btn.innerText = "✓ 已複製";
        btn.classList.add("copied");
        setTimeout(() => { btn.innerText = orig; btn.classList.remove("copied"); }, 1800);
      } catch (e) {
        const range = document.createRange();
        range.selectNodeContents(target);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  });

  // 5. Copy Page Markdown for AI
  const copyMdBtn = document.getElementById("copy-page-md-btn");
  if (copyMdBtn) {
    copyMdBtn.addEventListener("click", async () => {
      const rawUrl = copyMdBtn.dataset.rawMd;
      try {
        const res = await fetch(rawUrl);
        const md = await res.text();
        await navigator.clipboard.writeText(md);
        const orig = copyMdBtn.innerText;
        copyMdBtn.innerText = "✓ 已複製 Markdown";
        setTimeout(() => { copyMdBtn.innerText = orig; }, 1800);
      } catch (e) {
        window.open(rawUrl, "_blank");
      }
    });
  }

  // 6. Global ⌘K Search Dialog
  const searchBtn = document.getElementById("global-search-btn");
  const searchDlg = document.getElementById("search-dialog");
  const searchIndex = window.__AGY_SEARCH_INDEX__ || [];

  function openSearch() {
    if (!searchDlg) return;
    if (!searchDlg.innerHTML.trim()) {
      searchDlg.innerHTML =
        '<div class="search-box-wrap">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>' +
        '<input id="search-input" class="search-input" type="search" placeholder="搜尋章節、名詞（如 AGENTS.md / Skills / /effort / MCP）..." autocomplete="off"/>' +
        '<button type="button" id="search-close-btn" class="md-copy-btn">ESC</button>' +
        '</div><div id="search-results" class="search-results"></div>';
      const input = searchDlg.querySelector("#search-input");
      const closeB = searchDlg.querySelector("#search-close-btn");
      closeB.addEventListener("click", () => searchDlg.close());
      input.addEventListener("input", () => renderResults(input.value));
      renderResults("");
    }
    searchDlg.showModal();
    const inp = searchDlg.querySelector("#search-input");
    if (inp) { inp.focus(); inp.select(); }
  }

  function renderResults(query) {
    const box = searchDlg.querySelector("#search-results");
    if (!box) return;
    const q = query.trim().toLowerCase();
    const hits = q
      ? searchIndex.filter((item) => item.haystack.includes(q))
      : searchIndex.slice(0, 10);
    if (!hits.length) {
      box.innerHTML = '<div class="search-empty">找不到符合「' + query.replace(/</g, "&lt;") + '」的內容，試試輸入 Skills、AGENTS.md、CLI 或 Model。</div>';
      return;
    }
    box.innerHTML = hits.map((item) => (
      '<a class="search-hit" href="' + rootPrefix + item.href + '">' +
      '<div class="search-hit-title">' + item.num + ' · ' + item.title + '</div>' +
      '<div class="search-hit-desc">' + item.summary + '</div>' +
      '</a>'
    )).join("");
  }

  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  if (searchDlg) {
    searchDlg.addEventListener("click", (e) => {
      if (e.target === searchDlg) searchDlg.close();
    });
  }
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    }
  });

  // Interactive Model Selector Widget
  document.querySelectorAll(".model-selector-wrapper").forEach((wrap) => {
    const planBtns = wrap.querySelectorAll(".plan-segment-btn");
    const rows = wrap.querySelectorAll(".model-item-row[data-model-id]");
    const lockedSection = wrap.querySelector("[data-locked-section]");
    const lockedRows = wrap.querySelectorAll(".model-locked-row[data-locked-plans]");
    const usageBtn = wrap.querySelector("[data-usage-btn]");
    const usageDrawer = wrap.querySelector("[data-usage-drawer]");

    function applyPlan(plan) {
      wrap.dataset.activePlan = plan;
      planBtns.forEach((b) => {
        const act = b.dataset.plan === plan;
        b.classList.toggle("active", act);
        b.setAttribute("aria-selected", String(act));
      });
      rows.forEach((row) => {
        try {
          const tiers = JSON.parse(row.dataset.tiers || "{}");
          row.style.display = tiers[plan] ? "" : "none";
        } catch (e) {}
      });
      let anyLocked = false;
      lockedRows.forEach((lr) => {
        try {
          const plans = JSON.parse(lr.dataset.lockedPlans || "[]");
          const show = plans.includes(plan);
          lr.style.display = show ? "flex" : "none";
          if (show) anyLocked = true;
        } catch (e) {}
      });
      if (lockedSection) lockedSection.style.display = anyLocked ? "block" : "none";
    }

    planBtns.forEach((b) => b.addEventListener("click", () => applyPlan(b.dataset.plan)));

    wrap.querySelectorAll(".model-option-btn[data-model-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mid = btn.dataset.modelBtn;
        wrap.querySelectorAll(".model-option-btn[data-model-btn]").forEach((b) => {
          const isMe = b === btn;
          b.classList.toggle("selected", isMe);
          const end = b.querySelector(".model-btn-end");
          if (end) end.textContent = isMe ? "✓" : (b.nextElementSibling ? "▾" : "");
        });
        const drawer = wrap.querySelector('[data-drawer="' + mid + '"]');
        wrap.querySelectorAll(".model-flyout-drawer[data-drawer]").forEach((d) => {
          if (d === drawer) d.classList.toggle("is-open");
          else d.classList.remove("is-open");
        });
      });
    });

    wrap.querySelectorAll(".flyout-option-btn[data-parent-model]").forEach((lvlBtn) => {
      lvlBtn.addEventListener("click", () => {
        const mid = lvlBtn.dataset.parentModel;
        const lvl = lvlBtn.dataset.levelBtn;
        const parentDrawer = lvlBtn.closest(".model-flyout-drawer");
        if (parentDrawer) {
          parentDrawer.querySelectorAll(".flyout-option-btn").forEach((b) => b.classList.toggle("selected", b === lvlBtn));
        }
        const disp = wrap.querySelector('[data-level-display="' + mid + '"]');
        if (disp) disp.textContent = lvl;
      });
    });

    if (usageBtn && usageDrawer) {
      usageBtn.addEventListener("click", () => usageDrawer.classList.toggle("is-open"));
    }

    applyPlan("proPaid");
  });

})();
