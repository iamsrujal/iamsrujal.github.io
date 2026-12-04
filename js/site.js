(function () {
  var STORAGE = "srujal-door";
  var BOOTED = "srujal-booted";
  var THEME = "srujal-theme";
  var THEMES = ["dark", "light", "ultimate", "monokai", "dracula", "solarized"];
  var app = document.getElementById("app");
  var meta = document.querySelector('meta[name="theme-color"]');
  var wide = window.matchMedia("(min-width: 770px)");
  var current = "";
  var cleanup = null;
  var spot = null;
  var frame = 0;
  var spotX = 0;
  var spotY = 0;

  function read(store, key) {
    try {
      return store.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function write(store, key, value) {
    try {
      store.setItem(key, value);
    } catch (error) {
      return;
    }
  }

  function savedTheme() {
    var saved = read(localStorage, THEME);
    return THEMES.indexOf(saved) === -1 ? "" : saved;
  }

  function syncThemeColor(route) {
    if (!meta) return;
    var styles = getComputedStyle(document.documentElement);
    var bg = "";
    if (route === "boot") bg = "#030712";
    else if (route === "classic") bg = styles.getPropertyValue("--c-bg").trim();
    else bg = styles.getPropertyValue("--bg-primary").trim();
    meta.setAttribute("content", bg || "#111827");
  }

  /* Ultimate dark: the page is black; only a soft circle around the pointer shows. */
  function moveSpot(x, y) {
    spotX = x;
    spotY = y;
    if (frame) return;
    frame = requestAnimationFrame(function () {
      frame = 0;
      document.documentElement.style.setProperty("--mx", spotX + "px");
      document.documentElement.style.setProperty("--my", spotY + "px");
    });
  }

  function onPointer(event) {
    moveSpot(event.clientX, event.clientY);
  }

  function onFocus(event) {
    var target = event.target;
    if (!target || !target.getBoundingClientRect) return;
    var box = target.getBoundingClientRect();
    moveSpot(box.left + box.width / 2, box.top + box.height / 2);
  }

  function syncSpotlight(theme, route) {
    var on = theme === "ultimate" && route !== "boot";
    if (on && !spot) {
      spot = document.createElement("div");
      spot.className = "spotlight";
      spot.setAttribute("aria-hidden", "true");
      document.body.appendChild(spot);
      moveSpot(window.innerWidth / 2, window.innerHeight / 2);
      window.addEventListener("pointermove", onPointer);
      document.addEventListener("focusin", onFocus);
    } else if (!on && spot) {
      spot.remove();
      spot = null;
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("focusin", onFocus);
    }
  }

  function resolveTheme(route) {
    var theme = savedTheme() || (route === "classic" ? "light" : "dark");
    if (theme === "ultimate" && !wide.matches) theme = "dark";
    return theme;
  }

  function paintTheme() {
    var theme = resolveTheme(current);
    document.documentElement.setAttribute("data-theme", theme);
    syncThemeColor(current);
    syncSpotlight(theme, current);
    document.dispatchEvent(new CustomEvent("themechange"));
  }

  function setTheme(name) {
    if (THEMES.indexOf(name) === -1) return;
    write(localStorage, THEME, name);
    paintTheme();
  }

  window.PORTFOLIO_THEMES = THEMES;
  window.getTheme = function () {
    return document.documentElement.getAttribute("data-theme") || "dark";
  };
  window.setTheme = setTheme;
  window.isWideScreen = function () {
    return wide.matches;
  };

  /* Dark / Light / Ultimate dark switch, shown on screens wider than 769px. */
  window.createModeSwitch = function () {
    var modes = [
      ["dark", "Dark", '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'],
      ["light", "Light", '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'],
      ["ultimate", "Ultimate dark", '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="2 3"/>']
    ];
    var group = document.createElement("div");
    group.className = "mode-switch";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Color mode");
    var buttons = modes.map(function (mode) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "mode-btn";
      button.title = mode[1];
      button.setAttribute("aria-label", mode[1]);
      button.dataset.mode = mode[0];
      button.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
        mode[2] + "</svg>";
      button.addEventListener("click", function () {
        setTheme(mode[0]);
      });
      group.appendChild(button);
      return button;
    });
    function sync() {
      if (!group.isConnected) {
        document.removeEventListener("themechange", sync);
        return;
      }
      var now = window.getTheme();
      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", button.dataset.mode === now ? "true" : "false");
      });
    }
    document.addEventListener("themechange", sync);
    sync();
    return group;
  };

  function routeFromHash() {
    var hash = location.hash || "";
    if (hash === "#/classic") return "classic";
    if (hash === "#/ide") return "ide";
    return "";
  }

  function door() {
    var remembered = read(localStorage, STORAGE);
    return remembered === "classic" ? "classic" : "ide";
  }

  function go(name) {
    var next = name === "classic" ? "#/classic" : "#/ide";
    if (location.hash !== next) location.hash = next;
    else render();
  }

  function render() {
    if (cleanup) {
      cleanup();
      cleanup = null;
    }
    var route = routeFromHash();

    if (!route) {
      if (read(sessionStorage, BOOTED)) {
        location.replace("#/" + door());
        return;
      }
      route = "boot";
    }
    if (route === "classic" || route === "ide") {
      write(localStorage, STORAGE, route);
      write(sessionStorage, BOOTED, "1");
    }

    current = route;
    app.textContent = "";
    document.body.className = route === "classic" ? "is-paper" : route === "ide" ? "is-ide" : "is-boot";
    document.title = route === "ide" ? window.PORTFOLIO.ui.titleIde : window.PORTFOLIO.ui.titleSite;
    paintTheme();

    if (route === "classic") {
      cleanup = window.renderClassic(app, go);
    } else if (route === "ide") {
      cleanup = window.renderIde(app, go);
    } else {
      cleanup = window.renderBoot(app, function () {
        write(sessionStorage, BOOTED, "1");
        location.replace("#/" + door());
      });
    }

    window.scrollTo(0, 0);
  }

  /* Keep the description and social tags in step with js/cv.js (the static tags in index.html are the fallback). */
  function syncHead() {
    var data = window.PORTFOLIO;
    [
      ['meta[name="description"]', data.siteDescription],
      ['meta[property="og:title"]', data.ui.titleSite],
      ['meta[property="og:description"]', data.siteDescription],
      ['meta[property="twitter:title"]', data.ui.titleSite],
      ['meta[property="twitter:description"]', data.siteDescription]
    ].forEach(function (item) {
      var tag = document.querySelector(item[0]);
      if (tag) tag.setAttribute("content", item[1]);
    });
  }

  syncHead();

  if (wide.addEventListener) wide.addEventListener("change", paintTheme);
  else wide.addListener(paintTheme);

  window.addEventListener("hashchange", render);
  render();
})();
