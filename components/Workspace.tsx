"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  Code2,
  Columns2,
  Copy,
  Download,
  Eye,
  Image as ImageIcon,
  Loader2,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
} from "lucide-react";
import {
  PreviewFrame,
  buildStandaloneHtmlDocument,
  type PreviewViewMode,
  type ViewportSize,
} from "@/components/PreviewFrame";
import { CodeEditor } from "@/components/CodeEditor";
import type { OutputMode } from "@/lib/prompts";

type MobileTab = "preview" | "code" | "original";

interface WorkspaceProps {
  title: string;
  mode: OutputMode;
  onModeChange: (mode: OutputMode) => void;
  code: string;
  onCodeChange: (code: string) => void;
  originalImageUrl: string | null;
  isLoading: boolean;
  isRefining: boolean;
  loadingStage: string;
  onReset: () => void;
  onRefine: (instruction: string) => Promise<boolean>;
}

export function Workspace({
  title,
  mode,
  onModeChange,
  code,
  onCodeChange,
  originalImageUrl,
  isLoading,
  isRefining,
  loadingStage,
  onReset,
  onRefine,
}: WorkspaceProps) {
  const [viewMode, setViewMode] = useState<PreviewViewMode>("preview");
  const [viewport, setViewport] = useState<ViewportSize>("desktop");
  const [mobileTab, setMobileTab] = useState<MobileTab>("preview");
  const [copied, setCopied] = useState(false);
  const [refineInput, setRefineInput] = useState("");
  const [debouncedCode, setDebouncedCode] = useState(code);

  // Debounce live preview updates by 300ms while user edits code
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedCode(code);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [code]);

  const isSyncing = debouncedCode !== code;

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy for restricted clipboard environments
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = () => {
    if (!code) return;
    const standaloneHtml = buildStandaloneHtmlDocument(code, mode);
    const blob = new Blob([standaloneHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "snapcss-component";
    link.href = url;
    link.download = `${slug}-${mode}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleRefineSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = refineInput.trim();
    if (!trimmed || isLoading || isRefining) return;
    const ok = await onRefine(trimmed);
    if (ok) {
      setRefineInput("");
    }
  };

  const busy = isLoading || isRefining;

  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pb-8 pt-4 sm:px-6">
      {/* Top Workspace Toolbar */}
      <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5">
        {/* Left: New Screenshot + Output Mode Toggle */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            id="btn-new-screenshot"
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-[#fbfaf6] px-3 py-1.5 text-[12.5px] font-medium text-[#1a1a1a] transition-colors hover:border-black/18 hover:bg-[#f0ede4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7656ee]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#6b6860]" />
            <span>New Screenshot</span>
          </button>

          <div
            role="group"
            aria-label="Output format"
            className="inline-flex items-center rounded-xl border border-black/8 bg-[#f7f5ee] p-0.5 text-[12px]"
          >
            <button
              id="workspace-mode-tailwind"
              type="button"
              onClick={() => onModeChange("tailwind")}
              disabled={busy}
              className={`rounded-[9px] px-2.5 py-1 font-medium transition-all ${
                mode === "tailwind"
                  ? "bg-white text-[#1a1a1a] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  : "text-[#6b6860] hover:text-[#1a1a1a]"
              }`}
            >
              Tailwind
            </button>
            <button
              id="workspace-mode-vanilla"
              type="button"
              onClick={() => onModeChange("vanilla")}
              disabled={busy}
              className={`rounded-[9px] px-2.5 py-1 font-medium transition-all ${
                mode === "vanilla"
                  ? "bg-white text-[#1a1a1a] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  : "text-[#6b6860] hover:text-[#1a1a1a]"
              }`}
            >
              HTML + CSS
            </button>
          </div>
        </div>

        {/* Center (Desktop): Preview Pane View Switcher */}
        <div
          role="group"
          aria-label="Preview view mode"
          className="hidden items-center rounded-xl border border-black/8 bg-[#f7f5ee] p-0.5 text-[12px] lg:inline-flex"
        >
          {(
            [
              { id: "preview", label: "Preview", icon: Eye },
              { id: "original", label: "Original", icon: ImageIcon },
              { id: "split", label: "Split", icon: Columns2 },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`view-mode-${id}`}
              type="button"
              onClick={() => {
                setViewMode(id);
                setMobileTab(id === "original" ? "original" : "preview");
              }}
              className={`inline-flex items-center gap-1.5 rounded-[9px] px-2.5 py-1 font-medium transition-all ${
                viewMode === id
                  ? "bg-white text-[#1a1a1a] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  : "text-[#6b6860] hover:text-[#1a1a1a]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Right: Viewport Width + Copy + Download */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Preview viewport width"
            className="hidden items-center rounded-xl border border-black/8 bg-[#f7f5ee] p-0.5 sm:inline-flex"
          >
            {(
              [
                { id: "desktop", label: "Desktop viewport", icon: Monitor },
                { id: "tablet", label: "Tablet viewport (768px)", icon: Tablet },
                { id: "mobile", label: "Mobile viewport (375px)", icon: Smartphone },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                id={`viewport-${id}`}
                type="button"
                title={label}
                aria-label={label}
                onClick={() => setViewport(id)}
                className={`rounded-[9px] p-1.5 transition-all ${
                  viewport === id
                    ? "bg-white text-[#1a1a1a] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                    : "text-[#6b6860] hover:text-[#1a1a1a]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          <button
            id="btn-copy-code"
            type="button"
            onClick={handleCopy}
            disabled={!code || busy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#1a1a1a] transition-colors hover:border-black/20 hover:bg-[#fbfaf6] disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7656ee]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#2c7a56]" />
                <span className="text-[#2c7a56]">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#6b6860]" />
                <span>Copy Code</span>
              </>
            )}
          </button>

          <button
            id="btn-download-html"
            type="button"
            onClick={handleDownload}
            disabled={!code || busy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1a1a1a] px-3 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#33322e] disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7656ee]"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Download .html</span>
            <span className="sm:hidden">.html</span>
          </button>
        </div>
      </div>

      {/* Mobile Tab Switcher (< lg) */}
      <div className="mt-3 flex items-center justify-center lg:hidden">
        <div
          role="tablist"
          aria-label="Workspace view"
          className="inline-flex w-full rounded-xl border border-black/8 bg-[#edeae0] p-1 text-[12.5px]"
        >
          {(
            [
              { id: "preview", label: "Preview", icon: Eye },
              { id: "code", label: "Code", icon: Code2 },
              { id: "original", label: "Original", icon: ImageIcon },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`mobile-tab-${id}`}
              role="tab"
              aria-selected={mobileTab === id}
              type="button"
              onClick={() => setMobileTab(id)}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 font-medium transition-all ${
                mobileTab === id
                  ? "bg-white text-[#1a1a1a] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  : "text-[#6b6860]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Split-Pane Container */}
      <div className="surface-card mt-3 grid h-[560px] grid-cols-1 grid-rows-[minmax(0,1fr)] overflow-hidden rounded-2xl lg:h-[calc(100vh-212px)] lg:min-h-[460px] lg:max-h-[820px] lg:grid-cols-12">
        {/* Left Pane: Preview / Original / Split */}
        <div
          className={`h-full min-h-0 flex-col overflow-hidden lg:col-span-7 lg:flex lg:border-r lg:border-black/8 ${
            mobileTab === "code" ? "hidden" : "flex"
          }`}
        >
          <PreviewFrame
            code={debouncedCode}
            mode={mode}
            viewMode={
              mobileTab === "original"
                ? "original"
                : viewMode
            }
            viewport={viewport}
            originalImageUrl={originalImageUrl}
            isLoading={busy}
            loadingStage={loadingStage}
          />
        </div>

        {/* Right Pane: Live Code Editor */}
        <div
          className={`h-full min-h-0 flex-col overflow-hidden lg:col-span-5 lg:flex ${
            mobileTab === "code" ? "flex" : "hidden"
          }`}
        >
          <CodeEditor
            value={code}
            onChange={onCodeChange}
            mode={mode}
            readOnly={busy}
            isSyncing={isSyncing}
          />
        </div>
      </div>

      {/* Compact Bottom Floating Refine Bar */}
      <form
        onSubmit={handleRefineSubmit}
        className="surface-card mx-auto mt-3.5 flex w-full max-w-4xl items-center gap-2 rounded-2xl p-1.5 pl-4 transition-shadow focus-within:border-[#7656ee]/40 focus-within:ring-4 focus-within:ring-[#7656ee]/10"
      >
        <Sparkles className="h-4 w-4 shrink-0 text-[#7656ee]" aria-hidden="true" />
        <input
          id="refine-prompt-input"
          type="text"
          value={refineInput}
          onChange={(e) => setRefineInput(e.target.value)}
          disabled={busy || !code}
          placeholder="Refine this component (e.g., make buttons pill-shaped, switch to dark mode, tighten padding)..."
          className="min-w-0 flex-1 bg-transparent py-2 text-[13.5px] text-[#1a1a1a] placeholder:text-[#8b867c] focus:outline-none disabled:opacity-50"
        />
        <button
          id="btn-refine-submit"
          type="submit"
          disabled={busy || !code || refineInput.trim().length === 0}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#7656ee] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#6242df] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7656ee]"
        >
          {isRefining ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Updating…</span>
            </>
          ) : (
            <span>Update</span>
          )}
        </button>
      </form>
    </section>
  );
}
