# 웹사이트 업데이트 계획 (2026-11)

**작성일:** 2026-11-02
**방식:** 4인 팀 분석 (콘텐츠/포지셔닝 · 디자인/UX/접근성 · 기술/성능/SEO · 보안), 읽기 전용
**기준:** 이전 보고서 `docs/website-improvement-report.md`(2026-06-16) 이후 상태

---

## 0. 한 줄 결론

사이트의 뼈대(실제 라우트, ISR, case study, incident 블로그, 보안 기본기)는 이미 좋다.
**문제는 "지금 지원하는 직무(FDE/AI)"와 사이트가 말하는 사람("full-stack co-op 지원자")이 어긋난다는 것**,
그리고 8월 이후 한 일(LinqAlpha GraphRAG 에이전트)이 사이트에 없다는 것이다.

### 이전 보고서(6월) 진행 상황

| 항목 | 상태 |
|---|---|
| 최강 라이브 제품 최상단 + 레포/배포 동기화 | ✅ 완료 (mask12가 products[0]) |
| positioning 한 줄 통일 | 🟡 통일은 됐으나 타깃이 full-stack co-op — FDE/AI 아님 |
| quickStats 출처 부여 | ✅ 완료 (제거 후 맥락 속 수치로) |
| 프로젝트 카드 tool/링크 | ✅ 완료 |
| Buil 직함 통일 / bullet에 tool | 🟡 부분 |
| SEO metadata / OG / resume.pdf | 🟡 메타·OG 있음, PDF 없음 |
| case study 페이지 | ✅ 완료 |

---

## 1. 결정 사항 (2026-11-02 확정)

1. **타깃:** co-op → hero는 "co-op, backend 중심"으로. FDE/AI는 프로젝트로 보여주고 문구로 내세우지 않음
2. **GraphRAG:** 코드 비공개 → 레포 링크 없이 case study 글 + 스크린샷/데모 영상, 코드 노출 금지
3. **근무 시기:** 미정 → 날짜 대신 "Open to co-op roles"로 두고 `TODO(user)`는 제거
4. **Buil:** "Software Engineer (Backend)", 스택은 Flask + Django 둘 다 표기
5. **도메인:** 미구매 → T3(커스텀 도메인)는 보류, `hangyeom-website.vercel.app` 기준으로 canonical/sitemap 유지. README의 `hangyeom.dev` 표기는 수정

---

## 2. 우선순위별 작업

### P0 — 이번 주 (채용 결과에 직접 영향)

| # | 작업 | 위치 | 비용 |
|---|---|---|---|
| C1 | **semiconductor-graphrag-agent를 프로젝트에 추가** (case study + `/office` 화면·evidence chain 스크린샷, 비공개면 60초 데모 영상) | `components/portfolioData.ts` products | 2–3h |
| C2 | **positioning 한 줄을 FDE/AI 포함으로 재작성**, hero·`<title>`·resume summary 3곳 동일하게 | `Hero.tsx:11`, `layout.tsx:28-32`, `app/resume/page.tsx:55-60` | 30m |
| C3 | Skills에 `LLM agents, RAG/GraphRAG, Anthropic API, MCP` 추가 | `portfolioData.ts:94-112` | 10m |
| C4 | **Hero에 Email 버튼 + PDF 이력서** (`public/Hangyeom_Lee_Resume.pdf`, 현재 `/resume.pdf`는 307) | `Hero.tsx`, `public/` | 30m |

### P1 — 2주 내 (신뢰·품질·보안)

**콘텐츠**
- C5 날짜 모순 정리: BFT "May 2026 – present" vs "term ended" → "May–Aug 2026 (co-op), part-time since". "Last summer" 같은 상대 표현 제거 (`portfolioData.ts:10,28,172`)
- C6 자기비하 카피 제거: "Nothing here has users" (`SideProjectsSection.tsx:10-11`), AI 프로젝트(KB Bank RAG, Argumint)를 별도 그룹으로
- C7 직함·스택·fifa2026→mask12 명칭을 사이트/이력서/옛 블로그 글 전부 일치

**보안**
- S1 **로그인 rate limit** (IP당 5회/15분, 실패 시 지연) + `ADMIN_PASSWORD` 20자+ 랜덤 확인 — `app/api/auth/login/route.ts`
- S2 **Supabase 대시보드 확인:** `posts`/`categories`에 RLS enable(anon 정책 없음), `blog-images` 버킷은 public read만

**기술**
- T1 홈 Writing·sitemap이 빌드 시점에 고정 → 글 저장 시 `revalidatePath("/")`, `revalidatePath("/sitemap.xml")` 추가 (`app/api/posts/route.ts:45`, `[slug]/route.ts:34,44`)
- T2 `lib/supabase.ts` lazy factory화 → env 없이도 빌드 가능, 기존 try/catch가 실제로 동작하게
- T3 커스텀 도메인 연결 + `NEXT_PUBLIC_SITE_URL` + Search Console에 sitemap 제출

**디자인/접근성**
- D1 `<main id="main">` 랜드마크 + skip link (`app/layout.tsx:52-54`)
- D2 전역 `:focus-visible` 스타일 (`app/globals.css`)
- D3 `--muted` 대비 2.6:1 → 4.5:1 이상으로 (27곳 사용)
- D4 Lightbox: `role="dialog" aria-modal`, 포커스 이동/복귀, 스크롤 잠금, `sizes="90vw"`

### P2 — 한 달 내

**보안**
- S3 블로그 HTML sanitize (`app/blog/[slug]/page.tsx:93` `dangerouslySetInnerHTML`) — 저장 시 + 렌더 시
- S4 보안 헤더: CSP(`frame-ancestors 'none'` 등), nosniff, Referrer-Policy (`next.config.mjs` `headers()`)
- S5 업로드: SVG 금지, 확장자는 MIME에서 도출, magic bytes 검사 (`app/api/upload/route.ts`)

**기술/SEO**
- T4 canonical (`alternates`) — layout, blog/[slug], projects/[slug]
- T5 JSON-LD: 홈 Person, 블로그 BlogPosting
- T6 블로그 글별 OG 이미지 + openGraph 병합 버그(siteName/url 누락) 수정
- T7 eslint + `eslint-config-next` 설치, GitHub Action (`tsc && lint && build`), `lib/posts.ts` 단위 테스트
- T8 `tsconfig` `strict: true` + `supabase gen types`

**디자인**
- D5 `prefers-reduced-motion` 대응 (smooth scroll, 애니메이션)
- D6 모바일 메뉴: 44px 터치 타깃, 메뉴 안에 Search, Esc 닫기, SVG 아이콘
- D7 nav 라벨/앵커 불일치 (About→#contact, Tools→#skills) + scroll-spy
- D8 `app/error.tsx` 추가

**콘텐츠**
- C8 블로그 새 글 1편: GraphRAG 설계 결정 ("웹 사실을 그래프에 쓰지 않는 이유"). 최신 글이 6월 29일에서 멈춤
- C9 홈 Writing 제목 "Things that went wrong" → "Incident write-ups", "Life Thoughts" 카테고리는 채용 뷰에서 숨김
- C10 마케팅 수치("1,022 conversations for ~$314")는 BFT 섹션 하단으로

### P3 — 여유 있을 때

- `framer-motion`, `cmdk` 미사용 의존성 삭제 / `react-image-crop` CSS를 전역→`PostEditor.tsx`로
- CommandPalette가 `portfolioData.ts` 전체를 클라이언트로 끌어옴 → 필요한 필드만 or `next/dynamic`
- keepalive cron에 `CRON_SECRET` 인증 (보안·기술 양쪽에서 지적)
- 세션 7일→1일, API 에러 메시지 일반화, mutation에 Origin 검사
- `fifa2026/`(6MB, 미사용) 레포에서 제거, `dangerouslyAllowSVG` 제거, `jsconfig.json` 삭제
- `featuredRepos`에서 neetcode-submissions → argumint/GraphRAG로 교체
- 전역 print CSS (header/footer 숨김), `color-scheme: light` 명시

---

## 3. 실행 순서 제안

```
1주차  결정 5개 답변 → C1~C4 (콘텐츠 P0) → S1·S2 (보안 빠른 것) → 배포
2주차  T1~T3, D1~D4, C5~C7 → 배포
3–4주차 S3~S5, T4~T8, D5~D8, C8~C10
이후   P3 일괄 정리 PR 1개
```

**잘하고 있는 점 (건드리지 말 것):** next/image + webp 일관 사용, 시맨틱 heading 구조, admin 쪽 tiptap 코드 분리,
timing-safe 비밀번호 비교 + HMAC 서명 쿠키, service-role 키 `server-only`, git 이력에 시크릿 없음, incident 블로그 글 딥링크.
