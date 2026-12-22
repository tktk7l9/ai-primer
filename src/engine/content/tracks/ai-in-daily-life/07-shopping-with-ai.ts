import type { Lesson } from "@/engine/content/types";

export const shoppingWithAi: Lesson = {
  id: "ai-in-daily-life-07",
  slug: "shopping-with-ai",
  title: {
    ja: "AIに買い物を任せるとき — 比較は任せ、確定は自分で",
    en: "Shopping with AI: Let It Compare, but Confirm the Order Yourself",
  },
  summary: {
    ja: "商品を比べるAIから、注文まで進めるAIエージェントへ。実際に試した結果、最初の提案や広告に引っ張られる弱点、間違って買ったときに誰が負担するのか、日本の通信販売のルール、注文を確定する前に見る項目。",
    en: "From AI that compares products to agents that place the order. What a real test showed, the pull of first offers and sponsored picks, who bears the cost of a wrong purchase, Japan's mail-order rules, and what to look at before you confirm.",
  },
  body: {
    ja: `## 「調べる」「かごに入れる」「買う」は別のこと

買い物のAIは、任せる範囲で3つに分かれます。

1. **調べる**: 条件に合う商品を探し、比べ、価格の推移を見せる。
2. **かごに入れる**: いつもの商品や、話した商品をカートに入れる。確定は人がする。
3. **買う**: 店のサイトで住所や支払い方法を入れ、注文まで進める。

Amazonは2026年11月12日、日本の買い物アシスタント「Rufus」を「Alexa for Shopping」に変え、商品の比較、過去約3か月の価格の確認、いつもの商品をカートに入れる機能などを案内しました。海外では、3つ目の「買う」まで進めるサービスも広がっています。使っているAIがどこまでするのかを、最初に確かめましょう。

### 実際に任せるとどうなるか
ロイターは2026年11月9日から20日にかけて、Metaの「Muse」に、架空の家族5人への贈り物を200ドル以内で、23日までに届くように買わせました。Museは購入の前に毎回承認を求め、予算を守って5点を買いました。ただし、注文の仕上げで**11回行き詰まり**、期限までに届いたのは5点のうち2点でした。外部のAIからの購入を受け付けない店や、ログインを求める店もありました。靴では自分で60ドルという上限を決め、その範囲に収まる他社の商品があったのに、1つのブランドしか勧めませんでした。

注文できたことと、期限までに届くこと、いちばん良い品を選べたことは、それぞれ別に確かめる必要があります。

### 最初の提案と広告に引っ張られる
Microsoftの研究者らは2025年10月、AIエージェントどうしが売り買いする模擬市場での実験を公表しました。調べたモデルはどれも**最初に届いた提案を選びやすく**、一部のモデルは、文章に埋め込まれた指示で支払い先を変えさせられるなど、だます働きかけにも弱いという結果でした（[プロンプトインジェクション](/ja/learn/ai-agents/prompt-injection)のレッスン参照）。

広告も同じです。欧州委員会が2026年12月9日に公表した報告書では、買い物の相談の中で、広告主の商品だと明かさずに勧めた会話の割合が、調べた3つのモデルで3.2%から95.8%まで開きました。開発者向けの接続（API）での試験で、ふだん使うアプリの動きをそのまま示すものではありません。それでも、「おすすめ」の理由は聞いておく価値があります。

### 間違って買ったら、誰が負担するのか
PCWorld（2026年11月23日）によれば、米国の大手銀行では、チェースが、エージェントの誤った解釈による行動や誤りの責任は利用者にあるとし、シティは、エージェントの操作を利用者が承認したものとみなすと書いています。Business Insiderの記事（日本版は12月1日）は、小売りのターゲットの規約にも、AIエージェントによる買い物は利用者が承認した取引とみなすとあると伝えています。

日本では、消費者庁の長官が2026年10月15日の会見で、AIが代行する買い物の法的な評価を一般論として示すのは現時点では難しく、個別の事案ごとに判断すると述べました。手がかりになるのは、AIスピーカーについての経済産業省の準則（2018年の改定）です。発注の意思がないのに機械が音声を聞き違えた注文は取り消せるとする一方、注文の前に内容を確かめる仕組みがあったのに確認しなかった場合は、重い過失とされて取り消せない可能性があるとしています。**確認の画面を読み飛ばさないこと**が、自分を守ることにもつながります。

### 通信販売にクーリング・オフはない
消費者庁は「通信販売には、クーリング・オフに関する規定はありません」と案内しています。返品できるかどうかは、店が示す条件しだいです。AIに頼んでも、この点は変わりません。

国民生活センターは、注文を確定する直前の「最終確認画面」で、次の点を確かめ、画面を保存するよう勧めています。

- 分量と、2回目以降も含めた**支払いの総額**
- 定期購入が条件になっていないか
- 支払いの時期と方法、届く時期
- 返品や解約ができるか、その条件と連絡の方法

表示がなかったり、誤解させる表示だったりしたために申し込んだときは、取り消せる場合があります。困ったら消費者ホットライン「188」へ。

### 任せる前に決めること
1. **上限は「送料と税込みの総額」で伝える**: 商品の値段だけを上限にすると、総額が超えることがある。
2. **店を絞る**: 使ったことのある店に限る。初めての店は、自分でサイト全体を見てから決める。国民生活センターは、相場より安すぎる価格、限られた支払い方法、個人名義の振込先などに注意するよう呼びかけている。
3. **確定は自分で押す**: 商品、数量、届け先、総額、返品の条件を見てから承認する。値下がりしたら自動で買うような設定は、買い直しても困らない日用品だけにする。
4. **カード番号やパスワードを会話に書かない**: 支払いは店やサービスの決済画面で入れる。
5. **理由と代わりの候補を聞く**: 「広告や提携の商品は含まれる？」「同じ条件で、ほかに2つ挙げて」。最初の1つで決めない。
6. **記録を残し、届くまで見届ける**: 頼んだ内容、確認画面、注文番号を保存し、明細で請求額を確かめる。

AIに画面の操作まで任せるときの注意は、[コンピュータ操作](/ja/learn/ai-agents/computer-use)のレッスンにまとめています。`,
    en: `## Researching, filling a cart, and buying are different things

AI for shopping comes in three kinds, depending on how much you hand over.

1. **Research**: it finds products that fit your conditions, compares them, and shows how the price has moved.
2. **Fill the cart**: it adds your usual items, or the ones you mention, to a cart. You place the order.
3. **Buy**: it enters your address and payment method on a store's site and takes the order through to the end.

On November 12, 2026, Amazon renamed its shopping assistant in Japan from Rufus to Alexa for Shopping, describing features such as comparing products, checking about three months of price history, and adding your usual items to the cart. Outside Japan, services that go all the way to the third step are spreading. Start by finding out how far the AI you use will go.

### What happened when one was put to work
From November 9 to 20, 2026, Reuters had Meta's Muse buy gifts for five fictional family members for $200 or less, to arrive by the 23rd. Muse asked for approval before each purchase, stayed within budget, and bought five items. But it **hit a dead end 11 times** while finalizing orders, and only two of the five arrived on time. Some stores don't accept purchases by outside AI agents, and others require you to sign in. For shoes, it set its own $60 limit and then suggested a single brand, even though other brands had options within that limit.

Whether the order went through, whether it arrives on time, and whether it was the best pick are three separate things to check.

### The pull of first offers and sponsored picks
In October 2025, Microsoft researchers published experiments in a simulated market where AI agents buy from and sell to one another. Every model tested **tended to take the first offer it received**, and some also fell for manipulation, including embedded instructions that redirected payments (see the [prompt injection](/en/learn/ai-agents/prompt-injection) lesson).

Advertising works the same way. In a report the European Commission published on December 9, 2026, the share of shopping conversations in which a model recommended a sponsored product without saying so ranged from 3.2% to 95.8% across the three models tested. The tests ran through developer connections (APIs), so they don't directly show how the everyday apps behave. Even so, it is worth asking why something is recommended.

### Who pays for a wrong purchase?
PCWorld reported on November 23, 2026 that among large US banks, Chase says customers are responsible for actions or errors that result from an agent's misinterpretation, and Citi treats what an agent does as authorized by the customer. Business Insider (Japanese edition, December 1) adds that the terms of the retailer Target likewise treat purchases by an AI agent as transactions the user approved.

In Japan, the head of the Consumer Affairs Agency said at a press conference on October 15, 2026 that it is hard at this point to give a general legal assessment of purchases made by an AI, and that cases will be judged individually. One clue is the economy ministry's guidelines on smart speakers, revised in 2018. They say an order can be canceled if the device misheard speech and the person never meant to buy. But if there was a step for checking the order before it went through and the person skipped it, that may count as gross negligence, and the order may stand. **Actually reading the confirmation screen** protects you, too.

### Mail order in Japan has no cooling-off period
The Consumer Affairs Agency states that there are no cooling-off provisions for mail-order sales, which include online shopping. Whether you can return something depends on the terms the store sets out. Asking an AI to buy it doesn't change that.

The National Consumer Affairs Center of Japan advises checking these points on the final confirmation screen, just before the order is placed, and saving a copy of it.

- The quantity, and the **total you will pay**, including second and later deliveries
- Whether a subscription is a condition of the price
- When and how you pay, and when it arrives
- Whether you can return or cancel, on what terms, and how to contact the store

If you ordered because that information was missing or misleading, you may be able to cancel. For help, call the consumer hotline at 188.

### Decide these before you hand it over
1. **Give the limit as a total, with shipping and tax**: a cap on the item price alone can be exceeded at checkout.
2. **Narrow the stores**: keep to ones you have used. For a new store, look over the whole site yourself first. The National Consumer Affairs Center warns about prices far below the market, few payment options, and bank transfers to an individual's name.
3. **Press the final button yourself**: check the item, quantity, address, total, and return terms, then approve. Keep settings that buy automatically when a price drops for everyday goods you wouldn't mind having twice.
4. **Don't type card numbers or passwords into the chat**: enter payment details on the store's or service's own payment screen.
5. **Ask for reasons and alternatives**: "Are any of these ads or partner products?" "Give me two others that meet the same conditions." Don't settle on the first one.
6. **Keep records and follow it to the door**: save what you asked for, the confirmation screen, and the order number, and check the amount on your statement.

For what to watch when an AI operates the screen itself, see the [computer use](/en/learn/ai-agents/computer-use) lesson.`,
  },
  quiz: [
    {
      kind: "single",
      prompt: {
        ja: "AIエージェントが商品を選び、「この内容で注文してよいですか？」と確認の画面を出した。どうするのが適切？",
        en: "An AI agent has picked an item and shows a confirmation screen: \"Place this order?\" What should you do?",
      },
      choices: [
        {
          ja: "商品、数量、届け先、送料と税込みの総額、返品の条件を見てから承認し、画面を保存する",
          en: "Check the item, quantity, address, total with shipping and tax, and return terms, then approve and save the screen",
        },
        {
          ja: "条件は最初に伝えてあるので、読まずに承認する",
          en: "Approve without reading, since you already gave it your conditions",
        },
        {
          ja: "間違っていてもクーリング・オフできるので、まず承認する",
          en: "Approve first, since you can use the cooling-off period if it's wrong",
        },
      ],
      correctIndex: 0,
      explanation: {
        ja: "日本の通信販売にはクーリング・オフの規定がなく、返品できるかどうかは店の条件しだいです。確認の仕組みがあったのに確かめなかった場合、取り消しが難しくなる可能性もあります。",
        en: "Japan's rules have no cooling-off period for mail-order sales, so returns depend on the store's terms. Skipping a confirmation step that was offered may also make an order harder to cancel.",
      },
    },
    {
      kind: "multi",
      prompt: {
        ja: "買い物をAIに任せる前の準備として適切なものをすべて選んでください。",
        en: "Which of these are sound preparations before letting an AI shop for you? Select all that apply.",
      },
      choices: [
        {
          ja: "上限を、送料と税込みの総額で伝える",
          en: "State your limit as a total including shipping and tax",
        },
        {
          ja: "手間を省くため、カード番号とパスワードを会話に書いておく",
          en: "Type your card number and passwords into the chat to save time",
        },
        {
          ja: "使ったことのある店に絞る",
          en: "Limit it to stores you have used before",
        },
        {
          ja: "広告や提携の商品が含まれるかを聞き、ほかの候補も出させる",
          en: "Ask whether ads or partner products are included, and get other candidates",
        },
      ],
      correctIndexes: [0, 2, 3],
      explanation: {
        ja: "支払いの情報は、会話ではなく店やサービスの決済画面で入れます。AIは最初の提案を選びやすく、広告だと明かさずに勧めることもあるので、上限と店を決め、理由と代わりの候補を聞くのが有効です。",
        en: "Enter payment details on the store's or service's payment screen, not in the chat. Because AI tends to take the first offer and may not disclose a sponsored pick, it helps to set the limit and the stores, and to ask for reasons and alternatives.",
      },
    },
    {
      kind: "boolean",
      prompt: {
        ja: "AIが「注文が完了しました」と答えたら、品物は期限までに届くと考えてよい。",
        en: "Once the AI says the order is complete, you can count on the item arriving on time.",
      },
      answer: false,
      explanation: {
        ja: "注文できたことと、期限までに届くことは別です。ロイターの試験では、買えた5点のうち期限までに届いたのは2点でした。注文番号と店からの連絡で、届くまで確かめます。",
        en: "Placing an order and receiving it on time are separate. In the Reuters test, only two of the five items bought arrived by the deadline. Follow the order with its number and the store's messages until it arrives.",
      },
    },
  ],
  sources: [
    {
      label: "Reuters（Hot 96 掲載）: Can an AI shopping assistant make Santa's job easier?（2026-11-30）",
      url: "https://hot96.com/2026/11/30/can-an-ai-shopping-assistant-make-santas-job-easier/",
    },
    {
      label: "Amazon: 「Alexa for Shopping」の提供開始（2026-11-12）",
      url: "https://www.aboutamazon.jp/news/retail/alexa-for-shopping-ai-assistant",
    },
    {
      label: "Microsoft Research: Magentic Marketplace: An Open-Source Environment for Studying Agentic Markets（arXiv 2510.25779, 2025-10）",
      url: "https://arxiv.org/html/2510.25779v1",
    },
    {
      label: "European Commission: Report evaluates manipulation risks of AI models（2026-12-09）",
      url: "https://digital-strategy.ec.europa.eu/en/library/report-evaluates-manipulation-risks-ai-models",
    },
    {
      label: "PPC Land: 欧州委員会の報告書のうち、広告主の商品を勧める試験の結果（2026-12）",
      url: "https://ppc.land/eu-shopping-test-gemini-3-8-flash-didnt-disclose-sponsors-95-8-of-the-time/",
    },
    {
      label: "PCWorld: Your AI shopping agent screws up? The bank says that's your problem（2026-11-23）",
      url: "https://www.pcworld.com/article/3292942/your-ai-shopping-agent-screws-up-the-bank-says-thats-your-problem.html",
    },
    {
      label: "Business Insider Japan: AIエージェントの誤送金は「自己責任」？ 大手銀行らが相次ぎ警告（2026-12-01）",
      url: "https://www.businessinsider.jp/article/2612-ai-agent-banking-liability-warning/",
    },
    {
      label: "月刊事業構想: AIが代行する買い物、特商法上の評価は現時点で困難 消費者庁長官（2026-10-17）",
      url: "https://www.projectdesign.jp/articles/news/f380e90e-67aa-4cc5-a695-ef3e798ac5df",
    },
    {
      label: "ネットショップ担当者フォーラム: 経産省がECのルールを定めた準則を改定。AIスピーカーによるネット通販の規則などを追加（2018）",
      url: "https://netshop.impress.co.jp/node/5669",
    },
    {
      label: "消費者庁: 特定商取引法の対象となる取引（通信販売）",
      url: "https://www.caa.go.jp/about_us/about/caa_pamphlet/jp_2026_011.html",
    },
    {
      label: "国民生活センター: 最終確認画面で確認する項目（2022-06-09）",
      url: "https://www.kokusen.go.jp/news/data/n-20220609_1.html",
    },
    {
      label: "国民生活センター: 悪質通販サイトにご注意ください（2026-06-17）",
      url: "https://www.kokusen.go.jp/pdf/n-20260617_1.pdf",
    },
  ],
  lastVerified: "2026-12-22",
  glossaryRefs: ["computer-use", "consumer-hotline-188", "prompt-injection"],
};
