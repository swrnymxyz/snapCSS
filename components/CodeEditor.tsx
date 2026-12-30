"use client";

import { useMemo } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { html } from "@codemirror/lang-html";
import { EditorView } from "@codemirror/view";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { tags as t } from "@lezer/highlight";
import type { OutputMode } from "@/lib/prompts";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  mode: OutputMode;
  readOnly?: boolean;
  isSyncing?: boolean;
}

const warmEditorialTheme = EditorView.theme(
  {
    "&": {
      backgroundColor: "#fbfaf6",
      color: "#1a1a1a",
      height: "100%",
    },
    ".cm-content": {
      caretColor: "#7656ee",
      padding: "16px 0",
    },
    ".cm-cursor, .cm-dropCursor": {
      borderLeftColor: "#7656ee",
      borderLeftWidth: "2px",
    },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
      backgroundColor: "rgba(118, 86, 238, 0.14)",
    },
    ".cm-activeLine": {
      backgroundColor: "rgba(26, 26, 26, 0.028)",
    },
    ".cm-gutters": {
      backgroundColor: "#f7f5ee",
      color: "#9a958b",
      borderRight: "1px solid rgba(0, 0, 0, 0.06)",
      paddingRight: "6px",
      minWidth: "42px",
    },
    ".cm-activeLineGutter": {
      backgroundColor: "rgba(26, 26, 26, 0.04)",
      color: "#1a1a1a",
    },
    ".cm-line": {
      padding: "0 16px 0 12px",
    },
    ".cm-matchingBracket": {
      backgroundColor: "rgba(118, 86, 238, 0.16)",
      outline: "1px solid rgba(118, 86, 238, 0.32)",
    },
  },
  { dark: false }
);

const warmHighlightStyle = HighlightStyle.define([
  { tag: t.tagName, color: "#6847d9", fontWeight: "500" },
  { tag: t.angleBracket, color: "#8c877c" },
  { tag: t.attributeName, color: "#2c6b58" },
  { tag: t.attributeValue, color: "#9c5221" },
  { tag: t.string, color: "#9c5221" },
  { tag: t.propertyName, color: "#2c6b58" },
  { tag: t.className, color: "#6847d9" },
  { tag: t.keyword, color: "#6847d9", fontWeight: "500" },
  { tag: t.number, color: "#9c5221" },
  { tag: t.color, color: "#7656ee" },
  { tag: t.comment, color: "#9a958b", fontStyle: "italic" },
  { tag: t.punctuation, color: "#7c776e" },
  { tag: t.operator, color: "#6b6860" },
]);

export function CodeEditor({
  value,
  onChange,
  mode,
  readOnly = false,
  isSyncing = false,
}: CodeEditorProps) {
  const extensions = useMemo(
    () => [
      html(),
      warmEditorialTheme,
      syntaxHighlighting(warmHighlightStyle),
      EditorView.lineWrapping,
    ],
    []
  );

  const lineCount = useMemo(() => (value ? value.split("\n").length : 0), [value]);

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#fbfaf6]">
      <div className="flex shrink-0 items-center justify-between border-b border-black/8 bg-[#fbfaf6] px-4 py-2 text-[11.5px] text-[#6b6860]">
        <div className="flex items-center gap-2">
          <span className="font-medium text-[#1a1a1a]">
            {mode === "tailwind" ? "index.html · Tailwind" : "component.html · CSS"}
          </span>
          <span className="text-black/20">·</span>
          <span>{lineCount} lines</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              isSyncing ? "bg-[#7656ee]" : "bg-[#3f8f6b]"
            }`}
          />
          <span>{isSyncing ? "Updating preview…" : "Live editable"}</span>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <CodeMirror
          value={value}
          className="h-full"
          height="100%"
          extensions={extensions}
          onChange={onChange}
          readOnly={readOnly}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightActiveLine: true,
            foldGutter: false,
            dropCursor: true,
            allowMultipleSelections: true,
            indentOnInput: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: false,
          }}
        />
      </div>
    </div>
  );
}
