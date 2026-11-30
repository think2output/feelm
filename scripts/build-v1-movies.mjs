// data/collected/picks.json(감정×방향 조합마다 뽑아 둔 후보)을 시안이 읽는 data/v1-movies.ts로 바꾼다.
// 사용: node scripts/build-v1-movies.mjs
// 키가 필요 없다. 포스터 색(tint)을 구하려고 TMDB 이미지 서버에서 작은 포스터만 받아 온다.
// 조합마다: 한국 OTT에 있는 영화 중 앞의 다섯 편. 첫 번째가 추천 1순위다.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const IN = "data/collected/picks.json";
const OUT = "data/v1-movies.ts";
const LINEUP = 5;
const ROUNDS = 3;
const TINTS = "data/collected/poster-tints.json"; // 포스터 색을 한 번 구하면 적어 두고 다시 받지 않는다
const IMG = "https://image.tmdb.org/t/p";

// 검색과 규칙만으로는 방향과 어긋난 채 올라온 영화. 목록을 보고 손으로 뺐다(2026-11-27). 태오가 더 빼거나 되살릴 수 있다.
const EXCLUDE = {
  "angry/vent": ["업사이드", "언터처블: 1%의 우정"], // 통쾌함이 아니라 우정 드라마
  "angry/comfort": ["결혼 이야기"], // 이혼 과정의 다툼
  "happy/think": ["보통의 가족", "행복 목욕탕", "결혼 이야기"], // 스릴러 · 시한부 · 이혼
  // 아래는 2차 정리(2026-11-27): 목록을 보고 방향과 어긋난 것을 더 뺐다
  "sad/cry": ["결혼 이야기", "눈부신 세상 끝에서, 너와 나", "인사이드 아웃", "혹시 내게 무슨 일이 생기면"], // 이혼 다툼 · 자살 소재 · 울음보다 모험 · 12분 단편
  "sad/shift": ["라라랜드"], // 끝이 씁쓸해서 기분 전환과 멀다
  "tired/energy": ["독수리 에디", "행복을 찾아서", "승부", "업사이드", "영웅", "마이티 덕"], // 지친 사람에게 경쟁·성취 서사는 뺀다
  "tired/laugh": ["그린 북"], // 코미디보다 드라마
  "anxious/thrill": ["이터널 선샤인", "크로니클", "언브레이커블", "더 문", "어비스", "메이즈 러너", "리미트리스"], // 여운·스릴러·불안을 키우는 쪽
  "angry/laugh": ["라라랜드"], // 코미디가 아니다
  "lonely/laugh": ["프렌즈 : 하얀 거짓말", "업사이드"], // 154분 드라마 · 언터처블과 같은 이야기
  "lonely/stay": ["밤은 짧아 걸어 아가씨야"], // 들뜬 분위기라 방향과 반대
  "listless/energy": ["이터널 선샤인"], // 힘을 얻는 이야기가 아니다
};

// 이 조합의 후보가 모자랄 때 다른 조합에서 데려올 영화(제목). 순서대로 뒤에 붙는다
const ADD = {
  "lonely/laugh": ["써니", "슈렉", "씽", "엽기적인 그녀"], // 친구들과 떠드는 듯한 코미디
};

// 맨 앞(1순위)에 세울 영화. 같은 영화가 여러 조합의 1순위로 겹치지 않게 하고, 방향에 더 맞는 쪽을 앞에 둔다
const FIRST = {
  "tired/energy": "수상한 그녀",
  "tired/laugh": "씽",
  "anxious/comfort": "추억은 방울방울", // 리틀 포레스트는 지침+쉬기의 1순위
  "anxious/energy": "드래곤 길들이기",
  "lonely/comfort": "사랑도 통역이 되나요?", // 언터처블은 슬픔+위로의 1순위
  "lonely/laugh": "써니",
  "lonely/stay": "중경삼림",
  "listless/energy": "비긴 어게인",
};

const picks = JSON.parse(readFileSync(IN, "utf8"));
const key = (r) => `${r.emotion}/${r.direction}`;
const usable = (r) => r.movies.filter((m) => m.otts.length && m.posterPath && !(EXCLUDE[key(r)] ?? []).includes(m.title));
const byTitle = new Map(picks.rows.flatMap((r) => r.movies).filter((m) => m.otts.length && m.posterPath).map((m) => [m.title, m]));
const need = (title, where) => {
  const m = byTitle.get(title);
  if (!m) throw new Error(`${where}: "${title}"을(를) 찾지 못했다`);
  return m;
};

// 조합마다 후보 묶음을 ROUNDS회분 만든다. 한 묶음 = 추천 1편 + 뺀 후보 4편이고, 묶음끼리 영화가 겹치지 않는다.
// ("다른 영화 추천"을 누르면 다음 묶음을 쓴다. 앞에서 후보로 나왔던 영화는 추천으로도, 뺀 후보로도 다시 나오지 않는다.)
// 추천 1편은 한국 OTT에 있는 영화만 쓴다. 뺀 후보도 OTT에 있는 영화를 먼저 쓰고, 모자랄 때만 없는 영화로 채운다.
// 뺀 후보가 모자라면 같은 방향의 다른 감정에서 채운다.
const allowed = (r, self = r) => r.movies.filter((m) => m.posterPath && !(EXCLUDE[key(self)] ?? []).includes(m.title));
const lineups = {};
for (const r of picks.rows) {
  let withOtt = usable(r);
  for (const title of ADD[key(r)] ?? []) {
    const m = need(title, `ADD ${key(r)}`);
    if (!withOtt.some((x) => x.id === m.id)) withOtt.push(m);
  }
  if (FIRST[key(r)]) {
    const m = need(FIRST[key(r)], `FIRST ${key(r)}`);
    withOtt = [m, ...withOtt.filter((x) => x.id !== m.id)];
  }
  const tops = withOtt.slice(0, ROUNDS);
  const used = new Set(tops.map((m) => m.id));
  const rest = [];
  const others = picks.rows.filter((o) => o.direction === r.direction && o !== r).flatMap((o) => allowed(o, r));
  // 뺀 후보도 볼 수 있는 영화를 먼저 쓴다(2026-11-30): 결과 화면에서 후보를 "이 영화로 볼게요"로 고를 수 있게 되어서다.
  // 메인 서버(#82 "고른 OTT에 있는 후보부터 채우기")와 같은 순서다. 볼 곳 없는 영화는 모자랄 때만 뒤에서 채운다
  const pool = [...allowed(r), ...withOtt, ...others];
  for (const m of [...pool.filter((m) => m.otts.length), ...pool.filter((m) => !m.otts.length)]) {
    if (used.has(m.id)) continue;
    used.add(m.id);
    rest.push(m);
  }
  const rounds = [];
  for (const top of tops) {
    const rejects = rest.splice(0, LINEUP - 1);
    if (rejects.length < LINEUP - 1) break;
    rounds.push([top, ...rejects]);
  }
  lineups[key(r)] = rounds;
}

// 포스터 아래쪽 45%의 평균색을 구하고, 가장 밝은 채널을 80 아래로 누른다(메인 FeelCard의 usePosterTint와 같은 방식)
async function tintOf(posterPath) {
  const res = await fetch(`${IMG}/w92${posterPath}`);
  if (!res.ok) throw new Error(`포스터 ${res.status} ${posterPath}`);
  const { data } = await sharp(Buffer.from(await res.arrayBuffer())).resize(12, 18, { fit: "fill" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let r = 0, g = 0, b = 0, n = 0;
  for (let y = 10; y < 18; y++) for (let x = 0; x < 12; x++) {
    const i = (y * 12 + x) * 3;
    r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
  }
  let c = [r / n, g / n, b / n];
  const max = Math.max(...c);
  if (max > 80) c = c.map((v) => (v * 80) / max);
  return c.map(Math.round);
}

const unique = new Map();
for (const rounds of Object.values(lineups)) for (const m of rounds.flat()) unique.set(m.id, m);
const saved = existsSync(TINTS) ? JSON.parse(readFileSync(TINTS, "utf8")) : {};
const tints = new Map();
for (const [id, m] of unique) if (saved[m.posterPath]) tints.set(id, saved[m.posterPath]);
const ids = [...unique.keys()].filter((id) => !tints.has(id));
for (let i = 0; i < ids.length; i += 8) {
  await Promise.all(ids.slice(i, i + 8).map(async (id) => tints.set(id, await tintOf(unique.get(id).posterPath))));
}
for (const [id, m] of unique) saved[m.posterPath] = tints.get(id);
writeFileSync(TINTS, JSON.stringify(saved));

const votesLabel = (v) => (v >= 10000 ? `${(v / 10000).toFixed(1)}만` : v >= 1000 ? `${(v / 1000).toFixed(1)}천` : String(v));
const period = (s) => (/[.!?]$/.test(s) ? s : `${s}.`);

// EXAONE이 적어 둔 한 줄을 카드의 두 줄로 나눈다(가운데와 가장 가까운 띄어쓰기에서)
function twoLines(line) {
  const s = period(line.trim());
  const mid = s.length / 2;
  let cut = -1;
  for (let i = 0; i < s.length; i++) if (s[i] === " " && (cut < 0 || Math.abs(i - mid) < Math.abs(cut - mid))) cut = i;
  return cut < 0 ? [s, ""] : [s.slice(0, cut), s.slice(cut + 1)];
}

function shortOverview(text) {
  const s = text.replace(/\s+/g, " ").trim();
  if (s.length <= 150) return s;
  const head = s.slice(0, 150);
  const end = Math.max(head.lastIndexOf("다. "), head.lastIndexOf(". "));
  return end > 60 ? head.slice(0, end + (head[end] === "다" ? 2 : 1)) : `${head.trimEnd()}…`;
}

// 뺀 이유. 실제 서비스에서는 AI가 영화마다 쓴다. 시안에서는 길이·분위기로 고른 예시 문장이다
const GENERIC = [
  "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
  "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
  "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
];
const NO_OTT = "지금은 볼 수 있는 곳을 찾지 못해서 뺐어요.";
function skipReason(m, direction, i, noOttSaid) {
  const mood = m.exaoneMoods?.[0];
  // 볼 곳이 없다는 이유는 한 묶음에 한 번만 쓴다(같은 문장이 연달아 나오지 않게)
  if (!m.otts.length && !noOttSaid) return NO_OTT;
  if (m.runtime >= 135) return `좋은 영화지만 ${Math.floor(m.runtime / 60)}시간 ${m.runtime % 60}분이라, 오늘은 조금 길 것 같아서 뺐어요.`;
  if (mood === "슬픔·외로움" && !["cry", "stay"].includes(direction)) return "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.";
  if (mood === "복잡한 마음" && ["rest", "laugh", "comfort", "shift"].includes(direction)) return "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.";
  return GENERIC[i % GENERIC.length];
}

function candidate(m, direction, i, noOttSaid) {
  const t = tints.get(m.id);
  const line = m.exaoneLine || m.tagline || `${m.genres[0]} 영화예요`;
  const c = {
    id: String(m.id),
    titleKo: m.title,
    year: String(m.year),
    genre: m.genres[0],
    runtime: m.runtime,
    lines: twoLines(line),
    cover: `${IMG}/w500${m.posterPath}`,
    tint: t.join(" "),
    linkBg: `rgb(${t.map((v) => Math.round(v * 0.35)).join(" ")} / 0.45)`,
    pickReason: period(line.trim()),
    skipReason: skipReason(m, direction, i, noOttSaid),
    overview: shortOverview(m.overview),
  };
  // 평가 수가 100명 미만이면 평점을 숨긴다(PRD)
  if (m.votes >= 100) c.rating = { votes: votesLabel(m.votes), score: m.rating.toFixed(1) };
  c.otts = m.otts;
  return c;
}

const out = {};
for (const r of picks.rows) {
  out[key(r)] = lineups[key(r)].map((round, n) => {
    let noOttSaid = false;
    return round.map((m, i) => {
      const c = candidate(m, r.direction, n + i, noOttSaid);
      if (c.skipReason === NO_OTT) noOttSaid = true;
      return c;
    });
  });
}

const body = `// 자동으로 만든 파일이다. 손으로 고치지 않는다 → scripts/build-v1-movies.mjs를 다시 돌린다.
// 출처: MOVIE(movie_film)에서 모아 둔 영화 6,682편에 감정×방향 검색 문장 26개를 돌린 결과(data/collected/picks.json, ${picks.at.slice(0, 10)}).
// 포스터는 TMDB 이미지 주소를 그대로 쓴다. 볼 수 있는 곳은 뽑은 날의 TMDB 한국 제공처 기준이다.
// 소개 두 줄과 추천 이유는 EXAONE이 영화마다 적어 둔 한 줄이고, 뺀 이유는 시안용 예시 문장이다.
import type { Candidate } from "./v1";

/**
 * 키: "감정/방향 종류" (예: "tired/rest"). 값은 후보 묶음의 목록이다.
 * 한 묶음은 다섯 편이고 맨 앞이 추천, 나머지 넷이 뺀 후보다. 묶음끼리 영화가 겹치지 않는다.
 * "다른 영화 추천"을 누를 때마다 다음 묶음을 쓴다.
 */
export const LINEUPS: Record<string, Candidate[][]> =${JSON.stringify(out, null, 2)};
`;
writeFileSync(OUT, body);
console.log(`조합 ${Object.keys(out).length}개 · 영화 ${unique.size}편 → ${OUT}`);
for (const [k, rounds] of Object.entries(out)) {
  const all = rounds.flat().map((c) => c.id);
  console.log(`${k.padEnd(16)} 묶음 ${rounds.length}개${new Set(all).size === all.length ? "" : " ⚠ 겹침"}`);
  rounds.forEach((round, n) => console.log(`   ${n + 1}) ★${round[0].titleKo} ← ${round.slice(1).map((c) => c.titleKo + (c.otts.length ? "" : "(OTT 없음)")).join(" | ")}`));
}
