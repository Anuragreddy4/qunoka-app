"use client";

import { useState } from "react";
import { Icon, icons } from "@/components/Icons";

const CHIPS = [
  "Portfolio website",
  "SaaS landing page",
  "E-commerce store",
  "Blog",
  "Agency site",
  "Personal resume",
];

const MOCK_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Generated Site</title>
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

export default function GeneratePage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim() || loading) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(MOCK_HTML);
      setLoading(false);
    }, 1800);
  };

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-5 py-10 space-y-10">
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-[26px] font-semibold text-white/90 mb-2 tracking-tight">
          Generate a website
        </h1>
        <p className="text-[13px] text-white/40">
          Describe what you want and watch it come to life.
        </p>
      </div>

      {/* Input */}
      <div
        className="
          rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden
          shadow-[0_0_30px_rgba(255,255,255,0.02)]
          hover:border-white/20
          focus-within:border-white/30
          focus-within:shadow-[0_0_60px_rgba(255,255,255,0.06),0_0_0_1px_rgba(255,255,255,0.05)_inset]
          transition-all duration-200
        "
      >
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. A minimalist portfolio for a product designer with case studies and a contact form..."
          rows={4}
          disabled={loading}
          className="w-full bg-transparent px-4 pt-4 pb-2 text-[13.5px] text-white/85 placeholder:text-white/25 resize-none outline-none leading-relaxed disabled:opacity-50"
        />
        <div className="flex items-center gap-2 px-3 pb-3 pt-1">
          <button
            disabled={loading}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] text-white/35 hover:text-white/65 hover:bg-white/[0.06] transition-all duration-200 disabled:opacity-40"
          >
            <Icon d={icons.clip} className="w-3.5 h-3.5" />
            Attach
          </button>
          <div className="flex-1" />
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || loading}
            className={`
              flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-200
              ${
                prompt.trim() && !loading
                  ? "bg-white/95 text-black hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                  : "bg-white/[0.07] text-white/25 cursor-not-allowed"
              }
            `}
          >
            {loading ? (
              <>
                <span className="inline-block w-3 h-3 rounded-full border-2 border-black/20 border-t-black animate-spin" />
                Generating
              </>
            ) : (
              <>
                Generate
                <Icon d={icons.arrow} className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Chips */}
      {!result && !loading && (
        <div className="flex flex-wrap justify-center gap-2">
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
      )}

      {/* Loading state */}
      {loading && (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-12">
          <div className="flex flex-col items-center gap-3 animate-pulse">
            <Icon d={icons.sparkle} className="w-6 h-6 text-white/45" />
            <p className="text-[12px] text-white/45">Crafting your site...</p>
          </div>
        </div>
      )}

      {/* Result */}
      {result && !loading && (
        <div className="space-y-4">
          {/* Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10 w-fit">
            <button
              onClick={() => setTab("preview")}
              className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all duration-200 ${
                tab === "preview"
                  ? "bg-white/10 text-white/90"
                  : "text-white/45 hover:text-white/70"
              }`}
            >
              Preview
            </button>
            <button
              onClick={() => setTab("code")}
              className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all duration-200 ${
                tab === "code"
                  ? "bg-white/10 text-white/90"
                  : "text-white/45 hover:text-white/70"
              }`}
            >
              Code
            </button>
          </div>

          {/* Preview */}
          {tab === "preview" && (
            <div className="rounded-xl border border-white/10 overflow-hidden bg-[#0a0a0a] shadow-[0_0_60px_rgba(255,255,255,0.03)]">
              <div className="flex items-center gap-1.5 px-3 py-2.5 border-b border-white/10 bg-white/[0.02]">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="ml-3 text-[11px] text-white/30 font-mono">
                  preview.qunoka.app
                </span>
              </div>
              <iframe
                srcDoc={result}
                className="w-full h-[600px] bg-[#0a0a0a]"
                title="Generated preview"
                sandbox="allow-scripts"
              />
            </div>
          )}

          {/* Code */}
          {tab === "code" && (
            <div className="rounded-xl border border-white/10 overflow-hidden bg-[#0a0a0a]">
              <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/10 bg-white/[0.02]">
                <span className="text-[11px] text-white/40 font-mono">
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
              <pre className="px-4 py-4 overflow-auto max-h-[600px] text-[12px] leading-relaxed text-white/75 font-mono">
                <code>{result}</code>
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
