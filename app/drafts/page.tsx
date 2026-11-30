import Link from "next/link";

// 최종 시안. 화면에 붙일 때는 이것만 가져가면 된다.
const finals = [
  { href: "/", name: "v1 최종 시안", note: "화면 폭에 따라 웹과 모바일 배치가 바뀐다(1024px 기준). 입력 → 방향 한 번 묻기 → 고르는 과정 → 1편 추천. 랭킹·테마·찜·내 정보 메뉴는 지금 꺼 두었다." },
  { href: "/states", name: "v1 오류 상태 화면", note: "추천이 잘 안 됐을 때의 안내 일곱 가지. 입력창 아래, 고르는 과정 자리, 결과의 볼 수 있는 곳 자리." },
  { href: "/v1", name: "v1 최종 시안 · 모바일만", note: "넓은 화면에서도 390px 폰 틀 안에서 본다. 모바일 배치를 PC에서 확인할 때 쓴다." },
];

// 비교 시안. v1을 바탕으로 한 군데씩 바꿔 본 것이다. 아직 정해지지 않았고, 팀과 얘기한 뒤 v1에 넣을지 정한다.
const trials = [
  { href: "/v1/first", name: "첫 질문 · 모바일", note: "처음 온 사람에게 홈보다 먼저 \"어디서 보세요?\" 한 가지만 묻는다. 홈에서 OTT 고르기를 놓치는 문제와, 펼쳐진 칩 줄이 입력창을 미는 문제를 같이 풀어 본다." },
  { href: "/v1/web/first", name: "첫 질문 · 웹", note: "같은 흐름의 웹 배치." },
  { href: "/v1/show", name: "보여 주고 고르기 · 모바일", note: "방향을 먼저 묻지 않고 바로 1편을 보여 준 뒤, 결과 화면에서 반응으로 좁혀 간다." },
  { href: "/v1/web/show", name: "보여 주고 고르기 · 웹", note: "같은 흐름의 웹 배치." },
];
// 이전 시안. v1을 정하기 전에 비교하던 것으로, 구현에는 쓰지 않는다. 기록으로만 남겨 둔다.
const olds = [
  { href: "/a", name: "시안 A · 오브에게 말 걸기", note: "가운데 오브가 말을 기다리고, 결과에서는 카드가 흐르며 가운데 카드가 커진다." },
  { href: "/b", name: "시안 B · 스틸컷 무대와 큰 마이크", note: "큰 마이크가 주인공. 결과에서는 포스터 5장이 한 화면에 떠 있다." },
  { href: "/c", name: "시안 C · 떠다니는 감정과 흐르는 카드 띠", note: "감정 칩이 떠다니고, 결과에서는 대화 아래로 카드 띠가 흐른다." },
  { href: "/orb", name: "오브 상태 확인", note: "idle · listening · thinking · speaking · still 다섯 상태를 나란히 본다." },
];

const card = "block rounded-2xl border px-5 py-4 transition-colors duration-200";

// 시안 목록. 모든 시안은 예시 데이터로 화면 흐름만 보여 준다(추천 API·AI·GA 미연결).
export default function Drafts() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-8 px-6 py-12">
      <div>
        <h1 className="font-serif text-3xl font-semibold">FEELM 시안</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">v1이 최종 시안이에요. 웹과 모바일 모두 v1을 기준으로 구현해요. 아래의 이전 시안은 비교하던 기록이라 구현에는 쓰지 않아요.</p>
      </div>

      <section aria-labelledby="final-h" className="flex flex-col gap-3">
        <h2 id="final-h" className="text-xs font-medium text-amber-soft">
          최종 시안
        </h2>
        <ul className="flex flex-col gap-3">
          {finals.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className={`${card} border-amber/50 bg-amber/10 hover:border-amber`}>
                <span className="font-medium">{d.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{d.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="trial-h" className="flex flex-col gap-3">
        <h2 id="trial-h" className="text-xs font-medium text-ink">
          비교 시안 (검토 중)
        </h2>
        <ul className="flex flex-col gap-3">
          {trials.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className={`${card} border-white/15 bg-surface hover:border-amber/50`}>
                <span className="font-medium">{d.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{d.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="old-h" className="flex flex-col gap-3">
        <h2 id="old-h" className="text-xs font-medium text-ink-muted">
          이전 시안 (구현에 쓰지 않음)
        </h2>
        <ul className="flex flex-col gap-3">
          {olds.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className={`${card} border-line bg-surface hover:border-amber/50`}>
                <span className="font-medium">{d.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{d.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="text-xs leading-relaxed text-ink-muted">영화 정보와 포스터는 TMDB에서 가져온 예시예요. This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
    </main>
  );
}
