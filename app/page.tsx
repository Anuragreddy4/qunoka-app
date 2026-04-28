"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon, icons } from "@/components/Icons";

const CHIPS = [
  "Portfolio website",
  "SaaS landing page",
  "E-commerce store",
  "Blog",
  "Agency site",
];

const QUICK_ACTIONS = [
  {
    icon: icons.plus,
    label: "Start from scratch",
    desc: "Blank canvas",
    href: "/generate",
  },
  {
    icon: icons.layout,
    label: "Browse projects",
    desc: "Your work",
    href: "/projects",
  },
  {
    icon: icons.import,
    label: "Import website",
    desc: "Existing project",
    href: "/generate",
  },
  {
    icon: icons.code,
    label: "AI Code Editor",
    desc: "Write with AI",
    href: "/generate",
  },
];

const RECENTS = [
  { id: "1", name: "My Portfolio", type: "Portfolio", edited: "2 hours ago" },
  { id: "2", name: "Startup Landing", type: "SaaS", edited: "Yesterday" },
  { id: "3", name: "Coffee Shop", type: "Restaurant", edited: "3 days ago" },
  { id: "4", name: "Photography Blog", type: "Blog", edited: "Last week" },
];

// ── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [prompt, setPrompt] = useState("");

  return (
    <section className="max-w-2xl mx-auto px-5 pt-16 pb-10">
      <div className="text-center mb-10">
        <h1 className="text-[28px] font-semibold text-white/90 mb-2 tracking-tight leading-snug">
          Good evening, Anurag 👋
        </h1>
        <p className="text-[13px] text-white/40">
          What do you want to create today?
        </p>
      </div>

      {/* Input — refined glow + transitions */}
      <div
        className="
          group rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden
          shadow-[0_0_0_1px_rgba(255,255,255,0)_inset,0_0_30px_rgba(255,255,255,0.02)]
          hover:border-white/20
          focus-within:border-white/30
          focus-within:shadow-[0_0_60px_rgba(255,255,255,0.06),0_0_0_1px_rgba(255,255,255,0.05)_inset]
          transition-all duration-200
        "
      >
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the website you want to build..."
          rows={3}
          className="w-full bg-transparent px-4 pt-4 pb-2 text-[13.5px] text-white/85 placeholder:text-white/25 resize-none outline-none leading-relaxed"
        />
        <div className="flex items-center gap-2 px-3 pb-3 pt-1">
          <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] text-white/35 hover:text-white/65 hover:bg-white/[0.06] transition-all duration-200">
            <Icon d={icons.clip} className="w-3.5 h-3.5" />
            Attach
          </button>
          <div className="flex-1" />
          <Link
            href={prompt.trim() ? `/generate?q=${encodeURIComponent(prompt)}` : "#"}
            aria-disabled={!prompt.trim()}
            onClick={(e) => !prompt.trim() && e.preventDefault()}
            className={`
              flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-200
              ${
                prompt.trim()
                  ? "bg-white/95 text-black hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                  : "bg-white/[0.07] text-white/25 cursor-not-allowed"
              }
            `}
          >
            Generate
            <Icon d={icons.arrow} className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Chips */}
      <div className="flex flex-wrap gap-2 mt-5">
        {CHIPS.map((chip) => (
          <button
            key={chip}
            onClick={() => setPrompt(chip)}
            className="px-3 py-1.5 rounded-full text-[11px] text-white/40 border border-white/10 hover:text-white/70 hover:border-white/20 hover:bg-white/[0.05] transition-all duration-200"
          >
            {chip}
          </button>
        ))}
      </div>
    </section>
  );
}

// ── Quick Actions ────────────────────────────────────────────────────────────

function QuickActions() {
  return (
    <section className="max-w-2xl mx-auto px-5 mb-12">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {QUICK_ACTIONS.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="
              flex flex-col gap-3 p-4 rounded-xl
              bg-white/[0.04] border border-white/10
              hover:bg-white/[0.07] hover:border-white/20
              hover:scale-[1.015]
              hover:shadow-[0_0_30px_rgba(255,255,255,0.04)]
              transition-all duration-200
              text-left
              shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]
            "
          >
            <Icon d={action.icon} className="w-[15px] h-[15px] text-white/45" />
            <div>
              <p className="text-[12px] font-medium text-white/75 leading-snug">
                {action.label}
              </p>
              <p className="text-[11px] text-white/30 mt-0.5">{action.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── Recents ──────────────────────────────────────────────────────────────────

function Recents() {
  return (
    <section className="max-w-2xl mx-auto px-5 pb-16 border-t border-white/[0.08] pt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[11px] font-semibold text-white/40 uppercase tracking-widest">
          Recent Projects
        </h2>
        <Link
          href="/recents"
          className="text-[11px] text-white/35 hover:text-white/65 transition-colors"
        >
          View all →
        </Link>
      </div>

      <div className="rounded-xl border border-white/10 overflow-hidden divide-y divide-white/[0.07] shadow-[0_1px_24px_rgba(0,0,0,0.3)]">
        {RECENTS.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className="
              w-full flex items-center gap-4 px-4 py-4
              bg-white/[0.02] hover:bg-white/[0.06]
              transition-all duration-200
              group text-left
            "
          >
            <div className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] group-hover:bg-white/[0.10] transition-colors duration-200">
              <Icon
                d={icons.globe}
                className="w-3.5 h-3.5 text-white/35 group-hover:text-white/55 transition-colors duration-200"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-white/75 leading-tight truncate group-hover:text-white/90 transition-colors duration-200">
                {project.name}
              </p>
              <p className="text-[11px] text-white/30 mt-0.5">
                {project.type} · {project.edited}
              </p>
            </div>
            <Icon
              d={icons.externalLink}
              className="w-3.5 h-3.5 text-white/15 group-hover:text-white/50 transition-all duration-200 shrink-0"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <div className="space-y-2">
      <Hero />
      <QuickActions />
      <Recents />
    </div>
  );
}
