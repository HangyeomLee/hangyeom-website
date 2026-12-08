-- Adds a short note to published posts that still mention fifa2026.ca, so they
-- don't contradict the site (which now refers to mask12.com). The post bodies
-- themselves are left as written: they describe what happened at the time.
-- VERIFY the wording is accurate before running (Supabase SQL editor).

update public.posts
set content = content
  || '<hr><p><em>Note: the store in this post now runs at mask12.com. fifa2026.ca was its earlier domain.</em></p>'
  || '<p><em>참고: 이 글의 스토어는 현재 mask12.com에서 운영 중입니다. fifa2026.ca는 이전 도메인입니다.</em></p>',
    updated_at = now()
where content like '%fifa2026.ca%'
  and content not like '%now runs at mask12.com%';
