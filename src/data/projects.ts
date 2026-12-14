// Personal and side projects shown in the "Projects" section. Every line here is checked against the project's own
// repository: do not add claims the code cannot back up. Screenshots live in public/projects/ (desktop 1280 wide, phone
// 540 wide, taken from each app running with made-up demo data): the first one shows on the tile, all of them in the
// story. Tiles without `shots` show the art glyph.

export type Tone = "violet" | "yellow" | "teal" | "ink";

export type Shot = { src: string; width: number; height: number; alt: string; phone?: boolean };

export type Project = {
  id: string;
  tone: Tone;
  tag: string;
  year: string;
  name: string;
  kind: string;
  art: string;
  summary: string;
  role: string;
  period: string;
  status: string;
  built: string[];
  stack: string[];
  shots?: Shot[];
};

export const toneClass: Record<Tone, string> = {
  violet: "bg-tile-violet text-white",
  yellow: "bg-tile-yellow text-ink",
  teal: "bg-tile-teal text-ink",
  ink: "bg-tile-ink text-white",
};

export const projects: Project[] = [
  {
    id: "friday",
    tone: "violet",
    tag: "AI · Voice",
    year: "2026",
    name: "Friday",
    kind: "AI assistant inside a mobile app",
    art: "◐",
    summary:
      "A personal assistant that lives at the top of an app's chat tab: it knows the user's real numbers, runs app actions by command, and can take a live voice and video call.",
    role: "Solo — app, backend and AI integration",
    period: "Nov 2026 – ongoing",
    status: "Built and in daily use",
    built: [
      "Live voice and video call with Gemini Live. The server hands the phone a short-lived token, so the real API key never leaves the server.",
      "Instant on-phone commands that never wait for a model, so the assistant still answers when the AI service is down or out of quota.",
      "The app's own data (today's numbers, goals, history) is sent with each question, so answers are about the user's real data, not generic advice.",
      "The AI can operate the app: log water, save weight, sync steps. Anything that needs a screen becomes a tap button instead of a guess.",
      "A status orb that shows listening, thinking and speaking, a typewriter-style reply, and optional spoken replies.",
    ],
    stack: ["JavaScript", "Gemini API", "Gemini Live", "Serverless API", "Android"],
    shots: [
      { src: "/projects/friday-1.webp", width: 540, height: 1169, alt: "Friday at the top of the chat tab: the orb, a greeting and suggestions", phone: true },
      { src: "/projects/friday-2.webp", width: 540, height: 1169, alt: "A short exchange with Friday about the day's numbers", phone: true },
    ],
  },
  {
    id: "fitfam",
    tone: "yellow",
    tag: "Mobile · PWA",
    year: "2026",
    name: "FitFam",
    kind: "Fitness and nutrition app",
    art: "F",
    summary:
      "A fitness app for a group of users: log food and activity, snap a meal photo to estimate the nutrition, and keep each other on track with shared boards.",
    role: "Solo — product, app, backend",
    period: "Nov 2026 – ongoing",
    status: "Built and running — web app and Android app",
    built: [
      "Meal photo to nutrition: Gemini reads the plate, and the app breaks protein, carbs, fat and fibre down per food.",
      "English, Hindi and Gujarati interface.",
      "Installable web app plus an Android build with push notifications and a step counter that uploads steps even when the app is closed.",
      "Shared groups and boards, with data synced across devices through Redis.",
      "The AI key stays on the server; the phone only talks to the app's own API.",
    ],
    stack: ["JavaScript", "PWA", "Android", "Gemini API", "Redis", "Vercel"],
    shots: [
      { src: "/projects/fitfam-1.webp", width: 540, height: 1169, alt: "FitFam today screen with the day's numbers", phone: true },
      { src: "/projects/fitfam-2.webp", width: 540, height: 1169, alt: "Food log with a per-food nutrition breakdown", phone: true },
      { src: "/projects/fitfam-3.webp", width: 540, height: 1169, alt: "A weekly challenge between two users: points, steps and streaks", phone: true },
    ],
  },
  {
    id: "hivemedia",
    tone: "teal",
    tag: "Client website",
    year: "2026",
    name: "Hive Media",
    kind: "Website for a digital marketing agency",
    art: "H",
    summary:
      "The website for a digital marketing agency, built on the agency's own logo and colours. A coming-soon page is built; the full site follows once the client's content arrives.",
    role: "Designer and developer",
    period: "Aug 2026 – ongoing",
    status: "Coming-soon page built · full site waiting on client content",
    built: [
      "Brand colours taken from the client's logo, with the rule that yellow is only used behind black text. All text pairs checked for WCAG AA contrast.",
      "Every route prerendered to static files, deployed on Cloudflare with auto-deploy on each push.",
      "The logo arrived as JPEGs with a grey background, so the bee mark was redrawn as a clean vector.",
      "Built so the full pages can be added one by one as content arrives.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare"],
    shots: [
      { src: "/projects/hivemedia-1.webp", width: 1280, height: 800, alt: "Hive Media coming-soon page on a laptop" },
      { src: "/projects/hivemedia-2.webp", width: 1280, height: 800, alt: "Hive Media services section" },
      { src: "/projects/hivemedia-3.webp", width: 540, height: 1169, alt: "Hive Media on a phone", phone: true },
    ],
  },
  {
    id: "music-player",
    tone: "ink",
    tag: "Full-stack · .NET",
    year: "2026",
    name: "Music player",
    kind: "Streaming my own library to laptop and phone",
    art: "♪",
    summary:
      "A personal music app: scan a folder of mp3 files, search, queue, seek, and play on the laptop or an Android phone, built to learn ASP.NET Core, PostgreSQL and Angular properly.",
    role: "Solo — database, API, web app and Android app",
    period: "Oct 2026 – ongoing",
    status: "Built and running — web app and Android app",
    built: [
      "Streaming with HTTP range requests, so seeking works instantly.",
      "Database-first PostgreSQL: the schema and the queries are written as SQL migrations and functions, called through plain ADO.NET.",
      "Automated tests at three levels: xUnit against a real database, Vitest for the web app, and end-to-end.",
      "Docker for the database, and the Android app can check for and install its own updates.",
    ],
    stack: ["ASP.NET Core", "Angular", "PostgreSQL", "Docker", "xUnit"],
    shots: [
      { src: "/projects/music-1.webp", width: 1280, height: 800, alt: "Music library with search and a track playing" },
      { src: "/projects/music-2.webp", width: 1280, height: 800, alt: "The play queue over the now-playing screen" },
      { src: "/projects/music-3.webp", width: 540, height: 1169, alt: "Now playing on a phone", phone: true },
    ],
  },
  {
    id: "denials",
    tone: "violet",
    tag: "Case study · .NET · AI",
    year: "2026",
    name: "Denials Command Center",
    kind: "Insurance-denials dashboard for a medical practice",
    art: "$",
    summary:
      "A case study on realistic sample data: answers a practice manager's three Monday questions. How much money is stuck in denied claims and how much can still be recovered, why claims are denied and what was preventable, and what each person should work on today.",
    role: "Solo — data, backend, frontend and AI evaluation",
    period: "Oct 2026",
    status: "Built — runs with one docker compose command",
    built: [
      "Ingests 1,222 claims, four payer remittance files and a messy Excel tracker; 43 data problems found and logged (a resent file, reversals, duplicate rows, mixed date formats).",
      ".NET 9 minimal API with a pure logic library and a CLI; PostgreSQL with idempotent ingest, work state and an audit log.",
      "Manager dashboard, specialist work queue, claim page, and a guided, subtitled walkthrough.",
      "Gemini writes appeal notes and gives a second opinion, with citation checks, no patient data sent and a rules-only fallback; measured on 40 labelled denials.",
      "30 automated tests, including reconciliation to the cent.",
    ],
    stack: [".NET 9", "PostgreSQL", "React", "TypeScript", "Gemini API", "Docker"],
    shots: [
      { src: "/projects/denials-1.webp", width: 1280, height: 800, alt: "Manager dashboard: money stuck in denials and how much is recoverable" },
      { src: "/projects/denials-2.webp", width: 1280, height: 800, alt: "A specialist's work queue for today" },
      { src: "/projects/denials-3.webp", width: 1280, height: 800, alt: "A claim page with the denial reason and next step" },
    ],
  },
  {
    id: "demo-store",
    tone: "yellow",
    tag: "E-commerce · Next.js",
    year: "2026",
    name: "Demo Store",
    kind: "Clothing store with cart and test-mode payments",
    art: "₹",
    summary:
      "A small online clothing store: search, category pages with filters, deals, product pages with size selection, a bag and a checkout with Razorpay test-mode payments.",
    role: "Solo — design and development",
    period: "Oct 2026",
    status: "Built as a demo — fictional products and prices",
    built: [
      "The server re-prices the cart (the browser sends only product and quantity), and checks the Razorpay HMAC-SHA256 signature before the order is confirmed.",
      "Every catalogue page prerendered, with titles, canonical URLs, Product JSON-LD, sitemap and robots.txt.",
      "Bag saved on the device: add, change quantity, remove.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Razorpay"],
    shots: [
      { src: "/projects/store-1.webp", width: 1280, height: 720, alt: "Store home page with offers" },
      { src: "/projects/store-2.webp", width: 1280, height: 720, alt: "Category page with size, price and rating filters" },
      { src: "/projects/store-3.webp", width: 1280, height: 720, alt: "The bag with sizes, quantities and subtotal" },
    ],
  },
  {
    id: "watchlist",
    tone: "teal",
    tag: "PWA · Serverless",
    year: "2026",
    name: "Watchlist",
    kind: "Films and series to watch, ranked by real ratings",
    art: "★",
    summary:
      "An installable watchlist that pulls IMDb, Rotten Tomatoes, Metacritic and TMDB scores, combines them into one number, and ranks what to watch next. Syncs between devices with a code.",
    role: "Solo — app and serverless API",
    period: "Oct – Nov 2026",
    status: "Built and in daily use",
    built: [
      "One 0–100 score from four sources, pulled toward the middle when few people have voted, cached for 30 days.",
      "The matched title and an IMDb link are shown, with a fuzzy-search fallback and a Fix match button, so every score can be checked.",
      "Sync between devices: per-item last-write-wins merge, deletes kept as tombstones.",
      "Works offline, installs to the home screen, follows the system light/dark setting.",
    ],
    stack: ["JavaScript", "PWA", "Vercel Functions", "Redis", "OMDb", "TMDB"],
    shots: [
      { src: "/projects/watchlist-3.webp", width: 1280, height: 800, alt: "The list on a laptop: scores from four sources on every title" },
      { src: "/projects/watchlist-1.webp", width: 540, height: 1169, alt: "Top picks ranked by the combined score", phone: true },
      { src: "/projects/watchlist-2.webp", width: 540, height: 1169, alt: "Watched titles with matched IMDb entries and scores", phone: true },
    ],
  },
  {
    id: "prep",
    tone: "ink",
    tag: "Learning platform · PWA",
    year: "2026",
    name: "Prep",
    kind: "Interactive lessons, a code lab and interview prep",
    art: "{ }",
    summary:
      "A learning platform: animated predict-first lessons, a code lab that runs your JavaScript against tests in the browser, a daily logic problem, decision drills and interview prep, with an hourly question pushed to the phone.",
    role: "Solo — content, app and push service",
    period: "Sep 2026 – ongoing",
    status: "Built and in daily use — web app and Android app",
    built: [
      "Code Lab: tests run in a Web Worker, approach first, then a ladder of hints; an optional AI tutor never gives away the solution.",
      "Web Push every hour and a short quiz every fourth hour, even with the app closed, with quiet hours and a control screen that says why a push will or will not arrive.",
      "A checker runs every reference solution against its tests before content ships.",
    ],
    stack: ["JavaScript", "PWA", "Web Workers", "Web Push", "Redis", "Android"],
    shots: [
      { src: "/projects/prep-1.webp", width: 1280, height: 800, alt: "Prep home with its five areas" },
      { src: "/projects/prep-2.webp", width: 1280, height: 800, alt: "Code Lab with code and passing tests" },
      { src: "/projects/prep-3.webp", width: 540, height: 1169, alt: "An animated lesson on a phone", phone: true },
    ],
  },
];
