"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ImageUp, ArrowUpRight, Command } from "lucide-react";
import { SAMPLE_PRESETS, type SamplePreset } from "@/lib/presets";

const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_BYTES = 4 * 1024 * 1024; // 4 MB

export interface UploadedImage {
  dataUrl: string;
  base64: string;
  mimeType: string;
  fileName: string;
}

interface DropzoneProps {
  onImageSelect: (image: UploadedImage) => void;
  onPresetSelect: (preset: SamplePreset) => void;
  onValidationError: (message: string) => void;
  disabled?: boolean;
}

export function Dropzone({
  onImageSelect,
  onPresetSelect,
  onValidationError,
  disabled = false,
}: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = useCallback(
    (file: File) => {
      if (disabled) return;

      if (!ALLOWED_TYPES.has(file.type)) {
        onValidationError(
          "Unsupported file format. Please upload a PNG, JPG, or WebP screenshot."
        );
        return;
      }

      if (file.size > MAX_BYTES) {
        onValidationError(
          "That screenshot is larger than 4MB. Please crop or compress it and try again."
        );
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : "";
        const commaIndex = result.indexOf(",");
        if (!result || commaIndex === -1) {
          onValidationError("Could not read that image file. Please try another screenshot.");
          return;
        }
        const base64 = result.slice(commaIndex + 1);
        onImageSelect({
          dataUrl: result,
          base64,
          mimeType: file.type,
          fileName: file.name || "screenshot.png",
        });
      };
      reader.onerror = () => {
        onValidationError("Failed to read the selected image file.");
      };
      reader.readAsDataURL(file);
    },
    [disabled, onImageSelect, onValidationError]
  );

  // Global clipboard paste support (Cmd/Ctrl+V)
  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      if (disabled) return;
      const items = event.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        if (item.kind === "file" && item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            event.preventDefault();
            processFile(file);
            return;
          }
        }
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [disabled, processFile]);

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (disabled) return;

    const file = event.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!disabled && !isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    setIsDragging(false);
  };

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
    event.target.value = "";
  };

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
      {/* Editorial Headline */}
      <div className="max-w-2xl text-center">
        <h1 className="font-serif text-[2.65rem] leading-[1.06] font-normal tracking-[-0.015em] text-[#1a1a1a] sm:text-[3.75rem]">
          Turn any UI screenshot into{" "}
          <span className="italic">clean, editable code.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed tracking-[-0.005em] text-[#6b6860]">
          Drop a design capture, paste from your clipboard, or test a sample below to inspect
          semantic HTML, CSS, and Tailwind side by side.
        </p>
      </div>

      {/* Tactile Drag-and-Drop Zone */}
      <div className="mt-9 w-full max-w-2xl">
        <div
          id="snapcss-dropzone"
          role="button"
          tabIndex={0}
          aria-label="Upload a UI screenshot (PNG, JPG, or WebP up to 4MB)"
          onClick={() => !disabled && inputRef.current?.click()}
          onKeyDown={(e) => {
            if (!disabled && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`surface-card group relative cursor-pointer rounded-2xl p-3 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7656ee] ${
            isDragging
              ? "border-[#7656ee]/50 bg-[#fbfaf6] ring-4 ring-[#7656ee]/10"
              : "hover:border-black/15"
          } ${disabled ? "pointer-events-none opacity-60" : ""}`}
        >
          <input
            ref={inputRef}
            id="snapcss-file-input"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            onChange={handleFileInputChange}
            disabled={disabled}
          />

          <div
            className={`flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-11 text-center transition-colors duration-200 sm:py-14 ${
              isDragging
                ? "border-[#7656ee]/60 bg-[#7656ee]/[0.04]"
                : "border-black/12 bg-[#fbfaf6] group-hover:border-black/20 group-hover:bg-[#ffffff]"
            }`}
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-200 ${
                isDragging
                  ? "border-[#7656ee]/30 bg-[#7656ee]/10 text-[#7656ee]"
                  : "border-black/8 bg-white text-[#1a1a1a] shadow-[0_1px_2px_rgba(0,0,0,0.04)] group-hover:border-[#7656ee]/25 group-hover:text-[#7656ee]"
              }`}
            >
              <ImageUp className="h-5 w-5 stroke-[1.75]" />
            </div>

            <p className="mt-4 text-[15px] font-medium text-[#1a1a1a]">
              {isDragging ? "Release to convert screenshot" : "Drop a UI screenshot here"}
            </p>
            <p className="mt-1.5 text-[13px] text-[#6b6860]">
              or{" "}
              <span className="font-medium text-[#7656ee] underline decoration-[#7656ee]/30 underline-offset-4 transition-colors group-hover:text-[#6242df]">
                browse files
              </span>{" "}
              · PNG, JPG, WebP up to 4MB
            </p>

            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-white px-3 py-1 text-[11.5px] text-[#6b6860]">
              <Command className="h-3 w-3 text-[#6b6860]" />
              <span>Tip: Press ⌘V / Ctrl+V anywhere to paste a screenshot</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3 One-Click Sample Presets */}
      <div className="mt-12 w-full">
        <div className="mb-4 flex items-baseline justify-between gap-4 px-0.5">
          <h2 className="text-[12px] font-medium tracking-[0.06em] text-[#6b6860] uppercase">
            Instant Sample Presets
          </h2>
          <span className="text-[12px] text-[#6b6860]">
            No API call · Loads immediately
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              id={`preset-${preset.id}`}
              type="button"
              onClick={() => onPresetSelect(preset)}
              className="surface-card group flex flex-col overflow-hidden rounded-2xl text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-black/15 hover:shadow-[0_4px_16px_rgba(26,26,26,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7656ee]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-black/8 bg-[#f7f5ee] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preset.imageDataUrl}
                  alt={`${preset.title} sample UI preview`}
                  className="h-full w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium tracking-[0.05em] text-[#6b6860] uppercase">
                      {preset.category}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#6b6860] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7656ee]" />
                  </div>
                  <h3 className="mt-1 font-serif text-[22px] leading-tight italic tracking-[-0.01em] text-[#1a1a1a]">
                    {preset.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-snug text-[#6b6860]">
                    {preset.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
