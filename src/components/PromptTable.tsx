"use client";

import { useEffect, useState } from "react";
import type { PromptRow } from "@/lib/types";
import { CopyButton } from "./CopyButton";

function preview(text: string, max = 200) {
  const t = text.trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max).trimEnd()}…`;
}

type Props = {
  rows: PromptRow[];
  sortAsc: boolean;
  onToggleSort: () => void;
};

const rowInteractive =
  "group border-b border-border-light transition-colors duration-200 ease-out hover:bg-[linear-gradient(90deg,rgba(66,133,244,0.10),rgba(66,133,244,0.035)_42%,transparent)] focus-within:bg-[linear-gradient(90deg,rgba(66,133,244,0.10),rgba(66,133,244,0.035)_42%,transparent)]";

export function PromptTable({ rows, sortAsc, onToggleSort }: Props) {
  const [open, setOpen] = useState<PromptRow | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="mt-10 hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-base leading-[1.5]">
          <thead>
            <tr className="border-b border-border">
              <th className="pb-4 pr-4 text-sm font-bold uppercase tracking-wide text-ink">
                장
              </th>
              <th className="pb-4 pr-4 text-sm font-bold uppercase tracking-wide text-ink">
                절
              </th>
              <th className="pb-4 pr-4">
                <button
                  type="button"
                  onClick={onToggleSort}
                  className="inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide text-ink underline-offset-4 hover:underline"
                >
                  쪽수
                  <span aria-hidden className="text-gemini-blue">
                    {sortAsc ? "↑" : "↓"}
                  </span>
                </button>
              </th>
              <th className="pb-4 pr-4 text-sm font-bold uppercase tracking-wide text-ink">
                프롬프트
              </th>
              <th className="pb-4 text-sm font-bold uppercase tracking-wide text-ink">
                &nbsp;
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className={rowInteractive}>
                <td className="max-w-[140px] py-4 pr-4 align-top text-ink transition-colors duration-200 group-hover:text-gemini-blue-dark group-focus-within:text-gemini-blue-dark">
                  {r.chapter}
                </td>
                <td className="max-w-[220px] py-4 pr-4 align-top text-ink">
                  {r.section || "—"}
                </td>
                <td className="whitespace-nowrap py-4 pr-4 align-top text-ink">
                  {r.page > 0 ? `${r.page}쪽` : "—"}
                </td>
                <td className="max-w-xl py-4 pr-4 align-top text-[hsl(0,0%,28%)] transition-colors duration-200 group-hover:text-ink group-focus-within:text-ink">
                  <p className="line-clamp-3 whitespace-pre-wrap">{preview(r.prompt)}</p>
                  {r.prompt.length > 200 ? (
                    <button
                      type="button"
                      className="mt-2 text-sm font-semibold text-gemini-blue-dark underline decoration-gemini-blue underline-offset-4"
                      onClick={() => setOpen(r)}
                    >
                      더 보기
                    </button>
                  ) : null}
                </td>
                <td className="py-4 align-top transition-opacity duration-200 md:opacity-80 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                  <CopyButton text={r.prompt} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-10 flex flex-col gap-4 md:hidden">
        {rows.map((r) => (
          <li
            key={r.id}
            className="group shadow-card border border-border-light bg-surface p-5 rounded-[var(--radius-soft)] transition-[background-color,border-color,box-shadow] duration-200 ease-out hover:border-gemini-blue/40 hover:bg-gemini-tint/25 hover:shadow-card-hover focus-within:border-gemini-blue/40 focus-within:bg-gemini-tint/25 focus-within:shadow-card-hover"
          >
            <p className="text-sm font-bold uppercase tracking-wide text-ink transition-colors duration-200 group-hover:text-gemini-blue-dark">
              {r.chapter}
            </p>
            <p className="mt-1 text-base text-ink">{r.section || "—"}</p>
            <p className="mt-1 text-sm text-[hsl(0,0%,24%)]">
              {r.page > 0 ? `${r.page}쪽` : "쪽수 없음"}
            </p>
            <p className="mt-3 line-clamp-4 whitespace-pre-wrap text-base leading-[1.5] text-[hsl(0,0%,24%)]">
              {preview(r.prompt, 160)}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {r.prompt.length > 160 ? (
                <button
                  type="button"
                  className="text-sm font-semibold text-gemini-blue-dark underline decoration-gemini-blue underline-offset-4"
                  onClick={() => setOpen(r)}
                >
                  더 보기
                </button>
              ) : null}
              <CopyButton text={r.prompt} className="ml-auto" />
            </div>
          </li>
        ))}
      </ul>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(31,31,31,0.48)] p-4"
          role="presentation"
          onClick={() => setOpen(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="prompt-dialog-title"
            className="shadow-card max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-border bg-surface p-8 rounded-[var(--radius-soft)]"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <h3
              id="prompt-dialog-title"
              className="text-2xl leading-[1.15] font-bold text-ink"
            >
              전체 프롬프트
            </h3>
            <p className="mt-2 text-sm text-[hsl(0,0%,24%)]">
              {open.chapter}
              {open.section ? ` · ${open.section}` : ""}
              {open.page > 0 ? ` · ${open.page}쪽` : ""}
            </p>
            <pre className="mt-6 whitespace-pre-wrap font-sans text-base leading-[1.5] text-ink">
              {open.prompt}
            </pre>
            <div className="mt-8 flex flex-wrap gap-3">
              <CopyButton text={open.prompt} />
              <button
                type="button"
                className="inline-flex min-h-[44px] items-center justify-center border border-border bg-surface px-4 py-3 text-base font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gemini-blue motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 rounded-[var(--radius-soft)] hover:bg-gemini-tint/60"
                onClick={() => setOpen(null)}
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
