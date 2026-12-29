(() => {
  const dashboard = globalThis.applianceDashboard;
  const {
    combobox,
    filters,
    productLoader,
    state,
    ui,
    utils,
    urlState,
  } = dashboard;

  function renderLoadFailure(error) {
    console.error(error);
    const grid = document.getElementById("productGrid");
    if (!grid) return;
    document.getElementById("mainContent")?.setAttribute("aria-busy", "false");
    const status = document.getElementById("dashboardStatus");
    if (status) status.textContent = "商品資料載入失敗，請重新整理頁面或稍後再試。";
    grid.innerHTML = `
      <div class="empty-state">
        商品資料載入失敗，請重新整理頁面或稍後再試。${utils.escapeHtml(error.message || "")}
      </div>
    `;
  }

  function initializeApp() {
    const atPageTop = window.scrollY === 0;
    combobox.initializeFilterCombos();
    urlState.applyFromQuery();
    ui.initializeLazyLoading();
    combobox.syncControls(true);
    ui.render({ atPageTop });
    if (location.hash === "#categoryGuides") {
      filters.pauseLazyLoading();
      document.getElementById("categoryGuides").scrollIntoView({ behavior: "instant" });
    }
    function restoreFilters() {
      if (urlState.applyNavigation()) {
        combobox.syncControls(true);
        ui.render({ resetProducts: true });
      }
    }
    window.addEventListener("hashchange", restoreFilters);
    window.addEventListener("popstate", restoreFilters);

    document.getElementById("searchInput").addEventListener("input", (event) => {
      state.search = event.target.value;
      ui.render({ resetProducts: true, syncUrl: true });
    });

    document.getElementById("resetFilters").addEventListener("click", ui.resetFilters);
    document.getElementById("loadMoreProducts").addEventListener("click", () => {
      filters.loadMoreProducts({ restoreFocus: true });
    });
    document.getElementById("loadAllProducts").addEventListener("click", filters.loadAllProducts);
    document.getElementById("scrollTopButton").addEventListener("click", ui.scrollToPageTop);
    document.getElementById("scrollBottomButton").addEventListener("click", ui.scrollToPageBottom);
    // Avoid inserting a new product batch above the directory during the jump.
    document.querySelector('.ai-disclosure a[href="#categoryGuides"]').addEventListener("click", () => filters.pauseLazyLoading());
    document.getElementById("filterToggle").addEventListener("click", () => {
      ui.setMobileFiltersOpen(!state.mobileFiltersOpen);
    });

    document.querySelector('.mobile-dock a[href="#filters"]').addEventListener("click", () => {
      if (window.matchMedia("(max-width: 620px)").matches) {
        ui.setMobileFiltersOpen(true);
      }
    });

    window.addEventListener("resize", () => {
      ui.updateFilterDisclosure();
      ui.updateMobileDock();
    });

    const topPicks = document.getElementById("topPicks");
    // Keep the original Space shortcut when the dashboard upgrades the static links.
    topPicks.addEventListener("keydown", (event) => {
      if (event.key !== " " || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const pick = event.target.closest("[data-focus-product]");
      if (!pick) return;
      event.preventDefault();
      if (!event.repeat) pick.click();
    });
    topPicks.addEventListener("click", (event) => {
      const pick = event.target.closest("[data-focus-product]");
      if (!pick || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      ui.focusProductFromTopPick(pick.dataset.focusProduct);
    });

    document.getElementById("categoryTabs").addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      ui.setCategory(button.dataset.category);
    });

    document.getElementById("activeFilterChips").addEventListener("click", (event) => {
      const button = event.target.closest("[data-clear-filter]");
      if (!button) return;
      ui.clearFilter(button.dataset.clearFilter);
    });

    document.getElementById("productGrid").addEventListener("click", (event) => {
      if (event.target.closest("[data-clear-search]")) {
        ui.clearFilter("search");
        return;
      }
      if (event.target.closest("[data-reset-all]")) {
        ui.resetFilters();
        return;
      }
      const button = event.target.closest("[data-compare]");
      if (!button) return;
      ui.toggleCompare(button.dataset.compare);
    });

    document.getElementById("clearCompare").addEventListener("click", ui.clearCompare);
    document.getElementById("clearCompareTray").addEventListener("click", ui.clearCompare);

    document.getElementById("compareTable").addEventListener("click", (event) => {
      const button = event.target.closest("[data-compare-remove]");
      if (!button) return;
      ui.removeCompare(button.dataset.compareRemove);
    });

    window.addEventListener("scroll", ui.updateMobileDock, { passive: true });
    // Isolate the optional advisor from the working catalog and its error UI.
    window.dispatchEvent(new Event("appliance:ready"));
  }

  function loadDashboard() {
    productLoader.loadAll()
      .then(() => new Promise((resolve, reject) => {
        window.setTimeout(() => {
          try {
            resolve(initializeApp());
          } catch (error) {
            reject(error);
          }
        }, 0);
      }))
      .catch(renderLoadFailure);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("mainContent").setAttribute("aria-busy", "true");
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadDashboard, { timeout: 500 });
    } else {
      window.setTimeout(loadDashboard, 0);
    }
  });
})();
