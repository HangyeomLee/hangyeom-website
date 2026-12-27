-- Run once in the Supabase SQL editor (Project -> SQL Editor -> New query).
-- Safe to re-run: every step checks before it changes anything.
--
-- Before running this, run docs/blog-drafts/publish.sql if you haven't: the home
-- page links to /blog/the-checkout-button-that-charged-twice, which that file creates.
-- Step 3 below folds its separate "-ko" row into the English post.

-- ── 1. Bilingual posts ────────────────────────────────────────────────────
-- title/content/excerpt stay the original, written in `lang`.
-- `translations` holds the other language(s), keyed by language code:
--   {"ko": {"title": "...", "content": "<p>...</p>", "excerpt": "...",
--           "model": "...", "translatedAt": "...", "sourceHash": "..."}}
alter table posts add column if not exists lang text not null default 'en';
alter table posts add column if not exists translations jsonb not null default '{}'::jsonb;
alter table posts add column if not exists translation_status text;   -- null | pending | done | error
alter table posts add column if not exists translation_error text;

-- Posts written in Korean (Hangul in the title) are Korean originals.
update posts set lang = 'ko' where lang = 'en' and title ~ '[가-힣]';

-- ── 2. Split "English <hr> Korean" posts into original + translation ───────
-- Several posts hold the English text, an <hr>, then the whole Korean version.
-- Split at the first <hr> that is followed by a Korean paragraph.
with split as (
  select
    id,
    substring(content from '^(.*?)\s*<hr\s*/?>\s*(?=<p>[^<]*[가-힣])') as en_part,
    substring(content from '^.*?<hr\s*/?>\s*(?=<p>[^<]*[가-힣])(.*)$') as ko_part
  from posts
  where lang = 'en'
    and not (translations ? 'ko')
    and content ~ '<hr\s*/?>\s*<p>[^<]*[가-힣]'
)
update posts p set
  content = s.en_part,
  translations = jsonb_set(
    p.translations, '{ko}',
    jsonb_build_object(
      'title', p.title,              -- no Korean title existed; re-translate to replace it
      'content', s.ko_part,
      'excerpt', left(regexp_replace(regexp_replace(s.ko_part, '<[^>]+>', ' ', 'g'), '\s+', ' ', 'g'), 180),
      'model', 'original',           -- written by hand, not machine-translated
      'translatedAt', now()
    )
  ),
  translation_status = 'done',
  updated_at = now()
from split s
where p.id = s.id and s.en_part is not null and s.ko_part is not null
  -- Leave posts that alternate languages paragraph by paragraph as they are.
  and s.en_part !~ '[가-힣]';

-- ── 3. Fold "<slug>-ko" rows into "<slug>" ───────────────────────────────────
update posts en set
  translations = jsonb_set(
    en.translations, '{ko}',
    jsonb_build_object(
      'title', ko.title, 'content', ko.content, 'excerpt', ko.excerpt,
      'model', 'original', 'translatedAt', now()
    )
  ),
  translation_status = 'done'
from posts ko
where ko.slug = en.slug || '-ko'
  and not (en.translations ? 'ko');

delete from posts ko
using posts en
where ko.slug = en.slug || '-ko'
  and en.translations ? 'ko';

-- ── 4. Ideas (글감): notes that aren't posts yet ─────────────────────────────
create table if not exists ideas (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  notes text not null default '',
  tags text[] not null default '{}',
  post_slug text,                       -- set once the idea becomes a draft post
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── 5. Page views (first-party analytics) ────────────────────────────────────
-- No IP addresses are stored. visitor_hash is sha256(daily salt + ip + user agent),
-- so the same visitor counts once per day and can't be followed across days.
create table if not exists page_views (
  id bigint generated always as identity primary key,
  path text not null,
  referrer_host text,
  country text,
  device text,                          -- mobile | tablet | desktop
  visitor_hash text not null,
  created_at timestamptz not null default now()
);
create index if not exists page_views_created_at_idx on page_views (created_at desc);
create index if not exists page_views_path_idx on page_views (path);

-- Same rule as posts/categories: the site uses the service-role key only, so
-- RLS on with no policies means the public anon key can't touch these tables.
alter table ideas enable row level security;
alter table page_views enable row level security;

-- ── Check ────────────────────────────────────────────────────────────────────
select slug, lang, translation_status, translations ? 'ko' as has_ko, translations ? 'en' as has_en
from posts order by created_at desc;
