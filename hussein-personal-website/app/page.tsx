import Link from "next/link";
import { AvatarSlot } from "@/components/avatar-slot";
import { DownloadIcon, MicIcon } from "@/components/icons";

const projects = [
  {
    name: "Court Clash",
    blurb: "My most recent full-stack project. [One-line description of what it does.]",
    tags: ["Full-stack", "Docker"],
    link: { label: "GitHub", href: "#" },
  },
  {
    name: "Eventra",
    blurb: "An event ticketing platform, live at eventratickets.com. [One-line description.]",
    tags: ["Ticketing", "Live product"],
    link: { label: "Live site", href: "https://www.eventratickets.com" },
  },
  {
    name: "This portfolio",
    blurb:
      "A RAG model of my work that answers in my voice through a realistic avatar. Self-hosted on a VM with Docker.",
    tags: ["RAG", "Voice + avatar", "Docker"],
    link: { label: "GitHub", href: "#" },
  },
];

const skills = ["Python", "JavaScript", "PostgreSQL", "Java", "C", "Docker"];

const wrap = "mx-auto w-full max-w-[1200px] px-8";
const pill = "rounded-full bg-zinc-100 px-2.5 py-1 text-[13px] text-zinc-700";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <header className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-5`}>
        <a href="#top" className="font-display text-lg font-semibold">
          Hussein Khalil
        </a>
        <nav className="flex flex-wrap items-center gap-2">
          {[
            ["Projects", "#projects"],
            ["About", "#about"],
            ["Résumé", "#resume"],
          ].map(([label, href]) => (
            <a key={href} href={href} className="px-3 py-3 text-[15px] text-zinc-600">
              {label}
            </a>
          ))}
          <Link
            href="/interview"
            className="press inline-flex h-11 items-center rounded-full bg-zinc-900 px-[18px] text-[15px] font-medium text-white"
          >
            Interview me
          </Link>
        </nav>
      </header>

      <section id="top" className={`${wrap} flex flex-wrap items-end gap-x-12 gap-y-8 pt-12`}>
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-6 pb-24">
          <div className="r1 inline-flex items-center gap-2 self-start rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[13px] text-zinc-600">
            <MicIcon size={14} />
            Talk to an AI version of me, in my own voice
          </div>
          <h1 className="r1 font-display text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[68px]">
            Interview me, not just my résumé.
          </h1>
          <p className="r2 max-w-[520px] text-[19px] leading-[1.55] text-zinc-600">
            Computer science at U of T. Ask about my projects, coursework or skills and I&apos;ll
            answer out loud, right here. Or skip to the quick version below.
          </p>
          <div className="r3 mt-2 flex flex-wrap gap-3">
            <Link
              href="/interview"
              className="press inline-flex h-14 items-center gap-2.5 rounded-full bg-[#2F4FD8] px-7 text-[17px] font-semibold text-white hover:bg-[#2340B8]"
            >
              <MicIcon />
              Interview me
            </Link>
            <a
              href="#resume"
              className="press inline-flex h-14 items-center gap-2.5 rounded-full border border-zinc-300 bg-white px-6 text-[17px] font-medium"
            >
              <DownloadIcon />
              Download résumé
            </a>
          </div>
          <a href="#projects" className="self-start py-3 text-sm text-zinc-500">
            In a hurry? The quick version is below ↓
          </a>
        </div>

        <div className="r2 flex min-w-0 flex-[1_1_420px] flex-col items-center gap-4">
          <div className="relative max-w-[340px] rounded-[18px] border border-zinc-200 bg-white px-[18px] py-3.5 text-[17px] leading-[1.45] shadow-[0_8px_24px_-12px_rgba(24,24,27,.2)]">
            Hi, I&apos;m Hussein. Ask me anything about my work.
            <span className="absolute -bottom-[7px] left-1/2 -ml-1.5 size-3 rotate-45 border-b border-r border-zinc-200 bg-white" />
          </div>
          <div className="w-full max-w-[420px]">
            <AvatarSlot />
          </div>
        </div>
      </section>

      <div className={wrap}>
        <div className="h-px bg-zinc-200" />
      </div>

      <section id="projects" className={`${wrap} flex flex-col gap-8 py-[72px]`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[40px] font-semibold leading-[1.1] tracking-[-0.02em]">
            Projects
          </h2>
          <p className="text-[15px] text-zinc-600">
            Every project has an &quot;Ask me about it&quot; shortcut into the interview.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {projects.map((p) => (
            <article key={p.name} className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-3">
              <div className="flex aspect-[16/10] w-full items-center justify-center rounded border border-zinc-200 bg-zinc-100 text-[13px] text-zinc-500">
                {p.name} screenshot
              </div>
              <div className="flex flex-1 flex-col gap-3 px-2 pb-2">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="text-[15px] leading-[1.55] text-zinc-600">{p.blurb}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className={pill}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-1">
                  <Link href="/interview" className="py-2.5 text-[15px] font-medium text-[#2F4FD8]">
                    Ask me about it →
                  </Link>
                  <a href={p.link.href} className="py-2.5 text-[15px] text-zinc-600 underline">
                    {p.link.label}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className={`${wrap} flex flex-wrap gap-12 pb-[72px] pt-10`}>
        <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-4">
          <h2 className="font-display text-[40px] font-semibold leading-[1.1] tracking-[-0.02em]">
            About
          </h2>
          <p className="max-w-[62ch] text-[17px] leading-[1.65] text-zinc-700">
            [Two or three sentences in your own words: what you study, what kind of software you
            like building, and what role you&apos;re looking for.]
          </p>
        </div>
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <h3 className="text-[15px] font-semibold text-zinc-600">Languages and tools</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-[15px]">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="resume" className={`${wrap} pb-[72px]`}>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] border border-zinc-200 bg-white p-10">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-[28px] font-semibold leading-[1.1]">Prefer a PDF?</h2>
            <p className="text-base text-zinc-600">One page, everything above, ready to forward.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="press inline-flex h-12 items-center gap-2.5 rounded-full bg-zinc-900 px-[22px] text-[15px] font-medium text-white"
            >
              <DownloadIcon strokeWidth={2} />
              Download résumé (PDF)
            </a>
            <Link
              href="/interview"
              className="press inline-flex h-12 items-center rounded-full border border-zinc-300 px-[22px] text-[15px] font-medium"
            >
              Or interview me
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-7 text-[15px] text-zinc-600`}>
          <span>© 2026 Hussein Khalil</span>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <a href="https://github.com/Hussein-Khalil1" className="py-3">GitHub</a>
            <a href="https://www.linkedin.com/in/hussein-khalil1" className="py-3">LinkedIn</a>
            <a href="mailto:h.khalilh7@gmail.com" className="py-3">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
