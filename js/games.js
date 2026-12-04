(function () {
  var el = function () {
    return window.el.apply(null, arguments);
  };

  function mountSnake(stage) {
    var cols = 16;
    var rows = 16;
    var cell = 18;
    var snake = [
      { x: 8, y: 8 },
      { x: 7, y: 8 },
      { x: 6, y: 8 }
    ];
    var dir = { x: 1, y: 0 };
    var queued = { x: 1, y: 0 };
    var food = { x: 12, y: 8 };
    var score = 0;
    var alive = true;
    var timer = null;

    var scoreLine = el("p", "arcade-score", "Score 0. Press an arrow key to start.");
    scoreLine.setAttribute("aria-live", "polite");
    var canvas = el("canvas", "snake-canvas");
    canvas.width = cols * cell;
    canvas.height = rows * cell;
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", "Snake game");
    var context = canvas.getContext("2d");

    var pad = el("div", "pad");
    [
      ["up", "Up", 0, -1],
      ["left", "Left", -1, 0],
      ["down", "Down", 0, 1],
      ["right", "Right", 1, 0]
    ].forEach(function (item) {
      var button = el("button", "pad-btn pad-" + item[0], item[1]);
      button.type = "button";
      button.setAttribute("aria-label", item[1]);
      button.addEventListener("click", function () {
        setDir(item[2], item[3]);
      });
      pad.appendChild(button);
    });

    var restart = el("button", "arcade-restart", "Restart");
    restart.type = "button";
    restart.addEventListener("click", function () {
      reset();
    });

    stage.appendChild(scoreLine);
    stage.appendChild(canvas);
    stage.appendChild(pad);
    stage.appendChild(restart);

    function occupied(x, y) {
      return snake.some(function (part) {
        return part.x === x && part.y === y;
      });
    }

    function placeFood() {
      var free = [];
      var y;
      var x;
      for (y = 0; y < rows; y += 1) {
        for (x = 0; x < cols; x += 1) {
          if (!occupied(x, y)) free.push({ x: x, y: y });
        }
      }
      if (!free.length) {
        alive = false;
        scoreLine.textContent = "Score " + score + ". The board is full.";
        return;
      }
      food = free[Math.floor(Math.random() * free.length)];
    }

    function draw() {
      context.fillStyle = "#161616";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#facc15";
      context.fillRect(food.x * cell + 2, food.y * cell + 2, cell - 4, cell - 4);
      snake.forEach(function (part, index) {
        context.fillStyle = index === 0 ? "#4ade80" : "#16a34a";
        context.fillRect(part.x * cell + 1, part.y * cell + 1, cell - 2, cell - 2);
      });
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function tick() {
      if (!alive) return;
      dir = queued;
      var head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      var eating = head.x === food.x && head.y === food.y;
      var bodyHit = false;
      var partIndex;
      var stopAt = eating ? snake.length : snake.length - 1;
      for (partIndex = 0; partIndex < stopAt; partIndex += 1) {
        if (snake[partIndex].x === head.x && snake[partIndex].y === head.y) bodyHit = true;
      }
      if (head.x < 0 || head.y < 0 || head.x >= cols || head.y >= rows || bodyHit) {
        alive = false;
        stop();
        scoreLine.textContent = "Score " + score + ". That one is over.";
        draw();
        return;
      }
      snake.unshift(head);
      if (eating) {
        score += 1;
        scoreLine.textContent = "Score " + score;
        placeFood();
      } else {
        snake.pop();
      }
      draw();
    }

    function start() {
      if (timer || !alive) return;
      scoreLine.textContent = "Score " + score;
      timer = setInterval(tick, 140);
    }

    function setDir(x, y) {
      if (!alive) return;
      if (x === -queued.x && y === -queued.y) return;
      queued = { x: x, y: y };
      start();
    }

    function onKey(event) {
      if (document.querySelector(".palette-back:not([hidden])")) return;
      if (event.target && event.target.closest && event.target.closest("input, textarea")) return;
      var next = null;
      if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") next = [0, -1];
      if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") next = [0, 1];
      if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") next = [-1, 0];
      if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") next = [1, 0];
      if (!next) return;
      event.preventDefault();
      setDir(next[0], next[1]);
    }

    function reset() {
      stop();
      snake = [
        { x: 8, y: 8 },
        { x: 7, y: 8 },
        { x: 6, y: 8 }
      ];
      dir = { x: 1, y: 0 };
      queued = { x: 1, y: 0 };
      score = 0;
      alive = true;
      food = { x: 12, y: 8 };
      scoreLine.textContent = "Score 0. Press an arrow key to start.";
      draw();
    }

    document.addEventListener("keydown", onKey);
    draw();

    return function destroy() {
      stop();
      document.removeEventListener("keydown", onKey);
    };
  }

  var typingSentences = [
    "A pull request should explain why the change exists.",
    "Indexes speed up reads and slow down writes.",
    "Cache invalidation is harder than it looks.",
    "A failing test is a useful bug report.",
    "Ship small changes and review them carefully.",
    "Logs should say what failed and why.",
    "An API contract is a promise to every client.",
    "Measure latency before you tune the query.",
    "Feature flags let you ship without a big release.",
    "A null check belongs next to the data it guards.",
    "Retries need a limit and a backoff.",
    "The database is not a message queue.",
    "Write the test before you trust the fix.",
    "Secrets belong in a vault, not in source control.",
    "A timeout is part of the interface.",
    "Deploy the same artifact you tested.",
    "Schema changes need a rollback plan.",
    "Pagination keeps a large list usable.",
    "Authentication proves who you are.",
    "Authorization decides what you may do."
  ];

  function nextTypingSentence(current) {
    var pick = current;
    while (pick === current) {
      pick = typingSentences[Math.floor(Math.random() * typingSentences.length)];
    }
    return pick;
  }

  function mountTyping(stage) {
    var sentence = nextTypingSentence("");
    var started = 0;

    var help = el("p", "arcade-help", "Type this sentence.");
    var view = el("p", "type-view");
    var input = el("textarea", "type-input");
    input.rows = 3;
    input.setAttribute("aria-label", "Typing test");
    input.setAttribute("spellcheck", "false");
    input.setAttribute("autocapitalize", "off");
    input.setAttribute("autocorrect", "off");
    var stats = el("p", "arcade-score", "Type the sentence to begin.");
    stats.setAttribute("aria-live", "polite");
    var restart = el("button", "arcade-restart", "Restart");
    restart.type = "button";

    stage.appendChild(help);
    stage.appendChild(view);
    stage.appendChild(input);
    stage.appendChild(stats);
    stage.appendChild(restart);

    function paint() {
      var value = input.value;
      view.textContent = "";
      var index;
      var total = Math.max(sentence.length, value.length);
      for (index = 0; index < total; index += 1) {
        var expected = index < sentence.length ? sentence.charAt(index) : "";
        var typed = index < value.length ? value.charAt(index) : "";
        var span = el("span", "", expected || typed);
        if (typed && expected && typed === expected) span.className = "good";
        else if (typed) span.className = "bad";
        else if (index === value.length) span.className = "caret";
        view.appendChild(span);
      }
    }

    function update() {
      var value = input.value;
      if (value && !started) started = Date.now();
      var correct = 0;
      var index;
      for (index = 0; index < value.length && index < sentence.length; index += 1) {
        if (value.charAt(index) === sentence.charAt(index)) correct += 1;
      }
      var minutes = started ? (Date.now() - started) / 60000 : 0;
      var wpm = minutes > 0 ? Math.round((correct / 5) / minutes) : 0;
      var accuracy = value.length ? Math.round((100 * correct) / value.length) : 100;
      if (value === sentence) {
        stats.textContent = wpm + " words per minute · " + accuracy + "% accurate.";
      } else if (!value) {
        stats.textContent = "Type the sentence to begin.";
      } else {
        stats.textContent = wpm + " words per minute · " + accuracy + "% accurate so far.";
      }
      paint();
    }

    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") event.preventDefault();
    });
    input.addEventListener("input", update);
    restart.addEventListener("click", function () {
      sentence = nextTypingSentence(sentence);
      input.value = "";
      started = 0;
      update();
      input.focus();
    });

    paint();
    return function destroy() {};
  }

  window.mountArcade = function (parent) {
    var destroyGame = null;
    var box = el("div", "arcade");
    var heading = el("h2", "", "Arcade");
    var intro = el("p", "arcade-help", "Small games to test your skills.");
    var switches = el("div", "arcade-switch");
    var snakeButton = el("button", "", "Snake");
    var typingButton = el("button", "", "Typing test");
    snakeButton.type = "button";
    typingButton.type = "button";
    var stage = el("div", "arcade-stage");

    switches.appendChild(snakeButton);
    switches.appendChild(typingButton);
    box.appendChild(heading);
    box.appendChild(intro);
    box.appendChild(switches);
    box.appendChild(stage);
    parent.appendChild(box);

    function select(name) {
      if (destroyGame) destroyGame();
      stage.textContent = "";
      snakeButton.setAttribute("aria-pressed", name === "snake" ? "true" : "false");
      typingButton.setAttribute("aria-pressed", name === "typing" ? "true" : "false");
      destroyGame = name === "typing" ? mountTyping(stage) : mountSnake(stage);
    }

    snakeButton.addEventListener("click", function () {
      if (snakeButton.getAttribute("aria-pressed") === "true") return;
      select("snake");
    });
    typingButton.addEventListener("click", function () {
      if (typingButton.getAttribute("aria-pressed") === "true") return;
      select("typing");
    });

    select("snake");

    return function destroy() {
      if (destroyGame) destroyGame();
    };
  };
})();
