/* ==========================================================================
   bonseq // Juliana Bonguan — Verified Portfolio Data (EN / ES)
   Source: https://github.com/bonseq (Repos, Capstones, QA Automation, Commits)
   ========================================================================== */

export const PROFILE = {
  handle: 'bonseq',
  fullName: 'Juliana Bonguan',
  nickname: 'Taima',
  email: 'julianabonguan50@gmail.com',
  githubUrl: 'https://github.com/bonseq',
  githubDisplay: 'github.com/bonseq',
  linkedinUrl: 'https://www.linkedin.com/in/juliana-bonguan-337029310',
  locationShort: 'argentina // remote',
  locationFull: 'Chaco / Santa Fe, Argentina (Remote)',
  osVersion: 'SAKURA_OS v2.6',
  publicRepos: 19,
  contributionsYear: 118,
  flyrankCapstones: 3,
  contractTestsPassed: '31/31',
};

// Real 370-day GitHub contribution snapshot (2025-12-14 -> 2026-12-18) from github.com/users/bonseq/contributions
export const CONTRIBUTION_SNAPSHOT = {
  startDate: '2025-12-14',
  endDate: '2026-12-18',
  totalContributions: 118,
  levels:
    '0000000000000000000000000000000000000000000001100000010001010001100000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000110000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000300001010000000001110000000000000000000000000000000000000000000000220310000000002304000',
};

// Real recent commits across bonseq repositories
export const RECENT_COMMITS = [
  {
    sha: '67f5f76',
    repo: 'FlyrankBackend',
    date: '2026-12-15',
    message: 'Chore: ignore local reference PDFs in .gitignore',
    url: 'https://github.com/bonseq/FlyrankBackend/commit/67f5f76',
  },
  {
    sha: 'df1e8e6',
    repo: 'FlyrankBackend',
    date: '2026-12-15',
    message: 'Extras: Redis ping, health check, EXPLAIN ANALYZE & multi-stage Dockerfile',
    url: 'https://github.com/bonseq/FlyrankBackend/commit/df1e8e6',
  },
  {
    sha: '634df55',
    repo: 'flyrank-capstone-widget-platform',
    date: '2026-12-15',
    message: 'finalizado tema de pantallas — multi-tenant widget dashboard & capture UI',
    url: 'https://github.com/bonseq/flyrank-capstone-widget-platform/commit/634df55',
  },
  {
    sha: '19a69bc',
    repo: 'DoCat',
    date: '2026-12-13',
    message: 'Update English README and mobile NFC rescue profile documentation',
    url: 'https://github.com/bonseq/DoCat/commit/19a69bc',
  },
];

// Clean technology categories (no percentage bars, per spec)
export const SKILL_CATEGORIES = [
  {
    id: 'qa',
    side: 'left',
    title: { en: 'QA & AUTOMATION', es: 'QA & AUTOMATION' },
    items: [
      'Selenium WebDriver',
      'TestNG',
      'JUnit',
      'pytest',
      'Contract Testing',
      'TDD Workflows',
      'Ruff / Clean Lint',
    ],
  },
  {
    id: 'databases',
    side: 'left',
    title: { en: 'DATABASES', es: 'BASES DE DATOS' },
    items: [
      'PostgreSQL 16',
      'MySQL',
      'SQLite',
      'Redis',
      'SQLAlchemy 2.0',
      'Alembic Migrations',
    ],
  },
  {
    id: 'backend',
    side: 'right',
    title: { en: 'BACKEND', es: 'BACKEND' },
    items: [
      'Python 3.12',
      'FastAPI',
      'Java',
      'REST APIs',
      'JWT Auth',
      'Haskell / C / Go',
    ],
  },
  {
    id: 'frontend',
    side: 'right',
    title: { en: 'FRONTEND & WEB', es: 'FRONTEND & WEB' },
    items: [
      'HTML5 & CSS3',
      'JavaScript (ES6+)',
      'React',
      'Embeddable Widgets',
      'Responsive UI',
    ],
  },
  {
    id: 'devops',
    side: 'right',
    title: { en: 'TOOLS & DEVOPS', es: 'TOOLS & DEVOPS' },
    items: [
      'Docker & Compose',
      'Linux',
      'Git & GitHub CLI',
      'Maven',
      'OpenSSH & Bash',
    ],
  },
];

// Real projects from github.com/bonseq + FlyRank Internship Capstones & QA Automation
export const PROJECTS = [
  {
    id: 'flyrank-widget',
    category: 'flyrank',
    tag: { en: '[FLYRANK · CAPSTONE]', es: '[FLYRANK · CAPSTONE]' },
    title: 'FLYRANK WIDGET PLATFORM',
    stack: ['Python 3.12', 'FastAPI', 'PostgreSQL 16', 'SQLAlchemy', 'Docker', 'pytest'],
    repoUrl: 'https://github.com/bonseq/flyrank-capstone-widget-platform',
    visual: 'bars',
    summary: {
      en: 'Multi-tenant lead-capture widget platform built for the FlyRank Backend Track capstone. Embeds on any website via one script tag, protects public intake against abuse, enriches leads with provider fallback, and isolates owner dashboards via JWT.',
      es: 'Plataforma multi-tenant de captura de leads creada para el capstone del Backend Track de FlyRank. Se embebe con una sola etiqueta script, protege la API pública contra abuso, enriquece datos con fallback y aísla dashboards con JWT.',
    },
    highlights: {
      en: [
        'One-script embeddable form (widget.v2.js) + protected public lead API',
        'PostgreSQL 16 + SQLAlchemy 2.0 + Alembic migrations in Docker Compose',
        'Verified from a clean clone with automated pytest suite & Ruff linting',
      ],
      es: [
        'Formulario embebible en un solo script (widget.v2.js) + API pública protegida',
        'PostgreSQL 16 + SQLAlchemy 2.0 + migraciones Alembic en Docker Compose',
        'Verificado desde clon limpio con suite automatizada en pytest y linting Ruff',
      ],
    },
  },
  {
    id: 'docat',
    category: 'flyrank',
    tag: { en: '[CAPSTONE · FULL STACK]', es: '[CAPSTONE · FULL STACK]' },
    title: 'DOCAT — NFC PET RESCUE',
    stack: ['Python 3.12', 'NFC Tags', 'Mobile-First UI', 'PDF Export'],
    repoUrl: 'https://github.com/bonseq/DoCat',
    visual: 'phone',
    summary: {
      en: 'Digital rescue profile linked to an NFC collar tag so anyone finding a lost pet can call or open a prefilled WhatsApp chat without signing in—designed around a 10x faster finder-to-owner contact target.',
      es: 'Perfil digital de rescate vinculado a una chapa NFC para mascotas perdidas: permite llamar o abrir WhatsApp sin iniciar sesión, diseñado para reducir 10x el tiempo de contacto entre quien encuentra la mascota y su familia.',
    },
    highlights: {
      en: [
        'Owner dashboard with one-time tag activation & printable PDF rescue sheet',
        'Zero-login mobile finder profile displaying missing status & care notes',
        'Safe tag lifecycle: retiring a pet prevents accidental tag reassignment',
      ],
      es: [
        'Panel de dueño con activación única de chapa y ficha de rescate en PDF',
        'Vista mobile sin login para quien encuentra la mascota con notas de cuidado',
        'Ciclo de vida seguro: al dar de baja una mascota, la chapa queda retirada',
      ],
    },
  },
  {
    id: 'flyrank-backend',
    category: 'flyrank',
    tag: { en: '[FLYRANK · QA / BACKEND]', es: '[FLYRANK · QA / BACKEND]' },
    title: 'TASK API CONTAINER STACK',
    stack: ['FastAPI', 'PostgreSQL 16', 'Redis', 'Docker Compose', '31 Contract Tests'],
    repoUrl: 'https://github.com/bonseq/FlyrankBackend',
    visual: 'pulse',
    summary: {
      en: 'Clean-layered Task API evolved through three storage swaps (in-memory → SQLite → containerized PostgreSQL 16 + Redis) with zero changes to HTTP routes and all 31 pytest contract tests passing unchanged.',
      es: 'API de tareas con arquitectura en capas que atravesó tres cambios de persistencia (memoria → SQLite → PostgreSQL 16 + Redis en Docker) sin tocar una línea de rutas HTTP y manteniendo los 31 contract tests en verde.',
    },
    highlights: {
      en: [
        '31/31 Assignment 1 contract tests passing unchanged against PostgreSQL 16',
        'One-command docker compose up with Redis PING, /health/ready & EXPLAIN ANALYZE',
        'Multi-stage Dockerfile & concurrency-safe seed using pg_advisory_xact_lock',
      ],
      es: [
        '31/31 contract tests aprobados sin modificaciones al migrar a PostgreSQL 16',
        'Stack en un comando con docker compose, Redis PING, /health/ready y EXPLAIN ANALYZE',
        'Dockerfile multi-stage y seed seguro ante concurrencia con pg_advisory_xact_lock',
      ],
    },
  },
  {
    id: 'digitalers-qa',
    category: 'qa',
    tag: { en: '[QA AUTOMATION]', es: '[QA AUTOMATION]' },
    title: 'DIGITALERS TESTING SUITE',
    stack: ['Java', 'Selenium WebDriver', 'TestNG', 'JUnit', 'Maven'],
    repoUrl: 'https://github.com/bonseq/DIGITALERS2026',
    visual: 'checks',
    summary: {
      en: 'End-to-end web test automation suite built during Digitalers 2026. Automates browser sessions, DOM element interactions, and dynamic TestNG assertion suites against live web applications.',
      es: 'Suite de automatización de pruebas E2E desarrollada en Digitalers 2026. Automatiza navegadores, interacciones sobre el DOM y suites dinámicas de aserciones con TestNG sobre aplicaciones web.',
    },
    highlights: {
      en: [
        'Cross-browser driver setup (ChromeDriver & FirefoxDriver) via Maven',
        'DOM locators, simulated user input (sendKeys / clicks) & form validation',
        'Structured TestNG lifecycle (@Test, @BeforeMethod, @AfterMethod) & assertions',
      ],
      es: [
        'Ejecución multi-navegador (ChromeDriver y FirefoxDriver) gestionada con Maven',
        'Localizadores DOM, simulación de teclado/clics y validación de formularios',
        'Ciclo de vida estructurado con TestNG (@Test, @BeforeMethod, @AfterMethod)',
      ],
    },
  },
  {
    id: 'os-simulator',
    category: 'systems',
    tag: { en: '[SYSTEMS · UTN]', es: '[SISTEMAS · UTN]' },
    title: 'OS CPU & RAM SIMULATOR',
    stack: ['Python', 'CLI', 'CPU Scheduling', 'Memory Partitioning'],
    repoUrl: 'https://github.com/bonseq/Sistemas_Operativos_2025',
    visual: 'none',
    summary: {
      en: 'Terminal application modeling RAM memory partitioning, wait-time queues, and CPU process scheduling algorithms for Operating Systems at UTN FRRe.',
      es: 'Aplicación de terminal en Python que modela partición de memoria RAM, tiempos de espera y algoritmos de planificación de CPU para Sistemas Operativos (UTN FRRe).',
    },
    highlights: {
      en: [
        'Visualizes process states, ready queues, and turnaround/wait metrics',
        'Models fixed/dynamic memory allocation strategies in Python CLI',
      ],
      es: [
        'Visualiza estados de procesos, colas de listos y métricas de espera/retorno',
        'Modela estrategias de asignación de memoria desde una interfaz de terminal',
      ],
    },
  },
  {
    id: 'json-lexer-parser',
    category: 'systems',
    tag: { en: '[COMPILERS · UTN]', es: '[COMPILADORES · UTN]' },
    title: 'JSON-TO-HTML LEXER & PARSER',
    stack: ['Python', 'PLY', 'Lexical Analysis', 'Syntax Trees', 'HTML'],
    repoUrl: 'https://github.com/bonseq/parser-y-lexer-para-SSL-UTN-FRRe',
    visual: 'none',
    summary: {
      en: 'Lexical and syntactic analyzer built in Python with PLY that validates JSON grammar, pinpoints structural errors, and compiles valid documents into semantic HTML.',
      es: 'Analizador léxico y sintáctico en Python/PLY que valida gramática JSON, detecta errores estructurales y compila documentos válidos automáticamente a HTML.',
    },
    highlights: {
      en: [
        'Formal token specification & context-free grammar rules in PLY',
        'Clear syntax-error diagnostics and automatic HTML output generation',
      ],
      es: [
        'Especificación formal de tokens y gramática libre de contexto en PLY',
        'Diagnóstico claro de errores sintácticos y generación automática de HTML',
      ],
    },
  },
];

// Full UI copy dictionary (EN default matching mockup / ES toggle)
export const I18N = {
  en: {
    nav: {
      home: 'HOME',
      about: 'ABOUT',
      skills: 'SKILLS',
      projects: 'PROJECTS',
      activity: 'ACTIVITY',
      contact: 'CONTACT',
    },
    hero: {
      titlePrefix: "HI, I'M bonseq // QA & BACKEND DEV",
      mobileTitleLine1: "HI, I'M bonseq //",
      mobileTitleLine2: 'QA & BACKEND DEV',
      realNameTag: 'Juliana Bonguan · UTN Systems Engineering',
      status1: 'Ensuring software quality with TDD, Selenium & pytest',
      status2: 'Building FastAPI, PostgreSQL & Docker architectures',
      downloadCv: '↓ DOWNLOAD CV',
      cmdHint: 'type `help`, `ls projects`, `qa`, or `neofetch` and press Enter',
    },
    mobileMetrics: [
      { value: '19+', label: 'REPOS' },
      { value: '118', label: 'CONTR' },
      { value: '31/31', label: 'TESTS' },
    ],
    about: {
      windowLabel: '03 | ABOUT ME',
      heading: '*。°☆ ABOUT ME ☆°。*',
      p1: 'I am Juliana Bonguan (bonseq), a QA Automation & Backend Developer and 3rd-year Systems Engineering student at UTN FRRe. I combine rigorous software testing discipline with clean, containerized backend architecture.',
      p2: 'During my FlyRank internship track and Digitalers QA training, I built multi-tenant FastAPI services, contract-tested PostgreSQL + Redis stacks, NFC rescue prototypes, and Selenium/TestNG automation suites—always focused on reliable, verifiable code.',
      metrics: [
        { value: '3RD YR', label: 'UTN ISI' },
        { value: '19+', label: 'GITHUB REPOS' },
        { value: '31/31', label: 'CONTRACT PASS' },
      ],
      neofetch: {
        os: 'Sakura_OS v2.6 (Linux)',
        role: 'QA Automation & Backend Dev',
        edu: 'UTN FRRe · Systems Eng.',
        repos: '19 (github.com/bonseq)',
        stack: 'Python · FastAPI · Java · Selenium',
      },
    },
    skills: {
      windowLabel: '04 | SKILLS / TECH STACK',
      subtitle: 'Focused on backend reliability, automated testing, and clean Linux/Docker workflows.',
    },
    projects: {
      windowLabel: '05 | PROJECTS',
      filters: [
        { id: 'all', label: '[ALL]' },
        { id: 'flyrank', label: '[FLYRANK]' },
        { id: 'qa', label: '[QA]' },
        { id: 'systems', label: '[UTN · SYSTEMS]' },
      ],
      inspectBtn: 'INSPECT',
      repoBtn: 'GITHUB ↗',
      modalHighlights: 'KEY ENGINEERING & QA HIGHLIGHTS',
      modalClose: '[ ESC / CLOSE ]',
    },
    activity: {
      windowLabel: '06 | GITHUB ACTIVITY (github.com/bonseq)',
      less: 'Less',
      more: 'More',
      contribSuffix: 'Contributions This Year',
      statRepos: 'Public Repos',
      statCapstones: 'FlyRank Capstones',
      statFocus: 'Focus',
      statFocusVal: 'QA + Backend',
      liveSync: 'LIVE SYNC',
      snapshotSync: 'VERIFIED SNAPSHOT',
      gitLogCmd: '$ git log --oneline -n 4',
    },
    contact: {
      windowLabel: '07 | CONTACT',
      formHeader: '[CONTACT_FORM]',
      nameLabel: '[NAME]',
      emailLabel: '[EMAIL]',
      messageLabel: '[MESSAGE]',
      namePlaceholder: 'Your name or team',
      emailPlaceholder: 'you@company.com',
      messagePlaceholder: 'Tell me about your QA / Backend role or project...',
      sendBtn: '[ SEND MESSAGE ✉ ]',
      copyEmail: 'COPY EMAIL',
      copiedEmail: 'COPIED ✓',
      sentStatus: '[OK] Opening mail client for julianabonguan50@gmail.com — message prepared.',
      validationError: '[ERR] Please complete name, a valid email, and your message.',
    },
    footer: {
      line: 'SAKURA_OS v2.6 // Juliana Bonguan (bonseq) · Built for GitHub Pages',
    },
  },
  es: {
    nav: {
      home: 'INICIO',
      about: 'SOBRE MÍ',
      skills: 'SKILLS',
      projects: 'PROYECTOS',
      activity: 'ACTIVIDAD',
      contact: 'CONTACTO',
    },
    hero: {
      titlePrefix: 'HOLA, SOY bonseq // QA & BACKEND DEV',
      mobileTitleLine1: 'HOLA, SOY bonseq //',
      mobileTitleLine2: 'QA & BACKEND DEV',
      realNameTag: 'Juliana Bonguan · Ing. en Sistemas UTN',
      status1: 'Asegurando calidad de software con TDD, Selenium y pytest',
      status2: 'Construyendo arquitecturas con FastAPI, PostgreSQL y Docker',
      downloadCv: '↓ DESCARGAR CV',
      cmdHint: 'escribí `help`, `ls projects`, `qa` o `neofetch` y presioná Enter',
    },
    mobileMetrics: [
      { value: '19+', label: 'REPOS' },
      { value: '118', label: 'CONTR' },
      { value: '31/31', label: 'TESTS' },
    ],
    about: {
      windowLabel: '03 | SOBRE MÍ',
      heading: '*。°☆ SOBRE MÍ ☆°。*',
      p1: 'Soy Juliana Bonguan (bonseq), Desarrolladora Backend & QA Automation y estudiante de 3er año de Ingeniería en Sistemas de Información en la UTN FRRe. Combino disciplina en testing de software con arquitecturas backend limpias y dockerizadas.',
      p2: 'Durante mi pasantía en el Backend Track de FlyRank y mi formación en Digitalers QA, construí plataformas multi-tenant en FastAPI, stacks PostgreSQL + Redis validados con contract tests, prototipos NFC y suites de automatización en Selenium/TestNG.',
      metrics: [
        { value: '3ER AÑO', label: 'UTN ISI' },
        { value: '19+', label: 'REPOS GITHUB' },
        { value: '31/31', label: 'TESTS PASS' },
      ],
      neofetch: {
        os: 'Sakura_OS v2.6 (Linux)',
        role: 'QA Automation & Backend Dev',
        edu: 'UTN FRRe · Ing. Sistemas',
        repos: '19 (github.com/bonseq)',
        stack: 'Python · FastAPI · Java · Selenium',
      },
    },
    skills: {
      windowLabel: '04 | SKILLS / TECH STACK',
      subtitle: 'Enfocada en fiabilidad backend, automatización de pruebas y flujos en Linux/Docker.',
    },
    projects: {
      windowLabel: '05 | PROYECTOS',
      filters: [
        { id: 'all', label: '[TODOS]' },
        { id: 'flyrank', label: '[FLYRANK]' },
        { id: 'qa', label: '[QA]' },
        { id: 'systems', label: '[UTN · SISTEMAS]' },
      ],
      inspectBtn: 'VER DETALLE',
      repoBtn: 'GITHUB ↗',
      modalHighlights: 'PUNTOS CLAVE DE INGENIERÍA & QA',
      modalClose: '[ ESC / CERRAR ]',
    },
    activity: {
      windowLabel: '06 | ACTIVIDAD GITHUB (github.com/bonseq)',
      less: 'Menos',
      more: 'Más',
      contribSuffix: 'Contribuciones este año',
      statRepos: 'Repos públicos',
      statCapstones: 'Capstones FlyRank',
      statFocus: 'Enfoque',
      statFocusVal: 'QA + Backend',
      liveSync: 'EN VIVO',
      snapshotSync: 'DATOS VERIFICADOS',
      gitLogCmd: '$ git log --oneline -n 4',
    },
    contact: {
      windowLabel: '07 | CONTACTO',
      formHeader: '[CONTACT_FORM]',
      nameLabel: '[NOMBRE]',
      emailLabel: '[EMAIL]',
      messageLabel: '[MENSAJE]',
      namePlaceholder: 'Tu nombre o equipo',
      emailPlaceholder: 'vos@empresa.com',
      messagePlaceholder: 'Contame sobre el puesto de QA / Backend o tu proyecto...',
      sendBtn: '[ ENVIAR MENSAJE ✉ ]',
      copyEmail: 'COPIAR EMAIL',
      copiedEmail: 'COPIADO ✓',
      sentStatus: '[OK] Abriendo tu cliente de correo hacia julianabonguan50@gmail.com.',
      validationError: '[ERR] Por favor completá tu nombre, un email válido y tu mensaje.',
    },
    footer: {
      line: 'SAKURA_OS v2.6 // Juliana Bonguan (bonseq) · Listo para GitHub Pages',
    },
  },
};
