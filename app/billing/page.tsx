"use client";

import { Icon, icons } from "@/components/Icons";

const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    features: [
      "5,000 AI credits / month",
      "3 active projects",
      "Community support",
    ],
    current: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    features: [
      "20,000 AI credits / month",
      "Unlimited projects",
      "Priority support",
      "Custom domains",
    ],
    current: true,
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    period: "/month",
    features: [
      "100,000 AI credits / month",
      "Unlimited projects",
      "Team collaboration",
      "Advanced analytics",
    ],
    current: false,
  },
];

const INVOICES = [
  { date: "Mar 28, 2026", amount: "$19.00", status: "Paid" },
  { date: "Feb 28, 2026", amount: "$19.00", status: "Paid" },
  { date: "Jan 28, 2026", amount: "$19.00", status: "Paid" },
];

export default function BillingPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-10 space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-[22px] font-semibold text-white/90 tracking-tight">
          Billing
        </h1>
        <p className="text-[12px] text-white/40 mt-1">
          Manage your plan, credits, and payment history.
        </p>
      </div>

      {/* Current plan card */}
      <section className="rounded-xl border border-white/10 bg-white/[0.04] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_0_60px_rgba(255,255,255,0.02)]">
        <div className="p-5 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] uppercase tracking-widest text-white/40 font-semibold">
                Current Plan
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-white/10 text-white/85">
                Pro
              </span>
            </div>
            <p className="text-[20px] font-semibold text-white/90 tracking-tight">
              $19
              <span className="text-[12px] text-white/40 font-normal">
                {" "}
                / month
              </span>
            </p>
            <p className="text-[11px] text-white/35 mt-1">
              Renews on May 28, 2026
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-white/65 border border-white/10 hover:text-white/90 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-200">
              Cancel plan
            </button>
            <button className="px-4 py-1.5 rounded-lg text-[12px] font-medium bg-white/95 text-black hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.12)] transition-all duration-200">
              Manage
            </button>
          </div>
        </div>
      </section>

      {/* Credits usage */}
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold text-white/40 uppercase tracking-widest">
          AI Credits Usage
        </h2>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 space-y-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[24px] font-semibold text-white/90 tabular-nums tracking-tight">
                12,450
                <span className="text-[14px] text-white/35 font-normal">
                  {" "}
                  / 20,000
                </span>
              </p>
              <p className="text-[11px] text-white/35 mt-0.5">
                Resets on May 28, 2026
              </p>
            </div>
            <span className="text-[12px] text-white/45 tabular-nums">62%</span>
          </div>

          <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
            <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-white/35 to-white/65 shadow-[0_0_20px_rgba(255,255,255,0.15)]" />
          </div>

          <p className="text-[11px] text-white/35">
            7,550 credits remaining this billing cycle.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold text-white/40 uppercase tracking-widest">
          Plans
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`
                rounded-xl border p-5 flex flex-col gap-4
                transition-all duration-200
                ${
                  plan.highlighted
                    ? "border-white/25 bg-white/[0.06] shadow-[0_0_60px_rgba(255,255,255,0.05)]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                }
              `}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[13px] font-semibold text-white/90">
                    {plan.name}
                  </p>
                  {plan.current && (
                    <span className="text-[10px] font-medium text-white/65 px-1.5 py-0.5 rounded bg-white/10">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-[22px] font-semibold text-white/90 tracking-tight">
                  {plan.price}
                  <span className="text-[12px] text-white/35 font-normal">
                    {plan.period}
                  </span>
                </p>
              </div>

              <ul className="space-y-2 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-[12px] text-white/65"
                  >
                    <Icon
                      d={icons.check}
                      className="w-3 h-3 text-white/55 mt-0.5 shrink-0"
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                disabled={plan.current}
                className={`
                  w-full py-2 rounded-lg text-[12px] font-medium transition-all duration-200
                  ${
                    plan.current
                      ? "bg-white/[0.05] text-white/35 cursor-not-allowed"
                      : plan.highlighted
                      ? "bg-white/95 text-black hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.12)]"
                      : "bg-white/[0.06] text-white/80 hover:bg-white/[0.10] border border-white/10 hover:border-white/20"
                  }
                `}
              >
                {plan.current ? "Current plan" : `Upgrade to ${plan.name}`}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Payment method */}
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold text-white/40 uppercase tracking-widest">
          Payment Method
        </h2>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
            <Icon d={icons.card} className="w-4 h-4 text-white/55" />
          </div>
          <div className="flex-1">
            <p className="text-[13px] font-medium text-white/85">
              Visa ending in 4242
            </p>
            <p className="text-[11px] text-white/35 mt-0.5">Expires 04/28</p>
          </div>
          <button className="text-[11px] font-medium text-white/55 hover:text-white/85 transition-colors">
            Update
          </button>
        </div>
      </section>

      {/* Invoices */}
      <section className="space-y-4">
        <h2 className="text-[11px] font-semibold text-white/40 uppercase tracking-widest">
          Billing History
        </h2>

        <div className="rounded-xl border border-white/10 overflow-hidden divide-y divide-white/[0.07]">
          {INVOICES.map((inv, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-3 px-4 py-3 bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
            >
              <div>
                <p className="text-[12.5px] text-white/85">{inv.date}</p>
                <p className="text-[11px] text-white/35 mt-0.5">
                  Pro plan · {inv.amount}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-300/85 border border-emerald-400/20">
                  {inv.status}
                </span>
                <button className="text-[11px] text-white/45 hover:text-white/85 transition-colors">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
