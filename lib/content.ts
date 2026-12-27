// 사이트의 모든 내용은 이 파일 하나에서 고칩니다.
// "TODO" 표시가 있는 값은 확인되지 않은 내용이라 배포 전에 직접 채우거나 지워야 합니다.

// 배포 주소. 도메인이 정해지면 NEXT_PUBLIC_SITE_URL 로 바꿔요. 사이트맵, RSS, 미리보기 링크에 쓰여요.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hangyeom-website.vercel.app";

export const site = {
  name: "Hangyeom Christian Lee",
  handle: "hangyeom.lee",
  school: "Systems Design Engineering · University of Waterloo · 2029",
  tagline:
    "Developer. I build systems that people who aren’t engineers run their jobs on, and I stay until they can run them without me.",
  email: "h38lee@uwaterloo.ca",
  github: "https://github.com/HangyeomLee",
  linkedin: "https://www.linkedin.com/in/hangyeomlee",
  // 기존 사이트처럼 /resume 페이지에서 브라우저 인쇄로 PDF를 저장해요.
  resumeUrl: "/resume",
  location: "Waterloo / Toronto, ON · Korean and English",
  // 다음 코업 텀. 한국어 표기는 lib/content.ko.ts 의 siteKo.nextTerm
  nextTerm: "Fall 2027",
};

export const now = [
  {
    live: true,
    label: "Incoming",
    text: "Software Developer co-op at Zoocasa (eXp Realty), Jan – Apr 2027, remote",
  },
  {
    live: false,
    label: "Next",
    text: `looking for a ${site.nextTerm} co-op`,
  },
];

// 숫자는 모두 지금 사이트(hangyeom-website.vercel.app)에 이미 적혀 있는 것만 썼습니다.
export const proof = [
  { value: "13", unit: "tables", note: "under row-level security, so wholesale prices are hidden by the database itself", source: "mask12.com" },
  { value: "100+", unit: "accounts", note: "new wholesale customers signed up on the store I built alone", source: "mask12.com" },
  { value: "66 → 2.2", unit: "MB", note: "catalog image weight after one performance fix", source: "mask12.com" },
  { value: "76 → 83", unit: "%", note: "crowd-count accuracy after retraining on the real plaza", source: "Busan Station" },
];

// 한눈에 보는 경력 타임라인. start = 2023년 5월부터 센 달 수, length = 개월 수.
export const timeline = [
  { label: "MoodMe", note: "ML intern", start: 0, length: 4, kind: "work" },
  { label: "Waterloo", note: "Study term · TA", start: 4, length: 4, kind: "study" },
  { label: "Buil Planning", note: "Software Eng.", start: 8, length: 5, kind: "work", lastMonth: 13 }, // 막대는 군 복무와 겹치지 않게 5칸, 실제 기간은 6월까지
  { label: "ROK Army", note: "Mandatory service", start: 13, length: 19, kind: "service" },
  { label: "Waterloo", note: "Study term", start: 32, length: 4, kind: "study" },
  { label: "Butterfly", note: "Full-stack", start: 36, length: 4, kind: "work" },
  { label: "Waterloo", note: "Study term", start: 40, length: 4, kind: "study" },
  { label: "Zoocasa", note: "Incoming", start: 44, length: 4, kind: "next" },
] as const;

export const timelineYears = [
  { year: "2023", start: 1, span: 8 },
  { year: "2024", start: 9, span: 12 },
  { year: "2025", start: 21, span: 12 },
  { year: "2026", start: 33, span: 12 },
  { year: "2027", start: 45, span: 4 },
];

// 글 주제 표시 (디자인의 사고 기록 라벨)
export const postTags: Record<string, string> = {
  "the-door-that-kept-being-left-open": "SECURITY",
  "the-double-billing-mystery": "PAYMENTS",
  "the-cron-job-i-didnt-ask-for": "DEPLOYS",
  "traffic-was-fine-orders-were-zero": "ANALYTICS",
  "66-megabytes-down-to-2-2": "PERFORMANCE",
  "mistaken-for-a-tobacco-seller": "ADS",
  "same-warehouse-same-product-wrong-storefront": "CATALOG",
  "the-missing-apartment-field": "SHIPPING",
  "267-places-to-change-one-color": "CODE QUALITY",
  "the-shipping-policy-i-reversed-twice": "SHIPPING",
  "what-i-learned-selling-things-that-dont-exist-yet": "PREORDERS",
  "the-site-i-closed-and-reopened": "OPS",
  "the-order-i-almost-deleted": "DATA",
  "the-week-i-rebuilt-the-business": "PRODUCT",
};

export type CaseStudy = {
  slug: string;
  letter: string;
  subtitle: string;
  meta: string;
  status: string;
  live: boolean;
  title: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  problem: string;
  decision: string;
  result: string;
  stack: string[];
  facts: { label: string; value: string }[];
  sections: { id: string; title: string; body: string; callout?: boolean }[];
  built?: { title: string; body: string }[];
  links: { label: string; href: string }[];
  related: { title: string; slug: string }[];
  screenshotAlt: string;
  screenshot: string;
  gallery: { src: string; caption: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "mask12",
    letter: "A",
    subtitle: "B2B wholesale store",
    meta: "2026 · Sole developer · Now offline",
    status: "Shipped 2026 · sole developer · now offline",
    live: false,
    title: "mask12.com",
    headline: "One catalog, two price lists, and a database that",
    headlineAccent: "keeps them apart",
    intro:
      "mask12.com was the online store for a Toronto wholesale distributor that has been running since 1996. I was its only developer, from the database to the screens the office staff use to ship orders. It ran alongside a sister store, fifa2026.ca, with similar traffic. At its peak it drew about 1,000 visitors a week.",
    problem:
      "Seven tables were readable by anyone holding the public key. Retail buyers could have seen wholesale prices.",
    decision: "Moved access control into Postgres: three account tiers with RLS policies on 13 tables.",
    result:
      "Launched June 2026 with Stripe, Shippo and QuickBooks and run daily by non-engineers. At its peak it drew about 1,000 visitors a week, like its sister store fifa2026.ca.",
    stack: ["Next.js 15", "TypeScript", "Supabase", "Stripe", "Shippo", "Vercel"],
    facts: [
      { label: "Role", value: "Sole developer" },
      { label: "Timeline", value: "May – Aug 2026" },
      { label: "Stack", value: "Next.js 15 · Supabase · Stripe" },
      { label: "Status", value: "Handed off; now offline" },
    ],
    sections: [
      {
        id: "problem",
        title: "The problem",
        body: "A database warning showed seven tables that anyone holding the public anon key could read without logging in. For a wholesaler, a retail customer seeing wholesale prices is a real business risk. Fixing it in application code kept closing one door at a time.",
      },
      {
        id: "decision",
        title: "The decision",
        body: "I moved access control into Postgres. Three account tiers (admin, wholesale, guest) see different versions of the same catalog, enforced by row-level security policies on 13 tables, so a price is hidden by the database and not by a check I might forget to write.",
      },
      {
        id: "tradeoff",
        title: "The tradeoff",
        callout: true,
        body: "A query that RLS blocks returns an empty result, not an error. That makes a missing policy look like missing data, which is harder to debug.",
      },
    ],
    built: [
      { title: "Checkout", body: "Stripe with webhook signature checks and idempotency keys, so a retried webhook can’t charge twice." },
      { title: "Shipping", body: "Shippo rate comparison across Canada Post and UPS, run by office staff without me." },
      { title: "Accounting", body: "Transactions recorded in QuickBooks automatically." },
      { title: "Performance", body: "One shared category query instead of two, and a 66 MB product image cut to a 2.2 MB catalog." },
      {
        title: "Handing it off",
        body: "A kill switch for emergencies, and every account and bill (Vercel, Supabase, Stripe, Shippo, the domain) transferred to the company. The store is offline now.",
      },
    ],
    // 사이트가 내려가서 바로가기 링크는 뺐어요. 다시 열리면 { label: "Visit the site", href: "https://mask12.com" } 를 넣으세요.
    links: [],
    related: [
      { title: "The door that kept being left open", slug: "the-door-that-kept-being-left-open" },
      { title: "66 megabytes down to 2.2", slug: "66-megabytes-down-to-2-2" },
      { title: "The double-billing mystery", slug: "the-double-billing-mystery" },
    ],
    screenshotAlt: "mask12.com storefront home page",
    screenshot: "/screenshots/mask12-home.webp",
    // 스크린샷은 모두 기존 사이트 저장소(public/project-shots, fifa2026/)에서 가져왔어요.
    gallery: [
      { src: "/screenshots/mask12-catalog.webp", caption: "Catalog, signed out: prices replaced by a register prompt" },
      { src: "/screenshots/mask12-catalog-b2b.webp", caption: "Same catalog, wholesale account: prices shown (blurred here)" },
      { src: "/screenshots/mask12-product.webp", caption: "Product page, signed out" },
      { src: "/screenshots/mask12-product-b2b.webp", caption: "Product page, wholesale account" },
      { src: "/screenshots/mask12-collection.webp", caption: "Collection page" },
      { src: "/screenshots/mask12-wholesale.webp", caption: "B2B lead-capture form" },
      { src: "/screenshots/fifa2026-home.webp", caption: "Sister store fifa2026.ca, home" },
      { src: "/screenshots/fifa2026-shop.webp", caption: "Sister store fifa2026.ca, shop all" },
    ],
  },
  {
    slug: "crowd-monitoring",
    letter: "B",
    subtitle: "Public safety CCTV system at Busan Station",
    meta: "2024 · Software Engineer, Buil Planning",
    status: "Government project · 2024 · Busan",
    live: false,
    title: "Busan Station crowd monitoring",
    headline: "Counting a crowd when the footage",
    headlineAccent: "can’t leave the building",
    intro:
      "A government-commissioned public safety system that came out of the 2022 Itaewon crowd crush. It reads the plaza’s CCTV feeds, estimates crowd size inside zones operators draw, and flags dangerous spots.",
    problem: "CCTV footage could not legally leave the building, so no cloud inference.",
    decision: "A 50GB model in a Docker server on their hardware, one thread per camera, one-minute zone counts.",
    result: "Accuracy 76% → 83%, latency down about 30%, 10–15 FPS per stream.",
    stack: ["Python", "Docker", "Django", "Flask", "Redis", "React"],
    facts: [
      { label: "Role", value: "Software Engineer, Buil Planning" },
      { label: "Timeline", value: "Jan – Jun 2024" },
      { label: "Stack", value: "Python · Docker · Django" },
      { label: "Where", value: "Busan Station Plaza" },
    ],
    sections: [
      {
        id: "problem",
        title: "The problem",
        body: "Public CCTV footage could not legally leave the premises, which ruled out hosted inference. The model also had to run across several cameras at once and be fast enough to act on a crowd while it was forming.",
      },
      {
        id: "decision",
        title: "The decision",
        body: "I packaged the 50GB+ crowd-counting model into a Docker inference server on the client’s own hardware, rewrote one long procedural script into objects with one thread per camera stream, and retrained the model on footage from the actual plaza.",
      },
      {
        id: "tradeoff",
        title: "The tradeoff",
        callout: true,
        body: "A model this size on the available hardware could not be accurate frame by frame. So the system reports a one-minute rolling count per zone and flags spikes, instead of an exact real-time headcount.",
      },
    ],
    built: [
      { title: "On-premise inference", body: "A Docker container serving the model on the client’s hardware." },
      { title: "Multi-stream pipeline", body: "Each camera stream is its own object on its own thread, so a slow stream stops holding up the others." },
      { title: "Zone-based counting", body: "Counts inside operator-drawn zones rather than across the whole frame." },
      { title: "Backend and API", body: "Django models for locations, cameras and zone polygons, and a REST API for the React dashboard." },
    ],
    links: [{ label: "Source", href: "https://github.com/HangyeomLee/cctv" }],
    related: [],
    screenshotAlt: "Busan Station Plaza camera feed",
    screenshot: "/screenshots/cctv-plaza-feed.webp",
    gallery: [
      { src: "/screenshots/cctv-home.webp", caption: "Dashboard overview" },
      { src: "/screenshots/cctv-area.webp", caption: "Target areas drawn on the camera view" },
      { src: "/screenshots/cctv-detail.webp", caption: "Detail view" },
    ],
  },
];

// 영어 기술 글만 '사고 기록'에 넣었습니다. 한국어 에세이는 /blog 에 따로 둡니다.
// TODO: 지금 저장소(hangyeom-website)의 글 파일을 이 프로젝트로 옮겨야 각 글 링크가 열립니다.
export const incidents = [
  { date: "2026-06-24", tag: "SECURITY", title: "The door that kept being left open", slug: "the-door-that-kept-being-left-open" },
  { date: "2026-06-08", tag: "PAYMENTS", title: "The double-billing mystery", slug: "the-double-billing-mystery" },
  { date: "2026-06-24", tag: "DEPLOYS", title: "The cron job I didn’t ask for", slug: "the-cron-job-i-didnt-ask-for" },
  { date: "2026-06-25", tag: "ANALYTICS", title: "Traffic was fine. Orders were zero.", slug: "traffic-was-fine-orders-were-zero" },
  { date: "2026-06-09", tag: "PERFORMANCE", title: "66 megabytes down to 2.2", slug: "66-megabytes-down-to-2-2" },
  { date: "2026-06-29", tag: "ADS", title: "The day we got mistaken for a tobacco seller", slug: "mistaken-for-a-tobacco-seller" },
  { date: "2026-06-23", tag: "CATALOG", title: "Same warehouse, same product, wrong storefront", slug: "same-warehouse-same-product-wrong-storefront" },
  { date: "2026-06-17", tag: "SHIPPING", title: "One missing field, one undeliverable package", slug: "the-missing-apartment-field" },
];

export const jobs = [
  {
    dates: "Jan – Apr 2027",
    role: "Software Developer",
    org: "Zoocasa · eXp Realty",
    line: "Incoming co-op, remote. Team and scope to be confirmed.",
    next: true,
  },
  {
    dates: "May – Aug 2026",
    role: "Full-Stack Developer",
    org: "Butterfly Fashion Trading",
    line: "Only developer. Built, launched and handed off the wholesale e-commerce platform; ran its marketing too.",
  },
  {
    dates: "Jun 2024 – Dec 2025",
    role: "Communications Specialist",
    org: "Republic of Korea Army",
    line: "Mandatory service. Built command-post networks: cabling, segmentation, VPN.",
  },
  {
    dates: "Jan – Jun 2024",
    role: "Software Engineer",
    org: "Buil Planning",
    line: "Model serving, inference pipeline and dashboard API for the Busan Station crowd system.",
  },
  {
    dates: "Sep – Dec 2023",
    role: "Teaching Assistant",
    org: "University of Waterloo",
    line: "Intro algorithms in C++, plus Calculus and Linear Algebra. 100+ students.",
  },
  {
    dates: "May – Aug 2023",
    role: "ML Engineer (Intern)",
    org: "MoodMe",
    line: "Took a facial emotion CNN to ONNX, containerized it on AWS, automated its deploys.",
  },
];

export const builds = [
  {
    name: "FLUE",
    year: "2026",
    line: "English lessons for Rohingya speakers who can’t read yet. A multimodal model checks drawing and speech.",
    stack: "Next.js · Canvas · Web Speech",
    href: "https://github.com/HangyeomLee/flue",
  },
  {
    name: "Argumint",
    year: "2026",
    line: "Debate as a graph, not a thread. Live votes, time-decayed ranking.",
    stack: "Next.js · FastAPI · WebSockets",
    href: "https://github.com/HangyeomLee/argumint",
  },
  {
    name: "Pinegrove Hotel",
    year: "2026",
    line: "A real hotel site built to push visitors toward booking.",
    stack: "HTML · CSS · Vercel",
    href: "https://pinegrove-hotel.vercel.app",
  },
  {
    name: "KB Bank FAQ bot",
    year: "2026",
    line: "Answers from the bank’s own FAQ and points at its source.",
    stack: "FastAPI · FAISS · Gemini",
    href: "https://github.com/HangyeomLee/Bank_Chatbot",
  },
];

export const tools = [
  { group: "Languages", items: "TypeScript, JavaScript, Python, SQL" },
  { group: "Frontend", items: "React, Next.js (App Router), Tailwind CSS" },
  { group: "Backend", items: "Node.js, PostgreSQL, Supabase (RLS), Django, Flask, FastAPI" },
  { group: "Infra", items: "Vercel, Docker, AWS (EC2, S3), GitHub Actions, ONNX Runtime" },
  { group: "APIs", items: "Stripe, Shippo, QuickBooks, Meta Ads" },
  { group: "Testing", items: "Playwright" },
];
