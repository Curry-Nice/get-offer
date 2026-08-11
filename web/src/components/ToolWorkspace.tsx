"use client";

import { useCallback, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import { MatchScorePanel } from "@/components/MatchScorePanel";
import { TOOLS_WITH_MATCH_SCORE } from "@/lib/match-score";
import type { ToolDefinition } from "@/lib/tools";

interface Props {
  tool: ToolDefinition;
  defaultInputs: Record<string, string>;
  availableExamples: Record<string, boolean>;
}

export function ToolWorkspace({ tool, defaultInputs, availableExamples }: Props) {
  const [inputs, setInputs] = useState<Record<string, string>>(defaultInputs);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = useCallback(async () => {
    for (const field of tool.fields) {
      if (field.required && !inputs[field.key]?.trim()) {
        setError(`请填写「${field.label}」`);
        return;
      }
    }

    setError("");
    setOutput("");
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolId: tool.id, inputs }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `请求失败 (${res.status})`);
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("无法读取响应流");

      const decoder = new TextDecoder();
      let text = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        setOutput(text);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "生成失败");
    } finally {
      setLoading(false);
    }
  }, [tool, inputs]);

  const loadExample = (fieldKey: string) => {
    const example = defaultInputs[fieldKey];
    if (example) {
      setInputs((prev) => ({ ...prev, [fieldKey]: example }));
    }
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(output);
  };

  const showMatchPanel = useMemo(
    () => TOOLS_WITH_MATCH_SCORE.has(tool.id) && Boolean(output),
    [tool.id, output]
  );

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-2 sm:px-6">
      <div className="space-y-4">
        <div>
          <span className="text-3xl">{tool.icon}</span>
          <h1 className="mt-2 text-2xl font-bold">{tool.title}</h1>
          <p className="mt-1 text-[var(--muted)]">{tool.description}</p>
        </div>

        {tool.fields.map((field) => (
          <div key={field.key}>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-sm font-medium">
                {field.label}
                {field.required && (
                  <span className="ml-1 text-[var(--accent)]">*</span>
                )}
              </label>
              {availableExamples[field.key] && (
                <button
                  type="button"
                  onClick={() => loadExample(field.key)}
                  className="text-xs text-[var(--accent)] hover:underline"
                >
                  加载示例
                </button>
              )}
            </div>
            <textarea
              value={inputs[field.key] || ""}
              onChange={(e) =>
                setInputs((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              placeholder={field.placeholder}
              rows={field.rows}
              className="w-full resize-y rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-sm leading-relaxed outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
            />
          </div>
        ))}

        {error && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="w-full rounded-xl bg-[var(--accent)] py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <span className="loading-dot">●</span>
              AI 分析中…
            </span>
          ) : (
            "开始分析"
          )}
        </button>
      </div>

      <div className="lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-2xl border border-[var(--border)] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
            <span className="text-sm font-medium">分析结果</span>
            {output && (
              <button
                type="button"
                onClick={copyOutput}
                className="text-xs text-[var(--accent)] hover:underline"
              >
                复制全文
              </button>
            )}
          </div>
          {showMatchPanel && <MatchScorePanel output={output} />}
          <div className="prose-output min-h-[320px] max-h-[70vh] overflow-y-auto px-5 py-4 text-sm">
            {output ? (
              <ReactMarkdown>{output}</ReactMarkdown>
            ) : loading ? (
              <p className="text-[var(--muted)]">
                <span className="loading-dot">●</span> 正在生成，请稍候…
              </p>
            ) : (
              <p className="text-[var(--muted)]">
                填写左侧内容后点击「开始分析」，结果将在此显示
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
