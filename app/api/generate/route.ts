import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import {
  getGenerationSystemPrompt,
  getRefinementSystemPrompt,
  stripCodeFences,
  type OutputMode,
} from "@/lib/prompts";

export const maxDuration = 60;

const ALLOWED_MIME_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB
const MAX_CODE_CHARS = 80_000;
const MAX_INSTRUCTION_CHARS = 1_500;

const RATE_LIMIT_MAX = 15;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

// Official current free-tier-capable Gemini Flash models (gemini-2.5-flash was deprecated in late 2026)
const DEFAULT_MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash"] as const;

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateBucket>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "local";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();

  if (rateLimitStore.size > 500) {
    for (const [key, bucket] of rateLimitStore.entries()) {
      if (bucket.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function isOutputMode(value: unknown): value is OutputMode {
  return value === "tailwind" || value === "vanilla";
}

function extractRawBase64(input: string): string {
  const trimmed = input.trim();
  const dataUrlMatch = trimmed.match(/^data:[^;]+;base64,(.+)$/i);
  return dataUrlMatch ? dataUrlMatch[1].replace(/\s+/g, "") : trimmed.replace(/\s+/g, "");
}

function estimateBase64Bytes(base64: string): number {
  const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
  return Math.max(0, Math.floor((base64.length * 3) / 4) - padding);
}

function getModelCandidates(): string[] {
  const custom = process.env.GEMINI_MODEL?.trim();
  if (custom) {
    return [custom, ...DEFAULT_MODELS.filter((m) => m !== custom)];
  }
  return [...DEFAULT_MODELS];
}

function parseUpstreamError(err: unknown): {
  status: number;
  code: string;
  message: string;
  shouldFallbackModel: boolean;
} {
  const rawMessage =
    err instanceof Error
      ? err.message
      : typeof err === "string"
        ? err
        : "Unknown Gemini API error";

  const statusFromErr =
    typeof err === "object" && err !== null && "status" in err && typeof err.status === "number"
      ? err.status
      : undefined;

  const lower = rawMessage.toLowerCase();

  if (
    statusFromErr === 401 ||
    lower.includes("api_key_invalid") ||
    lower.includes("api key not valid") ||
    lower.includes("invalid api key")
  ) {
    return {
      status: 401,
      code: "INVALID_API_KEY",
      message:
        "Your GEMINI_API_KEY appears invalid. Verify the key in Vercel Environment Variables (no extra quotes or spaces) and redeploy.",
      shouldFallbackModel: false,
    };
  }

  if (
    statusFromErr === 429 ||
    lower.includes("resource_exhausted") ||
    lower.includes("quota") ||
    lower.includes("rate limit")
  ) {
    return {
      status: 429,
      code: "GEMINI_QUOTA_EXCEEDED",
      message:
        "Gemini API free-tier rate limit or quota was reached. Wait a moment and try again, or try the instant sample presets.",
      shouldFallbackModel: true,
    };
  }

  if (
    statusFromErr === 404 ||
    lower.includes("not found") ||
    lower.includes("no longer available") ||
    lower.includes("is not supported")
  ) {
    return {
      status: 502,
      code: "MODEL_UNAVAILABLE",
      message: "The configured Gemini model was unavailable. Please try again in a moment.",
      shouldFallbackModel: true,
    };
  }

  if (statusFromErr === 403 || lower.includes("permission_denied")) {
    return {
      status: 403,
      code: "GEMINI_PERMISSION_DENIED",
      message:
        "Gemini API rejected the request (403 Permission Denied). Check that your Google AI Studio API key has access enabled and no referrer restrictions blocking Vercel.",
      shouldFallbackModel: false,
    };
  }

  const safeDetail = rawMessage
    .replace(/AIza[0-9A-Za-z_-]{20,}/g, "[REDACTED]")
    .replace(/\s+/g, " ")
    .slice(0, 180);

  return {
    status: 502,
    code: "UPSTREAM_ERROR",
    message: `Gemini request failed (${safeDetail}). Please try again.`,
    shouldFallbackModel: false,
  };
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: "Invalid JSON payload.", code: "INVALID_PAYLOAD" },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON.", code: "INVALID_JSON" },
      { status: 400 }
    );
  }

  const { mode, imageBase64, mimeType, currentCode, instruction } = body;

  if (!isOutputMode(mode)) {
    return NextResponse.json(
      { error: 'Invalid mode. Expected "tailwind" or "vanilla".', code: "INVALID_MODE" },
      { status: 400 }
    );
  }

  const isRefinement = currentCode !== undefined || instruction !== undefined;

  let cleanedBase64 = "";
  let validMimeType = "";
  let validCurrentCode = "";
  let validInstruction = "";

  if (isRefinement) {
    if (typeof currentCode !== "string" || currentCode.trim().length === 0) {
      return NextResponse.json(
        { error: "Missing currentCode for refinement.", code: "MISSING_CODE" },
        { status: 400 }
      );
    }
    if (typeof instruction !== "string" || instruction.trim().length === 0) {
      return NextResponse.json(
        { error: "Please enter a refinement instruction.", code: "MISSING_INSTRUCTION" },
        { status: 400 }
      );
    }
    if (currentCode.length > MAX_CODE_CHARS) {
      return NextResponse.json(
        { error: "Component code is too large to refine.", code: "CODE_TOO_LARGE" },
        { status: 400 }
      );
    }
    if (instruction.trim().length > MAX_INSTRUCTION_CHARS) {
      return NextResponse.json(
        { error: "Refinement instruction is too long (max 1,500 characters).", code: "INSTRUCTION_TOO_LONG" },
        { status: 400 }
      );
    }
    validCurrentCode = currentCode;
    validInstruction = instruction.trim();
  } else {
    if (typeof imageBase64 !== "string" || imageBase64.trim().length === 0) {
      return NextResponse.json(
        { error: "Missing imageBase64 payload.", code: "MISSING_IMAGE" },
        { status: 400 }
      );
    }
    if (typeof mimeType !== "string" || !ALLOWED_MIME_TYPES.has(mimeType)) {
      return NextResponse.json(
        {
          error: "Unsupported image format. Please upload a PNG, JPG, or WebP screenshot.",
          code: "UNSUPPORTED_MIME_TYPE",
        },
        { status: 400 }
      );
    }
    cleanedBase64 = extractRawBase64(imageBase64);
    if (!cleanedBase64 || !/^[A-Za-z0-9+/=]+$/.test(cleanedBase64)) {
      return NextResponse.json(
        { error: "Invalid base64 image data.", code: "INVALID_BASE64" },
        { status: 400 }
      );
    }
    if (estimateBase64Bytes(cleanedBase64) > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds the 4MB limit. Please compress or crop your screenshot.", code: "IMAGE_TOO_LARGE" },
        { status: 413 }
      );
    }
    validMimeType = mimeType;
  }

  // Strip accidental surrounding quotes if pasted with quotes into env vars
  const apiKey = process.env.GEMINI_API_KEY?.trim().replace(/^["']|["']$/g, "");
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "GEMINI_API_KEY is not configured on the server yet. Add it to .env.local (or Vercel Environment Variables) to convert custom screenshots, or explore the 3 instant sample presets.",
        code: "MISSING_API_KEY",
      },
      { status: 503 }
    );
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: "Demo rate limit reached. Try the sample presets or try again later.",
        code: "RATE_LIMITED",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSec),
        },
      }
    );
  }

  const ai = new GoogleGenAI({ apiKey });
  const models = getModelCandidates();
  let lastParsedError: ReturnType<typeof parseUpstreamError> | null = null;

  for (const model of models) {
    try {
      const response = isRefinement
        ? await ai.models.generateContent({
            model,
            config: {
              systemInstruction: getRefinementSystemPrompt(mode),
            },
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Current component code (${mode === "tailwind" ? "Tailwind CSS" : "Vanilla HTML + CSS"}):\n\n${validCurrentCode}\n\nUser refinement request:\n${validInstruction}\n\nReturn ONLY the complete updated raw code with no markdown fences.`,
                  },
                ],
              },
            ],
          })
        : await ai.models.generateContent({
            model,
            config: {
              systemInstruction: getGenerationSystemPrompt(mode),
            },
            contents: [
              {
                role: "user",
                parts: [
                  {
                    inlineData: {
                      data: cleanedBase64,
                      mimeType: validMimeType,
                    },
                  },
                  {
                    text:
                      mode === "tailwind"
                        ? "Convert this UI screenshot into a clean, faithful, production-ready HTML fragment using Tailwind CSS utility classes. Return ONLY the raw HTML fragment without markdown code fences."
                        : "Convert this UI screenshot into clean, faithful, production-ready Vanilla HTML + CSS (a single scoped <style> block followed by semantic HTML markup). Return ONLY the raw code without markdown code fences.",
                  },
                ],
              },
            ],
          });

      const rawText = response.text ?? "";
      const code = stripCodeFences(rawText);

      if (!code) {
        return NextResponse.json(
          {
            error: "The model returned an empty response. Please try again with a clearer UI screenshot.",
            code: "EMPTY_RESPONSE",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ code });
    } catch (err) {
      console.error(`[SnapCSS /api/generate] Gemini error on model ${model}:`, err);
      const parsed = parseUpstreamError(err);
      lastParsedError = parsed;
      if (!parsed.shouldFallbackModel) {
        break;
      }
    }
  }

  return NextResponse.json(
    {
      error:
        lastParsedError?.message ??
        "Generation failed while contacting Gemini. Please check your API key and try again.",
      code: lastParsedError?.code ?? "UPSTREAM_ERROR",
    },
    { status: lastParsedError?.status ?? 502 }
  );
}
