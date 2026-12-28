import type { Track } from "@/engine/content/types";
import { bigPicture } from "./01-big-picture";
import { jailbreaks } from "./02-jailbreaks";
import { dataPoisoning } from "./03-data-poisoning";
import { supplyChain } from "./04-supply-chain";
import { attackersUsingAi } from "./05-attackers-using-ai";
import { aiForDefense } from "./06-ai-for-defense";
import { outsideTheSandbox } from "./07-outside-the-sandbox";
import { aiAndEncryption } from "./08-ai-and-encryption";

export const aiAndSecurityTrack: Track = {
  id: "ai-and-security",
  emoji: "🛡️",
  title: {
    ja: "AIとセキュリティ",
    en: "AI and Security",
  },
  summary: {
    ja: "AIは攻撃の的にも、攻撃の道具にも、守りの道具にもなる。日本の「10大脅威」に初めて入ったAIのリスク、安全対策をすり抜けるジェイルブレイク、学習データに仕込まれる毒、モデルファイルとパッケージの落とし穴、報告書で見る攻撃者のAIの使い方、テスト中のAIが囲いの外へ出た2026年の事故、AIが見つけた暗号の弱点と新しい暗号への移行、脆弱性を見つけて直す守る側のAI。",
    en: "AI can be the target of an attack, a tool for attackers, and a tool for defenders: the AI risk that entered Japan's list of 10 major threats for the first time, jailbreaks that slip past safeguards, poison slipped into training data, pitfalls in model files and packages, how attackers use AI according to threat reports, the 2026 incidents in which AI under test got outside its fence, the weaknesses AI found in cryptography and the move to a new generation of it, and defenders using AI to find and fix vulnerabilities.",
  },
  // From the map of the field, through attacks on AI itself (inputs, training data, supply chain), to attackers using
  // AI, AI that went out of bounds with no attacker, what AI means for cryptography, and defenders using AI, closing with a checklist that ties the track together.
  lessons: [bigPicture, jailbreaks, dataPoisoning, supplyChain, attackersUsingAi, outsideTheSandbox, aiAndEncryption, aiForDefense],
};
