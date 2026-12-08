-- Run once in the Supabase SQL editor (Project → SQL Editor → New query).
-- The site only talks to Supabase with the service-role key (lib/supabase.ts),
-- which bypasses RLS. Enabling RLS with no anon/authenticated policies means
-- anyone holding the public anon key can no longer read drafts or write posts.

alter table public.posts enable row level security;
alter table public.categories enable row level security;

-- Sanity check: should list no policies for these tables.
select tablename, policyname, roles, cmd
from pg_policies
where schemaname = 'public' and tablename in ('posts', 'categories');

-- Storage: the blog-images bucket should be public for reads only.
-- Uploads go through /api/upload with the service-role key, so anon and
-- authenticated users need no INSERT/UPDATE/DELETE policies. List what exists
-- and drop any write policy that targets blog-images:
select policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'storage' and tablename = 'objects';
-- drop policy "<policy name>" on storage.objects;
