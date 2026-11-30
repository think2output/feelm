"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, Check, CircleAlert, Pencil, RotateCw } from "lucide-react";
import Orb, { type OrbState } from "@/components/Orb";
import BottomNav, { SideNav, type Tab } from "@/components/v1/BottomNav";
import Picking from "@/components/v1/Picking";
import Ranking from "@/components/v1/Ranking";
import Result from "@/components/v1/Result";
import ProfileView from "@/components/theme/ProfileView";
import SavedView from "@/components/theme/SavedView";
import ThemeView from "@/components/theme/ThemeView";
import FaceIcon from "@/components/v1/FaceIcon";
import FeedbackForm from "@/components/v1/FeedbackForm";
import FirstAsk, { SOFT_RISE } from "@/components/v1/FirstAsk";
import InfoTip from "@/components/v1/InfoTip";
import RollingHint from "@/components/v1/RollingHint";
import { SafariBar, StatusBar } from "@/components/v1/DeviceChrome";
import { useSaved } from "@/lib/useSaved";
import { candidatesFor, CRISIS, DIRECTION_KIND, ERRORS, EXAMPLE_CHIPS, INPUT_HINTS, INPUT_MAX, isCrisis, MY_OTT_CHOICES, NO_MORE, OTTS, PRIVACY, readEmotion, type Candidate, type DirectionKind, type ErrorKind, type FailKind, type InputErrorKind, type OttId } from "@/data/v1";

// 메뉴(폰 하단 메뉴 · 웹 옆 메뉴)를 켤지. 2026-11-30 태오: 지금은 핵심 기능(한 줄 → 딱 1편)에 집중하느라 랭킹·테마·찜·내 정보는 꺼 둔다.
// 화면과 코드는 그대로 두었으니 true로 바꾸면 다시 나온다. 꺼져 있는 동안 웹에서는 옆 메뉴의 로고 대신 왼쪽 위 로고가 보인다
const NAV_ON = false;

// ── 보여 주고 고르게 하는 흐름(flow="show", 2026-11-27 태오 제안 시안) ──
// 방향을 먼저 묻지 않는다. 문장에서 읽은 방향으로 바로 1편을 보여 주고, 결과 화면에서
// "더 가볍게 · 더 깊게 · 짧은 걸로" 반응과 "이런 쪽은 어때요?" 방향 칩으로 좁혀 간다.
// 근거: 사람은 원하는 걸 말하기보다 본 것을 평가하는 데 능하다(구성된 선호, 비평형 추천).
// 방향 종류의 무게. 숫자가 작을수록 가볍다. "더 가볍게/더 깊게"는 같은 감정의 방향 중 가장 가까운 쪽으로 옮긴다
const WEIGHT: Record<DirectionKind, number> = { laugh: 0, thrill: 1, rest: 2, shift: 2, energy: 3, vent: 3, comfort: 4, stay: 5, think: 5, cry: 6 };
const weight = (dir: string) => WEIGHT[DIRECTION_KIND[dir] ?? "rest"];

// 이 감정×방향 후보에서 아직 안 나온 영화로 다섯 장을 만든다(맨 앞이 추천).
// shorterThan을 주면 그보다 짧은 영화 중 가장 짧은 것을 추천으로 올린다. 추천할 영화가 없으면 빈 배열
// 다섯 장이 안 차면 앞에서 나왔던 영화로 뺀 후보 자리만 채운다(고르는 과정 카드 수를 맞추려고)
function nextGroup(emotionId: string, dir: string, shown: string[], shorterThan?: number): Candidate[] {
  const all: Candidate[] = [];
  for (const c of candidatesFor(emotionId, dir).flat()) if (!all.some((a) => a.id === c.id)) all.push(c);
  const fresh = all.filter((c) => !shown.includes(c.id));
  if (shorterThan != null) {
    const s = fresh.filter((c) => c.runtime < shorterThan).sort((a, b) => a.runtime - b.runtime)[0];
    if (!s) return [];
    fresh.splice(fresh.indexOf(s), 1);
    fresh.unshift(s);
  }
  if (!fresh.length) return [];
  const group = fresh.slice(0, 5);
  for (const c of all) if (group.length < 5 && !group.includes(c)) group.push(c);
  return group;
}

// crisis: 힘든 마음이 느껴지는 글이면 읽는 중으로 가기 전에 상담 안내가 먼저 나온다
// input 입력 → reading 읽는 중 → direction 방향 한 번 묻기 → finding 영화 찾는 중 → picking 고르는 과정 → result 결과(1편)
// finding: 배포 사이트에서 방향을 고른 뒤 AI가 답할 때까지 방향 화면에 "어울리는 영화를 찾고 있어요…"가 뜨는 단계(2026-11-27 맞춤)
// "보고 나니 어때요?" 후기 화면은 팀과 다시 정하기로 해서 뺐다(2026-11-25)
// error: 고르는 과정에서 실패했을 때(느림 · AI가 길을 잃음 · 연결 끊김)
type Phase = "welcome" | "input" | "crisis" | "error" | "nomore" | "reading" | "direction" | "finding" | "picking" | "result";

const READING_MS = 1500;
// 시안에서 AI를 기다리는 척하는 시간. 배포 사이트의 실제 대기(보내고 결과까지 10초 안팎, QA 중-3)에 가깝게 6초로 둔다
const FINDING_MS = 6000;
// 중-8: 이만큼 지나도 답이 없으면 문구를 "조금만 더 고민할게요"로 바꿔, 멈춘 게 아니라 아직 일하는 중임을 다시 알린다(배포 사이트에 있는 문구)
const FINDING_SLOW_MS = 3500;
const MY_OTT_KEY = "feelm:v1:my-otts"; // 내 OTT는 이 브라우저에만 기억한다(배포 사이트처럼 다음에 와도 남는다)
const LEAVE_MS = 150; // 화면이 바뀔 때 나가는 내용이 흐려지는 시간

const chip = (on: boolean) =>
  `flex min-h-11 shrink-0 cursor-pointer items-center rounded-full border px-3.5 text-sm press ${
    on ? "border-amber bg-amber/10 text-amber-soft" : "border-white/15 bg-surface/70 text-ink hover:border-amber/50 hover:text-amber-soft"
  }`;

// PRD v1 흐름 시안. 폰 틀(/v1)과 웹(/v1/web)이 이 컴포넌트 하나를 같이 쓴다.
// web이면 1024px부터 왼쪽 메뉴가 있는 넓은 배치가 되고, 그보다 좁으면 폰 배치 그대로다.
// PRD v1 흐름 시안. 시안 A(가운데 오브)에서 출발했고, 추천은 딱 1편이다.
// 예시 데이터로 화면 흐름만 보여 준다: 무엇을 입력해도 같은 후보에서 고르고, 서버·AI·GA와 연결하지 않았다.
const SAMPLE_SAID = "오늘 회사에서 혼나서 너무 지쳤어요";
const INPUT_ERRORS: ErrorKind[] = ["invalid_input", "too_long", "rate_limited", "daily_cap"];

// demo: 상태 화면 모음(/states)에서 오류 상태 하나를 처음부터 띄울 때 쓴다. 평소 화면에서는 넘기지 않는다
// flow: "ask"(지금 흐름, 방향을 먼저 묻는다) · "show"(방향을 묻지 않고 바로 보여 준 뒤 결과에서 좁혀 간다)
// first: 비교 시안(/v1/first). 홈보다 먼저 "어디서 보세요?" 한 가지만 묻는 첫 화면을 보여 준다.
//   실제로는 내 OTT를 한 번도 고른 적 없는 사람에게만 나와야 한다. 시안은 검토하기 쉽게 이 주소로 들어올 때마다 보여 준다
export default function V1App({ web = false, demo, flow = "ask", first = false }: { web?: boolean; demo?: ErrorKind; flow?: "ask" | "show"; first?: boolean }) {
  const showFlow = flow === "show";
  const demoInput = demo && INPUT_ERRORS.includes(demo) ? (demo as InputErrorKind) : null;
  const demoFail = demo === "timeout" || demo === "ai_invalid" || demo === "network" ? demo : null;
  // 웹 배치에서만 붙는 클래스. 모두 lg: 로 시작해서 좁은 화면에서는 폰 배치가 그대로 남는다
  const w = (classes: string) => (web ? classes : "");
  const [tab, setTab] = useState<Tab>("home");
  const { saved, hydrated, isSaved, toggleSave } = useSaved();
  const [phase, setPhase] = useState<Phase>(demoFail ? "error" : demo === "no_provider" ? "result" : first && !demo ? "welcome" : "input");
  const [inputError, setInputError] = useState<InputErrorKind | null>(demoInput); // 입력창 아래에 뜨는 안내
  const [failKind, setFailKind] = useState<FailKind>(demoFail ?? "timeout");
  const [noOtt, setNoOtt] = useState(demo === "no_provider");
  // 내 OTT: 비어 있으면 "상관없어요". 고른 곳은 결과의 보러 가기에서 맨 앞에 오고 "내 OTT"로 읽힌다
  const [myOtts, setMyOtts] = useState<OttId[]>([]);
  const [ottOpen, setOttOpen] = useState(false);
  const [inputFocused, setInputFocused] = useState(false); // 입력창에 들어가 있으면 예시 문장이 멈춘다
  // 첫 질문 화면에서 막 넘어온 홈인지(11/30 태오). 그때만 홈의 내용이 가만히 뜨지 않고 위에서부터 차례로 떠오른다.
  // 평소 홈(처음 화면, 로고로 돌아왔을 때)은 예전처럼 바로 보인다
  const [entering, setEntering] = useState(false);
  const enter = (_i: number) => (entering ? "rise" : "");
  const enterStyle = (i: number) => (entering ? ({ "--rise-delay": `${(0.1 + i * 0.24).toFixed(2)}s`, "--rise-dur": SOFT_RISE.dur, "--rise-ease": SOFT_RISE.ease } as React.CSSProperties) : undefined);
  // 닫힐 때 움직임(11/28 태오): 칩 줄이 살짝 올라가며 사라지고(0.165초, 나갈 때 곡선 ease-exit), 그사이 자리가 천천히 출발해 속도를 냈다가 부드럽게 멈추며 한 줄 높이로 줄어든다(0.33초).
  // 접힌 줄은 튀지 않고 조용히 떠오른다(0.22초, globals.css의 settle). 처음 값보다 10% 느리게 했다
  const [ottClosing, setOttClosing] = useState(false);
  const [ottSettle, setOttSettle] = useState(false); // 방금 닫혔을 때만 접힌 줄이 떠오른다. 처음부터 접혀 있으면 가만히 있는다
  const ottBox = useRef<HTMLDivElement>(null);
  const ottGroup = useRef<HTMLDivElement>(null);
  const ottTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(ottTimer.current), []);
  const closeOtt = () => {
    if (ottClosing) return;
    const box = ottBox.current;
    // 움직임 줄이기 설정이면 움직임 없이 바로 바꾼다
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOttOpen(false);
      return;
    }
    // 폰에서는 칩이 두세 줄이라 닫히면 높이가 확 준다. 아래 입력창이 툭 올라오지 않게 자리를 부드럽게 줄인다
    box.animate([{ height: `${box.offsetHeight}px` }, { height: "44px" }], { duration: 330, easing: "cubic-bezier(0.65, 0, 0.35, 1)" });
    // 칩 줄은 떠오름(rise) 애니메이션이 걸려 있어서 CSS transition으로는 투명도가 서서히 바뀌지 않는다. 그래서 여기서 직접 움직인다
    ottGroup.current?.animate([{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-4px)" }], { duration: 165, easing: "cubic-bezier(0.8, 0, 0.8, 0)", fill: "forwards" });
    setOttClosing(true);
    ottTimer.current = window.setTimeout(() => {
      setOttClosing(false);
      setOttSettle(true);
      setOttOpen(false);
    }, 165);
  };
  useEffect(() => {
    try {
      const v = JSON.parse(window.localStorage.getItem(MY_OTT_KEY) ?? "[]");
      if (Array.isArray(v)) setMyOtts(v.filter((id): id is OttId => (MY_OTT_CHOICES as readonly string[]).includes(id)));
    } catch {}
  }, []);
  const toggleOtt = (id: OttId) =>
    setMyOtts((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(MY_OTT_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  const [draft, setDraft] = useState(demo === "too_long" ? "오늘 하루가 너무 길었어요. ".repeat(40).slice(0, INPUT_MAX) : "");
  const [said, setSaid] = useState(demo && !demoInput ? SAMPLE_SAID : "");
  const [direction, setDirection] = useState(demo === "no_provider" ? "아무 생각 없이 쉬고 싶어요" : "");
  const [round, setRound] = useState(0); // 몇 번째 후보 묶음인지. "다른 영화 추천"을 누를 때마다 1씩 늘어난다
  const timer = useRef<number | undefined>(undefined);
  const slowTimer = useRef<number | undefined>(undefined);
  const [slow, setSlow] = useState(false); // 찾는 중이 길어졌는지
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const feedbackOpener = useRef<HTMLElement | null>(null); // 폼을 닫으면 포커스를 돌려줄 버튼
  const [leaving, setLeaving] = useState(false);
  const leaveTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      window.clearTimeout(slowTimer.current);
      window.clearTimeout(leaveTimer.current);
    },
    [],
  );

  // 화면을 바꿀 때: 지금 내용이 먼저 흐려지고(LEAVE_MS), 그다음 새 내용이 나타난다. 오브는 이 바깥에 있어서 끊기지 않고 이어진다
  const swap = (next: () => void) => {
    setLeaving(true);
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => {
      next();
      setLeaving(false);
    }, LEAVE_MS);
  };

  const read = useMemo(() => readEmotion(said), [said]);
  // 읽은 감정과 고른 방향에 맞는 후보 묶음들. 한 묶음은 다섯 편(맨 앞이 추천, 나머지 넷이 뺀 후보)이고 묶음끼리 영화가 겹치지 않는다.
  // "다른 영화 추천"을 누르면 다음 묶음으로 넘어가서, 앞에서 후보로 나왔던 영화는 추천으로도 뺀 후보로도 다시 나오지 않는다
  const rounds = useMemo(() => candidatesFor(read.emotion.id, direction), [read, direction]);
  // show 흐름: 묶음 순서 대신 지금 보여 줄 다섯 장과, 앞에서 후보로 나왔던 영화 목록을 직접 들고 있는다
  const [showGroup, setShowGroup] = useState<Candidate[] | null>(null);
  const [shown, setShown] = useState<string[]>([]);
  const group = showFlow && showGroup ? showGroup : rounds[Math.min(round, rounds.length - 1)];
  const pick = group[0];
  // 지나가는 카드: 뺀 후보 넉 장 → 마지막에 고른 한 장 (묶음이 바뀔 때만 새로 만든다. 매번 새로 만들면 고르는 과정 연출이 처음부터 다시 돈다)
  const lineup = useMemo(() => [...group.slice(1), group[0]], [group]);
  // 결과 화면에서 "이 영화로 볼게요"로 바꾼 후보(11/30 태오). 바꾸면 그 영화가 결과의 주인공이 되고, 처음 추천작은 후보 칸으로 내려간다.
  // 묶음끼리 영화가 겹치지 않아서 다음 묶음으로 넘어가면 저절로 풀린다. 새로 찾기 시작할 때(send·choose)는 직접 지운다
  const [swapId, setSwapId] = useState<string | null>(null);
  const swapped = group.slice(1).find((c) => c.id === swapId);
  const shownPick = swapped ?? pick;
  const considered = swapped ? [pick, ...group.slice(1, 4).filter((c) => c.id !== swapped.id)] : group.slice(1, 4);
  const mainBox = useRef<HTMLElement>(null);
  const swapPick = (id: string) =>
    swap(() => {
      setSwapId(id);
      // 후보 칸은 화면 아래쪽에 있다. 바뀐 영화의 카드가 보이게 맨 위로 올린다
      mainBox.current?.scrollTo({ top: 0 });
    });

  // 읽는 중 → 잠시 뒤 방향 질문
  // show 흐름은 방향을 묻지 않고, 문장에서 짐작한 방향(없으면 감정의 기본 방향)으로 바로 찾기 시작한다
  const startReading = (value: string) => {
    setPhase("reading");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (!showFlow) return setPhase("direction");
      const r = readEmotion(value);
      choose(r.guess ?? r.emotion.fallback, r.emotion.id);
    }, READING_MS);
  };

  const send = (text: string) => {
    const value = text.trim().slice(0, INPUT_MAX);
    // 빈 입력은 보내기 버튼이 잠겨 있어서 여기까지 오지 않는다(엔터만 눌렀을 때도 그냥 둔다)
    if (!value) return;
    if (inputError === "rate_limited" || inputError === "daily_cap") return;
    setInputError(null);
    swap(() => {
      setSaid(value);
      setDraft("");
      setRound(0);
      setSwapId(null);
      setEntering(false); // 한 번 떠오른 뒤에는 홈으로 돌아와도 다시 떠오르지 않는다
      // 위기 표현이면 영화보다 상담 안내가 먼저다. "영화 추천 계속 볼게요"를 누르면 평소 흐름으로 이어진다
      if (isCrisis(value)) setPhase("crisis");
      else startReading(value);
    });
  };

  // 방향을 고르면 화면은 그대로 두고 고른 칩만 켠 채 "어울리는 영화를 찾고 있어요…"를 띄운다. AI가 답하면 고르는 과정으로 간다
  // 중-8(QA 11/27, 우현 #2 "방향 칩을 누른 뒤 작동 중인지 모르겠어요"): 누른 칩이 숨 쉬듯 빛나고 칩 안에서 점 세 개가 뛴다.
  // 나머지 칩은 흐려지고, 오브는 생각하는 모습이 되고, 아래 문구는 시간이 지나면 바뀐다
  const choose = (dir: string, emotionId = read.emotion.id) => {
    setDirection(dir);
    setRound(0);
    setSwapId(null);
    if (showFlow) {
      setShown([]);
      setShowGroup(nextGroup(emotionId, dir, []));
    }
    setSlow(false);
    setPhase("finding");
    window.clearTimeout(timer.current);
    window.clearTimeout(slowTimer.current);
    slowTimer.current = window.setTimeout(() => setSlow(true), FINDING_SLOW_MS);
    timer.current = window.setTimeout(() => swap(() => setPhase("picking")), FINDING_MS);
  };

  // 고르는 과정 → 결과: 확정된 카드가 결과 화면의 카드 자리로 옮겨 간다(View Transitions).
  // 지원하지 않는 브라우저와 움직임 줄이기 설정에서는 바로 바뀐다
  const toResult = useCallback(() => {
    const show = () => setPhase("result");
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return show();
    doc.startViewTransition(() => flushSync(show));
  }, []);

  // 다른 영화 추천: 같은 감정·같은 방향으로, 앞에서 후보로 나왔던 영화를 모두 빼고 새 다섯 편에서 다시 고른다 (방향은 다시 묻지 않는다).
  // 시안은 미리 뽑아 둔 묶음이 2~3개다. 다 쓰면 본 영화를 다시 꺼내지 않고 "다 보여 드렸어요" 안내를 띄운다
  // show 흐름의 좁혀 가기: 방향을 옮기거나(더 가볍게·더 깊게·이런 쪽은 어때요?) 더 짧은 영화로(짧은 걸로) 다시 고른다.
  // 지금 묶음의 다섯 편은 모두 '나왔던 영화'가 되어 다시 추천되지 않는다
  const tuneTo = (dir: string, shorterThan?: number) => {
    const seen = [...shown, ...group.map((c) => c.id)];
    const next = nextGroup(read.emotion.id, dir, seen, shorterThan);
    if (!next.length) return swap(() => setPhase("nomore"));
    swap(() => {
      setShown(seen);
      setDirection(dir);
      setShowGroup(next);
      setNoOtt(false);
      setPhase("picking");
    });
  };
  const nearest = (lighter: boolean) => {
    const now = weight(direction);
    return read.emotion.directions
      .filter((d) => d !== direction && (lighter ? weight(d) < now : weight(d) > now))
      .sort((a, b) => Math.abs(weight(a) - now) - Math.abs(weight(b) - now))[0];
  };
  const lighterDir = showFlow ? nearest(true) : undefined;
  const deeperDir = showFlow ? nearest(false) : undefined;
  const canShorter = showFlow && nextGroup(read.emotion.id, direction, [...shown, ...group.map((c) => c.id)], pick.runtime).length > 0;

  const retry = () => {
    if (showFlow) return tuneTo(direction);
    if (round + 1 >= rounds.length) return swap(() => setPhase("nomore"));
    swap(() => {
      setNoOtt(false);
      setRound((n) => n + 1);
      setPhase("picking");
    });
  };

  const reset = () => {
    const clear = () => {
      window.clearTimeout(timer.current);
      window.clearTimeout(slowTimer.current);
      setPhase("input");
      setInputError(null);
      setNoOtt(false);
      setSaid("");
      setDirection("");
      setShowGroup(null);
      setShown([]);
    };
    // 다른 탭에서 로고를 누르면 바로 홈으로 간다. 홈 안에서는 내용이 흐려진 뒤 처음 화면이 나온다
    if (tab !== "home") {
      setTab("home");
      clear();
    } else swap(clear);
  };

  const big = phase === "welcome" || phase === "input" || phase === "crisis" || phase === "error" || phase === "nomore" || phase === "reading" || phase === "direction" || phase === "finding";
  const orbState: OrbState = phase === "reading" || phase === "finding" || phase === "picking" ? "thinking" : phase === "direction" ? "speaking" : "idle";

  return (
    <div className={`grid min-h-dvh grid-cols-[minmax(0,1fr)] place-items-center bg-surface sm:py-6 ${w("lg:py-0")}`}>
      <div className={`${web ? "v1-web " : ""}relative flex h-dvh w-full min-w-0 flex-col overflow-clip bg-bg sm:h-[844px] sm:max-h-[calc(100dvh-48px)] sm:w-[390px] sm:rounded-3xl sm:ring-1 sm:ring-line ${w("lg:h-dvh lg:max-h-none lg:w-full lg:flex-row lg:rounded-none lg:ring-0")}`}>
        {NAV_ON && web && <SideNav tab={tab} onTab={setTab} savedDot={saved.length > 0} onLogo={reset} />}

        {/* 폰 틀로 볼 때만(640px 이상, 웹 배치 전까지) 위에 iPhone 상태 바를 둔다. 실제 폰에서는 기기가 그리므로 숨긴다 */}
        <StatusBar className={`hidden sm:flex ${w("lg:hidden")}`} />

        {/* 화면 본문 칸. 폰에서는 틀 전체이고, 웹에서는 왼쪽 메뉴의 오른쪽이다. 빛 번짐과 헤더는 이 칸을 기준으로 놓인다 */}
        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-clip">
        {/* 오브 뒤의 빛 번짐. 스크롤 영역(main) 안에 두면 헤더 경계에서 잘리므로 틀 바로 아래에 두고, 오브 중심을 따라 같은 시간·곡선으로 움직인다.
            blur 필터 대신 방사형 그라데이션을 써서 가장자리가 네모로 끊기지 않는다 */}
        {tab === "home" && phase !== "result" && (
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 size-[440px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-ember)_20%,transparent)_0%,color-mix(in_srgb,var(--color-ember)_9%,transparent)_45%,transparent_100%)] transition-[top,transform] duration-700 ease-linger motion-reduce:transition-none"
            style={{ top: `calc(${68 + (big ? (phase === "input" || phase === "welcome" ? 36 : 12) + 66 : 24)}px + var(--home-shift, 0px))`, transform: `translate(-50%, -50%) scale(${big ? 1 : 0.5})` }}
          />
        )}

        {/* 헤더는 바탕 없이 화면 위에 떠 있다. 자리를 따로 차지하지 않아서 내용이 헤더 경계에서 끊겨 보이지 않는다 */}
        <header className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[68px] items-center gap-3 px-4 ${NAV_ON ? w("lg:hidden") : ""}`}>
          {/* 로고는 심벌만 쓴다(옆의 글자 없음). 누르면 처음 화면으로 돌아간다 */}
          <button type="button" onClick={reset} aria-label="FEELM 처음으로" className="pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo/feelm-symbol.svg" width={180} height={230} alt="" draggable={false} className="h-8 w-auto" />
          </button>
        </header>

        {/* 헤더 높이만큼 위 여백을 두고 화면 맨 위부터 차지한다. 스크롤해 올라간 내용은 로고 아래에서 선으로 잘리지 않고 서서히 사라진다 */}
        <main ref={mainBox} className={`no-scrollbar relative flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-clip pt-[68px] [mask-image:linear-gradient(to_bottom,transparent_0,transparent_16px,black_68px)] ${w("lg:[mask-image:none]")}`}>
          {tab === "rank" && (
            <div className={`flex flex-1 flex-col ${w("lg:mx-auto lg:w-full lg:max-w-[720px]")}`}>
              <Ranking wide={web} />
            </div>
          )}

          {/* 찜 · 테마 · 내 정보는 같은 찜 목록(useSaved, 이 브라우저에만 저장)을 본다. 테마에서 하트를 누르면 찜 탭과 내 정보의 개수에 바로 반영된다 */}
          {tab === "saved" && (
            <div className={`px-4 pb-6 pt-2 ${w("lg:mx-auto lg:w-full lg:max-w-[960px] lg:px-8")}`}>
              <SavedView hydrated={hydrated} saved={saved} onToggleSave={toggleSave} onBrowse={() => setTab("theme")} />
            </div>
          )}

          {tab === "theme" && (
            <div className={`px-4 pb-6 pt-2 ${w("lg:mx-auto lg:w-full lg:max-w-[960px] lg:px-8")}`}>
              <ThemeView sample isSaved={isSaved} onToggleSave={toggleSave} />
            </div>
          )}

          {tab === "me" && (
            <div className={`px-4 pb-6 pt-2 ${w("lg:mx-auto lg:w-full lg:max-w-[560px]")}`}>
              <ProfileView savedCount={saved.length} onNavigate={setTab} />
            </div>
          )}

          {tab === "home" && (
            <>
            {/* 웹: 창이 높으면 내용이 위에 몰리고 아래가 텅 비어서(11/30 태오), 남는 높이의 절반만큼 내용을 내린다.
                모든 단계가 같은 만큼 내려가므로 오브 자리는 단계가 바뀌어도 그대로다. 결과 화면은 내용이 길어서 덜 내린다.
                거기에 창 높이의 5%만큼 더 내려서 가운데보다 살짝 아래에 둔다(11/30 태오: 전체가 아래로 5%만 더). 결과 화면은 그대로다.
                창이 낮으면(약 730px 아래) 0이라 작은 창에서는 예전 배치 그대로다. 폰은 해당 없음.
                내리는 양은 globals.css의 --home-shift · --result-shift에 있다. 오브 뒤의 빛 번짐도 같은 값만큼 내려야 해서 한곳에 뒀다 */}
            {web && (
              <div
                aria-hidden
                className="hidden shrink-0 transition-[height] duration-700 ease-linger motion-reduce:transition-none lg:block"
                style={{ height: phase === "result" ? "var(--result-shift, 0px)" : "var(--home-shift, 0px)" }}
              />
            )}
            {/* 오브: 한 개를 계속 쓰고 크기·자리만 바꿔서, 화면이 바뀌어도 끊기지 않고 이어진다 */}
            {phase !== "result" && (
              <div
                className="relative mx-auto w-40 shrink-0 transition-[height,margin] duration-700 ease-linger motion-reduce:transition-none"
                style={{ height: big ? 132 : 48, marginTop: big ? (phase === "input" || phase === "welcome" ? 36 : 12) : 0 }}
              >
                <div className="absolute left-1/2 top-1/2 transition-transform duration-700 ease-linger motion-reduce:transition-none" style={{ transform: `translate(-50%, -50%) scale(${big ? 1 : 0.34})` }}>
                  <Orb size={112} state={orbState} />
                </div>
              </div>
            )}

            {/* 단계마다 바뀌는 내용. 화면이 바뀔 때 먼저 흐려졌다가 새 내용으로 돌아온다 */}
            <div className={`flex shrink-0 grow flex-col transition-opacity ease-exit motion-reduce:transition-none ${w(phase === "result" ? "lg:mx-auto lg:w-full lg:max-w-[880px]" : "lg:mx-auto lg:w-full lg:max-w-[560px]")}`} style={{ opacity: leaving ? 0 : 1, transitionDuration: `${LEAVE_MS}ms` }}>
            {phase === "welcome" && <FirstAsk picked={myOtts} onToggle={toggleOtt} onDone={() => swap(() => { setEntering(true); setPhase("input"); })} />}
            {phase === "input" && (
              <>
                <h1 className={`mt-4 whitespace-pre-line px-8 text-center font-serif text-xl leading-7 ${enter(0)}`} style={enterStyle(0)}>{"오늘 어떤 하루였어요?\n딱 한 편만 골라 드릴게요."}</h1>
                <p className={`mx-auto mt-3 max-w-[300px] px-2 text-center text-sm leading-5 text-ink-muted ${enter(1)}`} style={enterStyle(1)}>지금 마음을 한 줄로 적거나, 아래에서 골라 주세요.</p>

                {/* 웹(Figma 1 입력 · 1440, 11/27): 칩 묶음 폭을 414px로 좁혀 3개 + 2개 두 줄로 가운데 모은다.
                    안내 문장과의 사이는 54px (Figma 1-2 입력 · 펼침 · 1440, 11/27 저녁) */}
                <ul aria-label="예시" className={`mt-6 flex flex-wrap justify-center gap-2 px-4 ${w("lg:mx-auto lg:mt-[54px] lg:w-full lg:max-w-[414px] lg:px-0")} ${enter(2)}`} style={enterStyle(2)}>
                  {EXAMPLE_CHIPS.map((label) => (
                    <li key={label}>
                      <button type="button" disabled={inputError === "daily_cap"} onClick={() => send(label)} className={`${chip(false)} disabled:cursor-default disabled:opacity-40`}>
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>

                {/* 웹: 칩 아래 36px에 내 OTT 줄, 그 아래 28px에 입력창(Figma 1-2 입력 · 펼침 · 1440, 11/27 저녁). 폰은 그대로 16px · 8px */}
                <div className={`mt-auto flex flex-col gap-2 px-4 pb-5 pt-6 ${w("lg:mt-9 lg:pt-0")} ${enter(3)}`} style={enterStyle(3)}>
                  {/* 내 OTT(배포 사이트와 같은 자리·문구). 접혀 있을 때는 "내 OTT: 넷플릭스 ✎" 한 줄이고, 누르면 그 자리에서 고르는 칩 줄로 바뀐다.
                      여러 곳을 고를 수 있고, 하나도 안 고르면 "상관없어요"다 */}
                  <div ref={ottBox} className={`flex min-h-11 items-center justify-center ${w("lg:mb-5")}`}>
                    {ottOpen ? (
                      <div role="group" aria-label="어디서 보세요?" ref={ottGroup} className={`rise flex flex-wrap items-center justify-center gap-1.5 ${ottClosing ? "pointer-events-none" : ""}`}>
                        <span className="mr-1 text-sm text-ink">어디서 보세요?</span>
                        {MY_OTT_CHOICES.map((id) => {
                          const on = myOtts.includes(id);
                          const ott = OTTS[id];
                          // 11/27: 글자 대신 OTT 로고. 결과 화면 "보러 가기"와 같은 흰 알약(76×40)을 홈에서는 줄여 쓴다.
                          // 웹(1024px~): 20% 줄임(61×32, 로고 폭 0.8배) · 폰: 거기서 10% 더 줄임(55×29, 로고 폭 0.72배)
                          // 누르는 칸은 그대로 44px 이상(min-h-11)이라 손가락으로 누르기 쉬운 크기는 유지된다.
                          // 로고들이 흰 바탕 기준이라 어두운 칩에 바로 올리지 않는다. 고르면 앰버 테두리와 체크 배지가 붙는다
                          return (
                            <button
                              key={id}
                              type="button"
                              aria-pressed={on}
                              aria-label={ott.name}
                              onClick={() => toggleOtt(id)}
                              // 웹: 누르는 칸 폭 65px(알약 61px + 양옆 2px). Figma Chip/OTT logo의 Size=Web과 같다
                              className={`press relative grid min-h-11 cursor-pointer place-items-center rounded-full ${w("lg:px-0.5")}`}
                            >
                              <span
                                className={`grid h-[29px] w-[55px] place-items-center rounded-full bg-white px-1.5 transition-[box-shadow,opacity] duration-200 ${w("lg:h-8 lg:w-[61px] lg:px-2")} ${
                                  on ? "shadow-[0_0_0_2px_var(--color-bg),0_0_0_4px_var(--color-amber)]" : "opacity-80 hover:opacity-100"
                                }`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={ott.logo}
                                  alt=""
                                  draggable={false}
                                  style={{ "--logo-m": `${Math.round(ott.logoW * 0.72)}px`, "--logo-l": `${Math.round(ott.logoW * 0.8)}px` } as React.CSSProperties}
                                  // 디즈니+만 위쪽 아치 때문에 가운데에 두면 아래로 처져 보여서 살짝 올린다(Figma Chip/OTT logo, 11/27 태오 조정):
                                  // 폰 위로 1.5px · 웹 위로 1.7px, 오른쪽 0.5px
                                  className={`h-auto w-[var(--logo-m)] max-w-none shrink-0 ${w("lg:w-[var(--logo-l)]")} ${
                                    id === "disney" ? `-translate-y-[1.5px] ${w("lg:translate-x-[0.5px] lg:-translate-y-[1.7px]")}` : ""
                                  }`}
                                />
                              </span>
                              {on && (
                                <span aria-hidden className="absolute -right-1 -top-0.5 grid size-4 place-items-center rounded-full bg-amber text-black">
                                  <Check size={11} strokeWidth={3} />
                                </span>
                              )}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={closeOtt}
                          className="press inline-flex min-h-11 cursor-pointer items-center rounded-full px-3 text-xs text-ink-muted underline underline-offset-4 hover:text-ink"
                        >
                          {myOtts.length ? "다 골랐어요" : "상관없어요"}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => { setOttSettle(false); setOttOpen(true); }}
                        aria-label={`내 OTT 바꾸기 (${myOtts.length ? myOtts.map((id) => OTTS[id].name).join(", ") : "상관없어요"})`}
                        className={`press inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs text-ink-muted hover:text-ink ${ottSettle ? "settle" : ""}`}
                      >
                        내 OTT: <span className="text-ink">{myOtts.length ? myOtts.map((id) => OTTS[id].name).join(", ") : "상관없어요"}</span>
                        <Pencil size={12} aria-hidden />
                      </button>
                    )}
                  </div>
                  <form
                    className="relative"
                    onSubmit={(e) => {
                      e.preventDefault();
                      send(draft);
                    }}
                  >
                    <label>
                      <span className="sr-only">지금 마음을 한 줄로 적어 주세요</span>
                      <input
                        value={draft}
                        onChange={(e) => {
                          setDraft(e.target.value);
                          // 쓰기 시작하면 안내를 거둔다. 300자를 다 채우면 더 못 쓴다는 걸 알린다
                          if (inputError !== "rate_limited" && inputError !== "daily_cap") setInputError(e.target.value.length >= INPUT_MAX ? "too_long" : null);
                        }}
                        disabled={inputError === "daily_cap"}
                        aria-invalid={inputError ? true : undefined}
                        aria-describedby={inputError ? "input-error" : undefined}
                        maxLength={INPUT_MAX}
                        onFocus={() => setInputFocused(true)}
                        onBlur={() => setInputFocused(false)}
                        className="h-14 w-full rounded-full border bg-surface/80 pl-6 pr-14 text-base text-ink backdrop-blur-md transition-colors duration-300 placeholder:text-ink-muted focus:border-amber/60 border-white/25 disabled:opacity-50"
                      />
                      {/* 예시 문장: 아직 아무것도 안 썼을 때만 보인다. 입력창에 들어가 있는 동안에는 멈춘다 */}
                      {!draft && <RollingHint items={INPUT_HINTS} paused={inputFocused} />}
                    </label>
                    <button
                      type="submit"
                      aria-label="보내기"
                      disabled={!draft.trim() || inputError === "daily_cap"}
                      className="press absolute right-1.5 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-amber text-black transition-[background-color,opacity] duration-200 hover:bg-amber-soft disabled:cursor-default disabled:bg-transparent disabled:text-ink-muted disabled:hover:bg-transparent"
                    >
                      <ArrowRight size={18} aria-hidden />
                    </button>
                  </form>
                  {/* 입력창 아래 안내: 빈 입력 · 300자 · 너무 자주 · 오늘 횟수. 자리를 미리 잡아 두지 않고, 뜰 때만 한 줄이 생긴다 */}
                  {(inputError || draft.length >= INPUT_MAX - 50) && (
                    <div className="flex items-start justify-between gap-3 px-2">
                      <p id="input-error" role="alert" className="flex items-center gap-1.5 text-left text-sm text-danger">
                        {inputError && (
                          <>
                            <CircleAlert size={14} aria-hidden className="shrink-0" />
                            {ERRORS[inputError].message}
                          </>
                        )}
                      </p>
                      {draft.length >= INPUT_MAX - 50 && (
                        <p className={`shrink-0 text-xs tabular-nums ${draft.length >= INPUT_MAX ? "text-danger" : "text-ink-muted"}`}>
                          {draft.length} / {INPUT_MAX}
                        </p>
                      )}
                    </div>
                  )}
                  <p className="mt-1 flex items-center justify-center gap-1.5 text-center text-[11px] leading-relaxed text-ink-muted">
                    {PRIVACY.line}
                    <InfoTip text={PRIVACY.tip} label={PRIVACY.label} side="top" align="end" />
                  </p>
                </div>
              </>
            )}

            {(phase === "reading" || phase === "direction" || phase === "finding") && (
              <div className="flex flex-1 flex-col px-4 pb-6">
                {/* 사용자가 한 말. 읽은 감정 단어에는 밑줄을 긋는다 */}
                <p className="mx-auto mt-4 max-w-[320px] text-center text-base leading-relaxed text-ink-muted">
                  “<Underlined text={said} words={phase === "reading" ? [] : read.keywords} />”
                </p>

                {phase === "reading" ? (
                  <p role="status" className="mt-5 text-center font-serif text-lg leading-7">
                    이야기를 다시 읽고 있어요…
                  </p>
                ) : showFlow ? (
                  // show 흐름: 방향을 묻지 않는다. 읽은 마음만 보여 주고 바로 찾는다
                  <div className="rise mt-5 text-center">
                    {read.emotion.feel && (
                      <p className="font-serif text-xl leading-8">
                        지금 마음이 <span className="text-amber-soft">{read.emotion.feel}</span>
                      </p>
                    )}
                    <p key={slow ? "slow" : "find"} role="status" className="rise mt-6 font-serif text-lg leading-7">
                      {slow ? "조금만 더 고민할게요" : "어울리는 영화를 찾고 있어요…"}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="rise mt-5 text-center">
                      {/* 감정을 못 읽었으면 "지금 마음이 ○○" 줄 없이 질문이 제목 자리에 온다. 감정은 되묻지 않는다 */}
                      {read.emotion.feel ? (
                        <>
                          <p className="font-serif text-xl leading-8">
                            지금 마음이 <span className="text-amber-soft">{read.emotion.feel}</span>
                          </p>
                          <p id="dir-q" className="mt-1 text-sm text-ink-muted">
                            지금은 어떤 영화가 필요하세요?
                          </p>
                        </>
                      ) : (
                        <p id="dir-q" className="font-serif text-xl leading-8">
                          지금은 어떤 영화가 필요하세요?
                        </p>
                      )}
                    </div>

                    <ul aria-labelledby="dir-q" className="mt-6 flex flex-col items-stretch gap-2">
                      {read.emotion.directions.map((dir, i) => (
                        <li key={dir} className="rise" style={{ "--rise-delay": `${0.08 + i * 0.06}s` } as React.CSSProperties}>
                          {/* AI가 문장에서 짐작한 방향은 미리 강조해 둔다. 맞아도 한 번은 묻는다 */}
                          {/* 왼쪽 표정은 방향의 종류를 한눈에 알려 준다. 종류가 정해지지 않은 문구는 표정 없이 글만 나온다 */}
                          {/* 찾는 중(finding)에는 고른 칩만 켜 두고 모두 잠근다 */}
                          <button
                            type="button"
                            disabled={phase === "finding"}
                            onClick={() => choose(dir)}
                            className={`${chip(phase === "finding" ? direction === dir : read.guess === dir)} relative w-full justify-center px-12 transition-[opacity,transform] duration-500 ease-linger disabled:cursor-default ${
                              phase === "finding" ? (direction === dir ? "v1-wait-glow" : "scale-[0.98] opacity-40") : ""
                            }`}
                          >
                            {/* 찾는 중: 고른 칩 오른쪽에서 점 세 개가 차례로 뛴다(표정 아이콘의 반대편) */}
                            {phase === "finding" && direction === dir && (
                              <span aria-hidden className="v1-dots absolute right-4 top-1/2 flex -translate-y-1/2 gap-1">
                                <span className="size-1.5 rounded-full bg-amber-soft" />
                                <span className="size-1.5 rounded-full bg-amber-soft" />
                                <span className="size-1.5 rounded-full bg-amber-soft" />
                              </span>
                            )}
                            {DIRECTION_KIND[dir] && <FaceIcon kind={DIRECTION_KIND[dir]} className="absolute left-4 top-1/2 -translate-y-1/2" />}
                            {dir}
                          </button>
                        </li>
                      ))}
                      {phase === "direction" && (
                        <li className="rise" style={{ "--rise-delay": `${0.08 + read.emotion.directions.length * 0.06}s` } as React.CSSProperties}>
                          <button type="button" onClick={() => choose(read.guess ?? read.emotion.fallback)} className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full text-sm text-ink-muted transition-colors duration-200 hover:text-ink">
                            그냥 골라 주세요
                          </button>
                        </li>
                      )}
                    </ul>

                    {phase === "finding" ? (
                      // 문구가 바뀌면 다시 떠올라서, 바뀐 걸 눈치챌 수 있다
                      <p key={slow ? "slow" : "find"} role="status" className="rise mt-6 text-center font-serif text-lg leading-7">
                        {slow ? "조금만 더 고민할게요" : "어울리는 영화를 찾고 있어요…"}
                      </p>
                    ) : (
                      <button type="button" onClick={reset} className={`mx-auto mt-auto min-h-11 cursor-pointer px-3 text-xs text-ink-muted underline underline-offset-4 hover:text-ink ${w("lg:mt-6")}`}>
                        이 감정이 아니에요
                      </button>
                    )}
                  </>
                )}
              </div>
            )}

            {phase === "crisis" && (
              <div className="flex flex-1 flex-col items-center px-4 pb-6 text-center">
                {/* Figma 1-1 힘든 마음 안내: 제목은 오브 아래 62px(화면 위에서 274px), 글자는 읽는 중·방향 화면과 같은 줄 간격 */}
                <h1 className="rise mt-[62px] px-2 font-serif text-xl leading-7">{CRISIS.title}</h1>
                {/* 웹(1024px~)에서는 문장마다 한 줄로 끊어 두 줄로 보여 주고 글자를 한 단계 키운다. 폰은 300px 안에서 자연스럽게 줄바꿈 */}
                <p className={`rise mx-auto mt-3 max-w-[300px] text-sm leading-5 text-ink-muted ${w("lg:mt-4 lg:max-w-none lg:text-base lg:leading-7")}`} style={{ "--rise-delay": "0.08s" } as React.CSSProperties}>
                  {CRISIS.body.split(/(?<=\.) /).map((sentence, i, all) => (
                    <span key={sentence} className={w("lg:block")}>
                      {sentence}
                      {i < all.length - 1 ? " " : ""}
                    </span>
                  ))}
                </p>

                <div className="rise mt-8 flex w-full flex-col items-center gap-3" style={{ "--rise-delay": "0.16s" } as React.CSSProperties}>
                  {/* PRD 1.10.4: 109는 번호만 안내한다(폰·PC 모두 전화 걸기 버튼 없음).
                      누를 수 있는 것처럼 보이지 않게 버튼 모양(채운 앰버·둥근 알약)을 버리고, 테두리만 있는 안내 칸에 번호를 크게 둔다.
                      앰버는 번호 글자에만 써서 눈은 번호로 먼저 가게 한다 */}
                  <div className="flex w-full flex-col items-center gap-1 rounded-2xl border border-line bg-surface/70 px-4 py-4">
                    <span className="text-sm text-ink-muted">{CRISIS.lineName}</span>
                    <span className="font-serif text-4xl font-semibold leading-tight tracking-wide text-amber-soft">{CRISIS.lineNumber}</span>
                  </div>
                </div>

                {/* 이어가기는 눈에 덜 띄는 조용한 칩(Figma: 글자 ink-muted, 테두리 line) */}
                <button
                  type="button"
                  onClick={() => swap(() => startReading(said))}
                  className={`press mt-auto flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full border border-line bg-surface/70 px-4 text-sm text-ink-muted transition-colors duration-200 hover:border-amber/50 hover:text-amber-soft ${w("lg:mt-10")}`}
                >
                  {CRISIS.next}
                </button>
              </div>
            )}

            {/* 고르는 과정에서 실패했을 때: 카드가 떠 있던 자리에 안내와 다시 시도 버튼이 온다. 오브는 그대로 남아 같은 화면이 이어진다 */}
            {phase === "error" && (
              <div className="flex flex-1 flex-col items-center px-6 pb-6 text-center">
                <p role="alert" className="rise mt-6 whitespace-pre-line font-serif text-xl leading-8">
                  {ERRORS[failKind].message}
                </p>
                <button
                  type="button"
                  onClick={() => swap(() => setPhase("picking"))}
                  className="rise press mt-8 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-amber px-6 text-base font-semibold text-black hover:bg-amber-soft"
                  style={{ "--rise-delay": "0.08s" } as React.CSSProperties}
                >
                  <RotateCw size={16} aria-hidden />
                  {ERRORS[failKind].button}
                </button>
                <button type="button" onClick={reset} className="mt-3 min-h-11 cursor-pointer px-3 text-sm text-ink-muted hover:text-ink">
                  처음으로
                </button>
              </div>
            )}

            {/* 다른 영화 추천을 거듭 눌러 보여 줄 영화가 없을 때: 실패 안내와 같은 자리, 같은 모양. 본 영화를 다시 꺼내지 않는다 */}
            {phase === "nomore" && (
              <div className="flex flex-1 flex-col items-center px-6 pb-6 text-center">
                <p role="status" className="rise mt-6 whitespace-pre-line font-serif text-xl leading-8">
                  {NO_MORE.message}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="rise press mt-8 inline-flex min-h-12 cursor-pointer items-center rounded-full bg-amber px-6 text-base font-semibold text-black hover:bg-amber-soft"
                  style={{ "--rise-delay": "0.08s" } as React.CSSProperties}
                >
                  {NO_MORE.button}
                </button>
                <button type="button" onClick={() => swap(() => setPhase("result"))} className="mt-3 min-h-11 cursor-pointer px-3 text-sm text-ink-muted hover:text-ink">
                  {NO_MORE.back}
                </button>
              </div>
            )}

            {phase === "picking" && <Picking key={pick.id} lineup={lineup} onDone={toResult} />}

            {phase === "result" && (
              <Result key={shownPick.id} wide={web} noOtt={noOtt || shownPick.otts.length === 0} onSwap={swapPick} firstPickId={swapped ? pick.id : undefined} onFeedback={(opener) => {
                  feedbackOpener.current = opener;
                  setFeedbackOpen(true);
                }} movie={shownPick} considered={considered} direction={direction} myOtts={myOtts} onRetry={retry}
                tune={
                  showFlow
                    ? {
                        lighter: lighterDir ? () => tuneTo(lighterDir) : undefined,
                        deeper: deeperDir ? () => tuneTo(deeperDir) : undefined,
                        shorter: canShorter ? () => tuneTo(direction, pick.runtime) : undefined,
                        others: read.emotion.directions.filter((d) => d !== direction),
                        onDirection: (d) => tuneTo(d),
                      }
                    : undefined
                } />
            )}
            </div>
            </>
          )}
        </main>

        {NAV_ON && !(tab === "home" && phase === "picking") && (
          <div className={`shrink-0 ${w("lg:hidden")}`}>
            <BottomNav tab={tab} onTab={setTab} savedDot={saved.length > 0} />
          </div>
        )}

        {/* 의견 시트: 화면 본문 칸을 덮는다(상태 바와 Safari 주소창 사이, 실제 폰에서 페이지가 쓰는 자리). 넓은 웹 화면에서는 뜨지 않고 결과 화면 안에서 폼이 펼쳐진다 */}
        <FeedbackForm open={feedbackOpen} onClose={() => setFeedbackOpen(false)} movieTitle={pick.titleKo} returnFocus={feedbackOpener} />
        </div>

        {/* 폰 틀로 볼 때만 아래에 iOS Safari 주소 막대를 둔다. 하단 탭은 이 막대 위에 놓인다 */}
        <SafariBar className={`hidden sm:flex ${w("lg:hidden")}`} />

        <Link href="/drafts" className="absolute left-1/2 top-1 z-20 -translate-x-1/2 rounded-full px-2 text-[11px] text-ink-muted/70 underline-offset-2 hover:text-ink hover:underline">
          시안 목록
        </Link>
      </div>
    </div>
  );
}

// 문장에서 읽은 감정 단어에만 밑줄을 긋는다. 문장에 실제로 있는 단어만 받는다.
function Underlined({ text, words }: { text: string; words: string[] }) {
  const hit = words.map((w) => ({ w, at: text.indexOf(w) })).filter((x) => x.at >= 0).sort((a, b) => a.at - b.at)[0];
  if (!hit) return <>{text}</>;
  return (
    <>
      {text.slice(0, hit.at)}
      <span className="text-ink underline decoration-amber decoration-2 underline-offset-4">{text.slice(hit.at, hit.at + hit.w.length)}</span>
      {text.slice(hit.at + hit.w.length)}
    </>
  );
}
