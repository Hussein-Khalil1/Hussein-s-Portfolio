"use client";

import Link from "next/link";
import { useState } from "react";
import { AvatarSlot } from "@/components/avatar-slot";
import { ChevronLeftIcon, DownloadIcon, InfoIcon } from "@/components/icons";

const questions = [
  {
    label: "Walk me through Court Clash",
    answer:
      "Sure. Court Clash is my most recent full-stack project. I'll start with the problem it solves, then how I built it and why I containerised it with Docker.",
  },
  {
    label: "Tell me about Eventra",
    answer:
      "Eventra is an event ticketing platform I built, and it's live at eventratickets.com. Here's how a ticket goes from checkout to the door.",
  },
  {
    label: "What's your tech stack?",
    answer:
      "Mostly Python and JavaScript, with PostgreSQL for data. I've also worked in Java and C, and I deploy with Docker.",
  },
  {
    label: "How did you build this site?",
    answer:
      "It's a RAG model over my projects and coursework. The answer is spoken in my cloned voice and lip-synced to this avatar.",
  },
  {
    label: "Why should we hire you?",
    answer: "Short version: I ship. Every project on this page is something I built end to end. Want an example?",
  },
];

export function Interview() {
  const [picked, setPicked] = useState(-1);
  const [listening, setListening] = useState(false);

  let caption = "Hi, I'm Hussein. Ask me anything, or pick a question on the right.";
  let status = "Ready";
  if (listening) {
    caption = "Listening…";
    status = "Listening";
  } else if (picked >= 0) {
    caption = questions[picked].answer;
    status = "Speaking";
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9]">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white px-8 py-4">
        <Link href="/" className="inline-flex h-11 items-center gap-2 text-[15px] text-zinc-700">
          <ChevronLeftIcon />
          Back to portfolio
        </Link>
        <div className="flex items-center gap-3">
          <span className="font-display text-[17px] font-semibold">Interview with Hussein</span>
          <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[13px] text-zinc-700">AI version</span>
        </div>
        <a
          href="#"
          className="press inline-flex h-11 items-center gap-2 rounded-full border border-zinc-300 px-4 text-[15px] font-medium"
        >
          <DownloadIcon size={16} />
          Résumé
        </a>
      </header>

      <main className="mx-auto flex w-full max-w-[1320px] flex-1 flex-wrap items-start gap-7 px-8 py-7">
        <section className="flex min-w-0 flex-[999_1_640px] flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[13px] text-zinc-700">
            <span className="wave flex h-4 items-center gap-0.5 text-[#2F4FD8]" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            {status}
          </div>
          <div className="relative max-w-[600px] rounded-[20px] border border-zinc-200 bg-white px-[22px] py-4 shadow-[0_10px_30px_-14px_rgba(24,24,27,.25)]">
            <p aria-live="polite" className="text-center text-[19px] leading-[1.5]">
              {caption}
            </p>
            <span className="absolute -bottom-2 left-1/2 -ml-[7px] size-3.5 rotate-45 border-b border-r border-zinc-200 bg-white" />
          </div>
          <div className="mt-2 w-full max-w-[440px]">
            <AvatarSlot />
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative z-10 -mt-11 flex w-full max-w-[640px] flex-wrap items-center gap-3 rounded-3xl border border-zinc-200 bg-white p-3 shadow-[0_16px_40px_-18px_rgba(24,24,27,.3)]"
          >
            <button
              type="button"
              onClick={() => {
                setListening((l) => !l);
                setPicked(-1);
              }}
              aria-label={listening ? "Stop recording" : "Start talking"}
              className={`press flex size-[60px] flex-none items-center justify-center rounded-full text-white ${
                listening ? "bg-zinc-900" : "bg-[#2F4FD8]"
              }`}
            >
              {listening ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="7" y="7" width="10" height="10" rx="2" />
                </svg>
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" />
                  <path d="M19 11a7 7 0 0 1-14 0M12 18v3" />
                </svg>
              )}
            </button>
            <label htmlFor="typed" className="sr-only">
              Type a question
            </label>
            <input
              id="typed"
              type="text"
              placeholder={listening ? "Listening… tap the mic to stop" : "Tap the mic, or type a question"}
              className="h-12 min-w-0 flex-[1_1_200px] rounded-[14px] border border-zinc-200 bg-[#FAFAF9] px-4 text-[15px]"
            />
            <button
              type="submit"
              className="press h-12 flex-none rounded-[14px] bg-zinc-900 px-5 text-[15px] font-medium text-white"
            >
              Ask
            </button>
          </form>
        </section>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <h2 className="text-[15px] font-semibold text-zinc-600">Try asking</h2>
          <div className="flex flex-col gap-2.5">
            {questions.map((q, i) => {
              const on = picked === i;
              return (
                <button
                  key={q.label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setPicked(i);
                    setListening(false);
                  }}
                  className={`press flex min-h-[52px] items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-left text-[15px] ${
                    on ? "border-[#2F4FD8] bg-[#EEF1FD]" : "border-zinc-200 bg-white hover:border-zinc-400"
                  }`}
                >
                  <span>{q.label}</span>
                  <span className={`whitespace-nowrap text-[13px] ${on ? "text-[#2F4FD8]" : "text-zinc-500"}`}>
                    {on ? "Answering" : "Ask"}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-2 flex items-start gap-3 rounded-[14px] bg-zinc-100 p-4">
            <InfoIcon />
            <p className="text-sm leading-[1.55] text-zinc-700">
              This is an AI trained on my projects, coursework and résumé. It can get things wrong, so
              the{" "}
              <Link href="/" className="text-[#2F4FD8] underline">
                static portfolio
              </Link>{" "}
              is the source of truth.
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}
