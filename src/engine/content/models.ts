import type { Localized } from "@/i18n/config";
import type { Source } from "./types";

export type ModelKind = "chat" | "coding" | "image" | "video" | "music";

export interface ModelEntry {
  id: string;
  vendor: string;
  name: string;
  kind: ModelKind;
  strengths: Localized<string>;
  freeTier: boolean;
  officialUrl: string;
  sources: readonly Source[];
  lastVerified: string;
}

// Do not write highly volatile specific version names or prices; focus on developer, positioning and strengths.
// Always check officialUrl for details and the latest pricing.
// Retired products are removed rather than kept (Sora: app closed 2026-04-26, API 2026-09-24; DALL·E API: 2026-05-12).
export const MODELS: readonly ModelEntry[] = [
  {
    id: "chatgpt",
    vendor: "OpenAI",
    name: "ChatGPT",
    kind: "chat",
    strengths: {
      ja: "最も広いユーザー基盤を持つチャットAIの一つ。用途別に複数モデルを使い分けられる。",
      en: "One of the most widely used chat AIs, with multiple models tuned for different needs.",
    },
    freeTier: true,
    officialUrl: "https://openai.com/chatgpt/overview/",
    sources: [
      { label: "OpenAI: ChatGPT", url: "https://openai.com/chatgpt/overview/" },
      { label: "OpenAI Docs: Models", url: "https://developers.openai.com/api/docs/models" },
    ],
    lastVerified: "2026-12-22",
  },
  {
    id: "claude",
    vendor: "Anthropic",
    name: "Claude",
    kind: "chat",
    strengths: {
      ja: "AI安全性を重視する設計思想。大きなコンテキストウィンドウとエージェント的タスクに強い。",
      en: "Built around an AI-safety-centered philosophy; strong on large context windows and agentic tasks.",
    },
    freeTier: true,
    officialUrl: "https://platform.claude.com/docs/en/about-claude/models/overview",
    sources: [
      { label: "Anthropic: Models overview", url: "https://platform.claude.com/docs/en/about-claude/models/overview" },
    ],
    lastVerified: "2026-12-21",
  },
  {
    id: "gemini",
    vendor: "Google DeepMind",
    name: "Gemini",
    kind: "chat",
    strengths: {
      ja: "Google Workspace等への深い統合と、テキスト・画像・音声・動画のマルチモーダル対応。",
      en: "Deep integration with Google Workspace, and multimodal support across text, image, audio, and video.",
    },
    freeTier: true,
    officialUrl: "https://deepmind.google/models/gemini/",
    sources: [
      { label: "Google DeepMind: Gemini", url: "https://deepmind.google/models/gemini/" },
      { label: "Google: Gemini 4 Carbon is now available", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/" },
      {
        label: "Google Workspace: Introducing the Gemini agent and minis in Google Workspace",
        url: "https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace",
      },
    ],
    lastVerified: "2026-12-21",
  },
  {
    id: "grok",
    vendor: "SpaceXSI (formerly xAI)",
    name: "Grok",
    kind: "chat",
    strengths: {
      ja: "X（旧Twitter）上のリアルタイム投稿を参照でき、速報性の高い話題に強い。",
      en: "Real-time access to posts on X (formerly Twitter), making it strong on fast-moving, current topics.",
    },
    freeTier: true,
    officialUrl: "https://grok.com/product/grok",
    sources: [
      { label: "SpaceXSI: Grok", url: "https://grok.com/product/grok" },
      { label: "SpaceXSI Docs: Welcome to Grok", url: "https://docs.grok.com/grok/overview" },
      { label: "SpaceXSI Docs: X Search", url: "https://docs.grok.com/developers/tools/x-search" },
      { label: "SpaceXSI Docs: Release notes", url: "https://docs.grok.com/developers/release-notes" },
    ],
    lastVerified: "2026-12-21",
  },
  {
    id: "perplexity",
    vendor: "Perplexity AI",
    name: "Perplexity",
    kind: "chat",
    strengths: {
      ja: "検索とチャットAIを組み合わせた「回答エンジン」。回答に出典リンクが付く。",
      en: "An \"answer engine\" combining search with chat AI — answers come with inline source citations.",
    },
    freeTier: true,
    officialUrl: "https://www.perplexity.ai/",
    sources: [
      {
        label: "Perplexity Help Center: What is an answer engine?",
        url: "https://www.perplexity.ai/help-center/en/articles/10354917-what-is-an-answer-engine-and-how-does-perplexity-work-as-one",
      },
      {
        label: "Perplexity Help Center: How does Perplexity work?",
        url: "https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work",
      },
      {
        label: "Perplexity Help Center: Which Perplexity Subscription Plan is right for you?",
        url: "https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you",
      },
    ],
    lastVerified: "2026-12-21",
  },
  {
    id: "github-copilot",
    vendor: "GitHub (Microsoft)",
    name: "GitHub Copilot",
    kind: "coding",
    strengths: {
      ja: "コード補完・チャット・PR支援・自律エージェントまで幅広くカバー。GitHubワークフローと親和性が高い。",
      en: "Covers completion, chat, PR assistance, and autonomous agent modes, tightly integrated with the GitHub workflow.",
    },
    freeTier: true,
    officialUrl: "https://github.com/features/copilot/",
    sources: [
      { label: "GitHub: Copilot", url: "https://github.com/features/copilot/" },
      { label: "GitHub Docs: Plans for GitHub Copilot", url: "https://docs.github.com/en/copilot/get-started/plans" },
    ],
    lastVerified: "2026-12-21",
  },
  {
    id: "claude-code",
    vendor: "Anthropic",
    name: "Claude Code",
    kind: "coding",
    strengths: {
      ja: "コードベース全体を理解し、横断的に作業するエージェント型のコーディングツール。ターミナル・IDE・デスクトップアプリ・ブラウザから使える。",
      en: "An agentic coding tool that understands and works across an entire codebase, available in the terminal, IDEs, a desktop app and the browser.",
    },
    freeTier: false,
    officialUrl: "https://claude.com/product/claude-code",
    sources: [{ label: "Claude Code Docs: Overview", url: "https://code.claude.com/docs/en/overview" }],
    lastVerified: "2026-12-21",
  },
  {
    id: "codex",
    vendor: "OpenAI",
    name: "Codex",
    kind: "coding",
    strengths: {
      ja: "ChatGPTと統合されたエージェント型コーディング環境。ChatGPTのデスクトップ・モバイル・Web、CLI、IDE拡張、クラウドの複数の形で、コードの理解から実装・レビュー・修正まで行う。",
      en: "An agentic coding environment integrated with ChatGPT, available in the ChatGPT desktop, mobile, and web apps, as a CLI and IDE extension, and in the cloud — from understanding code to building, reviewing, and fixing it.",
    },
    freeTier: true,
    officialUrl: "https://learn.chatgpt.com/docs/codex/cli",
    sources: [
      { label: "ChatGPT Learn: Overview", url: "https://learn.chatgpt.com/docs" },
      { label: "ChatGPT Learn: Codex CLI", url: "https://learn.chatgpt.com/docs/codex/cli" },
      { label: "ChatGPT Learn: Pricing", url: "https://learn.chatgpt.com/docs/pricing" },
    ],
    lastVerified: "2026-12-21",
  },
  {
    id: "grok-build",
    vendor: "SpaceXSI (formerly Cursor / Anysphere)",
    name: "Grok Build (formerly Cursor)",
    kind: "coding",
    strengths: {
      ja: "AIエージェントでの開発を前提に設計されたエディタ（2026年11月にCursorから改称）。複数社のモデルをタスクに応じて選べ、クラウドのエージェントに作業を任せられる。",
      en: "An editor designed from the ground up for agentic development (renamed from Cursor in November 2026). Choose models across providers per task, and hand work to cloud agents.",
    },
    freeTier: true,
    officialUrl: "https://grok.com/product/build",
    sources: [
      { label: "Grok: Grok Build", url: "https://grok.com/product/build" },
      { label: "Grok: Cursor is now Grok Build（2026-11-30）", url: "https://grok.com/news/cursor-is-now-grok-build" },
      { label: "Grok: Pricing", url: "https://grok.com/pricing" },
    ],
    lastVerified: "2026-12-21",
  },
  {
    id: "midjourney",
    vendor: "Midjourney, Inc.",
    name: "Midjourney",
    kind: "image",
    strengths: {
      ja: "美術的な仕上がりの質に定評があり、Discordや自社サイトから利用する画像生成AI。画像をもとに短い動画を作る機能もある。",
      en: "Known for aesthetically polished output; used via Discord or its own website. It can also turn an image into a short video.",
    },
    freeTier: false,
    officialUrl: "https://www.midjourney.com/",
    sources: [
      { label: "Midjourney", url: "https://www.midjourney.com/" },
      {
        label: "Midjourney Docs: Web vs Discord",
        url: "https://docs.midjourney.com/hc/en-us/articles/33329300781837-Web-vs-Discord",
      },
      {
        label: "Midjourney Docs: Free Trials",
        url: "https://docs.midjourney.com/hc/en-us/articles/27870399340173-Free-Trials",
      },
      { label: "Midjourney Docs: Video", url: "https://docs.midjourney.com/hc/en-us/articles/37460773864589-Video" },
    ],
    lastVerified: "2026-12-21",
  },
  {
    id: "gpt-image",
    vendor: "OpenAI",
    name: "ChatGPT Images (GPT Image)",
    kind: "image",
    strengths: {
      ja: "ChatGPTに統合された画像の生成・編集。DALL·Eの後継で、DALL·E 2/3はAPI提供を2026年5月12日に終了した。",
      en: "Image generation and editing built into ChatGPT. The successor to DALL·E; the DALL·E 2/3 API was shut down on May 12, 2026.",
    },
    freeTier: true,
    officialUrl: "https://developers.openai.com/api/docs/guides/image-generation",
    sources: [
      { label: "OpenAI Docs: Image generation", url: "https://developers.openai.com/api/docs/guides/image-generation" },
      { label: "OpenAI Docs: Deprecations", url: "https://developers.openai.com/api/docs/deprecations" },
    ],
    lastVerified: "2026-12-21",
  },
  {
    id: "stable-diffusion",
    vendor: "Stability AI",
    name: "Stable Diffusion",
    kind: "image",
    strengths: {
      ja: "モデルの重みが公開されたオープンウェイトで、ローカル実行やファインチューニングなど自由度の高いカスタマイズが可能。Stability AI Community Licenseでは、年間売上100万ドル未満なら商用でも無料で使える。",
      en: "Open-weight, allowing local execution and fine-tuning for high customization freedom. The Stability AI Community License allows free commercial use for those with under US$1M in annual revenue.",
    },
    freeTier: true,
    officialUrl: "https://stability.ai/",
    sources: [
      { label: "Stability AI", url: "https://stability.ai/" },
      { label: "Stability AI: License", url: "https://stability.ai/license" },
      { label: "Stability AI: Introducing Stable Diffusion 3.5", url: "https://stability.ai/news-updates/introducing-stable-diffusion-3-5" },
    ],
    lastVerified: "2026-11-02",
  },
  {
    id: "runway",
    vendor: "Runway",
    name: "Runway",
    kind: "video",
    strengths: {
      ja: "映像制作向けの動画生成プラットフォーム。文章・画像からの動画生成に加え、キーフレーム指定や動画から動画への編集など制作者向けの制御が充実。",
      en: "A video generation platform aimed at filmmakers: text- and image-to-video plus creator controls like keyframes and video-to-video editing.",
    },
    freeTier: true,
    officialUrl: "https://runway.com/",
    sources: [
      { label: "Runway: Introducing Runway Gen-4.5", url: "https://runway.com/research/introducing-runway-gen-4.5" },
      { label: "Runway: Pricing", url: "https://runway.com/pricing" },
    ],
    lastVerified: "2026-12-21",
  },
  {
    id: "veo",
    vendor: "Google DeepMind",
    name: "Veo",
    kind: "video",
    strengths: {
      ja: "テキスト・画像からの動画生成に加え、環境音やセリフなど音声も併せて生成できる。",
      en: "Generates video from text or images, along with accompanying audio like ambient sound and dialogue.",
    },
    freeTier: false,
    officialUrl: "https://deepmind.google/models/veo/",
    sources: [{ label: "Google DeepMind: Veo", url: "https://deepmind.google/models/veo/" }],
    lastVerified: "2026-11-02",
  },
  {
    id: "suno",
    vendor: "Suno",
    name: "Suno",
    kind: "music",
    strengths: {
      ja: "1つの文章の指示から、歌詞・メロディ・演奏・ミックスまで含む1曲まるごとを短時間で生成。",
      en: "Generates a complete song — lyrics, melody, performance, and mix — from a single text prompt.",
    },
    freeTier: true,
    officialUrl: "https://suno.com/",
    sources: [{ label: "Suno", url: "https://suno.com/" }],
    lastVerified: "2026-12-21",
  },
  {
    id: "elevenlabs",
    vendor: "ElevenLabs",
    name: "ElevenLabs",
    kind: "music",
    strengths: {
      ja: "音声合成・音声クローンで高い自然さに強み。音楽生成や効果音・対話AIも1つのプラットフォームで扱う。",
      en: "Strong on natural-sounding speech synthesis and voice cloning; also covers music generation, sound effects, and conversational AI in one platform.",
    },
    freeTier: true,
    officialUrl: "https://elevenlabs.io/",
    sources: [
      { label: "ElevenLabs", url: "https://elevenlabs.io/" },
      { label: "ElevenLabs: Pricing", url: "https://elevenlabs.io/pricing" },
    ],
    lastVerified: "2026-11-02",
  },
];
