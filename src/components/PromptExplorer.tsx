"use client";

import { useMemo, useState } from "react";
import type { PromptRow } from "@/lib/types";
import { PromptTable } from "./PromptTable";
import { ScrollReveal } from "./ScrollReveal";
import { SearchBar } from "./SearchBar";

type Props = {
  initialRows: PromptRow[];
};

export function PromptExplorer({ initialRows }: Props) {
  const [query, setQuery] = useState("");
  const [chapter, setChapter] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  const chapters = useMemo(() => {
    const s = new Set<string>();
    initialRows.forEach((r) => {
      if (r.chapter) s.add(r.chapter);
    });
    return Array.from(s).sort((a, b) => a.localeCompare(b, "ko"));
  }, [initialRows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = initialRows.filter((r) => {
      const matchChapter = !chapter || r.chapter === chapter;
      const hay = `${r.chapter} ${r.section} ${r.page} ${r.prompt}`.toLowerCase();
      const matchQ = !q || hay.includes(q);
      return matchChapter && matchQ;
    });
    return [...out].sort((a, b) => {
      const byPage = sortAsc ? a.page - b.page : b.page - a.page;
      if (byPage !== 0) return byPage;
      return sortAsc ? a.id - b.id : b.id - a.id;
    });
  }, [initialRows, query, chapter, sortAsc]);

  const filterActive = query.trim().length > 0 || chapter.length > 0;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-28 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
      <h2 className="text-[32px] leading-[1.15] font-bold text-ink md:text-[48px] md:leading-[0.95]">
        프롬프트 찾기
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-[1.5] text-[hsl(0,0%,28%)]">
        검색하거나 장을 고른 뒤{" "}
        <span className="font-extrabold text-gemini-blue-dark">복사</span> 버튼으로
        바로 붙여넣기
        하세요.
      </p>

      <ScrollReveal className="mt-10">
        <div className="border border-border-light bg-surface-muted p-6 shadow-card sm:p-8 md:p-10 rounded-[var(--radius-soft)]">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            chapter={chapter}
            onChapterChange={setChapter}
            chapters={chapters}
          />
          <p className="mt-6 flex flex-wrap items-center gap-2 text-sm leading-[1.43] text-[hsl(0,0%,28%)]">
            <span>
              총 {initialRows.length}개 중{" "}
              <span className="font-extrabold text-gemini-blue-dark">
                {filtered.length}
              </span>
              개
            </span>
            <span
              className={
                filterActive
                  ? "border-gemini-blue bg-gemini-tint/90 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-gemini-blue-dark border"
                  : "border-border bg-surface px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[hsl(0,0%,32%)] border"
              }
            >
              {filterActive ? "필터 적용 중" : "전체 보기"}
            </span>
          </p>

          {filtered.length === 0 ? (
            <p className="mt-10 text-base text-ink">
              조건에 맞는 프롬프트가 없습니다.
            </p>
          ) : (
            <PromptTable
              rows={filtered}
              sortAsc={sortAsc}
              onToggleSort={() => setSortAsc((v) => !v)}
            />
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
