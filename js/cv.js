/* Source of portfolio content. Edit this file to update text and profile data. */
window.CV = {
  // Identity
  name: 'Srujal Patel',
  handle: 'srujal',
  role: 'Senior Software Engineer',
  place: 'Watford',
  country: 'UK',
  countryFull: 'United Kingdom',
  focus: 'web applications and APIs',
  languages: ['English', 'Hindi', 'Gujarati'],
  availability: 'Open to new roles',

  // Copy
  tagline: 'Looking for my next role. I solve hard problems, ship dependable software, and help teams grow.',
  intro: "I'm {firstName} \u2013 a senior software engineer with {years} years of building {focus}.",
  about: ["I'm a senior software engineer with {years} years of building {focus}.", 'I write tests, ship through automated releases, and help junior developers get better.'],
  extraFacts: [],
  hero: {
    lines: ['Senior software engineer,', 'ready to join'],
    circle: 'your team.',
  },

  // Contact profiles
  // Empty values are hidden.
  profiles: {
    // email and phone: paste btoa('value').split('').reverse().join('') from a console.
    email: 't92YuwWah12ZAJDMsVGdhBnLsFma1J3c',
    phone: '==QM3EjN4YTO2QzN0QzK',
    linkedin: 'https://www.linkedin.com/in/iamsrujal',
    github: 'https://github.com/iamsrujal',
    devto: '',
    x: '',
  },
  // Contact buttons order (first is primary).
  contactLinks: [
    { key: 'email', label: 'Email me' },
    { key: 'phone', label: 'Phone' },
    { key: 'linkedin', label: 'LinkedIn' },
    { key: 'github', label: 'GitHub' },
    { key: 'devto', label: 'Writing on DEV' },
    { key: 'x', label: 'Updates on X' },
  ],

  // Section headings
  sections: {
    about: { title: 'About me' },
    work: { title: "Where I've worked", lead: 'I build the websites people use, and the systems that keep them running.' },
    education: { title: 'Where I studied', lead: 'Formal study alongside the work.' },
    projects: { title: "Things I've made", lead: 'A few projects I built myself.' },
    skills: { title: "What I'm good at" },
    contact: { title: 'Get in touch', lead: 'Email is the simplest way to reach me about a role or an interview.' },
  },

  // Experience (newest first)
  jobs: [
    {
      title: 'Senior Software Engineer',
      company: 'My Utility Genius',
      city: 'London',
      start: 'Apr 2021',
      end: null,
      text: 'I deliver features for energy portals, white-label switching, telesales, and reporting in React, Redux, Angular, Vue, and Node.js. Releases go out on Microsoft Azure, with tests in Jest, React Testing Library, and Cypress. I also build REST APIs, contribute to an energy assistant on OpenAI, and mentor junior developers.',
      href: 'https://www.myutilitygenius.co.uk/',
      label: 'Visit the company',
    },
    {
      title: 'Full-Stack Web Developer',
      company: 'Magneto IT Solutions',
      city: 'Ahmedabad',
      start: 'Jan 2019',
      end: 'Jan 2021',
      text: 'I built real-time video chat and messaging, and a social platform with Angular, Node.js, and Neo4j. I shortened scheduled jobs on a stock-market app, improved SQL queries, and trained new hires.',
      href: 'https://magnetoitsolutions.com/',
      label: 'Visit the company',
    },
  ],

  // Education
  education: [
    { title: 'MSc Advanced Computer Science', school: 'University of Hertfordshire', country: 'UK', start: 'Jan 2021', end: 'Jan 2023' },
    { title: 'Master of Computer Application', school: 'Charotar University of Science and Technology', country: 'India', start: 'May 2016', end: 'Dec 2019' },
    { title: 'B.Com in Advanced Accounting', school: 'Anand Commerce College', country: 'India', start: 'Jan 2010', end: 'Jan 2013' },
  ],

  // Writing
  articles: [
    {
      id: 'express-structure',
      title: 'Node.js Express project structure for REST API',
      href: '{devto}/nodejs-express-project-structure-for-rest-api-37oa',
    },
  ],

  // Projects
  projects: [
    {
      title: 'EzRewards',
      text: 'A loyalty platform in React, Nest.js, and Next.js. It uses AI rewards to help businesses keep customers, with the work aimed at about a 30% improvement in retention.',
    },
    {
      title: 'JustURL',
      text: 'A link-sharing site built with Angular and Google Cloud Functions. Server-side rendering made the short links easier for search engines to find. It is not online at the moment.',
    },
    {
      title: 'Array Refactor',
      text: 'A published JavaScript package that reshapes arrays without a heavy library, and strips private details before they are written into a log.',
      links: [
        { label: 'View the package', href: 'https://www.npmjs.com/package/array-refactor' },
        { label: 'View the code', href: '{github}/array-refactor' },
      ],
    },
    {
      title: 'A starter kit for web services',
      text: 'A ready-made project shape so a new web service is quicker to start.',
      links: [
        { label: 'View the code', href: '{github}/nodejs-file-stucture-express' },
        { label: 'Read the article', article: 'express-structure' },
      ],
    },
  ],

  // Skills
  // text shows on card; tools render as chips.
  skills: [
    {
      name: 'Web apps',
      text: 'Tools people use in the browser. I build them with React, Redux, Next.js, Angular, Vue, TypeScript, and JavaScript.',
      tools: ['TypeScript', 'JavaScript (ES6+)', 'React.js', 'Next.js', 'Angular', 'Vue.js', 'Redux', 'HTML5', 'CSS3', 'SCSS/Sass', 'Tailwind CSS', 'Bootstrap', 'WebRTC'],
    },
    {
      name: 'APIs',
      text: 'The services a website talks to. I build them with Node.js, Express, Nest.js, and Python, and I secure them with JWT and OAuth.',
      tools: ['Python', 'Node.js', 'Express.js', 'NestJS', 'FastAPI', 'Django', 'Webapp2', 'Socket.IO', 'RESTful APIs', 'GraphQL', 'WebSockets', 'OAuth 2.0', 'JWT', 'Secure API Design'],
    },
    {
      name: 'AI',
      text: 'AI-powered applications and product development',
      tools: ['Large Language Models (LLMs)', 'AI-powered applications and product development'],
    },
    {
      name: 'Testing',
      text: 'I practise test-driven development, using Jest, React Testing Library, Cypress, and Jasmine, so a release is safer.',
      tools: ['TDD', 'BDD', 'Jest', 'Jasmine', 'React Testing Library', 'Cypress', 'Python Nose', 'Regression Testing'],
    },
    {
      name: 'Databases',
      text: 'Where a product keeps its information. I use MySQL, MongoDB, and Neo4j.',
      tools: ['MySQL', 'MongoDB', 'Neo4j', 'SQL'],
    },
    {
      name: 'Cloud Devops',
      text: 'Putting a product on the internet and shipping it. I use Microsoft Azure, Google Cloud, Firebase, Docker, and CI/CD.',
      tools: ['AWS', 'Google Cloud Platform (GCP)', 'Microsoft Azure', 'Firebase', 'Docker', 'CI/CD', 'GitHub Actions'],
    },
    {
      name: 'Working with people',
      text: 'I write specs and post-mortems, review pull requests, and mentor junior developers.',
      tools: [],
    },
  ],

  // UI labels and messages
  ui: {
    greeting: "Hi. I'm {firstName}.",
    titleSite: '{name} - {role}',
    titleIde: '{name} - IDE',
    // {languagesList} auto-formats language list.
    facts: {
      location: 'Based in {place}, {countryFull}',
      languages: 'I speak {languagesList}',
    },
    labels: {
      currentRole: 'Current Role',
      experience: 'Experience',
      location: 'Location',
      languages: 'Languages',
      spoken: 'Spoken',
      years: 'Years',
    },
    brand: {
      workspace: 'portfolio.dev',
      folder: 'portfolio-main',
      branch: 'main',
      startCommand: 'npm start --portfolio',
    },
    boot: {
      windowTitle: 'bash \u2013 portfolio.dev \u2013 80\u00d724',
      first: 'BIOS v2.0.26 \u2013 {name} Portfolio System',
      beforeFiles: ['Initializing memory modules... OK', 'Loading kernel: html + css + vanilla js... OK', 'Mounting filesystem: {folder}/'],
      afterFiles: ['Starting developer environment... OK'],
      ready: "\u2713 Ready \u2013 Welcome to {firstName}'s Developer Playground",
      skip: 'Press any key or click to skip',
    },
    classic: {
      nav: {
        home: 'Home',
        services: 'Expertise',
        work: 'Projects',
        experience: 'Experience',
        skills: 'Skills',
        writing: 'Writing',
        contact: 'Contact',
      },
      openIde: 'Open IDE',
      viewProjects: 'View projects',
      contactMe: 'Contact me',
      ideNote: "psst \u2013 there's an IDE version \u2192",
      stats: { currently: 'Currently', experience: 'Experience', basedIn: 'Based in' },
      skillsTitle: 'Tools I reach for.',
      writingTitle: 'Notes from the work.',
      writingLead: 'I share what I learn on DEV.',
      readArticle: 'Read the article',
      contactTitle: "Hiring? Let's talk.",
    },
    ide: {
      classicButton: 'Classic site',
      // go = "classic" or a file name.
      problems: [
        { kind: 'info', text: 'Not a developer? This portfolio also has a classic site.', src: 'classic-site', go: 'classic' },
        { kind: 'warn', text: '{availability}. Get in touch.', src: 'contact.md', go: 'contact.md' },
        { kind: 'info', text: 'Currently {title} at {company}.', src: 'experience.json', go: 'experience.json' },
      ],
      toast: {
        title: 'Not a developer?',
        text: 'This portfolio also comes as a classic website \u2013 same content, clean pages, no terminal.',
        dismiss: 'No thanks',
        open: 'Open Classic site',
      },
    },
  },
};
