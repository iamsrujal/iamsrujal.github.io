(function () {
  var el = function () {
    return window.el.apply(null, arguments);
  };

  window.PORTFOLIO_COMMANDS = [
    { id: "help", hint: "List commands" },
    { id: "whoami", hint: "Name and role", file: "README.md" },
    { id: "about", hint: "A short introduction", file: "README.md" },
    { id: "work", hint: "Where I have worked", file: "experience.json" },
    { id: "study", hint: "Where I have studied", file: "education.md" },
    { id: "projects", hint: "Things I have made", file: "projects.md" },
    { id: "skills", hint: "What I am good at", file: "skills.js" },
    { id: "contact", hint: "How to reach me", file: "contact.md" },
    { id: "clear", hint: "Clear the terminal" },
    { id: "classic", hint: "Open the classic site" }
  ];

  function pad(text, width) {
    var line = text;
    while (line.length < width) line += " ";
    return line;
  }

  function commandLines(id) {
    var data = window.PORTFOLIO;
    if (id === "help") {
      return window.PORTFOLIO_COMMANDS.map(function (command) {
        return pad(command.id, 10) + command.hint;
      });
    }
    if (id === "whoami") {
      return [data.name + " - " + data.role, data.place + ", " + data.country];
    }
    if (id === "about") {
      return [data.tagline, ""].concat(data.about).concat([""]).concat(data.facts);
    }
    if (id === "work") {
      var work = [data.workLead, ""];
      data.jobs.forEach(function (job) {
        work.push(job.title, job.where);
        if (job.text) work.push(job.text);
        if (job.href) work.push(job.href);
        work.push("");
      });
      return work;
    }
    if (id === "study") {
      var study = [data.educationLead, ""];
      data.education.forEach(function (item) {
        study.push(item.title, item.where, "");
      });
      return study;
    }
    if (id === "projects") {
      var projects = [data.projectsLead, ""];
      data.projects.forEach(function (project) {
        projects.push(project.title, project.text);
        (project.links || []).forEach(function (item) {
          projects.push(item.label + "  " + item.href);
        });
        projects.push("");
      });
      return projects;
    }
    if (id === "skills") {
      return data.skills.map(function (skill) {
        return skill.name + " - " + skill.text;
      });
    }
    if (id === "contact") {
      var contact = [data.contactLead, ""];
      data.links.forEach(function (item) {
        contact.push(item.label, item.protect ? "(click the " + item.label + " button in contact.md to reveal)" : item.href, "");
      });
      return contact;
    }
    return null;
  }

  window.portfolioCommand = function (id) {
    var command = null;
    window.PORTFOLIO_COMMANDS.forEach(function (item) {
      if (item.id === id) command = item;
    });
    if (!command || id === "clear" || id === "classic") return null;
    return { lines: commandLines(id), file: command.file || "" };
  };

  window.createTerminal = function (container, api) {
    var log = el("div", "term-log");
    log.setAttribute("role", "log");
    log.setAttribute("aria-live", "polite");

    var chips = el("div", "term-chips");
    window.PORTFOLIO_COMMANDS.forEach(function (command) {
      var chip = el("button", "term-chip", command.id);
      chip.type = "button";
      chip.addEventListener("click", function () {
        run(command.id);
      });
      chips.appendChild(chip);
    });

    var form = el("form", "term-form");
    form.appendChild(el("span", "term-prompt", window.PORTFOLIO.prompt));
    var input = el("input", "term-input");
    input.setAttribute("aria-label", "Terminal command");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");
    input.placeholder = "type a command";
    form.appendChild(input);

    container.appendChild(chips);
    container.appendChild(log);
    container.appendChild(form);

    function scroll() {
      log.scrollTop = log.scrollHeight;
    }

    function write(lines) {
      lines.forEach(function (line) {
        log.appendChild(el("p", "term-line", line));
      });
      scroll();
    }

    function run(raw) {
      var id = String(raw || "").trim().toLowerCase();
      if (!id) return;
      if (id === "clear") {
        log.textContent = "";
        return;
      }
      var echo = el("p", "term-line term-cmd", window.PORTFOLIO.prompt + " " + id);
      log.appendChild(echo);
      scroll();
      if (id === "classic") {
        api.go("classic");
        return;
      }
      var result = window.portfolioCommand(id);
      if (!result) {
        write(["No such command. Type help."]);
        return;
      }
      write(result.lines);
      if (result.file) api.openFile(result.file);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      run(input.value);
      input.value = "";
    });

    write(["Type help to see commands."]);

    return {
      run: run,
      focus: function () {
        input.focus();
      }
    };
  };
})();
