(function () {
  var CIRCLE =
    '<svg class="cl-circle" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">' +
    '<path pathLength="1" d="M20 58 C 10 24, 96 6, 168 8 C 248 10, 296 30, 288 56 C 280 86, 196 96, 136 93 C 66 90, 4 78, 16 46 C 24 28, 60 18, 96 14" />' +
    "</svg>";

  window.renderClassic = function (root, go) {
    var data = window.PORTFOLIO;
    var el = window.el;
    var link = window.portfolioLink;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var observer = null;

    root.className = "classic";

    function scrollTo(id) {
      var target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }

    var text = data.ui.classic;
    var sections = ["home", "services", "work", "experience", "skills", "writing", "contact"].filter(function (id) {
      return id !== "writing" || data.writing.length;
    }).map(function (id) {
      return [id, text.nav[id]];
    });
    function label(id) {
      return text.nav[id];
    }

    var header = el("header", "cl-nav");
    var bar = el("div", "cl-nav-in");
    var brand = el("button", "cl-brand");
    brand.type = "button";
    var logo = el("span", "cl-logo", data.initials);
    logo.setAttribute("aria-hidden", "true");
    brand.appendChild(logo);
    brand.appendChild(el("span", "cl-brand-name", data.name));
    brand.addEventListener("click", function () {
      scrollTo("home");
    });
    var nav = el("nav", "cl-links");
    nav.setAttribute("aria-label", "Sections");
    var navButtons = {};
    sections.forEach(function (item) {
      var button = el("button", "cl-link", item[1]);
      button.type = "button";
      button.addEventListener("click", function () {
        scrollTo(item[0]);
      });
      navButtons[item[0]] = button;
      nav.appendChild(button);
    });
    var ide = el("button", "cl-ide", text.openIde);
    ide.type = "button";
    ide.addEventListener("click", function () {
      go("ide");
    });
    bar.appendChild(brand);
    bar.appendChild(nav);
    bar.appendChild(window.createModeSwitch());
    bar.appendChild(ide);
    header.appendChild(bar);
    root.appendChild(header);

    var page = el("main", "cl-main");

    var hero = el("section", "cl-hero");
    hero.id = "home";
    var heroIn = el("div", "cl-wrap cl-hero-in");
    var pill = el("p", "cl-pill");
    pill.appendChild(el("span", "cl-dot"));
    pill.appendChild(document.createTextNode(data.availability + " \u00b7 " + data.place + ", " + data.country));
    heroIn.appendChild(pill);

    var title = el("h1", "cl-title");
    data.heroLines.forEach(function (line) {
      title.appendChild(el("span", "cl-line", line));
    });
    var circled = el("span", "cl-circled");
    circled.appendChild(el("span", "cl-circled-text", data.heroCircle));
    circled.appendChild(window.el("span", "cl-circle-wrap")).innerHTML = CIRCLE;
    title.appendChild(circled);
    heroIn.appendChild(title);

    heroIn.appendChild(el("p", "cl-intro", data.intro));

    var heroActions = el("div", "cl-actions");
    var viewWork = el("button", "cl-btn cl-btn-solid", text.viewProjects);
    viewWork.type = "button";
    viewWork.addEventListener("click", function () {
      scrollTo("work");
    });
    var sayHello = el("button", "cl-btn", text.contactMe);
    sayHello.type = "button";
    sayHello.addEventListener("click", function () {
      scrollTo("contact");
    });
    heroActions.appendChild(viewWork);
    heroActions.appendChild(sayHello);
    heroIn.appendChild(heroActions);

    var note = el("button", "cl-note", text.ideNote);
    note.type = "button";
    note.addEventListener("click", function () {
      go("ide");
    });
    heroIn.appendChild(note);

    var stats = el("dl", "cl-stats");
    [
      [text.stats.currently, data.current.title + ", " + data.current.company],
      [text.stats.experience, data.highlights[1].value],
      [text.stats.basedIn, data.place + ", " + data.country]
    ].forEach(function (item) {
      var stat = el("div", "cl-stat");
      stat.appendChild(el("dt", "", item[0]));
      stat.appendChild(el("dd", "", item[1]));
      stats.appendChild(stat);
    });
    heroIn.appendChild(stats);
    hero.appendChild(heroIn);
    page.appendChild(hero);

    function section(id, eyebrow, heading, lead) {
      var block = el("section", "cl-section");
      block.id = id;
      var inner = el("div", "cl-wrap");
      inner.appendChild(el("p", "cl-eyebrow", eyebrow));
      inner.appendChild(el("h2", "cl-h2", heading));
      if (lead) inner.appendChild(el("p", "cl-lead", lead));
      block.appendChild(inner);
      page.appendChild(block);
      return inner;
    }

    var services = section("services", label("services"), data.skillsTitle, data.workLead);
    var serviceGrid = el("div", "cl-grid cl-grid-3");
    data.skills.forEach(function (skill, index) {
      var card = el("article", "cl-card");
      card.appendChild(el("span", "cl-num", String(index + 1).padStart(2, "0")));
      card.appendChild(el("h3", "", skill.name));
      card.appendChild(el("p", "", skill.text));
      serviceGrid.appendChild(card);
    });
    services.appendChild(serviceGrid);

    var work = section("work", label("work"), data.projectsTitle, data.projectsLead);
    var projectGrid = el("div", "cl-grid cl-grid-2");
    data.projects.forEach(function (project) {
      var card = el("article", "cl-card cl-card-lift");
      card.appendChild(el("h3", "", project.title));
      card.appendChild(el("p", "", project.text));
      if (project.links) {
        var actions = el("div", "cl-tags");
        project.links.forEach(function (item) {
          actions.appendChild(link(item.href, item.label, "cl-tag cl-tag-link"));
        });
        card.appendChild(actions);
      }
      projectGrid.appendChild(card);
    });
    work.appendChild(projectGrid);

    var experience = section("experience", label("experience"), data.workTitle, null);
    var timeline = el("ol", "cl-timeline");
    data.jobs.forEach(function (job) {
      var item = el("li", "cl-time-item");
      item.appendChild(el("h3", "", job.title));
      item.appendChild(el("p", "cl-when", job.where));
      if (job.text) item.appendChild(el("p", "", job.text));
      if (job.href) item.appendChild(link(job.href, job.label, "cl-tag cl-tag-link"));
      timeline.appendChild(item);
    });
    experience.appendChild(timeline);
    experience.appendChild(el("h3", "cl-sub", data.educationTitle));
    var studyGrid = el("div", "cl-grid cl-grid-3");
    data.education.forEach(function (item) {
      var card = el("article", "cl-card");
      card.appendChild(el("h3", "", item.title));
      card.appendChild(el("p", "cl-when", item.where));
      studyGrid.appendChild(card);
    });
    experience.appendChild(studyGrid);

    var skills = section("skills", label("skills"), text.skillsTitle, null);
    var chips = el("ul", "cl-tags cl-stack");
    data.stack.forEach(function (name) {
      chips.appendChild(el("li", "cl-tag", name));
    });
    skills.appendChild(chips);

    if (data.writing.length) {
      var writing = section("writing", label("writing"), text.writingTitle, text.writingLead);
      var writeGrid = el("div", "cl-grid cl-grid-2");
      data.writing.forEach(function (post) {
        var card = el("article", "cl-card cl-card-lift");
        card.appendChild(el("h3", "", post.title));
        card.appendChild(link(post.href, text.readArticle, "cl-tag cl-tag-link"));
        writeGrid.appendChild(card);
      });
      writing.appendChild(writeGrid);
    }

    var contact = section("contact", label("contact"), text.contactTitle, data.contactLead);
    var contactCard = el("div", "cl-cta");
    var contactActions = el("div", "cl-actions");
    data.links.forEach(function (item, index) {
      contactActions.appendChild(window.portfolioContact(item, index === 0 ? "cl-btn cl-btn-accent" : "cl-btn cl-btn-dark"));
    });
    contactCard.appendChild(contactActions);
    contact.appendChild(contactCard);

    root.appendChild(page);

    var footer = el("footer", "cl-footer");
    footer.appendChild(el("p", "", "\u00a9 " + new Date().getFullYear() + " " + data.name + " \u00b7 " + data.place + ", " + data.country));
    root.appendChild(footer);

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          Object.keys(navButtons).forEach(function (id) {
            if (id === entry.target.id) navButtons[id].setAttribute("aria-current", "true");
            else navButtons[id].removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(function (item) {
        var target = document.getElementById(item[0]);
        if (target) observer.observe(target);
      });
    }

    return function destroy() {
      if (observer) observer.disconnect();
    };
  };
})();
