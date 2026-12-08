/* 自在健身 · ZiFit — 轻量交互:入场、导航状态、复制校验值。 */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  /* 导航:滚过首屏后加毛玻璃底 */
  var nav = document.getElementById("nav");
  if (nav) {
    var updateNav = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 14);
    };
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
  }

  /* 主题:默认跟随系统;点过切换后就记住选择 */
  var THEME_KEY = "zifit-theme";
  var themeMeta = document.getElementById("theme-color");
  var themeBtn = document.getElementById("theme-toggle");
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;

  var readPref = function () {
    try {
      var value = localStorage.getItem(THEME_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (err) {
      return null;
    }
  };

  var systemTheme = function () {
    return media && media.matches ? "light" : "dark";
  };

  var currentTheme = function () {
    return readPref() || systemTheme();
  };

  var paintTheme = function () {
    var theme = currentTheme();
    if (themeMeta) themeMeta.setAttribute("content", theme === "light" ? "#f2f7f5" : "#071310");
    if (themeBtn) {
      var next = theme === "dark" ? "浅色" : "深色";
      themeBtn.setAttribute("aria-label", "切换到" + next + "主题");
      themeBtn.setAttribute("title", "切换到" + next + "主题");
    }
  };

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var theme = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = theme;
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (err) {}
      paintTheme();
    });
  }

  paintTheme();

  if (media) {
    var onSystemTheme = function () {
      if (!readPref()) {
        root.removeAttribute("data-theme");
        paintTheme();
      }
    };
    if (media.addEventListener) media.addEventListener("change", onSystemTheme);
    else if (media.addListener) media.addListener(onSystemTheme);
  }

  /* 内容入场:只做一次,失败时内容保持可见 */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (revealItems.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px -8% 0px" }
      );
      revealItems.forEach(function (el) { io.observe(el); });
    } else {
      revealItems.forEach(function (el) { el.classList.add("is-in"); });
    }
  }

  /* 复制（SHA-256 / 群号） */
  Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (btn) {
    var timer = 0;
    var idleLabel = btn.textContent;
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy") || "";
      var done = function (label) {
        btn.textContent = label;
        btn.classList.add("is-copied");
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          btn.textContent = idleLabel;
          btn.classList.remove("is-copied");
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          done("已复制");
        }).catch(function () {
          selectFallback(btn, done);
        });
      } else {
        selectFallback(btn, done);
      }
    });
  });

  function selectFallback(btn, done) {
    var code = document.getElementById(btn.getAttribute("data-copy-target") || "sha256");
    var ok = false;
    try {
      var range = document.createRange();
      range.selectNodeContents(code);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      ok = true;
    } catch (err) {
      ok = false;
    }
    done(ok ? "已选中" : "长按复制");
  }

  /* 年份 */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
