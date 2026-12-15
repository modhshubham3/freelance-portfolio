import { btnGhostCls, btnPrimaryCls, WHATSAPP_URL } from "./ui";
import TrackedLink from "./TrackedLink";
import { EXPERIENCE_LABEL, FULLTIME_LABEL } from "./lib/experience";

const stats = [
  { value: "~700", label: "vehicles live-tracked on a platform I develop" },
  { value: "~6M", label: "GPS packets ingested every day" },
  { value: "3", label: "government transport authorities served" },
  { value: EXPERIENCE_LABEL, label: `years of experience (${FULLTIME_LABEL} full-time + 7 mo internship)` },
];

// Decorative tiles: tilt, colour and float delay are per tile.
const tiles = [
  { glyph: "</>", cls: "bg-tile-violet text-white", r: "-8deg", delay: "0s" },
  { glyph: "₹", cls: "bg-tile-yellow text-ink", r: "6deg", delay: "0.8s" },
  { glyph: "→", cls: "bg-tile-ink text-white", r: "-4deg", delay: "1.6s" },
  { glyph: EXPERIENCE_LABEL, cls: "border-2 border-ink bg-panel text-ink", r: "9deg", delay: "2.4s" },
];

export default function Hero() {
  return (
    <header>
      <div className="mx-auto max-w-[1080px] px-7 pb-10 pt-[76px] max-[640px]:pt-12">
        <div className="rise rise-1 font-mono text-[12.5px] uppercase tracking-[0.2em] text-accent">
          Freelance .NET &amp; Full-Stack Developer · Ahmedabad, India · Remote worldwide
        </div>
        <h1 className="rise rise-2 mt-6 max-w-[15ch] text-balance font-display text-[clamp(44px,8.2vw,104px)] font-extrabold leading-[0.98] tracking-[-0.035em] max-[640px]:max-w-none">
          Stores, apps &amp; APIs that ship on time —{" "}
          <span className="font-serif font-normal italic tracking-[-0.01em] text-accent">
            and stay fast after launch.
          </span>
        </h1>

        <div className="mt-10 grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-end gap-10 max-[900px]:grid-cols-1">
          <div>
            <p className="rise rise-3 max-w-[54ch] text-[18.5px] text-muted">
              I&rsquo;m Shubham, a full-stack developer from India. By day I keep a live platform
              tracking ~700 city buses running in production — your project gets the same
              discipline: clear scope, weekly demos, and code that doesn&rsquo;t fall over after
              handover.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3.5">
              <a href="#contact" className={btnPrimaryCls}>
                Start a project →
              </a>
              <TrackedLink
                event="whatsapp_click"
                where="hero"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={btnGhostCls}
              >
                WhatsApp me
              </TrackedLink>
              <a href="#projects" className={btnGhostCls}>
                See projects
              </a>
              <a href="/stadium/" className={btnGhostCls}>
                Walk the 3D stadium ✦
              </a>
            </div>
            <TrackedLink
              event="stadium_open"
              where="hero"
              href="https://stadium-3d-demo.vercel.app"
              target="_blank"
              rel="noopener"
              className="rise rise-4 mt-6 inline-flex max-w-full items-center gap-3.5 rounded-2xl border-2 border-ink bg-tile-yellow px-5 py-3.5 text-ink no-underline shadow-card transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span aria-hidden="true" className="text-[26px] leading-none">🏏</span>
              <span className="flex min-w-0 flex-col text-left">
                <span className="text-[16.5px] font-extrabold">See my work in a 3D stadium</span>
                <span className="text-[13.5px]">I&rsquo;m in the dugout, my projects are on the big screens, and a match is on. Built with three.js.</span>
              </span>
              <span aria-hidden="true" className="ml-1 text-[20px]">→</span>
            </TrackedLink>
            <div className="rise rise-5 mt-8 flex flex-wrap gap-x-7 gap-y-2 font-mono text-[12.5px] text-muted">
              <span>✓ Replies within 24 hours</span>
              <span>✓ IST — overlaps EU afternoons &amp; US East mornings</span>
              <span>✓ Fixed-price or hourly</span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="rise rise-4 flex justify-end gap-3.5 pb-3 max-[900px]:justify-start max-[900px]:pt-4"
          >
            {tiles.map((t) => (
              <div
                key={t.glyph}
                className={`float-tile flex h-[104px] w-[104px] items-center justify-center rounded-[22px] font-mono text-[28px] font-semibold shadow-card max-[640px]:h-[72px] max-[640px]:w-[72px] max-[640px]:text-[20px] ${t.cls}`}
                style={{ "--r": t.r, animationDelay: t.delay, transform: `rotate(${t.r})` } as React.CSSProperties}
              >
                {t.glyph}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1080px] px-7 pb-[72px]">
        <aside className="rise rise-5 rounded-3xl bg-dark p-8 text-dark-ink max-[640px]:p-6">
          <div className="font-mono text-[11.5px] uppercase tracking-[0.18em] text-dark-accent">
            Production background — my day job
          </div>
          <dl className="mt-6 grid grid-cols-4 gap-6 max-[900px]:grid-cols-2">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-[clamp(30px,4vw,44px)] font-extrabold tabular-nums tracking-tight">
                  {s.value}
                </dd>
                <dt className="mt-1 text-[14px] leading-snug text-dark-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-6 border-t border-dark-line pt-4 text-[13px] text-dark-muted">
            Enterprise transit platforms (ITMS) for Indian transport authorities — shown as
            background; client work stays confidential.{" "}
            <a
              href="https://www.linkedin.com/in/shubham-modh-26a23021b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark-accent underline-offset-2 hover:underline"
            >
              Verify me on LinkedIn ↗
            </a>
          </p>
        </aside>
      </div>
    </header>
  );
}
