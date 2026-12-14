export default function Footer() {
  return (
    <footer className="border-t border-line py-9">
      <div className="mx-auto flex max-w-[1080px] flex-wrap justify-between gap-x-[30px] gap-y-3 px-7 font-mono text-[12.5px] text-muted">
        <span>© 2026 SHUBHAM MODH · FREELANCE .NET &amp; FULL-STACK DEVELOPER</span>
        <span>
          BUILT WITH NEXT.JS &amp; TAILWIND CSS ·{" "}
          <a href="/stadium/" className="text-accent no-underline hover:underline">3D STADIUM</a> WITH THREE.JS ·{" "}
          <a href="/app/ShubhamBuilds-Stadium.apk" className="text-accent no-underline hover:underline">ANDROID APP</a>
        </span>
      </div>
    </footer>
  );
}
