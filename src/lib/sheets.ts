import Papa from "papaparse";
import type { PromptRow } from "./types";

const SHEET_ID = "1KW0ZKKdGV_ICe1H3wNVHYrJVSaX_qwZvg8Gq56nIfJ8";
const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=0`;

export async function fetchPrompts(): Promise<PromptRow[]> {
  try {
    const res = await fetch(CSV_URL, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const csv = await res.text();
    const parsed = Papa.parse<Record<string, string>>(csv, {
      header: true,
      skipEmptyLines: "greedy",
    });
    const data = parsed.data ?? [];

    let curChapter = "";
    let curSection = "";
    const rows: PromptRow[] = [];

    for (const r of data) {
      const 장 = r["장"]?.trim() ?? "";
      const 절 = r["절"]?.trim() ?? "";
      const 쪽 = r["쪽수"]?.trim() ?? "";
      const 프롬프트 = r["프롬프트"]?.trim() ?? "";

      if (장) curChapter = 장;
      if (절) curSection = 절;
      if (!프롬프트) continue;
      if (!curChapter) continue;

      const pageNum = Number.parseInt(쪽.replace(/[^\d]/g, ""), 10);
      rows.push({
        id: rows.length,
        chapter: curChapter,
        section: curSection,
        page: Number.isFinite(pageNum) ? pageNum : 0,
        prompt: 프롬프트,
      });
    }

    return rows;
  } catch {
    return [];
  }
}
