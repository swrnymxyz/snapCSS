"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowUpRight, X } from "lucide-react";
import { Dropzone, type UploadedImage } from "@/components/Dropzone";
import { Workspace } from "@/components/Workspace";
import { SAMPLE_PRESETS, type SamplePreset } from "@/lib/presets";
import type { OutputMode } from "@/lib/prompts";

interface ActiveSession {
  source: "preset" | "upload";
  title: string;
  preset?: SamplePreset;
  upload?: UploadedImage;
  imageUrl: string;
  codeByMode: Partial<Record<OutputMode, string>>;
}

interface AppError {
  message: string;
  code?: string;
}

const GENERATION_STAGES = [
  "Analyzing layout structure…",
  "Mapping typography & spacing…",
  "Writing clean markup…",
];

const REFINEMENT_STAGES = [
  "Reading your instruction…",
  "Refining component markup…",
  "Polishing styles…",
];

export default function HomePage() {
  const [mode, setMode] = useState<OutputMode>("tailwind");
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [error, setError] = useState<AppError | null>(null);
  const requestIdRef = useRef(0);

  // Cycle loading status copy smoothly while generating or refining
  useEffect(() => {
    if (!isLoading && !isRefining) {
      return;
    }

    const stages = isRefining ? REFINEMENT_STAGES : GENERATION_STAGES;
    const interval = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % stages.length);
    }, 2200);

    return () => window.clearInterval(interval);
  }, [isLoading, isRefining]);

  const loadingStage = isRefining
    ? REFINEMENT_STAGES[stageIndex % REFINEMENT_STAGES.length]
    : GENERATION_STAGES[stageIndex % GENERATION_STAGES.length];

  const generateFromUpload = useCallback(
    async (upload: UploadedImage, targetMode: OutputMode, keepSessionOnFail: boolean) => {
      const currentRequestId = ++requestIdRef.current;
      setError(null);
      setStageIndex(0);
      setIsLoading(true);

      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            imageBase64: upload.base64,
            mimeType: upload.mimeType,
            mode: targetMode,
          }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          code?: string;
          error?: string;
          codeType?: string;
        } & { code?: string };

        if (requestIdRef.current !== currentRequestId) return;

        if (!res.ok) {
          const errorCode = typeof (data as Record<string, unknown>).code === "string"
            ? String((data as Record<string, unknown>).code)
            : undefined;
          setError({
            message:
              data.error ||
              "Could not convert that screenshot right now. Please try again.",
            code: errorCode,
          });
          if (!keepSessionOnFail) {
            setSession(null);
          }
          return;
        }

        const generatedCode = typeof data.code === "string" ? data.code : "";
        if (!generatedCode) {
          setError({
            message: "Received an empty response. Please try another screenshot.",
          });
          if (!keepSessionOnFail) {
            setSession(null);
          }
          return;
        }

        setSession((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            codeByMode: {
              ...prev.codeByMode,
              [targetMode]: generatedCode,
            },
          };
        });
      } catch {
        if (requestIdRef.current !== currentRequestId) return;
        setError({
          message: "Network error while contacting /api/generate. Please check your connection.",
        });
        if (!keepSessionOnFail) {
          setSession(null);
        }
      } finally {
        if (requestIdRef.current === currentRequestId) {
          setIsLoading(false);
        }
      }
    },
    []
  );

  const handleImageSelect = useCallback(
    (upload: UploadedImage) => {
      setError(null);
      setSession({
        source: "upload",
        title: upload.fileName.replace(/\.[^.]+$/, "") || "Uploaded Screenshot",
        upload,
        imageUrl: upload.dataUrl,
        codeByMode: {},
      });
      window.scrollTo({ top: 0, behavior: "instant" });
      void generateFromUpload(upload, mode, false);
    },
    [generateFromUpload, mode]
  );

  const handlePresetSelect = useCallback((preset: SamplePreset) => {
    requestIdRef.current += 1;
    setIsLoading(false);
    setIsRefining(false);
    setError(null);
    setSession({
      source: "preset",
      title: preset.title,
      preset,
      imageUrl: preset.imageDataUrl,
      codeByMode: {
        tailwind: preset.tailwindCode,
        vanilla: preset.vanillaCode,
      },
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleModeChange = useCallback(
    (nextMode: OutputMode) => {
      if (nextMode === mode) return;
      setMode(nextMode);
      setError(null);

      if (
        session &&
        session.source === "upload" &&
        session.upload &&
        !session.codeByMode[nextMode]
      ) {
        void generateFromUpload(session.upload, nextMode, true);
      }
    },
    [generateFromUpload, mode, session]
  );

  const handleCodeChange = useCallback(
    (nextCode: string) => {
      setSession((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          codeByMode: {
            ...prev.codeByMode,
            [mode]: nextCode,
          },
        };
      });
    },
    [mode]
  );

  const handleRefine = useCallback(
    async (instruction: string): Promise<boolean> => {
      if (!session) return false;
      const currentCode = session.codeByMode[mode] ?? "";
      if (!currentCode.trim()) return false;

      const currentRequestId = ++requestIdRef.current;
      setError(null);
      setStageIndex(0);
      setIsRefining(true);

      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            currentCode,
            instruction,
            mode,
          }),
        });

        const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;

        if (requestIdRef.current !== currentRequestId) return false;

        if (!res.ok) {
          setError({
            message:
              typeof data.error === "string"
                ? data.error
                : "Could not apply that refinement. Please try again.",
            code: typeof data.code === "string" ? data.code : undefined,
          });
          return false;
        }

        const updatedCode = typeof data.code === "string" ? data.code : "";
        if (!updatedCode) {
          setError({
            message: "Refinement returned empty code. Your previous markup was preserved.",
          });
          return false;
        }

        setSession((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            codeByMode: {
              ...prev.codeByMode,
              [mode]: updatedCode,
            },
          };
        });
        return true;
      } catch {
        if (requestIdRef.current !== currentRequestId) return false;
        setError({
          message: "Network error while refining component. Please try again.",
        });
        return false;
      } finally {
        if (requestIdRef.current === currentRequestId) {
          setIsRefining(false);
        }
      }
    },
    [mode, session]
  );

  const handleReset = useCallback(() => {
    requestIdRef.current += 1;
    setIsLoading(false);
    setIsRefining(false);
    setError(null);
    setSession(null);
  }, []);

  const activeCode = session?.codeByMode[mode] ?? "";

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f5ee] text-[#1a1a1a]">
      {/* Minimal Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-black/8 bg-[#f7f5ee]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              id="brand-home"
              type="button"
              onClick={handleReset}
              className="group inline-flex items-baseline gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7656ee]"
            >
              <span className="font-serif text-[27px] leading-none font-normal italic tracking-[-0.015em] text-[#1a1a1a] transition-colors group-hover:text-[#7656ee]">
                SnapCSS
              </span>
              <span className="hidden rounded-full border border-black/8 bg-[#fbfaf6] px-2.5 py-0.5 text-[11px] font-medium text-[#6b6860] sm:inline-block">
                UI Screenshot → Code
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div
              role="group"
              aria-label="Global output format"
              className="inline-flex items-center rounded-xl border border-black/8 bg-[#efece3] p-0.5 text-[12px]"
            >
              <button
                id="header-mode-tailwind"
                type="button"
                onClick={() => handleModeChange("tailwind")}
                disabled={isLoading || isRefining}
                className={`rounded-[9px] px-2.5 py-1 font-medium transition-all ${
                  mode === "tailwind"
                    ? "bg-white text-[#1a1a1a] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                    : "text-[#6b6860] hover:text-[#1a1a1a]"
                }`}
              >
                Tailwind
              </button>
              <button
                id="header-mode-vanilla"
                type="button"
                onClick={() => handleModeChange("vanilla")}
                disabled={isLoading || isRefining}
                className={`rounded-[9px] px-2.5 py-1 font-medium transition-all ${
                  mode === "vanilla"
                    ? "bg-white text-[#1a1a1a] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                    : "text-[#6b6860] hover:text-[#1a1a1a]"
                }`}
              >
                HTML + CSS
              </button>
            </div>

            <a
              href="https://swrnym.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#6b6860] transition-colors hover:text-[#1a1a1a]"
            >
              <span>swrnym.xyz</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
          </div>
        </div>
      </header>

      {/* Graceful Error Toast / Banner */}
      {error && (
        <div className="mx-auto w-full max-w-4xl px-4 pt-4 sm:px-6">
          <div
            role="alert"
            className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#7656ee]/20 bg-white px-4 py-3 text-[13px] shadow-[0_2px_10px_rgba(26,26,26,0.04)]"
          >
            <div className="flex min-w-0 flex-1 items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7656ee]" />
              <div className="space-y-1">
                <p className="font-medium text-[#1a1a1a]">{error.message}</p>
                {error.code === "MISSING_API_KEY" && !session && (
                  <button
                    type="button"
                    onClick={() => handlePresetSelect(SAMPLE_PRESETS[0])}
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#7656ee] underline decoration-[#7656ee]/30 underline-offset-4 hover:text-[#6242df]"
                  >
                    Try the Pricing Card preset now →
                  </button>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setError(null)}
              aria-label="Dismiss alert"
              className="rounded-lg p-1 text-[#6b6860] transition-colors hover:bg-[#f7f5ee] hover:text-[#1a1a1a]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex flex-1 flex-col">
        {!session ? (
          <Dropzone
            onImageSelect={handleImageSelect}
            onPresetSelect={handlePresetSelect}
            onValidationError={(message) => setError({ message })}
            disabled={isLoading}
          />
        ) : (
          <Workspace
            title={session.title}
            mode={mode}
            onModeChange={handleModeChange}
            code={activeCode}
            onCodeChange={handleCodeChange}
            originalImageUrl={session.imageUrl}
            isLoading={isLoading}
            isRefining={isRefining}
            loadingStage={loadingStage}
            onReset={handleReset}
            onRefine={handleRefine}
          />
        )}
      </main>
    </div>
  );
}
