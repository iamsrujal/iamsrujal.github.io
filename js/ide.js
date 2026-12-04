(function () {
  var HINT = "srujal-hint";

  function svg(markup) {
    var holder = document.createElement("span");
    holder.innerHTML = markup;
    return holder.firstChild;
  }

  function icon(paths, size) {
    return svg(
      '<svg viewBox="0 0 24 24" aria-hidden="true" width="' + (size || 22) + '" height="' + (size || 22) +
      '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + paths + "</svg>"
    );
  }

  var paths = {
    files: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
    git: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 8.5v7M18 10.5c0 4-6 3-11 6"/>',
    ext: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    terminal: '<path d="M4 17l5-5-5-5"/><path d="M12 19h8"/>',
    arcade: '<rect x="3" y="7" width="18" height="12" rx="3"/><path d="M8 13h4M10 11v4M16 12h.01M18 14h.01"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    chevron: '<path d="M6 15l6-6 6 6"/>',
    readme: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13l-2 2 2 2M15 13l2 2-2 2"/>',
    work: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    education: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/>',
    skills: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
    projects: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
  };

  function fileIcon(file, size) {
    var node = icon(paths[file.kind] || paths.files, size || 16);
    node.classList.add("fi", "fi-" + file.kind);
    return node;
  }

  function mdLine(tag, className, marker, text) {
    var node = window.el(tag, className);
    node.appendChild(window.el("span", "md-mark", marker + " "));
    node.appendChild(document.createTextNode(text));
    return node;
  }

  function docHead(file) {
    var head = window.el("div", "doc-head");
    head.appendChild(fileIcon(file, 22));
    head.appendChild(window.el("p", "doc-title", file.name));
    return head;
  }

  function renderDocument(file, editor) {
    var data = window.PORTFOLIO;
    var el = window.el;
    var link = window.portfolioLink;
    var doc = el("article", "doc");
    doc.appendChild(docHead(file));

    if (file.kind === "readme") {
      doc.appendChild(mdLine("h2", "doc-md1", "#", data.name));
      doc.appendChild(mdLine("p", "doc-md2", "##", data.role));
      var fence = el("div", "doc-fence");
      fence.appendChild(el("p", "fence-mark", "```markdown"));
      fence.appendChild(el("p", "", data.tagline));
      data.about.forEach(function (paragraph) {
        fence.appendChild(el("p", "", paragraph));
      });
      fence.appendChild(el("p", "fence-mark", "```"));
      doc.appendChild(fence);

      var grid = el("div", "doc-grid");
      data.highlights.forEach(function (item) {
        var card = el("div", "info-card");
        card.appendChild(el("h3", "", item.label));
        card.appendChild(el("p", "info-value", item.value));
        card.appendChild(el("p", "info-sub", item.sub));
        grid.appendChild(card);
      });
      doc.appendChild(grid);

      var facts = el("ul", "doc-list");
      data.facts.forEach(function (fact) {
        facts.appendChild(el("li", "", fact));
      });
      doc.appendChild(facts);
    }

    if (file.kind === "work") {
      doc.appendChild(mdLine("h2", "doc-md1", "//", data.workTitle));
      doc.appendChild(el("p", "doc-lead", data.workLead));
      data.jobs.forEach(function (job) {
        var card = el("article", "doc-card");
        card.appendChild(el("h3", "", job.title));
        card.appendChild(el("p", "doc-when", job.where));
        if (job.text) card.appendChild(el("p", "", job.text));
        if (job.href) card.appendChild(link(job.href, job.label, "doc-link"));
        doc.appendChild(card);
      });
    }

    if (file.kind === "education") {
      doc.appendChild(mdLine("h2", "doc-md1", "#", data.educationTitle));
      doc.appendChild(el("p", "doc-lead", data.educationLead));
      data.education.forEach(function (item) {
        var card = el("article", "doc-card");
        card.appendChild(el("h3", "", item.title));
        card.appendChild(el("p", "doc-when", item.where));
        doc.appendChild(card);
      });
    }

    if (file.kind === "skills") {
      doc.appendChild(mdLine("h2", "doc-md1", "//", data.skillsTitle));
      data.skills.forEach(function (skill) {
        var card = el("article", "doc-card");
        card.appendChild(el("h3", "", skill.name));
        card.appendChild(el("p", "", skill.text));
        doc.appendChild(card);
      });
    }

    if (file.kind === "projects") {
      doc.appendChild(mdLine("h2", "doc-md1", "#", data.projectsTitle));
      doc.appendChild(el("p", "doc-lead", data.projectsLead));
      data.projects.forEach(function (project) {
        var card = el("article", "doc-card");
        card.appendChild(el("h3", "", project.title));
        card.appendChild(el("p", "", project.text));
        if (project.links) {
          var actions = el("div", "doc-actions");
          project.links.forEach(function (item) {
            actions.appendChild(link(item.href, item.label, "doc-link"));
          });
          card.appendChild(actions);
        }
        doc.appendChild(card);
      });
    }

    if (file.kind === "contact") {
      doc.appendChild(mdLine("h2", "doc-md1", "#", data.contactTitle));
      doc.appendChild(el("p", "doc-lead", data.contactLead));
      var contactActions = el("div", "doc-actions");
      data.links.forEach(function (item) {
        contactActions.appendChild(window.portfolioContact(item, "doc-link"));
      });
      doc.appendChild(contactActions);
    }

    editor.appendChild(doc);
  }

  function read(key) {
    try {
      return sessionStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function write(key, value) {
    try {
      sessionStorage.setItem(key, value);
    } catch (error) {
      return;
    }
  }

  window.renderIde = function (root, go) {
    var data = window.PORTFOLIO;
    var el = window.el;
    var files = data.files;
    var ui = data.ui.ide;
    var brand = data.ui.brand;
    var active = files[0].name;
    var mode = "edit";
    var sideView = "files";
    var panelOpen = false;
    var panelTab = "problems";
    var arcadeDestroy = null;
    var hintTimer = null;
    var narrow = window.matchMedia("(max-width: 800px)");

    root.className = "ide";

    function fileByName(name) {
      var found = files[0];
      files.forEach(function (file) {
        if (file.name === name) found = file;
      });
      return found;
    }

    function toolButton(label, pathMarkup, extra) {
      var button = el("button", "ide-btn" + (extra ? " " + extra : ""));
      button.type = "button";
      button.title = label;
      button.setAttribute("aria-label", label);
      button.appendChild(icon(pathMarkup));
      return button;
    }

    var activity = el("div", "ide-activity");
    activity.setAttribute("role", "toolbar");
    activity.setAttribute("aria-label", "Editor tools");

    var sideButtons = {
      files: toolButton("Explorer", paths.files),
      git: toolButton("Source Control", paths.git),
      ext: toolButton("Extensions", paths.ext)
    };
    var terminalButton = toolButton("Terminal", paths.terminal);
    var arcadeButton = toolButton("Arcade", paths.arcade);
    var profileButton = toolButton("Profile", paths.user, "ide-btn-end");
    var settingsButton = toolButton("Settings", paths.settings);
    sideButtons.profile = profileButton;
    sideButtons.settings = settingsButton;

    activity.appendChild(sideButtons.files);
    activity.appendChild(sideButtons.git);
    activity.appendChild(sideButtons.ext);
    activity.appendChild(terminalButton);
    activity.appendChild(arcadeButton);
    activity.appendChild(profileButton);
    activity.appendChild(settingsButton);

    var side = el("aside", "ide-side");
    var sideHead = el("div", "ide-side-head");
    var lights = el("div", "lights");
    lights.setAttribute("aria-hidden", "true");
    ["red", "yellow", "green"].forEach(function (color) {
      lights.appendChild(el("span", "dot dot-" + color));
    });
    lights.appendChild(el("span", "lights-title", data.ui.brand.workspace));
    sideHead.appendChild(lights);
    var whoami = el("p", "whoami");
    whoami.appendChild(el("span", "prompt", "$ "));
    whoami.appendChild(document.createTextNode("whoami"));
    sideHead.appendChild(whoami);
    sideHead.appendChild(el("p", "whoami-out", data.name.toLowerCase().replace(" ", "-") + " - " + data.role));
    var sideBody = el("div", "ide-side-body");
    side.appendChild(sideHead);
    side.appendChild(sideBody);

    var main = el("div", "ide-main");
    var crumb = el("p", "ide-crumb", "");
    var tabsRow = el("div", "ide-tabs-row");
    var tabs = el("div", "ide-tabs");
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Open files");
    var tabButtons = files.map(function (file) {
      var tab = el("button", "ide-tab");
      tab.type = "button";
      tab.setAttribute("role", "tab");
      tab.appendChild(fileIcon(file, 14));
      tab.appendChild(document.createTextNode(file.name));
      tab.addEventListener("click", function () {
        openFile(file.name);
      });
      tabs.appendChild(tab);
      return tab;
    });
    var classicTab = el("button", "ide-classic-btn");
    classicTab.type = "button";
    classicTab.appendChild(icon(paths.globe, 14));
    classicTab.appendChild(document.createTextNode(ui.classicButton));
    classicTab.addEventListener("click", function () {
      go("classic");
    });
    tabsRow.appendChild(tabs);
    tabsRow.appendChild(window.createModeSwitch());
    tabsRow.appendChild(classicTab);

    var editor = el("div", "ide-editor");

    var panel = el("div", "ide-panel");
    var panelBar = el("div", "ide-panel-bar");
    var problemsTab = el("button", "ide-panel-tab");
    problemsTab.type = "button";
    var terminalTab = el("button", "ide-panel-tab", "TERMINAL");
    terminalTab.type = "button";
    var panelToggle = el("button", "ide-panel-toggle");
    panelToggle.type = "button";
    panelToggle.setAttribute("aria-label", "Toggle panel");
    panelToggle.appendChild(icon(paths.chevron, 16));
    panelBar.appendChild(problemsTab);
    panelBar.appendChild(terminalTab);
    panelBar.appendChild(panelToggle);

    var problems = ui.problems.map(function (item) {
      return {
        kind: item.kind,
        text: item.text,
        src: item.src,
        run: function () {
          if (item.go === "classic") go("classic");
          else openFile(item.go);
        }
      };
    });
    problemsTab.appendChild(document.createTextNode("PROBLEMS "));
    problemsTab.appendChild(el("span", "badge", String(problems.length)));

    var panelBody = el("div", "ide-panel-body");
    var problemList = el("ul", "problem-list");
    problems.forEach(function (problem) {
      var item = el("li", "");
      var button = el("button", "problem problem-" + problem.kind);
      button.type = "button";
      button.appendChild(el("span", "problem-icon", problem.kind === "warn" ? "!" : "i"));
      button.appendChild(el("span", "problem-text", problem.text));
      button.appendChild(el("span", "problem-src", problem.src));
      button.addEventListener("click", problem.run);
      item.appendChild(button);
      problemList.appendChild(item);
    });
    var terminalPanel = el("div", "term-wrap");
    terminalPanel.hidden = true;
    panelBody.appendChild(problemList);
    panelBody.appendChild(terminalPanel);
    panel.appendChild(panelBar);
    panel.appendChild(panelBody);

    var terminal = window.createTerminal(terminalPanel, {
      go: go,
      openFile: openFile
    });
    var palette = window.createPalette({
      run: function (id) {
        panelTab = "terminal";
        panelOpen = true;
        paintPanel();
        terminal.run(id);
      }
    });

    main.appendChild(crumb);
    main.appendChild(tabsRow);
    main.appendChild(editor);
    main.appendChild(panel);

    var status = el("footer", "ide-status");
    function statusItem(text, className) {
      var node = el("span", "ide-status-item" + (className ? " " + className : ""), text);
      return node;
    }
    function statusButton(text, handler) {
      var button = el("button", "ide-status-btn", text);
      button.type = "button";
      button.addEventListener("click", handler);
      return button;
    }
    status.appendChild(statusItem("\u2387 " + brand.branch));
    var avail = el("span", "ide-status-item");
    avail.appendChild(el("span", "avail-dot"));
    avail.appendChild(document.createTextNode(data.availability));
    status.appendChild(avail);
    status.appendChild(statusItem("0 errors \u00b7 0 warnings", "ide-hide-narrow"));
    status.appendChild(el("span", "ide-status-gap"));
    status.appendChild(statusButton("Ctrl+Shift+P", function () {
      palette.open();
    }));
    status.appendChild(statusButton("Classic view", function () {
      go("classic");
    }));
    status.appendChild(statusItem("Ln 1, Col 1", "ide-hide-narrow"));
    status.appendChild(statusItem("Spaces: 2", "ide-hide-narrow"));
    status.appendChild(statusItem("UTF-8", "ide-hide-narrow"));
    var lang = el("span", "ide-status-item", files[0].lang);
    status.appendChild(lang);

    root.appendChild(activity);
    root.appendChild(side);
    root.appendChild(main);
    root.appendChild(status);

    function paintPanel() {
      panel.classList.toggle("is-open", panelOpen);
      problemsTab.setAttribute("aria-pressed", panelOpen && panelTab === "problems" ? "true" : "false");
      terminalTab.setAttribute("aria-pressed", panelOpen && panelTab === "terminal" ? "true" : "false");
      terminalButton.setAttribute("aria-pressed", panelOpen && panelTab === "terminal" ? "true" : "false");
      problemList.hidden = panelTab !== "problems";
      terminalPanel.hidden = panelTab !== "terminal";
      panelToggle.classList.toggle("is-open", panelOpen);
      panelToggle.setAttribute("aria-expanded", panelOpen ? "true" : "false");
      if (panelOpen && panelTab === "terminal") terminal.focus();
    }

    function chooseTab(name) {
      if (panelOpen && panelTab === name) panelOpen = false;
      else {
        panelOpen = true;
        panelTab = name;
      }
      paintPanel();
    }

    function sideButtonList(items) {
      var list = el("div", "side-list");
      items.forEach(function (item) {
        var button = el("button", "side-item");
        button.type = "button";
        if (item.node) button.appendChild(item.node);
        var label = el("span", "side-item-text");
        label.appendChild(el("span", "side-item-title", item.title));
        if (item.sub) label.appendChild(el("span", "side-item-sub", item.sub));
        button.appendChild(label);
        if (item.current) button.setAttribute("aria-current", "true");
        button.addEventListener("click", item.run);
        list.appendChild(button);
      });
      return list;
    }

    function paintSide() {
      Object.keys(sideButtons).forEach(function (name) {
        sideButtons[name].setAttribute("aria-pressed", sideView === name ? "true" : "false");
      });
      sideBody.textContent = "";

      if (sideView === "files") {
        sideBody.appendChild(el("p", "ide-side-label", "Explorer"));
        var folder = el("p", "ide-folder");
        folder.appendChild(icon(paths.folder, 16));
        folder.appendChild(document.createTextNode(brand.folder + "/"));
        sideBody.appendChild(folder);
        var list = el("div", "file-list");
        files.forEach(function (file) {
          var button = el("button", "ide-file");
          button.type = "button";
          button.appendChild(fileIcon(file, 16));
          var dot = file.name.lastIndexOf(".");
          var fileName = el("span", "file-name", file.name.slice(0, dot));
          fileName.appendChild(el("span", "file-ext", file.name.slice(dot)));
          button.appendChild(fileName);
          button.setAttribute("aria-current", mode === "edit" && file.name === active ? "true" : "false");
          button.addEventListener("click", function () {
            openFile(file.name);
          });
          list.appendChild(button);
        });
        sideBody.appendChild(list);

        var git = el("div", "git-card");
        var cmd = el("p", "");
        cmd.appendChild(el("span", "prompt", "$ "));
        cmd.appendChild(document.createTextNode("git status"));
        git.appendChild(cmd);
        var branch = el("p", "");
        branch.appendChild(document.createTextNode("On branch "));
        branch.appendChild(el("span", "git-branch", brand.branch));
        git.appendChild(branch);
        var modified = el("p", "");
        modified.appendChild(document.createTextNode("Modified: "));
        modified.appendChild(el("span", "git-file", active));
        git.appendChild(modified);
        sideBody.appendChild(git);

        var site = el("button", "side-cd");
        site.type = "button";
        site.appendChild(el("span", "prompt", ">_ "));
        site.appendChild(document.createTextNode("cd ../main-site"));
        site.addEventListener("click", function () {
          go("classic");
        });
        sideBody.appendChild(site);
      }

      if (sideView === "git") {
        sideBody.appendChild(el("p", "ide-side-label", "Source Control"));
        sideBody.appendChild(el("p", "side-note", "History on branch main"));
        var commits = data.jobs.map(function (job) {
          return {
            title: job.title,
            sub: job.where,
            node: el("span", "commit-dot"),
            run: function () {
              openFile("experience.json");
            }
          };
        }).concat(data.education.map(function (item) {
          return {
            title: item.title,
            sub: item.where,
            node: el("span", "commit-dot commit-dot-study"),
            run: function () {
              openFile("education.md");
            }
          };
        }));
        sideBody.appendChild(sideButtonList(commits));
      }

      if (sideView === "ext") {
        sideBody.appendChild(el("p", "ide-side-label", "Extensions"));
        sideBody.appendChild(el("p", "side-note", "Installed"));
        sideBody.appendChild(sideButtonList(data.skills.map(function (skill) {
          return {
            title: skill.name,
            sub: skill.text.split(". ")[0].replace(/\.$/, ""),
            node: icon(paths.ext, 16),
            run: function () {
              openFile("skills.js");
            }
          };
        })));
      }

      if (sideView === "profile") {
        sideBody.appendChild(el("p", "ide-side-label", "Profile"));
        sideBody.appendChild(el("p", "side-note", data.name + " \u00b7 " + data.place + ", " + data.country));
        var links = el("div", "side-list");
        data.links.forEach(function (item) {
          links.appendChild(window.portfolioContact(item, "side-item side-link"));
        });
        sideBody.appendChild(links);
      }

      if (sideView === "settings") {
        sideBody.appendChild(el("p", "ide-side-label", "Settings"));
        sideBody.appendChild(el("p", "side-note", "Color theme"));
        var themeNames = window.PORTFOLIO_THEMES.filter(function (name) {
          return name !== "ultimate" || window.isWideScreen();
        });
        var themes = themeNames.map(function (name) {
          return {
            title: name === "ultimate" ? "Ultimate dark" : name.charAt(0).toUpperCase() + name.slice(1),
            sub: name === "ultimate" ? "Black screen, lit by your cursor" : "",
            run: function () {
              window.setTheme(name);
            }
          };
        });
        var themeList = sideButtonList(themes);
        Array.prototype.forEach.call(themeList.children, function (button, index) {
          button.setAttribute("aria-pressed", themeNames[index] === window.getTheme() ? "true" : "false");
        });
        sideBody.appendChild(themeList);
        sideBody.appendChild(el("p", "side-note", "Tools"));
        sideBody.appendChild(sideButtonList([{
          title: "Command palette",
          sub: "Ctrl+Shift+P",
          run: function () {
            palette.open();
          }
        }]));
      }
    }

    function paintEditor() {
      var file = fileByName(active);
      arcadeButton.setAttribute("aria-pressed", mode === "arcade" ? "true" : "false");
      if (arcadeDestroy) {
        arcadeDestroy();
        arcadeDestroy = null;
      }
      editor.textContent = "";
      if (mode === "arcade") {
        tabsRow.hidden = true;
        crumb.hidden = true;
        lang.textContent = "Arcade";
        arcadeDestroy = window.mountArcade(editor);
        paintSide();
        return;
      }
      tabsRow.hidden = false;
      crumb.hidden = false;
      crumb.textContent = brand.folder + " > " + file.name;
      lang.textContent = file.lang;
      tabButtons.forEach(function (tab, index) {
        tab.setAttribute("aria-selected", files[index].name === active ? "true" : "false");
      });
      renderDocument(file, editor);
      editor.scrollTop = 0;
      paintSide();
    }

    function openFile(name) {
      var changed = mode !== "edit" || active !== name;
      active = name;
      mode = "edit";
      root.classList.remove("is-files-open");
      if (changed) paintEditor();
    }

    function showSide(name) {
      if (narrow.matches) {
        var same = sideView === name && root.classList.contains("is-files-open");
        sideView = name;
        root.classList.toggle("is-files-open", !same);
      } else {
        sideView = name;
      }
      if (name === "files" && mode === "arcade") {
        mode = "edit";
        paintEditor();
        return;
      }
      paintSide();
    }

    Object.keys(sideButtons).forEach(function (name) {
      sideButtons[name].addEventListener("click", function () {
        showSide(name);
      });
    });
    terminalButton.addEventListener("click", function () {
      chooseTab("terminal");
    });
    arcadeButton.addEventListener("click", function () {
      if (mode === "arcade") return;
      mode = "arcade";
      root.classList.remove("is-files-open");
      paintEditor();
    });
    problemsTab.addEventListener("click", function () {
      chooseTab("problems");
    });
    terminalTab.addEventListener("click", function () {
      chooseTab("terminal");
    });
    panelToggle.addEventListener("click", function () {
      panelOpen = !panelOpen;
      paintPanel();
    });
    editor.addEventListener("click", function () {
      if (narrow.matches) root.classList.remove("is-files-open");
    });

    function onKey(event) {
      var key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && key === "p") {
        event.preventDefault();
        palette.open();
      } else if (key === "escape" && palette.isOpen()) {
        palette.close();
      }
    }
    document.addEventListener("keydown", onKey);

    function onThemeChange() {
      if (sideView === "settings") paintSide();
    }
    document.addEventListener("themechange", onThemeChange);

    var toast = null;
    function showHint() {
      if (read(HINT)) return;
      write(HINT, "1");
      toast = el("div", "toast");
      toast.setAttribute("role", "region");
      toast.setAttribute("aria-label", "Classic site suggestion");
      var head = el("p", "toast-title");
      head.appendChild(icon(paths.globe, 16));
      head.appendChild(document.createTextNode(ui.toast.title));
      toast.appendChild(head);
      toast.appendChild(el("p", "toast-text", ui.toast.text));
      var actions = el("div", "toast-actions");
      var dismiss = el("button", "toast-btn", ui.toast.dismiss);
      dismiss.type = "button";
      dismiss.addEventListener("click", function () {
        toast.remove();
      });
      var open = el("button", "toast-btn toast-btn-solid", ui.toast.open);
      open.type = "button";
      open.addEventListener("click", function () {
        go("classic");
      });
      actions.appendChild(dismiss);
      actions.appendChild(open);
      toast.appendChild(actions);
      root.appendChild(toast);
    }
    hintTimer = setTimeout(showHint, 1500);

    paintPanel();
    paintEditor();

    return function destroy() {
      clearTimeout(hintTimer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("themechange", onThemeChange);
      if (arcadeDestroy) arcadeDestroy();
      palette.destroy();
    };
  };
})();
