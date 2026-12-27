// lib/content.ts 의 한국어판이에요. 숫자, 링크, 이미지 경로는 영어판과 같고 글만 바꿨어요.
// 영어판을 고치면 여기도 같이 고쳐야 해요.

import type { CaseStudy } from "@/lib/content";

export const siteKo = {
  tagline:
    "개발자예요. 엔지니어가 아닌 사람들이 매일 일하는 데 쓰는 시스템을 만들고, 제가 없어도 돌아갈 때까지 곁에 있어요.",
  school: "워털루 대학교 시스템 디자인 공학 · 2029년 졸업 예정",
  location: "워털루 / 토론토 · 한국어와 영어",
  nextTerm: "2027년 가을",
};

export const proofKo = [
  { unit: "개 테이블", note: "에 행 단위 보안(RLS)을 걸어, 도매가를 데이터베이스가 직접 숨기게 했어요", source: "mask12.com" },
  { unit: "개 계정", note: "혼자 만든 쇼핑몰에 새로 가입한 도매 고객이에요", source: "mask12.com" },
  { unit: "MB", note: "성능 개선 한 번으로 줄어든 카탈로그 이미지 용량이에요", source: "mask12.com" },
  { unit: "%", note: "실제 광장 영상으로 다시 학습한 뒤의 군중 세기 정확도예요", source: "부산역" },
];

// timeline 과 같은 순서
export const timelineKo = [
  { label: "MoodMe", note: "ML 인턴" },
  { label: "워털루", note: "학기 · 조교" },
  { label: "Buil Planning", note: "소프트웨어 엔지니어" },
  { label: "육군", note: "의무 복무" },
  { label: "워털루", note: "학기" },
  { label: "Butterfly", note: "풀스택" },
  { label: "워털루", note: "학기" },
  { label: "Zoocasa", note: "예정" },
];

export const postTitlesKo: Record<string, string> = {
  "mistaken-for-a-tobacco-seller": "담배 판매자로 오해받은 날",
  "traffic-was-fine-orders-were-zero": "방문자는 괜찮았다. 주문은 0건이었다.",
  "the-door-that-kept-being-left-open": "계속 열려 있던 문",
  "the-cron-job-i-didnt-ask-for": "부탁하지 않은 예약 작업",
  "the-week-i-rebuilt-the-business": "사업을 다시 지은 일주일",
  "same-warehouse-same-product-wrong-storefront": "같은 창고, 같은 상품, 엉뚱한 매장",
  "the-order-i-almost-deleted": "하마터면 지울 뻔한 주문",
  "the-missing-apartment-field": "빠진 칸 하나, 배달되지 못한 택배 하나",
  "the-site-i-closed-and-reopened": "닫았다가 다시 연 사이트",
  "what-i-learned-selling-things-that-dont-exist-yet": "아직 없는 걸 팔며 배운 것",
  "the-shipping-policy-i-reversed-twice": "두 번 뒤집은 배송 정책",
  "66-megabytes-down-to-2-2": "66메가바이트에서 2.2로",
  "the-double-billing-mystery": "이중 청구 미스터리",
  "267-places-to-change-one-color": "색 하나를 바꾸려면 고쳐야 했던 267곳",
};

export const caseStudiesKo: Record<string, Omit<CaseStudy, "slug" | "letter" | "live" | "stack" | "screenshot" | "related">> = {
  mask12: {
    subtitle: "B2B 도매 쇼핑몰",
    meta: "2026 · 혼자 개발 · 지금은 닫힘",
    status: "2026 출시 · 혼자 개발 · 지금은 닫힘",
    title: "mask12.com",
    headline: "카탈로그 하나, 가격표 두 개, 그리고 둘을",
    headlineAccent: "데이터베이스가 갈라 놓는 구조",
    intro:
      "mask12.com은 1996년부터 운영해 온 토론토의 도매 유통 회사의 온라인 쇼핑몰이었어요. 데이터베이스부터 사무실 직원이 주문을 배송하는 화면까지 제가 혼자 개발했어요. 방문자 수가 비슷한 자매 쇼핑몰 fifa2026.ca와 함께 운영됐고, 가장 많을 때는 일주일에 약 1,000명이 방문했어요.",
    problem: "공개 키만 있으면 누구나 읽을 수 있는 테이블이 7개였어요. 소매 고객이 도매가를 볼 수도 있었어요.",
    decision: "접근 제어를 Postgres로 옮겼어요. 계정 등급 세 개와 테이블 13개에 RLS 정책을 걸었어요.",
    result:
      "2026년 6월에 Stripe, Shippo, QuickBooks와 함께 출시했고, 엔지니어가 아닌 직원들이 매일 운영했어요. 가장 많을 때는 자매 쇼핑몰 fifa2026.ca처럼 일주일에 약 1,000명이 방문했어요.",
    facts: [
      { label: "역할", value: "혼자 개발" },
      { label: "기간", value: "2026년 5월 – 8월" },
      { label: "기술", value: "Next.js 15 · Supabase · Stripe" },
      { label: "상태", value: "인수인계 후 닫힘" },
    ],
    sections: [
      {
        id: "problem",
        title: "문제",
        body: "데이터베이스 경고를 보니 테이블 7개를 공개 anon 키만 있으면 로그인 없이 읽을 수 있었어요. 도매 회사에서 소매 고객이 도매가를 보는 건 실제 사업 위험이에요. 애플리케이션 코드에서 막으면 문을 하나씩 닫는 일이 계속 반복됐어요.",
      },
      {
        id: "decision",
        title: "결정",
        body: "접근 제어를 Postgres로 옮겼어요. 세 계정 등급(관리자, 도매, 손님)이 같은 카탈로그를 서로 다르게 보고, 이걸 테이블 13개의 행 단위 보안(RLS) 정책이 강제해요. 그래서 가격은 제가 깜빡 빠뜨릴 수 있는 코드 검사가 아니라 데이터베이스가 숨겨요.",
      },
      {
        id: "tradeoff",
        title: "대가",
        callout: true,
        body: "RLS가 막은 쿼리는 오류가 아니라 빈 결과를 돌려줘요. 그래서 정책이 빠진 게 데이터가 없는 것처럼 보여서 원인을 찾기가 더 어려워요.",
      },
    ],
    built: [
      { title: "결제", body: "웹훅 서명 확인과 중복 방지 키(idempotency key)를 넣은 Stripe 결제예요. 웹훅이 다시 와도 두 번 청구되지 않아요." },
      { title: "배송", body: "Canada Post와 UPS 요금을 비교하는 Shippo 연동이에요. 사무실 직원이 저 없이 운영했어요." },
      { title: "회계", body: "거래가 QuickBooks에 자동으로 기록돼요." },
      { title: "성능", body: "카테고리 쿼리 두 개를 하나로 합치고, 66MB짜리 상품 이미지를 2.2MB 카탈로그로 줄였어요." },
      {
        title: "인수인계",
        body: "비상시 사이트를 끄는 스위치를 만들고, 모든 계정과 청구(Vercel, Supabase, Stripe, Shippo, 도메인)를 회사로 넘겼어요. 지금은 쇼핑몰이 닫혀 있어요.",
      },
    ],
    links: [],
    screenshotAlt: "mask12.com 쇼핑몰 첫 화면",
    gallery: [
      { src: "/screenshots/mask12-catalog.webp", caption: "카탈로그, 로그아웃 상태: 가격 대신 가입 안내가 보여요" },
      { src: "/screenshots/mask12-catalog-b2b.webp", caption: "같은 카탈로그, 도매 계정: 가격이 보여요 (여기서는 흐리게 처리)" },
      { src: "/screenshots/mask12-product.webp", caption: "상품 페이지, 로그아웃 상태" },
      { src: "/screenshots/mask12-product-b2b.webp", caption: "상품 페이지, 도매 계정" },
      { src: "/screenshots/mask12-collection.webp", caption: "컬렉션 페이지" },
      { src: "/screenshots/mask12-wholesale.webp", caption: "B2B 문의 양식" },
      { src: "/screenshots/fifa2026-home.webp", caption: "자매 쇼핑몰 fifa2026.ca, 첫 화면" },
      { src: "/screenshots/fifa2026-shop.webp", caption: "자매 쇼핑몰 fifa2026.ca, 전체 상품" },
    ],
  },
  "crowd-monitoring": {
    subtitle: "부산역 공공 안전 CCTV 시스템",
    meta: "2024 · 소프트웨어 엔지니어, Buil Planning",
    status: "정부 프로젝트 · 2024 · 부산",
    title: "부산역 군중 모니터링",
    headline: "영상이 건물 밖으로 나갈 수 없을 때",
    headlineAccent: "군중을 세는 법",
    intro:
      "2022년 이태원 참사 이후 정부가 의뢰한 공공 안전 시스템이에요. 광장의 CCTV 영상을 읽고, 운영자가 그린 구역 안의 인원을 추정해 위험한 곳을 알려 줘요.",
    problem: "CCTV 영상은 법적으로 건물 밖으로 나갈 수 없어서, 클라우드에서 모델을 돌릴 수 없었어요.",
    decision: "50GB 모델을 고객 서버의 Docker에 올리고, 카메라마다 스레드 하나, 구역별로 1분 단위로 셌어요.",
    result: "정확도 76% → 83%, 지연 시간 약 30% 감소, 영상마다 초당 10–15 프레임.",
    facts: [
      { label: "역할", value: "소프트웨어 엔지니어, Buil Planning" },
      { label: "기간", value: "2024년 1월 – 6월" },
      { label: "기술", value: "Python · Docker · Django" },
      { label: "장소", value: "부산역 광장" },
    ],
    sections: [
      {
        id: "problem",
        title: "문제",
        body: "공공 CCTV 영상은 법적으로 현장을 벗어날 수 없어서 외부 서버에서 모델을 돌릴 수 없었어요. 또 모델이 여러 카메라를 동시에 처리해야 했고, 군중이 모이는 동안 대응할 수 있을 만큼 빨라야 했어요.",
      },
      {
        id: "decision",
        title: "결정",
        body: "50GB가 넘는 군중 세기 모델을 고객 서버에서 도는 Docker 추론 서버로 묶었어요. 하나로 길게 이어진 절차형 스크립트를 카메라 영상마다 스레드 하나를 쓰는 객체 구조로 다시 짰고, 실제 광장 영상으로 모델을 다시 학습시켰어요.",
      },
      {
        id: "tradeoff",
        title: "대가",
        callout: true,
        body: "이 크기의 모델을 주어진 장비로 돌리면 프레임마다 정확할 수는 없었어요. 그래서 실시간 정확한 인원 대신 구역별 1분 평균을 보여 주고, 갑자기 늘어나는 곳을 알려 주는 방식으로 바꿨어요.",
      },
    ],
    built: [
      { title: "현장 추론", body: "고객 서버에서 모델을 돌리는 Docker 컨테이너예요." },
      { title: "여러 영상 처리", body: "카메라 영상마다 객체와 스레드를 따로 둬서, 느린 영상 하나가 나머지를 붙잡지 않게 했어요." },
      { title: "구역별 세기", body: "화면 전체가 아니라 운영자가 그린 구역 안에서만 세요." },
      { title: "백엔드와 API", body: "장소, 카메라, 구역 다각형을 다루는 Django 모델과 React 대시보드용 REST API예요." },
    ],
    links: [{ label: "소스 코드", href: "https://github.com/HangyeomLee/cctv" }],
    screenshotAlt: "부산역 광장 카메라 화면",
    gallery: [
      { src: "/screenshots/cctv-home.webp", caption: "대시보드 전체 화면" },
      { src: "/screenshots/cctv-area.webp", caption: "카메라 화면 위에 그린 대상 구역" },
      { src: "/screenshots/cctv-detail.webp", caption: "상세 화면" },
    ],
  },
};

// jobs 와 같은 순서
export const jobsKo = [
  { dates: "2027년 1월 – 4월", role: "소프트웨어 개발자", org: "Zoocasa · eXp Realty", line: "원격 코업 예정이에요. 팀과 업무 범위는 아직 정해지지 않았어요." },
  { dates: "2026년 5월 – 8월", role: "풀스택 개발자", org: "Butterfly Fashion Trading", line: "유일한 개발자였어요. 도매 쇼핑몰을 만들고 출시하고 인수인계했고, 마케팅도 맡았어요." },
  { dates: "2024년 6월 – 2025년 12월", role: "통신병", org: "대한민국 육군", line: "의무 복무. 지휘소 네트워크를 구축했어요: 배선, 네트워크 분리, VPN." },
  { dates: "2024년 1월 – 6월", role: "소프트웨어 엔지니어", org: "Buil Planning", line: "부산역 군중 시스템의 모델 서빙, 추론 파이프라인, 대시보드 API를 만들었어요." },
  { dates: "2023년 9월 – 12월", role: "조교", org: "워털루 대학교", line: "C++ 알고리즘 입문과 미적분, 선형대수를 맡았어요. 학생 100명 이상." },
  { dates: "2023년 5월 – 8월", role: "ML 엔지니어 (인턴)", org: "MoodMe", line: "표정 인식 CNN을 ONNX로 바꾸고 AWS에 컨테이너로 올려 배포를 자동화했어요." },
];

// builds 와 같은 순서
export const buildsKo = [
  { name: "FLUE", line: "아직 글을 읽지 못하는 로힝야어 사용자를 위한 영어 수업이에요. 멀티모달 모델이 그림과 말소리를 확인해요." },
  { name: "Argumint", line: "토론을 스레드가 아니라 그래프로. 실시간 투표와 시간이 지나면 약해지는 순위." },
  { name: "Pinegrove Hotel", line: "방문자가 예약까지 가도록 만든 실제 호텔 사이트예요." },
  { name: "KB 은행 FAQ 챗봇", line: "은행의 FAQ로만 답하고 근거를 함께 보여 줘요." },
];

// tools 와 같은 순서
export const toolGroupsKo = ["언어", "프런트엔드", "백엔드", "인프라", "API", "테스트"];

// 글 주제 표시의 한국어판
export const tagLabelsKo: Record<string, string> = {
  SECURITY: "보안",
  PAYMENTS: "결제",
  DEPLOYS: "배포",
  ANALYTICS: "분석",
  PERFORMANCE: "성능",
  ADS: "광고",
  CATALOG: "카탈로그",
  SHIPPING: "배송",
  "CODE QUALITY": "코드 품질",
  PREORDERS: "예약 판매",
  OPS: "운영",
  DATA: "데이터",
  PRODUCT: "제품",
  NOTE: "메모",
};
