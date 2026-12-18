/* ==========================================================================
   bonseq // Juliana Bonguan — Verified Portfolio Data (EN / ES)
   Sources:
   - https://github.com/bonseq (FlyRank Capstones, Digitalers QA, UTN repos)
   - https://github.com/FRRe-DS/2026-02-TPI (UTN Software Dev TPI — M3 Drivers)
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
  publicRepos: 20,
};

// Clean technology categories (no percentage bars, per UX/UI spec)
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
      'Ruff / CI Testing',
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
      'Django',
      'Java',
      'Microservices',
      'RabbitMQ',
      'REST APIs & JWT',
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
      'AWS (In Progress)',
      'Bash & OpenSSH',
    ],
  },
];

// Featured projects (7 cards -> 2+2+2+1 leaving bottom-right space open for bamboo art!)
export const PROJECTS = [
  {
    id: 'flyrank-widget',
    categories: ['flyrank'],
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
    id: 'uber-drivers-m3',
    categories: ['qa', 'systems'],
    tag: { en: '[UTN · MICROSERVICES / TDD]', es: '[UTN · MICROSERVICIOS / TDD]' },
    title: 'M3 — DRIVERS & VEHICLES (UBER CLONE)',
    stack: ['Java', 'Microservices', 'RabbitMQ', 'PostgreSQL', 'Docker', 'TDD / Contract Tests'],
    repoUrl: 'https://github.com/FRRe-DS/2026-02-TPI',
    visual: 'pulse-m3',
    summary: {
      en: 'Drivers & Vehicles microservice (M3) for a distributed Uber-clone built in UTN Software Development (20+ commits & merged PRs). Manages driver onboarding, document validation states, live availability sync with M4, and RabbitMQ ride events from M6 under strict TDD.',
      es: 'Microservicio de Conductores y Vehículos (M3) para un clon distribuido de Uber en Desarrollo de Software UTN (+20 commits y PRs mergeados). Gestiona habilitación, documentación vencida, disponibilidad en mapa con M4 y eventos de viaje de M6 por RabbitMQ con TDD estricto.',
    },
    highlights: {
      en: [
        'Implemented RabbitMQ consumer for M6 trip events & CI test broker setup (PR #26)',
        'Built driver eligibility rules: expired docs move status to OBSERVADA and remove driver from M4 offers',
        'Unified availability flows, M1/M5 auth token integration & 2s SLA contract tests (SolicitudesContractTest)',
      ],
      es: [
        'Implementación de consumo de eventos de viaje de M6 por RabbitMQ y entorno de CI de pruebas (PR #26)',
        'Reglas de habilitación: documentación vencida pasa a OBSERVADA y M4 deja de ofrecer al conductor',
        'Unificación de disponibilidad (PR #27), tokens con M1/M5 y contract tests de 2s en CI (SolicitudesContractTest)',
      ],
    },
  },
  {
    id: 'docat',
    categories: ['flyrank'],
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
    categories: ['flyrank', 'qa'],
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
    categories: ['qa'],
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
    categories: ['systems'],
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
    categories: ['systems'],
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

// Certifications & Learning Timeline (images placed inside ./certs/)
export const CERTIFICATIONS = [
  {
    id: 'aws',
    status: 'upcoming',
    date: { en: 'UPCOMING · 2027', es: 'PRÓXIMAMENTE · 2027' },
    issuer: 'AWS · AMAZON WEB SERVICES',
    title: {
      en: 'AWS Cloud Certification',
      es: 'Certificación en AWS',
    },
    description: {
      en: 'Cloud infrastructure, core AWS compute/storage services, IAM security, and production deployment best practices.',
      es: 'Arquitectura en la nube, servicios principales de AWS, seguridad IAM y despliegue de aplicaciones en producción.',
    },
    file: 'certs/aws-certification.png',
  },
  {
    id: 'flyrank-backend-ai',
    status: 'upcoming',
    date: { en: 'IN PROGRESS · DEC 2026', es: 'EN CURSO · DIC 2026' },
    issuer: 'FLYRANK',
    title: {
      en: 'Backend Engineer with AI',
      es: 'Backend Engineer con IA',
    },
    description: {
      en: 'Production backend architecture with FastAPI, PostgreSQL, Docker, automated contract verification, and AI-assisted engineering workflows.',
      es: 'Ingeniería backend en producción con FastAPI, PostgreSQL, Docker, contract testing automatizado y flujos asistidos por IA.',
    },
    file: 'certs/flyrank-backend-ai.png',
  },
  {
    id: 'flyrank-ai-fluency',
    status: 'upcoming',
    date: { en: 'IN PROGRESS · DEC 2026', es: 'EN CURSO · DIC 2026' },
    issuer: 'FLYRANK',
    title: {
      en: 'AI Fluency',
      es: 'AI Fluency',
    },
    description: {
      en: 'Applied AI literacy, structured prompting, critical output evaluation, and integrating AI tools safely into software workflows.',
      es: 'Uso aplicado de IA, prompting estructurado, evaluación crítica de salidas e integración responsable en flujos de ingeniería.',
    },
    file: 'certs/flyrank-ai-fluency.png',
  },
  {
    id: 'qa-automation',
    status: 'verified',
    date: { en: 'OCT 2026', es: 'OCT 2026' },
    issuer: 'QA AUTOMATION · DIGITALERS',
    title: {
      en: 'QA Automation & Testing',
      es: 'Certificación en QA Automation',
    },
    description: {
      en: 'Automated end-to-end web testing with Java, Selenium WebDriver, TestNG suites, JUnit assertions, and Maven project workflows.',
      es: 'Automatización de pruebas web E2E con Java, Selenium WebDriver, suites TestNG, aserciones en JUnit y gestión con Maven.',
    },
    file: 'certs/qa-automation-2026.png',
  },
  {
    id: 'django-informatorio',
    status: 'verified',
    date: { en: 'OCT 2024', es: 'OCT 2024' },
    issuer: 'INFORMATORIO · CHACO',
    title: {
      en: 'Web Development with Django',
      es: 'Desarrollo Web con Django',
    },
    description: {
      en: 'Backend & full-stack Python web development using Django, MTV architecture, ORM modeling, authentication, and relational databases.',
      es: 'Desarrollo web en Python con Django, arquitectura MTV, modelado ORM, autenticación y bases de datos relacionales.',
    },
    file: 'certs/django-informatorio-2024.png',
  },
  {
    id: 'hardware-tech',
    status: 'verified',
    date: { en: '2023', es: '2023' },
    issuer: 'TECHNICAL CERTIFICATION',
    title: {
      en: 'General Hardware Repair Technician',
      es: 'Técnico Reparador de Hardware General',
    },
    description: {
      en: 'PC & electronic hardware diagnostics, component-level troubleshooting, system assembly, preventive maintenance, and OS deployment.',
      es: 'Diagnóstico de hardware, detección de fallas a nivel de componentes, armado de equipos, mantenimiento e instalación de sistemas operativos.',
    },
    file: 'certs/hardware-technician-2023.png',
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
      certs: 'CERTS',
      contact: 'CONTACT',
    },
    hero: {
      titlePrefix: "HI, I'M bonseq // QA & BACKEND DEV",
      realNameTag: 'Juliana Bonguan · UTN Systems Engineering',
      status1: 'Ensuring software quality with TDD, Selenium & pytest',
      status2: 'Building FastAPI, Django, Microservices & Docker stacks',
      downloadCv: '↓ DOWNLOAD CV',
    },
    mobileMetrics: [
      { value: '20+', label: 'REPOS' },
      { value: '6', label: 'CERTS' },
      { value: '31/31', label: 'TESTS' },
    ],
    about: {
      windowLabel: '03 | ABOUT ME',
      heading: '*。°☆ ABOUT ME ☆°。*',
      p1: 'I am Juliana Bonguan (bonseq), a QA Automation & Backend Developer and 3rd-year Systems Engineering student at UTN FRRe. I combine rigorous software testing discipline with clean, containerized backend architecture.',
      p2: 'From my FlyRank internship capstones and Digitalers QA training to distributed Java microservices with RabbitMQ & TDD at UTN—plus my Django foundation from Informatorio—I build reliable, verifiable systems.',
      metrics: [
        { value: '3RD YR', label: 'UTN ISI' },
        { value: '20+', label: 'GITHUB REPOS' },
        { value: '6', label: 'CERTS TRACK' },
      ],
      neofetch: {
        os: 'Sakura_OS v2.6 (Linux)',
        role: 'QA Automation & Backend Dev',
        edu: 'UTN FRRe · Systems Eng.',
        repos: '20 (github.com/bonseq)',
        stack: 'Python · FastAPI · Django · Java · Selenium',
      },
    },
    skills: {
      windowLabel: '04 | SKILLS / TECH STACK',
      subtitle: 'Focused on backend reliability, automated testing, microservices, and clean Linux/Docker workflows.',
    },
    projects: {
      windowLabel: '05 | PROJECTS',
      filters: [
        { id: 'all', label: '[ALL]' },
        { id: 'flyrank', label: '[FLYRANK]' },
        { id: 'qa', label: '[QA · TDD]' },
        { id: 'systems', label: '[UTN · SYSTEMS]' },
      ],
      inspectBtn: 'INSPECT',
      repoBtn: 'GITHUB ↗',
      modalHighlights: 'KEY ENGINEERING & QA HIGHLIGHTS',
      modalClose: '[ ESC / CLOSE ]',
    },
    certs: {
      windowLabel: '06 | CERTIFICATIONS & TIMELINE',
      heading: '06 | CERTIFICATIONS TIMELINE',
      verifiedBadge: '[✓ VERIFIED]',
      upcomingBadge: '[◌ IN PROGRESS]',
      summaryVerified: 'Verified',
      summaryUpcoming: 'In Progress / Upcoming',
      showBtn: 'SHOW ↗',
      folderHint: 'Certificates directory: ./certs/',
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
      certs: 'CERTIFICADOS',
      contact: 'CONTACTO',
    },
    hero: {
      titlePrefix: 'HOLA, SOY bonseq // QA & BACKEND DEV',
      realNameTag: 'Juliana Bonguan · Ing. en Sistemas UTN',
      status1: 'Asegurando calidad de software con TDD, Selenium y pytest',
      status2: 'Construyendo FastAPI, Django, Microservicios y Docker',
      downloadCv: '↓ DESCARGAR CV',
    },
    mobileMetrics: [
      { value: '20+', label: 'REPOS' },
      { value: '6', label: 'CERTS' },
      { value: '31/31', label: 'TESTS' },
    ],
    about: {
      windowLabel: '03 | SOBRE MÍ',
      heading: '*。°☆ SOBRE MÍ ☆°。*',
      p1: 'Soy Juliana Bonguan (bonseq), Desarrolladora Backend & QA Automation y estudiante de 3er año de Ingeniería en Sistemas de Información en la UTN FRRe. Combino disciplina en testing de software con arquitecturas backend limpias y dockerizadas.',
      p2: 'Desde mis capstones en FlyRank y certificación QA hasta el desarrollo de microservicios distribuidos en Java con RabbitMQ y TDD en UTN—sumado a mi base en Django con Informatorio—me enfoco en sistemas fiables y verificables.',
      metrics: [
        { value: '3ER AÑO', label: 'UTN ISI' },
        { value: '20+', label: 'REPOS GITHUB' },
        { value: '6', label: 'CERTIFICADOS' },
      ],
      neofetch: {
        os: 'Sakura_OS v2.6 (Linux)',
        role: 'QA Automation & Backend Dev',
        edu: 'UTN FRRe · Ing. Sistemas',
        repos: '20 (github.com/bonseq)',
        stack: 'Python · FastAPI · Django · Java · Selenium',
      },
    },
    skills: {
      windowLabel: '04 | SKILLS / TECH STACK',
      subtitle: 'Enfocada en fiabilidad backend, automatización de pruebas, microservicios y flujos Linux/Docker.',
    },
    projects: {
      windowLabel: '05 | PROYECTOS',
      filters: [
        { id: 'all', label: '[TODOS]' },
        { id: 'flyrank', label: '[FLYRANK]' },
        { id: 'qa', label: '[QA · TDD]' },
        { id: 'systems', label: '[UTN · SISTEMAS]' },
      ],
      inspectBtn: 'VER DETALLE',
      repoBtn: 'GITHUB ↗',
      modalHighlights: 'PUNTOS CLAVE DE INGENIERÍA & QA',
      modalClose: '[ ESC / CERRAR ]',
    },
    certs: {
      windowLabel: '06 | CERTIFICADOS & LÍNEA DE TIEMPO',
      heading: '06 | LÍNEA DE TIEMPO DE CERTIFICADOS',
      verifiedBadge: '[✓ VERIFICADO]',
      upcomingBadge: '[◌ EN CURSO]',
      summaryVerified: 'Verificados',
      summaryUpcoming: 'En curso / Próximos',
      showBtn: 'VER ↗',
      folderHint: 'Carpeta de certificados: ./certs/',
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
