(function () {
  var GLYPHS = "01アイウエオカキクテトナニヌネハヒフヘホマミムメモヤユヨラリルレロ<>{}[];=/";

  window.renderBoot = function (root, done) {
    var data = window.PORTFOLIO;
    var text = data.ui.boot;
    var el = window.el;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var timers = [];
    var rain = null;
    var finished = false;

    root.className = "boot";

    var canvas = el("canvas", "boot-rain");
    canvas.setAttribute("aria-hidden", "true");
    root.appendChild(canvas);

    var win = el("div", "boot-win");
    var bar = el("div", "boot-bar");
    ["red", "yellow", "green"].forEach(function (color) {
      bar.appendChild(el("span", "dot dot-" + color));
    });
    bar.appendChild(el("span", "boot-title", text.windowTitle));
    var body = el("div", "boot-body");
    body.setAttribute("role", "log");
    body.setAttribute("aria-live", "polite");
    win.appendChild(bar);
    win.appendChild(body);
    root.appendChild(win);
    root.appendChild(el("p", "boot-hint", text.skip));

    var lines = [{ text: text.first }];
    text.beforeFiles.forEach(function (line) {
      lines.push({ text: line });
    });
    data.files.forEach(function (file) {
      lines.push({ text: file.name + " [loaded]" });
    });
    text.afterFiles.forEach(function (line) {
      lines.push({ text: line });
    });
    lines.push({ text: "> " + data.ui.brand.startCommand, cls: "boot-cmd" });
    lines.push({ text: "" });
    lines.push({ text: text.ready, cls: "boot-ok" });

    function finish() {
      if (finished) return;
      finished = true;
      cleanup();
      done();
    }

    function later(fn, ms) {
      timers.push(setTimeout(fn, ms));
    }

    function addLine(line) {
      body.appendChild(el("p", "boot-line" + (line.cls ? " " + line.cls : ""), line.text || "\u00a0"));
    }

    function addPrompt() {
      var prompt = el("p", "boot-line");
      prompt.appendChild(document.createTextNode("$ "));
      prompt.appendChild(el("span", "boot-cursor"));
      body.appendChild(prompt);
    }

    function onSkip(event) {
      if (event.type === "keydown" && event.key === "Tab") return;
      finish();
    }

    function startRain() {
      var context = canvas.getContext("2d");
      var size = 16;
      var drops = [];

      function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        var count = Math.ceil(canvas.width / size);
        drops = [];
        for (var index = 0; index < count; index += 1) {
          drops.push(Math.floor(Math.random() * -40));
        }
        context.fillStyle = "#030712";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }

      function frame() {
        context.fillStyle = "rgba(3, 7, 18, 0.1)";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = "#4ade80";
        context.font = size + "px monospace";
        drops.forEach(function (row, index) {
          if (row >= 0) {
            var glyph = GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
            context.fillText(glyph, index * size, row * size);
          }
          if (row * size > canvas.height && Math.random() > 0.975) drops[index] = 0;
          else drops[index] = row + 1;
        });
      }

      resize();
      window.addEventListener("resize", resize);
      var interval = setInterval(frame, 60);
      return function stop() {
        clearInterval(interval);
        window.removeEventListener("resize", resize);
      };
    }

    function cleanup() {
      timers.forEach(clearTimeout);
      timers = [];
      if (rain) {
        rain();
        rain = null;
      }
      document.removeEventListener("keydown", onSkip);
      root.removeEventListener("click", onSkip);
    }

    document.addEventListener("keydown", onSkip);
    root.addEventListener("click", onSkip);

    if (reduce) {
      lines.forEach(addLine);
      addPrompt();
      later(finish, 600);
      return cleanup;
    }

    rain = startRain();
    lines.forEach(function (line, index) {
      later(function () {
        addLine(line);
      }, 250 + index * 260);
    });
    later(addPrompt, 250 + lines.length * 260);
    later(finish, 250 + lines.length * 260 + 900);

    return cleanup;
  };
})();
