# 개발자 포트폴리오 비교 분석 (2026-12-08)

Playwright 1.65로 9개 사이트를 1440×900 / 390×844에서 측정. 비교 대상 "내 사이트"는 **당시 배포본**(WIP 이전)이라
favicon·JSON-LD·글별 OG 등 일부 항목은 이 브랜치에서 이미 해결됨.

## 사이트별 요약
- **rayyanhuda.com** — 레코드 가게 콘셉트를 끝까지 밀어붙임. 3단 레이아웃(좌 180 고정 목차 / 중앙 640 / 우 180), 종이 grain 배경, 섹션 번호 01–06 + 트랙 번호 A1/B1, 테마 3종, 스크롤스파이. 1.24s / 1.5MB.
- **leerob.com** — 단일 세리프 17px/1.6, 좌 600px 본문. JSON-LD Person, 동적 OG, Vercel Analytics. 0.39s.
- **brittanychiang.com** — 다크 #0F172A + 틸, 좌 sticky 소개 + 스크롤스파이 목차, 커서 spotlight, 이력서 PDF.
- **paco.me** — Söhne + 이탤릭 Newsreader, Building/Projects/Writing 3열 + Now, 순차 등장 .6s, RSS. 0.21s(최고속).
- **rauno.me** — 인터랙션 실험(/craft), JSON-LD @graph, 연도별 아카이브.
- **joshwcomeau.com** — 다크모드, 검색, RSS, 뉴스레터. 글: TOC·앵커·좋아요·이전/다음·인터랙티브 데모.
- **delba.dev** — Fraunces 단일 세리프 + Geist Mono 포인트, 원페이지.
- **emilkowal.ski** — 홈은 글 목록만, 글마다 인터랙티브 데모 + 뉴스레터.
- **내 사이트(배포본)** — Newsreader + Inter, #FBFAF7, 액센트 #9C4221, ⌘K. 0.28s / 423KB로 최상위권. 애니메이션 0, 글자 크기 8단계(11.2–16px)로 위계가 흐림, 글 본문 폭 812px로 넓음.

## rayyanhuda.com이 더 좋아 보이는 이유 (실측)
1. **콘셉트 일관성** — 모든 요소가 하나의 은유(레코드)를 따름.
2. **서체 3층 + 극단적 크기 대비** — 디스플레이 60px / 본문 Fraunces 16–18px lh 1.6 / 라벨 Archivo 10.5px 700 uppercase italic ls .16em. 60:10.5 ≈ 6배.
3. **3색 팔레트** — 종이 #F4ECDC(+grain), 잉크 #1E2430, 네이비 #1D3557, 빨강 #C8323A(번호·활성 상태에만), muted #6A6E77, 구분선 #DDD2BF, 점선 리더 1px dotted #B9AD99.
4. **간격** — main max-width 640, padding 70/24/90, 섹션 간 64px.
5. **모션** — easing 하나 `cubic-bezier(.2,.8,.2,1)`: 등장 .64s(translateY 18px→0), transform .26s, color .16s. 행 hover 시 14px 들여쓰기 + scaleY 바. reduced-motion 대응.

## 이 브랜치에서 적용한 것 (콘셉트 복제 없이 원리만)
- 종이 grain 배경 + 따뜻한 배경색, 모노 라벨 폰트로 `01 — Projects` 식 번호 섹션 라벨(액센트 번호 + 구분선)
- 본문 line-height 1.6, 블로그 본문 폭 65ch, 타입 스케일 정리
- easing/duration 토큰, 섹션 순차 등장, 카드 hover 리프트, 링크 밑줄 색 전환, reduced-motion 대응
- 다크 모드(따뜻한 다크), 블로그: TOC·헤딩 앵커·이전/다음·링크 복사, RSS

## 기능 비교표 (O / △ / X)
| 기능 | 나(배포본) | rayyan | leerob | brittany | paco | rauno | josh | delba | emil |
|---|---|---|---|---|---|---|---|---|---|
| 스크롤스파이 | X | O | X | O | X | X | X | X | X |
| ⌘K 검색 | O | X | X | X | △ | X | O | X | X |
| 다크/테마 | X | O 3종 | X | 다크 고정 | X | X | O | X | X |
| RSS | X | X | X | X | O | X | O | X | X |
| 뉴스레터 | X | X | X | X | △ | X | O | X | O |
| Now/Uses | X | X | X | X | O | X | X | X | X |
| 이력서 | O | X | X | O PDF | X | X | X | X | X |
| 케이스 스터디 | O | △ | X | X | △ | O | X | X | X |
| 프로젝트 필터 | X | O | X | X | X | X | O | X | X |
| 글 TOC | X | X | X | – | X | X | O | X | X |
| 이전/다음 | X | X | O | – | X | O | O | O | X |
| 헤딩 앵커 | X | X | X | – | O | X | O | O | X |
| 진입/hover 모션 | X | O | O | O | O | O | O | △ | O |
| og:image | O | X | O | O | O | O | O | X | O |
| favicon | X | O | O | O | O | O | O | O | O |
| 분석 | X | X | Vercel | GA | – | Vercel | Fathom | – | Vercel |

성능 (TTFB/FCP/load ms, KB): 나 117/292/284/423 · rayyan 539/1288/1238/1575 · leerob 102/280/386/626 · brittany 176/436/604/2749 · paco 88/196/210/370 · rauno 78/248/297/638 · josh 176/288/327/970 · delba 82/612/712/488 · emil 74/348/367/2033

## 다음 후보 (이 브랜치에서 안 한 것)
- 홈 좌측 sticky 목차 + 스크롤스파이(데스크톱 ≥1200px)
- 프로젝트 카테고리 필터 pill
- /now 섹션, 라이브 위젯(GitHub 최근 커밋, mask12 가동 상태)
- 글 조회수/좋아요(page_views 테이블 재사용 가능), 뉴스레터
