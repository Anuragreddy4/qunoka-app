"use client";

import { useState } from "react";
import { Icon, icons } from "@/components/Icons";

export default function ProfilePage() {
  const [name, setName] = useState("Anurag");
  const [email, setEmail] = useState("anurag@email.com");

  return (
    <div className="max-w-2xl mx-auto px-5 py-10 space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-[22px] font-semibold text-white/90 tracking-tight">
          Profile
        </h1>
        <p className="text-[12px] text-white/40 mt-1">
          Manage your account details and preferences.
        </p>
      </div>

      {/* Avatar block */}
      <section className="rounded-xl border border-white/10 bg-white/[0.04] p-5 flex items-center gap-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-white/20 to-white/[0.05] border border-white/10 flex items-center justify-center text-[20px] font-semibold text-white/85 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
          A
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium text-white/90">{name}</p>
          <p className="text-[12px] text-white/40">{email}</p>
        </div>
        <button className="px-3 py-1.5 rounded-lg text-[11px] font-medium text-white/65 border border-white/10 hover:text-white/90 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-200">
          Change avatar
        </button>
      </section>

      {/* Account settings */}
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold text-white/40 uppercase tracking-widest">
          Account
        </h2>

        <Field label="Display name" icon={icons.user}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent outline-none text-[13px] text-white/85 placeholder:text-white/30"
          />
        </Field>

        <Field label="Email" icon={icons.mail}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="w-full bg-transparent outline-none text-[13px] text-white/85 placeholder:text-white/30"
          />
        </Field>

        <div className="flex justify-end pt-1">
          <button className="px-4 py-1.5 rounded-lg text-[12px] font-medium bg-white/95 text-black hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.12)] transition-all duration-200">
            Save changes
          </button>
        </div>
      </section>

      {/* Preferences */}
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold text-white/40 uppercase tracking-widest">
          Preferences
        </h2>

        <Toggle label="Email notifications" desc="Updates about your projects." defaultOn />
        <Toggle label="Product announcements" desc="New features and improvements." defaultOn={false} />
        <Toggle label="AI suggestions" desc="In-editor smart recommendations." defaultOn />
      </section>

      {/* Danger zone */}
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold text-red-300/60 uppercase tracking-widest">
          Danger zone
        </h2>

        <div className="rounded-xl border border-red-500/15 bg-red-500/[0.03] divide-y divide-red-500/10">
          <DangerRow
            title="Sign out"
            desc="Sign out of your account on this device."
            cta="Sign out"
          />
          <DangerRow
            title="Delete account"
            desc="Permanently remove your account and all projects."
            cta="Delete"
            destructive
          />
        </div>
      </section>
    </div>
  );
}

// ── Field ────────────────────────────────────────────────────────────────────

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: string | string[];
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-[11px] text-white/45 font-medium mb-1.5">
        {label}
      </label>
      <div
        className="
          flex items-center gap-2.5 px-3 py-2.5 rounded-lg
          bg-white/[0.04] border border-white/10
          focus-within:border-white/25
          focus-within:shadow-[0_0_30px_rgba(255,255,255,0.04)]
          transition-all duration-200
        "
      >
        <Icon d={icon} className="w-3.5 h-3.5 text-white/30 shrink-0" />
        {children}
      </div>
    </div>
  );
}

// ── Toggle ───────────────────────────────────────────────────────────────────

function Toggle({
  label,
  desc,
  defaultOn,
}: {
  label: string;
  desc: string;
  defaultOn: boolean;
}) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center gap-4 px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 hover:bg-white/[0.05] transition-all duration-200">
      <div className="flex-1 min-w-0">
        <p className="text-[12.5px] text-white/85 font-medium">{label}</p>
        <p className="text-[11px] text-white/35 mt-0.5">{desc}</p>
      </div>
      <button
        onClick={() => setOn(!on)}
        className={`
          relative w-9 h-5 rounded-full transition-colors duration-200 shrink-0
          ${on ? "bg-white/85" : "bg-white/10"}
        `}
      >
        <span
          className={`
            absolute top-0.5 left-0.5 w-4 h-4 rounded-full transition-all duration-200
            ${on ? "translate-x-4 bg-black" : "bg-white/60"}
          `}
        />
      </button>
    </div>
  );
}

// ── DangerRow ────────────────────────────────────────────────────────────────

function DangerRow({
  title,
  desc,
  cta,
  destructive,
}: {
  title: string;
  desc: string;
  cta: string;
  destructive?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 p-4">
      <div className="flex-1 min-w-0">
        <p className="text-[13px] text-white/85 font-medium">{title}</p>
        <p className="text-[11px] text-white/40 mt-0.5">{desc}</p>
      </div>
      <button
        className={`
          px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-all duration-200
          ${
            destructive
              ? "text-red-300/85 border-red-500/25 hover:bg-red-500/10 hover:text-red-300 hover:border-red-500/40"
              : "text-white/70 border-white/10 hover:bg-white/[0.06] hover:text-white/90 hover:border-white/20"
          }
        `}
      >
        {cta}
      </button>
    </div>
  );
}
