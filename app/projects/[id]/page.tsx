"use client";

import { useState, use } from "react";
import Link from "next/link";
import { Icon, icons } from "@/components/Icons";

const PROJECTS: Record<
  string,
  { name: string; type: string; edited: string }
> = {
  "1": { name: "My Portfolio", type: "Portfolio", edited: "2 hours ago" },
  "2": { name: "Startup Landing", type: "SaaS", edited: "Yesterday" },
  "3": { name: "Coffee Shop", type: "Restaurant", edited: "3 days ago" },
  "4": { name: "Photography Blog", type: "Blog", edited: "Last week" },
  "5": { name: "Agency Site", type: "Agency", edited: "2 weeks ago" },
  "6": { name: "Online Store", type: "E-commerce", edited: "3 weeks ago" },
  "7": { name: "Resume Page", type: "Portfolio", edited: "1 month ago" },
  "8": { name: "Newsletter", type: "Blog", edited: "1 month ago" },
};

const MOCK_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Project</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif;
      background: #0a0a0a;
      color: #fff;
      line-height: 1.6;
    }
    .nav {
      display: flex; align-items: center; justify-content: space-between;
      padding: 24px 48px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .logo { font-weight: 600; font-size: 16px; letter-spacing: -0.01em; }
    .nav-links { display: flex; gap: 28px; font-size: 13px; color: rgba(255,255,255,0.6); }
    .hero {
      max-width: 800px; margin: 0 auto;
      padding: 120px 48px 80px;
      text-align: center;
    }
    .hero h1 {
      font-size: 56px; font-weight: 600;
      letter-spacing: -0.03em; line-height: 1.05;
      margin-bottom: 20px;
    }
    .hero p {
      font-size: 18px; color: rgba(255,255,255,0.55);
      max-width: 540px; margin: 0 auto 32px;
    }
    .cta {
      display: inline-block;
      background: #fff; color: #000;
      padding: 12px 24px; border-radius: 8px;
      font-weight: 500; font-size: 14px;
      text-decoration: none;
    }
    .features {
      max-width: 1000px; margin: 0 auto;
      padding: 60px 48px;
      display: grid; grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }
    .feature {
      padding: 24px;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px;
      background: rgba(255,255,255,0.03);
    }
    .feature h3 { font-size: 15px; margin-bottom: 8px; }
    .feature p { font-size: 13px; color: rgba(255,255,255,0.55); }
  </style>
</head>
<body>
  <nav class="nav">
    <div class="logo">Acme</div>
    <div class="nav-links">
      <span>Features</span>
      <span>Pricing</span>
      <span>About</span>
      <span>Contact</span>
    </div>
  </nav>
  <section class="hero">
    <h1>Build something beautiful</h1>
    <p>The simplest way to launch your next project. Designed for speed, built for scale.</p>
    <a href="#" class="cta">Get started →</a>
  </section>
  <section class="features">
    <div class="feature"><h3>Fast</h3><p>Sub-second response times globally.</p></div>
    <div class="feature"><h3>Secure</h3><p>End-to-end encryption built in.</p></div>
    <div class="feature"><h3>Simple</h3><p>Setup in under five minutes.</p></div>
  </section>
</body>
</html>`;

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const project = PROJECTS[id] || {
    name: "Untitled Project",
    type: "Unknown",
    edited: "Just now",
  };

  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(MOCK_HTML);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      {/* Breadcrumb */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-[12px] text-white/40 hover:text-white/75 transition-colors"
      >
        ← Back to Projects
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-[24px] font-semibold text-white/90 tracking-tight">
            {project.name}
          </h1>
          <p className="text-[12px] text-white/40 mt-1">
            {project.type} · Last updated {project.edited}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-white/60 border border-white/10 hover:text-white/90 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-200">
            Share
          </button>
          <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium bg-white/95 text-black hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.12)] transition-all duration-200">
            Open in Editor
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10 w-fit">
        <button
          onClick={() => setActiveTab("preview")}
          className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all duration-200 ${
            activeTab === "preview"
              ? "bg-white/10 text-white/90"
              : "text-white/45 hover:text-white/75"
          }`}
        >
          Preview
        </button>
        <button
          onClick={() => setActiveTab("code")}
          className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all duration-200 ${
            activeTab === "code"
              ? "bg-white/10 text-white/90"
              : "text-white/45 hover:text-white/75"
          }`}
        >
          Code
        </button>
      </div>

      {/* Preview Tab */}
      {activeTab === "preview" && (
        <div className="rounded-xl border border-white/10 overflow-hidden bg-[#0a0a0a] shadow-[0_0_60px_rgba(255,255,255,0.03)]">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 px-3 py-2.5 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="px-3 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] text-white/45 font-mono">
                {project.name.toLowerCase().replace(/\s+/g, "-")}.qunoka.app
              </div>
            </div>
            <button className="text-white/30 hover:text-white/65 transition-colors">
              <Icon d={icons.externalLink} className="w-3.5 h-3.5" />
            </button>
          </div>
          <iframe
            srcDoc={MOCK_HTML}
            className="w-full h-[680px] bg-[#0a0a0a]"
            title={`${project.name} preview`}
            sandbox="allow-scripts"
          />
        </div>
      )}

      {/* Code Tab */}
      {activeTab === "code" && (
        <div className="rounded-xl border border-white/10 overflow-hidden bg-[#0a0a0a]">
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/10 bg-white/[0.02]">
            <span className="text-[11px] text-white/45 font-mono">
              index.html
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] text-white/45 hover:text-white/85 hover:bg-white/[0.06] transition-all duration-200"
            >
              <Icon
                d={copied ? icons.check : icons.copy}
                className="w-3 h-3"
              />
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="px-4 py-4 overflow-auto max-h-[680px] text-[12px] leading-relaxed text-white/75 font-mono">
            <code>{MOCK_HTML}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
