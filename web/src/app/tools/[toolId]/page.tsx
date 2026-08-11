import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolWorkspace } from "@/components/ToolWorkspace";
import { getTool } from "@/lib/tools";
import {
  getAvailableExamples,
  getTemplateDefault,
} from "@/lib/templates.server";

interface Props {
  params: Promise<{ toolId: string }>;
}

export async function generateStaticParams() {
  return [
    { toolId: "match" },
    { toolId: "diagnose" },
    { toolId: "tailor" },
    { toolId: "star" },
    { toolId: "intro" },
    { toolId: "interview" },
    { toolId: "jd-analyze" },
  ];
}

export default async function ToolPage({ params }: Props) {
  const { toolId } = await params;
  const tool = getTool(toolId);

  if (!tool) notFound();

  const defaultInputs: Record<string, string> = {};
  for (const field of tool.fields) {
    defaultInputs[field.key] = getTemplateDefault(field.key);
  }

  return (
    <div>
      <div className="border-b border-[var(--border)] bg-white/60 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="text-sm text-[var(--muted)] hover:text-[var(--accent)]"
        >
          ← 返回工具箱
        </Link>
      </div>
      <ToolWorkspace
        tool={tool}
        defaultInputs={defaultInputs}
        availableExamples={getAvailableExamples()}
      />
    </div>
  );
}
