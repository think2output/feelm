-- Supabase가 "새 표에 RLS 자동 켜기" 옵션으로 만든 rls_auto_enable() 함수의 API 호출 권한을 뺀다.
-- 이 함수는 관리자 권한(SECURITY DEFINER)으로 실행되는데 public에 있어서 브라우저 키로도 호출 주소가 열려,
-- Supabase 보안 점검에서 경고가 난다. 실제로는 이벤트 트리거 전용 함수라 직접 호출이 안 되므로 위험은 낮지만,
-- 경고를 없애 진짜 경고가 묻히지 않게 한다. 이벤트 트리거(ensure_rls)는 그대로 동작한다.
-- 옵션을 끄고 만든 프로젝트에는 이 함수가 없으므로, 있을 때만 실행한다.
do $$
begin
  if exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
             where n.nspname = 'public' and p.proname = 'rls_auto_enable') then
    revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
  end if;
end $$;
