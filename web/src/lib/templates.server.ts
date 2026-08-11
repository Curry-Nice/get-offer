import { readFileSync } from "fs";
import { join } from "path";

const TEMPLATE_DIR = join(process.cwd(), "templates");

function load(name: string): string {
  try {
    return readFileSync(join(TEMPLATE_DIR, name), "utf-8");
  } catch {
    return "";
  }
}

export const TEMPLATE_DEFAULTS: Record<string, string> = {
  resume: load("初步简历.example.md"),
  jd: load("目标岗位JD.example.md"),
  experience: load("经历描述.example.md"),
};

export function getTemplateDefault(fieldKey: string): string {
  return TEMPLATE_DEFAULTS[fieldKey] ?? "";
}

export function getAvailableExamples(): Record<string, boolean> {
  return {
    resume: Boolean(TEMPLATE_DEFAULTS.resume),
    jd: Boolean(TEMPLATE_DEFAULTS.jd),
    experience: Boolean(TEMPLATE_DEFAULTS.experience),
  };
}
