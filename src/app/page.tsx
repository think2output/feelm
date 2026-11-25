import Link from "next/link";

const drafts = [
  { href: "/v1", name: "PRD v1 시안 · 딱 한 편", note: "입력 → 방향 한 번 묻기 → 후보 카드가 지나가며 뺀 이유를 보여 줌 → 1편 추천 → 후기. PRD v1.8 흐름." },
  { href: "/a", name: "시안 A · 오브에게 말 걸기", note: "가운데 오브가 말을 기다리고, 결과에서는 카드가 흐르며 가운데 카드가 커진다." },
  { href: "/b", name: "시안 B · 스틸컷 무대와 큰 마이크", note: "큰 마이크가 주인공. 결과에서는 포스터 5장이 한 화면에 떠 있다." },
  { href: "/c", name: "시안 C · 떠다니는 감정과 흐르는 카드 띠", note: "감정 칩이 떠다니고, 결과에서는 대화 아래로 카드 띠가 흐른다." },
  { href: "/orb", name: "오브 상태 확인", note: "idle · listening · thinking · speaking · still 다섯 상태를 나란히 본다." },
];

// 시안 목록. 각 시안은 예시 데이터로 화면 흐름만 보여 준다(추천 API·음성 인식 미연결).
export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-8 px-6 py-12">
      <div>
        <h1 className="font-serif text-3xl font-semibold">FEELM 모바일 UI 시안</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          홈 화면과 추천 결과 화면의 시안 세 가지. 감정 칩을 누르거나 입력창에 적으면 결과 화면으로 넘어가고, 하단의 홈 탭을 누르면 처음으로 돌아온다.
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {drafts.map((d) => (
          <li key={d.href}>
            <Link href={d.href} className="block rounded-2xl border border-line bg-surface px-5 py-4 transition-colors duration-200 hover:border-amber/50">
              <span className="font-medium">{d.name}</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{d.note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-xs leading-relaxed text-ink-muted">영화 정보와 포스터는 TMDB에서 가져온 예시예요. This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
    </main>
  );
}
