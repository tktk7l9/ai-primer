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

**Grok Build**（旧 **Cursor**）は、AIエージェントでソフトウェアを構築することを前提に設計されたコードエディタです。2026年11月30日、SpaceXSIは買収したCursorと自社のAIコーディング製品を「Grok Build」の名前にまとめ、Cursorのデスクトップアプリはそのまま Grok Build のデスクトップアプリになりました。

### 特徴
- 作業を始める前にコードベース全体を自動的に把握し、複数の**サブエージェント**を並行して動かしてコードベースを探索する。
- 自社のGrokに加えて、Anthropic・OpenAI・Googleやオープンウェイトのモデルなど、複数の提供元のモデルを使える。
- 複雑なタスクでは、確認の質問→計画立案→バックグラウンドでの実行、という流れを取る。
- クラウド上で動くエージェントを、ブラウザやスマートフォンから起動できる。
- ブラウザ上のUI要素を選んで書き換え・サイズ変更・移動を指示すると、裏でエージェントがコードを編集する「見たまま編集」の機能も持つ。

**コード補完型（レッスン2）やエージェント型CLI（レッスン3）との違い**は、エディタというアプリケーション全体が「AIエージェントと一緒に作業する」という前提で設計し直されている点です。既存のエディタにAI機能を追加するのではなく、AI活用を軸にゼロから作られています。

Googleの **Antigravity** も、複数のエージェントを並行して管理するアプリ、エージェント前提のIDE、CLIをそろえた開発プラットフォームです。`,
    en: `## The editor itself is built around AI

**Grok Build** (formerly **Cursor**) is a code editor designed from the ground up for building software with AI agents. On November 30, 2026, SpaceXSI brought Cursor, which it had acquired, and its own AI coding products together under the name "Grok Build," and the Cursor desktop app became the Grok Build desktop app.

### Features
- Automatically maps out the whole codebase before starting work, running multiple **subagents** in parallel to explore it.
- Works with models from multiple providers: SpaceXSI's own Grok plus Anthropic, OpenAI, Google and open-weight models.
- For complex tasks, it asks clarifying questions, builds a plan, then executes in the background.
- Cloud agents can be launched from a browser or phone.
- Visual editing: select a UI element in the browser and ask for it to be rewritten, resized, or moved while agents edit the code underneath.

**What sets it apart from completion tools (Lesson 2) or agentic CLIs (Lesson 3)**: the whole editor application is redesigned around working alongside an AI agent, rather than bolting AI features onto an existing editor.

Google's **Antigravity** is a similar development platform: an app for managing several agents in parallel, an agent-first IDE, and a CLI.`,
  },
  quiz: [
    {
      kind: "boolean",
      prompt: {
        ja: "Grok Build（旧Cursor）は、自社のGrokだけでなく、Anthropic・OpenAI・Google等、複数の提供元のモデルを使える。",
        en: "Grok Build (formerly Cursor) works with models from multiple providers — not only Grok but also Anthropic, OpenAI, Google.",
      },
      answer: true,
      explanation: {
        ja: "SpaceXSIの製品になった後も、自社のGrokに固定されず、他社のモデルを使える設計です。",
        en: "Even as a SpaceXSI product, it is not locked to its in-house Grok models — you can use other providers' models too.",
      },
    },
  ],
  sources: [
    { label: "Google Antigravity", url: "https://antigravity.google/" },
    { label: "Grok: Cursor is now Grok Build", url: "https://grok.com/news/cursor-is-now-grok-build" },
    { label: "Grok Build", url: "https://grok.com/product/build" },
  ],
  lastVerified: "2026-12-21",
};
