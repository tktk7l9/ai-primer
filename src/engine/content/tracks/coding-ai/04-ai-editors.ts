import type { Lesson } from "@/engine/content/types";

export const aiEditors: Lesson = {
  id: "coding-ai-04",
  slug: "ai-editors",
  title: {
    ja: "AIエディタ — Grok Build（旧Cursor）など",
    en: "AI-Native Editors: Grok Build (formerly Cursor) and Others",
  },
  summary: {
    ja: "エディタそのものがAIエージェントを中心に設計されたツール群。",
    en: "Editors designed from the ground up around AI agents.",
  },
  body: {
    ja: `## エディタ自体がAI前提で設計されている

**Grok Build** は、AIエージェントでソフトウェアを作ることを前提に設計されたコードエディタです。もとは **Cursor** という名前で、2026年8月にSpaceXが開発元のAnysphereを買収し、11月30日にSpaceXSIのコーディング製品とまとめてGrok Buildに改称しました。

### 特徴
- デスクトップアプリで、エージェントとの会話とコードの編集画面を行き来しながら作業する。
- Grok・OpenAI・Anthropic・Googleのモデルや、オープンウェイトのモデルから選べる（他社のモデルを使えるのは上位の有料プランから。無料プランでは使えない）。「Auto」にすると、タスクごとに性能と費用のバランスを見てモデルを選ぶ。
- 計画をクラウドのエージェントに渡すと、パソコンを閉じていても作業が続く。クラウドのエージェントはそれぞれ専用の仮想マシンでコードとテストを動かし、結果をプルリクエストにして返す。
- スマートフォンから作業を始めたり、結果を確認してマージしたりできる。

**コード補完型（レッスン2）やエージェント型CLI（レッスン3）との違い**は、エディタというアプリケーション全体が「AIエージェントと一緒に作業する」という前提で設計し直されている点です。既存のエディタにAI機能を追加するのではなく、AI活用を軸に作られています。

Googleの **Antigravity** も、複数のエージェントを並行して管理するアプリ、エージェント前提のIDE、CLIをそろえた開発プラットフォームです。

製品の名前や運営会社は、このように短い期間で変わることがあります。ツールを選ぶときは、公式サイトで現在の名前・料金・使えるモデルを確かめましょう。`,
    en: `## The editor itself is built around AI

**Grok Build** is a code editor designed from the ground up for building software with AI agents. It used to be called **Cursor**: SpaceX acquired its maker, Anysphere, in August 2026, and on November 30 it was merged with SpaceXSI's coding products and renamed Grok Build.

### Features
- A desktop app where you move between conversations with agents and the code editor.
- Lets you choose models from Grok, OpenAI, Anthropic and Google, or open-weight models (other providers' models need one of the higher paid plans; the free plan doesn't include them). With "Auto", it picks a model for each task, balancing capability against cost.
- Hand a plan to a cloud agent and the work carries on even with your computer closed. Each cloud agent runs the code and tests in its own virtual machine and returns the result as a pull request.
- You can start work, review results and merge from your phone.

**What sets it apart from completion tools (Lesson 2) or agentic CLIs (Lesson 3)**: the whole editor application is redesigned around working alongside an AI agent, rather than bolting AI features onto an existing editor.

Google's **Antigravity** is a similar development platform: an app for managing several agents in parallel, an agent-first IDE, and a CLI.

Product names and owners can change this quickly. When choosing a tool, check the official site for its current name, pricing and supported models.`,
  },
  quiz: [
    {
      kind: "boolean",
      prompt: {
        ja: "Grok Build（旧Cursor）では、Grokだけでなく、OpenAI・Anthropic・Googleなど複数の提供元のモデルから選べる。",
        en: "Grok Build (formerly Cursor) lets you choose models from several providers, such as OpenAI, Anthropic and Google, not only Grok.",
      },
      answer: true,
      explanation: {
        ja: "運営会社のモデルだけに固定されておらず、複数の提供元のモデルから選べる設計です（他社のモデルは上位の有料プランで使えます）。",
        en: "It isn't locked to its owner's models; you can choose across providers (other providers' models come with the higher paid plans).",
      },
    },
  ],
  sources: [
    { label: "Google Antigravity", url: "https://antigravity.google/" },
    { label: "Grok: Grok Build", url: "https://grok.com/product/build" },
    { label: "Grok: Cursor is now Grok Build（2026-11-30）", url: "https://grok.com/news/cursor-is-now-grok-build" },
    { label: "Grok: Pricing", url: "https://grok.com/pricing" },
    { label: "Grok Build Docs: Models & Pricing", url: "https://docs.grok.com/build/agents-window/models-and-pricing" },
  ],
  lastVerified: "2026-12-21",
};
