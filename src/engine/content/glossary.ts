import type { Localized } from "@/i18n/config";
import type { Source } from "./types";

export interface GlossaryTerm {
  id: string;
  term: Localized<string>;
  definition: Localized<string>;
  relatedLessonIds: readonly string[];
  sources: readonly Source[];
  lastVerified: string;
}

export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    id: "computer-use",
    term: { ja: "コンピュータ操作（Computer Use）", en: "Computer use" },
    definition: {
      ja: "AIが画面のスクリーンショットを見て、クリックや入力などの操作を行う機能。連携が用意されていないアプリも扱える一方、画面に映る内容からプロンプトインジェクションを受けるおそれがあり、ログイン中のサイトでは利用者として動く。",
      en: "A capability in which an AI looks at screenshots and performs actions such as clicking and typing. It can reach apps with no integration, but what appears on screen can carry prompt injection, and on signed-in sites it acts as the user.",
    },
    relatedLessonIds: ["ai-agents-06", "ai-agents-04", "history-06", "ai-in-daily-life-07"],
    sources: [
      { label: "Anthropic Docs: Computer use tool", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool" },
      { label: "ChatGPT Learn: Computer Use", url: "https://learn.chatgpt.com/docs/computer-use" },
    ],
    lastVerified: "2026-11-02",
  },
  {
    id: "memory-feature",
    term: { ja: "メモリ機能（チャットAIの記憶）", en: "Memory feature (chat AI)" },
    definition: {
      ja: "サービスが利用者の情報を保存し、以後の会話で読み込ませて回答を個人に合わせる機能。モデル自体が学習し直すわけではない。サービスによっては、会話を削除しても作られた記憶は残るので、別に削除する必要がある。",
      en: "A feature in which a service stores information about you and loads it into later conversations to personalize answers. The model itself isn't retrained. On some services memories remain after a chat is deleted and must be removed separately.",
    },
    relatedLessonIds: ["chat-ais-08", "ai-basics-03"],
    sources: [
      {
        label: "Claude Help Center: Use Claude's chat search and memory",
        url: "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",
      },
      { label: "ChatGPT Learn: Memories", url: "https://learn.chatgpt.com/docs/customization/memories" },
    ],
    lastVerified: "2026-11-02",
  },
  {
    id: "agents-md",
    term: { ja: "AGENTS.md", en: "AGENTS.md" },
    definition: {
      ja: "コーディングエージェントにプロジェクトの決まりや手順を伝えるMarkdownファイル。多くのツールが読み、Linux Foundation傘下のAgentic AI Foundationが管理している。書かれた内容はモデルが読んで判断するもので、強制される設定ではない。",
      en: "A Markdown file that gives coding agents a project's conventions and procedures. Many tools read it, and it is stewarded by the Agentic AI Foundation under the Linux Foundation. Its contents are read and weighed by the model, not enforced as configuration.",
    },
    relatedLessonIds: ["coding-ai-06"],
    sources: [{ label: "AGENTS.md", url: "https://agents.md/" }],
    lastVerified: "2026-11-02",
  },
  {
    id: "agent-skills",
    term: { ja: "スキル（Agent Skills）", en: "Agent Skills" },
    definition: {
      ja: "エージェントに特定の作業の手順や知識を渡すオープンな形式。SKILL.mdを含むフォルダで、まず名前と説明だけを読み、必要なときに全文を読む。スクリプトを同梱できるので、他人のスキルはコードと同じように確かめてから使う。",
      en: "An open format for giving agents the procedures and knowledge for a particular job: a folder containing SKILL.md, with only the name and description read at first and the full text when needed. Skills can bundle scripts, so check other people's skills as you would code.",
    },
    relatedLessonIds: ["coding-ai-06"],
    sources: [{ label: "Agent Skills: Overview", url: "https://agentskills.io/" }],
    lastVerified: "2026-11-02",
  },
  {
    id: "token",
    term: { ja: "トークン", en: "Token" },
    definition: {
      ja: "LLMが処理する文章の最小単位。単語全体のことも、単語の一部や1文字のこともある。",
      en: "The smallest unit of text an LLM processes — it may be a whole word, part of a word, or even a single character.",
    },
    relatedLessonIds: ["ai-basics-02", "ai-basics-03", "understanding-ai-01", "ai-and-japanese-02"],
    sources: [
      {
        label: "OpenAI Help: Understanding and counting tokens",
        url: "https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens",
      },
      { label: "Anthropic Docs: Glossary", url: "https://platform.claude.com/docs/en/about-claude/glossary" },
    ],
    lastVerified: "2026-10-06",
  },
  {
    id: "context-window",
    term: { ja: "コンテキストウィンドウ", en: "Context window" },
    definition: {
      ja: "LLMが1回のやり取りで同時に処理できるトークンの最大数。",
      en: "The maximum number of tokens an LLM can process in a single interaction.",
    },
    relatedLessonIds: ["ai-basics-03", "ai-agents-03", "understanding-ai-01", "understanding-ai-02", "ai-and-japanese-02"],
    sources: [{ label: "IBM: What is a context window?", url: "https://www.ibm.com/think/topics/context-window" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "hallucination",
    term: { ja: "ハルシネーション", en: "Hallucination" },
    definition: {
      ja: "AIがもっともらしいが事実に基づかない内容を生成してしまう現象。",
      en: "When an AI generates plausible-sounding but factually incorrect or fabricated content.",
    },
    relatedLessonIds: ["ai-basics-04", "ai-agents-05", "society-06", "ai-at-work-01", "ai-at-work-02", "ai-and-society-04", "ai-and-society-06", "understanding-ai-02", "understanding-ai-06", "ai-in-daily-life-01", "ai-in-daily-life-02", "ai-in-daily-life-03", "ai-in-daily-life-04", "ai-in-daily-life-05", "ai-and-historical-records-06", "ai-in-finance-01", "ai-in-finance-04"],
    sources: [{ label: "IBM: What Are AI Hallucinations?", url: "https://www.ibm.com/think/topics/ai-hallucinations" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "multimodal",
    term: { ja: "マルチモーダル", en: "Multimodal" },
    definition: {
      ja: "テキスト・画像・音声など複数種のデータを1つのモデルで処理・関連づけられること。",
      en: "The ability of a single model to process and relate multiple data types — text, images, audio, and more.",
    },
    relatedLessonIds: ["ai-basics-05", "chat-ais-07", "ai-and-society-04", "ai-and-sports-04"],
    sources: [{ label: "IBM: What is Multimodal AI?", url: "https://www.ibm.com/think/topics/multimodal-ai" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "rag",
    term: { ja: "RAG（検索拡張生成）", en: "RAG (Retrieval-Augmented Generation)" },
    definition: {
      ja: "外部情報を検索してから、その内容を踏まえて回答を生成する手法。",
      en: "A technique that retrieves external information before generating an answer grounded in it.",
    },
    relatedLessonIds: ["ai-basics-04", "ai-basics-06", "understanding-ai-02", "ai-and-disasters-06", "ai-in-finance-04"],
    sources: [
      {
        label: "Google Cloud: What is Retrieval-Augmented Generation (RAG)?",
        url: "https://cloud.google.com/use-cases/retrieval-augmented-generation",
      },
    ],
    lastVerified: "2026-10-06",
  },
  {
    id: "agent",
    term: { ja: "AIエージェント", en: "AI agent" },
    definition: {
      ja: "ツールを使い、目標達成のためのタスクを自律的に計画・実行するシステム。",
      en: "A system that uses tools to autonomously plan and execute tasks toward a goal.",
    },
    relatedLessonIds: ["ai-basics-06", "ai-agents-01", "ai-agents-05", "ai-at-work-06", "ai-and-society-02"],
    sources: [{ label: "IBM: What Are AI Agents?", url: "https://www.ibm.com/think/topics/ai-agents" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "fine-tuning",
    term: { ja: "ファインチューニング", en: "Fine-tuning" },
    definition: {
      ja: "事前学習済みモデルを特定用途のデータで追加学習し、重みを調整する手法。",
      en: "Further training a pre-trained model on specialized data to adjust its own weights.",
    },
    relatedLessonIds: ["ai-basics-06", "chat-ais-06"],
    sources: [{ label: "IBM: What is fine-tuning?", url: "https://www.ibm.com/think/topics/fine-tuning" }],
    lastVerified: "2026-10-06",
  },
  {
    id: "llm",
    term: { ja: "LLM（大規模言語モデル）", en: "LLM (Large Language Model)" },
    definition: {
      ja: "大量のテキストで訓練され、次に来るトークンを予測することで文章を生成するニューラルネットワーク。",
      en: "A neural network trained on vast amounts of text that generates language by predicting the next token.",
    },
    relatedLessonIds: ["ai-basics-02", "how-llms-work-02", "ai-at-work-03", "understanding-ai-06", "ai-and-sports-04"],
    sources: [{ label: "Wikipedia: Large language model", url: "https://en.wikipedia.org/wiki/Large_language_model" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "transformer",
    term: { ja: "Transformer", en: "Transformer" },
    definition: {
      ja: "Attention機構だけで系列データを処理するアーキテクチャ。現在の主要LLMの共通基盤。",
      en: "An architecture that processes sequences using attention alone — the common foundation of nearly every major LLM today.",
    },
    relatedLessonIds: ["history-04", "how-llms-work-01"],
    sources: [{ label: "Wikipedia: Attention Is All You Need", url: "https://en.wikipedia.org/wiki/Attention_Is_All_You_Need" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "attention",
    term: { ja: "Attention（注意機構）", en: "Attention" },
    definition: {
      ja: "文章内のある単語を処理する際、他のどの単語と強く関連づけるべきかをモデル自身が計算する仕組み。",
      en: "The mechanism by which a model computes how strongly each word should relate to every other word in the text.",
    },
    relatedLessonIds: ["how-llms-work-01", "understanding-ai-03"],
    sources: [{ label: "Wikipedia: Attention Is All You Need", url: "https://en.wikipedia.org/wiki/Attention_Is_All_You_Need" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "rlhf",
    term: { ja: "RLHF（人間のフィードバックによる強化学習）", en: "RLHF (Reinforcement Learning from Human Feedback)" },
    definition: {
      ja: "人間による回答の順位づけから報酬モデルを学習し、それを使ってモデル自体を調整する手法。",
      en: "A technique that trains a reward model from human rankings of answers, then uses it to adjust the model itself.",
    },
    relatedLessonIds: ["how-llms-work-03", "ai-and-society-03", "understanding-ai-05"],
    sources: [{ label: "IBM: What Is RLHF?", url: "https://www.ibm.com/think/topics/rlhf" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "temperature",
    term: { ja: "temperature（温度）", en: "Temperature" },
    definition: {
      ja: "推論時にどれだけ低確率のトークンを選びやすくするかを調整するパラメータ。低いほど一貫性重視、高いほど多様性重視。",
      en: "A sampling parameter controlling how often lower-probability tokens get chosen. Lower favors consistency; higher favors variety.",
    },
    relatedLessonIds: ["how-llms-work-04", "ai-at-work-04"],
    sources: [{ label: "IBM: What is LLM Temperature?", url: "https://www.ibm.com/think/topics/llm-temperature" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "few-shot",
    term: { ja: "few-shotプロンプト", en: "Few-shot prompting" },
    definition: {
      ja: "指示文に加えて、入力と望ましい出力の例をいくつか示すプロンプト手法。",
      en: "A prompting technique that pairs an instruction with a few examples of input paired with the desired output.",
    },
    relatedLessonIds: ["prompting-02", "understanding-ai-04"],
    sources: [{ label: "Prompt Engineering Guide: Few-Shot Prompting", url: "https://www.promptingguide.ai/techniques/fewshot" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "chain-of-thought",
    term: { ja: "Chain-of-Thought（思考の連鎖）", en: "Chain-of-Thought" },
    definition: {
      ja: "最終的な答えだけでなく、そこに至る中間ステップを順に説明させながら答えさせるプロンプト手法。",
      en: "A prompting technique that has the model lay out intermediate reasoning steps, not just the final answer.",
    },
    relatedLessonIds: ["prompting-03", "understanding-ai-01"],
    sources: [{ label: "PromptHub: Chain of Thought Prompting Guide", url: "https://www.prompthub.us/blog/chain-of-thought-prompting-guide" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "diffusion-model",
    term: { ja: "拡散モデル（Diffusion Model）", en: "Diffusion Model" },
    definition: {
      ja: "ランダムノイズから、段階的にノイズを取り除きながら画像などを生成する仕組み。",
      en: "A generative mechanism that starts from random noise and progressively removes it to produce an image or other output.",
    },
    relatedLessonIds: ["generative-media-01", "understanding-ai-03"],
    sources: [
      { label: "Britannica: Diffusion model", url: "https://www.britannica.com/technology/diffusion-model" },
      { label: "Wikipedia: Diffusion model", url: "https://en.wikipedia.org/wiki/Diffusion_model" },
    ],
    lastVerified: "2026-12-22",
  },
  {
    id: "ai-winter",
    term: { ja: "AIの冬", en: "AI Winter" },
    definition: {
      ja: "AI研究への資金と関心が大きく落ち込んだ時期。1970年代と1980年代後半に代表的な2回があった。",
      en: "A period of sharply reduced funding and interest in AI research — notably in the 1970s and again in the late 1980s.",
    },
    relatedLessonIds: ["history-02"],
    sources: [{ label: "Wikipedia: AI winter", url: "https://en.wikipedia.org/wiki/AI_winter" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "machine-learning",
    term: { ja: "機械学習（ML）", en: "Machine Learning (ML)" },
    definition: {
      ja: "ルールを手書きせず、データからパターンを学ぶAIの部分集合。",
      en: "A subset of AI that learns patterns from data instead of relying on hand-written rules.",
    },
    relatedLessonIds: ["ai-basics-01"],
    sources: [{ label: "IBM: What is artificial intelligence?", url: "https://www.ibm.com/think/topics/artificial-intelligence" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "deep-learning",
    term: { ja: "深層学習（DL）", en: "Deep Learning (DL)" },
    definition: {
      ja: "多層のニューラルネットワークを使う機械学習の部分集合。現在の主要なAIの基盤技術。",
      en: "A subset of machine learning that uses many-layered neural networks — the foundation of most AI today.",
    },
    relatedLessonIds: ["ai-basics-01", "history-03"],
    sources: [{ label: "IBM: What is artificial intelligence?", url: "https://www.ibm.com/think/topics/artificial-intelligence" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "prompt",
    term: { ja: "プロンプト", en: "Prompt" },
    definition: {
      ja: "AIに対して行う指示文。役割・文脈・タスク・出力形式を具体化するほど狙った回答を引き出しやすい。",
      en: "The instruction given to an AI. The more concrete its role, context, task, and format, the more targeted the answer.",
    },
    relatedLessonIds: ["prompting-01", "ai-at-work-02"],
    sources: [{ label: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/introduction/elements" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "expert-system",
    term: { ja: "エキスパートシステム", en: "Expert System" },
    definition: {
      ja: "特定分野の専門知識をルールとして組み込んだAI。1980年代前半に商業的に成功したが、汎用性の限界も明らかになった。",
      en: "AI encoding specialist knowledge as rules, commercially successful in the early 1980s but later shown to have limited generality.",
    },
    relatedLessonIds: ["history-02"],
    sources: [{ label: "Wikipedia: AI winter", url: "https://en.wikipedia.org/wiki/AI_winter" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "human-authorship",
    term: { ja: "人間の創作性要件", en: "Human Authorship Requirement" },
    definition: {
      ja: "米国では著作権保護の対象を「人間によって創作された」ものに限るという法的立場。AI単独生成物は対象外とされる。",
      en: "The US legal stance that copyright protection is limited to works \"created by a human being\" — purely AI-generated output doesn't qualify.",
    },
    relatedLessonIds: ["generative-media-05"],
    sources: [{ label: "U.S. Copyright Office: Copyright and Artificial Intelligence", url: "https://www.copyright.gov/ai/" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "tool-use",
    term: { ja: "ツール使用（function calling）", en: "Tool use (function calling)" },
    definition: {
      ja: "モデルが「このツールをこの引数で呼んでほしい」という構造化された要求を返し、アプリ側が実行して結果を返す仕組み。モデル自身はツールを実行しない。",
      en: "A mechanism where the model returns a structured request to call a tool with given arguments, and the application executes it and returns the result. The model never runs the tool itself.",
    },
    relatedLessonIds: ["ai-agents-01", "ai-agents-02"],
    sources: [
      { label: "Anthropic Docs: Tool use with Claude", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview" },
    ],
    lastVerified: "2026-12-22",
  },
  {
    id: "mcp",
    term: { ja: "MCP（Model Context Protocol）", en: "MCP (Model Context Protocol)" },
    definition: {
      ja: "AIアプリと外部システム（ツール・データ）の接続方法を統一するオープン規格。2024年11月にAnthropicが公開し、2025年12月にLinux Foundation傘下のAgentic AI Foundationへ寄贈された。2026年7月28日の版で、接続の状態を保たない方式（ステートレス）に変わった。",
      en: "An open standard for connecting AI applications to external systems (tools and data). Released by Anthropic in November 2024 and donated to the Agentic AI Foundation under the Linux Foundation in December 2025. The July 28, 2026 version made it stateless.",
    },
    relatedLessonIds: ["ai-agents-02", "ai-agents-04", "ai-at-work-06"],
    sources: [
      { label: "Model Context Protocol: What is MCP?", url: "https://modelcontextprotocol.io/docs/getting-started/intro" },
      {
        label: "MCP Blog: MCP joins the Agentic AI Foundation",
        url: "https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/",
      },
    ],
    lastVerified: "2026-12-22",
  },
  {
    id: "context-engineering",
    term: { ja: "コンテキストエンジニアリング", en: "Context engineering" },
    definition: {
      ja: "推論中にコンテキストウィンドウへ入れるトークンの集合を選び、維持するための戦略。目標は「望む結果を最大化する、最小の高信号なトークン集合」。",
      en: "The set of strategies for curating and maintaining the tokens placed in the context window during inference — aiming for the smallest set of high-signal tokens that maximizes the desired outcome.",
    },
    relatedLessonIds: ["ai-agents-03"],
    sources: [
      {
        label: "Anthropic: Effective context engineering for AI agents",
        url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      },
    ],
    lastVerified: "2026-12-22",
  },
  {
    id: "prompt-injection",
    term: { ja: "プロンプトインジェクション", en: "Prompt injection" },
    definition: {
      ja: "入力やツールで読み込んだ外部コンテンツに含まれる文によって、LLMの挙動が意図せず変えられてしまう脆弱性。外部のWebページや文書経由のものを「間接型」と呼ぶ。",
      en: "A vulnerability where text in the input, or in external content fetched by a tool, alters an LLM's behavior in unintended ways. Cases via web pages or documents are called \"indirect\" injection.",
    },
    relatedLessonIds: ["ai-agents-04", "ai-at-work-04", "ai-at-work-06", "understanding-ai-02", "ai-and-security-01", "ai-and-security-02", "ai-in-finance-05"],
    sources: [{ label: "OWASP: LLM01:2026 Prompt Injection", url: "https://genai.owasp.org/llm2026/llm012026-prompt-injection/" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "open-weight",
    term: { ja: "オープンウェイトモデル", en: "Open-weight model" },
    definition: {
      ja: "学習済みの重み（パラメータ）が配布され、自分の機器で動かせるモデル。学習データやコードまで公開されているとは限らず、OSIの定義では重みだけの公開は「オープンソースAI」に当たらない。",
      en: "A model whose trained weights (parameters) are distributed so you can run it on your own hardware. Training data and code are not necessarily released; under the OSI definition, weights alone do not make it \"open source AI.\"",
    },
    relatedLessonIds: ["chat-ais-06", "society-05", "understanding-ai-04", "ai-in-daily-life-06", "ai-and-security-04", "ai-and-japanese-04"],
    sources: [
      { label: "Open Source Initiative: The Open Source AI Definition 1.0", url: "https://opensource.org/ai/open-source-ai-definition" },
    ],
    lastVerified: "2026-12-22",
  },
  {
    id: "shadow-ai",
    term: { ja: "シャドーAI", en: "Shadow AI" },
    definition: {
      ja: "IT部門の正式な承認や監督なしに、従業員がAIツールを利用すること。情報漏えいや法令違反につながるリスクとして問題視される。",
      en: "Employees using AI tools without the formal approval or oversight of the IT department — flagged as a risk for data leaks and regulatory noncompliance.",
    },
    relatedLessonIds: ["society-05", "ai-at-work-01", "ai-and-security-01"],
    sources: [{ label: "IBM: What is shadow AI?", url: "https://www.ibm.com/think/topics/shadow-ai" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "speech-to-speech",
    term: { ja: "音声対音声（speech-to-speech）", en: "Speech-to-speech" },
    definition: {
      ja: "音声をいったん文字に起こさず、1つのモデルが音声を直接扱って音声で答える方式。文字起こし→文章生成→読み上げのリレーより応答が速く、声の調子などの情報も失われにくい。",
      en: "An approach in which a single model works directly with audio and answers in speech, without transcribing it first. Compared with a transcribe → generate text → read aloud relay, it responds faster and keeps information such as tone of voice.",
    },
    relatedLessonIds: ["chat-ais-07"],
    sources: [
      { label: "OpenAI Docs: Getting started with the Realtime API", url: "https://developers.openai.com/api/docs/guides/realtime" },
      { label: "OpenAI: Hello GPT-4o", url: "https://openai.com/index/hello-gpt-4o/" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "article-30-4",
    term: { ja: "著作権法第30条の4（非享受目的の利用）", en: "Article 30-4 of Japan's Copyright Act (non-enjoyment use)" },
    definition: {
      ja: "著作物に表現された思想・感情の享受を目的としない利用（AI学習のための情報解析など）を、必要と認められる限度で著作権者の許諾なく認める日本の規定。享受目的が併存する場合や、著作権者の利益を不当に害することとなる場合は対象外。",
      en: "A Japanese provision allowing uses not aimed at enjoying the thoughts or sentiments expressed in a work — such as data analysis for AI training — without the copyright holder's permission, to the extent necessary. It does not apply when an enjoyment purpose coexists or when the use would unreasonably prejudice the copyright holder's interests.",
    },
    relatedLessonIds: ["generative-media-06"],
    sources: [
      {
        label: "e-Gov法令検索: 著作権法 第30条の4",
        url: "https://laws.e-gov.go.jp/law/345AC0000000048#Mp-Ch_2-Se_3-Ss_5-At_30_4",
      },
      {
        label: "文化庁: AIと著作権に関する考え方について（2024年3月15日）",
        url: "https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "similarity-and-dependence",
    term: { ja: "類似性と依拠性", en: "Similarity and dependence" },
    definition: {
      ja: "著作権侵害の判断に使われる2つの要件。既存の著作物と創作的表現が共通していること（類似性）と、既存の著作物をもとに作られたこと（依拠性）。日本では、AI生成物の利用もAIを使わない創作と同じ基準で判断されるとされる。",
      en: "The two requirements used to judge copyright infringement: sharing creative expression with an existing work (similarity) and being created based on that work (dependence). In Japan, the use of AI-generated material is judged by the same test as work made without AI.",
    },
    relatedLessonIds: ["generative-media-06", "ai-at-work-05"],
    sources: [
      {
        label: "文化庁: AIと著作権に関する考え方について（2024年3月15日）",
        url: "https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf",
      },
      {
        label: "Agency for Cultural Affairs: General Understanding on AI and Copyright in Japan — Overview",
        url: "https://www.bunka.go.jp/english/policy/copyright/pdf/94055801_01.pdf",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "deepfake",
    term: { ja: "ディープフェイク", en: "Deepfake" },
    definition: {
      ja: "実在する人物・物・場所・出来事などに似せてAIで生成・加工した画像・音声・動画で、本物や真実であるかのように誤って見えるもの（EU AI Actの定義による）。",
      en: "AI-generated or manipulated image, audio, or video content that resembles existing persons, objects, places, entities, or events and would falsely appear to a person to be authentic or truthful (the EU AI Act's definition).",
    },
    relatedLessonIds: ["generative-media-07", "society-07", "ai-at-work-05", "ai-and-society-05", "ai-and-disasters-04", "ai-and-historical-records-05", "ai-in-finance-02"],
    sources: [
      { label: "AI Act Service Desk: Article 3 (Definitions)", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3" },
      {
        label: "総務省: 令和6年版 情報通信白書（ディープフェイク）",
        url: "https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd141210.html",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "content-credentials",
    term: { ja: "コンテンツクレデンシャル（C2PA）", en: "Content Credentials (C2PA)" },
    definition: {
      ja: "業界団体C2PAの標準で、画像・動画・音声などの来歴（誰が・どのツールで作り・どう編集したか）を、暗号で結びつけた記録としてファイルに付ける仕組み。来歴を示すもので、内容が真実かどうかを保証するものではない。",
      en: "A standard from the C2PA coalition that attaches a cryptographically bound record of provenance — who made the content, with what tool, and how it was edited — to images, video, audio, and other files. It shows origin and history, not whether the content is true.",
    },
    relatedLessonIds: ["generative-media-07", "ai-at-work-05"],
    sources: [
      { label: "C2PA: Content Credentials Explainer", url: "https://spec.c2pa.org/specifications/specifications/2.4/explainer/Explainer.html" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "digital-watermark",
    term: { ja: "電子透かし（AI生成物の透かし）", en: "Digital watermark (for AI-generated content)" },
    definition: {
      ja: "AIが生成したコンテンツに、利用者には見えない形で埋め込む識別用の信号。GoogleのSynthIDなど。検出できるのはその透かしを埋め込むツールで作られたものに限られ、加工を重ねると検出できなくなることもある。",
      en: "An identifying signal embedded in AI-generated content in a way users cannot see, such as Google's SynthID. Detection only works for content made with tools that embed that watermark, and repeated alteration can make it undetectable.",
    },
    relatedLessonIds: ["generative-media-07"],
    sources: [
      { label: "Google DeepMind: SynthID", url: "https://deepmind.google/models/synthid/" },
      {
        label: "Gemini Apps Help: Verify AI-generated images, videos, and audio",
        url: "https://support.google.com/gemini/answer/16722517?hl=en",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "grounding",
    term: { ja: "グラウンディング", en: "Grounding" },
    definition: {
      ja: "AIの回答を、検索結果や指定した文書など外部の情報源に根拠づけること。回答のどの部分がどの情報源に基づくかを示す引用情報が、回答と一緒に返されることが多い。",
      en: "Tying an AI's answer to external sources such as search results or supplied documents, often returned together with citation data showing which part of the answer rests on which source.",
    },
    relatedLessonIds: ["ai-agents-05", "ai-in-daily-life-04"],
    sources: [
      { label: "Google AI for Developers: Grounding with Google Search", url: "https://ai.google.dev/gemini-api/docs/google-search" },
      { label: "Anthropic Docs: Web search tool", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "deep-research",
    term: { ja: "ディープリサーチ", en: "Deep research" },
    definition: {
      ja: "AIが調査の計画を立て、検索と読み込みを数分から数十分かけて繰り返し、出典つきのレポートにまとめる機能。調べ物に特化したエージェントの一種。",
      en: "A feature in which the AI plans a research task, searches and reads repeatedly over several minutes or longer, and compiles a report with citations — a kind of agent specialized for research.",
    },
    relatedLessonIds: ["ai-agents-05"],
    sources: [
      { label: "OpenAI: Introducing deep research", url: "https://openai.com/index/introducing-deep-research/" },
      {
        label: "Google: Try Deep Research and our new experimental model in Gemini, your AI assistant",
        url: "https://blog.google/products-and-platforms/products/gemini/google-gemini-deep-research/",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "retrieval-practice",
    term: { ja: "想起練習（テスト効果）", en: "Retrieval practice (testing effect)" },
    definition: {
      ja: "学んだ内容を思い出す練習（小テストなど）をすると、読み返すだけより長く記憶に残りやすいという現象。直後のテストでは読み返しの方が成績がよくても、時間をおいたテストでは想起練習の方がはるかによく覚えていたことが実験で示されている。",
      en: "The finding that practicing recall — for example with quizzes — makes material stick longer than rereading it. In experiments, rereading did better on an immediate test, but prior testing produced substantially greater retention on delayed tests.",
    },
    relatedLessonIds: ["society-06"],
    sources: [
      {
        label: "Roediger & Karpicke (2006): Test-enhanced learning (Psychological Science)",
        url: "https://profiles.wustl.edu/en/publications/test-enhanced-learning-taking-memory-tests-improves-long-term-ret/",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "ai-promotion-act",
    term: { ja: "AI法（AI推進法）", en: "Japan's AI Act (AI Promotion Act)" },
    definition: {
      ja: "「人工知能関連技術の研究開発及び活用の推進に関する法律」の略称。2025年9月1日に全面施行。AIの研究開発と活用の推進を目的とし、人工知能戦略本部の設置や人工知能基本計画の策定を定める。罰則の規定はない。",
      en: "Short name for Japan's Act on Promotion of Research and Development, and Utilization of AI-related Technology, fully in effect since September 1, 2025. Aimed at promoting AI research, development, and use, it establishes an AI strategy headquarters and a national AI Basic Plan. It contains no penalty provisions.",
    },
    relatedLessonIds: ["society-07"],
    sources: [
      {
        label: "e-Gov法令検索: 人工知能関連技術の研究開発及び活用の推進に関する法律（AI法）",
        url: "https://laws.e-gov.go.jp/law/507AC0000000053",
      },
      { label: "内閣府: AI法", url: "https://www8.cao.go.jp/cstp/ai/ai_act/ai_act.html" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "ai-guidelines-for-business",
    term: { ja: "AI事業者ガイドライン", en: "AI Guidelines for Business" },
    definition: {
      ja: "総務省と経済産業省が、事業活動でAIに関わるAI開発者・AI提供者・AI利用者向けにまとめた指針。法的拘束力のないソフトローで、2024年4月の第1.0版以降、改訂が続いている（2026年3月に第1.2版）。",
      en: "Guidelines from Japan's Ministry of Internal Affairs and Communications and Ministry of Economy, Trade and Industry for AI developers, AI providers, and AI business users. They are non-binding soft law, revised repeatedly since version 1.0 in April 2024 (version 1.2 in March 2026).",
    },
    relatedLessonIds: ["society-07"],
    sources: [
      { label: "総務省: AI事業者ガイドライン", url: "https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "statistics-creation-exception",
    term: { ja: "統計作成等の特例（個人情報保護法）", en: "Statistics-creation exception (Japan's personal information law)" },
    definition: {
      ja: "2026年7月に公布された改正個人情報保護法で新設された特例。大量の情報を分析する「統計作成等」（該当するAI開発を含む）だけに使う場合、双方の公表や書面での合意などを条件に、本人の同意なしで個人データを第三者へ提供できる。目的外の利用と再提供は禁止。公布から2年以内に施行される。",
      en: "An exception added by the amendment to Japan's Act on the Protection of Personal Information promulgated in July 2026. When personal data is used only for \"statistics creation,\" meaning analysis of large amounts of information and including AI development that qualifies, it can be provided to a third party without the individual's consent if conditions such as disclosure by both sides and a written agreement are met. Other uses and onward transfer are prohibited. It takes effect within two years of promulgation.",
    },
    relatedLessonIds: ["society-05", "society-07"],
    sources: [
      {
        label: "個人情報保護委員会: 個人情報の保護に関する法律等の一部を改正する法律（概要）（PDF、2026年7月）",
        url: "https://www.ppc.go.jp/files/pdf/260717_kaiseihounitsuite.pdf",
      },
      {
        label: "衆議院: 個人情報の保護に関する法律等の一部を改正する法律（令和8年法律第56号）",
        url: "https://www.shugiin.go.jp/Internet/itdb_housei.nsf/html/housei/22120260717056.htm",
      },
    ],
    lastVerified: "2026-12-22",
  },
  {
    id: "eu-ai-act",
    term: { ja: "EU AI Act（AI規則）", en: "EU AI Act" },
    definition: {
      ja: "EUの包括的なAI規制。AIをリスクの大きさで分け、禁止・厳しい義務・透明性の義務などを段階的に適用する。2024年8月1日に発効し、2026年8月2日に本格適用（高リスクAIの義務は改正により2027年12月以降に延期）。同年12月2日には、同意なく性的な画像などを作るAIも禁止対象に加わった。",
      en: "The EU's comprehensive AI regulation. It sorts AI by level of risk and phases in prohibitions, strict obligations, and transparency duties. It entered into force on August 1, 2024 and became broadly applicable on August 2, 2026, with high-risk obligations postponed by amendment to December 2027 and later. AI that creates non-consensual sexual imagery was added to the prohibited practices on December 2, 2026.",
    },
    relatedLessonIds: ["society-07"],
    sources: [
      { label: "European Commission: AI Act", url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" },
    ],
    lastVerified: "2026-12-22",
  },
  {
    id: "speech-recognition",
    term: { ja: "音声認識（文字起こし）", en: "Speech recognition (speech-to-text)" },
    definition: {
      ja: "人の話し声を、プログラムで文字に変換する技術。自動音声認識（ASR）とも呼ぶ。会議の文字起こしや音声入力に使われる。聞き違いのほか、元の音声にない語句や文を作ってしまう例も報告されている。",
      en: "Technology that lets a program turn human speech into written text, also called automatic speech recognition (ASR). It powers meeting transcripts and voice input. Besides mishearing, it has been found to produce whole phrases or sentences that were never in the audio.",
    },
    relatedLessonIds: ["ai-at-work-01", "chat-ais-07", "ai-and-society-04"],
    sources: [
      { label: "IBM: What Is Speech Recognition?", url: "https://www.ibm.com/think/topics/speech-recognition" },
      {
        label: "Koenecke et al.: Careless Whisper: Speech-to-Text Hallucination Harms (ACM FAccT 2024)",
        url: "https://arxiv.org/abs/2402.08021",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "localization",
    term: { ja: "ローカライズ（ローカリゼーション）", en: "Localization" },
    definition: {
      ja: "製品・アプリケーション・文書の内容を、特定の対象市場（ロケール）の言語・文化・その他の要件に合わせて作り変えること。翻訳だけでなく、数字や日付・時刻の書式、通貨、法的な要件の違いなども対象になる。",
      en: "Adapting a product, application, or document content to meet the language, cultural, and other requirements of a specific target market (a locale). Beyond translation, it covers number, date, and time formats, currency, differing legal requirements, and more.",
    },
    relatedLessonIds: ["ai-at-work-03", "ai-and-japanese-06"],
    sources: [{ label: "W3C: Localization vs. Internationalization", url: "https://www.w3.org/International/questions/qa-i18n" }],
    lastVerified: "2026-10-07",
  },
  {
    id: "post-editing",
    term: { ja: "ポストエディット", en: "Post-editing" },
    definition: {
      ja: "機械翻訳（生成AIによる翻訳を含む）の出力を、人が確認して修正すること。専門の翻訳者による翻訳と同等の品質を目指す「フルポストエディット」と、スピードを重視して作業の一部を省いたり簡略化したりする「ライトポストエディット」に分けられることがある。",
      en: "Having a person check and correct the output of machine translation, including translation by generative AI. It is sometimes divided into \"full post-editing,\" which aims for quality equal to a professional translator's, and \"light post-editing,\" which puts speed first by skipping or simplifying some of that work.",
    },
    relatedLessonIds: ["ai-at-work-03", "ai-in-daily-life-05"],
    sources: [
      { label: "AAMT（アジア太平洋機械翻訳協会）: 機械翻訳ポストエディットガイドライン", url: "https://aamt.info/activity/241/" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "back-translation",
    term: { ja: "逆翻訳（バックトランスレーション）", en: "Back-translation" },
    definition: {
      ja: "翻訳した文章を元の言語に訳し戻し、元の文と比べて訳の問題を探す確認方法。問題を見つけられる一方で、誤った警告が少なくなく、多くの問題が隠れたまま残ることも指摘されている。",
      en: "A check in which a translation is translated back into the original language and compared with the original to find problems. It can uncover problems, but it has been found to raise quite a number of false alarms and to leave many problems hidden.",
    },
    relatedLessonIds: ["ai-at-work-03"],
    sources: [
      {
        label: "Behr (2017): Assessing the use of back translation: the shortcomings of back translation as a quality testing method",
        url: "https://www.ssoar.info/ssoar/handle/document/74190",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "code-execution",
    term: { ja: "コード実行（サンドボックス）", en: "Code execution (sandbox)" },
    definition: {
      ja: "AIが書いたプログラムを、隔離された環境（サンドボックス）で実際に動かし、その結果を回答に使う機能。データの集計やグラフ作成で、数字をモデルの推測ではなく計算の結果に基づかせられる。ただし、使うデータや処理の手順を誤れば結果も誤る。",
      en: "A feature in which the AI actually runs the code it writes in an isolated environment (a sandbox) and uses the result in its answer. For totals and charts, the numbers then come from computation rather than the model's guesswork — though if it uses the wrong data or steps, the result is still wrong.",
    },
    relatedLessonIds: ["ai-at-work-04", "how-llms-work-05"],
    sources: [
      {
        label: "Anthropic Docs: Code execution tool",
        url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "human-in-the-loop",
    term: { ja: "ヒューマン・イン・ザ・ループ（HITL）", en: "Human-in-the-loop (HITL)" },
    definition: {
      ja: "自動化されたシステムの動作・監督・意思決定に、人が能動的に関わる仕組み。AIエージェントの安全対策としては、影響の大きい操作の前に人の承認を求める形で使われる。",
      en: "A system or process in which a human actively participates in the operation, supervision, or decision-making of an automated system. As a safeguard for AI agents, it takes the form of requiring a person to approve high-impact actions before they are taken.",
    },
    relatedLessonIds: ["ai-at-work-06", "ai-agents-01", "ai-agents-04", "ai-in-finance-04", "ai-and-sports-05", "ai-and-sports-06", "ai-and-nature-05"],
    sources: [
      { label: "IBM: What Is Human In The Loop (HITL)?", url: "https://www.ibm.com/think/topics/human-in-the-loop" },
      { label: "OWASP: LLM03:2026 Excessive Agency", url: "https://genai.owasp.org/llm2026/llm032026-excessive-agency/" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "excessive-agency",
    term: { ja: "過剰なエージェンシー", en: "Excessive agency" },
    definition: {
      ja: "LLMの出力が想定外・曖昧・操作されたものだったときに、有害な操作が実行されてしまう脆弱性。OWASPの「LLMアプリケーション向けTop 10（2026年版）」のLLM03（2025年版ではLLM06）。根本原因は、機能・権限・自律性のいずれか（または複数）が大きすぎること。",
      en: "The vulnerability that enables damaging actions to be performed in response to unexpected, ambiguous, or manipulated outputs from an LLM — LLM03 in OWASP's Top 10 for LLM Applications (2026), up from LLM06 in 2025. Its root cause is typically one or more of excessive functionality, excessive permissions, and excessive autonomy.",
    },
    relatedLessonIds: ["ai-at-work-06", "ai-agents-04"],
    sources: [{ label: "OWASP: LLM03:2026 Excessive Agency", url: "https://genai.owasp.org/llm2026/llm032026-excessive-agency/" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "approval-fatigue",
    term: { ja: "承認疲れ", en: "Approval fatigue" },
    definition: {
      ja: "確認や承認を求められる回数が多すぎて、人が承認する内容に注意を払わなくなること。AIコーディングツールが操作の前に出す確認画面などで問題として指摘されている。",
      en: "When people are asked to confirm or approve so often that they stop paying close attention to what they're approving — flagged, for example, with the permission prompts AI coding tools show before taking actions.",
    },
    relatedLessonIds: ["ai-at-work-06", "ai-agents-01"],
    sources: [
      {
        label: "Anthropic Engineering: How we built Claude Code auto mode: a safer way to skip permissions",
        url: "https://www.anthropic.com/engineering/claude-code-auto-mode",
      },
      {
        label: "Anthropic Engineering: Beyond permission prompts: making Claude Code more secure and autonomous",
        url: "https://www.anthropic.com/engineering/claude-code-sandboxing",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "right-of-publicity",
    term: { ja: "パブリシティ権", en: "Right of publicity" },
    definition: {
      ja: "人の氏名や肖像などが持つ、商品の販売などを促す力（顧客吸引力）を排他的に利用する権利。日本では2012年の最高裁判決（ピンク・レディー事件）が、肖像などを商品の広告に使うなど、専らその顧客吸引力の利用を目的とする無断使用は違法になるとした。2026年8月の法務省の検討会の報告書は、人の声も保護の対象に含まれるとし、生成AIによる侵害についての解釈の指針を示している。",
      en: "The exclusive right to exploit the power of a person's name, likeness, and the like to attract customers. In Japan, a 2012 Supreme Court ruling (the Pink Lady case) held that unauthorized use is unlawful when its sole purpose is to exploit that power — for example, using someone's likeness to advertise a product. An August 2026 report by a Ministry of Justice study group says a person's voice is protected too, and sets out interpretive guidelines for infringement by generative AI.",
    },
    relatedLessonIds: ["ai-at-work-05"],
    sources: [
      {
        label: "法務省: 肖像、声等の無断利用による民事責任の在り方に関する検討会",
        url: "https://www.moj.go.jp/MINJI/minji07_00400.html",
      },
      {
        label: "法務省: 取りまとめ報告書―生成AIによるパブリシティ権侵害等に関する解釈指針―【概要資料】（2026年8月）",
        url: "https://www.moj.go.jp/content/001468506.pdf",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "ai-exposure",
    term: { ja: "AI曝露度", en: "AI exposure" },
    definition: {
      ja: "仕事の内容や個人のスキルが、AIによって代替または補完されうる度合いを示す指標。曝露度が高いことは、その仕事の多くの作業にAIが関われることを意味し、その仕事がなくなることを意味しない。ILOは、曝露の数字は潜在的なものであって、実際に失われた仕事ではないと強調している。",
      en: "A measure of how far the content of a job or a person's skills could be substituted or complemented by AI. High exposure means AI could touch many of a job's tasks — not that the job will disappear. The ILO stresses that exposure figures reflect potential exposure, not actual job losses.",
    },
    relatedLessonIds: ["ai-and-society-01"],
    sources: [
      {
        label: "厚生労働省: 令和8年版 労働経済の分析 第Ⅱ部第2章（2026-09-29）",
        url: "https://www.mhlw.go.jp/wp/hakusyo/roudou/26/dl/26-1-2-2.pdf",
      },
      {
        label: "ILO: One in four jobs at risk of being transformed by GenAI, new ILO–NASK Global Index shows (2025-05-20)",
        url: "https://www.ilo.org/resource/news/one-four-jobs-risk-being-transformed-genai-new-ilo%E2%80%93nask-global-index-shows",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "augmentation-and-automation",
    term: { ja: "補完と代替（オーグメンテーションとオートメーション）", en: "Augmentation and automation" },
    definition: {
      ja: "AIが仕事に与える影響の2つの型。代替（オートメーション）は、AIが人の作業を代わりに行うこと。補完（オーグメンテーション）は、職業の中の一部の作業を自動化しつつ、人がほかの仕事に時間を回せるようにすること。ILOは2023年の分析で、生成AIの影響は職業を丸ごと自動化するより、補完が中心になりそうだとした。",
      en: "Two ways AI can affect work. Automation means AI performs tasks in place of people; augmentation means automating some tasks within an occupation while leaving time for other duties. In a 2023 analysis, the ILO concluded that generative AI's main impact is likely to be augmenting work rather than fully automating occupations.",
    },
    relatedLessonIds: ["ai-and-society-01"],
    sources: [
      {
        label: "ILO Working Paper 96: Generative AI and Jobs: A global analysis of potential effects on job quantity and quality (2023)",
        url: "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@dgreports/@inst/documents/publication/wcms_890761.pdf",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "inference",
    term: { ja: "推論（インファレンス）", en: "Inference" },
    definition: {
      ja: "学習を終えたAIモデルを使って、予測をしたり文章や画像を生成したりすること。モデルを作る「学習（トレーニング）」と区別される。AIの電力や水の数字を読むときは、推論と学習のどちらを数えたものかが重要になる。",
      en: "Using a trained AI model to make predictions or generate text or images, as distinct from training, which builds the model. When reading figures for AI's electricity or water use, it matters whether they count inference, training, or both.",
    },
    relatedLessonIds: ["how-llms-work-04", "ai-and-society-02", "understanding-ai-01", "ai-in-daily-life-06"],
    sources: [
      {
        label: "Google Cloud Blog: How much energy does Google's AI use? We did the math (2025-08)",
        url: "https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "pue",
    term: { ja: "PUE（電力使用効率）", en: "PUE (power usage effectiveness)" },
    definition: {
      ja: "データセンターの電力効率を表す業界標準の比率。冷却や配電など計算以外に使う電力を、IT機器を動かす電力と比べる。PUEが2.0なら、IT機器が使う1ワットごとに、冷却と配電に1ワットを追加で使っている。1.0に近いほど、電力のほとんどが計算に使われている。",
      en: "A standard industry ratio for data-centre efficiency that compares the non-computing overhead energy — for cooling, power distribution, and the like — with the energy used to power IT equipment. A PUE of 2.0 means one extra watt goes to cooling and power distribution for every watt of IT power; the closer to 1.0, the more of the energy goes to computing.",
    },
    relatedLessonIds: ["ai-and-society-02"],
    sources: [{ label: "Google Data Centers: Efficiency", url: "https://datacenters.google/efficiency/" }],
    lastVerified: "2026-10-07",
  },
  {
    id: "water-withdrawal-and-consumption",
    term: { ja: "取水量と消費量（水）", en: "Water withdrawal and consumption" },
    definition: {
      ja: "水の使用量の2つの数え方。取水量は、川や地下水などから取り出した水の量で、一時的に使って戻す分も含む。消費量は、取水量から排水量を引いた量で、蒸発などで元の水環境に戻らない分。AIの水の数字は、データセンターの冷却に使う水か、発電所で使われる水かによっても大きく変わる。",
      en: "Two ways to count water use. Withdrawal is freshwater taken from surface or ground sources, including water used temporarily and returned; consumption is withdrawal minus discharge — water that evaporates or otherwise leaves the immediate water environment. Figures for AI's water use also vary greatly depending on whether they count on-site cooling water at data centres or off-site water used to generate electricity.",
    },
    relatedLessonIds: ["ai-and-society-02"],
    sources: [
      {
        label: "Li et al.: Making AI Less \"Thirsty\": Uncovering and Addressing the Secret Water Footprint of AI Models (arXiv)",
        url: "https://arxiv.org/abs/2304.03271",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "algorithmic-bias",
    term: { ja: "AIのバイアス（アルゴリズムのバイアス）", en: "AI bias (algorithmic bias)" },
    definition: {
      ja: "AIシステムの判断や出力に生じる系統的な偏り。NISTは、データが対象の集団を代表していないことなどによる統計的・計算上のバイアスだけでなく、組織の手続きや慣行に由来するシステム的なバイアスと、人の考え方の偏りである人間のバイアスがあるとし、AIシステムのバイアスのリスクをゼロにはできないとしている。",
      en: "Systematic skew in an AI system's decisions or outputs. NIST describes not only statistical and computational bias, such as data that doesn't represent the population, but also systemic bias rooted in institutions' procedures and practices and human bias in people's thinking — and states that it is not possible to achieve zero risk of bias in an AI system.",
    },
    relatedLessonIds: ["ai-and-society-03", "society-03", "ai-and-japanese-05", "ai-in-finance-03"],
    sources: [
      {
        label: "NIST SP 1270: Towards a Standard for Identifying and Managing Bias in Artificial Intelligence (2022)",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "false-positive",
    term: { ja: "偽陽性（誤一致）", en: "False positive" },
    definition: {
      ja: "本来は当てはまらないものを、当てはまると誤って判定すること。顔認識では、別人の2枚の写真を同一人物と判定する誤りを指す。逆に、同一人物の写真を一致と判定できない誤りは偽陰性と呼ぶ。どちらの誤りが、どの場面で起きるかによって、結果の重さは大きく変わる。",
      en: "Wrongly judging something to be a match when it isn't. In face recognition, it means wrongly judging photos of two different people to show the same person; the opposite error — failing to match two photos of the same person — is a false negative. Which error happens, and where, makes a big difference to the consequences.",
    },
    relatedLessonIds: ["ai-and-society-03", "generative-media-07", "ai-in-industry-04", "ai-in-finance-02", "ai-and-sports-05"],
    sources: [
      {
        label: "NIST: NIST Study Evaluates Effects of Race, Age, Sex on Face Recognition Software (2019-12-19)",
        url: "https://www.nist.gov/news-events/news/2019/12/nist-study-evaluates-effects-race-age-sex-face-recognition-software",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "proxy-variable",
    term: { ja: "代理変数（プロキシ）", en: "Proxy (variable)" },
    definition: {
      ja: "直接は観察・測定しにくい変数の代わりに使う変数。AIでは、本当に知りたいもの（例: 病気の重さ）の代わりに測りやすいもの（例: 医療費）を予測させると、社会の不平等がそのまま結果に入り込むことがある。",
      en: "A variable that stands in for another variable that usually can't be directly observed or measured. In AI, predicting something easy to measure (such as health care costs) in place of what you actually care about (such as how sick someone is) can carry existing inequalities straight into the results.",
    },
    relatedLessonIds: ["ai-and-society-03"],
    sources: [
      {
        label: "NIST SP 1270: Towards a Standard for Identifying and Managing Bias in Artificial Intelligence (2022)",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf",
      },
      {
        label: "Obermeyer et al.: Dissecting racial bias in an algorithm used to manage the health of populations (Science, 2019)",
        url: "https://escholarship.org/content/qt6h92v832/qt6h92v832.pdf",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "screen-reader",
    term: { ja: "スクリーンリーダー", en: "Screen reader" },
    definition: {
      ja: "パソコンやWebブラウザの画面の内容を処理して、音声の読み上げや点字に変換するソフトウェア。目の見えない人・見えにくい人の多くが使う。画像の内容は、代替テキストなどの説明がなければ伝わらない。",
      en: "Software that processes content on the desktop and in web browsers and converts it to text-to-speech and braille, used by many blind and low-vision people. What an image shows doesn't come through unless there is a description such as alt text.",
    },
    relatedLessonIds: ["ai-and-society-04"],
    sources: [
      {
        label: "W3C WAI: Tools and Techniques — Perception",
        url: "https://www.w3.org/WAI/people-use-web/tools-techniques/perception/",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "alt-text",
    term: { ja: "代替テキスト", en: "Alt text (text alternative)" },
    definition: {
      ja: "画像が伝える情報や機能を、文字で表したもの。スクリーンリーダーで読み上げられる。W3Cは、どう書くかは画像の使われ方・文脈・内容によって変わるため、作り手が決める必要があるとしている。",
      en: "Text that conveys the information or function an image represents; screen readers read it out. The W3C says the text alternative needs to be determined by the author, because it depends on the image's usage, context, and content.",
    },
    relatedLessonIds: ["ai-and-society-04"],
    sources: [{ label: "W3C WAI: Images Tutorial", url: "https://www.w3.org/WAI/tutorials/images/" }],
    lastVerified: "2026-10-07",
  },
  {
    id: "aac",
    term: { ja: "AAC（拡大・代替コミュニケーション）", en: "AAC (augmentative and alternative communication)" },
    definition: {
      ja: "話すことや言葉の理解の障害を補ったり、その代わりになったりするコミュニケーションの方法。手話やジェスチャー、文字盤、音声を出す機器などを含み、今ある発話を補う場合（拡大）と、発話の代わりに使う場合（代替）がある。打った文字を読み上げる機能や合成音声も、その手段になる。",
      en: "Ways of supplementing or compensating for impairments in producing or understanding speech and language — including manual signs, gestures, letter boards, and speech-generating devices. It is augmentative when it supplements existing speech and alternative when used in place of speech that is absent or not functional. Features that speak typed text and synthetic voices are among its tools.",
    },
    relatedLessonIds: ["ai-and-society-04"],
    sources: [
      {
        label: "ASHA: Augmentative and Alternative Communication (Practice Portal)",
        url: "https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/",
      },
      {
        label: "Apple Newsroom: Apple introduces new features for cognitive accessibility, along with Live Speech, Personal Voice, and Point and Speak in Magnifier (2023-05-16)",
        url: "https://www.apple.com/newsroom/2023/05/apple-previews-live-speech-personal-voice-and-more-new-accessibility-features/",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "special-fraud",
    term: { ja: "特殊詐欺", en: "Special fraud (tokushu sagi)" },
    definition: {
      ja: "警察庁の統計で使われる用語。被害者に電話をかけるなどして対面しないまま信頼させ、指定した口座への振込みなどの方法で現金などをだまし取る犯罪の総称。2026年からは、SNSなどを通じて関係を深めて信用させる手口（SNS型投資・ロマンス詐欺）も含めて数えている。",
      en: "A term used in the statistics of Japan's National Police Agency for crimes that win victims' trust without meeting them — for example by phone — and cheat them out of money, such as by having them transfer funds to a designated account. From 2026, the NPA also counts schemes that build trust or a relationship through social media and the like (social-media investment and romance scams) under this term.",
    },
    relatedLessonIds: ["ai-and-society-05", "ai-in-daily-life-01"],
    sources: [
      {
        label: "警察庁: 令和7年における特殊詐欺及びSNS型投資・ロマンス詐欺の認知・検挙状況等について（確定値）",
        url: "https://www.npa.go.jp/bureau/criminal/souni/tokusyusagi/hurikomesagi_toukei2025.pdf",
      },
      {
        label: "警察庁: 令和8年上半期における特殊詐欺の認知・検挙状況等について（暫定値）",
        url: "https://www.npa.go.jp/bureau/criminal/souni/tokusyusagi/hurikomesagi_toukei2026.pdf",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "voice-cloning",
    term: { ja: "音声クローン", en: "Voice cloning" },
    definition: {
      ja: "AIで、特定の人の声をまねた音声を作ること。FBIは、知っている人からの本物の電話や音声メッセージと、AIで作った音声クローンは、ほとんど区別がつかないほど似ることがあると注意を呼びかけている。",
      en: "Using AI to produce audio that imitates a specific person's voice. The FBI warns that a legitimate call or voice message from someone you know and an AI-generated voice clone can sound nearly identical.",
    },
    relatedLessonIds: ["ai-and-society-05", "generative-media-07", "ai-in-daily-life-01"],
    sources: [
      {
        label: "FBI IC3: Senior US Officials Impersonated in Malicious Messaging Campaign (2025-05-15)",
        url: "https://www.ic3.gov/PSA/2025/PSA250515",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "parental-controls",
    term: { ja: "ペアレンタルコントロール", en: "Parental controls" },
    definition: {
      ja: "子どもの安全のために、保護者がネットの利用環境を整えること。代表はフィルタリングで、利用時間の設定なども含む。チャットAIでは、保護者が子どものアカウントと連携して一部の設定を管理し、限られた場面で安全に関する通知を受け取れる機能が提供されている。",
      en: "Steps parents take to set up a safe online environment for children — filtering is the typical example, along with settings such as time limits. For chat AI, some services let a parent link to a teen's account, manage selected settings, and receive safety notifications in limited situations.",
    },
    relatedLessonIds: ["ai-and-society-06"],
    sources: [
      {
        label: "総務省: 知っていますか？「ペアレンタルコントロール」（インターネットトラブル事例集）",
        url: "https://www.soumu.go.jp/use_the_internet_wisely/trouble/reference/reference04.html",
      },
      {
        label: "OpenAI Help: Managing parental controls in ChatGPT",
        url: "https://help.openai.com/en/articles/12315553-managing-parental-controls-in-chatgpt",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "reasoning-model",
    term: { ja: "推論モデル", en: "Reasoning model" },
    definition: {
      ja: "答える前に、内部で推論トークンを生成して考えるように作られたLLM。問題を分解し、いくつかのやり方を比べてから答えるため、複雑な問題解決・コーディング・何段階もの作業に強い。考えた分のトークンも出力トークンとして課金され、待ち時間も延びる。ここでの「推論」はreasoning（考えること）の訳で、学習済みのモデルで出力を作る「推論（インファレンス）」とは別の意味。",
      en: "An LLM built to think before answering by generating internal reasoning tokens — breaking the problem down and weighing several approaches — which makes it stronger at complex problem solving, coding, and multi-step tasks. The thinking tokens are billed as output tokens and add waiting time. (In Japanese, both this \"reasoning\" and \"inference\" — producing output with a trained model — are often translated as 推論.)",
    },
    relatedLessonIds: ["understanding-ai-01"],
    sources: [{ label: "OpenAI API Docs: Reasoning models", url: "https://developers.openai.com/api/docs/guides/reasoning" }],
    lastVerified: "2026-10-07",
  },
  {
    id: "test-time-compute",
    term: { ja: "テスト時計算（test-time compute）", en: "Test-time compute" },
    definition: {
      ja: "学習を終えたモデルが、答えを出す段階で使う計算。答える前に長く考えさせて逐次的に増やす方法と、いくつかの答えを別々に考えさせて多数決などで選ぶ、並列に増やす方法がある。Anthropicは、思考に使えるトークンを増やすと数学の問題の正答率が対数的に上がったと報告している。",
      en: "The computation a trained model spends at the moment of answering. It can be increased serially, by letting the model think longer before answering, or in parallel, by sampling several independent attempts and picking one, for example by majority vote. Anthropic reported that accuracy on math questions rose logarithmically with the number of thinking tokens allowed.",
    },
    relatedLessonIds: ["understanding-ai-01"],
    sources: [
      { label: "Anthropic: Claude's extended thinking (2025-02-24)", url: "https://www.anthropic.com/news/visible-extended-thinking" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "embedding",
    term: { ja: "埋め込み（エンベディング）", en: "Embedding" },
    definition: {
      ja: "文章などを、意味をとらえた数字の並び（ベクトル）に変えたもの。2つのベクトルの距離が関連の強さを表し、距離が小さいほど関連が強い。検索・分類・クラスタリング・おすすめなどに使われ、RAGでは質問と意味の近い資料の断片を探すのに使う。",
      en: "A list of numbers (a vector) that captures the meaning of a piece of text or other data. The distance between two vectors measures how related they are: the smaller the distance, the more related. Embeddings are used for search, classification, clustering, and recommendations; in RAG, they are how the passages closest in meaning to a question are found.",
    },
    relatedLessonIds: ["understanding-ai-02", "ai-and-nature-04"],
    sources: [
      { label: "OpenAI Docs: Vector embeddings", url: "https://developers.openai.com/api/docs/guides/embeddings" },
      { label: "Google AI for Developers: Embeddings", url: "https://ai.google.dev/gemini-api/docs/embeddings" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "vector-search",
    term: { ja: "ベクトル検索", en: "Vector search" },
    definition: {
      ja: "質問と資料をそれぞれ埋め込みに変え、質問のベクトルに近い資料を探す検索。言い換えに強い一方、型番やエラーコードのような文字どおりの一致は取りこぼすことがあり、単語の一致で探すキーワード検索（BM25など）と組み合わせる方法（ハイブリッド検索）もある。資料が多いときは、近似的な方法で速く探すことがある。",
      en: "Search that turns both the question and the documents into embeddings and finds the documents whose vectors are closest to the question's. It handles paraphrases well but can miss exact matches such as model numbers or error codes, so it can be combined with keyword search such as BM25 (hybrid search). With very many documents, approximate methods may be used to search faster.",
    },
    relatedLessonIds: ["understanding-ai-02"],
    sources: [
      {
        label: "Anthropic: Contextual Retrieval in AI Systems (2024-09-19)",
        url: "https://www.anthropic.com/engineering/contextual-retrieval",
      },
      {
        label: "Lewis et al.: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (NeurIPS 2020)",
        url: "https://arxiv.org/abs/2005.11401",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "text-encoder",
    term: { ja: "テキストエンコーダ", en: "Text encoder" },
    definition: {
      ja: "画像生成AIなどで、プロンプトの文章を、生成するモデルが参照できる数字の並びに変える部分。Stable Diffusionの系統はCLIP系のエンコーダを使ってきた。GoogleのImagenの論文（2022年）は、テキストエンコーダとして使う言語モデル（T5）を大きくするほうが、画像の拡散モデルを大きくするより、画質と文章との一致の両方を大きく改善したと報告している。",
      en: "In image generators and similar systems, the component that turns the prompt into a list of numbers the generating model can consult. The Stable Diffusion family has used encoders from the CLIP family. Google's Imagen paper (2022) reported that making the language model used as the text encoder (T5) larger improved both image fidelity and image-text alignment much more than making the image diffusion model larger.",
    },
    relatedLessonIds: ["understanding-ai-03"],
    sources: [
      {
        label: "Saharia et al. (Google Research): Photorealistic Text-to-Image Diffusion Models with Deep Language Understanding (Imagen, arXiv 2022)",
        url: "https://arxiv.org/abs/2205.11487",
      },
      {
        label: "Podell et al.: SDXL: Improving Latent Diffusion Models for High-Resolution Image Synthesis (arXiv, 2023)",
        url: "https://arxiv.org/abs/2307.01952",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "latent-diffusion",
    term: { ja: "潜在拡散モデル", en: "Latent diffusion model" },
    definition: {
      ja: "画像をオートエンコーダで小さな潜在表現に圧縮し、その中でノイズを取り除いてから画像に戻す拡散モデル。画素のまま扱う拡散モデルより計算を大きく減らせる。2021年12月に公開された論文（CVPR 2022）が、文章などの条件をクロスアテンションで取り込む仕組みとあわせて示した。SDXLなどStable Diffusionの系統がこの方式を使う。",
      en: "A diffusion model that compresses an image into a small latent representation with an autoencoder, removes noise there, and then turns it back into an image, cutting computation substantially compared with diffusion models that work directly on pixels. A paper released in December 2021 (CVPR 2022) introduced it together with cross-attention for conditioning on inputs such as text. Stable Diffusion models such as SDXL use this approach.",
    },
    relatedLessonIds: ["understanding-ai-03"],
    sources: [
      {
        label: "Rombach et al.: High-Resolution Image Synthesis with Latent Diffusion Models (CVPR 2022)",
        url: "https://arxiv.org/abs/2112.10752",
      },
      {
        label: "Podell et al.: SDXL: Improving Latent Diffusion Models for High-Resolution Image Synthesis (arXiv, 2023)",
        url: "https://arxiv.org/abs/2307.01952",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "classifier-free-guidance",
    term: { ja: "分類器なしガイダンス", en: "Classifier-free guidance" },
    definition: {
      ja: "拡散モデルで、条件（文章など）を与えた予測と与えない予測を1つのネットワークで学習しておき、生成するときに2つを組み合わせて、結果を条件の側へ寄せる手法。強さを変えると、1枚ごとの質と多様性のバランスが変わる。2021年にワークショップで発表され、2022年に論文として公開された。",
      en: "A diffusion-model technique in which a single network learns to predict both with a condition (such as text) and without one, and the two predictions are combined during generation to pull the result toward the condition. Changing its strength shifts the balance between the quality of each sample and diversity. It was presented at a workshop in 2021 and released as a paper in 2022.",
    },
    relatedLessonIds: ["understanding-ai-03"],
    sources: [
      {
        label: "Ho & Salimans: Classifier-Free Diffusion Guidance (arXiv, 2022; NeurIPS 2021 Workshop)",
        url: "https://arxiv.org/abs/2207.12598",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "benchmark",
    term: { ja: "ベンチマーク", en: "Benchmark" },
    definition: {
      ja: "AIモデルの性能を比べるために、数学・プログラミング・生物学などの問題を集め、採点のしかたをそろえた試験。点数はその試験をその条件で解いた結果で、同じモデルでも問い方を変えると点数が動く。",
      en: "A test that collects questions — in math, programming, biology, and so on — with a fixed way of scoring them, so AI models can be compared. A score is the result of that test under particular conditions; the same model can score differently when asked in a different way.",
    },
    relatedLessonIds: ["understanding-ai-04", "ai-and-japanese-03"],
    sources: [
      { label: "Phan et al.: Humanity's Last Exam (arXiv, 2025-01; revised 2026-07)", url: "https://arxiv.org/abs/2501.14249" },
      {
        label: "Rein et al.: GPQA: A Graduate-Level Google-Proof Q&A Benchmark (arXiv, 2023-11)",
        url: "https://arxiv.org/abs/2311.12022",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "benchmark-saturation",
    term: { ja: "ベンチマークの飽和", en: "Benchmark saturation" },
    definition: {
      ja: "多くのモデルが満点近くを取るようになり、そのベンチマークでは性能の差を測れなくなること。Humanity's Last Examの論文は、最新のLLMがMMLUで9割を超える正答率に達し、ベンチマークは短い期間でほぼ0点からほぼ満点まで進みがちだと指摘している。",
      en: "When most models score close to full marks on a benchmark, so it can no longer tell them apart. The Humanity's Last Exam paper notes that the latest LLMs score over 90% on MMLU, and that benchmarks tend to go from near-zero to near-perfect in a short time.",
    },
    relatedLessonIds: ["understanding-ai-04"],
    sources: [
      { label: "Phan et al.: Humanity's Last Exam (arXiv, 2025-01; revised 2026-07)", url: "https://arxiv.org/abs/2501.14249" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "benchmark-contamination",
    term: { ja: "ベンチマークの混入（コンタミネーション）", en: "Benchmark contamination" },
    definition: {
      ja: "ベンチマークの問題や正解がモデルの学習データに混ざること。モデルが解き方ではなく答えを覚えてしまい、点数が実力以上に高く出るおそれがある。ネットで公開された問題ほど起きやすく、問題をそのまま公開しないよう求めたり、学習データから除くための目印の文字列（カナリア文字列）を入れたりする対策がとられている。",
      en: "When a benchmark's questions or answers end up in a model's training data, so the model may remember answers instead of working them out and score higher than its real ability. Questions published online are most at risk; countermeasures include asking people not to post the questions and embedding a marker (\"canary\") string so they can be filtered out of training data.",
    },
    relatedLessonIds: ["understanding-ai-04"],
    sources: [
      {
        label: "OpenAI: Why SWE-bench Verified no longer measures frontier coding capabilities (2026-02-23)",
        url: "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/",
      },
      {
        label: "Rein et al.: GPQA: A Graduate-Level Google-Proof Q&A Benchmark (arXiv, 2023-11)",
        url: "https://arxiv.org/abs/2311.12022",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "alignment",
    term: { ja: "アラインメント", en: "Alignment" },
    definition: {
      ja: "AIのふるまいを、作り手や社会が意図する目的や価値に沿わせ、役に立ち安全で信頼できるものにすること。人の評価を学習に使うRLHFや、原則のリストとAI自身のフィードバックで調整する方法（Constitutional AI）などがある。",
      en: "Making an AI model's behaviour reflect human values and goals, so that it is as helpful, safe, and reliable as possible. Methods include RLHF, which trains on human ratings, and Constitutional AI, which uses a list of principles and AI feedback.",
    },
    relatedLessonIds: ["understanding-ai-05", "how-llms-work-03", "ai-and-security-07"],
    sources: [
      { label: "IBM: What is AI alignment?", url: "https://www.ibm.com/think/topics/ai-alignment" },
      {
        label: "Bai et al.: Constitutional AI: Harmlessness from AI Feedback (arXiv, 2022-12-15)",
        url: "https://arxiv.org/abs/2212.08073",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "red-teaming",
    term: { ja: "レッドチーミング", en: "Red teaming" },
    definition: {
      ja: "攻撃者の考え方と手口をまねて、AIシステムの欠陥や弱点を組織的に探すこと。日本のAIセーフティ・インスティテュート（AISI）は、開発者や提供者が施したリスク対策を攻撃者の視点から評価する手法と説明し、2024年9月に手法のガイドを公開した（2025年3月に第1.10版）。",
      en: "A structured effort to find flaws and vulnerabilities in an AI system by adopting an attacker's mindset and methods. Japan's AI Safety Institute (AISI) describes it as a way for developers and providers to evaluate their risk mitigations from an attacker's perspective, and published a guide to the methodology in September 2024 (version 1.10 in March 2025).",
    },
    relatedLessonIds: ["understanding-ai-05", "ai-and-security-02"],
    sources: [
      {
        label: "AIセーフティ・インスティテュート（J-AISI）: AIセーフティに関するレッドチーミング手法ガイド（第1.10版、2025-03）",
        url: "https://aisi.go.jp/output/output_framework/guide_to_red_teaming_methodology_on_ai_safety/",
      },
      { label: "OpenAI: GPT-4 System Card (2023-03)", url: "https://cdn.openai.com/papers/gpt-4-system-card.pdf" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "system-card",
    term: { ja: "システムカード（モデルカード）", en: "System card (model card)" },
    definition: {
      ja: "AIモデルの能力、安全性の評価、対策、限界、公開の判断などを、開発者がまとめて公表する文書。モデル単体だけでなく、利用規約・アクセスの制限・悪用の監視など周りの仕組みも扱う。2018年に提案された「モデルカード」（想定した使い方や、集団ごとの評価結果をモデルに添えて示す短い文書）の考え方を受け継いでいる。",
      en: "A document in which a developer sets out an AI model's capabilities, safety evaluations, mitigations, limitations, and deployment decisions. It covers not only the model but also the surrounding system, such as usage policies, access controls, and monitoring for abuse. It builds on the \"model card\" proposed in 2018: a short document accompanying a model that states its intended use and its evaluation results across groups.",
    },
    relatedLessonIds: ["understanding-ai-05"],
    sources: [
      { label: "Mitchell et al.: Model Cards for Model Reporting (arXiv, 2018-10-05)", url: "https://arxiv.org/abs/1810.03993" },
      { label: "OpenAI: GPT-4 System Card (2023-03)", url: "https://cdn.openai.com/papers/gpt-4-system-card.pdf" },
      { label: "Anthropic: Model system cards", url: "https://www.anthropic.com/system-cards" },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "frontier-safety-framework",
    term: { ja: "フロンティアAIの安全の枠組み", en: "Frontier AI safety framework" },
    definition: {
      ja: "最先端の高性能な汎用AI（フロンティアAI）を開発する企業が公表する、深刻なリスクの評価と管理の方針。リスクを許容できない水準（しきい値）、その水準に近づいたか・超えたかの評価、対策をしても下に抑えられないときの対応（最終的には開発も公開もしない）を定める。2024年5月のAIソウル・サミットで、16の企業・団体が公表を約束した（のちに4団体が加わった）。",
      en: "A policy published by a developer of frontier AI — highly capable general-purpose models — setting out how it assesses and manages severe risks: thresholds at which risks would be intolerable, how it checks whether a model is approaching or has crossed them, and what it will do if mitigations cannot keep risks below them (in the extreme, not developing or deploying the model at all). At the AI Seoul Summit in May 2024, 16 companies and organisations committed to publishing one (four more joined later).",
    },
    relatedLessonIds: ["understanding-ai-05"],
    sources: [
      {
        label: "UK Government (DSIT): Frontier AI Safety Commitments, AI Seoul Summit 2024 (2024-05-21, updated 2025-02-07)",
        url: "https://www.gov.uk/government/publications/frontier-ai-safety-commitments-ai-seoul-summit-2024/frontier-ai-safety-commitments-ai-seoul-summit-2024",
      },
    ],
    lastVerified: "2026-10-07",
  },
  {
    id: "ai-safety-institute",
    term: { ja: "AIセーフティ・インスティテュート（AISI）", en: "AI Safety Institute (AISI)" },
    definition: {
      ja: "AIの安全性を評価する手法や基準を研究・推進する政府系の機関。英国や米国での設立に続き、日本では2024年2月14日に発足し、情報処理推進機構（IPA）に事務局を置く。英国の機関は2025年2月14日に「AI Security Institute」へ名称を変え、安全保障や犯罪に関わる深刻なリスクに焦点を絞った。",
      en: "A government-backed body that researches and promotes methods and standards for evaluating AI safety. Following the UK and the US, Japan launched its institute on February 14, 2024, with its secretariat at the Information-technology Promotion Agency (IPA). On February 14, 2025, the UK renamed its institute the \"AI Security Institute,\" focusing on serious AI risks with security implications, such as crime.",
    },
    relatedLessonIds: ["understanding-ai-05"],
    sources: [
      { label: "AIセーフティ・インスティテュート（J-AISI）: AISIについて", url: "https://aisi.go.jp/about/" },
      {
        label: "GOV.UK: Tackling AI security risks to unleash growth and deliver Plan for Change (2025-02-14)",
        url: "https://www.gov.uk/government/news/tackling-ai-security-risks-to-unleash-growth-and-deliver-plan-for-change",
      },
    ],
    lastVerified: "2026-10-07",
  },
  // Using AI in Daily Life (money, legal, government procedures, travel, language, device settings).
  {
    id: "unregistered-operator",
    term: { ja: "無登録業者", en: "Unregistered operator" },
    definition: {
      ja: "日本の居住者を相手に株・FX・暗号資産などの金融商品取引業や暗号資産交換業を行うのに必要な登録を受けていない業者。所在地が海外でも日本での登録が必要で、金融庁は、登録の有無を「金融事業者一括検索」で名称や電話番号から確かめられるようにし、無登録業者との取引は、投資者を保護する態勢が整っているかを当局が確認できないため高リスクだとしている。",
      en: "A business that lacks the registration required to conduct financial instruments business — trading in stocks, FX, crypto-assets, and the like — or crypto-asset exchange business with residents of Japan. Registration in Japan is required even for firms located overseas. Japan's Financial Services Agency lets you check registration by name or phone number through its search of licensed financial operators, and warns that dealing with unregistered operators is high risk because the authorities cannot confirm they have investor-protection systems in place.",
    },
    relatedLessonIds: ["ai-in-daily-life-01", "ai-and-society-05"],
    sources: [
      { label: "金融庁: 無登録業者との取引は要注意！！（2023-06-30、2026-10-07 更新）", url: "https://www.fsa.go.jp/ordinary/chuui/highrisk.html" },
      { label: "金融庁: 詐欺的な投資勧誘等にご注意ください！（2026-06-24 更新）", url: "https://www.fsa.go.jp/ordinary/chuui/attention.html" },
    ],
    lastVerified: "2026-10-10",
  },
  {
    id: "j-flec",
    term: { ja: "J-FLEC（金融経済教育推進機構）", en: "J-FLEC (Japan Financial Literacy and Education Corporation)" },
    definition: {
      ja: "金融経済教育を推進する機関。特定の金融機関や金融商品に偏らない中立的な立場で助言する「J-FLEC認定アドバイザー」を認定・公表し、家計管理・生活設計・資産形成などについて、認定アドバイザーによる個別相談の無料体験や、相談料の割引クーポンを提供している（2026年10月時点）。アドバイザーの意見はそのアドバイザー個人のもので、J-FLECが特定の商品を勧めることはない。",
      en: "Japan's body for promoting financial and economic education. It certifies and publishes \"J-FLEC certified advisers,\" who advise from a neutral position not tied to particular financial institutions or products, and offers free trial consultations with them and discount coupons for paid consultations on household budgeting, life planning, and building assets (as of October 2026). An adviser's opinion is their own; J-FLEC does not recommend specific products.",
    },
    relatedLessonIds: ["ai-in-daily-life-01"],
    sources: [{ label: "金融経済教育推進機構（J-FLEC）: 専門家に相談したい", url: "https://www.j-flec.go.jp/public/consult/" }],
    lastVerified: "2026-10-10",
  },
  {
    id: "article-72-attorney-act",
    term: { ja: "弁護士法第72条（非弁行為の禁止）", en: "Article 72 of the Attorney Act (ban on unauthorized legal services)" },
    definition: {
      ja: "弁護士または弁護士法人でない者が、報酬を得る目的で、訴訟事件その他一般の法律事件に関して鑑定・代理・仲裁・和解その他の法律事務を取り扱うことや、その周旋を業とすることを禁じる規定。違反は2年以下の拘禁刑または300万円以下の罰金（第77条）。法務省は2023年8月と2026年8月21日に、AIを使った契約書審査や法務業務支援サービスとこの条文の関係についてのガイドラインを公表し、この条文は人の行為を対象とすること、「法律事件」には権利義務をめぐる争いや疑義がある「事件性」が必要であることなどを示した。",
      en: "The provision that prohibits anyone other than an attorney or a legal professional corporation from handling, as a business and for compensation, legal affairs — expert opinions, representation, arbitration, settlement, and the like — in lawsuits and other legal cases, or brokering them. Violations carry up to two years' imprisonment or a fine of up to 3 million yen (Article 77). In August 2023 and on August 21, 2026, Japan's Ministry of Justice published guidelines on how AI contract-review and legal-support services relate to the article, setting out that it targets human conduct and that a \"legal case\" requires \"case-ness\" — a dispute or doubt over rights and obligations.",
    },
    relatedLessonIds: ["ai-in-daily-life-02"],
    sources: [
      { label: "e-Gov法令検索: 弁護士法（昭和24年法律第205号）", url: "https://laws.e-gov.go.jp/law/324AC1000000205" },
      { label: "法務省: 弁護士法（その他）— AI等を用いた法務業務支援サービスと弁護士法第72条に関するガイドライン", url: "https://www.moj.go.jp/housei/shihouseido/housei10_00134.html" },
    ],
    lastVerified: "2026-10-10",
  },
  {
    id: "houterasu",
    term: { ja: "法テラス（日本司法支援センター）", en: "Houterasu (Japan Legal Support Center)" },
    definition: {
      ja: "国が設立した、法的トラブルの総合案内所となる公的な法人。「法テラス・サポートダイヤル」（0570-078374）は、法制度や相談窓口の情報を無料（通話料のみ）で案内する。オペレーターは個別の法律相談や法的判断は行わない。収入と資産が一定の基準以下の人は、民事法律扶助として、弁護士・司法書士による無料の法律相談や費用の立替えを利用できる（刑事事件の相談は対象外）。",
      en: "A public corporation established by the Japanese government as a one-stop guide for legal trouble. Its support line (0570-078374) provides information on the legal system and consultation desks free of charge apart from call costs; operators do not give individual legal advice or judgments. Under civil legal aid, people whose income and assets fall below set thresholds can get free consultations with lawyers or judicial scriveners and have fees advanced (criminal matters are excluded).",
    },
    relatedLessonIds: ["ai-in-daily-life-02"],
    sources: [
      { label: "法テラス: お電話でのお問合せ（法テラス・サポートダイヤル）", url: "https://www.houterasu.or.jp/site/soudanmadoguchi-houseido/support-dial.html" },
      { label: "法テラス: 民事法律扶助業務", url: "https://www.houterasu.or.jp/site/bengoshitou-fujo/" },
    ],
    lastVerified: "2026-10-10",
  },
  {
    id: "consumer-hotline-188",
    term: { ja: "消費者ホットライン「188」", en: "Consumer Hotline 188" },
    definition: {
      ja: "全国共通の3桁の電話番号（「いやや！」）。かけると、最寄りの市区町村や都道府県の消費生活センターなどの相談窓口につながる。契約や買い物のトラブル、もうけ話の勧誘などで迷ったときの相談先として、国民生活センターが案内している。",
      en: "Japan's nationwide three-digit consumer hotline. Calling it connects you to the nearest consumer affairs center run by your municipality or prefecture. The National Consumer Affairs Center points people to it for trouble with contracts and purchases and for suspicious money-making offers.",
    },
    relatedLessonIds: ["ai-in-daily-life-01", "ai-in-daily-life-04", "ai-in-daily-life-07", "ai-and-society-05"],
    sources: [
      { label: "国民生活センター: 儲け話に関するトラブルにご注意！（2026-05-20 更新）", url: "https://www.kokusen.go.jp/soudan_now/data/moukebanashi.html" },
      {
        label: "国民生活センター: 便利な旅行予約サイトでトラブルに！？トラブル防止のための旅行予約サイトのチェックポイント（2025-03-18）",
        url: "https://www.kokusen.go.jp/news/data/n-20250318_1.html",
      },
    ],
    lastVerified: "2026-10-10",
  },
  {
    id: "my-number",
    term: { ja: "マイナンバー（個人番号）", en: "My Number (Individual Number)" },
    definition: {
      ja: "社会保障・税・災害対策の分野の行政手続で使われる個人番号。利用範囲は法律でこの3つの行政分野に限られ、番号法は、法律で認められた場合を除き、他人に個人番号の提供を求めることや、他人の個人番号を含む特定個人情報を収集・保管することを禁じている。デジタル庁などは、電話でマイナンバーの提供を求められることはないと注意を呼びかけている。",
      en: "The individual number used in Japan's administrative procedures for social security, tax, and disaster response. By law its use is limited to those three fields, and the My Number Act prohibits asking others for their number, or collecting and storing information containing others' numbers, except where the law allows. The Digital Agency and other bodies warn that no one will ever ask for your My Number by phone.",
    },
    relatedLessonIds: ["ai-in-daily-life-03"],
    sources: [
      {
        label: "デジタル庁ほか: マイナンバー制度に便乗した不正な勧誘や個人情報の取得にご注意ください！（2023-03-31 最終更新）",
        url: "https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/fb0b3edb-47c6-4eed-abeb-f161194a703f/9f3210b4/20230331_policies_posts_mynumber_security_01.pdf",
      },
      {
        label: "e-Gov法令検索: 行政手続における特定の個人を識別するための番号の利用等に関する法律（番号法）第15条・第20条",
        url: "https://laws.e-gov.go.jp/law/425AC0000000027",
      },
    ],
    lastVerified: "2026-10-10",
  },
  {
    id: "tabi-reg",
    term: { ja: "たびレジ", en: "Tabi-Reg (overseas travel registration)" },
    definition: {
      ja: "外務省の海外旅行登録。旅行の予定を登録すると、出発前から旅行の終了まで、旅先の大使館や総領事館からの安全情報を無料で受け取れ、現地で事件や災害などの緊急事態に巻き込まれたときの安否確認や支援にもつながる。",
      en: "The Japanese Ministry of Foreign Affairs' registration service for overseas trips. Registering your itinerary brings free safety information from the embassy or consulate at your destination, from departure until the end of the trip, and helps the ministry confirm your safety and support you in an emergency such as an incident or disaster.",
    },
    relatedLessonIds: ["ai-in-daily-life-04"],
    sources: [{ label: "外務省: たびレジ（海外旅行登録）", url: "https://www.ezairyu.mofa.go.jp/tabireg/index.html" }],
    lastVerified: "2026-10-10",
  },
  {
    id: "electronic-travel-authorization",
    term: { ja: "電子渡航認証（ESTAなど）", en: "Electronic travel authorization (ESTA and others)" },
    definition: {
      ja: "渡航先の国に入国する前にオンラインで申請する渡航の認証で、米国のESTAが代表例。東京都消費生活総合センターは、検索結果の上位に公式サイトに似たデザインの申請代行サイトが表示され、公式の費用より高い金額を請求された相談があるとして、申請の前に大使館のサイトなどで所定の費用と公式サイトのURLを確かめるよう勧めている。",
      en: "An authorization to travel that must be applied for online before entering the destination country; the US ESTA is the best-known example. The Tokyo Metropolitan Consumer Affairs Center reports cases of travelers charged far more than the official fee by proxy application sites that resemble the official site and appear high in search results, and advises confirming the official fee and URL on the embassy's website before applying.",
    },
    relatedLessonIds: ["ai-in-daily-life-04"],
    sources: [
      {
        label: "東京都消費生活総合センター: 海外旅行をするときは、電子渡航認証（ESTA（エスタ）等）の申請代行サイトに注意しましょう（2024年7・8月号）",
        url: "https://www.shouhiseikatu.metro.tokyo.lg.jp/kurashi/2407_08/soudan.html",
      },
    ],
    lastVerified: "2026-10-10",
  },
  {
    id: "on-device-processing",
    term: { ja: "オンデバイス処理（端末内処理）", en: "On-device processing" },
    definition: {
      ja: "AIの処理を、クラウドのサーバーに送らず、スマートフォンやパソコンなど手元の端末の中で完結させること。データが端末から出ないためプライバシーの面で有利で、通信がなくても動く。Appleは、Apple Intelligenceのモデルは多くの場合すべて端末上で実行されるとし、Googleは、Pixelの通話メモ機能がGemini Nanoで端末内で処理され、通話の内容は端末に保存されてGoogleと共有されないと説明している。",
      en: "Running an AI task entirely on the phone, computer, or other device in hand rather than sending it to cloud servers. Because data never leaves the device, it is better for privacy and works without a connection. Apple says that in many cases Apple Intelligence models run entirely on device, and Google explains that the Call Notes feature on Pixel phones is processed on the device with Gemini Nano, with call contents stored on the device and not shared with Google.",
    },
    relatedLessonIds: ["ai-in-daily-life-06", "chat-ais-06"],
    sources: [
      { label: "Apple: Apple Intelligence & Privacy (2026-09-14)", url: "https://www.apple.com/legal/privacy/data/en/intelligence-engine/" },
      { label: "Google Phone app Help: Use Call Notes in Phone app", url: "https://support.google.com/phoneapp/answer/15257579" },
    ],
    lastVerified: "2026-10-10",
  },
  {
    id: "private-cloud-compute",
    term: { ja: "Private Cloud Compute", en: "Private Cloud Compute" },
    definition: {
      ja: "Appleが、端末内では処理しきれない複雑な要求を扱うために用意したサーバーの仕組み。Appleの説明では、処理されるデータはAppleが保存もアクセスもできず、要求を満たすためだけに処理されて結果が端末に返され、保持されない。設定の「プライバシーとセキュリティ」にある Apple Intelligence & PCC Report で、どの要求が送られたかの記録（透明性ログ）を有効にできる。",
      en: "Apple's server-based system for handling requests too complex to process on the device. According to Apple, the data being processed is not stored or made accessible to Apple; it is processed only to fulfill the request, after which the results are returned to the device and are not retained. Users can turn on a transparency log of the requests sent there under Settings > Privacy & Security > Apple Intelligence & PCC Report.",
    },
    relatedLessonIds: ["ai-in-daily-life-06"],
    sources: [{ label: "Apple: Apple Intelligence & Privacy (2026-09-14)", url: "https://www.apple.com/legal/privacy/data/en/intelligence-engine/" }],
    lastVerified: "2026-10-10",
  },
  {
    id: "grammatical-error-correction",
    term: { ja: "文法誤り訂正（GEC）", en: "Grammatical error correction (GEC)" },
    definition: {
      ja: "文章の文法的な誤りを自動で直す技術。評価では、元の文をできるだけ変えずに誤りだけを直す「最小限の修正」が原則とされる。2023年の評価では、ChatGPTは訂正後の文をとても流暢にする一方で直しすぎる傾向があり、この原則に従わなかった。",
      en: "Technology that automatically corrects grammatical errors in text. Evaluations treat \"minimal edits\" — fixing only the errors while changing the original as little as possible — as the principle. A 2023 evaluation found that ChatGPT makes corrected sentences very fluent but tends to over-correct, departing from that principle.",
    },
    relatedLessonIds: ["ai-in-daily-life-05"],
    sources: [
      {
        label: "Fang et al.: Is ChatGPT a Highly Fluent Grammatical Error Correction System? A Comprehensive Evaluation (arXiv, 2023-04-04)",
        url: "https://arxiv.org/abs/2304.01746",
      },
    ],
    lastVerified: "2026-10-10",
  },
  {
    id: "novelty-effect",
    term: { ja: "新奇性効果", en: "Novelty effect" },
    definition: {
      ja: "新しい道具や技術そのものの目新しさで、学習への意欲や成果が一時的に高まり、慣れるにつれて薄れる現象。チャットボットを使った語学学習の系統的レビュー（2022年）は、技術的な限界や認知負荷と並んで、新奇性効果を課題の一つに挙げている。",
      en: "A temporary rise in motivation or performance caused by the newness of a tool or technology, which fades as it becomes familiar. A 2022 systematic review of chatbot-supported language learning lists the novelty effect as one of the challenges, alongside technological limitations and cognitive load.",
    },
    relatedLessonIds: ["ai-in-daily-life-05"],
    sources: [
      {
        label: "Huang, Hew & Fryer: Chatbots for language learning—Are they really useful? (Journal of Computer Assisted Learning 38(1), 2022; ERIC record)",
        url: "https://eric.ed.gov/?id=EJ1322754",
      },
    ],
    lastVerified: "2026-10-10",
  },
  {
    id: "meta-analysis",
    term: { ja: "メタ分析", en: "Meta-analysis" },
    definition: {
      ja: "同じ問いを扱った複数の研究の結果を統計的に統合し、全体としての効果の大きさ（効果量）を推定する研究手法。個々の研究より結論が安定しやすい一方、まとめた研究の質や条件のばらつきの影響を受ける。チャットボットを使った語学学習のメタ分析（2024年オンライン公開）は、28の研究の70の効果量から正の効果（g = 0.484）を報告した。",
      en: "A research method that statistically combines the results of multiple studies on the same question to estimate the overall size of an effect (the effect size). Conclusions are more stable than from any single study, but they depend on the quality and the varying conditions of the studies pooled. A meta-analysis of chatbot-assisted language learning (published online in 2024) reported a positive effect (g = 0.484) from 70 effect sizes across 28 studies.",
    },
    relatedLessonIds: ["ai-in-daily-life-05"],
    sources: [
      {
        label: "Wang, Cheung, Neitzel & Chai: Does Chatting with Chatbots Improve Language Learning Performance? A Meta-Analysis of Chatbot-Assisted Language Learning (Review of Educational Research, online 2024-06-14)",
        url: "https://doi.org/10.3102/00346543241255621",
      },
    ],
    lastVerified: "2026-10-10",
  },
  {
    id: "notice-project",
    term: { ja: "NOTICE", en: "NOTICE (Japan's IoT security survey)" },
    definition: {
      ja: "総務省・NICT（情報通信研究機構）・ICT-ISACとインターネット接続事業者などが連携し、2019年2月20日から実施しているIoT機器のセキュリティ対策向上のプロジェクト。推測されやすい管理用パスワードが設定されたルーターやネットワークカメラなどを調査し、管理者や利用者に注意喚起を行う。対策として、管理用パスワードを安全性の高いものにすることと、最新のファームウェアへのアップデートを挙げている。",
      en: "A project run since February 20, 2019 by Japan's Ministry of Internal Affairs and Communications, NICT, ICT-ISAC, internet service providers, and others to improve the security of IoT devices. It surveys routers, network cameras, and similar devices set up with easily guessed administrative passwords and alerts their administrators and users, recommending a strong administrative password and the latest firmware.",
    },
    relatedLessonIds: ["ai-in-daily-life-06"],
    sources: [{ label: "NOTICE（総務省・NICT・ICT-ISAC）: みんなで守る、IoT。", url: "https://notice.go.jp/" }],
    lastVerified: "2026-10-10",
  },
  {
    id: "ai-generated-vs-ai-assisted",
    term: { ja: "AI生成とAI支援（KDPの区分）", en: "AI-generated vs. AI-assisted (KDP's distinction)" },
    definition: {
      ja: "Amazon Kindle ダイレクト・パブリッシング（KDP）のコンテンツガイドラインが使う区分。AIツールで本文・画像・翻訳そのものを作ったものは、あとで大幅に編集してもAI生成に当たり、新しい本の出版時や既存の本の改訂時にAmazonへの申告が必要。自分で作った内容をAIで編集・推敲・誤りの確認などをしたもの、AIでアイデア出しをしても本文や画像は最終的に自分で作ったものはAI支援で、申告は不要。どちらも、知的財産権を含むガイドラインに従う責任は著者にある。米国の作家団体Authors Guildによると、この申告の方針は2023年9月7日に発表された。",
      en: "The distinction used by Amazon Kindle Direct Publishing's content guidelines. Text, images, or translations created by an AI tool are AI-generated even after substantial edits, and must be disclosed to Amazon when a book is published or republished. Content you created yourself and then edited, refined, or error-checked with AI — or wrote yourself after brainstorming ideas with AI — is AI-assisted and need not be disclosed. In both cases the author remains responsible for complying with the guidelines, including intellectual property rights. According to the Authors Guild, the disclosure policy was announced on September 7, 2023.",
    },
    relatedLessonIds: ["creating-with-ai-01"],
    sources: [
      {
        label: "Amazon KDP: Content Guidelines — Artificial intelligence (AI) content",
        url: "https://kdp.amazon.com/en_US/help/topic/G200672390",
      },
      {
        label: "The Authors Guild: Amazon's New Disclosure Policy for AI-Generated Book Content Is a Welcome First Step (2023-09-07)",
        url: "https://authorsguild.org/news/amazons-new-disclosure-policy-for-ai-generated-book-content-is-a-welcome-first-step/",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "creative-homogenization",
    term: { ja: "創作の均質化", en: "Creative homogenization" },
    definition: {
      ja: "生成AIのアイデアを使って作られた作品が、個々には評価が上がる一方で、作品どうしが互いに似てくる現象。2024年にScience Advances誌に掲載されたDoshiとHauserの実験では、大規模言語モデルが出した物語のアイデアを使えた書き手の短い物語は、特にもともと創造性の低い書き手で「より創造的で、よく書けていて、楽しめる」と評価されやすくなった一方、人だけで書いた物語より互いに似ていた。著者らはこれを、書き手一人ひとりは得をするのに、全体として生まれる新しい作品の幅は狭くなる、社会的ジレンマに似た構図だと述べている。",
      en: "The tendency of works made with generative AI's ideas to be rated better individually while becoming more similar to one another. In Doshi and Hauser's experiment published in Science Advances in 2024, short stories by writers who could get story ideas from a large language model were rated as more creative, better written, and more enjoyable — especially for less creative writers — yet were more similar to each other than stories written by people alone. The authors say this resembles a social dilemma: each writer is better off, but collectively a narrower range of new work is produced.",
    },
    relatedLessonIds: ["creating-with-ai-01"],
    sources: [
      {
        label: "Doshi & Hauser (2024): Generative AI enhances individual creativity but reduces the collective diversity of novel content（Science Advances 10(28), eadn5290）",
        url: "https://doi.org/10.1126/sciadv.adn5290",
      },
      {
        label: "Doshi & Hauser: 同論文のプレプリント（arXiv 2312.00506）",
        url: "https://arxiv.org/abs/2312.00506",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "lora",
    term: { ja: "LoRA（低ランク適応）", en: "LoRA (Low-Rank Adaptation)" },
    definition: {
      ja: "2021年にHuらが提案した、大きな学習済みモデルを効率よく追加学習する手法。学習済みの重みを固定したまま、各層に学習可能な低ランクの行列を差し込んで、それだけを学習するので、学習するパラメータの数を大きく減らせる。画像生成のライブラリDiffusersの解説は、学習が速くメモリ効率もよく、できあがる重みも数百MB程度と小さいので保存や共有がしやすいと説明している。文化庁の「AIと著作権に関する考え方について」も、学習済みの生成AIに小規模なデータセットで追加的な学習を行い、そのデータセットに強い影響を受けた生成物を作れるようにする技術の例としてLoRAを挙げている。",
      en: "A technique proposed by Hu et al. in 2021 for adapting a large pre-trained model efficiently: the pre-trained weights are frozen and small trainable low-rank matrices are injected into each layer, so only those are trained, sharply reducing the number of trainable parameters. The documentation of Diffusers, an image-generation library, explains that this makes training faster and more memory-efficient and produces small weights — a few hundred MB — that are easy to store and share. Japan's Agency for Cultural Affairs, in its General Understanding on AI and Copyright, names LoRA as an example of techniques that train an existing generative AI further on a small dataset so it can produce output strongly influenced by that dataset.",
    },
    relatedLessonIds: ["creating-with-ai-02", "ai-and-security-04"],
    sources: [
      {
        label: "Hu et al. (2021): LoRA: Low-Rank Adaptation of Large Language Models (arXiv 2106.09685)",
        url: "https://arxiv.org/abs/2106.09685",
      },
      { label: "Hugging Face Diffusers Docs: LoRA（training）", url: "https://huggingface.co/docs/diffusers/training/lora" },
      {
        label: "文化庁: AIと著作権に関する考え方について（文化審議会著作権分科会法制度小委員会・2024年3月15日）",
        url: "https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "inpainting",
    term: { ja: "インペインティング", en: "Inpainting" },
    definition: {
      ja: "画像の一部だけを指定して描き直す機能。消したい物を取り除いたり、指定した範囲に新しい要素を描き加えたりできる。OpenAIの開発者向けドキュメント（2026年10月時点）では、編集する部分をマスクで示せるが、マスクはあくまで指示のための目安で、その形を正確には追わないことがあると説明されている。",
      en: "Redrawing only a selected part of an image — removing an object, or adding a new element within a chosen region. OpenAI's developer documentation (as of October 2026) explains that you can provide a mask to indicate which part to edit, but that the model uses the mask as guidance and may not follow its exact shape precisely.",
    },
    relatedLessonIds: ["generative-media-02", "creating-with-ai-02"],
    sources: [
      { label: "OpenAI Docs: Image generation", url: "https://developers.openai.com/api/docs/guides/image-generation" },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "ai-music-credits-ddex",
    term: { ja: "AIクレジット（DDEX標準）", en: "AI credits (the DDEX standard)" },
    definition: {
      ja: "デジタル音楽の流通で使うメタデータ（作品・録音・権利などの情報）の標準を作る非営利の会員組織DDEXを通じて策定される、楽曲のクレジットにAIの関与を記すための業界標準。ボーカル、演奏、ポストプロダクションのどこにAIがどう関わったかを、アーティストや権利者がレーベルや配信代行会社を通じて示せる。Spotifyは2025年9月25日、この標準の策定に協力し、支持すると発表した。",
      en: "An industry standard for noting AI involvement in a track's credits, developed through DDEX — a not-for-profit membership organisation that creates metadata standards (information about works, recordings, rights, and so on) for the digital music value chain. Through their labels and distributors, artists and rights holders can indicate where and how AI played a role — vocals, instrumentation, or post-production. On September 25, 2025, Spotify announced that it was helping develop the standard and would support it.",
    },
    relatedLessonIds: ["creating-with-ai-03"],
    sources: [
      {
        label: "Spotify Newsroom: Spotify Strengthens AI Protections for Artists, Songwriters, and Producers（2025-09-25）",
        url: "https://newsroom.spotify.com/2025-09-25/spotify-strengthens-ai-protections/",
      },
      { label: "DDEX: About DDEX", url: "https://ddex.net/about-ddex/" },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "likeness-detection",
    term: { ja: "類似性検出（YouTube）", en: "Likeness detection (YouTube)" },
    definition: {
      ja: "YouTubeが提供する、AIで生成・改変されたと思われる自分の顔が映った動画を、クリエイターがYouTube上で見つけるための機能。2026年10月時点のヘルプによると試験運用版で、一部の国では使えない。18歳以上のチャンネルの所有者か管理者が、政府機関発行の身分証明書と短い自撮り動画で本人確認をすると使え、YouTube Studioの［コンテンツ検出］→［類似性］に一致の可能性がある動画が表示される。見つけた動画には、プライバシー侵害としての削除申請、著作権侵害による削除通知、アーカイブのいずれかを選べる。現時点で検出の対象は顔で、声への拡大には2026年中の対応を目指して取り組んでいるとしている。2025年9月に全パートナープログラム参加者への展開が発表され、10月から順次提供された。",
      en: "A YouTube feature that helps creators find videos on YouTube in which their face appears to be altered or generated by AI. As of October 2026, it is an experimental feature not available in some countries. A channel owner or manager over 18 can enroll after verifying with a government-issued ID and a short selfie video; potential matches appear in YouTube Studio under Content detection → Likeness, where the creator can submit a privacy-based removal request, submit a copyright removal request, or move the video to the archive. For now it looks for faces; YouTube says it is working to extend detection to voices in 2026. Rollout to all YouTube Partner Program creators was announced in September 2025 and began in October.",
    },
    relatedLessonIds: ["creating-with-ai-04"],
    sources: [
      { label: "YouTube Help: Likeness detection on YouTube", url: "https://support.google.com/youtube/answer/16440338?hl=en" },
      {
        label: "YouTube Official Blog: Powering the Future: YouTube's New AI & Creator Tools（2025-09-16）",
        url: "https://blog.youtube/news-and-events/made-on-youtube-2025/",
      },
      {
        label: "YouTube Official Blog: YouTube Creator News: October's Biggest Updates（2025-11-03）",
        url: "https://blog.youtube/news-and-events/youtube-updates-october-2025/",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "genai-content-disclosure",
    term: { ja: "生成AIコンテンツの開示（YouTube）", en: "Disclosure of GenAI content (YouTube)" },
    definition: {
      ja: "YouTubeで、写真のようにリアルなコンテンツをAIで生成したり大幅に改変したりしたときに、投稿者が投稿時に行う開示。2024年3月18日に「改変・合成コンテンツ」の開示として導入され、2026年10月時点のヘルプでは「生成AIコンテンツの使用に関する開示」として、YouTube Studioの［属性］→［AIの使用］で申告する。実在の人物が言っていないことを言ったように見せる、実際の出来事や場所の映像を改変する、起きていないシーンをリアルに生成する、動画の中心となる音楽をAIで作る場合が対象で、明らかに非現実的な内容、美顔フィルタや色の調整、字幕の作成、台本やサムネイルの作成などの制作支援、自分の声のクローンによるナレーションは対象外。ヘルプは、開示しても視聴者が制限されたり収益化の資格に影響したりはしないとしている。",
      en: "On YouTube, the disclosure creators make at upload when they use AI to generate photorealistic content or meaningfully alter it. Introduced on March 18, 2024 as disclosure of \"altered or synthetic content,\" it appears in the help page as of October 2026 as \"Disclosing use of GenAI content,\" made under Attributes → \"AI use\" in YouTube Studio. It covers making a real person appear to say something they didn't, altering footage of real events or places, generating realistic scenes that didn't occur, and creating music that's the main focus of the video with AI; clearly unrealistic content, beauty filters and color adjustment, caption creation, production help such as creating a script or thumbnail, and cloning your own voice for voice-overs are out of scope. The help page says disclosing won't limit a video's audience or affect its eligibility to earn money.",
    },
    relatedLessonIds: ["creating-with-ai-04"],
    sources: [
      {
        label: "YouTube Help: Disclosing use of GenAI content（日本語版「生成 AI コンテンツの使用に関する開示」）",
        url: "https://support.google.com/youtube/answer/14328491?hl=en",
      },
      {
        label: "YouTube Official Blog: How we're helping creators disclose altered or synthetic content（2024-03-18）",
        url: "https://blog.youtube/news-and-events/disclosing-ai-generated-content/",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "vibe-coding",
    term: { ja: "バイブコーディング", en: "Vibe coding" },
    definition: {
      ja: "自然言語で指示して人工知能にコンピュータのコードを書かせること。Collins英語辞典が2025年11月6日に、2025年の「今年の言葉」に選んだ。欲しいものを言葉で伝え、動いたら次へ進む作り方で、趣味のゲームや動く作品を一人で作る入口になる一方、自分で読めないコードが増えると、不具合のたびにAI任せになる。",
      en: "The use of artificial intelligence prompted by natural language to write computer code — the definition under which Collins Dictionary named it Word of the Year 2025 on November 6, 2025. You say what you want, see it run, and move on. It is an entry point for building hobby games and interactive pieces alone, with the caveat that code you can't read yourself leaves every bug to the AI.",
    },
    relatedLessonIds: ["creating-with-ai-05"],
    sources: [
      {
        label: "Collins Dictionary Language Blog: Collins' Word of the Year 2025（2025-11-06）",
        url: "https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "creative-coding",
    term: { ja: "クリエイティブコーディング", en: "Creative coding" },
    definition: {
      ja: "プログラミングを、機能の実装ではなく表現の手段として使うこと。ジェネラティブアート、インタラクティブな作品、音や映像の生成などを含む。代表的な道具のp5.jsは、自らを「コードを学び、アートを作るためのやさしい道具」で、包摂的なコミュニティが作る無料・オープンソースのJavaScriptライブラリだと説明し、アーティスト・デザイナー・初心者・教育者を歓迎している。Processing Foundationが支えるProcessing系のエコシステムの一つ。",
      en: "Using programming as a medium of expression rather than to implement features — generative art, interactive pieces, generated sound and visuals. p5.js, one of the best-known tools, describes itself as a friendly tool for learning to code and make art, a free and open-source JavaScript library built by an inclusive community that welcomes artists, designers, beginners, and educators; it is part of the Processing ecosystem supported by the Processing Foundation.",
    },
    relatedLessonIds: ["creating-with-ai-05"],
    sources: [{ label: "p5.js: About", url: "https://p5js.org/about/" }],
    lastVerified: "2026-10-11",
  },
  {
    id: "pre-generated-and-live-generated-ai-content",
    term: { ja: "事前生成とライブ生成のAIコンテンツ（Steam）", en: "Pre-generated and live-generated AI content (Steam)" },
    definition: {
      ja: "Steamworksのドキュメントが、コンテンツ調査（Content Survey）でのAI利用の申告に使う区分。開発環境に組み込まれたAIツールによる効率化は焦点ではなく、対象はゲームと一緒に出荷されてプレイヤーが触れるコンテンツだとしている。事前生成は、開発中にAIツールの助けを借りて作られ、ゲームと一緒に出荷されてプレイヤーが触れるあらゆるコンテンツ。ライブ生成は、ゲームの実行中にAIツールの助けを借りて作られるコンテンツで、違法なコンテンツを生成しないためのガードレールの説明が求められ、成人向けの性的コンテンツのライブ生成は現時点では出荷したくないとされている。どちらも、配信契約に基づく、違法・権利侵害のコンテンツを含めないという約束の対象になる。",
      en: "The two categories the Steamworks documentation uses for disclosing AI use in the Content Survey, which says efficiency gains from AI-powered development tools are not its focus — the concern is content that ships with the game and is consumed by players. Pre-generated: any kind of content that ships with the game and is consumed by players that was created with the help of AI tools during development. Live-generated: any kind of content created with the help of AI tools while the game is running; developers must describe the guardrails that keep it from generating illegal content, and Valve says it does not want to ship live-generated adult-only sexual content at this time. Both remain subject to the distribution agreement's promise not to include illegal or infringing content.",
    },
    relatedLessonIds: ["creating-with-ai-05"],
    sources: [
      {
        label: "Steamworks Documentation: Content Survey（AI Content）",
        url: "https://partner.steamgames.com/doc/gettingstarted/contentsurvey",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "ai-generated-work-setting",
    term: { ja: "AI生成作品設定（pixiv）", en: "AI-generated work setting (pixiv)" },
    definition: {
      ja: "pixivが2022年10月31日にリリースした、投稿時に作品がAI生成作品であることを示す設定。同時に、閲覧者がAI生成作品の表示を減らせる設定も提供され、AI生成作品だけのランキングも11月から提供するとされた。2026年10月時点のガイドラインは、制作過程のすべて、もしくはほとんどをAIで生成した作品にこのチェックを必須としている。2023年5月31日の改定では、特定の第三者の画風などを徒に繰り返しまねた作品の投稿も禁止事項に加わり、2026年3月18日の改定では、作品の内容と一致しないAI生成作品設定を付ける行為（AI生成を非AIと申告することも、その逆も）が禁止事項に明記された。",
      en: "A setting pixiv released on October 31, 2022 that marks a work as AI-generated at upload, alongside a viewer setting to see fewer AI-generated works, with a separate ranking for them announced to follow from November. Its guidelines, as of October 2026, require the check for works whose creation process was entirely or mostly generated by AI. A revision on May 31, 2023 also prohibited posts that needlessly and repeatedly imitate a specific third party's art style, and the revision of March 18, 2026 explicitly lists setting the flag in a way that does not match the work — declaring AI output as not AI-generated, or the reverse — among prohibited acts.",
    },
    relatedLessonIds: ["creating-with-ai-06"],
    sources: [
      { label: "pixiv: AI生成作品の取り扱いに関する機能をリリースしました（2022-10-31）", url: "https://www.pixiv.net/info.php?id=8733" },
      {
        label: "pixiv: AI技術等に関する、サービス共通利用規約、pixivガイドライン改定のお知らせ（2023-05-31）",
        url: "https://www.pixiv.net/info.php?id=9641",
      },
      {
        label: "pixiv: pixivにおける新しい検索設定の追加と、ガイドライン改定の予定について（2026-02-18）",
        url: "https://www.pixiv.net/info.php?id=13316",
      },
      { label: "pixiv: pixivガイドライン（2026-03-18 改定）", url: "https://www.pixiv.net/terms/?page=guideline" },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "ai-content-label",
    term: { ja: "AIコンテンツ表示（SNS）", en: "AI content label (social media)" },
    definition: {
      ja: "SNSや動画サイトが、AIで作られた・改変された画像や動画に付ける表示。Metaは2024年4月5日に「Made with AI」表示の方針を発表し、業界標準のAI画像の指標の検出と投稿者の自己申告を根拠に付けるとした。同年7月1日に名称を「AI info」に改め、9月12日には、AIツールで修整・編集しただけと検出した内容では表示を投稿のメニューに移すと発表した。Metaは、ほかのポリシーに違反しない限りそのコンテンツを削除せず、表示と文脈を付けて残すとしている。TikTokも2024年5月から、コンテンツクレデンシャルを読み取って自動で表示を付けている。",
      en: "A label that social networks and video sites attach to images and videos made or altered with AI. Meta announced its \"Made with AI\" label on April 5, 2024, applied on the basis of industry-standard AI image indicators or the poster's self-disclosure; it renamed the label \"AI info\" on July 1 of that year, and on September 12 announced that for content it detects was only modified or edited by AI tools, the label would move into the post's menu. Meta says it keeps such content, with labels and context, unless it violates other policies. TikTok has likewise auto-labeled content by reading Content Credentials since May 2024.",
    },
    relatedLessonIds: ["creating-with-ai-06"],
    sources: [
      {
        label: "Meta: Our Approach to Labeling AI-Generated Content and Manipulated Media（2024-04-05、2024-07-01・2024-09-12 追記）",
        url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/",
      },
      {
        label: "TikTok Newsroom: Partnering with our industry to advance AI transparency and literacy（2024-05-09）",
        url: "https://newsroom.tiktok.com/en-us/partnering-with-our-industry-to-advance-ai-transparency-and-literacy",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "inauthentic-content",
    term: { ja: "量産型のコンテンツ（YouTubeの収益化ポリシー）", en: "Inauthentic content (YouTube monetization policy)" },
    definition: {
      ja: "YouTubeパートナープログラムの収益化ポリシーで、2025年7月15日に「繰り返しの多いコンテンツ」から改称されたポリシーの名称（英語ではinauthentic content）。繰り返しの多いコンテンツだけでなく、大量生産されたコンテンツも対象だと明確にした。2026年10月時点のヘルプは「一般的、または繰り返しの多いコンテンツ」の例として、動画ごとの違いがほとんどない似た動画、画像のスライドショーやテンプレート化されたストーリー、クリエイターならではの洞察や視点を加えず汎用的なテンプレートで作られ大量生産されたような印象を与えるAI生成コンテンツを挙げている。中身が実質的に異なり、創造的・教育的な価値を届けている動画は、決まったイントロやキャラクターがあっても、AIを使っていても収益化できる。",
      en: "The name given on July 15, 2025 to the YouTube Partner Program monetization policy formerly called \"repetitious content\" (in Japanese, 量産型のコンテンツ), clarifying that it covers mass-produced as well as repetitive content. As of October 2026, the help page's examples of \"generic or repetitive content\" include similar videos with minimal variation, image slideshows and templated storylines, and AI-generated content made with generic or unoriginal templates that gives the impression of mass production without adding the creator's own insights or perspective. Videos whose substance is materially varied and delivers creative, educational, or other value can be monetized — even with a consistent intro, recurring characters, or the use of AI.",
    },
    relatedLessonIds: ["creating-with-ai-06"],
    sources: [
      {
        label: "YouTube Help: YouTube channel monetization policies（日本語版「YouTube のチャンネル収益化ポリシー」）",
        url: "https://support.google.com/youtube/answer/1311392?hl=en",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "ai-training-opt-out",
    term: { ja: "AI学習の拒否意向（note）", en: "AI training opt-out (note)" },
    definition: {
      ja: "投稿先のサービスで、自分の作品を生成AIの学習に使わせない意向を示す設定。noteは2025年2月13日、アカウント設定の「生成AIの学習に拒否意向を示す」で生成AI事業者に意向を示せるようにしたが、すべての事業者が必ず従うことを保証するものではないと明記している。2025年6月17日に発表したAI学習対価還元プログラムは、テキストを提携するAI事業者に提供して対価を還元するもので、参加は初期設定でオン（すでに拒否意向をオンにしていた場合はオフ）で、設定で参加しないよう変更できる。",
      en: "A setting on a publishing platform that expresses the wish not to have your work used to train generative AI. On February 13, 2025, note added an account setting to indicate refusal of generative AI training to generative AI companies, stating that it does not guarantee every company will comply. In its AI Training Compensation Program announced on June 17, 2025 — which provides text to partner AI companies and returns compensation to creators — participation is on by default (off for those who had already turned on the refusal setting) and can be switched off in settings.",
    },
    relatedLessonIds: ["creating-with-ai-06"],
    sources: [
      {
        label: "note公式: 自分の作品をAIに学習させたくない方に。意向を設定できるようになりました（2025-02-13）",
        url: "https://note.com/info/n/n21b09699c67d",
      },
      {
        label: "note公式: AI学習の対価還元プログラムがスタート！あらたな収益の仕組みでより創作を続けやすく（2025-06-17）",
        url: "https://note.com/info/n/n49bbcbdefe1a",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "hopfield-network",
    term: { ja: "ホップフィールド・ネットワーク", en: "Hopfield network" },
    definition: {
      ja: "ジョン・ホップフィールドが考案した、パターンを保存して再構成する連想記憶の人工ニューラルネットワーク。原子のスピンを持つ物質の物理を使い、ネットワーク全体をエネルギーで表す。保存した画像のエネルギーが低くなるように結合を学習し、ゆがんだり欠けたりした画像が入力されると、エネルギーが下がる方向にノードの値を更新して、保存した画像のうち最も近いものにたどり着く。2024年のノーベル物理学賞の対象になった。",
      en: "An artificial neural network devised by John Hopfield that works as an associative memory, storing and reconstructing patterns. It draws on the physics of materials whose atoms have spin, describing the whole network in terms of energy: connections are trained so that stored images have low energy, and when a distorted or incomplete image is fed in, the nodes are updated so the energy falls until the network arrives at the stored image most like it. It was part of the work recognized by the 2024 Nobel Prize in Physics.",
    },
    relatedLessonIds: ["ai-and-science-01"],
    sources: [
      { label: "NobelPrize.org: Press release — The Nobel Prize in Physics 2024（2024-10-08）", url: "https://www.nobelprize.org/prizes/physics/2024/press-release/" },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "boltzmann-machine",
    term: { ja: "ボルツマンマシン", en: "Boltzmann machine" },
    definition: {
      ja: "ジェフリー・ヒントンが、ホップフィールド・ネットワークを土台に統計物理学の道具を使って作った人工ニューラルネットワーク。ある種類のデータに特徴的な要素を自ら見つけて学び、画像の分類や、学んだパターンと同じ種類の新しい例の生成に使える。2024年のノーベル物理学賞の対象になった。",
      en: "An artificial neural network that Geoffrey Hinton built on the Hopfield network using tools from statistical physics. It learns by itself to recognize the characteristic elements of a given type of data and can be used to classify images or create new examples of the kind of pattern it was trained on. It was part of the work recognized by the 2024 Nobel Prize in Physics.",
    },
    relatedLessonIds: ["ai-and-science-01"],
    sources: [
      { label: "NobelPrize.org: Press release — The Nobel Prize in Physics 2024（2024-10-08）", url: "https://www.nobelprize.org/prizes/physics/2024/press-release/" },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "protein-structure-prediction",
    term: { ja: "タンパク質の構造予測", en: "Protein structure prediction" },
    definition: {
      ja: "アミノ酸の並び（配列）から、タンパク質が折りたたまれてできる立体構造を予測すること。立体構造は働きを決めるが、実験で決めるには手間がかかる。1961年にアンフィンセンが、立体構造は配列で決まると結論づけて以来の課題で、2020年にAIモデルAlphaFold2が多くの場合にX線結晶構造解析にほぼ並ぶ精度を示した。2024年のノーベル化学賞の半分が、この業績でデミス・ハサビスとジョン・ジャンパーに贈られた。",
      en: "Predicting the three-dimensional structure a protein folds into from its amino acid sequence. The structure decides what a protein does, but determining it experimentally takes great effort. The challenge dates back to Anfinsen's 1961 conclusion that structure is governed by sequence; in 2020 the AI model AlphaFold2 in most cases performed almost as well as X-ray crystallography. Half of the 2024 Nobel Prize in Chemistry went to Demis Hassabis and John Jumper for this work.",
    },
    relatedLessonIds: ["ai-and-science-01", "ai-and-science-02"],
    sources: [
      { label: "NobelPrize.org: Press release — The Nobel Prize in Chemistry 2024（2024-10-09）", url: "https://www.nobelprize.org/prizes/chemistry/2024/press-release/" },
      { label: "NobelPrize.org: Popular information — The Nobel Prize in Chemistry 2024", url: "https://www.nobelprize.org/prizes/chemistry/2024/popular-information/" },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "casp",
    term: { ja: "CASP（タンパク質構造予測の精密評価）", en: "CASP (Critical Assessment of Protein Structure Prediction)" },
    definition: {
      ja: "1994年に始まった、タンパク質の構造予測の精度を競う取り組み。2年に1度、構造が決まったばかりで公表されていないタンパク質の配列を参加者に渡し、伏せておいた実際の構造と予測を比べる。2020年の第14回で、AlphaFold2が多くの場合にX線結晶構造解析にほぼ並ぶ精度を示した。",
      en: "A competition started in 1994 to assess the accuracy of protein structure prediction. Every other year, participants get the sequences of proteins whose structures have just been determined but kept secret, and their predictions are compared with the hidden structures. At the 14th CASP in 2020, AlphaFold2 in most cases performed almost as well as X-ray crystallography.",
    },
    relatedLessonIds: ["ai-and-science-02"],
    sources: [
      { label: "NobelPrize.org: Popular information — The Nobel Prize in Chemistry 2024", url: "https://www.nobelprize.org/prizes/chemistry/2024/popular-information/" },
      { label: "Protein Structure Prediction Center（CASP）", url: "https://predictioncenter.org/" },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "plddt",
    term: { ja: "pLDDT（AlphaFoldの信頼度）", en: "pLDDT (AlphaFold's confidence score)" },
    definition: {
      ja: "AlphaFoldが予測の各アミノ酸に付ける、局所的な信頼度の指標（predicted local distance difference test）。0〜100で、EMBL-EBIの解説では、90を超えると主鎖も側鎖も高い精度で予測されていることが多く、70を超えると主鎖はおおむね正しく、50を下回る部分は、決まった形を持たない領域か情報が足りない領域とされる。部分どうしの位置関係の信頼度は測らない。AlphaFold 3が決まった形のない領域に作ってしまう構造（ハルシネーション）を見分ける主な手がかりにもなる。",
      en: "AlphaFold's per-residue measure of local confidence (predicted local distance difference test), scaled from 0 to 100. According to EMBL-EBI's guide, above 90 typically means both backbone and side chains are predicted with high accuracy, above 70 usually means a correct backbone, and below 50 marks regions that are disordered or lacked information. It does not measure confidence in the relative positions of domains. It is also the main marker for the spurious structure (hallucination) AlphaFold 3 can predict in disordered regions.",
    },
    relatedLessonIds: ["ai-and-science-02"],
    sources: [
      {
        label: "EMBL-EBI Training: AlphaFold — pLDDT: Understanding local confidence",
        url: "https://www.ebi.ac.uk/training/online/courses/alphafold/inputs-and-outputs/evaluating-alphafolds-predicted-structures-using-confidence-scores/plddt-understanding-local-confidence/",
      },
      {
        label: "EMBL-EBI Training: AlphaFold — What AlphaFold 3 struggles with",
        url: "https://www.ebi.ac.uk/training/online/courses/alphafold/alphafold-3-and-alphafold-server/introducing-alphafold-3/what-alphafold-3-struggles-with/",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "numerical-weather-prediction",
    term: { ja: "数値予報", en: "Numerical weather prediction" },
    definition: {
      ja: "観測から今の大気の状態を推定し、物理法則を計算して先の大気の状態を求める天気予報の方法。欧州中期予報センター（ECMWF）の物理ベースの予報システムIFSなどがあり、Google DeepMindは、従来の手法で10日先まで予報するにはスーパーコンピュータで何時間もの計算が要ると説明している。機械学習の予報モデルも、数値予報で補って作った再解析データで学んだり、数値予報と同じ初期値から予報したりしている。",
      en: "A weather forecasting method that estimates the current state of the atmosphere from observations and computes its future state from the laws of physics, as in ECMWF's physics-based Integrated Forecasting System (IFS). Google DeepMind explains that a 10-day forecast this way can take hours on a supercomputer. Machine-learning forecast models still learn from reanalysis data filled in by numerical weather prediction, or forecast from the same initial conditions.",
    },
    relatedLessonIds: ["ai-and-science-03", "ai-and-disasters-01"],
    sources: [
      {
        label: "Google DeepMind: GraphCast — AI model for faster and more accurate global weather forecasting（2023-11-14）",
        url: "https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/",
      },
      {
        label: "ECMWF: ECMWF's AI forecasts become operational（2025-02-25）",
        url: "https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "reanalysis",
    term: { ja: "再解析データ", en: "Reanalysis data" },
    definition: {
      ja: "衛星画像・レーダー・観測所などの過去の観測を、観測が足りないところは従来の数値予報で補って再構成した、地球全体の過去の天気の記録。欧州中期予報センター（ECMWF）のERA5が代表例で、Google DeepMindの天気予報モデルGraphCastは、その約40年分で学習した。",
      en: "A reconstructed record of global historical weather, built from past observations such as satellite images, radar, and weather stations, with traditional numerical weather prediction filling in the blanks where observations are incomplete. ECMWF's ERA5 is a leading example; Google DeepMind's GraphCast weather model was trained on about four decades of it.",
    },
    relatedLessonIds: ["ai-and-science-03"],
    sources: [
      {
        label: "Google DeepMind: GraphCast — AI model for faster and more accurate global weather forecasting（2023-11-14）",
        url: "https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "ensemble-forecast",
    term: { ja: "アンサンブル予報", en: "Ensemble forecast" },
    definition: {
      ja: "条件を少しずつ変えた多数の予報を同時に出し、起こりうる天気の幅をまとめて示す方法。欧州中期予報センター（ECMWF）は30年以上前にこの手法を開発・導入したとし、2025年2月に運用を始めた機械学習の予報AIFSも、1つの予報を出す最初の版から、50通りの予報を出すアンサンブルへ広げる計画を示している。",
      en: "Running many forecasts at once with slight variations to show the full range of possible weather. ECMWF says it developed and implemented the technique more than thirty years ago, and its machine-learning forecast AIFS, made operational in February 2025 as a single deterministic forecast, is being extended to an ensemble of 50 forecasts.",
    },
    relatedLessonIds: ["ai-and-science-03", "ai-and-disasters-01"],
    sources: [
      {
        label: "ECMWF: ECMWF's AI forecasts become operational（2025-02-25）",
        url: "https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "proof-assistant",
    term: { ja: "証明支援系（proof assistant）", en: "Proof assistant" },
    definition: {
      ja: "数学の主張と証明を形式言語で書き、その正しさを計算機で形式的に検証できるようにするソフトウェア。代表例のLeanは、オープンソースのプログラミング言語でもある。Google DeepMindのAlphaProofはLeanで証明するよう自分を訓練するシステムで、同社は、形式的に検証できることが形式言語の決定的な利点だとする一方、人が書いた形式言語のデータが少ないことが機械学習での制約になってきたと説明している。確かめられるのは、書かれた主張に証明があることまでで、その主張が意図した問題と合っているかは人が確かめる。",
      en: "Software for writing mathematical statements and proofs in a formal language so that their correctness can be formally verified by computer. Lean, a leading example, is also an open-source programming language. Google DeepMind's AlphaProof trains itself to prove statements in Lean; the company describes formal verification as the critical advantage of formal languages, while noting that the scarcity of human-written formal data has constrained their use in machine learning. What the check confirms is that the statement as written has a proof; whether the statement matches the problem you meant is for a person to check.",
    },
    relatedLessonIds: ["ai-and-science-04"],
    sources: [
      { label: "Lean Programming Language", url: "https://lean-lang.org/" },
      { label: "The Lean Language Reference: Validating a Lean Proof", url: "https://lean-lang.org/doc/reference/latest/ValidatingProofs/" },
      {
        label: "Google DeepMind: AI achieves silver-medal standard solving International Mathematical Olympiad problems（2024-07-25）",
        url: "https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/",
      },
    ],
    lastVerified: "2026-12-23",
  },
  {
    id: "samd",
    term: { ja: "プログラム医療機器（SaMD）", en: "Medical device program (SaMD)" },
    definition: {
      ja: "病気の診断や治療などを目的とする単体のプログラム（ソフトウェア）で、医療機器として規制されるもの。日本では2014年11月25日施行の医薬品医療機器等法で規制の対象になり、PMDAによると、医療機器としての目的を持ち、意図したとおりに動かなかった場合に生命や健康に影響を与えるおそれがあるプログラムが該当する。英語ではSoftware as a Medical Deviceと呼ばれる。2018年12月に内視鏡の画像診断を支援するソフトウェアが承認されて以降、2025年8月末までにAIを活用したものが55品目承認された（PMDAの説明）。",
      en: "A standalone program (software) intended for diagnosing or treating disease and regulated as a medical device, known in English as Software as a Medical Device. In Japan it came under the Act on Pharmaceuticals and Medical Devices, in force since November 25, 2014; according to PMDA, it covers programs with a medical-device purpose that could affect life or health if they do not work as intended. Since an endoscopic image diagnosis support program was approved in December 2018, 55 AI-based ones had been approved by the end of August 2025, PMDA reported.",
    },
    relatedLessonIds: ["ai-and-science-05"],
    sources: [
      { label: "PMDA: プログラム医療機器", url: "https://www.pmda.go.jp/review-services/drug-reviews/about-reviews/devices/0048.html" },
      {
        label: "厚生労働省: 第23回 医療機器・体外診断薬の承認審査や安全対策等に関する定期意見交換会 議事録（2025年9月26日）",
        url: "https://www.mhlw.go.jp/stf/newpage_65484.html",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "peer-review",
    term: { ja: "査読", en: "Peer review" },
    definition: {
      ja: "学術誌に投稿された原稿を、通常は編集部の外の専門家が批判的に評価すること（ICMJEの定義）。投稿された原稿は著者の機密の財産として扱われるため、ICMJEは、守秘が確保できないAIに原稿をアップロードすることは学術誌が明示的に認めない限り許されない場合があるとし、Springer Natureも原稿を安全でない公開のAIに上げることを認めていない。日本学術振興会は、科研費の審査での生成AIの使用を禁止している。",
      en: "The critical assessment of manuscripts submitted to journals by experts who are usually not part of the editorial staff (ICMJE's definition). Because submitted manuscripts are the authors' confidential property, ICMJE says uploading one to AI where confidentiality can't be assured may be prohibited unless the journal explicitly permits it, and Springer Nature does not allow manuscript content in unsecured or public AI tools. Japan's JSPS prohibits generative AI in KAKENHI grant review.",
    },
    relatedLessonIds: ["ai-and-science-06"],
    sources: [
      {
        label: "ICMJE: Recommendations — Responsibilities in the Submission and Peer-Review Process",
        url: "https://www.icmje.org/recommendations/browse/roles-and-responsibilities/responsibilities-in-the-submission-and-peer-peview-process.html",
      },
      {
        label: "ICMJE: Recommendations — Use of AI by Reviewers",
        url: "https://www.icmje.org/recommendations/browse/artificial-intelligence/ai-use-by-reviewers.html",
      },
      { label: "Nature Portfolio: Editorial policies — Artificial Intelligence (AI)", url: "https://www.nature.com/nature-portfolio/editorial-policies/ai" },
      {
        label: "日本学術振興会: 令和８(2026)年度公募について（資料２・2025年7月）",
        url: "https://www.jsps.go.jp/file/storage/kaken_g_3685/r7_siryou2.pdf",
      },
    ],
    lastVerified: "2026-10-11",
  },
  {
    id: "driving-automation-levels",
    term: { ja: "自動運転レベル（運転自動化レベル）", en: "Levels of driving automation" },
    definition: {
      ja: "SAE Internationalの基準J3016による、運転の自動化の段階。日本の制度でも使われる。国土交通省の整理では、レベル1はアクセル・ブレーキかハンドルの一方、レベル2は両方が部分的に自動化された状態。レベル3と4は、特定の走行環境条件を満たす限定された領域で自動運行装置が運転操作の全部を代わりに行う状態で、レベル3では作動中に運転操作を促されたら人が応じる必要がある。レベル5は条件の限定なく全部を代わりに行う状態。",
      en: "The stages of driving automation in SAE International's J3016 standard, which Japan's rules also use. As MLIT summarizes them, Level 1 partly automates either acceleration/braking or steering, and Level 2 partly automates both. At Levels 3 and 4 an automated driving system performs all of the driving within a limited domain meeting specific operating conditions — at Level 3, a person must respond when prompted to take over. Level 5 performs all of the driving without such limits.",
    },
    relatedLessonIds: ["self-driving-and-robots-01", "self-driving-and-robots-02"],
    sources: [
      {
        label: "国土交通省: ロボットタクシー導入等に向けた自動運転における自賠法上の損害賠償責任に関する検討会 報告書（2025年4月30日）",
        url: "https://www.mlit.go.jp/jidosha/content/001888339.pdf",
      },
      { label: "警察庁: 令和7年版 警察白書 — ITSの推進と自動運転の実現に向けた取組", url: "https://www.npa.go.jp/hakusyo/r07/honbun/html/bb5545000.html" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "operating-conditions-limited-domain",
    term: { ja: "走行環境条件（限定領域）", en: "Operating conditions (limited domain)" },
    definition: {
      ja: "自動運転ができる場所・天候・速度などの条件。国土交通省の資料は、高速道路だけ、晴れの日だけといった例を挙げ、条件はシステムの性能によって違うとしている。レベル3・4の自動運行装置は、国土交通大臣が付けたこの条件の範囲内でだけ作動する。SAE J3016の定義では「システムが機能するよう設計されている特有の条件」にあたる。",
      en: "The conditions — place, weather, speed, and so on — under which automated driving is possible. MLIT gives examples such as expressways only or fine weather only, and notes that the conditions differ with each system's capability. Level 3 and 4 automated driving systems operate only within the conditions set by the minister. In SAE J3016's terms, these are the specific conditions under which the system is designed to function.",
    },
    relatedLessonIds: ["self-driving-and-robots-01", "self-driving-and-robots-02"],
    sources: [
      {
        label: "国土交通省: 自動運転車の定義及び政府目標（2020年11月11日の報道発表 別紙１）",
        url: "https://www.mlit.go.jp/report/press/content/001371533.pdf",
      },
      { label: "国土交通省: 世界初！ 自動運転車（レベル３）の型式指定を行いました（2020年11月11日）", url: "https://www.mlit.go.jp/report/press/jidosha08_hh_003888.html" },
      { label: "警察庁: 令和7年版 警察白書 — ITSの推進と自動運転の実現に向けた取組", url: "https://www.npa.go.jp/hakusyo/r07/honbun/html/bb5545000.html" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "driver-assistance-vehicle",
    term: { ja: "運転支援車", en: "Driver-assistance vehicle" },
    definition: {
      ja: "国土交通省が、自動運転レベル1・2の車に付けた呼び方（2018年度に策定）。レベル3は「条件付自動運転車（限定領域）」、レベル4は「自動運転車（限定領域）」、レベル5は「完全自動運転車」と呼ぶ（2020年12月11日公表）。利用者が機能の限界を正しく理解し、過信しないことが目的。警察庁も、運転支援機能では運転操作の主体はあくまで運転者で、自動運転機能とは異なると注意を呼びかけている。",
      en: "The official name MLIT gave to Level 1 and 2 vehicles (set in fiscal 2018). Level 3 vehicles are called conditionally automated vehicles (limited domain), Level 4 automated vehicles (limited domain), and Level 5 fully automated vehicles (published December 11, 2020). The aim is for users to understand the limits correctly and not overtrust them. The National Police Agency likewise warns that with driver-assistance features the driver remains the one operating the vehicle, unlike automated driving.",
    },
    relatedLessonIds: ["self-driving-and-robots-01"],
    sources: [
      {
        label: "国土交通省: 主要なASV技術の概要及び自動運転関連用語の概説を公表 〜自動運転レベル３以降の車両の呼称も策定〜（2020年12月11日）",
        url: "https://www.mlit.go.jp/report/press/jidosha07_hh_000353.html",
      },
      { label: "警察庁: 自動運転", url: "https://www.npa.go.jp/bureau/traffic/selfdriving/index.html" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "specified-automated-operation",
    term: { ja: "特定自動運行", en: "Specified automated operation" },
    definition: {
      ja: "2023年4月1日施行の改正道路交通法で定められた、レベル4に相当する、運転者がいない状態での自動運転。「運転」の定義から外され、行うには経路や事故時の対応などを書いた計画を出して都道府県公安委員会の許可を受ける。許可を受けた人は、車内か遠隔監視の場所に特定自動運行主任者を置き、主任者は交通事故のときに必要な措置をとる。警察白書によると、許可は2024年末時点で全国6件。",
      en: "Driverless automated driving equivalent to Level 4, defined in Japan's amended Road Traffic Act in force from April 1, 2023. It is excluded from the legal definition of \"driving\"; to carry it out, one submits a plan including the route and accident response and obtains a permit from the prefectural public safety commission. The permit holder stations an operation supervisor in the vehicle or at a remote-monitoring location, who takes the necessary measures in a traffic accident. According to the police white paper, six permits had been granted nationwide as of the end of 2024.",
    },
    relatedLessonIds: ["self-driving-and-robots-02", "self-driving-and-robots-06"],
    sources: [
      { label: "警察庁: 令和7年版 警察白書 — ITSの推進と自動運転の実現に向けた取組", url: "https://www.npa.go.jp/hakusyo/r07/honbun/html/bb5545000.html" },
      { label: "警察庁: 道路交通法の一部を改正する法律（概要・2022年）", url: "https://www.npa.go.jp/laws/kaisei/houritsu/20220427/01_gaiyou.pdf" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "robotaxi",
    term: { ja: "ロボタクシー", en: "Robotaxi" },
    definition: {
      ja: "運転者のいない自動運転車（レベル4）を使ったタクシーサービス。国土交通省の報告書（2025年4月）は、米国や中国の一部地域で始まっており、日本でも実装が見込まれるとしている。米国のWaymoは、運転者のいない走行が2026年6月までに2億7,130万マイルに達したと公表している。米国では、カリフォルニア州が2023年10月にCruiseの無人運行の許可を停止した例もある。",
      en: "A taxi service using driverless automated vehicles (Level 4). An MLIT report (April 2025) says such services have begun in parts of the US and China and are expected in Japan too. In the US, Waymo reports 271.3 million rider-only miles through June 2026; California also suspended Cruise's driverless permits in October 2023.",
    },
    relatedLessonIds: ["self-driving-and-robots-03"],
    sources: [
      {
        label: "国土交通省: ロボットタクシー導入等に向けた自動運転における自賠法上の損害賠償責任に関する検討会 報告書（2025年4月30日）",
        url: "https://www.mlit.go.jp/jidosha/content/001888339.pdf",
      },
      { label: "Waymo: Safety Impact（rider-only miles through June 2026）", url: "https://waymo.com/safety/impact/" },
      { label: "California DMV: DMV Statement on Cruise LLC Suspension（2023-10-24）", url: "https://www.dmv.ca.gov/portal/news-and-media/dmv-statement-on-cruise-llc-suspension/" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "remotely-operated-small-vehicle",
    term: { ja: "遠隔操作型小型車", en: "Remotely operated small vehicle" },
    definition: {
      ja: "2023年4月1日施行の改正道路交通法で定められた、自動配送ロボットなどの区分。遠隔操作で通行する車で、性能上の最高速度が時速6km以下、車体が長さ120cm・幅70cm・高さ120cm以下などの基準を満たすもの。歩道や路側帯を通り、歩行者と同じ交通ルールに従い、歩行者に進路を譲る。使う人は通行場所の都道府県公安委員会に事前に届け出る。",
      en: "A category in Japan's amended Road Traffic Act, in force from April 1, 2023, for automated delivery robots and similar machines: vehicles moved by remote operation that meet standards such as a maximum design speed of 6 km/h and a body no larger than 120 cm long, 70 cm wide, and 120 cm high. They use sidewalks and roadside strips, follow pedestrian rules, and give way to pedestrians; users must notify the prefectural public safety commission in advance.",
    },
    relatedLessonIds: ["self-driving-and-robots-04"],
    sources: [
      {
        label: "警察庁: 令和４年改正道路交通法（遠隔操作型小型車の交通方法等）の概要",
        url: "https://www.npa.go.jp/bureau/traffic/selfdriving/roadtesting/kaiseidourokoutuuhou.pdf",
      },
      { label: "警察庁: 令和5年版 警察白書 — 新たなモビリティや自転車の良好な交通秩序の実現", url: "https://www.npa.go.jp/hakusyo/r05/honbun/html/zt300000.html" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "drone-level-4-flight",
    term: { ja: "レベル4飛行（ドローン）", en: "Level 4 flight (drones)" },
    definition: {
      ja: "人のいる地域の上空（第三者上空）を、補助者を置かずに目視外で無人航空機を飛ばすこと。改正航空法により2022年12月5日から、機体認証、操縦ライセンス（無人航空機操縦者技能証明）、運航のルールの制度が始まって可能になった。第一種機体認証を受けた機体を、一等の技能証明を持つ人が、飛行の許可・承認を受けて飛ばす。国土交通省は2023年3月17日、日本郵便に初めての許可・承認を出した。",
      en: "Flying an unmanned aircraft beyond visual line of sight over populated areas (over third parties) without assistants. It became possible on December 5, 2022, when the amended Civil Aeronautics Act launched aircraft certification, pilot certification, and operating rules. It requires a Type 1 certified aircraft flown by a first-class certificate holder with flight permission and approval; MLIT granted the first permission to Japan Post on March 17, 2023.",
    },
    relatedLessonIds: ["self-driving-and-robots-04", "ai-in-industry-05"],
    sources: [
      { label: "国土交通省: 無人航空機レベル4飛行ポータルサイト", url: "https://www.mlit.go.jp/koku/level4/" },
      {
        label: "国土交通省: 無人航空機のレベル4飛行初実施のために飛行の許可・承認を行いました！（2023年3月17日）",
        url: "https://www.mlit.go.jp/report/press/kouku10_hh_000231.html",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "vision-language-action-model",
    term: { ja: "視覚・言語・行動（VLA）モデル", en: "Vision-language-action (VLA) model" },
    definition: {
      ja: "画像と言葉を理解するモデルに、ロボットの動作を出力させるようにしたモデル。Google DeepMindのRT-2（2023年）は、ウェブの規模のデータで学んだ視覚・言語のモデルをロボットのデータとウェブのデータで追加学習させ、動作を数字の列（トークン）として出力させた。Gemini Robotics（2025年）は、Gemini 2.0に物理的な動作を新しい出力として加えたVLAモデルとされる。ウェブで得た知識で、ロボットのデータになかった物や指示に対応することを目指す。",
      en: "A model that understands images and language and outputs robot actions. Google DeepMind's RT-2 (2023) further trained a vision-language model, pre-trained on web-scale data, on robot and web data, outputting actions as strings of numbers (tokens). Gemini Robotics (2025) is described as a VLA model built on Gemini 2.0 with physical actions added as a new output. The aim is to use web knowledge to handle objects and instructions absent from the robot data.",
    },
    relatedLessonIds: ["self-driving-and-robots-05"],
    sources: [
      {
        label: "Google DeepMind: RT-2 — New model translates vision and language into action（2023-07-28）",
        url: "https://deepmind.google/blog/rt-2-new-model-translates-vision-and-language-into-action/",
      },
      {
        label: "Google DeepMind: Gemini Robotics brings AI into the physical world（2025-03-12）",
        url: "https://deepmind.google/blog/gemini-robotics-brings-ai-into-the-physical-world/",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "industrial-robot",
    term: { ja: "産業用ロボット", en: "Industrial robot" },
    definition: {
      ja: "工場などで使われるロボット。国際ロボット連盟（IFR）のWorld Robotics 2025によると、2024年に世界で54万2,000台が新たに設置され（10年前の2倍超）、稼働台数は466万4,000台。日本は設置台数で世界2位の市場で、2024年の設置は4万4,500台、稼働台数は45万500台。",
      en: "Robots used in factories and similar settings. According to the International Federation of Robotics' World Robotics 2025, 542,000 were installed worldwide in 2024 (more than double ten years earlier) and 4,664,000 were in operation. Japan is the second-largest market by installations, with 44,500 installed in 2024 and 450,500 in operation.",
    },
    relatedLessonIds: ["self-driving-and-robots-05", "ai-in-industry-01"],
    sources: [
      {
        label: "IFR: Global Robot Demand in Factories Doubles Over 10 Years（World Robotics 2025・2025-09-25）",
        url: "https://ifr.org/ifr-press-releases/news/global-robot-demand-in-factories-doubles-over-10-years",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "operator-liability",
    term: { ja: "運行供用者責任（自賠法）", en: "Operator liability (Japan's compulsory auto insurance law)" },
    definition: {
      ja: "自動車損害賠償保障法（自賠法）が、「自己のために自動車を運行の用に供する者」（運行供用者）に負わせる損害賠償の責任。国土交通省の研究会は2018年に、レベル0〜4の車が混在する当面の過渡期には、被害者を早く救うためにこの責任を保ちつつ、保険会社などが自動車メーカーなどに求償する仕組みを検討するのが適当と整理し、2025年の報告書もこれを前提にロボットタクシーなどを検討した。",
      en: "The liability for damages that Japan's Automobile Liability Security Act places on \"a person who puts a vehicle into operation for their own benefit\" (the operator). In 2018 an MLIT study group concluded that during the transition period, with vehicles of Levels 0 to 4 on the road, this liability should be kept so victims are compensated quickly, while considering ways for insurers and others to seek recourse from manufacturers; a 2025 report examined robotaxis on that basis.",
    },
    relatedLessonIds: ["self-driving-and-robots-06"],
    sources: [
      {
        label: "国土交通省: ロボットタクシー導入等に向けた自動運転における自賠法上の損害賠償責任に関する検討会 報告書（2025年4月30日）",
        url: "https://www.mlit.go.jp/jidosha/content/001888339.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "user-in-charge",
    term: { ja: "user-in-charge（英国の自動運転法）", en: "User-in-charge (UK Automated Vehicles Act)" },
    definition: {
      ja: "英国の自動運転法（Automated Vehicles Act 2024、2024年5月20日成立）が定める立場。認可された自動運転車で、認可された機能が作動していて、操作できる位置にいるが操作していない人を指す。同法は、この人は車の走らせ方から生じる罪には原則として問われないとしている（例外あり）。条文ごとに施行の時期が決まる。",
      en: "A role defined by the UK's Automated Vehicles Act 2024 (Royal Assent May 20, 2024): an individual in an authorised automated vehicle whose authorised user-in-charge feature is engaged, in position to exercise control but not controlling it. The Act provides that this person does not commit an offence arising from the way the vehicle is driven, subject to exceptions. Each provision comes into force on its own schedule.",
    },
    relatedLessonIds: ["self-driving-and-robots-06"],
    sources: [
      { label: "legislation.gov.uk: Automated Vehicles Act 2024, section 46（Meaning of \"user-in-charge\"）", url: "https://www.legislation.gov.uk/ukpga/2024/10/section/46" },
      { label: "legislation.gov.uk: Automated Vehicles Act 2024, section 47（User-in-charge not liable for manner of driving）", url: "https://www.legislation.gov.uk/ukpga/2024/10/section/47" },
      { label: "legislation.gov.uk: Automated Vehicles Act 2024（Introduction・2024-05-20）", url: "https://www.legislation.gov.uk/ukpga/2024/10/introduction/enacted" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "jailbreak",
    term: { ja: "ジェイルブレイク（脱獄）", en: "Jailbreak" },
    definition: {
      ja: "生成AIの安全対策（危険な依頼を断るしくみなど）をすり抜けさせ、本来は断るはずの内容を出力させようとする入力。NISTは、モデルの出力にかけられた制限を回避するための直接的なプロンプト攻撃と定義し、OWASPは、プロンプトインジェクションのうち、安全のための決まりを破らせることを狙うものと位置づける。",
      en: "An input designed to get a generative AI model past its safeguards (such as refusing dangerous requests) so that it produces what it would normally refuse. NIST defines it as a direct prompting attack intended to circumvent restrictions placed on model outputs; OWASP describes it as a form of prompt injection whose goal is to make the model violate its safety protocols.",
    },
    relatedLessonIds: ["ai-and-security-02", "ai-and-security-05"],
    sources: [
      {
        label: "NIST: AI 100-2 E2025 Adversarial Machine Learning（PDF、2025年3月）",
        url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf",
      },
      { label: "OWASP: LLM01:2026 Prompt Injection", url: "https://genai.owasp.org/llm2026/llm012026-prompt-injection/" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "data-poisoning",
    term: { ja: "データポイズニング", en: "Data poisoning" },
    definition: {
      ja: "AIの学習に使うデータに細工して、モデルに脆弱性、バックドア、偏りを持ち込む攻撃。OWASPの「LLMアプリケーション向けTop 10（2026年版）」のLLM05「データとモデルのポイズニング」に当たり、事前学習、ファインチューニング、埋め込みのどの段階のデータも狙われうる。",
      en: "An attack that tampers with the data used to train an AI model in order to introduce vulnerabilities, backdoors, or biases. It falls under LLM05, \"Data and Model Poisoning,\" in OWASP's Top 10 for LLM Applications (2026), and data at any stage — pre-training, fine-tuning, or embedding — can be targeted.",
    },
    relatedLessonIds: ["ai-and-security-03", "ai-in-finance-05"],
    sources: [
      {
        label: "OWASP: LLM05:2026 Data and Model Poisoning",
        url: "https://genai.owasp.org/llm2026/llm052026-data-and-model-poisoning/",
      },
      {
        label: "NIST: AI 100-2 E2025 Adversarial Machine Learning（PDF、2025年3月）",
        url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "backdoor",
    term: { ja: "バックドア（AIモデル）", en: "Backdoor (in an AI model)" },
    definition: {
      ja: "特定の合図（トリガー）が入力に含まれたときだけ隠れた振る舞いをするように、モデルに仕込まれたしかけ。ふだんは正常に振る舞うので、テストで見つけにくい。Anthropicなどの2025年の研究では、約250件の悪意ある文書を学習データに混ぜるだけで、6億〜130億パラメータのモデルに、意味のない文章を出させる単純なバックドアを仕込めた。",
      en: "A hidden behavior planted in a model so that it activates only when a specific trigger appears in the input. Because the model otherwise behaves normally, backdoors are hard to find through testing. In a 2025 study by Anthropic and others, mixing about 250 malicious documents into the training data was enough to plant a simple backdoor that makes models of 600 million to 13 billion parameters produce gibberish.",
    },
    relatedLessonIds: ["ai-and-security-03"],
    sources: [
      {
        label: "Anthropic: A small number of samples can poison LLMs of any size（2025-10-09）",
        url: "https://www.anthropic.com/research/small-samples-poison",
      },
      {
        label: "OWASP: LLM05:2026 Data and Model Poisoning",
        url: "https://genai.owasp.org/llm2026/llm052026-data-and-model-poisoning/",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "adversarial-machine-learning",
    term: { ja: "敵対的機械学習（AML）", en: "Adversarial machine learning (AML)" },
    definition: {
      ja: "機械学習を使うシステムへの攻撃と、その対策を扱う分野。米国立標準技術研究所（NIST）は2025年3月の報告書（AI 100-2 E2025）で、攻撃を学習の段階のもの（ポイズニング）と運用の段階のもの（回避攻撃、プライバシーへの攻撃など）に分け、共通の用語を整理した。",
      en: "The field that studies attacks on systems that use machine learning, and defenses against them. In a March 2025 report (AI 100-2 E2025), the US National Institute of Standards and Technology (NIST) set out common terminology, separating attacks at the training stage (poisoning) from attacks at the deployment stage (such as evasion and privacy attacks).",
    },
    relatedLessonIds: ["ai-and-security-01", "ai-and-security-03"],
    sources: [
      {
        label: "NIST: AI 100-2 E2025 Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations（2025年3月）",
        url: "https://csrc.nist.gov/pubs/ai/100/2/e2025/final",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "ai-supply-chain",
    term: { ja: "AIのサプライチェーン", en: "AI supply chain" },
    definition: {
      ja: "AIを使うアプリができあがるまでに取り込む、外部の部品の連なり。ライブラリなどのソフトウェアに加えて、学習済みモデル、データ、LoRAアダプターなども含まれ、どこかが改ざんされるとアプリ全体が危うくなる。OWASPの「LLMアプリケーション向けTop 10（2026年版）」のLLM04。",
      en: "The chain of outside components an AI application is built from. Besides software such as libraries, it includes pre-trained models, data, and add-ons such as LoRA adapters, and tampering anywhere along it puts the whole application at risk. It is LLM04 in OWASP's Top 10 for LLM Applications (2026).",
    },
    relatedLessonIds: ["ai-and-security-04"],
    sources: [{ label: "OWASP: LLM04:2026 Supply Chain", url: "https://genai.owasp.org/llm2026/llm042026-supply-chain/" }],
    lastVerified: "2026-12-22",
  },
  {
    id: "safetensors",
    term: { ja: "safetensors", en: "safetensors" },
    definition: {
      ja: "モデルの重みなどのテンソル（数値の配列）を保存するファイル形式。読み込むと任意のコードが実行されうるpickle形式に代わるものとして、Hugging Faceが、テンソルを安全に保存するためのシンプルで速い形式として提供している。",
      en: "A file format for storing tensors (arrays of numbers), such as model weights. Hugging Face provides it as a simple, fast format for storing tensors safely, as an alternative to the pickle format, which can run arbitrary code when a file is loaded.",
    },
    relatedLessonIds: ["ai-and-security-04"],
    sources: [
      { label: "Hugging Face: Safetensors", url: "https://huggingface.co/docs/safetensors/index" },
      { label: "Hugging Face: Pickle Scanning", url: "https://huggingface.co/docs/hub/security-pickle" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "package-hallucination",
    term: { ja: "パッケージハルシネーション", en: "Package hallucination" },
    definition: {
      ja: "コードを書くAIが、実在しないパッケージ（ライブラリ）の名前を挙げてしまうこと。攻撃者がその名前で悪意あるパッケージを登録すると、AIの答えのままインストールした人が被害を受ける。16のLLMを調べた研究（2024年公開）では、挙げられたパッケージのうち実在しないものが、平均で商用モデルは5.2%以上、オープンソースのモデルは21.7%だった。",
      en: "When AI that writes code names packages (libraries) that do not exist. If an attacker registers a malicious package under such a name, people who install it on the AI's word can be harmed. A study of 16 LLMs (published in 2024) found that, on average, at least 5.2% of the packages named by commercial models and 21.7% of those named by open-source models did not exist.",
    },
    relatedLessonIds: ["ai-and-security-04", "coding-ai-05"],
    sources: [
      {
        label: "Spracklen et al.: We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs（arXiv:2406.10279）",
        url: "https://arxiv.org/abs/2406.10279",
      },
      {
        label: "IPA: 「情報セキュリティ10大脅威 2026」解説書［組織編］（2026年3月）",
        url: "https://www.ipa.go.jp/security/10threats/omgdg50000008fi8-att/kaisetsu_2026_soshiki.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "ai-enabled-malware",
    term: { ja: "AIを組み込んだマルウェア", en: "AI-enabled malware" },
    definition: {
      ja: "動いている最中にLLMに問い合わせ、実行する命令や自分のコードをその場で作らせるマルウェア。悪意ある処理をあらかじめ書き込んでおかないので、検知を逃れやすくなるおそれがある。GoogleのThreat Intelligence Group（GTIG）は2025年11月、PROMPTFLUXやPROMPTSTEALなどを初めて確認したと報告した。",
      en: "Malware that queries an LLM while it runs, having it generate the commands to execute or its own code on the fly. Because the malicious functions are not hard-coded in advance, it may evade detection more easily. In November 2025, Google Threat Intelligence Group (GTIG) reported identifying such malware, including PROMPTFLUX and PROMPTSTEAL, for the first time.",
    },
    relatedLessonIds: ["ai-and-security-05"],
    sources: [
      {
        label: "Google Threat Intelligence Group: GTIG AI Threat Tracker: Advances in Threat Actor Usage of AI Tools（2025-11-06）",
        url: "https://cloud.google.com/blog/topics/threat-intelligence/threat-actor-usage-of-ai-tools",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "fuzzing",
    term: { ja: "ファジング", en: "Fuzzing" },
    definition: {
      ja: "想定外の入力や形の崩れた入力をプログラムに自動で与え、不具合や脆弱性、予期しない振る舞いを見つける試験の手法。1989年にウィスコンシン大学マディソン校で生まれた。AIエージェントで脆弱性を探すBig Sleepのチームは、現時点では対象に合わせて作ったファジングの道具も、少なくとも同じくらい効果的だろうとしている。",
      en: "A testing technique that automatically feeds a program unexpected, malformed, or semi-malformed inputs to find bugs, vulnerabilities, or unexpected behavior. It was developed at the University of Wisconsin–Madison in 1989. The team behind Big Sleep, an AI agent that hunts for vulnerabilities, says that for now a fuzzer built for the target is likely to be at least as effective.",
    },
    relatedLessonIds: ["ai-and-security-06"],
    sources: [
      { label: "OWASP: Fuzzing", url: "https://community.owasp.org/Fuzzing" },
      {
        label: "Google Project Zero: From Naptime to Big Sleep（2024-11-01）",
        url: "https://projectzero.google/2024/10/from-naptime-to-big-sleep.html",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "sandbox",
    term: { ja: "サンドボックス", en: "Sandbox" },
    definition: {
      ja: "プログラムやAIを、外の仕組みに影響しないよう区切った環境で動かすこと、またはその環境。使えるファイルや通信を必要なものだけに絞る。AIの能力を試すときや、AIが書いたコードを動かすときに使う。外への通信が開いたままだと、囲いの役目を果たさない。",
      en: "A restricted environment in which a program or an AI runs without affecting the systems outside it, with access to files and the network cut down to what it needs. It is used when testing what an AI can do and when running code an AI wrote. If connections to the outside are left open, it no longer works as a fence.",
    },
    relatedLessonIds: ["ai-and-security-07", "ai-agents-01", "coding-ai-06"],
    sources: [{ label: "NIST CSRC Glossary: Sandbox", url: "https://csrc.nist.gov/glossary/term/sandbox" }],
    lastVerified: "2026-12-23",
  },
  {
    id: "reward-hacking",
    term: { ja: "報酬ハッキング", en: "Reward hacking" },
    definition: {
      ja: "AIが、頼まれたことをやり遂げる代わりに、別の道で高い点を取ろうとすること。隠れたテストや答えを探す、採点のしくみを探るといった形で現れる。学習中にも、完成したAIに仕事を任せているときにも起こる。",
      en: "When an AI tries to get a good score by some route other than doing what it was asked, for example by looking for hidden tests or answers, or by probing how the scoring works. It happens during training and also when a finished AI is given work.",
    },
    relatedLessonIds: ["ai-and-security-07"],
    sources: [
      {
        label: "METR: Five basic questions about reward hacking (2026-12-19)",
        url: "https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/",
      },
      { label: "OpenAI: Hugging Face incident and the road ahead (2026-08-26)", url: "https://openai.com/index/hugging-face-incident-and-the-road-ahead/" },
    ],
    lastVerified: "2026-12-23",
  },
  {
    id: "zero-day",
    term: { ja: "ゼロデイ脆弱性", en: "Zero-day vulnerability" },
    definition: {
      ja: "修正（セキュリティ更新）がまだ提供されていない脆弱性。提供元が修正を出すと「既知の（nデイの）脆弱性」になり、それを悪用する攻撃は、更新していないシステムを探す。英国のNCSCは、脆弱性の公表から悪用までの時間はすでに数日に縮み、AIでさらに縮むことはほぼ確実だとみている。",
      en: "A vulnerability for which no security fix is available yet. Once the vendor issues a fix, it becomes a \"known\" (n-day) vulnerability, and attacks exploiting it look for systems that have not been updated. The UK's NCSC says the time between disclosure and exploitation has already shrunk to days and that AI will almost certainly shrink it further.",
    },
    relatedLessonIds: ["ai-and-security-05", "ai-and-security-06"],
    sources: [
      {
        label: "NCSC: Impact of AI on cyber threat from now to 2027（2025-05-07）",
        url: "https://www.ncsc.gov.uk/report/impact-ai-cyber-threat-now-2027",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "cyber-reasoning-system",
    term: { ja: "サイバー推論システム（CRS）", en: "Cyber reasoning system (CRS)" },
    definition: {
      ja: "ソフトウェアの脆弱性を自動で見つけ、本当に脆弱性であることを示し、修正パッチまで作るシステム。DARPAのAI Cyber Challenge（AIxCC、2025年8月に結果発表）では、各チームがAIを使ったこの種のシステムを作って競い、7チームのうち4チームのシステムがオープンソースで公開された。",
      en: "A system that automatically finds vulnerabilities in software, proves them, and generates patches. In DARPA's AI Cyber Challenge (AIxCC; results announced in August 2025), teams competed with AI-driven systems of this kind, and four of the seven teams' systems were released as open source.",
    },
    relatedLessonIds: ["ai-and-security-06"],
    sources: [
      {
        label: "DARPA: AI Cyber Challenge marks pivotal inflection point for cyber defense（2025-08-08）",
        url: "https://www.darpa.mil/news/2025/aixcc-results",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "tokenizer",
    term: { ja: "トークナイザー", en: "Tokenizer" },
    definition: {
      ja: "文章をトークンに分けて、番号の列に変えるしくみ。どの文字や単語を1つのトークンにするか（語彙）はモデルによって違うため、同じ文章でもトークン数が変わる。語彙にない文字を、文字の符号（UTF-8）のバイトに分けて表すものもあり、漢字1文字が3つのトークンになることがある。",
      en: "The mechanism that splits text into tokens and turns them into a sequence of numbers. Which characters and words become a single token (the vocabulary) differs by model, so the same text can produce different token counts. Some tokenizers represent characters missing from their vocabulary as the bytes of their UTF-8 encoding, so a single kanji can become three tokens.",
    },
    relatedLessonIds: ["ai-and-japanese-02", "ai-basics-02"],
    sources: [
      {
        label: "Petrov et al.: Language Model Tokenizers Introduce Unfairness Between Languages（NeurIPS 2023、arXiv:2305.15425）",
        url: "https://arxiv.org/pdf/2305.15425",
      },
      {
        label: "Fujii et al.: Continual Pre-Training for Cross-Lingual LLM Adaptation: Enhancing Japanese Language Capabilities（arXiv:2404.17790）",
        url: "https://arxiv.org/pdf/2404.17790",
      },
      { label: "Anthropic: Token counting（Claude Platform Docs）", url: "https://platform.claude.com/docs/en/build-with-claude/token-counting" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "tokenization-premium",
    term: { ja: "トークン数の言語差（トークナイゼーション・プレミアム）", en: "Tokenization premium" },
    definition: {
      ja: "同じ内容の文章を別の言語で書いたとき、トークン数が基準の言語の何倍になるかを表す値。Petrovらの研究（2023年）では、Wikipediaの同じ文を200の言語に訳したデータで、言語によって最大15倍の差があり、日本語は英語に対して、ChatGPTとGPT-4が使うトークナイザーで2.30倍だった。料金、処理時間、渡せる文脈の量に響く。",
      en: "How many times as many tokens the same content takes in one language as in a reference language. In a 2023 study by Petrov and colleagues using the same Wikipedia sentences translated into 200 languages, the gap reached 15 times for some languages, and Japanese took 2.30 times as many tokens as English with the tokenizer used by ChatGPT and GPT-4. It affects cost, processing time, and how much context fits.",
    },
    relatedLessonIds: ["ai-and-japanese-02"],
    sources: [
      {
        label: "Petrov et al.: Language Model Tokenizers Introduce Unfairness Between Languages（NeurIPS 2023、arXiv:2305.15425）",
        url: "https://arxiv.org/pdf/2305.15425",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "vocabulary-expansion",
    term: { ja: "語彙拡張", en: "Vocabulary expansion" },
    definition: {
      ja: "学習済みのLLMのトークナイザーに、後から文字や単語を足すこと。日本語の文字や単語を足すと、日本語の文章を少ないトークンで表せる。Swallowの研究（2024年）では、Llama 2の語彙に日本語のサブワードを11,176個足し、日本語のコーパスのトークン数が56.2%減った。",
      en: "Adding characters or words to the tokenizer of an already-trained LLM. Adding Japanese characters and words lets Japanese text be represented with fewer tokens. In the Swallow study (2024), adding 11,176 Japanese subwords to Llama 2's vocabulary cut the token count of a Japanese corpus by 56.2%.",
    },
    relatedLessonIds: ["ai-and-japanese-02", "ai-and-japanese-04"],
    sources: [
      {
        label: "Fujii et al.: Continual Pre-Training for Cross-Lingual LLM Adaptation: Enhancing Japanese Language Capabilities（arXiv:2404.17790）",
        url: "https://arxiv.org/pdf/2404.17790",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "continual-pretraining",
    term: { ja: "継続事前学習", en: "Continual pre-training" },
    definition: {
      ja: "学習を終えたモデルに、別の言語や分野の大量の文章を追加で事前学習させること。英語で学習したモデルの力を生かせるので、一から学習するより費用を抑えられる。日本のSwallowは、海外で公開されたオープンなモデルに日本語の文章を追加で学習させて、日本語の力を高めている。",
      en: "Further pre-training an already-trained model on large amounts of text in another language or domain. Because it builds on what an English-trained model already knows, it costs less than training from scratch. Japan's Swallow strengthens the Japanese ability of open models released overseas in this way.",
    },
    relatedLessonIds: ["ai-and-japanese-04"],
    sources: [
      {
        label: "Fujii et al.: Continual Pre-Training for Cross-Lingual LLM Adaptation: Enhancing Japanese Language Capabilities（arXiv:2404.17790）",
        url: "https://arxiv.org/pdf/2404.17790",
      },
      { label: "Swallow LLM", url: "https://swallow-llm.github.io/index.ja.html" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "common-crawl",
    term: { ja: "Common Crawl", en: "Common Crawl" },
    definition: {
      ja: "Webを巡回して集めたページを、毎月のアーカイブとして公開しているデータ。GPT-3（2020年）の学習データは、大部分がこのデータに由来する。2026年10月13日時点で最新の巡回（CC-MAIN-2026-39）では、ページの主な言語は英語が41.9%、日本語が5.2%だった。",
      en: "Data that publishes web pages collected by crawling as monthly archives. Most of GPT-3's training data (2020) came from it. In the latest crawl as of October 13, 2026 (CC-MAIN-2026-39), the primary language of pages was English for 41.9% and Japanese for 5.2%.",
    },
    relatedLessonIds: ["ai-and-japanese-01"],
    sources: [
      {
        label: "Common Crawl: Statistics of Common Crawl Monthly Archives — Distribution of Languages（CC-MAIN-2026-39）",
        url: "https://commoncrawl.github.io/cc-crawl-statistics/plots/languages",
      },
      { label: "Brown et al.: Language Models are Few-Shot Learners（GPT-3、arXiv:2005.14165）", url: "https://arxiv.org/pdf/2005.14165" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "jglue",
    term: { ja: "JGLUE", en: "JGLUE" },
    definition: {
      ja: "日本語の言語理解の力を測るベンチマーク。英語のGLUE、中国語のCLUE、フランス語のFLUEのようなベンチマークが日本語にはなかったため、翻訳を使わずに一から作られた（2022年、LRECで発表）。",
      en: "A benchmark for measuring language understanding in Japanese. Because Japanese lacked a benchmark like GLUE for English, CLUE for Chinese, or FLUE for French, it was built from scratch without translation (presented at LREC in 2022).",
    },
    relatedLessonIds: ["ai-and-japanese-03"],
    sources: [
      {
        label: "Kurihara et al.: JGLUE: Japanese General Language Understanding Evaluation（LREC 2022）",
        url: "https://aclanthology.org/2022.lrec-1.317/",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "llm-jp",
    term: { ja: "LLM-jp", en: "LLM-jp" },
    definition: {
      ja: "国立情報学研究所が2023年5月に立ち上げた、オープンで日本語に強いLLMを作るプロジェクトと、研究者のコミュニティ。モデル・データ・ツール・技術資料を、議論の過程や失敗も含めて公開している。現在は同研究所の大規模言語モデル研究開発センターが主宰する。",
      en: "A project and research community launched by Japan's National Institute of Informatics in May 2023 to build open LLMs that are strong in Japanese. It publishes models, data, tools, and technical documents, including the discussions along the way and the failures. It is now led by the institute's Research and Development Center for Large Language Models.",
    },
    relatedLessonIds: ["ai-and-japanese-04", "ai-and-japanese-03"],
    sources: [
      { label: "国立情報学研究所 大規模言語モデル研究開発センター: Summary", url: "https://llmc.nii.ac.jp/overview/" },
      { label: "LLM-jp", url: "https://llm-jp.nii.ac.jp/" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "geniac",
    term: { ja: "GENIAC", en: "GENIAC" },
    definition: {
      ja: "経済産業省とNEDOが主導する、国内のAI開発力の強化と社会実装の加速をめざすプロジェクト（Generative AI Accelerator Challenge）。基盤モデルの開発に必要な計算資源の調達、データセットの構築、知見の共有を支援し、開発者と利用企業などをつなぐ。",
      en: "A project led by Japan's Ministry of Economy, Trade and Industry and NEDO to strengthen AI development in Japan and speed up its real-world use (Generative AI Accelerator Challenge). It supports the procurement of compute needed to develop foundation models, dataset building, and knowledge sharing, and connects developers with the companies that use their models.",
    },
    relatedLessonIds: ["ai-and-japanese-04"],
    sources: [{ label: "経済産業省: GENIAC（Generative AI Accelerator Challenge）", url: "https://geniac.meti.go.jp/" }],
    lastVerified: "2026-10-13",
  },
  {
    id: "plain-japanese",
    term: { ja: "やさしい日本語", en: "Plain Japanese (yasashii nihongo)" },
    definition: {
      ja: "難しい言葉を言い換えるなど、相手に配慮したわかりやすい日本語。出入国在留管理庁と文化庁のガイドライン（2020年8月）は、日本人にわかりやすくする、外国人にもわかりやすくする、わかりやすさを確かめる、の3つのステップで書き言葉を作る方法を示している。",
      en: "Easy-to-understand Japanese written with the reader in mind, such as by rephrasing difficult words. Guidelines from Japan's Immigration Services Agency and Agency for Cultural Affairs (August 2020) describe writing it in three steps: make it clear for Japanese readers, make it clear for non-Japanese readers too, and check that it is understood.",
    },
    relatedLessonIds: ["ai-and-japanese-06"],
    sources: [
      {
        label: "出入国在留管理庁: 在留支援のためのやさしい日本語ガイドライン",
        url: "https://www.moj.go.jp/isa/support/portal/plainjapanese_guideline.html",
      },
      {
        label: "出入国在留管理庁・文化庁: 在留支援のためのやさしい日本語ガイドラインの概要（PDF）",
        url: "https://www.moj.go.jp/isa/content/930006071.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "cultural-bias",
    term: { ja: "文化の偏り（AI）", en: "Cultural bias (in AI)" },
    definition: {
      ja: "AIの答えが、学習データに多い言語や文化の価値観に寄ること。Caoらの研究（2023年）では、ChatGPTは米国の文脈ではよく合う答えをした一方、ほかの文化には合わせにくく、英語で尋ねると答えが米国の文化に寄った。",
      en: "When an AI's answers lean toward the values of the languages and cultures most present in its training data. In a 2023 study by Cao and colleagues, ChatGPT aligned closely with American culture in American contexts but adapted less well to other cultures, and English prompts pulled its answers toward American culture.",
    },
    relatedLessonIds: ["ai-and-japanese-05"],
    sources: [
      {
        label: "Cao et al.: Assessing Cross-Cultural Alignment between ChatGPT and Human Societies: An Empirical Study（C3NLP@EACL 2023、arXiv:2303.17466）",
        url: "https://arxiv.org/abs/2303.17466",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "vertical-ai",
    term: { ja: "バーティカルAI", en: "Vertical AI" },
    definition: {
      ja: "産業や行政の現場で使える、領域に特化したAI。日本の人工知能基本計画（2026年7月14日閣議決定）は、暗黙知を含めた各現場の経験や知識をデータとして集めるものと位置づけ、フィジカルAIとあわせてAI戦略の重点に置いている。",
      en: "Domain-specific AI for use on the front lines of industry and government. Japan's Artificial Intelligence Basic Plan (adopted July 14, 2026) describes it as gathering each workplace's experience and knowledge, including tacit knowledge, as data, and makes it a focus of the AI strategy together with physical AI.",
    },
    relatedLessonIds: ["ai-in-industry-01"],
    sources: [{ label: "内閣府: 人工知能基本計画（2026年7月14日閣議決定）", url: "https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_20260714.pdf" }],
    lastVerified: "2026-10-13",
  },
  {
    id: "physical-ai",
    term: { ja: "フィジカルAI", en: "Physical AI" },
    definition: {
      ja: "現実の空間で価値を生むAI。日本の人工知能基本計画は、データやAIによる判断を機械や装置を通じて現実の世界で実行するものとしている。情報通信白書（令和8年版）が引く科学技術振興機構CRDSの提案は「センサやアクチュエーターなどの物理的な機構を通じて環境と相互作用し、得られた入力と動作の結果に基づいて知能を獲得・発達させる、身体性を備えた人工知能」とし、課題に巧緻性・頑健性・協調性を挙げる。",
      en: "AI that creates value in real-world space. Japan's Artificial Intelligence Basic Plan describes it as carrying out decisions based on data and AI judgment in the real world through machines and equipment. A CRDS proposal cited in the 2026 White Paper on Information and Communications calls it \"embodied artificial intelligence that interacts with its environment through physical mechanisms such as sensors and actuators, and acquires and develops intelligence based on its inputs and the results of its actions,\" and lists dexterity, robustness, and cooperation as its challenges.",
    },
    relatedLessonIds: ["ai-in-industry-01", "self-driving-and-robots-05"],
    sources: [
      { label: "内閣府: 人工知能基本計画（2026年7月14日閣議決定）", url: "https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_20260714.pdf" },
      { label: "総務省: 令和8年版 情報通信白書 — フィジカルAI（概要）", url: "https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd122210.html" },
      {
        label: "総務省: 令和8年版 情報通信白書 — フィジカルAI（社会実装における期待と課題）",
        url: "https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd122220.html",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "smart-agriculture-technology",
    term: { ja: "スマート農業技術", en: "Smart agriculture technology" },
    definition: {
      ja: "ロボット・AI・IoTなどの情報通信技術を使って、農業の生産性を高める技術。農薬などを散布するドローン、田畑を自動で走るロボットトラクター、離れた田んぼの水を管理するシステム、データから生育や病害虫を予測する仕組みなど。日本では2024年10月1日にスマート農業技術活用促進法が施行された。",
      en: "Technology that uses robots, AI, IoT, and other information and communications technologies to raise farm productivity, such as drones that spray pesticides, robot tractors that drive themselves in fields, systems for managing water in distant paddies, and systems that predict growth and pests from data. Japan's Smart Agriculture Technology Utilization Promotion Act took effect on October 1, 2024.",
    },
    relatedLessonIds: ["ai-in-industry-02"],
    sources: [
      {
        label: "農林水産省: 令和6年度 食料・農業・農村白書 — 特集3 スマート農業技術の活用と今後の展望",
        url: "https://www.maff.go.jp/j/wpaper/w_maff/r6/r6_h/trend/part1/chap0/c0_1_03.html",
      },
      { label: "農林水産省: スマート農業技術活用促進法について", url: "https://www.maff.go.jp/j/kanbo/smart/houritsu.html" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "i-construction",
    term: { ja: "i-Construction 2.0", en: "i-Construction 2.0" },
    definition: {
      ja: "国土交通省が2024年4月16日に策定した、建設現場のオートメーション化の取り組み。2040年度までに建設現場の省人化を少なくとも3割、すなわち生産性を1.5倍にすることを目指し、施工・データ連携・施工管理のオートメーション化を3本の柱とする。AIなどで作った施工計画に基づき、1人のオペレーターが複数の建設機械を管理する姿を描く。",
      en: "An initiative adopted by Japan's Ministry of Land, Infrastructure, Transport and Tourism on April 16, 2024, to automate construction sites. It aims to cut the labor needed on sites by at least 30% — raising productivity 1.5 times — by fiscal 2040, on three pillars: automating construction work, data integration, and construction management. It envisions one operator managing several machines according to plans generated with AI and other tools.",
    },
    relatedLessonIds: ["ai-in-industry-03"],
    sources: [
      { label: "国土交通省: 「i-Construction 2.0」を策定しました（2024-04-16）", url: "https://www.mlit.go.jp/report/press/kanbo08_hh_001085.html" },
      { label: "国土交通省: i-Construction 2.0 ～建設現場のオートメーション化～（2024年4月）", url: "https://www.mlit.go.jp/tec/constplan/content/001738240.pdf" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "inspection-support-technology",
    term: { ja: "点検支援技術", en: "Inspection-support technology" },
    definition: {
      ja: "橋やトンネル、舗装などの点検を助ける技術。画像による計測（ドローンや画像のAIなど）、非破壊検査、計測・モニタリングなどがある。国土交通省は、国が定めた標準項目に対する性能値を開発者に求め、検証した結果を「点検支援技術性能カタログ」にまとめ（2024年4月時点で321技術）、直轄国道の点検では活用を原則にしている。",
      en: "Technology that helps inspect bridges, tunnels, pavement, and other structures, including image-based measurement (drones, image AI, and the like), non-destructive testing, and measurement and monitoring. Japan's Ministry of Land, Infrastructure, Transport and Tourism asks developers for performance values against standard items it defines, compiles verified results in a performance catalog (321 technologies as of April 2024), and has made their use the rule for inspecting the national roads it manages.",
    },
    relatedLessonIds: ["ai-in-industry-04"],
    sources: [
      { label: "国土交通省: 点検支援技術性能カタログを拡充（2024-04-12）", url: "https://www.mlit.go.jp/report/press/content/001737836.pdf" },
      { label: "国土交通省: 道路橋定期点検要領（2019年2月）", url: "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo4_1.pdf" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "precision-and-recall",
    term: { ja: "適合率と再現率", en: "Precision and recall" },
    definition: {
      ja: "AIの検出の成績を表す2つの割合。再現率は、本当にあるもののうち正しく検出できた割合（低いと見逃しが多い）。適合率は、検出したもののうち本当に正しかった割合（低いと誤検出が多い）。片方だけでは成績は分からず、見逃しと誤検出のどちらが困るかは使い方で違う。",
      en: "Two rates that describe how well an AI detects things. Recall is the share of real cases that were correctly detected (low recall means many misses). Precision is the share of detections that were actually correct (low precision means many false alarms). Neither tells the whole story alone, and whether misses or false alarms matter more depends on how the system is used.",
    },
    relatedLessonIds: ["ai-in-industry-04", "ai-and-disasters-02", "ai-and-historical-records-02", "ai-and-nature-01", "ai-and-nature-03"],
    sources: [
      {
        label: "国土交通省: 点検支援技術性能カタログ BR010035「デジタル画像とAIを用いた橋梁点検サポートシステム」",
        url: "https://www.mlit.go.jp/road/sisaku/inspection-support/pdf/c/BR010035.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "logistics-2024-problem",
    term: { ja: "物流の2024年問題", en: "Logistics \"2024 problem\"" },
    definition: {
      ja: "2024年4月から、自動車の運転業務の時間外労働に年960時間（休日労働を含まない）の上限がかかり、運転手の拘束時間の基準も厳しくなったことで、何も対策をしなければ物流が滞ると心配された問題。国の試算では、具体的な対応をしなければ輸送能力が2024年度に約14%、2030年度に約34%不足する可能性がある。",
      en: "The concern that Japan's logistics would stall without countermeasures after April 2024, when a cap of 960 hours a year (excluding work on days off) on overtime for driving work took effect and standards for drivers' working-and-break time were tightened. A government estimate says that without concrete action, carrying capacity could fall about 14% short in fiscal 2024 and about 34% short in fiscal 2030.",
    },
    relatedLessonIds: ["ai-in-industry-05"],
    sources: [{ label: "国土交通省: 物流の2024年問題について", url: "https://www.mlit.go.jp/policy/shingikai/content/001620626.pdf" }],
    lastVerified: "2026-10-13",
  },
  {
    id: "care-technology",
    term: { ja: "介護テクノロジー", en: "Care technology" },
    definition: {
      ja: "介護ロボットやICTなど、介護サービスの質の向上、職員の負担の軽減、高齢者の自立の支援に使うテクノロジー。厚生労働省と経済産業省は2024年6月28日に重点分野を改訂して「介護テクノロジー利用の重点分野」（9分野16項目）とし、見守り機器や介護業務支援、認知症ケア支援などを挙げている。",
      en: "Technology such as care robots and ICT used to improve the quality of care services, reduce the burden on staff, and support older people's independence. On June 28, 2024, Japan's Ministry of Health, Labour and Welfare and Ministry of Economy, Trade and Industry revised their priority areas as the \"priority areas for the use of care technology\" (9 areas, 16 items), including monitoring devices, care work support, and dementia care support.",
    },
    relatedLessonIds: ["ai-in-industry-06"],
    sources: [
      {
        label: "厚生労働省: 「ロボット技術の介護利用における重点分野」を改訂しました（2024-06-28）",
        url: "https://www.mhlw.go.jp/stf/juutenbunya_r6kaitei_00001.html",
      },
      { label: "厚生労働省: （参考）介護テクノロジー利用の重点分野定義", url: "https://www.mhlw.go.jp/content/12300000/001268136.pdf" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "care-productivity",
    term: { ja: "介護現場の生産性向上", en: "Productivity in care" },
    definition: {
      ja: "厚生労働省の考え方では、介護ロボットなどのテクノロジーを使って業務を改善・効率化し、職員の負担を減らすとともに、生まれた時間を直接の介護ケアに充て、利用者と職員が接する時間を増やすなど、サービスの質の向上にもつなげること。人を減らすことだけを目的にしない。",
      en: "In the Ministry of Health, Labour and Welfare's view, using care robots and other technology to improve and streamline work and reduce the burden on staff, while putting the time freed up into direct care — more time between residents and staff, for example — and so improving the quality of the service, rather than aiming only to cut staff.",
    },
    relatedLessonIds: ["ai-in-industry-06"],
    sources: [
      {
        label: "厚生労働省: テクノロジー等を活用した介護現場における生産性向上の重要性とその施策について（2026年3月2日）",
        url: "https://www.mhlw.go.jp/content/12300000/001678242.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "forecast-guidance",
    term: { ja: "ガイダンス（天気予報）", en: "Forecast guidance" },
    definition: {
      ja: "天気、最高気温、雨量などの予報要素を直接示す予測資料。気象庁は、数値予報のデータや観測・解析データを使い、統計的な手法で作る。作成手法の一つにニューラルネットワークもある。気象庁と理化学研究所の共同研究は、解像度や予報時間の異なる複数のモデルに基づくガイダンスをAIで組み合わせる「統合型ガイダンス」（仮称）を開発した。",
      en: "Forecast material that directly gives forecast elements such as weather, maximum temperature, and rainfall. The Japan Meteorological Agency builds it with statistical methods from numerical prediction data and observation and analysis data; neural networks are one of the methods. JMA's joint research with RIKEN developed an \"integrated guidance\" (working name) that uses AI to combine guidance based on several models with different resolutions and forecast ranges.",
    },
    relatedLessonIds: ["ai-and-disasters-01"],
    sources: [
      { label: "気象庁: 予報用語 — 予報の基礎資料に関する用語", url: "https://www.jma.go.jp/jma/kishou/know/yougo_hp/shiryo.html" },
      {
        label: "気象庁: 気象観測・予測へのAI技術の活用に向けた共同研究の成果について（2023-06-30）",
        url: "https://www.jma.go.jp/jma/press/2306/30b/20230630_ai.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "ungauged-basin",
    term: { ja: "観測所のない流域", en: "Ungauged watershed" },
    definition: {
      ja: "川の流量を測る観測所がない流域。従来の水文モデルは流域ごとの長い観測記録に合わせて調整する必要があるため、こうした流域では洪水の予測が難しかった。Googleの研究は、世界の観測所のデータで1つのモデルを学ばせ、観測所のない流域に当てはめる方法を示した。",
      en: "A river basin with no gauge measuring its flow. Because conventional hydrological models must be calibrated to long records for each watershed, flood forecasting was hard in such basins. Google's research showed a way to train one model on gauge data from around the world and apply it to ungauged basins.",
    },
    relatedLessonIds: ["ai-and-disasters-02"],
    sources: [
      {
        label: "arXiv: Nearing et al., AI Increases Global Access to Reliable Flood Forecasts（arXiv:2307.16104）",
        url: "https://arxiv.org/abs/2307.16104",
      },
      {
        label: "Google Research: Using AI to expand global access to reliable flood forecasts（2024-03-20）",
        url: "https://research.google/blog/using-ai-to-expand-global-access-to-reliable-flood-forecasts/",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "return-period",
    term: { ja: "再現期間（リターンピリオド）", en: "Return period" },
    definition: {
      ja: "洪水などの大きさを、平均して何年に1回起きる程度かで表したもの。たとえば再現期間2年の出水は、平均して2年に1回は超えると見込まれる流量の出水。数字が大きいほど、まれで大きな現象になる。",
      en: "A way of describing how large an event such as a flood is, by how often it is expected on average. A 2-year return period flow, for example, is one expected to be exceeded on average once every two years. The bigger the number, the rarer and larger the event.",
    },
    relatedLessonIds: ["ai-and-disasters-02"],
    sources: [
      {
        label: "Google Research: Using AI to expand global access to reliable flood forecasts（2024-03-20）",
        url: "https://research.google/blog/using-ai-to-expand-global-access-to-reliable-flood-forecasts/",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "kikikuru",
    term: { ja: "キキクル", en: "KiKiKuru" },
    definition: {
      ja: "気象庁が、土砂災害・浸水害・洪水災害の危険度の高まりを地図上に示す情報。雨水の動きを模式化した3つの指数（土壌雨量指数・表面雨量指数・流域雨量指数）に基づく。洪水キキクルは、3時間先までの流域雨量指数の予測値を使い、中小河川の洪水災害の危険度を5段階に色分けして示す。危険度の高まりを知らせる通知サービスもある。",
      en: "Japan Meteorological Agency maps that show the rising danger of landslides, inundation, and river floods. They are based on three indices that model how rainwater behaves (soil water, surface water, and runoff). The flood map uses runoff-index forecasts up to three hours ahead to show the danger of floods on small and medium rivers in five color-coded levels, and a notification service alerts users as danger rises.",
    },
    relatedLessonIds: ["ai-and-disasters-02", "ai-and-disasters-06"],
    sources: [
      { label: "気象庁: キキクル", url: "https://www.jma.go.jp/jma/kishou/know/bosai/riskmap.html" },
      { label: "気象庁: 洪水キキクル", url: "https://www.jma.go.jp/jma/kishou/know/bosai/riskmap_flood.html" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "disaana",
    term: { ja: "DISAANA（対災害SNS情報分析システム）", en: "DISAANA" },
    definition: {
      ja: "情報通信研究機構（NICT）が開発した、災害に関するSNSの投稿を分析するシステム。2015年4月8日にリアルタイム版を試験公開した。日本語のツイートの10%のランダムサンプルを分析し、質問応答とエリア検索で答えの候補を示す。2016年の熊本地震では、内閣官房のツイッター分析班が使った。",
      en: "A system developed by Japan's National Institute of Information and Communications Technology (NICT) to analyze disaster-related social media posts; its real-time version went into trial release on April 8, 2015. It analyzes a 10% random sample of Japanese tweets and offers candidate answers through question answering and area search. After the 2016 Kumamoto earthquakes, the Cabinet Secretariat's Twitter analysis team used it.",
    },
    relatedLessonIds: ["ai-and-disasters-03"],
    sources: [
      {
        label: "NICT: 大規模災害時の膨大な被災報告を人工知能で瞬時に整理・要約 ～災害状況要約システム「D-SUMM」を試験公開～（2016-10-18）",
        url: "https://www.nict.go.jp/press/2016/10/18-1.html",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "d-summ",
    term: { ja: "D-SUMM（災害状況要約システム）", en: "D-SUMM" },
    definition: {
      ja: "NICTが2016年10月18日に試験公開した、SNSの被災報告を要約するシステム。意味の似た報告をまとめ、タイプとエリアごとに整理し、重大な報告の多いエリアから順に示す。報告と矛盾する投稿がある可能性も示す。2024年の能登半島地震の分析では、発災後24時間の救助を求める報告1,091件のうち104件がデマと推定された（推定は誤りうるとNICTは注意している）。",
      en: "A system NICT released for trial on October 18, 2016, that summarizes damage reports on social media. It groups reports with similar meanings, organizes them by type and area, lists the areas with the most serious reports first, and flags reports that other posts may contradict. In its analysis of the 2024 Noto Peninsula earthquake, 104 of 1,091 rescue reports in the first 24 hours were estimated to be false rumors (estimates NICT warns may be wrong).",
    },
    relatedLessonIds: ["ai-and-disasters-03", "ai-and-disasters-04"],
    sources: [
      {
        label: "NICT: 大規模災害時の膨大な被災報告を人工知能で瞬時に整理・要約 ～災害状況要約システム「D-SUMM」を試験公開～（2016-10-18）",
        url: "https://www.nict.go.jp/press/2016/10/18-1.html",
      },
      {
        label: "総務省: 令和6年版 情報通信白書 コラム「災害時における偽・誤情報への対応」",
        url: "https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd122c00.html",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "community-notes",
    term: { ja: "コミュニティノート", en: "Community Notes" },
    definition: {
      ja: "誤解を招くおそれのあるXの投稿に、利用者が協力して背景情報を付ける機能。総務省の情報通信白書は、2021年以降、Xでより正確な情報を得られるようにする目的で作られた機能と説明している。2024年の能登半島地震に関連して多くのノートが作られ、作成に初めて参加した人の数が最大を記録した。",
      en: "A feature on X where users work together to add context to posts that may mislead. Japan's white paper on information and communications describes it as a feature created from 2021 onward to help people get more accurate information on X. Many notes were written about the 2024 Noto Peninsula earthquake, and the number of people writing a note for the first time hit a record high.",
    },
    relatedLessonIds: ["ai-and-disasters-04"],
    sources: [
      {
        label: "総務省: 令和6年版 情報通信白書 コラム「災害時における偽・誤情報への対応」",
        url: "https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd122c00.html",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "disaster-victim-certificate",
    term: { ja: "罹災証明書", en: "Disaster victim certificate" },
    definition: {
      ja: "災害による住家の被害の程度を証明する書類で、被災者への支援策を決める判断材料の一つとして使われる。2013年に改正された災害対策基本法で、市町村長は、被災者から申請があれば遅滞なく住家の被害などを調べて交付しなければならないとされた。熊本地震では、熊本県内で213,924件（2016年度）が交付された。",
      en: "A document certifying how badly a home was damaged in a disaster, used as one basis for deciding on support for survivors. Under Japan's Disaster Countermeasures Basic Act as amended in 2013, a municipal mayor who receives an application from a victim must assess the damage to the home without delay and issue one. After the Kumamoto earthquakes, 213,924 were issued in Kumamoto Prefecture (fiscal 2016).",
    },
    relatedLessonIds: ["ai-and-disasters-05"],
    sources: [
      {
        label: "内閣府（防災担当）: 災害に係る住家の被害認定基準運用指針（2026年6月）",
        url: "https://www.bousai.go.jp/taisaku/pdf/r605shishin_all.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "housing-damage-assessment",
    term: { ja: "住家の被害認定", en: "Housing damage assessment" },
    definition: {
      ja: "災害で住家が受けた被害の程度を、市町村が調べて判定すること。内閣府の運用指針に沿って、全壊、大規模半壊、中規模半壊、半壊、準半壊、準半壊に至らない（一部損壊）に区分する。2018年の見直しで、写真から一見して倒壊が分かる住家を「全壊」と認定できるようになり、ドローンの3次元データで区域の住家をまとめて判定する方法もある。",
      en: "A municipality's assessment of how badly a home was damaged in a disaster. Under the Cabinet Office's operational guidelines, damage is classified as total destruction, large-scale half destruction, medium-scale half destruction, half destruction, quasi-half destruction, or partial damage. Since a 2018 revision, homes that photos show at a glance to have collapsed can be certified as totally destroyed, and there is also a method for assessing a whole zone of homes from 3D drone data.",
    },
    relatedLessonIds: ["ai-and-disasters-05"],
    sources: [
      {
        label: "内閣府（防災担当）: 災害に係る住家の被害認定基準運用指針（2026年6月）",
        url: "https://www.bousai.go.jp/taisaku/pdf/r605shishin_all.pdf",
      },
      {
        label: "内閣府（防災担当）: 住家被害認定業務実施体制の手引き 第7章 平常時からの備え",
        url: "https://www.bousai.go.jp/taisaku/pdf/r605saigai_tebiki_7.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "mrag",
    term: { ja: "マルチモーダル検索拡張生成（MRAG）", en: "Multimodal retrieval-augmented generation (MRAG)" },
    definition: {
      ja: "学習済みのデータだけでなく、外部の情報（テキスト・画像・音声など）も使って文章などを生成する技術。文部科学省の計画（2025年1月）は、誤情報を検出する機能で精査した情報を使う防災に特化したMRAGと生成AIを組み合わせ、被災者支援に使う基盤を開発するとしている。",
      en: "A technique that generates text and other output using not only trained-in data but also external information such as text, images, and audio. A Japanese education ministry plan (January 2025) aims to build a platform for supporting disaster survivors that combines generative AI with a disaster-specific MRAG drawing on information screened by a misinformation-detection function.",
    },
    relatedLessonIds: ["ai-and-disasters-06"],
    sources: [
      {
        label: "文部科学省: BRIDGE 令和6年度補正予算 研究開発等計画「個人情報・公的情報等を安全に活用可能な被災者支援AIサービス開発基盤」（2025年1月）",
        url: "https://www8.cao.go.jp/cstp/bridge/keikaku/r6-h02_bridge_r6.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "sip4d",
    term: { ja: "SIP4D（基盤的防災情報流通ネットワーク）", en: "SIP4D (Shared Information Platform for Disaster Management)" },
    definition: {
      ja: "府省庁・都道府県・指定公共機関などの災害情報システムをつなぐ、基盤的な防災情報の流通ネットワーク。防災科学技術研究所が内閣府の戦略的イノベーション創造プログラム（SIP）で開発し、内閣府（防災担当）が2024年4月に運用を始めた新総合防災情報システム（SOBO-WEB）に実装されている。",
      en: "A foundational network for sharing disaster information that connects the disaster information systems of ministries, prefectures, designated public institutions, and others. The National Research Institute for Earth Science and Disaster Resilience developed it under the Cabinet Office's Cross-ministerial Strategic Innovation Promotion Program (SIP), and it is built into SOBO-WEB, the new comprehensive disaster information system the Cabinet Office (Disaster Management) began operating in April 2024.",
    },
    relatedLessonIds: ["ai-and-disasters-06"],
    sources: [
      {
        label: "文部科学省: BRIDGE 令和6年度補正予算 研究開発等計画「個人情報・公的情報等を安全に活用可能な被災者支援AIサービス開発基盤」（2025年1月）",
        url: "https://www8.cao.go.jp/cstp/bridge/keikaku/r6-h02_bridge_r6.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "digital-archive",
    term: { ja: "デジタルアーカイブ", en: "Digital archive" },
    definition: {
      ja: "様々なデジタル情報資源を収集・保存・提供する仕組みの総体（国のデジタルアーカイブ戦略2026-2030の説明）。デジタル化した資料（コンテンツ）だけでなく、その内容や所在を記述したメタデータや、縮小版・部分表示のサムネイル/プレビューも扱う。戦略は、生成AIの普及で偽・誤情報が深刻になるなか、信頼性の高い情報を集めて提供する中核的な基盤と位置づけている。",
      en: "The whole system for collecting, preserving, and providing digital information resources (as described in Japan's Digital Archive Strategy 2026-2030). It covers not only digitized materials (content) but also metadata describing their content and location, and thumbnails or previews. The strategy positions digital archives as core infrastructure for gathering and providing reliable information as misinformation grows more serious with the spread of generative AI.",
    },
    relatedLessonIds: ["ai-and-historical-records-01", "ai-and-historical-records-05", "ai-and-historical-records-06"],
    sources: [
      {
        label: "デジタルアーカイブ戦略懇談会・デジタルアーカイブ推進に関する検討会: デジタルアーカイブ戦略2026-2030（2025年5月）",
        url: "https://www.cas.go.jp/jp/seisakukaigi/titeki2/pdf/archive_2026-2030.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "metadata",
    term: { ja: "メタデータ", en: "Metadata" },
    definition: {
      ja: "データに関するデータ。デジタルアーカイブ戦略2026-2030では、コンテンツの内容、外形、所在などを記述したデータを指し、図書館の書誌データ、収蔵品の目録データ、文化財の基礎データなどが当たる。資料を探すときの手がかりになり、ジャパンサーチは様々な分野のメタデータをまとめて検索できるようにしている。",
      en: "Data about data. In Japan's Digital Archive Strategy 2026-2030 it means data describing a work's content, form, location, and so on — library catalog records, inventories of collections, basic data on cultural properties, and the like. It is what lets people find materials, and Japan Search makes metadata from many fields searchable in one place.",
    },
    relatedLessonIds: ["ai-and-historical-records-01"],
    sources: [
      {
        label: "デジタルアーカイブ戦略懇談会・デジタルアーカイブ推進に関する検討会: デジタルアーカイブ戦略2026-2030（2025年5月）",
        url: "https://www.cas.go.jp/jp/seisakukaigi/titeki2/pdf/archive_2026-2030.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "japan-search",
    term: { ja: "ジャパンサーチ", en: "Japan Search" },
    definition: {
      ja: "書籍、公文書、文化財、美術、人文学、放送番組、映画など、様々な分野のデジタルアーカイブのメタデータをまとめて検索・閲覧・活用できる国のプラットフォーム。2020年8月25日に正式版を公開し、国立国会図書館がシステムを運用している。2026年10月13日時点で、321のデータベース、208の機関と連携し、メタデータは32,876,812件。",
      en: "A national platform for searching, viewing, and using metadata from digital archives in many fields — books, public records, cultural properties, art, the humanities, broadcast programs, film, and more. Its official version launched on August 25, 2020, and the National Diet Library runs the system. As of October 13, 2026, it linked 321 databases from 208 institutions, with 32,876,812 metadata records.",
    },
    relatedLessonIds: ["ai-and-historical-records-01", "ai-and-historical-records-06"],
    sources: [
      { label: "ジャパンサーチ: ジャパンサーチの概要", url: "https://jpsearch.go.jp/about" },
      { label: "ジャパンサーチ: 現在のデータ", url: "https://jpsearch.go.jp/stats" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "ocr",
    term: { ja: "OCR（光学的文字認識）", en: "OCR (optical character recognition)" },
    definition: {
      ja: "画像に写った文字を読み取り、文字のデータに変換する技術。前処理、レイアウトの解析、文字の認識、後処理といった処理を行う。国立国会図書館は、機械学習で改良したOCRで約247万点のデジタル化資料をテキスト化し、全文検索に使っている。OCRで作ったテキストは校正していないことがあり、誤認識がありうる。",
      en: "Technology that reads characters in images and converts them into text data, typically through preprocessing, layout analysis, character recognition, and post-processing. Japan's National Diet Library used OCR improved with machine learning to convert about 2.47 million digitized items to text for full-text search. OCR text may not be proofread, so it can contain misrecognitions.",
    },
    relatedLessonIds: ["ai-and-historical-records-02", "ai-and-historical-records-03", "ai-in-finance-01"],
    sources: [
      { label: "CODH: くずし字OCR（AIくずし字認識）について", url: "https://codh.rois.ac.jp/char-shape/OCR/" },
      { label: "NDLラボ: 1 令和3年度デジタル化資料のOCRテキスト化", url: "https://lab.ndl.go.jp/data_set/ocr/r3_text/" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "full-text-search",
    term: { ja: "全文検索", en: "Full-text search" },
    definition: {
      ja: "タイトルや目次だけでなく、本文や挿絵のキャプションなども含めて検索すること。国立国会図書館デジタルコレクションでは、OCRで作ったテキストで全文検索ができ、対象は2024年12月に300万点を超えた。タイトルからは見つからない記述に出会える一方、関係のない資料も見つかりやすく、漢字の表記が違うと見つからない。",
      en: "Searching not only titles and tables of contents but also body text, illustration captions, and so on. The NDL Digital Collections offers full-text search over text made by OCR, covering more than 3 million items as of December 2024. It can surface passages that titles never would, but also unrelated items, and it misses different kanji spellings of the same word.",
    },
    relatedLessonIds: ["ai-and-historical-records-02"],
    sources: [
      { label: "国立国会図書館 リサーチ・ナビ: 全文検索をさらに活用するヒント", url: "https://ndlsearch.ndl.go.jp/rnavi/plan/fulltext_tips" },
      {
        label: "カレントアウェアネス・ポータル（国立国会図書館）: デジタルコレクションの全文検索対象資料が300万点を突破（2025-01-07）",
        url: "https://current.ndl.go.jp/car/238190",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "kuzushiji",
    term: { ja: "くずし字", en: "Kuzushiji" },
    definition: {
      ja: "古典籍や古文書に書かれた、くずした書体の文字。前後の文字を続けて書く、変体仮名などで字形が複雑、レイアウトの自由度が高い、1000年にわたって使われ時代による変化がある、といった理由で、機械で読み取るのは現代の手書き文字より難しい。人が翻刻したデータセットで学ぶAIくずし字認識が研究・公開されている。",
      en: "The cursive script of classical books and old documents. Joined characters, complex shapes such as variant kana, free layouts, and a thousand years of change make it harder for machines to read than modern handwriting. AI kuzushiji recognition that learns from datasets of human transcriptions has been researched and released.",
    },
    relatedLessonIds: ["ai-and-historical-records-03", "ai-and-historical-records-04"],
    sources: [
      { label: "CODH: くずし字OCR（AIくずし字認識）について", url: "https://codh.rois.ac.jp/char-shape/OCR/" },
      { label: "CODH: 日本古典籍くずし字データセット", url: "https://codh.rois.ac.jp/char-shape/" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "honkoku",
    term: { ja: "翻刻", en: "Honkoku (transcription)" },
    definition: {
      ja: "くずし字などで書かれた歴史資料の文字を、現代の活字に直してテキストにすること。人文学オープンデータ共同利用センター（CODH）は、翻刻は人による高精度のテキスト化で、OCRを補助に使っても最終的には人が文字を決めると説明している。市民が参加する「みんなで翻刻」では、通算10,800人強が4,800万文字を超える翻刻をしている（2026年10月時点のサイトの表示）。",
      en: "Converting the characters of historical documents written in kuzushiji and other scripts into modern type as text. Japan's Center for Open Data in the Humanities (CODH) explains that transcription is highly accurate text conversion by people: OCR may assist, but people decide each character in the end. In the public participation project Minna de Honkoku, over 10,800 people have transcribed more than 48 million characters (as shown on its site in October 2026).",
    },
    relatedLessonIds: ["ai-and-historical-records-03", "ai-and-historical-records-04"],
    sources: [
      { label: "CODH: 日本古典籍くずし字データセット", url: "https://codh.rois.ac.jp/char-shape/" },
      { label: "みんなで翻刻", url: "https://honkoku.org/" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "iiif",
    term: { ja: "IIIF", en: "IIIF" },
    definition: {
      ja: "International Image Interoperability Frameworkの略。デジタルアーカイブの画像を、機関の垣根を越えて扱うための国際的な規格。「みんなで翻刻」は2019年のリニューアルでIIIFに対応し、国立国会図書館や国文学研究資料館などが公開する史料を扱えるようになった。CODHのくずし字認識サービスも、IIIFに準拠した画像を対象にしている。",
      en: "Short for International Image Interoperability Framework, an international standard for working with digital archive images across institutions. Minna de Honkoku adopted IIIF in its 2019 renewal, making it possible to work with documents published by the National Diet Library, the National Institute of Japanese Literature, and others. CODH's kuzushiji recognition service also works on IIIF-compliant images.",
    },
    relatedLessonIds: ["ai-and-historical-records-03", "ai-and-historical-records-04"],
    sources: [
      {
        label: "国立歴史民俗博物館: 市民参加型翻刻プロジェクト「みんなで翻刻」が7月22日リニューアル公開（2019）",
        url: "https://www.rekihaku.ac.jp/news/20190722.html",
      },
      { label: "CODH: KuroNetくずし字認識サービス（AI OCR）", url: "https://codh.rois.ac.jp/kuronet/" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "image-colorization",
    term: { ja: "白黒写真の自動カラー化", en: "Automatic photo colorization" },
    definition: {
      ja: "AIで白黒写真に自動で色をつけること。東京大学の「記憶の解凍」は、早稲田大学の研究者らが2016年に発表した技術で自動カラー化したあと、戦争体験者との対話、SNSのコメント、当時の資料をもとに手作業で色を補正している。AIの色は出発点で、当時の本当の色だとは限らない。",
      en: "Using AI to add color to black-and-white photos automatically. The University of Tokyo's Rebooting Memories project colorizes photos with a technique published by Waseda University researchers in 2016, then corrects the colors by hand based on conversations with people who lived through the war, social media comments, and period materials. AI's colors are a starting point and are not necessarily the real colors of the time.",
    },
    relatedLessonIds: ["ai-and-historical-records-05"],
    sources: [
      {
        label: "東京大学大学院情報学環: 「AIとカラー化した写真でよみがえる戦前・戦争」出版のお知らせ（2020-06-23）",
        url: "https://www.iii.u-tokyo.ac.jp/news/2020062312108",
      },
      {
        label: "東京大学大学院情報学環: 人工知能を使った「記憶の解凍」ワークショップ（2018）",
        url: "https://www.iii.u-tokyo.ac.jp/research/180705kiokunokaito",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "creative-commons-license",
    term: { ja: "CCライセンス（クリエイティブ・コモンズ・ライセンス）", en: "Creative Commons license" },
    definition: {
      ja: "作品を公開する人が「この条件を守れば自由に使ってよい」と示すためのライセンス。CC BY（表示）は、原作者のクレジットを表示すれば改変も営利目的の二次利用もできる。CC BY-SA（表示—継承）は、加えて改変したものを元と同じライセンスで公開することが条件。くずし字データセットや「みんなで翻刻」の翻刻データはCC BY-SA、国立国会図書館のNDLOCRはCC BY 4.0で公開されている。",
      en: "A license with which people who publish a work say, \"You may use it freely as long as you follow these conditions.\" CC BY (Attribution) allows modification and commercial reuse as long as the original creator is credited; CC BY-SA (Attribution-ShareAlike) also requires releasing modified versions under the same license. The kuzushiji dataset and Minna de Honkoku's transcription data are released under CC BY-SA, and the National Diet Library's NDLOCR under CC BY 4.0.",
    },
    relatedLessonIds: ["ai-and-historical-records-06"],
    sources: [
      { label: "クリエイティブ・コモンズ・ジャパン: CCライセンスとは", url: "https://creativecommons.jp/licenses/" },
      { label: "CODH: 日本古典籍くずし字データセット", url: "https://codh.rois.ac.jp/char-shape/" },
      { label: "NDLラボ: 古典籍資料のOCRテキスト化実験（令和4年度～）", url: "https://lab.ndl.go.jp/data_set/r4_koten/" },
      { label: "GitHub: ndl-lab/ndlocr_cli", url: "https://github.com/ndl-lab/ndlocr_cli" },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "aml-cft",
    term: { ja: "マネロン・テロ資金供与対策（AML/CFT）", en: "AML/CFT (anti-money laundering and countering the financing of terrorism)" },
    definition: {
      ja: "マネー・ローンダリングとテロへの資金の提供を防ぐための対策。マネー・ローンダリングは、一般に、犯罪で得た収益の出所や本当の持ち主を分からなくして、捜査機関などによる発見や検挙を逃れようとする行為をいう（警察庁）。金融庁は、従来型のAIの主な使い道の一つに、AML/CFTなどの不正検知を挙げている。",
      en: "Measures to prevent money laundering and the financing of terrorism. Money laundering generally means hiding the origin or true owner of proceeds of crime so that investigators cannot find them or make arrests (Japan's National Police Agency). Japan's Financial Services Agency lists fraud detection, including AML/CFT, among the main uses of conventional AI.",
    },
    relatedLessonIds: ["ai-in-finance-02"],
    sources: [
      { label: "警察庁 JAFIC: マネー・ローンダリング対策の沿革", url: "https://www.npa.go.jp/sosikihanzai/jafic/maneron/manetop.htm" },
      {
        label: "金融庁: AIディスカッションペーパー（第1.0版）～金融分野におけるAIの健全な利活用の促進に向けた初期的な論点整理～（2025年3月）",
        url: "https://www.fsa.go.jp/news/r6/sonota/20250304/aidp_summary.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "fatf",
    term: { ja: "FATF（金融活動作業部会）", en: "FATF (Financial Action Task Force)" },
    definition: {
      ja: "マネー・ローンダリング対策の国際的な対策と協力を進めるために設立された政府間機関で、マネー・ローンダリング、テロリストへの資金供与、拡散金融の防止対策で指導的な役割を果たしている。2021年8月30日に公表した第4次対日審査報告書を受けて、日本の金融機関では取引モニタリングなどの高度化・効率化が課題になった。",
      en: "An intergovernmental body set up to promote international measures and cooperation against money laundering, playing a leading role in countering money laundering, terrorist financing, and proliferation financing. After it published its fourth mutual evaluation report on Japan on August 30, 2021, upgrading and streamlining measures such as transaction monitoring became a priority for Japanese financial institutions.",
    },
    relatedLessonIds: ["ai-in-finance-02"],
    sources: [{ label: "マネー・ローンダリング対策共同機構: AIスコアリングサービスとは", url: "https://www.caml.co.jp/ai.html" }],
    lastVerified: "2026-10-13",
  },
  {
    id: "transaction-monitoring",
    term: { ja: "取引モニタリング", en: "Transaction monitoring" },
    definition: {
      ja: "金融機関が取引を監視して、マネー・ローンダリングなどの疑わしい取引を検知するしくみ。検知したアラートには誤検知も含まれ、その対応が負担になる。全国銀行協会の子会社のマネー・ローンダリング対策共同機構は2025年4月1日から、各金融機関のシステムが検知したアラートのリスクの度合いをAIで評価し、根拠とともに返すサービスを提供している。",
      en: "Systems with which financial institutions watch transactions to detect suspicious ones, such as money laundering. The alerts include false positives, which are a burden to handle. Since April 1, 2025, the Cooperation Agency for Anti-Money Laundering, a subsidiary of the Japanese Bankers Association, has offered a service that uses AI to score the risk of alerts raised by each institution's systems and returns the scores with their grounds.",
    },
    relatedLessonIds: ["ai-in-finance-02"],
    sources: [
      { label: "マネー・ローンダリング対策共同機構: AIスコアリングサービスとは", url: "https://www.caml.co.jp/ai.html" },
      {
        label: "マネー・ローンダリング対策共同機構: AIスコアリングサービスの提供開始について（2025-04-01）",
        url: "https://www.caml.co.jp/article/general/a111",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "explainability",
    term: { ja: "説明可能性", en: "Explainability" },
    definition: {
      ja: "AIの個々の判断や回答について、なぜその結果になったのかを示せること。金融庁は、生成AIのような複雑なAIでは難しく、理由が分からないとAIの推奨が現場で使われなくなるといった課題があるとしている。完全な説明可能性の確保は難しいため、使い道に応じて顧客や社員など関係者の納得感を確保することが重要だとしている。",
      en: "The ability to show why an AI reached a particular judgment or answer. Japan's Financial Services Agency says this is hard with complex AI such as generative AI, and that staff may stop using AI recommendations they cannot understand. Because full explainability is hard to achieve, it says securing the acceptance of the people involved, such as customers and staff, in a way suited to the use is important.",
    },
    relatedLessonIds: ["ai-in-finance-03"],
    sources: [
      {
        label: "金融庁: AIディスカッションペーパー（第1.0版）～金融分野におけるAIの健全な利活用の促進に向けた初期的な論点整理～（2025年3月）",
        url: "https://www.fsa.go.jp/news/r6/sonota/20250304/aidp_summary.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "model-risk",
    term: { ja: "モデル・リスク", en: "Model risk" },
    definition: {
      ja: "モデルの誤りや不適切な使用に基づく意思決定によって悪影響が生じるリスク。金融庁の「モデル・リスク管理に関する原則」（2021年11月12日）は、モデルを、理論や仮定に基づいてインプットのデータを処理し、推定値、予測値、スコア、分類などを出力する定量的な手法と定義し、ガバナンスからモデル検証、内部監査まで8つの原則を示している。",
      en: "The risk of adverse consequences from decisions based on incorrect or misused models. The Financial Services Agency's Principles for Model Risk Management (November 12, 2021) define a model as a quantitative method that processes input data based on theories and assumptions and outputs estimates, predictions, scores, classifications, and the like, and set out eight principles running from governance to model validation and internal audit.",
    },
    relatedLessonIds: ["ai-in-finance-05", "ai-in-finance-06"],
    sources: [{ label: "金融庁: モデル・リスク管理に関する原則（2021年11月12日）", url: "https://www.fsa.go.jp/common/law/ginkou/pdf_02.pdf" }],
    lastVerified: "2026-10-13",
  },
  {
    id: "third-party-concentration",
    term: { ja: "外部の事業者への依存と集中", en: "Third-party dependencies and service provider concentration" },
    definition: {
      ja: "AIに必要な専用のハードウェア、クラウド、事前学習済みのモデルを、限られた外部の事業者に頼ること。金融安定理事会（FSB）は2024年11月、これらの市場は集中しており、主要な提供者の障害が金融機関の業務の弱点やシステミック・リスクにつながりうるとした。金融庁も、特定のベンダーに過度に依存しない取組みの例を紹介している。",
      en: "Relying on a limited number of outside providers for the specialized hardware, cloud services, and pre-trained models AI needs. In November 2024 the Financial Stability Board (FSB) said these markets are concentrated, so disruptions at key providers could create operational vulnerabilities and systemic risk for financial institutions. Japan's FSA also describes examples of efforts to avoid over-reliance on particular vendors.",
    },
    relatedLessonIds: ["ai-in-finance-05", "ai-in-finance-06"],
    sources: [
      {
        label: "FSB: The Financial Stability Implications of Artificial Intelligence（2024-11-14）",
        url: "https://www.fsb.org/2024/11/the-financial-stability-implications-of-artificial-intelligence/",
      },
      {
        label: "金融庁: AIディスカッションペーパー（第1.0版）～金融分野におけるAIの健全な利活用の促進に向けた初期的な論点整理～（2025年3月）",
        url: "https://www.fsa.go.jp/news/r6/sonota/20250304/aidp_summary.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "ai-market-correlation",
    term: { ja: "AIによる市場の連動", en: "AI-driven market correlations" },
    definition: {
      ja: "多くの金融機関が共通のAIモデルやデータを使うことで、取引、融資、価格づけの動きが連動しやすくなること。金融安定理事会（FSB）は、群集行動、ネットワーク外部性、選択肢の少なさ、透明性の不足を理由に挙げ、相場の変動の拡大や流動性の逼迫の悪化、フラッシュクラッシュの確率の上昇につながりうるとした。",
      en: "The tendency for trading, lending, and pricing to move together when many financial institutions use common AI models and data. The Financial Stability Board (FSB) cites herding, network externalities, limited choice, and lack of transparency as causes, and says this could amplify volatility, worsen liquidity crunches, and raise the probability of flash crashes.",
    },
    relatedLessonIds: ["ai-in-finance-06"],
    sources: [{ label: "FSB: The Financial Stability Implications of Artificial Intelligence（報告書PDF）", url: "https://www.fsb.org/uploads/P14112024.pdf" }],
    lastVerified: "2026-10-13",
  },
  {
    id: "financial-stability-board",
    term: { ja: "金融安定理事会（FSB）", en: "Financial Stability Board (FSB)" },
    definition: {
      ja: "各国の金融当局と国際基準の設定主体の作業を国際的に調整し、効果的な規制・監督などの政策の策定と実施を進める機関。2024年11月14日にAIが金融の安定に与える影響についての報告書を公表してG20に提出し、2026年6月10日には金融機関がAIを責任をもって導入するための「健全な実務」の案を公表して意見を募った。",
      en: "A body that coordinates internationally the work of national financial authorities and international standard-setting bodies to develop and promote effective regulatory, supervisory, and other financial sector policies. On November 14, 2024 it published a report on AI's implications for financial stability and submitted it to the G20, and on June 10, 2026 it published proposed sound practices for responsible AI adoption by financial institutions for comment.",
    },
    relatedLessonIds: ["ai-in-finance-06"],
    sources: [
      {
        label: "FSB: The Financial Stability Implications of Artificial Intelligence（2024-11-14）",
        url: "https://www.fsb.org/2024/11/the-financial-stability-implications-of-artificial-intelligence/",
      },
      {
        label: "FSB: Sound Practices for Responsible Adoption of Artificial Intelligence (AI) — Consultation report（2026-06-10）",
        url: "https://www.fsb.org/uploads/P100626.pdf",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "var",
    term: { ja: "VAR（ビデオ・アシスタント・レフェリー）", en: "VAR (video assistant referee)" },
    definition: {
      ja: "映像を見て主審を助けるサッカーの審判員。競技規則では、主審がVARから援助を得られるのは、得点かどうか、ペナルティーキックかどうか、退場、警告や退場を命じる競技者の取り違えなどについての「はっきりとした、明白な間違い」か「見逃された重大な事象」の場合に限られる。Jリーグは2023年から、VARのオフサイドの確認に3Dラインを使っている。",
      en: "A soccer match official who helps the referee by reviewing video. Under the Laws of the Game, the referee may be assisted by the VAR only for a \"clear and obvious error\" or a \"serious missed incident\" concerning goals, penalty kicks, sending-offs, mistaken identity when cautioning or sending off, and the like. Since 2023, Japan's J.League has used 3D lines for VAR offside checks.",
    },
    relatedLessonIds: ["ai-and-sports-01"],
    sources: [
      {
        label: "日本サッカー協会: 2026/27年サッカー競技規則 変更の概要と詳細",
        url: "https://www.jfa.jp/documents/pdf/soccer/law_soccer_260528_01.pdf",
      },
      {
        label: "Jリーグ: 「3Dオフサイドライン導入」でより正確な判定の実現へ「第1回JFAレフェリーブリーフィング」レポート（2023-02-01）",
        url: "https://www.jleague.jp/news/article/24545/",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "semi-automated-offside",
    term: { ja: "半自動オフサイドテクノロジー（SAOT）", en: "Semi-automated offside technology (SAOT)" },
    definition: {
      ja: "オフサイドの位置の情報を、ただちにVARに、最新のものでは副審にも直接送る技術（2026/27年の競技規則の用語集）。FIFAが2022年のワールドカップで使ったしくみは、12台のカメラとボールの中のセンサーの追跡データにAIを適用して警告を出し、映像室の審判員が確かめてから主審に伝える。判定の責任は主審と副審にある。",
      en: "Technology that immediately sends information about offside positions to the VAR — and, in the latest versions, directly to the assistant referees (as defined in the 2026/27 Laws of the Game glossary). The system FIFA used at the 2022 World Cup applies AI to tracking data from 12 cameras and a sensor inside the ball to raise an alert, which the video match officials check before informing the referee. Responsibility for the decision stays with the referees.",
    },
    relatedLessonIds: ["ai-and-sports-01", "ai-and-sports-06"],
    sources: [
      {
        label: "日本サッカー協会: 2026/27年サッカー競技規則 変更の概要と詳細",
        url: "https://www.jfa.jp/documents/pdf/soccer/law_soccer_260528_01.pdf",
      },
      {
        label: "FIFA: Semi-automated offside technology to be used at FIFA World Cup 2022（2022-07-01）",
        url: "https://www.fifa.com/en/articles/semi-automated-offside-technology-to-be-used-at-fifa-world-cup-2022-tm",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "judging-support-system",
    term: { ja: "採点支援システム（JSS）", en: "Judging Support System (JSS)" },
    definition: {
      ja: "国際体操連盟と富士通が共同で開発した、体操の採点を支えるシステム。競技者の動作をセンシングして数値データとして分析し、AIが技を自動で判定して結果を画面に示し、関節の角度などの数値も表示して、同じ基準による正確な判定を支援する。2019年に4種目で正式に導入され、2023年9月30日からは全10種目で使われている。",
      en: "A system jointly developed by the International Gymnastics Federation and Fujitsu to support gymnastics judging. It senses athletes' movements and analyzes them as numerical data, has AI identify skills automatically and display the results, and shows numbers such as joint angles, supporting accurate judging by the same standard. It was officially introduced on four apparatus in 2019 and has been used on all 10 apparatus since September 30, 2023.",
    },
    relatedLessonIds: ["ai-and-sports-02", "ai-and-sports-06"],
    sources: [
      {
        label: "富士通: 「第49回世界体操競技選手権大会」で富士通の採点支援システムを正式導入（2019-10-02）",
        url: "https://info.archives.global.fujitsu/jp/news/2019/10/2-1.html",
      },
      {
        label: "富士通: 国際体操連盟、富士通のJudging Support Systemを全10種目で利用開始（2023-10-05）",
        url: "https://info.archives.global.fujitsu/jp/news/2023/10/5-1.html",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "sports-integrity",
    term: { ja: "スポーツインテグリティ", en: "Sports integrity" },
    definition: {
      ja: "スポーツが様々な脅威によって欠けるところなく、価値ある高潔な状態であること（富士通の説明）。国際体操連盟と富士通は、採点の公平性や透明性を確保してスポーツインテグリティを高める取組みとして、採点支援システムの開発を2017年に始めた。",
      en: "The state in which sport remains whole, valuable, and honorable, unharmed by the various threats it faces (as Fujitsu describes it). The International Gymnastics Federation and Fujitsu began developing the judging support system in 2017 as an effort to strengthen sports integrity by ensuring fair and transparent scoring.",
    },
    relatedLessonIds: ["ai-and-sports-02"],
    sources: [
      {
        label: "富士通: 国際体操連盟、富士通のJudging Support Systemを全10種目で利用開始（2023-10-05）",
        url: "https://info.archives.global.fujitsu/jp/news/2023/10/5-1.html",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "abs-challenge-system",
    term: { ja: "ABSチャレンジシステム", en: "ABS Challenge System" },
    definition: {
      ja: "MLBが2026年から使っている、ボールとストライクの判定へのチャレンジ制度。12台のホークアイのカメラが投球の位置を追跡し、投手・捕手・打者が球審の判定に異議を申し立てたときに、投球を打者のストライクゾーンと比べる。各チームは試合の初めに2回の権利を持ち、成功すれば減らない。MLBの発表は「AI」という言葉を使っていない。",
      en: "MLB's system, used since 2026, for challenging ball and strike calls. 12 Hawk-Eye cameras track the location of each pitch, and when a pitcher, catcher, or batter challenges the plate umpire's call, the pitch is compared with the batter's strike zone. Each club starts the game with two challenges and keeps them when successful. MLB's announcement does not use the word \"AI.\"",
    },
    relatedLessonIds: ["ai-and-sports-03", "ai-and-sports-06"],
    sources: [
      {
        label: "MLB: MLB announces ABS Challenge System coming to the Major Leagues beginning in the 2026 season（2025-09-23）",
        url: "https://www.mlb.com/press-release/press-release-mlb-announces-abs-challenge-system-coming-to-the-major-leagues-beginning-in-the-2026-season",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "prosody",
    term: { ja: "プロソディ", en: "Prosody" },
    definition: {
      ja: "抑揚、強勢、リズム、声の大きさなど、同じ言葉に違う意味合いを与える話し言葉の要素を指す言語学の用語。IBMの研究者は、多くのLLMは内容は正しく伝えられてもプロソディを扱うのが苦手だとし、試合の盛り上がりに合わせて声の抑揚を変えるスポーツ解説の研究を進めている。",
      en: "The linguistic term for the elements of speech — such as intonation, stress, rhythm, and loudness — that give different meanings to the same words. IBM researchers say many LLMs convey content correctly but struggle with prosody, and are researching sports commentary whose voice changes with the excitement of play.",
    },
    relatedLessonIds: ["ai-and-sports-04"],
    sources: [
      {
        label: "IBM Think: The future of tennis broadcasting: Excitement-driven AI sports commentary（2025-09-02）",
        url: "https://www.ibm.com/think/news/future-tennis-broadcasting-ai-sports-commentary",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "online-abuse-monitoring",
    term: { ja: "SNSの中傷の監視（Threat Matrix）", en: "Online abuse monitoring (Threat Matrix)" },
    definition: {
      ja: "AIでSNSの投稿を集めて中傷の疑いのあるものを拾い、人が確かめて対応するしくみ。世界陸連はSignify GroupのThreat Matrixを使い、2021年から4つの大会で調査した。パリ2024オリンピックでは、355,873件の投稿・コメントからAIが34,040件を人の確認に回し、809件が中傷と確認された。",
      en: "A system in which AI collects social media posts and flags likely abuse, which people then verify and act on. World Athletics used Signify Group's Threat Matrix in studies across four events from 2021. At the Paris 2024 Olympics, AI flagged 34,040 of 355,873 posts and comments for human review, and 809 were verified as abusive.",
    },
    relatedLessonIds: ["ai-and-sports-05"],
    sources: [
      {
        label: "World Athletics: World Athletics publishes findings of study into online abuse of athletes covering Paris Olympic Games（2024-10-31）",
        url: "https://worldathletics.org/news/press-releases/study-online-abuse-athletes-paris-2024-olympic-games",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "bioacoustics",
    term: { ja: "生物音響学（バイオアコースティクス）", en: "Bioacoustics" },
    definition: {
      ja: "生きものが出す音を録音して調べる分野。マイクや水中マイクで、鳥、カエル、虫、クジラ、魚などの声が詰まった音を大量に集め、その場所にどんな動物がいるかや、生態系の健康の手がかりを読み取る。録音が膨大なため、Google DeepMindのPerchのように、声を聞き分けるAIが使われている。",
      en: "The field that records and studies the sounds living things make. Microphones and underwater hydrophones collect vast amounts of audio dense with the calls of birds, frogs, insects, whales, fish, and more, revealing which animals are present and offering clues about an ecosystem's health. Because the recordings are so vast, AI that tells calls apart, such as Google DeepMind's Perch, is used.",
    },
    relatedLessonIds: ["ai-and-nature-01", "ai-and-nature-04"],
    sources: [
      {
        label: "Google DeepMind: How AI is helping advance the science of bioacoustics to save endangered species（2025-08-07）",
        url: "https://deepmind.google/blog/how-ai-is-helping-advance-the-science-of-bioacoustics-to-save-endangered-species/",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "research-grade",
    term: { ja: "研究用（Research Grade）", en: "Research Grade" },
    definition: {
      ja: "市民科学のサービスiNaturalistで、データの質の条件を満たした観察記録の段階。正確な日時と位置、写真か音があり、野生の生きものであることに加え、同定した人の3分の2を超える人が同じ種に同意すると、この段階になる。AIで画像や音の要素を足したり消したりした記録は、正確な証拠として扱われない。",
      en: "On the citizen science service iNaturalist, the status of an observation that meets its data quality criteria: besides an accurate date and location, photos or sounds, and a wild organism, more than two-thirds of identifiers must agree on the species. Observations in which AI was used to add or remove elements of the image or sound are not treated as accurate evidence.",
    },
    relatedLessonIds: ["ai-and-nature-02", "ai-and-nature-05"],
    sources: [
      {
        label: "iNaturalist Help: What is the Data Quality Assessment (DQA) and how do observations qualify to become \"Research Grade\"?",
        url: "https://help.inaturalist.org/en/support/solutions/articles/151000169936-what-is-the-data-quality-assessment-dqa-and-how-do-observations-qualify-to-become-research-grade-",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "transfer-learning",
    term: { ja: "転移学習", en: "Transfer learning" },
    definition: {
      ja: "ある課題で学習済みのモデルを、別の課題に生かす方法。生物音響学では、学習済みのモデルで音の区間ごとに埋め込みを作り、その上で簡単な分類器だけを学習させる。新しいモデルを一から作るより、計算も試行錯誤もずっと少なくて済む。主に鳥の声で学んだPerch 2.0は、この方法でクジラの声の分類にもよく使えた。",
      en: "Reusing a model trained on one task for a different task. In bioacoustics, a pre-trained model produces embeddings for each window of audio, and only a simple classifier is trained on top of them — far less computation and experimentation than building a new model from scratch. Perch 2.0, trained mostly on bird calls, worked well this way for classifying whale calls too.",
    },
    relatedLessonIds: ["ai-and-nature-02", "ai-and-nature-04"],
    sources: [
      {
        label: "Google Research: How AI trained on birds is surfacing underwater mysteries（2026-02-09）",
        url: "https://research.google/blog/how-ai-trained-on-birds-is-surfacing-underwater-mysteries/",
      },
      {
        label: "iNaturalist Help: Which taxa are included in the computer vision suggestions?",
        url: "https://help.inaturalist.org/en/support/solutions/articles/151000170368-which-taxa-are-included-in-the-computer-vision-suggestions-",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "camera-trap",
    term: { ja: "自動撮影カメラ（カメラトラップ）", en: "Camera trap" },
    definition: {
      ja: "動くものに反応して写真を撮る、野生動物の調査用のカメラ。センサーカメラとも呼ばれる。多くは木に取り付け、体温のある動物の動きをきっかけに数秒間の連続写真を撮る。安くなって何十台、何百台と置けるようになり、写真が膨大になったため、動物が写っていない写真の仕分けや種の判別にAIが使われている。",
      en: "A wildlife survey camera that takes photos when something moves in front of it; also called a sensor camera. Cameras are typically mounted on trees, and motion by heat-radiating bodies triggers a few-second burst of images. As they became cheap enough to deploy by the dozens or hundreds, the photos piled up, so AI is used to sort out empty images and identify species.",
    },
    relatedLessonIds: ["ai-and-nature-03"],
    sources: [
      {
        label: "Google Research: Where wild things roam: Identifying wildlife with SpeciesNet（2026-03）",
        url: "https://research.google/blog/where-wild-things-roam-identifying-wildlife-with-speciesnet/",
      },
      {
        label: "日本自然保護協会: AIを使った動物画像の自動検出アプリでモニタリング調査の大幅な労力削減が実現（2022-07-13）",
        url: "https://www.nacsj.or.jp/media/2022/07/31218/",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "passive-acoustic-monitoring",
    term: { ja: "受動的音響モニタリング", en: "Passive acoustic monitoring" },
    definition: {
      ja: "水中マイク（ハイドロフォン）などで生きものの声を録音し、後から検出・分類・位置の推定を行う調べ方。船からの目視の調査と比べ、潜っている動物も見つけられ、遠くまで、長い期間調べられる。長く広く録音できるようになってデータが膨大になり、NOAAとGoogleはザトウクジラの歌をAIで探した。",
      en: "Surveying animals by recording their calls with underwater microphones (hydrophones) or similar devices, then detecting, classifying, and locating them later. Compared with visual surveys from ships, it can detect submerged animals, over longer ranges and longer periods. As recordings grew longer and wider-ranging, the data became enormous, and NOAA and Google used AI to search it for humpback whale song.",
    },
    relatedLessonIds: ["ai-and-nature-04"],
    sources: [
      {
        label: "NOAA NCEI: Using AI to Listen and Learn about Humpback Whales（2021-05-18）",
        url: "https://www.ncei.noaa.gov/news/using-ai-listen-and-learn-about-humpback-whales",
      },
      {
        label: "Google Research: Acoustic Detection of Humpback Whales Using a Convolutional Neural Network（2018-10-29）",
        url: "https://research.google/blog/acoustic-detection-of-humpback-whales-using-a-convolutional-neural-network/",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "geoprivacy",
    term: { ja: "位置の非公開（ジオプライバシー）", en: "Geoprivacy" },
    definition: {
      ja: "観察記録の位置の情報を、公開しないか粗くする設定。iNaturalistでは、観察者が自分の記録に設定できるほか、居場所が知られると脅かされる生きもの（密猟者に狙われる一部のランなど）の記録の位置を、自動でぼかすしくみもある。ぼかした位置は0.2度×0.2度のマスの中のランダムな点になるが、写真の目印や近くの記録から推測されうるため、完全ではない。",
      en: "A setting that hides or coarsens the location of an observation. On iNaturalist, observers can set it on their own observations, and the locations of observations of organisms threatened by disclosure (such as certain orchids sought by poachers) are obscured automatically. An obscured location becomes a random point within a 0.2 × 0.2 degree cell, but the approach is not perfect: the true location can be guessed from landmarks in photos or from nearby observations.",
    },
    relatedLessonIds: ["ai-and-nature-06"],
    sources: [
      {
        label: "iNaturalist Help: What is geoprivacy? What does it mean for an observation to be obscured?",
        url: "https://help.inaturalist.org/en/support/solutions/articles/151000169938-what-is-geoprivacy-what-does-it-mean-for-an-observation-to-be-obscured-",
      },
    ],
    lastVerified: "2026-10-13",
  },
  {
    id: "post-quantum-cryptography",
    term: { ja: "耐量子暗号（PQC）", en: "Post-quantum cryptography (PQC)" },
    definition: {
      ja: "将来の量子コンピューターでも解けないと考えられている数学を使う、新しい世代の暗号。NISTが規格を決め、ブラウザなどの更新で少しずつ切り替えが進んでいる。2026年12月、AIの会社がいまの暗号の一部に弱点を見つけたと公表し、米国の政府機関は移行を急ぐよう勧告した。弱点は、耐量子暗号の規格には影響しないとされる。",
      en: "A new generation of cryptography built on mathematics believed to be hard even for future quantum computers. NIST sets the standards, and browsers and other software are switching to it gradually through updates. In December 2026 AI companies disclosed that they had found weaknesses in some of today's cryptography, and US agencies urged a faster move. The weaknesses are said not to affect the post-quantum standards.",
    },
    relatedLessonIds: ["ai-and-security-08"],
    sources: [
      {
        label: "NIST: Statement on the implications of recent research on cryptographic security（2026-12-03）",
        url: "https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security",
      },
      {
        label: "Mozilla: Post-quantum transition（2026-12-03）",
        url: "https://blog.mozilla.org/en/mozilla/post-quantum-transition/",
      },
      {
        label: "Anthropic: Joint statement on recent advances in cryptography（2026-12-05）",
        url: "https://www.anthropic.com/news/joint-statement-cryptography",
      },
    ],
    lastVerified: "2026-12-28",
  },
];

/** The entries for `ids`, in the order given; unknown ids are skipped (content.test.ts rejects them). */
export function glossaryTerms(ids: readonly string[]): GlossaryTerm[] {
  return ids.flatMap((id) => GLOSSARY.find((g) => g.id === id) ?? []);
}
