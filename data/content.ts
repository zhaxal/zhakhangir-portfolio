import { Lang } from "@/contexts/language-context";

export type Localized = Record<Lang, string>;

/** Strings that are identical in both locales (proper nouns, tech names). */
const both = (value: string): Localized => ({ en: value, ja: value });

/*
 * Every user-facing string lives here, in both locales. The CV is the source
 * of truth for work history; keep this file in step with it.
 */

export const site = {
  name: { en: "Zhakhangir Anuarbek", ja: "ジャハンギル・アヌアルベク" } as Localized,
  role: { en: "Full-Stack Engineer", ja: "フルスタックエンジニア" } as Localized,
  location: { en: "Niigata, Japan", ja: "日本・新潟" } as Localized,
  email: "anuarbek.z.b@gmail.com",
  copyright: "© 2026 Zhakhangir Anuarbek",
};

export const links = [
  { label: "GitHub", href: "https://github.com/zhaxal" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zhakhangir/" },
];

export const ui = {
  language: { en: "Language", ja: "言語" },
};

export const profile: Localized = {
  en: "Full-stack software engineer specializing in TypeScript, React/Next.js, Node.js/NestJS, Python, and PostgreSQL. Shipped production web systems end to end, including KYC and channel-manager integrations for a short-term rental platform, a real-time MQTT fleet telematics system, an edge-AI smart camera web interface in Tokyo, and an internal financial operations app with deterministic AI ingestion. Currently based in Niigata, Japan and seeking a full-time engineering role (work visa sponsorship required).",
  ja: "TypeScript、React／Next.js、Node.js／NestJS、Python、PostgreSQLを専門とするフルスタックエンジニアです。短期賃貸プラットフォームの本人確認（KYC）とチャネルマネージャー連携、MQTTを使ったリアルタイムの車両テレマティクスシステム、東京でのエッジAIスマートカメラのWebインターフェース、AIで取り込んでも金額が変わらない社内向け財務管理アプリなど、本番環境で動くWebシステムを一貫して開発してきました。現在は新潟在住で、正社員のエンジニア職を探しています（就労ビザのスポンサーが必要です）。",
};

export const sections = {
  experience: { en: "Experience", ja: "職歴" },
  projects: { en: "Projects & Research", ja: "プロジェクト・研究" },
  papers: { en: "Papers & Presentations", ja: "論文・発表" },
  skills: { en: "Skills", ja: "スキル" },
  education: { en: "Education", ja: "学歴" },
  contact: { en: "Contact", ja: "連絡先" },
};

/**
 * A small image, or a muted loop with `image` as its poster, shown beside an
 * entry. The link opens the full-size version.
 */
export interface Media {
  image: string;
  video?: string;
  href: string;
  label: Localized;
  width: number;
  height: number;
}

/** A phrase that links out wherever it appears verbatim in an entry's bullets. */
export interface InlineLink {
  text: string;
  href: Localized;
}

const ivsKyoto: InlineLink = {
  text: "IVS 2026 Kyoto",
  href: {
    en: "https://www.ivs.events/en/about/ivs2026",
    ja: "https://www.ivs.events/about/ivs2026",
  },
};

export interface Job {
  id: string;
  company: string;
  href?: string;
  role: Localized;
  location: Localized;
  dates: Localized;
  points: Localized[];
  inlineLinks?: InlineLink[];
  media?: Media;
}

export const experience: Job[] = [
  {
    id: "looq",
    company: "LOOQ",
    href: "https://looq.jp",
    role: { en: "Software Engineer Intern", ja: "ソフトウェアエンジニア（インターン）" },
    location: { en: "Tokyo, Japan (hybrid)", ja: "東京（ハイブリッド）" },
    dates: { en: "Jun 2026 – Jul 2026", ja: "2026年6月 – 2026年7月" },
    inlineLinks: [ivsKyoto],
    media: {
      image: "/projects/looq/camera-thumb.jpg",
      href: "/projects/looq/camera.jpg",
      label: { en: "The smart camera", ja: "開発したスマートカメラ" },
      width: 320,
      height: 427,
    },
    points: [
      {
        en: "Built a portable, battery-powered smart camera on a Raspberry Pi with a Hailo NPU, running on-device computer vision models to measure visitor dwell time and attention.",
        ja: "Raspberry PiとHailo NPUを搭載した、バッテリー駆動の持ち運べるスマートカメラを開発。デバイス上でコンピュータビジョンのモデルを動かし、来場者の滞在時間と注目度を計測。",
      },
      {
        en: "Developed a mobile web interface served over the device's local Wi-Fi hotspot for standalone setup and control.",
        ja: "デバイス自身のWi-Fiホットスポットから配信するモバイル向けWebインターフェースを開発し、カメラ単体で設定・操作できるようにしました。",
      },
      {
        en: "Demonstrated the live prototype to visitors at the LOOQ booth at IVS 2026 Kyoto.",
        ja: "IVS 2026 KyotoのLOOQブースで、動作するプロトタイプを来場者にデモ。",
      },
    ],
  },
  {
    id: "apartx",
    company: "ApartX Ltd.",
    href: "https://apartx.co",
    role: { en: "Full-Stack Engineer", ja: "フルスタックエンジニア" },
    location: { en: "Astana, Kazakhstan", ja: "カザフスタン・アスタナ" },
    dates: { en: "Jun 2023 – Apr 2024", ja: "2023年6月 – 2024年4月" },
    points: [
      {
        en: "Integrated the biometric.vision API for automated selfie and government-ID verification, and implemented Channex webhooks as the single source of truth for Airbnb and Booking.com availability, eliminating double bookings.",
        ja: "自撮り写真と公的身分証による本人確認を自動化するため、biometric.vision APIを連携。また、ChannexのWebhookをAirbnb・Booking.comの空室状況の唯一の基準として実装し、ダブルブッキングをなくしました。",
      },
      {
        en: "Maintained cross-platform web and mobile features on a shared React, Apollo GraphQL, Meteor.js, MongoDB, Redis, and Cordova codebase, resolving stability issues in native mobile functionality.",
        ja: "React、Apollo GraphQL、Meteor.js、MongoDB、Redis、Cordovaの共通コードベースで、Webとモバイルの両方で動く機能を保守。ネイティブのモバイル機能の安定性の問題を解決。",
      },
    ],
  },
  {
    id: "aitu",
    company: "Astana IT University",
    href: "https://astanait.edu.kz/",
    role: {
      en: "Software Engineer (R&D), part-time",
      ja: "ソフトウェアエンジニア（研究開発、パートタイム）",
    },
    location: {
      en: "Astana, Kazakhstan (hybrid)",
      ja: "カザフスタン・アスタナ（ハイブリッド）",
    },
    dates: { en: "Aug 2022 – Aug 2023", ja: "2022年8月 – 2023年8月" },
    points: [
      {
        en: "Built a real-time fleet telematics and car-sharing platform for a government-funded Smart City research program using a NestJS backend, Next.js dashboard, and live GPS ingestion via the Flespi MQTT broker.",
        ja: "政府資金によるスマートシティ研究プログラム向けに、リアルタイムの車両テレマティクス・カーシェアリングプラットフォームを開発。NestJSのバックエンド、Next.jsのダッシュボード、Flespi MQTTブローカー経由のGPSデータのリアルタイム取り込みで構成。",
      },
      {
        en: "Integrated TomTom and Google Places APIs for road-snapped route tracking, real-time speeding detection, and a 0–10 driver eco-scoring engine measuring harsh braking, acceleration, cornering, refueling logs, and daily distance.",
        ja: "TomTomとGoogle PlacesのAPIを連携し、道路に沿わせた走行ルートの記録、リアルタイムの速度超過検知、急ブレーキ・急加速・急ハンドル・給油記録・1日の走行距離から運転を0〜10で評価するエコスコアリングエンジンを実装。",
      },
      {
        en: "Implemented non-overlapping driver handover sessions with auto-generated Word documents, end-to-end rental booking/cancellation flows, authentication, and an admin moderation panel.",
        ja: "時間が重ならないドライバーの引き継ぎセッションとWord文書の自動生成、レンタルの予約からキャンセルまでの一連のフロー、認証、管理者向けのモデレーション画面を実装。",
      },
    ],
  },
];

export interface EventSite {
  name: Localized;
  years: string;
  href: string;
  /** 320×200 screenshot in public/projects/thumbs/. */
  image: string;
}

export interface Project {
  id: string;
  title: Localized;
  /** The client, or the setting the work was done in. */
  context: Localized;
  contextHref?: string;
  dates: Localized;
  points: Localized[];
  link?: { href: string; label: Localized };
  /** Live sites that came out of the project, shown as thumbnails. */
  sites?: { id: string; note: Localized; items: EventSite[] };
  media?: Media;
}

export const projects: Project[] = [
  {
    id: "dauren",
    title: {
      en: "Renovation Accounting & Operations Platform",
      ja: "リフォーム会社向け会計・業務管理プラットフォーム",
    },
    context: both("Dauren Team"),
    contextHref: "https://daurenteam.kz/",
    dates: both("2026"),
    points: [
      {
        en: "Built an end-to-end internal web application with Next.js, TypeScript, and PostgreSQL replacing manual Excel and Google Sheets workflows for renovation estimates and payment tracking, including authentication, client progress portals, and overdue-payment reminders.",
        ja: "Next.js、TypeScript、PostgreSQLで社内向けWebアプリケーションを一貫して開発。リフォームの見積もりと支払い管理に使われていたExcelとGoogleスプレッドシートでの手作業を置き換え、認証、顧客向けの進捗ポータル、支払い遅延のリマインダーも実装。",
      },
      {
        en: "Engineered a deterministic Excel importer using the Gemini API that maps arbitrary estimate layouts into structured records while extracting prices and quantities directly from source cells so LLM output cannot alter financial totals.",
        ja: "Gemini APIを使った決定的なExcelインポーターを開発。どんなレイアウトの見積書も構造化データに変換しつつ、単価と数量は元のセルから直接取り出すため、LLMの出力で金額の合計が変わることはありません。",
      },
    ],
  },
  {
    id: "thesis",
    title: {
      en: "Low-Cost Tomato-Harvesting Robot Vision System",
      ja: "低コストなトマト収穫ロボットの視覚システム",
    },
    context: {
      en: "Master's thesis, Hitachi joint research",
      ja: "修士論文（Hitachiとの共同研究）",
    },
    dates: both("2024 – 2026"),
    points: [
      {
        en: "Developed a real-time Python stereo-vision subsystem (OpenCV, YOLO) running on OAK-D Lite and Raspberry Pi 4.",
        ja: "PythonでOpenCVとYOLOを用いたリアルタイムのステレオビジョン・サブシステムを開発。OAK-D LiteとRaspberry Pi 4上で動作。",
      },
      {
        en: "Achieved 3.1 cm mean absolute error in stereo depth estimation and 12–15 FPS detection (0.791 mAP@0.5), validated in a June 2026 greenhouse trial at Takagi Farm.",
        ja: "ステレオ深度推定で平均絶対誤差3.1 cm、物体検出で12〜15 FPS（mAP@0.5 0.791）を達成し、2026年6月にTakagi Farmの温室で行った実地試験で検証。",
      },
    ],
    media: {
      image: "/projects/thesis/demo-thumb.jpg",
      video: "/projects/thesis/demo-thumb.mp4",
      href: "/projects/thesis/demo.mp4",
      label: { en: "Detection demo, 10 s", ja: "検出デモ（10秒）" },
      width: 320,
      height: 312,
    },
  },
  {
    id: "mossport",
    title: {
      en: "Sports Event Platforms",
      ja: "スポーツイベント向けプラットフォーム",
    },
    context: {
      en: "Department of Sport of the City of Moscow",
      ja: "モスクワ市スポーツ局",
    },
    contextHref: "https://mossport.ru/",
    dates: { en: "Aug 2021 – Jun 2026", ja: "2021年8月 – 2026年6月" },
    points: [
      {
        en: "Built and maintained 10+ web apps for sports events in Moscow, used by 5,000+ participants. Owned the Next.js and TypeScript front end, Node.js REST APIs, PostgreSQL databases and Linux servers.",
        ja: "モスクワのスポーツイベント向けWebアプリを10件以上開発・保守し、5,000人以上が利用。Next.jsとTypeScriptのフロントエンド、Node.jsのREST API、PostgreSQLデータベース、Linuxサーバーを担当。",
      },
      {
        en: "Designed the APIs and database schemas for registration, point tracking, prize eligibility, and SMS and Telegram notifications, keeping results correct at events with 1,000 attendees.",
        ja: "参加登録、ポイント集計、賞品の受け取り資格の判定、SMSとTelegramによる通知のためのAPIとデータベーススキーマを設計し、参加者1,000人規模のイベントでも正確な結果を保ちました。",
      },
      {
        en: "Set up CI/CD with Coolify and Docker Compose: every change went through code review, and a deploy ran only after linting, type checks, builds and SQL migrations succeeded.",
        ja: "CoolifyとDocker ComposeでCI/CDを構築。すべての変更はコードレビューを経て、リント、型チェック、ビルド、SQLマイグレーションがすべて成功した場合のみデプロイされます。",
      },
    ],
    sites: {
      id: "sites",
      note: {
        en: "Public sites for seven of the apps:",
        ja: "うち7件の公開サイト：",
      },
      items: [
        {
          name: { en: '"On Your Marks!" Run', ja: "「位置について！」ランニング大会" },
          years: "2023–26",
          href: "https://running.mosgorsport.ru",
          image: "/projects/thumbs/zabeg.jpg",
        },
        {
          name: { en: "Ski Track of Russia", ja: "ロシア・スキートラック" },
          years: "2022–26",
          href: "https://ski.sport.mos.ru",
          image: "/projects/thumbs/ski.jpg",
        },
        {
          name: { en: "Labyrinth Orienteering", ja: "ラビリンス・オリエンテーリング" },
          years: "2022–25",
          href: "https://rogaine.mosgorsport.ru",
          image: "/projects/thumbs/rogaine.jpg",
        },
        {
          name: { en: "Nation's Cross", ja: "クロス・ネーション" },
          years: "2025",
          href: "https://cross.sport.mos.ru",
          image: "/projects/thumbs/cross.jpg",
        },
        {
          name: { en: "Moscow Interesting", ja: "「面白いモスクワ」街歩きクエスト" },
          years: "2025",
          href: "https://interesnaya.sport.mos.ru",
          image: "/projects/thumbs/interesnaya.jpg",
        },
        {
          name: { en: "Technical Sports Festival", ja: "テクニカルスポーツ・フェスティバル" },
          years: "2025",
          href: "https://tech-fest.sport.mos.ru",
          image: "/projects/thumbs/techfest.jpg",
        },
        {
          name: { en: "Ice of Our Hope", ja: "「私たちの希望の氷」スケート大会" },
          years: "2023–25",
          href: "https://led.sport.mos.ru",
          image: "/projects/thumbs/led.jpg",
        },
      ],
    },
  },
  {
    id: "toverlay",
    title: both("Toverlay"),
    context: {
      en: "Broadcast overlays for Podium Esports",
      ja: "Podium Esports向け配信オーバーレイ",
    },
    dates: both("2021"),
    points: [
      {
        en: "Built a local Go server and OBS browser overlays with animated HTML/CSS graphics and a control panel for live drift-competition broadcasts, with Google Sheets as the live data source.",
        ja: "ドリフト競技のライブ配信向けに、Go製のローカルサーバーと、アニメーション付きHTML/CSSグラフィックスと操作パネルを備えたOBS用ブラウザオーバーレイを開発。データソースにはGoogle Sheetsをリアルタイムで使用。",
      },
      {
        en: "Ran live shows of about 3 hours with around 100 concurrent viewers, with no crashes.",
        ja: "約3時間、同時視聴約100人のライブ配信で、一度も停止せずに稼働。",
      },
    ],
    link: {
      href: "https://youtu.be/D6BNq7bhOCg",
      label: { en: "Video on YouTube", ja: "YouTubeの動画" },
    },
  },
];

export interface Paper {
  title: string;
  venue: Localized;
  year: string;
  href: Localized;
}

export const papers: Paper[] = [
  {
    title: ivsKyoto.text,
    venue: {
      en: "Live demo of the smart camera at the LOOQ booth, Kyoto",
      ja: "LOOQブースでスマートカメラのライブデモ（京都）",
    },
    year: "2026",
    href: ivsKyoto.href,
  },
  {
    title: "Cost-Effectiveness of Remotely Sensed Data in Agriculture",
    venue: both("Chemical Engineering Transactions, vol. 103"),
    year: "2023",
    href: both("https://doi.org/10.3303/CET23103008"),
  },
  {
    title: "Integrated Monitoring System for Growing Grain Crops",
    venue: both("Chemical Engineering Transactions, vol. 103"),
    year: "2023",
    href: both("https://doi.org/10.3303/CET23103009"),
  },
  {
    title: "XX CIGR World Congress",
    venue: { en: "Poster presentation, Kyoto", ja: "ポスター発表（京都）" },
    year: "2022",
    href: both("https://cigr.org/node/720"),
  },
];

export const skills: { label: Localized; items: Localized }[] = [
  {
    label: { en: "Programming", ja: "プログラミング" },
    items: both("TypeScript, JavaScript, Python, SQL, HTML/CSS"),
  },
  {
    label: { en: "Frontend", ja: "フロントエンド" },
    items: both("React, Next.js, Apollo Client, Cordova"),
  },
  {
    label: { en: "Backend", ja: "バックエンド" },
    items: both(
      "Node.js, NestJS, REST APIs, GraphQL (Apollo), Meteor.js, MQTT, Webhooks"
    ),
  },
  {
    label: { en: "Data & Infra", ja: "データ・インフラ" },
    items: both("PostgreSQL, MongoDB, Redis, Docker, Linux, Git, CI/CD"),
  },
  {
    label: { en: "Languages", ja: "言語" },
    items: {
      en: "English (Business), Russian (Fluent), Kazakh (Fluent), Japanese (Basic)",
      ja: "英語（ビジネス）、ロシア語（流暢）、カザフ語（流暢）、日本語（初級）",
    },
  },
];

export interface School {
  name: Localized;
  href?: Localized;
  note?: Localized;
  degree: Localized;
  location: Localized;
  dates: Localized;
}

export const education: School[] = [
  {
    name: { en: "Niigata University", ja: "新潟大学" },
    href: {
      en: "https://www.niigata-u.ac.jp/en/",
      ja: "https://www.niigata-u.ac.jp/",
    },
    note: {
      en: "Japanese Government (MEXT) Scholarship",
      ja: "文部科学省国費外国人留学生",
    },
    degree: {
      en: "Master's degree, Graduate School of Science and Technology",
      ja: "大学院自然科学研究科 修士課程",
    },
    location: { en: "Niigata, Japan", ja: "新潟" },
    dates: { en: "Sep 2024 – Sep 2026", ja: "2024年9月 – 2026年9月" },
  },
  {
    name: { en: "Astana IT University", ja: "アスタナIT大学" },
    href: both("https://astanait.edu.kz/"),
    degree: {
      en: "Bachelor's degree in Software Engineering",
      ja: "ソフトウェア工学 学士",
    },
    location: { en: "Astana, Kazakhstan", ja: "カザフスタン・アスタナ" },
    dates: { en: "Sep 2019 – Jun 2022", ja: "2019年9月 – 2022年6月" },
  },
];

export const contact = {
  availability: {
    en: "Looking for a full-time engineering role in Japan.",
    ja: "日本での正社員のエンジニア職を探しています。",
  },
  emailLead: { en: "Email:", ja: "メール：" },
  formLead: {
    en: "Or leave a message here:",
    ja: "または、こちらからメッセージを送れます：",
  },
  emailLabel: { en: "Your email", ja: "メールアドレス" },
  messageLabel: { en: "Message", ja: "メッセージ" },
  send: { en: "Send", ja: "送信" },
  sending: { en: "Sending…", ja: "送信中…" },
  sent: {
    en: "Message sent. I'll reply within a few days.",
    ja: "送信しました。数日以内に返信します。",
  },
  again: { en: "Send another message", ja: "もう一通送る" },
  failed: {
    en: "Couldn't send. Try again, or email me directly.",
    ja: "送信できませんでした。再度お試しいただくか、直接メールしてください。",
  },
  timedOut: {
    en: "No response. Check your connection, or email me directly.",
    ja: "応答がありません。接続を確認するか、直接メールしてください。",
  },
  emailRequired: {
    en: "Email is required.",
    ja: "メールアドレスを入力してください。",
  },
  emailInvalid: {
    en: "Enter a valid email address.",
    ja: "有効なメールアドレスを入力してください。",
  },
  messageRequired: {
    en: "Message is required.",
    ja: "メッセージを入力してください。",
  },
  noScript: {
    en: "The form needs JavaScript. Email me instead.",
    ja: "フォームの送信にはJavaScriptが必要です。メールでご連絡ください。",
  },
};
