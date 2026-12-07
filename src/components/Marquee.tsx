const words = [
  "ASP.NET Core",
  "Angular",
  "Next.js",
  "PostgreSQL",
  "Kafka",
  "Redis",
  "SignalR",
  "Docker",
  "Gemini API",
  "Tailwind CSS",
];

/** A slow, endless strip of the stack. The second copy is hidden from screen readers; motion stops for reduced-motion users. */
export default function Marquee() {
  return (
    <div
      className="marquee overflow-hidden border-y border-line bg-panel py-5"
      role="img"
      aria-label={`Stack: ${words.join(", ")}`}
    >
      <div className="marquee-track flex w-max items-center" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {words.map((w) => (
              <span key={w} className="flex items-center">
                <span className="px-8 font-display text-[clamp(26px,3.4vw,40px)] font-bold tracking-tight text-ink">
                  {w}
                </span>
                <span className="text-[22px] text-accent">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
