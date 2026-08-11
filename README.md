# GetOffer

**AI-powered job search assistant that tailors your resume to any job description.**

GetOffer (简历通关器) analyzes your resume and target job descriptions, identifies skill and keyword gaps, and helps you build job-specific resumes optimized for ATS systems and human recruiters — plus interview prep, STAR rewrites, and JD intelligence.

Available as a **deployable Web app** or a **Cursor Skills workflow** for deeper customization.

## ✨ Features

### Web App (`web/`)

* 📄 Paste or load sample resume content
* 💼 Paste any job description
* 🤖 AI-powered resume diagnosis (format, quantification, keywords)
* 📊 **Resume–JD match score (0–100%)** with visual ring chart
* 🎯 JD-tailored resume generation with before/after match scores
* 🔍 Missing keyword & gap detection (dimension breakdown)
* ⭐ STAR achievement bullet rewriting
* 🎤 1.5–2 min self-introduction script generation
* 💬 Interview question prediction with STAR answer frameworks
* 📋 JD deep analysis (real requirements vs. surface requirements)
* 📊 ATS-friendly recommendations
* 📥 Copy optimized output (streaming results)

### Cursor Edition (Skills)

* 🧠 Agent-driven workflow via `.agents/skills/` and `.cursor/skills/`
* 📁 Local `data/` directory for resume, JD, and tailored resume variants
* 🔧 15+ specialized Skills (ATS optimizer, resume tailor, interview prep, JD decoder, etc.)

## How It Works

```text
Resume (+ optional target role)
   ↓
Resume Diagnosis
   ↓
        ┌──────────────┐
JD ───→ │ JD Analysis  │
        └──────────────┘
               ↓
       Resume / JD Matching
               ↓
       📊 Match Score (0–100%)
               ↓
       Gap & Keyword Analysis
               ↓
   ┌───────────┴───────────┐
   ↓                       ↓
Resume Optimization    Interview Prep
   ↓                       ↓
Job-specific Resume    STAR Answers & Intro Script
```

## Example

### Input

**Resume**

> Product Manager with 5 years of experience in consumer products, growth, and monetization. Led onboarding redesign — 7-day retention +15%. Built first-purchase funnel — conversion 3.2% → 6.8%.

**Job Description**

> Senior Product Manager — AI Social. Requires AI product experience, role-based interaction design, paid conversion paths, SQL data analysis, and 0-to-1 shipping experience.

### Analysis

**Match Score: 72%**

| Dimension | Score |
|-----------|-------|
| Hard skills | 68/100 |
| Soft skills | 80/100 |
| Experience fit | 75/100 |
| Industry fit | 70/100 |

**Keyword gaps identified:**

* AI Social / Roleplay product experience
* Paid conversion path design
* SQL & data-driven iteration
* Virtual character / companion systems

**Recommendations:**

* Surface side-project AI tooling experience
* Reframe growth metrics around conversion & ARPU
* Add JD keywords: role system, freemium funnel, A/B testing

### Optimization

Instead of inventing experience, GetOffer maps your real background to the target role and rewrites bullets to highlight the most relevant achievements with quantified impact — with an **estimated post-optimization match score** — ready for ATS parsing and recruiter review.

## Tech Stack

* **Next.js 15** — App Router, SSG tool pages
* **TypeScript** — Full type safety
* **React 19** — UI components
* **Tailwind CSS 4** — Styling
* **Vercel AI SDK** — Streaming LLM responses
* **OpenAI-compatible API** — OpenAI, DeepSeek, Qwen, Moonshot, etc.
* **Cursor Agent Skills** — Local deep-workflow automation

## Getting Started

### Web App

```bash
git clone https://github.com/Curry-Nice/get-offer.git

cd get-offer

pnpm install

cp web/.env.example web/.env.local
# Edit web/.env.local — add your API key

pnpm dev
# Open http://localhost:3000
```

**Usage:**

1. Pick a tool from the homepage
2. Paste your content or click **Load Sample**
3. Click **Start Analysis** — results stream on the right
4. Click **Copy All** to save the output

Deploy to Vercel: set **Root Directory** to `web`. See [DEPLOY.md](./DEPLOY.md).

### Cursor Edition

```bash
cp templates/初步简历.example.md data/初步简历.md
cp templates/目标岗位JD.example.md data/目标岗位JD.md
# Edit data/ files with your real information
```

Then in Cursor chat:

| Scenario | Example prompt |
|----------|----------------|
| Match score | "What's my match score for `data/目标岗位JD.md`?" |
| Resume diagnosis | "Diagnose issues in `data/初步简历.md`" |
| JD tailoring | "Tailor my resume to `data/目标岗位JD.md`" |
| STAR rewrite | "Rewrite this experience in STAR format: …" |
| Interview prep | "Predict interview questions from my resume + JD" |
| Tailored resume | "Generate a tailored resume and save to `data/定向简历/`" |

> `data/` is gitignored — never commit real resumes to a public repo.

## Environment Variables

Create `web/.env.local`:

```env
OPENAI_API_KEY=sk-your-api-key
OPENAI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
```

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Yes | API key |
| `OPENAI_BASE_URL` | No | Default `https://api.openai.com/v1`. DeepSeek: `https://api.deepseek.com/v1` |
| `AI_MODEL` | No | Default `gpt-4o-mini`. DeepSeek: `deepseek-chat` |

## Project Structure

```text
get-offer/
├── web/                  ← Web app (deploy this directory)
│   ├── src/app/          ← Pages & API routes
│   ├── src/lib/          ← Tool definitions & AI prompts
│   └── templates/        ← Web "Load Sample" content
├── templates/            ← Cursor workflow samples (copy to data/)
├── data/                 ← Your private data (gitignored)
├── .agents/skills/       ← Agent Skills
├── .cursor/skills/       ← Additional Skills
└── DEPLOY.md             ← Deployment guide
```

## Roadmap

* [x] Resume & JD text input
* [x] Resume diagnosis
* [x] JD-tailored resume generation
* [x] Resume–JD match score (0–100%) with UI
* [x] Keyword gap analysis & dimension breakdown
* [x] Before/after match score on tailored resume
* [x] STAR achievement rewriting
* [x] Self-introduction generation
* [x] Interview question prediction
* [x] JD deep analysis
* [x] OpenAI-compatible multi-provider support
* [x] Cursor Skills workflow
* [x] Sample templates & one-click load
* [ ] PDF / DOCX upload & parsing
* [ ] PDF export
* [ ] Resume templates library
* [ ] Cover letter generation
* [ ] GitHub profile analysis

## About the Author

Built and open-sourced by independent developer **[NiceJ](https://x.com/NiceJCurry)**.

| Project | Description |
|---------|-------------|
| [FreeMake.cc](https://freemake.cc/) | Free AI image generation — multi-model workspace, daily free credits |
| [FreeMake Tools](https://freemake.cc/tools) | 40+ free browser image tools — compress, convert, crop, and more |
| [AI Makes Song](https://aimakessong.com/) | AI music generation — text/lyrics to song, vocal separation |
| [BestClaw](https://bestclaw.io/) | Claw Agent reviews — compare OpenClaw, NanoClaw, and more |

Follow on X: [@NiceJCurry](https://x.com/NiceJCurry)

## Contributing

Contributions are welcome.

Feel free to open an issue or submit a pull request.

## License

MIT — see [LICENSE](./LICENSE).
