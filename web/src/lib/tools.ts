export type ToolId =
  | "match"
  | "diagnose"
  | "tailor"
  | "star"
  | "intro"
  | "interview"
  | "jd-analyze";

export interface ToolDefinition {
  id: ToolId;
  title: string;
  description: string;
  icon: string;
  fields: ToolField[];
}

export interface ToolField {
  key: string;
  label: string;
  placeholder: string;
  rows: number;
  required: boolean;
}

export const TOOLS: ToolDefinition[] = [
  {
    id: "match",
    title: "简历匹配度",
    description: "评估简历与 JD 的匹配分数（0–100%），识别关键词差距与提升方向",
    icon: "📊",
    fields: [
      {
        key: "resume",
        label: "简历内容",
        placeholder: "粘贴你的完整简历…",
        rows: 14,
        required: true,
      },
      {
        key: "jd",
        label: "目标岗位 JD",
        placeholder: "粘贴完整职位描述…",
        rows: 12,
        required: true,
      },
    ],
  },
  {
    id: "diagnose",
    title: "简历诊断",
    description: "从格式、量化、关键词等维度诊断简历；可选 JD 输出匹配分数",
    icon: "🔍",
    fields: [
      {
        key: "resume",
        label: "简历内容",
        placeholder: "粘贴你的完整简历…",
        rows: 14,
        required: true,
      },
      {
        key: "jd",
        label: "目标岗位 JD（可选）",
        placeholder: "粘贴 JD 以计算匹配分数与关键词差距…",
        rows: 8,
        required: false,
      },
      {
        key: "targetRole",
        label: "目标岗位简述（可选）",
        placeholder: "例如：高级产品经理 · AI 社交",
        rows: 2,
        required: false,
      },
    ],
  },
  {
    id: "tailor",
    title: "JD 定制简历",
    description: "输出匹配分数、关键词差距分析，并生成定向定制版简历",
    icon: "🎯",
    fields: [
      {
        key: "resume",
        label: "原始简历",
        placeholder: "粘贴你的简历…",
        rows: 12,
        required: true,
      },
      {
        key: "jd",
        label: "目标岗位 JD",
        placeholder: "粘贴完整职位描述…",
        rows: 12,
        required: true,
      },
    ],
  },
  {
    id: "star",
    title: "STAR 成就改写",
    description: "将平淡的工作描述改写为有数据、有冲击力的成就陈述",
    icon: "⭐",
    fields: [
      {
        key: "experience",
        label: "原始经历描述",
        placeholder: "描述一段工作经历或项目，越详细越好…",
        rows: 10,
        required: true,
      },
      {
        key: "context",
        label: "补充信息（可选）",
        placeholder: "团队规模、可用数据、使用的工具/方法…",
        rows: 4,
        required: false,
      },
    ],
  },
  {
    id: "intro",
    title: "自我介绍生成",
    description: "基于简历生成口播版自我介绍；提供 JD 时附带匹配分数",
    icon: "🎤",
    fields: [
      {
        key: "resume",
        label: "简历内容",
        placeholder: "粘贴简历…",
        rows: 12,
        required: true,
      },
      {
        key: "jd",
        label: "目标岗位 JD（可选）",
        placeholder: "粘贴 JD 以便生成更匹配的版本…",
        rows: 8,
        required: false,
      },
    ],
  },
  {
    id: "interview",
    title: "面试题预测",
    description: "输出简历-JD 匹配分数，并预测高频面试题与 STAR 答题框架",
    icon: "💬",
    fields: [
      {
        key: "resume",
        label: "简历内容",
        placeholder: "粘贴简历…",
        rows: 10,
        required: true,
      },
      {
        key: "jd",
        label: "目标岗位 JD",
        placeholder: "粘贴 JD…",
        rows: 10,
        required: true,
      },
    ],
  },
  {
    id: "jd-analyze",
    title: "JD 深度解读",
    description: "解析 JD 真实需求 vs 表面要求，提取硬软技能关键词",
    icon: "📋",
    fields: [
      {
        key: "jd",
        label: "职位描述",
        placeholder: "粘贴完整 JD…",
        rows: 14,
        required: true,
      },
      {
        key: "company",
        label: "公司背景（可选）",
        placeholder: "公司名称、产品、行业…",
        rows: 3,
        required: false,
      },
    ],
  },
];

export function getTool(id: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.id === id);
}
