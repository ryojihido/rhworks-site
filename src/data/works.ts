interface Volume {
  number: number;
  image: string;
  url: string;
  previewUrl?: string;
  digital?: boolean;
  published?: string;
  isbn?: string;
}

// 作品・版ごとに1件。巻を追加するときは volumes に追記する。
export type WorkItem = {
  slug: string;
  type: 'ComicSeries' | 'Book' | 'CreativeWork';
  title: string;
  subtitle?: string;
  penName: '氷堂リョージ' | '氷堂涼二';
  role: string;
  originalAuthor?: string;
  otherCredits?: string[];
  related: string[];
  format: string;
  publisher?: string;
  imprint?: string;
  organization?: string;
  edition?: string;
  otherEdition?: string;
  summary: string;
  detailNote?: string;
  modalImageContain?: boolean;
  previewPages?: string[];
  ctaLabel?: string;
  takecomiUrl?: string;
  takecomiBanner?: string;
  takecomiComment?: string;
} & (
  | { image: string; url: string; volumes?: never }
  | { volumes: [Volume, ...Volume[]] }
);

const rawWorks: WorkItem[] = [
  {
    slug: "takao-highheel",
    type: "ComicSeries",
    penName: "氷堂リョージ",
    role: "漫画",
    related: ["takao-midori", "harapeko-vampino"],
    title: "高尾の天狗と脱・ハイヒール",
    url: "https://amzn.to/3VfQLyG",
    image: "takao_highheel.jpg",
    format: "初心者登山4コマ",
    imprint: "バンブーコミックス",
    publisher: "竹書房",
    summary: "ワガママ三十路OL、御岳ノリコ。彼氏にフラれ傷心プチ旅行で向かった先は、登山者数世界一を誇る高尾山! そこで出会った一匹の子天狗が、ノリコの生活を一変させる…!? 子天狗とOLの清く正しい初心者登山4コマ!",
    previewPages: Array.from({ length: 6 }, (_, index) => `/images/previews/takao_highheel/${String(index + 1).padStart(2, '0')}.jpg`),
    ctaLabel: "コミックスを買う",
  },
  {
    slug: "takao-midori",
    type: "ComicSeries",
    penName: "氷堂リョージ",
    role: "漫画",
    related: ["takao-highheel"],
    title: "高尾の天狗とミドリの平日",
    url: "https://amzn.to/3VlnXoA",
    image: "takao_midori.jpg",
    format: "高尾山4コマ",
    imprint: "バンブーコミックス",
    publisher: "竹書房",
    summary: "三国ミドリ25歳、断れない系女子。ドタキャンされてぼっちで登ったのは、ギネスが認める登山客数世界一の山・高尾山。一人ビアマウントを満喫しようとしたら目の前に天狗の子が現れて、何故か懐かれた!?",
    previewPages: Array.from({ length: 10 }, (_, index) => `/images/previews/takao_midori/${String(index + 1).padStart(2, '0')}.jpg`),
    ctaLabel: "コミックスを買う",
  },
  {
    slug: "mayu",
    type: "ComicSeries",
    penName: "氷堂リョージ",
    role: "漫画",
    related: ["kuzu-ouji", "mothphilia"],
    edition: "竹書房版",
    otherEdition: "mayu-authors-edition",
    detailNote: "全5巻完結。紙の本をお探しの方は、1・2巻は竹書房版、3〜5巻は著者制作版をご覧ください。",
    title: "虫の皇女マユの旅",
    url: "https://amzn.to/3yDEg7f",
    image: "mushi_mayu.jpg",
    format: "異種族交流ファンタジー",
    imprint: "バンブーコミックス 異世界BC",
    publisher: "竹書房",
    summary: "ヒトが地上の支配者となった時代、偉大な魔法使いが「ヒト化の秘術」を生み出した。虫とヒトが世界を紡ぐ、異種族交流ファンタジー開幕!!",
    previewPages: Array.from({ length: 33 }, (_, index) => `/images/previews/mushi_mayu/${String(index + 1).padStart(2, '0')}.jpg`),
    takecomiUrl: "https://takecomic.jp/series/6ea1aceba5002",
    takecomiBanner: "/images/previews/kuzu_ouji/takecomi.png",
    takecomiComment: "竹コミ！でカムバック連載中。会員登録すれば毎日無料で読める！最新話をチェック！",
  },
  {
    slug: "mayu-authors-edition",
    type: "ComicSeries",
    penName: "氷堂リョージ",
    role: "漫画・著者制作",
    related: ["mothphilia"],
    edition: "著者制作版（紙の3〜5巻）",
    otherEdition: "mayu",
    detailNote: "紙の1・2巻は竹書房版です。電子版も竹書房から全5巻出ています。",
    ctaLabel: "紙版をAmazonで見る",
    title: "虫の皇女マユの旅-Author’s Edition-",
    url: "https://amzn.to/44gCjuo",
    image: "mushi_mayu_authors.jpg",
    format: "異種族交流ファンタジー",
    summary: "『虫の皇女マユの旅』の3〜5巻を、著者自らKDPのペーパーバックにまとめました。虫とヒトが世界を紡ぐ異種族交流ファンタジーの続きを、紙の本でもどうぞ。",
  },
  {
    slug: "jataka",
    type: "Book",
    penName: "氷堂リョージ",
    role: "漫画",
    related: ["okyou-ippo"],
    title: "ジャータカものがたり",
    url: "https://amzn.to/3R5k84i",
    image: "jataka.jpg",
    format: "宗教コミック",
    publisher: "曹洞宗宗務庁",
    summary: "曹洞宗の月刊誌『てらスクール』（2014・2015年度）で2年間連載された漫画『ジャータカ物語』を、てらスクール選書6として刊行。子どもから大人まで楽しめる1冊です。",
  },
  {
    slug: "panaou-bamboo",
    type: "ComicSeries",
    penName: "氷堂リョージ",
    role: "漫画",
    related: ["rippana-ou-shueisha"],
    edition: "竹書房版（bamboo edition）",
    title: "ぱな王 立派な王におなりなさいッ",
    url: "https://amzn.to/3Vi054X",
    image: "rippanaou_takeshobo.jpg",
    format: "ファンタジー",
    imprint: "バンブーコミックス",
    publisher: "竹書房",
    summary: "星界を追われた第一皇子のクロと、忠実な従者のユリ。奪われたクロの命のカケラを探して世界中を旅し、辿り着いた日本で彼らは――!?",
    previewPages: Array.from({ length: 16 }, (_, index) => `/images/previews/panaou_bamboo/${String(index + 1).padStart(2, '0')}.jpg`),
    ctaLabel: "コミックスを買う",
  },
  {
    slug: "mothphilia",
    type: "Book",
    penName: "氷堂涼二",
    role: "イラスト・漫画",
    related: ["mayu"],
    title: "MOTHPHILIA-氷堂涼二蛾集-",
    url: "https://amzn.to/3VeULzo",
    image: "mothphilia.jpg",
    format: "イラスト&コミック",
    publisher: "一二三書房",
    summary: "自身のホームページ「氷堂涼二のドゥオアダイ」で公開していたかわいい蛾の擬人化イラスト、漫画に加え、描き下ろし漫画、インタビューを収録。蛾萌えの世界へようこそ!",
  },
  {
    slug: "india",
    type: "Book",
    penName: "氷堂リョージ",
    role: "写真",
    related: ["mothphilia"],
    title: "RHworks Unlimited INDIA",
    url: "https://amzn.to/40G6qtO",
    image: "india.jpg",
    format: "写真コレクション",
    publisher: "RHworks",
    summary: "200↑ページに詰め込んだ古い旅の写真。著者が約20年前のインド旅行中に撮影した写真をスキャンしてまとめたアマチュア写真コレクションです。",
    modalImageContain: true,
  },
  {
    slug: "kazunosuke",
    type: "Book",
    penName: "氷堂リョージ",
    role: "漫画",
    related: ["jataka"],
    otherCredits: ["監修　かずのすけ"],
    title: "マンガでわかる かずのすけ式美肌化学のルール",
    url: "https://amzn.to/3yBSW6N",
    image: "kazunosuke.jpg",
    format: "実用コミック",
    publisher: "KADOKAWA",
    summary: "Ameba美容ブログ1位、月間500万アクセス、著者本累計15万部突破の美容化学者・かずのすけによる「美肌化学」的メソッドがマンガで登場! 「ちょっと難しい」をマンガでわかりやすく、「美肌化学」がどこよりも優しく学べる一冊です。",
  },
  {
    slug: "okyou-ippo",
    type: "Book",
    penName: "氷堂涼二",
    role: "画",
    related: ["jataka"],
    otherCredits: ["著　いけだ ろさん", "画　Lei（共同）"],
    title: "おきょうのいっぽ",
    url: "https://amzn.to/4cOcRkM",
    image: "okyou_ippo.jpg",
    format: "仏教入門",
    publisher: "曹洞宗宗務庁",
    summary: "『般若心経』『延命十句観音経』『舎利礼文』の三つのお経を、子どもたちにも分かりやすく解説した本。もちろん大人の方にも「やさしいお経の本」として、家族がともに、仏教を学び、豊かな宗教情操を育むために、楽しくお読みいただけます。",
  },
  {
    slug: "macross-frontier-diaries",
    type: "Book",
    penName: "氷堂涼二",
    role: "挿絵",
    related: ["macross-frontier-memories", "macross-sms"],
    otherCredits: ["著　小太刀右京"],
    title: "マクロスＦ フロンティア・ダイアリーズ",
    url: "https://amzn.to/4aTd9CF",
    image: "macross_diayies.jpg",
    format: "ノベル挿絵",
    imprint: "角川スニーカー文庫",
    publisher: "KADOKAWA",
    summary: "焼きそば作りでランカとシェリルが激突! ミシェルとクランが2人きりで秘密の任務!! そしてアルトの父、嵐蔵とイサム・ダイソンの物語も再び!? 戦いの合間の青春を描く、マクロスＦアナザーストーリーズ第2弾!",
  },
  {
    slug: "macross-frontier-memories",
    type: "Book",
    penName: "氷堂涼二",
    role: "挿絵",
    related: ["macross-frontier-diaries", "macross-sms"],
    otherCredits: ["著　小太刀右京"],
    title: "マクロスF フロンティア・メモリーズ",
    url: "https://amzn.to/3KEeu5D",
    image: "macross_memories.jpg",
    format: "ノベル挿絵",
    imprint: "角川スニーカー文庫",
    publisher: "KADOKAWA",
    summary: "美星学園の修学旅行で温泉旅艦“熱海”へやってきたアルトたち。ところが宇宙船が反フォールド主義者に乗っ取られ!? 書き下ろしを含む全6編を収録。戦いの合間の青春を描く「マクロスF」オリジナルストーリー!",
  },
  {
    slug: "renai-domari",
    type: "ComicSeries",
    penName: "氷堂リョージ",
    role: "漫画",
    related: ["heaven-keibi", "rippana-ou-shueisha"],
    title: "恋愛どまりでいいんですか？",
    url: "https://amzn.to/3UZlheT",
    image: "ren_ai_domari.jpg",
    format: "少女マンガ",
    imprint: "マーガレットコミックスDIGITAL",
    publisher: "集英社",
    summary: "周りのみんなは“恋愛”してるのに、自分はできておらず焦る泉。テンパって告白するからいつも玉砕してしまう。そんなある日、大きなキャンバスを持った男の人とぶつかって…？ 恋にルールなんてない! 氷堂リョージのココロが触れあう物語。一部シーンをフルカラーでお届け!",
  },
  {
    slug: "rippana-ou-shueisha",
    type: "ComicSeries",
    penName: "氷堂涼二",
    role: "漫画",
    related: ["panaou-bamboo"],
    edition: "集英社版",
    title: "立派な王におなりなさいッ",
    url: "https://amzn.to/3KimAAn",
    image: "rippanaou_shueisha.jpg",
    format: "少女マンガ",
    imprint: "マーガレットコミックスDIGITAL",
    publisher: "集英社",
    summary: "超過保護なユリは、天使のような笑顔がかわいいクロと【命の断片】を求めて世界中を旅し、今は日本に定住していた。のんびりと過ごしていた2人だったが、ある日突然ユリの目の前でクロに異変が!? 痛快主従カンケイ☆第1巻!",
  },
  {
    slug: "heaven-keibi",
    type: "ComicSeries",
    penName: "氷堂涼二",
    role: "漫画",
    related: ["renai-domari"],
    title: "（有）ヘヴン警備←ブラック",
    url: "https://amzn.to/3WWhrFO",
    image: "heaven_keibi.jpg",
    format: "少女マンガ",
    imprint: "マーガレットコミックスDIGITAL",
    publisher: "集英社",
    summary: "超! 世間知らずなお坊ちゃん・雛太は、立派な大人になるため警備会社のバイト面接に向かった。そこで出会った早々、ダメな大人・土方にカツアゲされる!?!? こんな大人にはならないぞ! と思っていたけど助けられ、ちょっとだけかっこいいところもある土方に雛太は……。ひとクセもふたクセもあるブラック企業の警備会社で雛太の体当たりバイト生活がスタートした――!",
  },
  {
    slug: "kissaki-sanzun",
    type: "Book",
    penName: "氷堂涼二",
    role: "漫画",
    related: ["harapeko-vampino"],
    title: "切っ先3寸",
    url: "https://amzn.to/3UZl1wr",
    image: "kissaki_sanzun.jpg",
    format: "学園剣道",
    imprint: "花とゆめコミックス",
    publisher: "白泉社",
    summary: "女子の言いなりなドレイ体質だけど剣道に夢中なヤサオ。冴えない同級生、佐々が実はすごい剣士だったと知って…? 剣道部ボーイズ・グラフィティ!!",
  },
  {
    slug: "harapeko-vampino",
    type: "ComicSeries",
    penName: "氷堂涼二",
    role: "漫画",
    related: ["takao-highheel", "kissaki-sanzun"],
    title: "はらぺこバンピーノ",
    url: "https://amzn.to/3KfUXrX",
    image: "harapeko.jpg",
    format: "少女マンガ・もんすたーずコメディ",
    imprint: "花とゆめコミックス",
    publisher: "白泉社",
    summary: "平凡を好む高2男子・創介は、押しかけてきたチビっこ吸血鬼3匹の、保護者兼エサになる羽目に…!? メイワク可愛い★もんすたーずコメディ!",
  },
  {
    slug: "my-nanny",
    type: "ComicSeries",
    penName: "氷堂涼二",
    role: "漫画",
    related: ["harapeko-vampino"],
    title: "空から！ マイ☆NANNY",
    url: "https://amzn.to/4dq9C3x",
    image: "nanny.jpg",
    format: "育児ファンタジー",
    imprint: "シルフコミックス",
    publisher: "KADOKAWA",
    summary: "セントデーン王国の小さな港町・アドルプール。そこへある日、空から1人の青年が降ってきた! 彼は両親不在のバギンズ家で、3人兄弟の世話をするため派遣された家政夫。傘を広げて空を飛ぶ、心優しい育児男子・ヴィクターがたっぷりの愛と勇気と異常な魔法で子供たちを育てます!",
  },
  {
    slug: "macross-sms",
    type: "Book",
    penName: "氷堂涼二",
    role: "漫画",
    related: ["macross-frontier-diaries", "macross-frontier-memories"],
    title: "マクロスＦ　Ｓ．Ｍ．Ｓ☆物語",
    url: "https://amzn.to/3yAnntX",
    image: "macross_sms.jpg",
    format: "コミカライズ",
    imprint: "角川コミックス・エース",
    publisher: "角川書店",
    summary: "アルト、ミシェル、ルカ……vsヴァジュラ戦最終決戦直前までの少年たちの戻らない日々を追いかける!",
  },
  {
    slug: "tsubakiyama",
    type: "ComicSeries",
    penName: "氷堂涼二",
    role: "漫画",
    related: ["kissaki-sanzun"],
    title: "椿山の鐘が鳴る！",
    url: "https://amzn.to/48nuLI3",
    image: "tsubaki_yama.jpg",
    format: "学園ドラマ",
    imprint: "あすかコミックスDX",
    publisher: "KADOKAWA",
    summary: "特進科と普通科に分断されている椿山高校。普通科のメグルは、特進科とも仲良くできればいいと思っていた。ある日、渡り廊下で特進科のマナトと出会い、メグルは意気投合! そのことで特進科と普通科の交流が始まった。",
  },
  {
    slug: "tempus-quovadis",
    type: "ComicSeries",
    penName: "氷堂涼二",
    role: "漫画",
    related: ["zetsumetsu-hero"],
    title: "TEMPUS:QUOVADIS (テンプス:クォヴァディス)",
    url: "https://amzn.asia/d/aolIHae",
    image: "tempus.jpg",
    format: "ダークファンタジー",
    imprint: "ウィングス・コミックス",
    publisher: "新書館",
    summary: "「魔術」は、誰の目にも顕現する。文明の絶頂期にあった星の半分を滅ぼした未曾有の災厄「Overture」。人々は科学も祈る神も失った。人心も大地も荒れ果てた世界を、魔術士・ラシードと幼い少年・ニルスは駆ける。",
    detailNote: "未完作品です。",
  },
  {
    slug: "nadepro",
    type: "ComicSeries",
    penName: "氷堂涼二",
    role: "漫画・キャラクターデザイン",
    related: ["macross-sms"],
    otherCredits: ["原案　元氣プロジェクト"],
    title: "ナデプロ!!",
    url: "https://amzn.asia/d/0GyK6XQ",
    image: "nadepro.jpg",
    format: "コミカライズ",
    imprint: "UN POKO COMICS",
    publisher: "新書館",
    summary: "都内某所にある声優事務所、『ナデシコプロダクション』。そこへオーディションを経てやってきた新人声優、人見克也、南雲健太、甲斐由直の3人に、とんでもないマネージャーが付くことになってしまった! その男の名は……『樋口龍』!! 声優業界を舞台に繰り広げられる新感覚! ドラマCD『ナデプロ!!』を、キャラクターデザイン担当の氷堂涼二が堂々漫画化!!",
  },
  {
    slug: "zetsumetsu-hero",
    type: "ComicSeries",
    penName: "氷堂涼二",
    role: "漫画",
    related: ["tempus-quovadis"],
    title: "天然!絶滅ヒーロー!!",
    url: "https://amzn.asia/d/9S7Wjuv",
    image: "zetsumetsu-hero.jpg",
    format: "コメディ",
    imprint: "ウィングス・コミックス",
    publisher: "新書館",
    summary: "『ちきゅうをまもる、ヒーローとうじょう!』。そんな地球の子供番組を夢中で見ていたバズー星の少年・カシエルは、すくすく育ち、地球を侵略する、立派な将軍になったのです。同僚は、わがまま王女とぽよよん参謀。頼りなさにめまいを覚えつつ、それでも降り立った地球。そこには……OH! NO!! ヒーローがいなかったのです!!",
  },
  {
    slug: "komapon",
    penName: "氷堂リョージ",
    type: "CreativeWork",
    role: "キャラクターデザイン",
    related: ["nadepro"],
    title: "駒沢学園女子中学校・高等学校公式キャラクター「こまぽん」",
    url: "https://www.komajo.ac.jp/jsh/index.html",
    image: "komajo_jsh_komapon.jpg",
    ctaLabel: "学園公式サイトで見る",
    format: "公式キャラクター",
    organization: "駒沢学園女子中学校・高等学校",
    summary: "母校の公式キャラクターをデザインしました。",
    detailNote: "2025年、学園全体の公式キャラクターに昇進しました。",
    modalImageContain: true,
  },
  {
    slug: "kuzu-ouji",
    type: "ComicSeries",
    title: "クズ王子やりなおす！",
    subtitle: "～ざまぁされて死んだけど、今度は筋書きブチ壊して生き延びる～",
    penName: "氷堂リョージ",
    role: "漫画",
    originalAuthor: "江本マシメサ",
    format: "コミカライズ",
    imprint: "バンブーコミックス BCf",
    publisher: "竹書房",
    related: ["mayu", "macross-sms"],
    summary: "「世界は、もう108回以上消されているーー。ざまぁされるはずのクズ王子、今度こそ運命に逆らう！」",
    volumes: [
      {
        number: 1, image: "kuzu_ouji.webp", url: "https://amzn.to/4vjp4VJ",
        published: "2026-04-03", isbn: "9784801989252",
      },
      {
        number: 2, image: "kuzu_ouji2.webp", url: "https://link.amazon/B05JzCngq",
        published: "2026-09-04", digital: true,
        previewUrl: "https://bookwalker.jp/dee48947e3-5ca9-4ad4-97cc-5770aa3b67ad/",
      },
    ],
    previewPages: Array.from({ length: 35 }, (_, index) => `/images/previews/kuzu_ouji/${String(index + 1).padStart(2, '0')}.jpg`),
    takecomiUrl: "https://takecomic.jp/series/fbd8defebb230",
    takecomiBanner: "/images/previews/kuzu_ouji/takecomi.png",
    takecomiComment: "竹コミ！で好評連載中。会員登録すれば毎日無料で読める！最新話をチェック！",
  },
];

export const isAmazonLink = (url: string) =>
  /^(?:www\.)?(?:amazon\.co\.jp|amzn\.to|amzn\.asia|link\.amazon)$/.test(new URL(url).hostname);

export const allWorks = rawWorks.map((work) => {
  const { url, image } = work.volumes ? work.volumes[0] : work;
  const isAffiliate = isAmazonLink(url);
  const publication = [work.imprint, work.publisher].filter(Boolean).join(' / ');
  const credits = [
    `${work.role}　${work.penName}`,
    work.originalAuthor && `原作　${work.originalAuthor}`,
    ...(work.otherCredits ?? []),
  ].filter((credit): credit is string => Boolean(credit));
  const byline = credits.join('　／　');

  return {
    ...work, url, image, isAffiliate, publication, credits, byline,
    href: `/works/${work.slug}/`,
    details: [byline, publication || work.organization, work.edition, work.detailNote].filter(Boolean),
    ctaLabel: work.ctaLabel ?? (isAffiliate ? 'Amazonで見る' : '公式サイトで見る'),
  };
});

export type Work = typeof allWorks[number];
const bySlug = new Map(allWorks.map(work => [work.slug, work]));

export function getWork(slug: string) {
  const work = bySlug.get(slug);
  if (!work) throw new Error(`作品が見つかりません: ${slug}`);
  return work;
}

for (const work of allWorks) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(work.slug) || bySlug.get(work.slug) !== work) {
    throw new Error(`作品 slug が不正または重複しています: ${work.slug}`);
  }
  work.related.forEach(getWork);
  if (work.otherEdition) getWork(work.otherEdition);
  const numbers = work.volumes?.map(volume => volume.number) ?? [];
  if (new Set(numbers).size !== numbers.length) throw new Error(`巻数の重複: ${work.slug}`);
}

export const featuredRecommendation = getWork('kuzu-ouji');
export const works = allWorks.filter(work => work !== featuredRecommendation);
