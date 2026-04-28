"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Icon, icons } from "@/components/Icons";

const PROJECTS = [
  { id: "1", name: "My Portfolio", type: "Portfolio", edited: "2 hours ago" },
  { id: "2", name: "Startup Landing", type: "SaaS", edited: "Yesterday" },
  { id: "3", name: "Coffee Shop", type: "Restaurant", edited: "3 days ago" },
  { id: "4", name: "Photography Blog", type: "Blog", edited: "Last week" },
  { id: "5", name: "Agency Site", type: "Agency", edited: "2 weeks ago" },
  { id: "6", name: "Online Store", type: "E-commerce", edited: "3 weeks ago" },
  { id: "7", name: "Resume Page", type: "Portfolio", edited: "1 month ago" },
  { id: "8", name: "Newsletter", type: "Blog", edited: "1 month ago" },
];

const FILTERS = ["All", "Portfolio", "SaaS", "Blog", "E-commerce", "Agency"];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === "All" || p.type === filter;
      return matchSearch && matchFilter;
    });
  }, [search, filter]);

  return (
    <div className="max-w-5xl mx-auto px-5 py-10 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-[22px] font-semibold text-white/90 tracking-tight">
            Projects
          </h1>
          <p className="text-[12px] text-white/40 mt-1">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </p>
        </div>
        <Link
          href="/generate"
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12px] font-medium bg-white/95 text-black hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.12)] transition-all duration-200"
        >
          <Icon d={icons.plus} className="w-3.5 h-3.5" />
          New Project
        </Link>
      </div>

      {/* Search + Filter */}
      <div className="flex items-center gap-3 flex-wrap">
        <div
          className="
            flex-1 min-w-[200px]
            flex items-center gap-2 px-3 py-2 rounded-lg
            bg-white/[0.04] border border-white/10
            focus-within:border-white/25
            focus-within:shadow-[0_0_30px_rgba(255,255,255,0.04)]
            transition-all duration-200
          "
        >
          <Icon d={icons.search} className="w-3.5 h-3.5 text-white/35" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="flex-1 bg-transparent outline-none text-[12.5px] text-white/85 placeholder:text-white/30"
          />
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10 overflow-x-auto">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-all duration-200 ${
                filter === f
                  ? "bg-white/10 text-white/90"
                  : "text-white/45 hover:text-white/75"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-16 text-center">
          <Icon
            d={icons.folder}
            className="w-6 h-6 text-white/25 mx-auto mb-3"
          />
          <p className="text-[13px] text-white/55 mb-1">No projects found</p>
          <p className="text-[12px] text-white/30">
            Try adjusting your search or filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="
                group rounded-xl bg-white/[0.04] border border-white/10
                overflow-hidden
                hover:bg-white/[0.07] hover:border-white/20
                hover:scale-[1.01]
                hover:shadow-[0_0_40px_rgba(255,255,255,0.04)]
                transition-all duration-200
                shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]
              "
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] bg-gradient-to-br from-white/[0.06] to-white/[0.02] border-b border-white/[0.08] flex items-center justify-center overflow-hidden">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <Icon
                  d={icons.globe}
                  className="w-7 h-7 text-white/20 group-hover:text-white/35 transition-colors duration-300"
                />
              </div>

              {/* Body */}
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-white/85 leading-tight truncate">
                    {project.name}
                  </p>
                  <p className="text-[11px] text-white/35 mt-0.5">
                    {project.type} · {project.edited}
                  </p>
                </div>
                <Link
                  href={`/projects/${project.id}`}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium text-white/60 border border-white/10 hover:text-white/90 hover:bg-white/[0.07] hover:border-white/20 transition-all duration-200 shrink-0"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
