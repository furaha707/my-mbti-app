-- IT 부캐 테스트 결과 저장 테이블
create table if not exists results (
  id uuid default gen_random_uuid() primary key,
  mbti text not null,
  answers jsonb,
  created_at timestamptz default now()
);

-- 전체 Row 수 카운팅을 위한 인덱스
create index if not exists results_mbti_idx on results(mbti);

-- 외부(익명) 유저 INSERT 허용 (RLS 설정)
alter table results enable row level security;

create policy "anyone can insert results"
  on results for insert
  to anon
  with check (true);

create policy "anyone can read count"
  on results for select
  to anon
  using (true);
