import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";
import { buildUserMessage, SYSTEM_PROMPTS } from "@/lib/prompts";
import type { ToolId } from "@/lib/tools";

export const maxDuration = 60;

function getModel() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("未配置 OPENAI_API_KEY，请在环境变量中设置");
  }

  const openai = createOpenAI({
    apiKey,
    baseURL: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
  });

  const modelName = process.env.AI_MODEL || "gpt-4o-mini";
  return openai(modelName);
}

export async function POST(req: Request) {
  try {
    const { toolId, inputs } = (await req.json()) as {
      toolId: ToolId;
      inputs: Record<string, string>;
    };

    if (!toolId || !SYSTEM_PROMPTS[toolId]) {
      return Response.json({ error: "无效的工具类型" }, { status: 400 });
    }

    const result = streamText({
      model: getModel(),
      system: SYSTEM_PROMPTS[toolId],
      prompt: buildUserMessage(toolId, inputs),
      temperature: 0.7,
      maxTokens: 4096,
    });

    return result.toTextStreamResponse();
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "生成失败，请稍后重试";
    return Response.json({ error: message }, { status: 500 });
  }
}
