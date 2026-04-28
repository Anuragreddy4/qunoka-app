"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, icons } from "./Icons";

// ── Nav data ─────────────────────────────────────────────────────────────────

const NAV = [
  { label: "Home", icon: icons.home, href: "/" },
  { label: "New Project", icon: icons.plus, href: "/generate" },
  { label: "Projects", icon: icons.folder, href: "/projects" },
  { label: "Recents", icon: icons.clock, href: "/recents" },
];

const EXTRA = [{ label: "Settings", icon: icons.settings, href: "/profile" }];

const PAGE_TITLES: Record<string, string> = {
  "/": "Home",
  "/generate": "New Project",
  "/projects": "Projects",
  "/recents": "Recents",
  "/profile": "Profile",
  "/billing": "Billing",
};

// ── NavItem ──────────────────────────────────────────────────────────────────

function NavItem({
  item,
  active,
  onClick,
}: {
  item: { label: string; icon: string | string[]; href: string };
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] transition-all duration-200 text-left
        ${
          active
            ? "bg-white/10 text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            : "text-white/40 hover:text-white/70 hover:bg-white/[0.05]"
        }
      `}
    >
      <Icon d={item.icon} className="w-[15px] h-[15px] shrink-0" />
      <span className="font-medium">{item.label}</span>
    </Link>
  );
}

// ── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-30 h-full w-60 flex flex-col
          bg-[#111111] border-r border-white/10
          transition-transform duration-200 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-[14px] border-b border-white/10">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-white/20 to-white/5 border border-white/10 flex items-center justify-center group-hover:from-white/25 group-hover:to-white/10 transition-all duration-200">
              <Icon d={icons.sparkle} className="w-3 h-3 text-white/80" />
            </div>
            <span className="text-[13px] font-semibold text-white/85 tracking-tight">
              Qunoka Labs
            </span>
          </Link>
          <button
            className="lg:hidden text-white/25 hover:text-white/55 transition-colors"
            onClick={onClose}
          >
            <Icon d={icons.x} className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
          {NAV.map((item) => (
            <NavItem
              key={item.label}
              item={item}
              active={pathname === item.href}
              onClick={onClose}
            />
          ))}

          <div className="my-3 mx-2 border-t border-white/10" />

          {EXTRA.map((item) => (
            <NavItem
              key={item.label}
              item={item}
              active={pathname === item.href}
              onClick={onClose}
            />
          ))}
        </nav>

        {/* Credits + User */}
        <div className="px-3 pt-3 pb-3 border-t border-white/10 space-y-3">
          {/* Credits */}
          <div className="px-1">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-white/35 font-medium">
                AI Credits
              </span>
              <Link
                href="/billing"
                onClick={onClose}
                className="text-[10px] text-white/40 hover:text-white/75 border border-white/10 hover:border-white/20 rounded px-1.5 py-0.5 transition-all duration-200"
              >
                Upgrade
              </Link>
            </div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-white/50 tabular-nums">
                12,450 / 20,000
              </span>
              <span className="text-[11px] text-white/30">62%</span>
            </div>
            <div className="w-full h-[3px] rounded-full bg-white/[0.08] overflow-hidden">
              <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-white/30 to-white/50" />
            </div>
          </div>

          {/* User */}
          <Link
            href="/profile"
            onClick={onClose}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white/[0.05] transition-all duration-200 group"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-white/15 to-white/[0.08] border border-white/10 flex items-center justify-center text-[11px] font-semibold text-white/75 shrink-0">
              A
            </div>
            <div className="text-left min-w-0 flex-1">
              <p className="text-[12px] font-medium text-white/75 leading-tight">
                Anurag
              </p>
              <p className="text-[10px] text-white/30 leading-tight truncate">
                anurag@email.com
              </p>
            </div>
            <Icon
              d={icons.chevronRight}
              className="w-3 h-3 text-white/15 group-hover:text-white/40 ml-auto shrink-0 transition-colors"
            />
          </Link>
        </div>
      </aside>
    </>
  );
}

// ── Topbar ───────────────────────────────────────────────────────────────────

function Topbar({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] || pathname.split("/")[1]?.replace(/^./, (c) => c.toUpperCase()) || "Home";

  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 px-5 h-12 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md">
      <button
        className="lg:hidden text-white/35 hover:text-white/65 transition-colors"
        onClick={onMenu}
      >
        <Icon d={icons.menu} className="w-5 h-5" />
      </button>
      <span className="text-[13px] text-white/45 font-medium">{title}</span>
    </header>
  );
}

// ── AppShell ─────────────────────────────────────────────────────────────────

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden">
      {/* Background depth — subtle radial gradient */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(255,255,255,0.05),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_40%_30%_at_50%_100%,rgba(255,255,255,0.025),transparent_70%)]"
      />

      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="lg:pl-60 min-h-screen flex flex-col relative z-[1]">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
