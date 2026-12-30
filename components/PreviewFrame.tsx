"use client";

import { useMemo } from "react";
import type { OutputMode } from "@/lib/prompts";

export type PreviewViewMode = "preview" | "original" | "split";
export type ViewportSize = "desktop" | "tablet" | "mobile";

interface PreviewFrameProps {
  code: string;
  mode: OutputMode;
  viewMode: PreviewViewMode;
  viewport: ViewportSize;
  originalImageUrl: string | null;
  isLoading: boolean;
  loadingStage: string;
}

export function buildStandaloneHtmlDocument(code: string, mode: OutputMode): string {
  const tailwindHead =
    mode === "tailwind"
      ? `<script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Text', 'Helvetica Neue', 'sans-serif'],
            display: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
            mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
          },
        },
      },
    };
  </script>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>SnapCSS Component</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
  ${tailwindHead}
  <style>
    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      background: #f7f5ee;
      color: #1a1a1a;
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .snapcss-stage {
      min-height: 100vh;
      width: 100%;
      padding: 28px 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
    }
    .snapcss-stage-inner {
      width: 100%;
    }
  </style>
</head>
<body>
  <div class="snapcss-stage">
    <div class="snapcss-stage-inner">
${code}
    </div>
  </div>
</body>
</html>`;
}

const VIEWPORT_WIDTH_CLASS: Record<ViewportSize, string> = {
  desktop: "max-w-full",
  tablet: "max-w-[768px]",
  mobile: "max-w-[375px]",
};

const VIEWPORT_LABEL: Record<ViewportSize, string> = {
  desktop: "Desktop · 100%",
  tablet: "Tablet · 768px",
  mobile: "Mobile · 375px",
};

function LoadingSkeleton({ stage }: { stage: string }) {
  return (
    <div
      className="flex h-full min-h-[420px] w-full flex-col items-center justify-center bg-[#f7f5ee] p-6"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="w-full max-w-sm rounded-2xl border border-black/8 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-3">
          <div className="snap-shimmer h-10 w-10 rounded-xl" />
          <div className="flex-1 space-y-2">
            <div className="snap-shimmer h-3.5 w-32 rounded-md" />
            <div className="snap-shimmer h-2.5 w-24 rounded-md" />
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          <div className="snap-shimmer h-3 w-full rounded-md" />
          <div className="snap-shimmer h-3 w-5/6 rounded-md" />
          <div className="snap-shimmer h-3 w-2/3 rounded-md" />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="snap-shimmer h-10 rounded-xl" />
          <div className="snap-shimmer h-10 rounded-xl" />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2.5 rounded-full border border-black/8 bg-white px-4 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#7656ee]" />
        <span className="text-[12.5px] font-medium text-[#1a1a1a]">{stage}</span>
      </div>
    </div>
  );
}

function OriginalImagePane({ imageUrl }: { imageUrl: string | null }) {
  if (!imageUrl) {
    return (
      <div className="flex h-full min-h-[360px] w-full items-center justify-center bg-[#f7f5ee] p-8 text-center text-[13px] text-[#6b6860]">
        No original screenshot available for this session.
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[360px] w-full items-center justify-center overflow-auto bg-[#f7f5ee] p-6">
      <div className="overflow-hidden rounded-xl border border-black/10 bg-white p-2 shadow-[0_2px_12px_rgba(26,26,26,0.05)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt="Original uploaded UI screenshot"
          className="max-h-[520px] max-w-full rounded-lg object-contain"
        />
      </div>
    </div>
  );
}

export function PreviewFrame({
  code,
  mode,
  viewMode,
  viewport,
  originalImageUrl,
  isLoading,
  loadingStage,
}: PreviewFrameProps) {
  const srcDoc = useMemo(() => buildStandaloneHtmlDocument(code, mode), [code, mode]);

  if (viewMode === "original") {
    return (
      <div className="relative flex h-full w-full flex-col bg-[#f7f5ee]">
        <div className="flex items-center justify-between border-b border-black/8 bg-[#fbfaf6] px-4 py-2 text-[11.5px] text-[#6b6860]">
          <span className="font-medium text-[#1a1a1a]">Original Screenshot</span>
          <span>Reference capture</span>
        </div>
        <div className="flex-1 overflow-auto">
          <OriginalImagePane imageUrl={originalImageUrl} />
        </div>
      </div>
    );
  }

  if (viewMode === "split") {
    return (
      <div className="flex h-full w-full flex-col bg-[#f7f5ee]">
        <div className="flex items-center justify-between border-b border-black/8 bg-[#fbfaf6] px-4 py-2 text-[11.5px] text-[#6b6860]">
          <span className="font-medium text-[#1a1a1a]">Side-by-Side Comparison</span>
          <span>{VIEWPORT_LABEL[viewport]}</span>
        </div>
        <div className="grid flex-1 grid-cols-1 divide-y divide-black/8 xl:grid-cols-2 xl:divide-x xl:divide-y-0">
          <div className="relative flex min-h-[260px] flex-col">
            <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full border border-black/8 bg-white/90 px-2.5 py-0.5 text-[10.5px] font-medium text-[#6b6860] backdrop-blur-xs">
              Original
            </span>
            <OriginalImagePane imageUrl={originalImageUrl} />
          </div>
          <div className="relative flex min-h-[300px] flex-col items-center bg-[#f0ede4]/60 p-3">
            <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full border border-black/8 bg-white/90 px-2.5 py-0.5 text-[10.5px] font-medium text-[#7656ee] backdrop-blur-xs">
              Live Preview
            </span>
            {isLoading ? (
              <LoadingSkeleton stage={loadingStage} />
            ) : (
              <div
                className={`h-full w-full transition-[max-width] duration-300 ease-out ${VIEWPORT_WIDTH_CLASS[viewport]} ${
                  viewport !== "desktop"
                    ? "overflow-hidden rounded-xl border border-black/10 bg-[#f7f5ee] shadow-[0_2px_12px_rgba(26,26,26,0.06)]"
                    : "overflow-hidden rounded-xl border border-black/8 bg-[#f7f5ee]"
                }`}
              >
                <iframe
                  title="Live component preview (split)"
                  srcDoc={srcDoc}
                  sandbox="allow-scripts"
                  className="h-full min-h-0 w-full border-0 bg-[#f7f5ee]"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#f7f5ee]">
      <div className="flex shrink-0 items-center justify-between border-b border-black/8 bg-[#fbfaf6] px-4 py-2 text-[11.5px] text-[#6b6860]">
        <span className="font-medium text-[#1a1a1a]">Live Preview</span>
        <span>{VIEWPORT_LABEL[viewport]}</span>
      </div>

      <div
        className={`flex min-h-0 flex-1 items-stretch justify-center overflow-auto transition-colors duration-200 ${
          viewport === "desktop" ? "bg-[#f7f5ee] p-0" : "bg-[#f0ede4]/70 p-4 sm:p-6"
        }`}
      >
        {isLoading ? (
          <LoadingSkeleton stage={loadingStage} />
        ) : (
          <div
            className={`flex h-full min-h-0 w-full flex-1 flex-col transition-[max-width] duration-300 ease-out ${VIEWPORT_WIDTH_CLASS[viewport]} ${
              viewport !== "desktop"
                ? "overflow-hidden rounded-2xl border border-black/10 bg-[#f7f5ee] shadow-[0_4px_20px_rgba(26,26,26,0.06)]"
                : ""
            }`}
          >
            <iframe
              title="Live component preview"
              srcDoc={srcDoc}
              sandbox="allow-scripts"
              className="h-full min-h-0 w-full flex-1 border-0 bg-[#f7f5ee]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
