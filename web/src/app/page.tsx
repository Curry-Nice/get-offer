import Link from "next/link";
import { TOOLS } from "@/lib/tools";

export default function HomePage() {
  return (
    <div className="gradient-hero">
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium tracking-wide text-[var(--accent)] uppercase">
            AI 求职全流程
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            让简历真正
            <br />
            <span className="text-[var(--accent)]">通关 HR 筛选</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
            基于专业简历优化 Skill 打造的 Web 模板。部署后分享链接，团队成员即可使用
            — 简历诊断、JD 定制、STAR 改写、自我介绍、面试准备，一站搞定。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tools/match"
              className="inline-flex items-center rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
            >
              查看匹配分数
            </Link>
            <a
              href="#tools"
              className="inline-flex items-center rounded-full border border-[var(--border)] bg-white px-6 py-2.5 text-sm font-medium transition hover:border-[var(--accent)]"
            >
              浏览全部工具
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {[
            { n: "7", label: "核心工具", sub: "覆盖求职全流程" },
            { n: "1", label: "分钟上手", sub: "粘贴内容即可分析" },
            { n: "∞", label: "可部署分享", sub: "部署后生成公开链接" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm"
            >
              <div className="text-3xl font-bold text-[var(--accent)]">{s.n}</div>
              <div className="mt-1 font-medium">{s.label}</div>
              <div className="text-sm text-[var(--muted)]">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 className="mb-6 text-2xl font-bold">工具箱</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.id}
              href={`/tools/${tool.id}`}
              className="group rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm transition hover:border-[var(--accent)] hover:shadow-md"
            >
              <div className="text-3xl">{tool.icon}</div>
              <h3 className="mt-3 text-lg font-semibold group-hover:text-[var(--accent)]">
                {tool.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {tool.description}
              </p>
              <span className="mt-4 inline-flex text-sm font-medium text-[var(--accent)]">
                立即使用 →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-2xl border border-[var(--border)] bg-white p-8 sm:p-10">
          <h2 className="text-2xl font-bold">如何部署给他人使用？</h2>
          <ol className="mt-6 space-y-4 text-[var(--muted)]">
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
                1
              </span>
              <span>
                Fork 或复制本项目，在 <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm text-[var(--text)]">web/</code> 目录配置{" "}
                <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm text-[var(--text)]">OPENAI_API_KEY</code>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
                2
              </span>
              <span>
                部署到 Vercel / 自有服务器，详见项目根目录{" "}
                <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm text-[var(--text)]">DEPLOY.md</code>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
                3
              </span>
              <span>将部署链接分享给团队，他们打开网页即可使用全部工具</span>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
