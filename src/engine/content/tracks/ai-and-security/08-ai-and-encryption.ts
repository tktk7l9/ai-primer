import type { Lesson } from "@/engine/content/types";

export const aiAndEncryption: Lesson = {
  id: "ai-and-security-08",
  slug: "ai-and-encryption",
  title: {
    ja: "AIは暗号を破ったのか — 2026年12月の発表を読む",
    en: "Did AI Break Encryption? Reading the December 2026 Announcements",
  },
  summary: {
    ja: "2026年12月、AIの会社が、インターネットを守る暗号の一部に弱点を見つけたと認めた。同じ月に、米国の政府機関は、新しい暗号への移行を急ぐよう勧告した。分かっていることと、公表されていないこと。スマートフォンやブラウザで変わること。便乗する詐欺の見分け方。",
    en: "In December 2026, AI companies acknowledged that they had found weaknesses in some of the cryptography that protects the internet, and US agencies urged a faster move to new cryptography. What is known, what has not been made public, what changes on your phone and browser, and how to spot scams that ride on the news.",
  },
  body: {
    ja: `## 6日間に起きたこと

暗号は、ふだん目にしない場所で働いています。銀行のサイトを開くとき、メッセージを送るとき、アプリを更新するとき、通信の中身を隠し、相手が本物かを確かめています。2026年の12月の初め、その土台についての発表が続きました。

- **11月30日**: Anthropicが、新しい暗号の数学を調べた論文を4本公開した。独立した暗号の専門家21人のグループは、いま使われている規格を脅かす水準ではないと評価した。
- **12月2日**: 米国の国家安全保障局（NSA）が、国の安全に関わるシステムを持つ組織に、**耐量子暗号**へただちに移るよう勧告した。同じ日に、AIやクラウドの大手各社が、移行を早めることを支持する声明を出した。
- **12月5日**: OpenAIとAnthropicが共同で声明を出した。公開する前のAIを試していたとき、両社の研究者が、インターネットを守る暗号の一部に、それぞれ別に弱点を見つけたという。

「AIが暗号を破った」という見出しが広がったのは、このころです。

## 「破られた」のか

声明と勧告を並べると、言えることと言えないことが分かれます。

**分かっていること**
- 見つかったのは、暗号のもとになる数学の弱点で、AIが作り出したものではなく、前からそこにあった。
- 両社は、一般の人への差し迫った脅威ではないとしている。NSAなど3つの政府機関も、ただちに広い範囲の脅威になるものではないという評価を示した。
- 耐量子暗号の規格には影響しない。規格を決めた米国立標準技術研究所（NIST）も、安全性に自信があるとしている。
- この弱点を使って実際に被害が出た例は、公表されていない。

**公表されていないこと**
- どの暗号の、どんな弱点なのか。
- 見つけた方法と、時期。両社は、政府と相談して、見られる人を限っているとしている。

つまり、「破れるかもしれない道が見つかった」という発表であって、「中身を読まれた」という発表ではありません。ただし、外の人が内容を確かめることもできません。Firefoxを作るMozillaは、内容を知らされていないと断ったうえで、広く使われる暗号の少なくとも1つで大きな進展があったと理解している、と書きました。

## 暗号の仕事は2つある

次の話のために、暗号の仕事を2つに分けておきます。

- **中身を隠す**: 通信の途中でのぞかれても読めないようにする。
- **本物だと示す**: 銀行のサイトが本物か、アプリの更新が作った会社のものかを、電子の署名で確かめる。

中身を隠すほうが急がれるのは、**いま盗んでおいて、あとで読む**ことができるからです。暗号のかかった通信をためておき、解く方法ができた日に読む。10年後も秘密にしたい記録ほど、早く新しい暗号に替える意味があります。

**耐量子暗号**は、将来の量子コンピューターでも解けないと考えられている数学を使う、新しい世代の暗号です。もともとは量子コンピューターへの備えでした。そこへ、AIが数学の研究を速めるという2つ目の理由が加わりました。

中身を隠す仕事の切り替えは、すでに進んでいます。Mozillaによれば、12月の時点で、Firefoxから始まる安全な通信の52%が耐量子暗号で守られています。設定を変えなくても、新しいブラウザと、対応したサイトのあいだで、自動で使われます。

## 暮らしの中で変わること

### 更新を止めない
切り替えは、OS、ブラウザ、アプリの更新に入って届きます。利用者が暗号を選ぶ画面はありません。**自動の更新を入れておくこと**が、いちばん効く備えです。更新が終わった古い端末では、新しい暗号も届きません。

### 2027年3月から、開けないサイトが出る
Chromeは2027年3月15日から、古い方式（P-256）の鍵で証明書を出している認証局を信用しなくなります。証明書を替えていないサイトを開くと、画面いっぱいの警告が出ます。EdgeとAppleの製品も、同じ日に合わせる予定です。

警告が出たら、「無視して進む」を押さずに閉じましょう。証明書の替え忘れかもしれませんが、偽のサイトでも同じ画面が出ます。

### 自分のサイトを持っている人は
借りているサーバーや配信のサービスが証明書を自動で用意しているなら、たいていは会社の側が替えます。Cloudflareは、1億枚を超える証明書を1月15日までに入れ替えるとしています。自分で買った証明書を入れている人は、発行した会社の案内を確かめてください。

### 便乗する連絡に応じない
暗号資産の取引所Binanceは、12月の移行の発表の中で、「量子アップグレード」を名乗る詐欺に注意するよう呼びかけました。

- 「暗号が破られたので、資産をこちらへ移してください」という連絡は、詐欺を疑う。
- 秘密鍵や、復元のための単語を聞かれたら、相手がだれでも教えない。
- 銀行や取引所を名乗る連絡は、リンクを押さず、いつものアプリから開いて確かめる。

## 日本の政府は
政府は12月25日、優先度の高い情報システムを2031年までに耐量子暗号へ移すよう指示しました。それまでの目標は、原則として2035年まででした。どのシステムが当たるかは、これから決めます。マイナンバーカードも、検討の対象に入っています。会社や個人に期限を課すものではありません。

## 見つけた弱点を、どう扱うか
ここには、答えの出ていない問題があります。

- **公表すれば**、だれもが確かめ、備えられる。同時に、悪用する人にも道を教える。
- **伏せれば**、時間をかせげる。けれども、外の人は「たいした脅威ではない」という説明を信じるしかない。

両社は方法を伏せ、自社のシステムの移行を2027年の前半までに早めると約束しました。Googleは12月27日、広く使われている暗号を破る手伝いを、最新のAIに断らせるしくみを入れ始めました。教科書にある暗号の勉強や、守るための作業は、これまでどおり頼めるとしています。まちがって断ることがあることも認めています。

AIの会社が、弱点を見つける側であり、使い方を制限する側でもある。その判断が妥当かを、外から確かめるしくみは、まだ整っていません。

## 見出しを読むときの3つの問い
次に「AIが○○を破った」という見出しを見たら、次の3つを探してみてください。

1. **だれが言っているか**: 見つけた本人か、政府か、それを伝える記事か。
2. **何が起きたか**: 理屈の上で道が見つかったのか、実験で成功したのか、被害が出たのか。
3. **自分は何をするのか**: 今回なら、答えは「更新を入れて、慌てて何も動かさない」。`,
    en: `## What happened in six days

Cryptography works where you do not see it. When you open your bank's site, send a message or update an app, it hides what is sent and checks that the other side is genuine. In early December 2026, a run of announcements concerned that foundation.

- **November 30**: Anthropic published four papers examining the mathematics of new cryptography. An independent group of 21 cryptographers judged that they came nowhere near threatening the standards now in use.
- **December 2**: the US National Security Agency (NSA) advised organizations with national security systems to move to **post-quantum cryptography** immediately. The same day, major AI and cloud companies backed a faster move in a joint statement.
- **December 5**: OpenAI and Anthropic issued a joint statement. While testing AI they had not released, researchers at each company had separately found weaknesses in some of the cryptography that protects the internet.

This is when headlines saying that "AI broke encryption" spread.

## Was it "broken"?

Put the statements and the advisory side by side, and what can and cannot be said comes apart.

**What is known**
- What was found are weaknesses in the underlying mathematics. The AI did not create them; they had always been there.
- The companies say they are not an immediate threat to the public. The NSA and two other US agencies also assessed that there was no immediate and widespread threat.
- The standards for post-quantum cryptography are not affected. The US National Institute of Standards and Technology (NIST), which set them, says it remains confident in their security.
- No case of actual harm from these weaknesses has been made public.

**What has not been made public**
- Which cryptography is affected, and how it is weak.
- How and when the weaknesses were found. The companies say that they are consulting the government and limiting who can see the findings.

So this was an announcement that a possible way in had been found, not that anyone's messages had been read. At the same time, outsiders cannot check it. Mozilla, which makes Firefox, wrote that it had not been told what was found, but that it understood there had been a substantial advance against at least one widely used system.

## Cryptography has two jobs

For what follows, it helps to separate the two jobs of cryptography.

- **Hiding the content**: making sure that someone who looks in along the way cannot read it.
- **Proving who it is**: checking with an electronic signature that the bank's site is genuine, or that an app update comes from the company that made it.

Hiding is the more urgent of the two, because someone can **steal now and read later**: store encrypted traffic and open it on the day a method exists. The longer a record has to stay secret, the more it matters to change early.

**Post-quantum cryptography** is a new generation built on mathematics believed to be hard even for future quantum computers. It began as preparation for those machines. Now there is a second reason: AI is speeding up mathematical research.

For hiding content, the change is already under way. According to Mozilla, 52% of the secure connections started by Firefox were protected by post-quantum cryptography as of December. It is used automatically between an up-to-date browser and a site that supports it, with no setting to change.

## What changes in daily life

### Do not stop updates
The change reaches you inside updates to your operating system, browser and apps. There is no screen where you choose your cryptography. **Leaving automatic updates on** is the most effective preparation. An old device that no longer gets updates will not get the new cryptography either.

### From March 2027, some sites will not open
From March 15, 2027, Chrome will no longer trust certificate authorities that sign with an older kind of key (P-256). A site that has not replaced its certificate will show a full-page warning. Edge and Apple's products plan to follow on the same day.

If you see the warning, close the page rather than choosing to continue. The owner may simply have forgotten to replace the certificate, but a fake site shows the same screen.

### If you run a website
If your hosting or delivery service provides certificates automatically, it will usually replace them for you. Cloudflare says it will swap more than 100 million certificates by January 15. If you installed a certificate you bought yourself, check what its issuer says.

### Do not answer messages that ride on the news
When the crypto exchange Binance announced its own move in December, it warned of scams that call themselves a "quantum upgrade."

- If a message says that encryption has been broken and you must move your assets, suspect a scam.
- If anyone asks for a private key or recovery words, do not give them, whoever it is.
- If a message claims to be from a bank or an exchange, do not press its link. Open the app you always use and check there.

## What Japan's government is doing
On December 25 the government ordered that high-priority information systems move to post-quantum cryptography by 2031. Until then the general target had been 2035. Which systems count is still to be decided, and the My Number Card is among the things being studied. The order sets no deadline for companies or individuals.

## What should be done with a weakness once it is found?
There is a question here with no settled answer.

- **If it is published**, everyone can check it and prepare. It also shows the way to those who would misuse it.
- **If it is withheld**, that buys time. But outsiders have to take the word of those who say it is not much of a threat.

The two companies are withholding the method and promised to finish moving their own systems in the first half of 2027. On December 27 Google began adding safeguards that make its latest AI refuse to help break widely used cryptography. It says that studying textbook cryptography and defensive work remain possible, and it admits that the AI will sometimes refuse by mistake.

AI companies find the weaknesses, and they also decide how their AI may be used. There is not yet an established way for outsiders to check whether those decisions are sound.

## Three questions for a headline
The next time you see a headline saying that AI broke something, look for these three things.

1. **Who says so**: the people who found it, a government, or an article passing it on?
2. **What happened**: was a way found in theory, did an experiment succeed, or was someone harmed?
3. **What should I do**: this time, the answer is "install updates, and do not move anything in a hurry."`,
  },
  quiz: [
    {
      kind: "single",
      prompt: {
        ja: "2026年12月5日のOpenAIとAnthropicの共同声明の内容として合うものは？",
        en: "Which of these matches the joint statement by OpenAI and Anthropic on December 5, 2026?",
      },
      choices: [
        { ja: "すべての暗号が破られ、銀行の通信が読まれた", en: "All cryptography was broken and bank traffic was read" },
        {
          ja: "一部の暗号の数学に弱点を見つけた。差し迫った脅威ではなく、方法は公表しない",
          en: "Weaknesses were found in the mathematics of some cryptography; there is no immediate threat, and the method is not being published",
        },
        { ja: "耐量子暗号の規格に欠陥が見つかった", en: "A flaw was found in the post-quantum standards" },
      ],
      correctIndex: 1,
      explanation: {
        ja: "見つかったのは、一部の暗号の弱点です。耐量子暗号の規格には影響しないとされ、実際の被害も公表されていません。どの暗号かは伏せられています。",
        en: "The weaknesses are in some cryptography only. The post-quantum standards are said to be unaffected, and no harm has been made public. Which cryptography it is has been withheld.",
      },
    },
    {
      kind: "single",
      prompt: {
        ja: "量子コンピューターがまだ解けないうちから、通信の暗号を替えておく理由は？",
        en: "Why change the cryptography that hides traffic before a quantum computer can break it?",
      },
      choices: [
        { ja: "新しい暗号のほうが、画面の表示が速くなるから", en: "Because pages load faster with the new cryptography" },
        {
          ja: "いま盗んでおいた通信を、解く方法ができた日に読まれるおそれがあるから",
          en: "Because traffic stolen now could be read on the day a method exists",
        },
        { ja: "古い暗号は、法律で使用が禁止されたから", en: "Because the law has banned the old cryptography" },
      ],
      correctIndex: 1,
      explanation: {
        ja: "「いま盗んで、あとで読む」ことができるので、長く秘密にしたいものほど早く替える意味があります。",
        en: "Someone can steal now and read later, so the longer something must stay secret, the more it matters to change early.",
      },
    },
    {
      kind: "boolean",
      prompt: {
        ja: "「暗号が破られたので、資産を安全な口座へ移してください」という連絡が来たら、早く移したほうがよい。",
        en: "If a message says that encryption has been broken and asks you to move your assets to a safe account, you should move them quickly.",
      },
      answer: false,
      explanation: {
        ja: "ニュースに便乗した詐欺を疑ってください。リンクは押さず、いつものアプリから確かめます。秘密鍵や復元用の単語は、だれにも教えません。",
        en: "Suspect a scam riding on the news. Do not press the link; check in the app you always use. Never give anyone a private key or recovery words.",
      },
    },
  ],
  sources: [
    {
      label: "Anthropic: Joint statement on recent advances in cryptography（2026-12-05）",
      url: "https://www.anthropic.com/news/joint-statement-cryptography",
    },
    {
      label: "ITmedia NEWS: 米国家安全保障局（NSA）、耐量子暗号への移行を急ぐよう勧告（2026-12-03）",
      url: "https://www.itmedia.co.jp/news/article/2612/03/2000003670/",
    },
    {
      label: "piyolog: AI企業が開示した暗号解析進展と耐量子暗号への移行前倒しについてまとめてみた（2026-12-06）",
      url: "https://piyolog.hatenadiary.jp/entry/2026/12/06/182337",
    },
    {
      label: "NIST: Statement on the implications of recent research on cryptographic security（2026-12-03）",
      url: "https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security",
    },
    {
      label: "Mozilla: Post-quantum transition（2026-12-03）",
      url: "https://blog.mozilla.org/en/mozilla/post-quantum-transition/",
    },
    {
      label: "Google: Keeping HTTPS connections safe in Chrome（2026-12-03、12-11更新）",
      url: "https://blog.google/security/keeping-https-connections-safe-in-chrome/",
    },
    {
      label: "PPC Land: Cloudflare swaps the locks on more than 100 million web certificates（2026-12）",
      url: "https://ppc.land/cloudflare-swaps-the-locks-on-more-than-100-million-web-certificates/",
    },
    {
      label: "CRYPTO TIMES: 「量子アップグレード」詐欺に注意、バイナンスが資産移行を発表（2026-12-07）",
      url: "https://crypto-times.jp/news-binance-quantum-cold-wallet/",
    },
    {
      label: "innovaTopia: 首相、優先度の高い政府システムを2031年までに耐量子暗号へと指示（2026-12）",
      url: "https://innovatopia.jp/cyber-security/cyber-security-news/124146/",
    },
    {
      label: "Google DeepMind: Dedicated cryptanalysis safeguards for Gemini（2026-12-27）",
      url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
    },
  ],
  lastVerified: "2026-12-28",
  glossaryRefs: ["post-quantum-cryptography"],
};
