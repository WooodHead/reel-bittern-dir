import type { BillingCycle } from "../lib/catalog";

export interface ComparePair {
  slug: string;
  a: string;
  b: string;
  title: string;
  focus: string;
}

export interface BudgetScenario {
  slug: string;
  title: string;
  creators: number;
  channels: number;
  hoursMo: number;
  cycle: BillingCycle;
  persona: string;
}

export interface GuideMeta {
  slug: string;
  titleEn: string;
  titleZh: string;
  summaryEn: string;
  summaryZh: string;
  publishedDate: string;
}

export const COMPARE_PAIRS: ComparePair[] = [
  { slug: "loom-vs-tella", a: "loom", b: "tella", title: "Loom vs Tella", focus: "$18 Business seat vs $16 creator recording plan" },
  { slug: "loom-vs-zight", a: "loom", b: "zight", title: "Loom vs Zight", focus: "$18 Loom seat vs $9.95/user Zight async video" },
  { slug: "loom-vs-screenpal", a: "loom", b: "screenpal", title: "Loom vs ScreenPal", focus: "Team Loom seats vs $3–$8 budget screen capture" },
  { slug: "loom-vs-vmaker", a: "loom", b: "vmaker", title: "Loom vs Vmaker", focus: "Atlassian Loom seats vs $18/$24 flat-creator tiers" },
  { slug: "loom-vs-jumpshare", a: "loom", b: "jumpshare", title: "Loom vs Jumpshare", focus: "$18 Loom Business vs $12/user Jumpshare sharing" },
  { slug: "tella-vs-screen-studio", a: "tella", b: "screen-studio", title: "Tella vs Screen Studio", focus: "Browser recorder seat vs $9/mo annual macOS app" },
  { slug: "claap-vs-loom", a: "claap", b: "loom", title: "Claap vs Loom", focus: "$32/mo meeting-clip workspace vs $18 Loom seat" },
  { slug: "sendspark-vs-loom", a: "sendspark", b: "loom", title: "Sendspark vs Loom", focus: "Personalized sales video tier vs team Loom seats" },
  { slug: "wistia-vs-vimeo", a: "wistia", b: "vimeo", title: "Wistia vs Vimeo", focus: "$79 marketing video hub vs $9/$24.50/$71 Vimeo" },
  { slug: "wistia-vs-sproutvideo", a: "wistia", b: "sproutvideo", title: "Wistia vs SproutVideo", focus: "$79 Business tier vs $12/$35/$72 SproutVideo" },
  { slug: "vimeo-vs-sproutvideo", a: "vimeo", b: "sproutvideo", title: "Vimeo vs SproutVideo", focus: "Creator $9 annual vs $12–$72 business hosting" },
  { slug: "vimeo-vs-spotlightr", a: "vimeo", b: "spotlightr", title: "Vimeo vs Spotlightr", focus: "Seat-based Vimeo tiers vs $13/$21/$55 video host" },
  { slug: "sproutvideo-vs-dacast", a: "sproutvideo", b: "dacast", title: "SproutVideo vs Dacast", focus: "Marketing hosting vs $29/$99 streaming bandwidth" },
  { slug: "descript-vs-veed", a: "descript", b: "veed", title: "Descript vs VEED.io", focus: "$16/$24 AI script editor vs $13/$23 VEED seats" },
  { slug: "descript-vs-kapwing", a: "descript", b: "kapwing", title: "Descript vs Kapwing", focus: "Transcript-first editing vs $16/$50 browser studio" },
  { slug: "descript-vs-riverside", a: "descript", b: "riverside", title: "Descript vs Riverside", focus: "AI post-production vs $24/mo 4K remote recording" },
  { slug: "synthesia-vs-heygen", a: "synthesia", b: "heygen", title: "Synthesia vs HeyGen", focus: "$14/$44 annual avatar credits vs $24/$49 HeyGen" },
  { slug: "pictory-vs-fliki", a: "pictory", b: "fliki", title: "Pictory vs Fliki", focus: "$25 text-to-video tier vs $28/user Fliki seats" },
  { slug: "opusclip-vs-submagic", a: "opusclip", b: "submagic", title: "OpusClip vs Submagic", focus: "$14.50/$15 clip repurposing vs $12/$23 captions" },
  { slug: "veed-vs-kapwing", a: "veed", b: "kapwing", title: "VEED.io vs Kapwing", focus: "$13/$23 creator seats vs $16/$50 Kapwing plans" },
  { slug: "transistor-vs-buzzsprout", a: "transistor", b: "buzzsprout", title: "Transistor vs Buzzsprout", focus: "Unlimited shows $19/$49 vs $15/$25/$30 hosting" },
  { slug: "transistor-vs-captivate", a: "transistor", b: "captivate", title: "Transistor vs Captivate", focus: "$19 Starter vs $17/$44/$90 podcast growth plans" },
  { slug: "transistor-vs-castos", a: "transistor", b: "castos", title: "Transistor vs Castos", focus: "Multi-show audio/video vs $190/$490/$990 annual" },
  { slug: "podbean-vs-simplecast", a: "podbean", b: "simplecast", title: "Podbean vs Simplecast", focus: "$12/$17 unlimited hosting vs $13.50/$15 Simplecast" },
  { slug: "riverside-vs-captivate", a: "riverside", b: "captivate", title: "Riverside vs Captivate", focus: "4K studio ($24/mo) vs $17/$44 podcast growth host" },
  { slug: "streamyard-vs-restream", a: "streamyard", b: "restream", title: "StreamYard vs Restream", focus: "$14/$35 live studio vs $19/$49 multistream hub" },
  { slug: "streamyard-vs-onestream", a: "streamyard", b: "onestream", title: "StreamYard vs OneStream", focus: "Browser talk-show studio vs $10/$30 cloud live" },
  { slug: "ecamm-live-vs-streamyard", a: "ecamm-live", b: "streamyard", title: "Ecamm Live vs StreamYard", focus: "$16/$32 macOS studio vs browser-based live guests" },
  { slug: "obs-studio-oss-vs-owncast-oss", a: "obs-studio-oss", b: "owncast-oss", title: "OBS Studio vs Owncast", focus: "GPL-2.0 desktop capture vs MIT self-hosted server" },
  { slug: "peertube-oss-vs-mediacms-oss", a: "peertube-oss", b: "mediacms-oss", title: "PeerTube vs MediaCMS", focus: "AGPL-3.0 federated video vs self-hosted media portal" },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { slug: "solo-1c-1ch-annual", title: "Solo creator · 1 seat (annual)", creators: 1, channels: 1, hoursMo: 10, cycle: "annual", persona: "Founder recording product demos and one weekly show" },
  { slug: "solo-1c-1ch-monthly", title: "Solo creator · 1 seat (monthly)", creators: 1, channels: 1, hoursMo: 10, cycle: "monthly", persona: "Flexible month-to-month video tool trial" },
  { slug: "startup-3c-1ch-annual", title: "Startup · 3 creators (annual)", creators: 3, channels: 1, hoursMo: 20, cycle: "annual", persona: "Product and marketing trio shipping async demos" },
  { slug: "startup-3c-1ch-monthly", title: "Startup · 3 creators (monthly)", creators: 3, channels: 1, hoursMo: 20, cycle: "monthly", persona: "Checking annual discount savings for 3 video editors" },
  { slug: "mktg-5c-2ch-annual", title: "Marketing · 5 creators · 2 shows", creators: 5, channels: 2, hoursMo: 30, cycle: "annual", persona: "Content team running a branded podcast and YouTube clips" },
  { slug: "mktg-5c-2ch-monthly", title: "Marketing · 5 creators · 2 shows (mo)", creators: 5, channels: 2, hoursMo: 30, cycle: "monthly", persona: "Comparing monthly seat cash flow across editing tools" },
  { slug: "sales-10c-1ch-annual", title: "Sales enablement · 10 seats (annual)", creators: 10, channels: 1, hoursMo: 40, cycle: "annual", persona: "SDR and AE team sending Loom, Tella, or Zight recaps" },
  { slug: "sales-10c-1ch-monthly", title: "Sales enablement · 10 seats (mo)", creators: 10, channels: 1, hoursMo: 40, cycle: "monthly", persona: "Short-term outbound video pilot billed monthly" },
  { slug: "agency-8c-5ch-annual", title: "Agency · 8 editors · 5 channels", creators: 8, channels: 5, hoursMo: 80, cycle: "annual", persona: "Video agency managing multiple client podcast feeds" },
  { slug: "agency-8c-5ch-monthly", title: "Agency · 8 editors · 5 channels (mo)", creators: 8, channels: 5, hoursMo: 80, cycle: "monthly", persona: "Client-billed monthly software baseline" },
  { slug: "media-12c-4ch-annual", title: "B2B media · 12 creators · 4 shows", creators: 12, channels: 4, hoursMo: 120, cycle: "annual", persona: "In-house media desk producing interviews and clips" },
  { slug: "media-25c-6ch-annual", title: "Growth org · 25 creators (annual)", creators: 25, channels: 6, hoursMo: 150, cycle: "annual", persona: "Multi-region team comparing flat hubs vs per-seat video" },
  { slug: "enablement-50c-2ch-annual", title: "Mid-market · 50 creators (annual)", creators: 50, channels: 2, hoursMo: 200, cycle: "annual", persona: "Wide internal screen-recording rollout budget" },
  { slug: "enterprise-100c-3ch-annual", title: "Enterprise · 100 seats (annual)", creators: 100, channels: 3, hoursMo: 400, cycle: "annual", persona: "Matches Loom 100-user pricing benchmark ($18/$24)" },
  { slug: "podcast-1c-3ch-annual", title: "Podcast network · 3 shows (annual)", creators: 1, channels: 3, hoursMo: 15, cycle: "annual", persona: "Comparing unlimited-show hosts like Transistor and Captivate" },
  { slug: "podcast-2c-10ch-annual", title: "Podcast network · 10 shows (annual)", creators: 2, channels: 10, hoursMo: 50, cycle: "annual", persona: "Multi-show publisher scaling feed costs" },
  { slug: "ai-video-4c-2ch-annual", title: "AI explainers · 4 creators (annual)", creators: 4, channels: 2, hoursMo: 25, cycle: "annual", persona: "Training team evaluating Synthesia, HeyGen, Pictory, Fliki" },
  { slug: "ai-video-10c-2ch-annual", title: "AI explainers · 10 creators (annual)", creators: 10, channels: 2, hoursMo: 60, cycle: "annual", persona: "Comparing credit packs vs per-seat AI video tiers" },
  { slug: "clips-2c-2ch-annual", title: "Short clips · 2 creators (annual)", creators: 2, channels: 2, hoursMo: 40, cycle: "annual", persona: "Repurposing webinars via OpusClip, Submagic, and Descript" },
  { slug: "hosting-3c-1ch-annual", title: "Video hosting · 3 users (annual)", creators: 3, channels: 1, hoursMo: 10, cycle: "annual", persona: "Comparing Wistia Business ($79) vs Vimeo vs SproutVideo" },
  { slug: "live-2c-3ch-annual", title: "Live studio · 2 hosts · 3 streams", creators: 2, channels: 3, hoursMo: 20, cycle: "annual", persona: "Weekly multistream broadcast using StreamYard or Restream" },
  { slug: "live-5c-5ch-annual", title: "Live studio · 5 hosts · 5 streams", creators: 5, channels: 5, hoursMo: 50, cycle: "annual", persona: "Event team comparing browser studios vs Ecamm Live" },
  { slug: "oss-eval-20c-3ch-annual", title: "OSS vs SaaS · 20 creators (annual)", creators: 20, channels: 3, hoursMo: 100, cycle: "annual", persona: "Comparing $0 clean-SPDX licenses against commercial seats" },
  { slug: "compact-2c-1ch-annual", title: "Lean team · 2 creators (annual)", creators: 2, channels: 1, hoursMo: 10, cycle: "annual", persona: "Small SaaS duo selecting recorder + hosting combo" },
];

export const GUIDES: GuideMeta[] = [
  {
    slug: "screen-recording-and-video-hosting-pricing-2026",
    titleEn: "2026 Screen Recording & Business Video Hosting Pricing Guide",
    titleZh: "2026 异步录屏与企业视频托管定价指南",
    summaryEn: "Seat math across Loom ($18/$24), Tella, Zight, ScreenPal, Vmaker, Jumpshare, Wistia ($79/$329), Vimeo ($9/$24.50/$71), SproutVideo, Spotlightr, and Dacast.",
    summaryZh: "对比 Loom、Tella、Zight、ScreenPal、Wistia、Vimeo、SproutVideo 与 Dacast 的席位及带宽费用。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "ai-video-editors-and-avatar-pricing-2026",
    titleEn: "2026 AI Video Editors, Clips & Avatar Pricing Guide",
    titleZh: "2026 AI 视频剪辑、切片与数字人定价指南",
    summaryEn: "Compare Descript ($16/$24/$50), VEED ($13/$23), Kapwing, Synthesia ($14/$44), HeyGen ($24/$49), Pictory, Fliki, OpusClip, and Submagic.",
    summaryZh: "拆解 Descript、VEED、Kapwing、Synthesia、HeyGen、Pictory、Fliki、OpusClip 与 Submagic 的年付成本。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "podcast-hosting-and-streaming-studio-pricing-2026",
    titleEn: "2026 Podcast Hosting & Live Streaming Studio Pricing Guide",
    titleZh: "2026 播客托管与直播演播室定价指南",
    summaryEn: "Audio/video podcast hosts (Riverside, Transistor, Buzzsprout, Captivate, Podbean, Castos, Simplecast, Spreaker) and live studios (StreamYard, Restream, Ecamm, OneStream).",
    summaryZh: "对比 Riverside、Transistor、Buzzsprout、Captivate、Podbean、Castos、StreamYard 与 Restream 的方案价格。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "open-source-video-and-podcast-audit-2026",
    titleEn: "2026 Open-Source Video & Podcast SPDX Audit",
    titleZh: "2026 开源音视频与播客 SPDX 许可核验报告",
    summaryEn: "All 14 active clean-SPDX repositories (314,220 combined stars) plus 6 excluded NOASSERTION projects including FFmpeg, Remotion, and Cap.",
    summaryZh: "盘点 14 个活跃且明确 SPDX 许可的开源项目（合计 314,220 星标）及 6 个排除的许可不明项目。",
    publishedDate: "2026-12-25",
  },
];
