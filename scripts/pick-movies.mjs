// 감정×방향 26개 검색 문장을 MOVIE의 영화 목록에 돌려 조합마다 상위 영화를 뽑는다.
// 사용: node --env-file=<MOVIE>/.env.local pick.mjs <movie_film 폴더> <결과 json>
// 키 값은 출력하지 않는다.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.argv[2];
const OUT = process.argv[3];
const OPENAI = process.env.OPENAI_API_KEY?.trim();
const TMDB = process.env.TMDB_ACCESS_TOKEN?.trim();
if (!OPENAI || !TMDB) {
  console.log("키 없음:", !OPENAI ? "OPENAI_API_KEY" : "", !TMDB ? "TMDB_ACCESS_TOKEN" : "");
  process.exit(1);
}

const TENDER_DARK = ["suicide", "assisted suicide", "euthanasia", "self-harm", "self harm", "depressing"];
const ALWAYS = ["rape", "sexual assault", "sexual abuse", "incest", "pedophilia", "child abuse", "child molestation"];
const TRAGIC = ["tragedy", "tragic", "sad ending", "tearjerker", "depressing", "somber", "grim"];
const GLOOMY = ["depressing", "depression", "somber", "grim", "sad ending"];

// g: 빼는 장르, k: 빼는 TMDB 키워드, t: 빼는 EXAONE 아픈 소재
const HORROR = ["공포"];
const DARK = { k: TENDER_DARK, t: ["자살과 자해"] };
const ROWS = [
  ["sad", "cry", "상실과 이별을 정면으로 그려 마음껏 울게 하는 드라마. 끝에는 따뜻함이 남는 이야기", { g: HORROR }],
  ["sad", "comfort", "슬픔을 겪은 인물 곁을 누군가 조용히 지켜 주는 잔잔하고 따뜻한 이야기", { g: HORROR, ...DARK }],
  ["sad", "shift", "지금 일과 거리가 먼 세계로 데려가는 밝은 모험·판타지·코미디", { g: HORROR, k: [...TENDER_DARK, ...TRAGIC], t: DARK.t }],
  ["sad", "stay", "쓸쓸함과 그리움을 서두르지 않고 담아낸 조용한 영화. 여백이 많은 드라마", { g: HORROR, ...DARK }],
  ["tired", "rest", "큰 사건 없이 소소한 일상, 음식, 풍경이 느긋하게 흘러가는 편안한 영화", { g: ["공포", "스릴러", "전쟁"], ...DARK }],
  ["tired", "energy", "지친 인물이 작은 계기로 다시 일어서는 이야기. 서툴지만 끝내 한 걸음 내딛는 사람", { g: HORROR, ...DARK }],
  ["tired", "laugh", "따라가기만 해도 웃음이 나는 가볍고 유쾌한 코미디", { g: HORROR, k: [...TENDER_DARK, "dark comedy"], t: DARK.t }],
  ["anxious", "comfort", "느린 호흡과 고요한 풍경, 다정한 사람들이 나오는 차분한 영화", { g: ["공포", "스릴러", "범죄"], ...DARK }],
  ["anxious", "thrill", "눈을 뗄 수 없게 빠져드는 모험·미스터리·SF. 잔인하지 않고 끝이 개운한 이야기", { g: HORROR, k: [...TENDER_DARK, "gore"], t: [...DARK.t, "잔인한 묘사"] }],
  ["anxious", "energy", "두려움을 안고도 도전하는 인물의 성장 이야기. 실패해도 괜찮다고 말해 주는 영화", { g: HORROR, ...DARK }],
  ["angry", "vent", "억울한 사람이 통쾌하게 되갚거나 부당함을 뒤집는 시원한 액션·코미디", { t: ["성폭력", "폭력과 학대"] }],
  ["angry", "laugh", "어이없는 소동이 이어지는 유쾌한 코미디. 화를 잊고 웃게 되는 영화", {}],
  ["angry", "comfort", "서로를 이해하고 화해에 이르는 잔잔한 드라마. 조용한 풍경과 느린 호흡", { g: ["범죄", "전쟁"] }],
  ["lonely", "comfort", "혼자였던 인물이 뜻밖의 사람과 마음을 나누게 되는 따뜻한 우정 이야기", { g: HORROR, ...DARK }],
  ["lonely", "cry", "고독과 그리움을 깊이 그려 마음껏 울게 하는 드라마. 누군가를 그리워하는 이야기", { g: HORROR }],
  ["lonely", "laugh", "엉뚱한 사람들이 한 무리가 되어 가는 유쾌한 코미디. 친구들과 떠드는 듯한 영화", { g: HORROR, ...DARK }],
  ["lonely", "stay", "혼자 있는 시간을 담담하게 그린 조용한 영화. 도시의 밤, 혼자 걷는 사람", { g: HORROR, ...DARK }],
  ["listless", "rest", "줄거리를 따라가지 않아도 되는 가볍고 포근한 영화. 익숙하고 편안한 이야기", { g: ["공포", "스릴러", "전쟁"], ...DARK }],
  ["listless", "energy", "반복되는 일상에 갇힌 인물에게 작은 변화가 찾아오는 이야기. 다시 좋아하는 것을 찾는 사람", { g: HORROR, ...DARK }],
  ["listless", "thrill", "시작하자마자 끌려 들어가는 모험·SF·미스터리. 새로운 세계가 펼쳐지는 이야기", { g: HORROR, ...DARK }],
  ["excited", "stay", "설렘이 천천히 쌓이는 로맨스. 두 사람이 가까워지는 순간들을 담은 영화", { k: TRAGIC }],
  ["excited", "thrill", "운명적인 만남과 빠르게 타오르는 사랑, 가슴 뛰는 로맨스와 모험", { k: TRAGIC }],
  ["excited", "laugh", "티격태격하다 가까워지는 유쾌한 로맨틱 코미디", { k: ["tragedy", "tragic"] }],
  ["happy", "thrill", "음악과 춤, 화려한 볼거리로 신나는 영화. 축제 같은 뮤지컬·모험·액션", { k: TRAGIC }],
  ["happy", "laugh", "처음부터 끝까지 밝고 유쾌한 코미디. 기분 좋게 웃고 나오는 영화", { k: TRAGIC }],
  ["happy", "think", "삶의 아름다운 순간을 오래 곱씹게 하는 영화. 보고 나면 따뜻한 여운이 남는 드라마", { k: GLOOMY }],
];

// ── 2차 보정 (1차 결과를 보고 넣은 것) ──
// 1차에서 '슬픔', '조용한', '혼자' 같은 낱말이 제목·줄거리에 그대로 걸렸다. 기분 낱말 대신 영화 내용을 말하는 문장으로 바꾼다.
const REWRITE = {
  "sad/comfort": "상처 입은 사람 곁을 이웃과 친구가 지켜 주는 다정하고 잔잔한 드라마. 소소한 일상과 회복",
  "sad/stay": "그리움과 지나간 시간을 느린 호흡으로 담은 서정적인 드라마. 여백이 많고 말수가 적은 영화",
  "tired/energy": "평범한 사람이 작은 계기로 다시 도전하는 따뜻한 성장 드라마. 응원하게 되는 주인공",
  "anxious/comfort": "고요한 시골 풍경과 다정한 이웃, 소소한 일상을 느리게 담은 평화로운 영화",
  "angry/laugh": "황당한 소동이 꼬리를 무는 슬랩스틱 코미디. 엉뚱한 인물들의 좌충우돌",
  "angry/comfort": "오해를 풀고 화해하는 가족과 친구의 잔잔한 드라마. 평화로운 풍경",
  "lonely/stay": "도시의 밤을 홀로 걷는 인물, 말수가 적고 담담한 서정적인 드라마",
  "listless/rest": "가볍고 포근한 가족·코미디 영화. 귀여운 캐릭터와 익숙하고 편안한 해피엔딩",
  "happy/think": "평범한 일상과 가족, 시간의 소중함을 돌아보게 하는 따뜻한 드라마",
};
for (const r of ROWS) if (REWRITE[`${r[0]}/${r[1]}`]) r[2] = REWRITE[`${r[0]}/${r[1]}`];
// 울고 싶다는 방향이 아니면 상실·투병이 중심인 영화를 뺀다 (EXAONE 메모 기준)
const GRIEF = ["가까운 사람의 죽음", "가족의 투병과 죽음", "반려동물의 죽음", "아이를 잃는 일"];
// 방향마다 꼭 있어야 하는 장르 (하나라도), 더 빼는 장르
const NEED = {
  laugh: ["코미디"],
  vent: ["액션", "코미디"],
  "anxious/thrill": ["모험", "SF", "미스터리", "판타지"],
  "listless/thrill": ["모험", "SF", "미스터리", "판타지"],
  "excited/stay": ["로맨스"],
  "excited/thrill": ["로맨스"],
  "excited/laugh": ["로맨스"],
};
const DROP = { rest: ["전쟁", "역사", "범죄", "스릴러"], comfort: ["전쟁", "범죄", "스릴러"], laugh: ["전쟁"], shift: ["전쟁"] };
// 쉬기·웃기·기분 전환과 기쁜 날에는, EXAONE이 어두운 마음에 어울린다고 적은 영화를 뺀다
const HEAVY = ["슬픔·외로움", "불안", "화·답답함", "속상함·후회"];
const LIGHT_ONLY = (e, d) => ["rest", "laugh", "shift"].includes(d) || e === "happy" || `${e}/${d}` === "excited/laugh";
const MIN_VOTES = 50; // 본 사람이 너무 적은 영화는 뺀다

const DIMS = 512;
const rag = JSON.parse(readFileSync(path.join(ROOT, "data/merged/movies.rag.json"), "utf8"));
const collected = JSON.parse(readFileSync(path.join(ROOT, "data/collected/movies.json"), "utf8"));
const notes = JSON.parse(readFileSync(path.join(ROOT, "data/collected/movie-notes.exaone.json"), "utf8"));
const extra = new Map(collected.movies.map((m) => [m.id, m]));
const buf = Buffer.from(rag.vectors, "base64");
const vec = new Float32Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));

// MOVIE의 lib/theme.ts와 같은 숫자
const lifeScore = (r, v = 0) => (v / (v + 120)) * (r > 0 ? r : 6.6) + (120 / (v + 120)) * 6.6;
const worthLife = (r, v) => (r <= 0 || r >= 6.0) && lifeScore(r, v) >= 6.3;
const norm = (s) => ` ${s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim()} `;
const touches = (kws, avoid) => {
  const want = avoid.map(norm);
  return kws.some((k) => want.some((a) => norm(k).includes(a)));
};

// 문장 26개를 한 번에 임베딩한다
const res = await fetch("https://api.openai.com/v1/embeddings", {
  method: "POST",
  headers: { "content-type": "application/json", authorization: `Bearer ${OPENAI}` },
  body: JSON.stringify({ model: rag.model, dimensions: DIMS, input: ROWS.map((r) => r[2]) }),
});
if (!res.ok) {
  console.log("임베딩 실패", res.status);
  process.exit(1);
}
const emb = (await res.json()).data.map((d) => d.embedding);

const POOL = 60; // 유사도 상위에서 이만큼 뽑아 다시 줄 세운다
const KEEP = 14; // 조합마다 OTT를 확인할 후보 수
const ranked = ROWS.map(([emotion, direction, query, rule], qi) => {
  const q = emb[qi];
  const scored = [];
  rag.movies.forEach((m, i) => {
    const x = extra.get(m.id);
    const kws = x?.keywords ?? [];
    const themes = notes[m.id]?.themes ?? [];
    if (m.adult || ["19", "18"].includes(x?.certification)) return;
    if (!m.posterPath || !m.overview) return;
    if (!worthLife(m.voteAverage, m.votes)) return;
    if ((rule.g ?? []).some((g) => m.genres.includes(g))) return;
    if (touches(kws, [...ALWAYS, ...(rule.k ?? [])])) return;
    if (themes.includes("성폭력") || (rule.t ?? []).some((t) => themes.includes(t))) return;
    if ((m.votes ?? 0) < MIN_VOTES) return;
    if (direction !== "cry" && GRIEF.some((t) => themes.includes(t))) return;
    if (!(emotion === "angry" && direction === "vent") && themes.includes("전쟁과 학살")) return;
    const need = NEED[`${emotion}/${direction}`] ?? NEED[direction];
    if (need && !need.some((g) => m.genres.includes(g))) return;
    if ((DROP[direction] ?? []).some((g) => m.genres.includes(g))) return;
    const moods = notes[m.id]?.moods ?? [];
    if (LIGHT_ONLY(emotion, direction) && HEAVY.includes(moods[0])) return;
    let dot = 0;
    for (let d = 0; d < DIMS; d++) dot += q[d] * vec[i * DIMS + d];
    scored.push([m, dot]);
  });
  const top = scored
    .sort((a, b) => b[1] - a[1])
    .slice(0, POOL)
    .map(([m, s]) => [m, s, s + 0.012 * Math.log10((m.votes ?? 0) + 1) + 0.02 * (lifeScore(m.voteAverage, m.votes) - 6.6)])
    .sort((a, b) => b[2] - a[2])
    .slice(0, KEEP);
  return { emotion, direction, query, top };
});

// 한국 OTT 제공처 (구독·무료·광고). 우리 6곳만 남긴다
const ottOf = (name) => {
  const n = name.toLowerCase().replace(/\s+/g, "");
  return ["netflix", "tving", "coupang", "disney", "wavve", "watcha"].find((o) => n.includes(o)) ?? null;
};
const ids = [...new Set(ranked.flatMap((r) => r.top.map(([m]) => m.id)))];
const bearer = TMDB.length > 40;
const providers = new Map();
let failed = 0;
for (let i = 0; i < ids.length; i += 8) {
  await Promise.all(
    ids.slice(i, i + 8).map(async (id) => {
      try {
        const r = await fetch(`https://api.themoviedb.org/3/movie/${id}/watch/providers${bearer ? "" : `?api_key=${TMDB}`}`, {
          headers: bearer ? { authorization: `Bearer ${TMDB}` } : {},
          signal: AbortSignal.timeout(10000),
        });
        if (!r.ok) throw new Error(String(r.status));
        const kr = (await r.json()).results?.KR;
        const list = [...(kr?.flatrate ?? []), ...(kr?.free ?? []), ...(kr?.ads ?? [])].map((p) => ottOf(p.provider_name)).filter(Boolean);
        providers.set(id, [...new Set(list)]);
      } catch {
        failed++;
        providers.set(id, null);
      }
    }),
  );
}

const out = ranked.map((r) => ({
  emotion: r.emotion,
  direction: r.direction,
  query: r.query,
  movies: r.top.map(([m, sim]) => {
    const x = extra.get(m.id);
    const n = notes[m.id];
    return {
      id: m.id, title: m.title, originalTitle: m.originalTitle, year: m.year, language: m.language, genres: m.genres,
      runtime: x?.runtime ?? null, cert: x?.certification ?? "", rating: m.voteAverage, votes: m.votes, sim: Number(sim.toFixed(3)),
      otts: providers.get(m.id), posterPath: m.posterPath, backdropPath: m.backdropPath, tagline: m.tagline, overview: m.overview,
      exaoneLine: n?.line ?? "", exaoneMoods: n?.moods ?? [], exaoneThemes: n?.themes ?? [], keywords: (x?.keywords ?? []).slice(0, 8),
    };
  }),
}));
writeFileSync(OUT, JSON.stringify({ at: new Date().toISOString(), model: rag.model, rows: out }, null, 1));

console.log("확인한 영화", ids.length, "| OTT 조회 실패", failed, "| OTT 있는 영화", [...providers.values()].filter((p) => p?.length).length);
for (const r of out) {
  console.log(`\n[${r.emotion} / ${r.direction}] ${r.query}`);
  for (const m of r.movies.filter((m) => m.otts?.length).slice(0, 6))
    console.log(`  ${m.sim} ${m.title} (${m.year}, ${m.language}) ${m.genres.join("·")} ★${m.rating.toFixed(1)}/${m.votes} OTT:${m.otts === null ? "?" : m.otts.join(",") || "-"}`);
}
