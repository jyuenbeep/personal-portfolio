/* ============================================================
   Site content. Edit this file to change what the page says;
   script.js turns it into the page. Books come from data/books.json,
   which the daily Goodreads update writes (see README).
   ============================================================ */
window.SITE = {
  links: {
    email: "jasminey023@gmail.com",
    linkedin: "https://www.linkedin.com/in/jasmineyiyuen/",
    github: "https://github.com/jyuenbeep",
    resume: "files/JasmineYuen_Resume.pdf", // what Download saves
    resumePreview: "files/resume-preview.png", // image shown when the resume drawing is clicked (see README to update)
  },

  // Company and school logos are trademarks. Set any of these to null to show
  // the plain name instead of the logo.
  logos: {
    stuyvesant: { src: "images/logo-stuyvesant.svg", height: 68 },
    northeastern: { src: "images/logo-northeastern.svg", height: 60 },
    georgiaTech: { src: "images/logo-georgia-tech.svg", height: 53 },
    ford: { src: "images/logo-ford.svg", height: 35 },
    microsoft: { src: "images/logo-microsoft.svg", height: 56 },
    servicenow: { src: "images/logo-servicenow.svg", height: 57 },
  },
  // the round sticker on the ID badge (Buzz is a Georgia Tech mark too); null hides it
  badgeSticker: { src: "images/buzz-bee.png", alt: "Buzz, the Georgia Tech yellow jacket" },

  intro: "I’m a software engineer from New York, studying computer science at Georgia Tech. I build AI tooling and cloud software. When I’m not doing that I’m making art, reading, or finding something new to listen to.",

  education: [
    { logo: "stuyvesant", name: "Stuyvesant", lines: ["High School", "2019 to 2023"] },
    { logo: "northeastern", name: "Northeastern", lines: ["Computer science", "2023 to 2024"] },
    { logo: "georgiaTech", name: "Georgia Tech", lines: ["Computer science", "2024 to 2027"] },
  ],
  // `clipping` is the id of the newspaper clipping in index.html that the logo jumps to
  work: [
    { logo: "ford", name: "Ford", lines: ["SWE Intern"], clipping: "job-ford" },
    { logo: "microsoft", name: "Microsoft", lines: ["PM Fellow"], clipping: "job-microsoft" },
    { logo: "servicenow", name: "ServiceNow", lines: ["SWE Intern"], clipping: "job-servicenow" },
  ],

  badge: {
    photo: { src: "images/headshot.jpg", alt: "Jasmine Yuen" }, // null shows an empty slot
    title: "Software engineer",
    facts: [
      ["From", "New York, New York"],
      ["School", "Georgia Institute of Technology"],
      ["Degree", "B.S. Computer Science, FinTech minor"],
      ["Focus", "Cybersecurity, system architecture"],
      ["GPA", "3.7 of 4.0"],
      ["Class of", "2027"],
    ],
  },

  // Skills: names in `best` come first in their group and are highlighted
  skills: [
    { group: "Languages", items: ["Python", "Java", "TypeScript", "HTML/CSS", "SQL", "Kotlin", "C"] },
    { group: "Frameworks and cloud", items: ["Kubernetes/Docker", "React", "Flask", "REST APIs", "Google Cloud Platform", "Red Hat Developer Hub", "JUnit"] },
    { group: "Tools", items: ["Git", "Command line", "IntelliJ", "Visual Studio", "Blender"] },
  ],
  best: ["Python", "Java", "TypeScript", "HTML/CSS", "Kubernetes/Docker", "Git", "Command line"],

  // Interests ring. Technical cards are black, the rest white. Add or remove freely:
  // the ring, the tilt and the Technical / Non-technical jumps adapt.
  interests: [
    { name: "Low-level programming", line: "C, assembly, digital logic", icon: "chip", technical: true },
    { name: "Computer systems", line: "Computer architecture, operating systems, networking", icon: "server", technical: true },
    { name: "Cybersecurity", line: "Offensive security, web security, cryptography", icon: "key", technical: true },
    { name: "Linux", icon: "linux-terminal", technical: true },
    { name: "UI/UX design", icon: "ui-ux", technical: true },
    { name: "Web dev", icon: "web-dev", technical: true },
    { name: "Art and drawing", icon: "pencil" },
    { name: "DJing", icon: "turntable" },
    { name: "Reading", icon: "open-book" },
    { name: "Running", icon: "running-shoe" },
    { name: "Climbing", icon: "climbing" },
    { name: "Movies", icon: "clapperboard" },
    { name: "Art galleries", icon: "picture-frame" },
    { name: "Trying new food", icon: "bowl" },
    { name: "Room design", icon: "chair" },
  ],

  // The first project is the large one. `show` picks the picture:
  //   window: screenshots in a window (`shots`: { src, alt } pictures or { video, poster, alt } recordings; none shows an empty slot)
  //   phone:  the WanderSync phone drawing
  //   gba:    the drawing of the typing game on a Game Boy Advance (`video` and `poster` play a recording on its screen)
  // `shots` live in images/projects/; `links` sit under the text.
  projects: [
    {
      name: "Schematic",
      tagline: "Watches third-party APIs and flags breaking changes for an early-stage startup",
      text: "Takes scheduled snapshots of third-party API responses, compares their schemas, and sends an alert by severity when something breaks. JWT auth, bcrypt hashing and parameterized queries keep it secure.",
      built: "React, TypeScript, Node.js, Express, PostgreSQL, Prisma",
      when: "Jan 2026 to present",
      show: "window", sticker: "braces",
      shots: [
        { video: "images/projects/schematic-demo.mp4", poster: "images/projects/schematic-demo-poster.jpg", alt: "Screen recording of Schematic: searching the monitored APIs, opening one's event history, reading an alert and its schema diff, then switching to light mode" },
        { src: "images/projects/schematic-dashboard.jpg", alt: "Schematic dashboard monitoring 18 live APIs, with two critical breaking-change alerts" },
        { src: "images/projects/schematic-history.jpg", alt: "An API's page in Schematic: uptime trend and an event history showing a breaking change" },
      ],
      links: [{ label: "GitHub", href: "https://github.com/s-vanshikaa/Team5-CS4803" }],
    },
    {
      name: "Compass AI",
      tagline: "Routes Microsoft support escalations to the right team",
      text: "Built with a Microsoft engineer and 8 other fellows. A Python pipeline scores each of 661 escalations and picks the team it should go to; the React app shows why, with a confidence score, plus analytics across the queue.",
      built: "React, Express, Python, scikit-learn",
      when: "Sept 2025 to Jan 2026",
      show: "window", sticker: "chip",
      shots: [
        { video: "images/projects/compass-demo.mp4", poster: "images/projects/compass-demo-poster.jpg", alt: "Screen recording of Compass AI: filtering to critical escalations, opening one to see why it was routed, browsing analytics, then switching to dark mode" },
        { src: "images/projects/compass-escalations.jpg", alt: "Compass AI escalation queue with priority filters and an AI confidence bar on each card" },
        { src: "images/projects/compass-escalations-dark.jpg", alt: "The Compass AI escalation queue in dark mode" },
        { src: "images/projects/compass-routing.jpg", alt: "One escalation in Compass AI with time to SLA and its AI routing confidence" },
        { src: "images/projects/compass-analytics-dark.jpg", alt: "Compass AI analytics in dark mode: critical issues, high priority, AI confidence and SLA at risk" },
      ],
      links: [{ label: "GitHub", href: "https://github.com/sailalithkanumuri8/CompassAI" }],
    },
    {
      name: "SecureHub",
      tagline: "A cybersecurity awareness app that took 2nd place",
      text: "I led a team of 8 in a business hackathon. We analyzed large CSV datasets and built interactive charts that people can filter.",
      built: "Python, pandas, Flask, SQLite, Kubernetes",
      when: "Dec 2023 to May 2024",
      show: "window", sticker: "lock",
      shots: [
        { video: "images/projects/securehub-demo.mp4", poster: "images/projects/securehub-demo-poster.jpg", alt: "Screen recording of SecureHub: the quiz, the data breach chart re-drawn with the sliders, and the password generator" },
        { src: "images/projects/securehub-breaches.jpg", alt: "SecureHub chart of records lost in data breaches, with sliders to filter the table" },
        { src: "images/projects/securehub-quiz.jpg", alt: "SecureHub cybersecurity quiz" },
        { src: "images/projects/securehub-passwords.jpg", alt: "SecureHub password generator and a table of how fast passwords can be cracked" },
      ],
      links: [{ label: "GitHub", href: "https://github.com/jyuenbeep/Start-Summit" }],
    },
    {
      // Do not link or publish this game's source: the CS 2110 rules forbid sharing homework code.
      name: "GBA typing game",
      tagline: "A take on Monkeytype for the Game Boy Advance",
      text: "I designed and coded it in C. Letters turn blue or red as you type, and finishing a round lets you feed a banana to a monkey.",
      built: "C, mGBA, the CS 2110 Docker image",
      when: "Spring 2025",
      show: "gba", sticker: "banana",
      video: "images/projects/gba-demo.mp4", poster: "images/projects/gba-demo-poster.jpg",
      videoAlt: "Recording of the typing game on a Game Boy Advance: the title screen, letters turning blue or red as they are typed, feeding the banana to the monkey, then the FIN screen",
    },
  ],
  // One-line mentions under the projects, for work without a picture or a public repo.
  moreProjects: [
    { name: "WanderSync", text: "an Android travel planner that syncs in real time, which I led for CS 2340, Objects and Design", built: "Java, Firebase", when: "Fall 2024" },
  ],

  // Art collage: six pieces, in the order of the frames on the page.
  // Captions only show once title is filled in. Medium and year are optional.
  art: [
    { src: "images/art/04.jpg", alt: "Pencil drawing of two people asleep, curled up together", title: null, medium: null, year: null },
    { src: "images/art/02.jpg", alt: "Colored pencil drawing of a pear in front of grapes", title: null, medium: null, year: null },
    { src: "images/art/05.jpg", alt: "Pencil sketch of a small child and a smiling woman", title: null, medium: null, year: null },
    { src: "images/art/03.jpg", alt: "Pencil drawing of flowers in a cup", title: null, medium: null, year: null },
    { src: "images/art/01.jpg", alt: "Ink comic page with a motorcyclist", title: null, medium: null, year: null },
    { src: "images/art/06.jpg", alt: "Ink drawing of a boy in a baseball cap", title: null, medium: null, year: null },
  ],

  // Music: four tracks, each { title, artist }. These are placeholders until you fill them in
  // (or hook up Last.fm; see README).
  tracks: [
    { title: "Track title", artist: "Artist" },
    { title: "Track title", artist: "Artist" },
    { title: "Track title", artist: "Artist" },
    { title: "Track title", artist: "Artist" },
  ],

  // Shown on the bookshelf until data/books.json has your Goodreads books.
  placeholderBooks: [
    { id: "p1", title: "Book title", author: "Author", pages: 330 },
    { id: "p2", title: "Book title", author: "Author", pages: 240 },
    { id: "p3", title: "Book title", author: "Author", pages: 410 },
    { id: "p4", title: "Book title", author: "Author", pages: 190 },
    { id: "p5", title: "Book title", author: "Author", pages: 300 },
    { id: "p6", title: "Book title", author: "Author", pages: 370 },
    { id: "p7", title: "Book title", author: "Author", pages: 280 },
    { id: "p8", title: "Book title", author: "Author", pages: 350 },
  ],
};
