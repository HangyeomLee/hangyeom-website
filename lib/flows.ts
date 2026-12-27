// 케이스 스터디 플로우차트 내용. 한겸 님이 직접 생각을 적으면 여기만 고치면 돼요.
// kind: problem(문제) · question(고민) · options(선택지 두 개, ok가 고른 쪽) · decision(결정) · tradeoff(포기한 점) · result(결과)
// 지금 내용은 케이스 스터디 글(lib/content.ts)에 있는 사실만 옮겼어요.
export type FlowText = { en: string; ko: string };
export type FlowNode =
  | { kind: "problem" | "question" | "decision" | "tradeoff" | "result"; title: FlowText; body: FlowText }
  | { kind: "options"; title: FlowText; options: { ok: boolean; title: FlowText; body: FlowText }[] };

const t = (en: string, ko: string): FlowText => ({ en, ko });

export const flows: Record<string, FlowNode[]> = {
  mask12: [
    { kind: "problem", title: t("Problem", "문제"), body: t("A database warning: seven tables could be read with the public key, without logging in.", "데이터베이스 경고: 로그인하지 않아도 공개 키로 읽히는 테이블이 7개였어요.") },
    { kind: "question", title: t("The question", "고민"), body: t("Retail buyers must not see wholesale prices. Where should the block live?", "소매 고객이 도매가를 보면 안 돼요. 어디에서 막아야 할까?") },
    {
      kind: "options",
      title: t("Options", "선택지"),
      options: [
        { ok: false, title: t("Checks in application code", "앱 코드에서 확인 추가"), body: t("Kept closing one door at a time.", "문을 하나씩 닫는 식이라 끝이 없었어요.") },
        { ok: true, title: t("Row-level security in Postgres", "Postgres 행 단위 보안"), body: t("The database hides the price, not a check I might forget.", "제가 잊을 수 있는 확인이 아니라 데이터베이스가 가격을 숨겨요.") },
      ],
    },
    { kind: "decision", title: t("Decision", "결정"), body: t("Three tiers (admin, wholesale, guest), policies on 13 tables.", "관리자·도매·손님 세 등급, 테이블 13개에 정책.") },
    { kind: "tradeoff", title: t("What it cost", "포기한 점"), body: t("A blocked query returns an empty result, not an error, so a missing policy looks like missing data.", "막힌 쿼리는 오류 대신 빈 결과를 돌려줘서, 정책이 빠지면 데이터가 없는 것처럼 보여요.") },
    { kind: "result", title: t("Result", "결과"), body: t("Launched June 2026 with Stripe, Shippo and QuickBooks, run daily by non-engineers.", "2026년 6월 Stripe·Shippo·QuickBooks와 함께 출시, 개발자가 아닌 직원들이 매일 운영.") },
  ],
  "crowd-monitoring": [
    { kind: "problem", title: t("Problem", "문제"), body: t("Public CCTV footage could not legally leave the premises.", "공공 CCTV 영상은 법적으로 건물 밖으로 나갈 수 없었어요.") },
    { kind: "question", title: t("The question", "고민"), body: t("How to count several cameras at once, fast enough to act while a crowd forms, without the cloud?", "클라우드 없이 여러 카메라를 동시에, 군중이 모이는 동안 대응할 만큼 빠르게 셀 수 있을까?") },
    {
      kind: "options",
      title: t("Options", "선택지"),
      options: [
        { ok: false, title: t("Hosted inference", "외부 서버(클라우드) 추론"), body: t("Ruled out: the footage can’t leave.", "영상을 내보낼 수 없어 제외.") },
        { ok: true, title: t("On-site Docker server", "현장 하드웨어의 Docker 서버"), body: t("The model runs on the client’s own hardware.", "모델이 의뢰처 하드웨어 안에서 돌아요.") },
      ],
    },
    { kind: "decision", title: t("Decision", "결정"), body: t("A 50GB+ model in Docker, one thread per camera, retrained on footage from the real plaza.", "50GB 넘는 모델을 Docker로, 카메라마다 스레드 하나, 실제 광장 영상으로 재학습.") },
    { kind: "tradeoff", title: t("What it cost", "포기한 점"), body: t("No exact frame-by-frame count, so it reports a one-minute rolling count per zone and flags spikes.", "프레임마다 정확히 세는 건 포기하고, 구역별 1분 집계로 급증을 알려요.") },
    { kind: "result", title: t("Result", "결과"), body: t("Accuracy 76% → 83%, latency down about 30%, 10–15 FPS per stream.", "정확도 76% → 83%, 지연 약 30% 감소, 영상 하나당 10–15 FPS.") },
  ],
};
