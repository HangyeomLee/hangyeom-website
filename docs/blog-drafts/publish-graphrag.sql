-- DRAFT: published = false. Set published to true only after review.
-- Paste into the Supabase SQL editor.
-- The REST API can't set slug or created_at, which is why this is SQL.
-- created_at is a placeholder (2026-11-02); set it to the intended publish date before running.

insert into posts (slug, title, content, excerpt, tags, published, category_id, created_at)
values (
  'graphrag-no-web-facts-in-the-graph',
  'Why the Graph Never Learns From the Web',
  '<p>Every edge in the graph links to a sentence in an SEC filing or an earnings-call transcript. An analyst can open that sentence and read it. Web search made that harder to keep, so I had to decide what it was allowed to write.</p>
<p>The graph has gaps. Ask about a supply relationship that no filing or transcript mentions, and the honest answer is "nothing stored." The tempting next step is to search the web and save what comes back. I did not do that. Web results live in a separate, weaker tier, and they never become edges.</p>
<h2>Why a web result cannot be an edge</h2>
<p>Every fact in the graph can be checked against something a person can re-read. A filing quote is the company''s own words, and I hold the document. A web page is a third party''s reporting, and it can change or disappear after the search. Nobody can re-check it the way they can re-check a filing.</p>
<p>If web facts went into the same tables, the shipped graph would hold two kinds of content with two different guarantees, and nothing on the page would tell them apart. So I made the separation structural instead of relying on a promise.</p>
<h2>How it is kept apart</h2>
<p>The web module has no database access. A test reads its source code to confirm that, so the boundary cannot drift quietly. Web results sit in their own tables with no foreign key into the graph, and web-only companies are not added to the company list.</p>
<p>An answer that used the web ends with a block titled "Web reference (not a primary source)." Each relation is graded as official (a page on a domain the company owns), press (any third party), or speculative (a rumor). It also carries its publication date and the date it was looked up. Nothing can raise a grade. The model proposes, and code decides.</p>
<p>Some of these guarantees are tests, not intentions:</p>
<ul>
<li>The graph''s answers about a pair are identical with or without web rows about that pair.</li>
<li>A whole web turn changes no row in the primary tables.</li>
<li>A stored web summary never appears in a model prompt.</li>
<li>A web link can never become an edge or a citation.</li>
</ul>
<h2>Citations, checked in code</h2>
<p>The search API attaches a citation to each sentence it writes. I made one rule from that: a relationship can only come from a cited sentence. The closing summary and any uncited sentence yield nothing, however confident they sound. The stored link is the page behind that cited sentence, and the model never types a URL.</p>
<p>Then code runs two checks against the cited passage: do both company names appear in it, and does every number in the summary appear in it? That is all. The checks do not read meaning or confirm the outlet. A pass is labeled "Cited source (company names match the cited passage)." A failure is labeled "Related source (link to this sentence not verified)." Only the outcome is stored, never the passage, because it is page text.</p>
<h2>The result: about half pass</h2>
<p>The checks pass on about half the rows. In the first real runs, 14 of 29 rows passed both checks. In a later run of the current prompt, 6 of the 12 rows it kept passed.</p>
<p>Most failures come from the excerpt, not from a wrong claim. The cited passage is about 150 characters, so it often cuts off the second company or the year. Some passages are in Korean while the graph only knows the English name. A failure does not mean the row is wrong, and a pass does not mean it is right. The README''s known-limits section says the same.</p>
<p>[TODO: No pass rate has been measured in the repo since the 2026-09-28 change to the number rule. If you re-ran the checks on real rows since then, add the date, the row count and the rate here.]</p>
<h2>What the number taught me</h2>
<p><strong>A citation is a link, not proof.</strong> In one run, a sentence said "according to Reuters" over a passage that read "According to Yonhap News." The citation made the mismatch visible. It did not make the sentence true.</p>
<p><strong>Test the checks against real responses, not fakes.</strong> The first live run read zero results from searches that returned ten. The pinned SDK did not know the search blocks, so the code read nested results as empty and recorded three real company pairs as "nothing found." Unit tests missed it because every fake was a plain object I had written. Four of the five defects I fixed in that round were invisible to the tests for the same reason.</p>
<p><strong>Some rules fail on ordinary prose.</strong> Counting English number words such as "two" as figures failed rows over sentences like "the two companies." It never once caught a wrong figure, so I removed it and kept the fraction words.</p>
<p><strong>Old sources look current.</strong> A 2004 press release was stored as a current relationship. Any row published more than three years ago now shows as "published N years ago." The three-year cutoff is provisional. I did not tune it on data.</p>
<h2>What is still open</h2>
<ul>
<li>A doubtful row can pass both checks. The checks confirm the passage names both companies, not that it says what the summary says.</li>
<li>Denials are not extracted, so a source saying "no relationship" produces no row.</li>
<li>Wrong information can be stored. The summary is generated from untrusted pages.</li>
<li>Re-using cited text commercially needs a legal review. It has not happened.</li>
</ul>
<p>The principle behind all of this is that the system never judges. The analyst who asks the question has to stand behind the answer. The system''s job is to show where each fact came from and how strong its source is.</p>
<p>[TODO: Decide whether to name LinqAlpha. The repo says "LinqAlpha Forward Deployed Engineer coding assessment." This draft says "take-home assessment" for now.]</p>
<p>[TODO: Decide whether to disclose that an AI coding agent wrote most of the code and documents. The README discloses this, and `docs/memo.md` has the full split. This draft does not mention it.]</p>
<p>[TODO: Add a publish date, and a screenshot of the "Web reference" block if you want one. The repo has no image of it.]</p>
',
  'Every edge in the graph links to a sentence in an SEC filing or an earnings-call transcript. Web search made that harder to keep, so I had to decide what it was allowed to write.',
  '{}',
  false,
  'e8e98107-3a94-4171-9d93-ed39df78a4be',
  '2026-11-02T10:00:00+00:00'
);

insert into posts (slug, title, content, excerpt, tags, published, category_id, created_at)
values (
  'graphrag-no-web-facts-in-the-graph-ko',
  '그래프가 웹에서 사실을 가져오지 않는 이유',
  '<p>그래프의 모든 관계는 SEC 공시나 실적발표 녹취록의 문장 하나로 이어진다. 애널리스트는 그 문장을 직접 열어 읽어볼 수 있다. 웹 검색은 이걸 지키기 어렵게 만들었다. 그래서 웹 검색이 무엇을 저장해도 되는지 먼저 정해야 했다.</p>
<p>그래프에는 빈틈이 있다. 공시에도 녹취록에도 나오지 않는 공급 관계를 물으면, 정직한 답은 "저장된 것 없음"이다. 그다음 떠오르는 쉬운 길은 웹을 검색해서 나온 내용을 저장하는 것이다. 나는 그렇게 하지 않았다. 웹 결과는 따로 둔 더 약한 계층에 두고, 관계(edge)가 되지 못하게 했다.</p>
<h2>웹 결과가 관계가 될 수 없는 이유</h2>
<p>그래프의 모든 사실은 사람이 다시 읽어볼 수 있는 원문에 대조할 수 있어야 한다. 공시의 인용문은 회사가 직접 한 말이고, 그 문서는 우리가 가지고 있다. 웹 페이지는 제3자의 보도다. 검색 뒤에 바뀌거나 사라질 수 있어서, 공시처럼 다시 확인할 방법이 없다.</p>
<p>웹 사실을 같은 테이블에 넣으면, 배포되는 그래프 안에 보장 수준이 다른 두 종류의 내용이 섞이고 화면에서는 구분할 수 없다. 그래서 약속에 기대지 않고 구조로 나눴다.</p>
<h2>구조로 나눈 방법</h2>
<p>웹 검색 모듈은 데이터베이스에 접근하지 않는다. 테스트가 모듈의 소스 코드를 읽어서 이걸 확인하므로, 경계가 조용히 무너질 수 없다. 웹 결과는 그래프와 외래키 없이 별도 테이블에 저장하고, 웹에서만 나온 회사는 회사 목록에 넣지 않는다.</p>
<p>웹을 쓴 답변의 맨 끝에는 "웹 참고 (1차 출처 아님)" 블록이 붙는다. 각 관계에는 등급이 있다. 회사가 소유한 도메인의 페이지면 공식, 제3자 보도면 언론, 소문이면 추측이다. 발행일과 조회일도 함께 적는다. 등급을 올리는 것은 아무것도 없다. 모델은 제안만 하고, 결정은 코드가 한다.</p>
<p>이 보장들 중 일부는 약속이 아니라 테스트로 확인한다.</p>
<ul>
<li>두 회사에 대한 그래프의 답은, 웹 행이 있든 없든 똑같다.</li>
<li>웹 검색 한 턴이 기본 테이블의 행을 하나도 바꾸지 않는다.</li>
<li>저장된 웹 요약은 어떤 모델 프롬프트에도 들어가지 않는다.</li>
<li>웹 링크는 관계나 인용이 될 수 없다.</li>
</ul>
<h2>인용을 코드로 확인한다</h2>
<p>검색 API는 문장마다 인용을 붙여 준다. 그래서 규칙을 하나 세웠다. 관계는 인용된 문장에서만 나올 수 있다. 맨 끝의 요약이나 인용되지 않은 문장은 아무리 확신에 차 보여도 관계가 되지 않는다. 저장되는 링크는 그 인용 문장이 달린 페이지이고, URL은 모델이 쓰지 않는다.</p>
<p>그다음 코드가 인용된 구절을 두고 두 가지를 확인한다. 두 회사 이름이 구절에 모두 있는가, 요약의 숫자가 전부 구절에 있는가. 그게 전부다. 의미나 언론사는 확인하지 않는다. 통과하면 "인용 출처 (회사명 대조 일치)", 실패하면 "관련 출처 (문장과의 연결 미검증)"로 표시한다. 구절은 페이지 원문이므로 결과만 저장하고 구절은 저장하지 않는다.</p>
<h2>결과: 절반 정도만 통과한다</h2>
<p>검사는 행의 약 절반에서만 통과한다. 처음 실제로 돌렸을 때는 29개 행 중 14개가 두 검사를 모두 통과했다. 현재 프롬프트로 나중에 돌렸을 때는 남긴 12개 행 중 6개가 통과했다.</p>
<p>실패의 대부분은 주장이 틀려서가 아니라 인용 구절이 짧아서 생긴다. 구절은 150자 안팎이라 두 번째 회사나 연도가 잘리는 경우가 많다. 구절이 한국어인데 그래프가 영문 이름만 알고 있어서 실패하기도 한다. 실패가 곧 틀린 행이라는 뜻은 아니고, 통과가 곧 맞는 행이라는 뜻도 아니다. README의 알려진 한계에도 같은 내용이 있다.</p>
<p>[TODO: 2026-09-28에 숫자 규칙을 고친 뒤로 실제 행으로 잰 통과율이 저장소에 없다. 그 뒤에 다시 돌렸다면 날짜, 행 수, 통과율을 여기에 적는다.]</p>
<h2>이 숫자에서 배운 것</h2>
<p><strong>인용은 연결 고리이지 증거가 아니다.</strong> 한 실행에서는 문장에 "로이터에 따르면"이라고 쓰여 있었는데, 인용 구절에는 "According to Yonhap News"라고 적혀 있었다. 인용 덕분에 어긋남이 보였다. 하지만 문장을 참으로 만들어 주지는 않는다.</p>
<p><strong>검사는 가짜 응답이 아니라 실제 응답으로 시험해야 한다.</strong> 처음 실제 실행에서는 결과 10개가 돌아온 검색을 0개로 읽었다. 고정해 둔 SDK가 검색 블록을 몰라서, 중첩된 결과를 빈 값으로 읽었고 실제로 있던 회사 쌍 세 개를 "찾은 것 없음"으로 기록했다. 단위 테스트는 이걸 잡지 못했다. 가짜 객체를 내가 평범한 객체로 만들었기 때문이다. 그 라운드에서 고친 결함 다섯 개 중 네 개가 같은 이유로 테스트에 보이지 않았다.</p>
<p><strong>일상적인 문장에서 실패하는 규칙이 있다.</strong> 영어 숫자 단어(two 같은 것)를 수치로 세는 규칙은 "the two companies" 같은 문장을 실패로 만들었다. 틀린 수치를 잡은 적은 한 번도 없었다. 그래서 그 규칙은 빼고 분수 단어는 남겼다.</p>
<p><strong>오래된 출처가 최신처럼 보인다.</strong> 2004년 보도자료가 현재 관계로 저장된 적이 있다. 지금은 발행된 지 3년이 넘은 행을 "N년 전 발행"으로 보여준다. 3년이라는 기준은 임시 값이고, 데이터를 보고 맞춘 값이 아니다.</p>
<h2>아직 열려 있는 것</h2>
<ul>
<li>의심스러운 행도 두 검사를 통과할 수 있다. 검사는 구절에 두 회사 이름이 있다는 것만 확인한다.</li>
<li>부정문은 추출하지 않는다. "관계가 없다"고 말하는 출처는 행을 만들지 않는다.</li>
<li>틀린 정보가 저장될 수 있다. 요약은 신뢰하기 어려운 페이지로 만든 생성 텍스트다.</li>
<li>인용 텍스트를 상업적으로 쓰려면 법률 검토가 필요하다. 아직 받지 않았다.</li>
</ul>
<p>이 모든 설계의 바탕은 시스템이 판단하지 않는다는 원칙이다. 질문한 애널리스트가 답에 책임을 진다. 시스템의 일은 각 사실이 어디서 왔고 출처가 얼마나 강한지를 보여주는 데까지다.</p>
<p>[TODO: 실명 과제로 쓸지 정한다. 레포에는 "LinqAlpha Forward Deployed Engineer coding assessment"라고 적혀 있다. 지금 초안은 "채용 과제"라고만 쓴다.]</p>
<p>[TODO: AI 코딩 에이전트가 코드와 문서 대부분을 작성했다는 사실을 본문에서 밝힐지 정한다. README에는 공개되어 있고, 역할 분담은 `docs/memo.md`에 있다. 지금 초안에는 언급이 없다.]</p>
<p>[TODO: 발행일을 정하고, 원하면 "웹 참고" 블록 화면 캡처를 넣는다. 레포에는 그 이미지가 없다.]</p>
',
  '그래프의 모든 관계는 SEC 공시나 실적발표 녹취록의 문장 하나로 이어진다. 웹 검색은 이걸 지키기 어렵게 만들었고, 그래서 무엇을 저장해도 되는지 먼저 정해야 했다.',
  '{}',
  false,
  'e8e98107-3a94-4171-9d93-ed39df78a4be',
  '2026-11-02T09:55:00+00:00'
);
