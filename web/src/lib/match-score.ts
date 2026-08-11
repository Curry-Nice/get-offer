export interface MatchScoreEntry {
  label: string;
  score: number;
}

const SCORE_PATTERNS: RegExp[] = [
  /(?:###\s*)?(?:📊\s*)?(?:预估)?匹配分数[：:\s]*(\d{1,3})\s*%(?:\s*[（(]([^）)]+)[）)])?/g,
  /(?:###\s*)?(?:📊\s*)?Match\s*Score[：:\s]*(\d{1,3})\s*%(?:\s*\(([^)]+)\))?/gi,
  /匹配度[：:\s]*(\d{1,3})\s*%\s*$/gm,
];

function clampScore(value: number): number {
  return Math.min(100, Math.max(0, value));
}

/** Parse match score lines from streamed AI markdown output. */
export function extractMatchScores(text: string): MatchScoreEntry[] {
  const seen = new Set<string>();
  const entries: MatchScoreEntry[] = [];

  for (const pattern of SCORE_PATTERNS) {
    pattern.lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = pattern.exec(text)) !== null) {
      const score = clampScore(parseInt(match[1], 10));
      const label = (match[2]?.trim() || "匹配分数").replace(/^优化/, "");
      const key = `${label}:${score}`;

      if (seen.has(key)) continue;
      seen.add(key);
      entries.push({ label, score });
    }
  }

  return entries;
}

export function getScoreLevel(score: number): "high" | "mid" | "low" {
  if (score >= 80) return "high";
  if (score >= 60) return "mid";
  return "low";
}

export function getScoreColor(score: number): string {
  const level = getScoreLevel(score);
  if (level === "high") return "var(--success)";
  if (level === "mid") return "var(--accent)";
  return "#c0392b";
}

export function getScoreHint(score: number): string {
  if (score >= 85) return "高度匹配，可重点优化表述与排序";
  if (score >= 70) return "较好匹配，补齐关键词后可投递";
  if (score >= 55) return "部分匹配，建议定向改写后再投";
  return "匹配度偏低，需显著调整简历重点";
}

export const TOOLS_WITH_MATCH_SCORE = new Set([
  "match",
  "tailor",
  "diagnose",
  "interview",
  "intro",
]);
