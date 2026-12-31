
(function () {
  "use strict";

  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");

  navToggle.addEventListener("click", function () {
    var opened = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", opened ? "true" : "false");
  });

  var navLinks = Array.prototype.slice.call(mainNav.querySelectorAll("a"));
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth < 860) {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* ---------- 卡片搜索与标签筛选 ---------- */
  var cardGrid = document.getElementById("cardGrid");
  var cards = Array.prototype.slice.call(cardGrid.querySelectorAll(".card"));
  var searchInput = document.getElementById("cardSearch");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var filterStatus = document.getElementById("filterStatus");
  var emptyState = document.getElementById("emptyState");
  var activeFilter = "all";

  function applyFilter() {
    var q = (searchInput.value || "").trim().toLowerCase();
    var visible = 0;

    cards.forEach(function (card) {
      var tags = card.getAttribute("data-tags") || "";
      var text = card.textContent.toLowerCase();
      var matchFilter = activeFilter === "all" || tags.indexOf(activeFilter) !== -1;
      var matchQuery = q === "" || text.indexOf(q) !== -1;
      var show = matchFilter && matchQuery;
      card.classList.toggle("hidden", !show);
      if (show) { visible++; }
    });

    filterStatus.innerHTML = "当前显示 <strong>" + visible + "</strong> 项观察内容。";
    emptyState.classList.toggle("show", visible === 0);
  }

  searchInput.addEventListener("input", applyFilter);

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeFilter = chip.getAttribute("data-filter");
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      applyFilter();
    });
  });

  /* ---------- 点赞与收藏状态切换 ---------- */
  cardGrid.addEventListener("click", function (e) {
    var likeBtn = e.target.closest(".like-btn");
    if (likeBtn) {
      var numEl = likeBtn.querySelector(".n");
      var base = parseInt(likeBtn.getAttribute("data-count"), 10) || 0;
      var liked = likeBtn.classList.toggle("liked");
      numEl.textContent = liked ? base + 1 : base;
      likeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
      return;
    }

    var saveBtn = e.target.closest(".save-btn");
    if (saveBtn) {
      var saved = saveBtn.classList.toggle("saved");
      saveBtn.setAttribute("aria-pressed", saved ? "true" : "false");
      saveBtn.textContent = saved ? "已收藏" : "收藏";
      if (saved) { showToast("已加入收藏，方便稍后查看"); }
    }
  });

  /* ---------- FAQ 展开折叠 ---------- */
  var faqList = document.getElementById("faqList");
  faqList.addEventListener("click", function (e) {
    var btn = e.target.closest(".faq-q");
    if (!btn) { return; }
    var item = btn.parentElement;
    var opened = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", opened ? "true" : "false");
  });

  /* ---------- Toast ---------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  /* ---------- 复制链接 ---------- */
  var copyLink = document.getElementById("copyLink");
  copyLink.addEventListener("click", function () {
    var url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast("链接已复制到剪贴板");
      }).catch(function () {
        showToast("复制未成功，请手动复制地址栏链接");
      });
    } else {
      showToast("当前环境不支持自动复制，请手动复制地址栏链接");
    }
  });

  /* ---------- 弹窗 ---------- */
  var modalMask = document.getElementById("modalMask");
  var openGuide = document.getElementById("openGuide");
  var modalClose = document.getElementById("modalClose");
  var modalOk = document.getElementById("modalOk");

  function openModal() {
    modalMask.classList.add("show");
    modalMask.setAttribute("aria-hidden", "false");
    modalClose.focus();
  }

  function closeModal() {
    modalMask.classList.remove("show");
    modalMask.setAttribute("aria-hidden", "true");
    openGuide.focus();
  }

  openGuide.addEventListener("click", openModal);
  modalClose.addEventListener("click", closeModal);
  modalOk.addEventListener("click", closeModal);
  modalMask.addEventListener("click", function (e) {
    if (e.target === modalMask) { closeModal(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalMask.classList.contains("show")) { closeModal(); }
  });

  /* ---------- 回到顶部 ---------- */
  var backTop = document.getElementById("backTop");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 320) {
      backTop.classList.add("show");
    } else {
      backTop.classList.remove("show");
    }
  }, { passive: true });

  backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 导航高亮 ---------- */
  var sections = ["selection", "kinds", "verify", "detail", "faq"];
  var linkMap = {};
  navLinks.forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var id = href.replace("#", "");
    linkMap[id] = a;
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = linkMap[entry.target.id];
        if (!link) { return; }
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove("active"); });
          link.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { observer.observe(el); }
    });
  }

  /* 初始化 */
  applyFilter();
})();
