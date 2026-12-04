/* Builds window.PORTFOLIO from window.CV. */
(function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function link(href, label, className) {
    var anchor = el('a', className || 'action', label);
    anchor.href = href;
    if (href && href.indexOf('http') === 0) {
      anchor.target = '_blank';
      anchor.rel = 'noreferrer';
    }
    return anchor;
  }

  window.el = el;
  window.portfolioLink = link;

  var PROTECTED = { email: 'mailto:', phone: 'tel:' };
  var REVEAL_DELAY = 800;
  var loadedAt = Date.now();

  function decode(secret) {
    try {
      return atob(String(secret).split('').reverse().join(''));
    } catch (error) {
      return '';
    }
  }

  // Protected contact button: reveals link only after a real click.
  window.portfolioContact = function (item, className) {
    if (!item.protect) return link(item.href, item.label, className);
    var button = el('button', className || 'action', item.label);
    button.type = 'button';
    button.addEventListener('click', function (event) {
      if (!event.isTrusted || Date.now() - loadedAt < REVEAL_DELAY) return;
      var value = decode(item.secret);
      if (!value) return;
      var anchor = link(PROTECTED[item.protect] + value, value, className);
      button.replaceWith(anchor);
      anchor.focus();
    });
    return button;
  };

  var cv = window.CV;
  var ui = cv.ui;

  // IDE virtual files used by terminal and Problems list.
  var files = [
    { name: 'README.md', kind: 'readme', lang: 'Markdown' },
    { name: 'experience.json', kind: 'work', lang: 'JSON' },
    { name: 'education.md', kind: 'education', lang: 'Markdown' },
    { name: 'skills.js', kind: 'skills', lang: 'JavaScript' },
    { name: 'projects.md', kind: 'projects', lang: 'Markdown' },
    { name: 'contact.md', kind: 'contact', lang: 'Markdown' },
  ];

  function capital(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function lowerFirst(text) {
    return text.charAt(0).toLowerCase() + text.slice(1);
  }

  function joinList(items) {
    if (items.length < 2) return items.join('');
    return items.slice(0, -1).join(', ') + ', and ' + items[items.length - 1];
  }

  function unique(items) {
    return items.filter(function (item, index) {
      return items.indexOf(item) === index;
    });
  }

  function period(start, end) {
    return start + ' \u2013 ' + (end || 'now');
  }

  // "Apr 2021" -> month index; unknown values are ignored.
  var monthNames = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

  function monthIndex(text) {
    var parts = String(text).split(' ');
    var month = monthNames[parts[0]];
    var year = Number(parts[1]);
    if (month === undefined || !year) return null;
    return year * 12 + month;
  }

  // Total experience years; overlapping ranges count once.
  function experienceYears(jobs) {
    var today = new Date();
    var now = today.getFullYear() * 12 + today.getMonth();
    var ranges = jobs
      .map(function (job) {
        var start = monthIndex(job.start);
        var end = job.end ? monthIndex(job.end) : now;
        return start === null || end === null ? null : [start, end];
      })
      .filter(function (range) {
        return range && range[1] > range[0];
      })
      .sort(function (a, b) {
        return a[0] - b[0];
      });

    var total = 0;
    var open = null;
    ranges.forEach(function (range) {
      if (!open || range[0] > open[1]) {
        if (open) total += open[1] - open[0];
        open = [range[0], range[1]];
      } else if (range[1] > open[1]) {
        open[1] = range[1];
      }
    });
    if (open) total += open[1] - open[0];
    return Math.round(total / 12);
  }

  var current = cv.jobs[0];
  var firstName = cv.name.split(' ')[0];
  var years = experienceYears(cv.jobs);

  // Placeholder values used by cv.js text.
  var vars = {
    name: cv.name,
    firstName: firstName,
    handle: cv.handle,
    role: cv.role,
    place: cv.place,
    country: cv.country,
    countryFull: cv.countryFull,
    years: years,
    focus: cv.focus,
    availability: cv.availability,
    title: current.title,
    company: current.company,
    folder: ui.brand.folder,
    languagesList: joinList(cv.languages),
  };

  function blank(value) {
    return value == null || String(value).trim() === '';
  }

  // Blank profiles are skipped so unresolved placeholders are dropped.
  ['github', 'devto', 'linkedin', 'x'].forEach(function (key) {
    if (!blank(cv.profiles[key])) vars[key] = String(cv.profiles[key]).trim();
  });

  function fill(value) {
    if (typeof value === 'string') {
      return value.replace(/\{(\w+)\}/g, function (match, key) {
        return Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : match;
      });
    }
    if (Array.isArray(value)) return value.map(fill);
    if (value && typeof value === 'object') {
      var out = {};
      Object.keys(value).forEach(function (key) {
        out[key] = fill(value[key]);
      });
      return out;
    }
    return value;
  }

  function contactHref(key) {
    var value = cv.profiles[key];
    if (blank(value)) return '';
    return String(value).trim();
  }

  function usableHref(href) {
    return !!href && !/\{[a-zA-Z]+\}/.test(href);
  }

  function articleById(id) {
    var found = null;
    cv.articles.forEach(function (article) {
      if (article.id === id) found = article;
    });
    return found;
  }

  var projects = cv.projects.map(function (project) {
    if (!project.links) return project;
    return {
      title: project.title,
      text: project.text,
      links: project.links.map(function (item) {
        var article = item.article ? articleById(item.article) : null;
        return { label: item.label, href: article ? article.href : item.href };
      }),
    };
  });

  var portfolio = {
    name: cv.name,
    firstName: firstName,
    greeting: ui.greeting,
    role: cv.role,
    place: cv.place,
    country: cv.country,
    countryFull: cv.countryFull,
    initials: cv.name
      .split(' ')
      .map(function (word) {
        return word.charAt(0);
      })
      .join('')
      .toUpperCase(),
    availability: cv.availability,
    prompt: cv.handle + '@' + cv.place.toLowerCase() + ' $',
    siteDescription: cv.role + ' in ' + cv.place + ', ' + lowerFirst(cv.availability) + '. ' + years + ' years building ' + cv.focus + '.',
    current: { title: current.title, company: current.company, since: current.start },
    heroLines: cv.hero.lines,
    heroCircle: cv.hero.circle,
    highlights: [
      {
        label: ui.labels.currentRole,
        value: current.title,
        sub: current.company + ' \u00b7 ' + current.start + ' \u2013 Present',
      },
      { label: ui.labels.experience, value: years + ' ' + ui.labels.years, sub: capital(cv.focus) },
      { label: ui.labels.location, value: cv.place, sub: cv.countryFull },
      { label: ui.labels.languages, value: cv.languages.join(' \u00b7 '), sub: ui.labels.spoken },
    ],
    stack: unique(
      cv.skills.reduce(function (all, skill) {
        return all.concat(skill.tools || []);
      }, [])
    ),
    writing: cv.articles,
    tagline: cv.tagline,
    intro: cv.intro,
    aboutTitle: cv.sections.about.title,
    about: cv.about,
    facts: [ui.facts.location, ui.facts.languages].concat(cv.extraFacts),
    workTitle: cv.sections.work.title,
    workLead: cv.sections.work.lead,
    jobs: cv.jobs.map(function (job) {
      return {
        title: job.title,
        where: job.company + ', ' + job.city + ' \u00b7 ' + period(job.start, job.end),
        text: job.text,
        href: job.href,
        label: job.label,
      };
    }),
    educationTitle: cv.sections.education.title,
    educationLead: cv.sections.education.lead,
    education: cv.education.map(function (item) {
      return {
        title: item.title,
        where: item.school + ', ' + item.country + ' \u00b7 ' + item.start + ' \u2013 ' + item.end,
      };
    }),
    projectsTitle: cv.sections.projects.title,
    projectsLead: cv.sections.projects.lead,
    projects: projects,
    skillsTitle: cv.sections.skills.title,
    skills: cv.skills.map(function (skill) {
      return { name: skill.name, text: skill.text };
    }),
    contactTitle: cv.sections.contact.title,
    contactLead: cv.sections.contact.lead,
    links: cv.contactLinks
      .map(function (item) {
        if (PROTECTED[item.key]) {
          return blank(cv.profiles[item.key]) ? null : { label: item.label, protect: item.key, secret: String(cv.profiles[item.key]).trim() };
        }
        return { href: contactHref(item.key), label: item.label };
      })
      .filter(function (item) {
        return item && (item.protect || usableHref(item.href));
      }),
    files: files,
    ui: ui,
  };

  var built = fill(portfolio);
  built.writing = built.writing.filter(function (item) {
    return usableHref(item.href);
  });
  built.projects.forEach(function (project) {
    if (!project.links) return;
    project.links = project.links.filter(function (item) {
      return usableHref(item.href);
    });
    if (!project.links.length) delete project.links;
  });
  window.PORTFOLIO = built;
})();
