-- v0 안전장치용 표 2개 (요청 제한 카운터, 서비스 상태 표시)
-- 설계 근거: PRD "요청 제한 카운터는 Supabase에 둬서 서버가 여러 개로 떠도 동작", "예산 소진 표시 저장"
--
-- 보안: 두 표 모두 RLS(행 단위 접근 제한)를 켜고 허용 규칙을 하나도 만들지 않는다.
--       그러면 브라우저용 키(anon)로는 읽기·쓰기가 전부 막히고, 서버의 service role 키만 접근한다.
-- 개인정보: IP 원본은 저장하지 않는다. 서버가 비밀값(IP_HASH_SALT)을 섞어 해시한 값만 bucket 이름에 넣는다.

-- ── 요청 카운터 ───────────────────────────────────────────
-- 한 줄 = 한 칸의 횟수. bucket 이름 예 (날짜는 한국 시간 기준, 서버 코드가 만든다):
--   ip:<해시>:m:2026-11-26T14:05   IP당 분당 횟수 (20회)
--   ip:<해시>:d:2026-11-26         IP당 하루 횟수 (100회)
--   ai:d:2026-11-26                서비스 전체 하루 AI 호출 수 (상한 500회)
--   crisis:d:2026-11-26            위기 안내를 보여 준 하루 합계 (측정 계획서 4-4, 사용자 정보 없이 횟수만)
create table public.request_counts (
  bucket     text primary key,
  count      integer not null default 0,
  expires_at timestamptz            -- 지나면 지워도 되는 줄. null이면 계속 보관(위기 합계 등)
);

create index request_counts_expires_at_idx on public.request_counts (expires_at);

alter table public.request_counts enable row level security;

-- 여러 칸을 한 번에 1씩 올리고 올린 뒤의 값을 돌려준다.
-- 서버 복사본 여러 개가 동시에 불러도 숫자가 꼬이지 않게 "없으면 만들고, 있으면 +1"을 한 문장으로 처리한다.
-- 요청 한 번에 DB를 한 번만 오가도록 배열로 받는다.
--
-- 서버 코드가 지킬 것 (리뷰에서 나온 사용 규칙):
-- 1. ai:d는 IP 제한을 통과하고 실제로 AI를 부르기 직전에만 따로 올린다.
--    IP 칸과 같이 올리면, 거절된 요청까지 세져서 한 사람이 서비스 전체 하루 상한을 다 써 버릴 수 있다.
--    crisis:d도 위기 안내를 실제로 보여 줄 때만 올린다.
-- 2. 여러 사람이 같이 쓰는 칸(ai:d, crisis:d)을 한 번에 두 개 이상 넘길 때는 항상 같은 순서로 넘긴다.
--    순서가 다르면 두 요청이 서로를 기다리며 멈추는 교착 상태(deadlock)가 날 수 있다.
create function public.increment_counters(p_buckets text[], p_expires_at timestamptz[])
returns integer[]
language plpgsql
set search_path = ''
as $$
declare
  result integer[] := '{}';
  new_count integer;
begin
  if coalesce(array_length(p_buckets, 1), 0) <> coalesce(array_length(p_expires_at, 1), 0) then
    raise exception 'p_buckets와 p_expires_at의 길이가 달라요';
  end if;

  for i in 1 .. coalesce(array_length(p_buckets, 1), 0) loop
    insert into public.request_counts as rc (bucket, count, expires_at)
    values (p_buckets[i], 1, p_expires_at[i])
    on conflict (bucket) do update set count = rc.count + 1
    returning rc.count into new_count;
    result := result || new_count;
  end loop;
  return result;
end;
$$;

-- 함수도 서버(service role)만 부를 수 있게 한다
revoke execute on function public.increment_counters(text[], timestamptz[]) from public, anon, authenticated;
grant execute on function public.increment_counters(text[], timestamptz[]) to service_role;

-- 기한이 지난 카운터(분·하루 칸)를 지운다. 그대로 두면 IP별 줄이 매일 쌓여 무료 저장 용량을 쓴다.
-- Supabase 정지 방지용으로 3일마다 서버를 깨울 때 같이 부르면 된다. 지운 줄 수를 돌려준다.
create function public.delete_expired_counters()
returns integer
language sql
set search_path = ''
as $$
  with deleted as (
    delete from public.request_counts where expires_at < now() returning 1
  )
  select count(*)::integer from deleted;
$$;

revoke execute on function public.delete_expired_counters() from public, anon, authenticated;
grant execute on function public.delete_expired_counters() to service_role;

-- ── 서비스 상태 표시 ──────────────────────────────────────
-- 예: key = 'budget_exhausted', value = 'true'
--     OpenAI가 결제·크레딧 오류를 돌려주면 서버가 표시를 남기고, 이후 요청은 AI를 부르지 않는다.
--     누군가 충전한 뒤 이 줄을 지우면 다시 동작한다 (PRD "예산 소진 감지").
create table public.service_flags (
  key        text primary key,
  value      text not null,
  updated_at timestamptz not null default now()
);

alter table public.service_flags enable row level security;

-- 서버(service role)의 표 권한을 명시한다. 보통은 Supabase가 기본으로 주지만,
-- 프로젝트 설정에서 "새 표를 Data API에 자동 공개"를 끄면 서버도 접근하지 못하므로 확실히 해 둔다.
grant select, insert, update, delete on public.request_counts, public.service_flags to service_role;
