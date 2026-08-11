"use client";

import {
  extractMatchScores,
  getScoreColor,
  getScoreHint,
  type MatchScoreEntry,
} from "@/lib/match-score";

interface Props {
  output: string;
}

function ScoreRing({ entry }: { entry: MatchScoreEntry }) {
  const color = getScoreColor(entry.score);
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (entry.score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-24 w-24">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 80 80">
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="var(--border)"
            strokeWidth="6"
          />
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold tabular-nums" style={{ color }}>
            {entry.score}
          </span>
          <span className="text-[10px] text-[var(--muted)]">%</span>
        </div>
      </div>
      <span className="max-w-[120px] text-center text-xs text-[var(--muted)]">
        {entry.label}
      </span>
    </div>
  );
}

export function MatchScorePanel({ output }: Props) {
  const scores = extractMatchScores(output);
  if (scores.length === 0) return null;

  const primary = scores[0];
  const hint = getScoreHint(primary.score);

  return (
    <div className="border-b border-[var(--border)] bg-[var(--accent-soft)]/40 px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold">简历匹配度</span>
        {scores.length > 1 && (
          <span className="text-xs text-[var(--muted)]">优化前后对比</span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-6">
        {scores.map((entry, i) => (
          <div key={`${entry.label}-${entry.score}-${i}`} className="flex items-center gap-4">
            {i > 0 && (
              <span className="text-lg text-[var(--muted)]" aria-hidden>
                →
              </span>
            )}
            <ScoreRing entry={entry} />
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">{hint}</p>
    </div>
  );
}
