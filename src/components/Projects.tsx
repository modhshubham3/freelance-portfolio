"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects, toneClass, type Project, type Shot } from "@/data/projects";
import Reveal from "./Reveal";
import { btnPrimaryCls, Chip, SectionHead } from "./ui";

// a screenshot in a browser frame (desktop) or a phone frame
function Framed({ s, sizes, priority }: { s: Shot; sizes: string; priority?: boolean }) {
  if (s.phone)
    return (
      <div className="mx-auto w-[min(46%,220px)] overflow-hidden rounded-[26px] border-[6px] border-[#111] bg-[#111] shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
        <Image src={s.src} width={s.width} height={s.height} alt={s.alt} sizes="220px" priority={priority} className="block h-auto w-full rounded-[20px]" />
      </div>
    );
  return (
    <div className="overflow-hidden rounded-xl border border-black/15 bg-white shadow-[0_18px_40px_rgba(0,0,0,0.25)]">
      <div className="flex gap-1.5 bg-[#ececf3] px-3 py-2" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-[#c9c9d6]" />
        <span className="h-2 w-2 rounded-full bg-[#c9c9d6]" />
        <span className="h-2 w-2 rounded-full bg-[#c9c9d6]" />
      </div>
      <Image src={s.src} width={s.width} height={s.height} alt={s.alt} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </div>
  );
}

function Tile({ p, index, onOpen }: { p: Project; index: number; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${p.name}: read the story`}
      className={`lift group relative flex min-h-[380px] flex-col overflow-hidden rounded-[28px] border border-transparent p-7 text-left shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${toneClass[p.tone]}`}
    >
      <div className="flex items-center justify-between font-mono text-[11.5px] uppercase tracking-[0.16em]">
        <span>{p.tag}</span>
        <span>
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {p.shots?.length ? (
        <div className="mt-6">
          <Framed s={p.shots[0]} sizes="(max-width: 760px) 100vw, 480px" />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 top-10 select-none font-serif text-[220px] italic leading-none opacity-[0.16] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-4deg]"
        >
          {p.art}
        </div>
      )}

      <div className="mt-auto pt-10">
        <h3 className="font-display text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
          {p.name}
        </h3>
        <p className="mt-2 max-w-[34ch] text-[15.5px] font-medium">{p.kind}</p>
        <span className="mt-5 inline-flex items-center gap-2 border-b border-current pb-0.5 text-[14.5px] font-bold">
          Read the story <span aria-hidden="true">→</span>
        </span>
      </div>
    </button>
  );
}

function Story({ p, onClose }: { p: Project; onClose: () => void }) {
  return (
    <div>
      <div className={`relative rounded-[22px] p-8 pb-10 max-[640px]:p-6 max-[640px]:pb-8 ${toneClass[p.tone]}`}>
        <div className="font-mono text-[11.5px] uppercase tracking-[0.16em]">
          {p.tag} · {p.year}
        </div>
        <h3 className="mt-16 font-display text-[clamp(40px,7vw,72px)] font-extrabold leading-none tracking-[-0.035em]">
          {p.name}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-bg px-4 py-2 text-[13.5px] font-bold text-ink hover:bg-white"
        >
          Close ×
        </button>
      </div>

      <div className="px-3 pb-3 pt-7 max-[640px]:px-1">
        <dl className="grid grid-cols-3 gap-6 border-b border-line pb-6 max-[760px]:grid-cols-1 max-[760px]:gap-4">
          {[
            ["Role", p.role],
            ["Period", p.period],
            ["Status", p.status],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{k}</dt>
              <dd className="mt-1 text-[15.5px] font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 max-w-[60ch] font-serif text-[clamp(22px,2.6vw,28px)] leading-[1.3]">{p.summary}</p>

        {p.shots?.length ? (
          <>
            <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Screenshots</h4>
            <div className="mt-3 grid grid-cols-2 items-start gap-4 max-[640px]:grid-cols-1">
              {p.shots.map((s) => (
                <figure key={s.src} className="m-0">
                  <a href={s.src} target="_blank" rel="noopener" aria-label={`${s.alt} (opens the full-size image)`} className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                    <Framed s={s} sizes="(max-width: 640px) 100vw, 440px" />
                  </a>
                  <figcaption className="mt-2 text-center text-[13px] text-muted">{s.alt}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-3 text-[12.5px] text-muted">Real screens of the app, shown with made-up demo data.</p>
          </>
        ) : null}

        <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">What I built</h4>
        <ul className="mt-3 grid list-none gap-2.5">
          {p.built.map((b) => (
            <li key={b} className="text-[15.5px] text-muted">
              <span className="mr-2 text-ok">✓</span>
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-6">
          <a href="#contact" onClick={onClose} className={btnPrimaryCls}>
            Want something like this? →
          </a>
          <span className="text-[13.5px] text-muted">Source code is private. I&rsquo;m happy to walk through it on a call.</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (active !== null && !d.open) d.showModal();
    document.body.style.overflow = active !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  const close = () => dialog.current?.close();
  const current = active !== null ? projects[active] : null;

  return (
    <section id="projects" className="pb-4 pt-[92px]">
      <Reveal className="mx-auto max-w-[1080px] px-7">
        <SectionHead
          label="Projects I've built"
          title="Selected work, built end to end."
          sub="Apps and websites I designed, built and shipped myself, from database to deployment. Click any project for the full story: my role, what I built, and the stack behind it."
        />
        <div className="mt-11 grid grid-cols-2 gap-5 max-[760px]:grid-cols-1">
          {projects.map((p, i) => (
            <Tile key={p.id} p={p} index={i} onOpen={() => setActive(i)} />
          ))}
        </div>
      </Reveal>

      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        aria-label={current ? `${current.name}: project story` : "Project story"}
        className="project-dialog m-auto w-[min(920px,calc(100vw-24px))] max-h-[calc(100dvh-24px)] overflow-y-auto overscroll-contain rounded-[28px] bg-bg p-3 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
      >
        {current ? <Story p={current} onClose={close} /> : null}
      </dialog>
    </section>
  );
}
