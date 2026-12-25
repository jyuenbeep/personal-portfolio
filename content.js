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

  skills: [
    { group: "Languages", items: ["Java", "Python", "SQL", "Kotlin", "TypeScript", "HTML/CSS", "C"] },
    { group: "Frameworks and cloud", items: ["React", "Flask", "REST APIs", "Google Cloud Platform", "Red Hat Developer Hub", "JUnit"] },
    { group: "Tools", items: ["Git", "IntelliJ", "Visual Studio", "Command line", "Blender"] },
  ],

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
  //   window: a screenshot in a window (set `screenshot`, or it shows an empty slot)
  //   phone:  the WanderSync phone drawing
  //   gba:    the drawing of the typing game on a Game Boy Advance
  projects: [
    {
      name: "Schematic",
      tagline: "Watches third-party APIs and flags breaking changes for an early-stage startup",
      text: "Takes scheduled snapshots of third-party API responses, compares their schemas, and sends an alert by severity when something breaks. JWT auth, bcrypt hashing and parameterized queries keep it secure.",
      built: "Node.js, Express, PostgreSQL, Prisma",
      when: "Jan 2026 to present",
      show: "window", screenshot: null, screenshotAlt: "Schematic", sticker: "braces",
    },
    {
      name: "SecureHub",
      tagline: "A cybersecurity awareness app that took 2nd place",
      text: "I led a team of 8 in a business hackathon. We analyzed large CSV datasets and built interactive charts that people can filter.",
      built: "Python, pandas, Flask, SQLite, Kubernetes",
      when: "Dec 2023 to May 2024",
      show: "window", screenshot: null, screenshotAlt: "SecureHub", sticker: "lock",
    },
    {
      name: "WanderSync",
      tagline: "An Android travel planner that syncs in real time",
      text: "As lead developer I designed the interface and the Firebase database behind it. It keeps accounts, itineraries, contacts and settings in sync.",
      built: "Java, Android Studio, Firebase",
      when: "Sept to Dec 2024",
      show: "phone",
    },
    {
      // Do not link or publish this game's source: the CS 2110 rules forbid sharing homework code.
      name: "GBA typing game",
      tagline: "A take on Monkeytype for the Game Boy Advance",
      text: "I designed and coded it in C. Letters turn blue or red as you type, and finishing a round lets you feed a banana to a monkey.",
      built: "C, mGBA, the CS 2110 Docker image",
      when: "Spring 2025",
      show: "gba", sticker: "banana",
    },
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

  // Music: four tracks, each { title, artist }. Empty hides the section and its menu item.
  // The source is not decided yet (hand-picked list here, or Last.fm; see README).
  tracks: [],

  resume: {
    education: [
      {
        name: "Georgia Institute of Technology", where: "Atlanta, GA", when: "Aug. 2024 – Expected May 2027",
        lines: [
          "B.S. in Computer Science, minor in FinTech. Concentrations in Cybersecurity & System Architecture. GPA: 3.7/4.0",
          "Coursework: Data Structures, Algorithms, Databases, Computer Organization & Networking, Information Security, Mobile Dev, C/C++",
        ],
      },
    ],
    experience: [
      {
        name: "ServiceNow", role: "Software Engineering Intern", when: "Summer 2026",
        bullets: [
          "Built an AI layer over ServiceNow’s mobile backend converting between Fluent objects and metadata, resolving live schema across a table-inheritance chain to generate screens from LLM prompts and cut authoring time 50%+; on track to be productized",
          "Engineered server-side scripts exposing live schema as LLM tooling in the Now Assist Skill Kit, then built an agentic pipeline of custom subagents generating, deploying, and verifying all 9 config records per screen, hardened by 80+ tests",
          "Owned end-to-end a fix for stateless input forms, tracing platform source across 3 design options to enable server-injected filtering of reference lists via reference qualifiers and list-fetch APIs",
        ],
      },
      {
        name: "Ford Motor Company", role: "Software Engineering Intern", when: "May 2025 – Aug. 2025",
        bullets: [
          "Implemented a production cost calculator tool within Ford Cloud Platform, integrated React, TypeScript, APIs, and 10+ cloud services to provide teams with accurate cost estimates for projects and optimized resource allocation by 75%",
          "Maintained a cloud-based anomaly escalation engine with GCP, Ford APIs, and large-scale databases — saved $2M annually",
          "Debugged RHDH local environment setup during a critical migration and resolved a blocker that enabled 83% of the team to integrate seamlessly into the large-scale cloud platform migration",
        ],
      },
      {
        // TODO(Jasmine): these are in present tense, but the role ended in January 2026. Confirm the wording.
        name: "Microsoft", role: "Product Fellow", when: "Sept. 2025 – Jan. 2026",
        bullets: [
          "Collaborate with a Microsoft engineer and a team of 9 fellows to design and develop a Copilot-based agentic AI tool that streamlines incident handling, following the full product management process from ideation and documentation to development",
          "Design and develop a system to analyze escalation data, automate case routing, and streamline support workflows — saving $250,000 annually and reducing ticket handling time by 30%",
        ],
      },
      {
        name: "HackGT", role: "Co-Director", when: "Nov. 2024 – Present",
        bullets: [
          "Served as main director and operations team member, organizing a top MLH hackathon with 1,000+ participants and $100K+ in sponsorships from PrizePicks, Visa, Capital One, HRT, etc.",
          "Coordinated with 10+ student organizations to organize performances, workshops, and demos, while communicating with the executive board and team members to contribute to event planning",
        ],
      },
      {
        name: "Hytech Racing", role: "Full Stack Web Developer", when: "Oct 2024 – Aug. 2025",
        bullets: [
          "Contributed to the centralized platform for GT’s Formula SAE team to access and analyze historical car designs and performance metrics",
          "Implemented a containerized frontend with React, TypeScript, Mantine, and Vite, contributing to team Git workflows",
        ],
      },
    ],
    projects: [
      {
        name: "Schematic", role: "API Change Monitoring Platform", when: "Jan. 2026 – Present",
        bullets: [
          "Built a schema-diff engine for an early-stage startup project that snapshots third-party API responses on a cron schedule and detects breaking API changes, triggering severity-based alerts",
          "Architected the Node.js/Express backend and PostgreSQL schema via Prisma ORM, modeling change history for efficient diffing",
          "Implemented JWT auth and bcrypt hashing with parameterized queries to prevent SQL injection",
        ],
      },
      {
        name: "SecureHub", role: "Full Stack App & Data Visualization", when: "Dec. 2023 – May 2024",
        bullets: [
          "Led an 8-member team in a business hackathon to develop a full-stack cybersecurity awareness app, earning 2nd place overall",
          "Performed data analysis on large CSV datasets using Python (pandas, matplotlib), integrated results into a SQLite3 database with a Flask-based backend, and built interactive, filterable data visualizations",
          "Deployed the application using Kubernetes containers on DigitalOcean for scalable, cloud-based deployment",
        ],
      },
      {
        name: "WanderSync", role: "Android App Development", when: "Sept. 2024 – Dec. 2024",
        bullets: [
          "Lead developer on an Android travel itinerary app built in Android Studio using Java, leveraging Git, SonarQube, and Agile practices to design the app interface, implement interactive itinerary planning, and provide real-time travel recommendations",
          "Designed and implemented a scalable cloud database architecture using Google Firebase Realtime Database to securely manage user authentication, travel itineraries, contacts, and settings with dynamic, real-time data synchronization",
        ],
      },
    ],
    skills: "Java, Python, SQL, Kotlin, Flask, HTML/CSS, React, TypeScript, Git, REST APIs, Google Cloud Platform (GCP), Red Hat Developer Hub (RHDH), JUnit, IntelliJ, Visual Studio, Command Line, Blender, C",
  },
};
