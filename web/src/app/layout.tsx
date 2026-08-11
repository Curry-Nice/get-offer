import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const noto = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
});

export const metadata: Metadata = {
  title: "简历通关器 — AI 求职全流程助手",
  description:
    "简历诊断、JD 定制、STAR 改写、自我介绍、面试准备 — 一站式 AI 求职工具",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className={`${noto.variable} font-sans antialiased`}>
        <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/80 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="text-xl">📄</span>
              <span>简历通关器</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm text-[var(--muted)]">
              <Link href="/" className="hover:text-[var(--text)] transition-colors">
                工具
              </Link>
              <Link
                href="/#tools"
                className="hidden sm:inline hover:text-[var(--text)] transition-colors"
              >
                全部工具
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-[var(--border)] py-8 text-center text-sm text-[var(--muted)]">
          <p>简历通关器 · 开源模板 · 自行部署后分享链接即可使用</p>
          <p className="mt-2">
            由{" "}
            <a
              href="https://x.com/NiceJCurry"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] hover:underline"
            >
              NiceJ
            </a>{" "}
            开源 ·{" "}
            <a
              href="https://freemake.cc/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)] hover:underline"
            >
              FreeMake.cc
            </a>
            {" · "}
            <a
              href="https://aimakessong.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)] hover:underline"
            >
              AI Makes Song
            </a>
            {" · "}
            <a
              href="https://bestclaw.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)] hover:underline"
            >
              BestClaw
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
