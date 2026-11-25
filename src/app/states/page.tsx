import Link from "next/link";
import { ERROR_STATES, ERRORS } from "@/data/v1";

const open = "inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-ink transition-colors duration-200 hover:border-amber/50 hover:text-amber-soft";

// 추천이 잘 안 됐을 때의 화면 모음. 실제 흐름에서는 서버 오류가 있어야 뜨는 상태라, 하나씩 바로 열어 볼 수 있게 모았다.
export default function States() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-8 px-6 py-12">
      <div>
        <h1 className="font-serif text-3xl font-semibold">오류 상태 화면</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          추천이 잘 안 됐을 때 무엇이 어디에 뜨는지 보여 줘요. 상태마다 모바일과 웹 배치로 열어 볼 수 있어요. 같은 화면이 폭에 따라 달라지는 것이라 문구와 동작은 같아요.
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {ERROR_STATES.map((st) => (
          <li key={st.kind} className="rounded-2xl border border-line bg-surface px-5 py-4">
            <span className="font-medium">{st.when}</span>
            <span className="mt-1 block text-sm leading-relaxed text-ink">“{ERRORS[st.kind].message.replace(/\s+/g, " ")}”</span>
            <span className="mt-1 block text-xs text-ink-muted">
              뜨는 곳: {st.where} · 버튼: {ERRORS[st.kind].button ?? "없음"}
            </span>
            {/* 같은 화면을 두 배치로 연다. 모바일은 넓은 화면에서도 폰 틀 안에서 보인다 */}
            <span className="mt-3 flex gap-2">
              <Link href={`/states/${st.kind}/mobile`} className={open}>
                모바일로 보기
              </Link>
              <Link href={`/states/${st.kind}`} className={open}>
                웹으로 보기
              </Link>
            </span>
          </li>
        ))}
      </ul>
      <Link href="/drafts" className="text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline">
        시안 목록으로
      </Link>
    </main>
  );
}
