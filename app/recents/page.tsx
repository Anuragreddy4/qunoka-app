"use client";

import Link from "next/link";
import { Icon, icons } from "@/components/Icons";

const RECENTS = [
  { id: "1", name: "My Portfolio", type: "Portfolio", edited: "2 hours ago" },
  { id: "2", name: "Startup Landing", type: "SaaS", edited: "Yesterday" },
  { id: "3", name: "Coffee Shop", type: "Restaurant", edited: "3 days ago" },
  { id: "4", name: "Photography Blog", type: "Blog", edited: "Last week" },
  { id: "5", name: "Agency Site", type: "Agency", edited: "2 weeks ago" },
  { id: "6", name: "Online Store", type: "E-commerce", edited: "3 weeks ago" },
  { id: "7", name: "Resume Page", type: "Portfolio", edited: "1 month ago" },
];

const groupBy = (items: typeof RECENTS) => {
  const today: typeof RECENTS = [];
  const week: typeof RECENTS = [];
  const older: typeof RECENTS = [];
  for (const item of items) {
    const e = item.edited.toLowerCase();
    if (e.includes("hour") || e.includes("yesterday")) today.push(item);
    else if (e.includes("day") || e.includes("week")) week.push(item);
    else older.push(item);
  }
  return { today, week, older };
};

export default function RecentsPage() {
  const grouped = groupBy(RECENTS);

  return (
    <div className="max-w-3xl mx-auto px-5 py-10 space-y-8">
      <div>
        <h1 className="text-[22px] font-semibold text-white/90 tracking-tight">
          Recents
        </h1>
        <p className="text-[12px] text-white/40 mt-1">
          Your recently edited projects.
        </p>
      </div>

      {[
        { label: "Today & Yesterday", items: grouped.today },
        { label: "This Week", items: grouped.week },
        { label: "Earlier", items: grouped.older },
      ].map(
        (section) =>
          section.items.length > 0 && (
            <div key={section.label} className="space-y-3">
              <h2 className="text-[11px] font-semibold text-white/40 uppercase tracking-widest">
                {section.label}
              </h2>
              <div className="rounded-xl border border-white/10 overflow-hidden divide-y divide-white/[0.07]">
                {section.items.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="
                      w-full flex items-center gap-4 px-4 py-3.5
                      bg-white/[0.02] hover:bg-white/[0.06]
                      transition-all duration-200
                      group
                    "
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] group-hover:bg-white/[0.10] transition-colors duration-200">
                      <Icon
                        d={icons.globe}
                        className="w-3.5 h-3.5 text-white/35 group-hover:text-white/60 transition-colors duration-200"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium text-white/80 leading-tight truncate group-hover:text-white/95 transition-colors duration-200">
                        {project.name}
                      </p>
                      <p className="text-[11px] text-white/30 mt-0.5">
                        {project.type}
                      </p>
                    </div>
                    <span className="text-[11px] text-white/35 shrink-0">
                      {project.edited}
                    </span>
                    <Icon
                      d={icons.chevronRight}
                      className="w-3.5 h-3.5 text-white/15 group-hover:text-white/45 transition-colors duration-200 shrink-0"
                    />
                  </Link>
                ))}
              </div>
            </div>
          )
      )}
    </div>
  );
}
