-- ============================================================
-- [IT 부캐 찾기] Supabase 초기화 SQL
-- Supabase 대시보드 > SQL Editor 에서 전체 복사 후 실행
-- ============================================================

-- 1. 결과 저장 테이블 생성
create table if not exists public.results (
  id         uuid        default gen_random_uuid() primary key,
  mbti       text        not null,
  answers    text[]      not null,
  created_at timestamptz default now()
);

-- 2. 조회 성능을 위한 인덱스
create index if not exists results_mbti_idx      on public.results (mbti);
create index if not exists results_created_at_idx on public.results (created_at desc);

-- 3. Row Level Security 활성화
alter table public.results enable row level security;

-- 4. 익명 사용자 INSERT 허용 (테스트 결과 저장)
create policy "anon_insert_results"
  on public.results
  for insert
  to anon
  with check (true);

-- 5. 익명 사용자 SELECT 허용 (참여자 수 카운팅)
create policy "anon_select_results"
  on public.results
  for select
  to anon
  using (true);
