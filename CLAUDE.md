## graphify

CLI: `/Users/ihangyeom/.local/share/graphify-venv/bin/graphify` (installed in its own venv; not on PATH).

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `/Users/ihangyeom/.local/share/graphify-venv/bin/graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `/Users/ihangyeom/.local/share/graphify-venv/bin/graphify path "<A>" "<B>"` for relationships and `/Users/ihangyeom/.local/share/graphify-venv/bin/graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `/Users/ihangyeom/.local/share/graphify-venv/bin/graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## 사이트 구조 (2026-12 리디자인)

Next.js 16 App Router + React 19. 루트 레이아웃이 둘이라 스타일이 섞이지 않아요.

- `app/(site)/`: 공개 페이지. 스타일은 `app/(site)/globals.css` 하나
- `app/(admin)/admin/`: 관리자. 스타일은 `app/(admin)/admin.css` + `components/admin/admin.module.css`
- `lib/content.ts` / `lib/content.ko.ts`: 거의 모든 문구. `lib/i18n.ts`: UI 문구. 언어는 `lang` 쿠키(`getLang()`)
- `lib/blog.ts`: 공개 페이지용 글 데이터(Supabase, 60초 캐시). `lib/posts.ts`: DB 행 타입과 API용 함수. 글을 바꾸는 API는 `revalidatePosts()`를 불러요
- `content/posts.json`: Supabase 키가 없을 때(로컬, CI)만 쓰는 예비 글
- `lib/books.ts`: 책장. 표지는 `npx tsx scripts/fetch-covers.ts` → `lib/covers.json`. 받은 뒤 맞는 책, 맞는 언어판인지 눈으로 확인
- `components/ZoomStory.tsx` + `components/scenes/*`: 다음 장면이 지금 장면의 물건 안에 있다가 확대되는 800×500 SVG. 좌표는 `exits`의 px/py/pw

확인: `npx tsc --noEmit && npm run lint && npm test && npm run build`

### 지켜야 할 것
- 숫자나 성과를 지어내지 말 것. 확인 안 된 건 표시하기
- mask12의 실제 RLS SQL은 회사 코드라 구조만 보여 주는 예시로만
- 체스는 비유로만. 레이팅이나 "잘한다"는 표현 금지
- 이태원 장면 문구에 사망자 수는 일부러 뺌 (공식 집계가 바뀌었음)
- 사진 대신 직접 그린 SVG 일러스트를 씀
- 스크롤 애니메이션은 CSS `animation-timeline: view()`만. `@supports`와 `prefers-reduced-motion: no-preference` 안에 넣기
- view transition 이름(`zs-*`, `cs-title-*`, `post-*`)은 한 페이지에 중복되면 안 됨
- 배포와 push는 사용자가 하라고 할 때만
