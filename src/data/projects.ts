// Personal and side projects shown in the "Projects" section. Every line here is checked against the project's own
// repository: do not add claims the code cannot back up. To show a screenshot on a tile, drop an image into
// public/projects/ and set `shot` (path from /public, e.g. "/projects/fitfam.png"); tiles without one show the art glyph.

export type Tone = "violet" | "yellow" | "teal" | "ink";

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
  shot?: { src: string; width: number; height: number; alt: string };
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
  },
];
