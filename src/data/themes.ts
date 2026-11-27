// v1 테마 목록. 홈이 "지금 기분"을 묻기 때문에, 테마는 기분과 겹치지 않게 두 가지 질문으로 나눈다.
//   when  — 언제 볼까요(상황)
//   after — 어떤 여운이 남을까요(끝맛)
// 장르 이름(로맨스·스릴러)을 그대로 쓰지 않고, 어둡고 무거운 테마(우울을 키우는 쪽)는 두지 않는다.
// genres: TMDB 장르 id (| 는 OR). 지금 /api/themes는 장르로만 거른다.
// rule: 실제로 고를 때 더해 볼 조건(러닝타임·키워드 등). 서버 담당이 확정할 예시라 화면에는 쓰지 않는다.
export type ThemeGroup = "when" | "after";
export type Theme = { id: string; group: ThemeGroup; label: string; desc: string; genres: string; rule?: string };

export const THEME_GROUPS: { id: ThemeGroup; label: string }[] = [
  { id: "when", label: "언제 볼까요" },
  { id: "after", label: "어떤 여운이 남을까요" },
];

export const themes: Theme[] = [
  { id: "after-work", group: "when", label: "퇴근하고 지친 밤", desc: "두 시간 안에 끝나는 가벼운 영화", genres: "35|10751", rule: "러닝타임 110분 이하" },
  { id: "rainy", group: "when", label: "비 오는 날", desc: "창밖 빗소리와 어울리는 영화", genres: "18|10749", rule: "TMDB 키워드 '비(rain)'" },
  { id: "dawn", group: "when", label: "잠 안 오는 새벽", desc: "불 끄고 혼자 빠져드는 영화", genres: "53|9648" },
  { id: "weekend", group: "when", label: "아무 약속 없는 주말", desc: "길어도 좋은, 푹 빠지는 이야기", genres: "12|14", rule: "러닝타임 140분 이상" },
  { id: "warm", group: "after", label: "마음이 데워지는 엔딩", desc: "다 보고 나면 따뜻해지는 영화", genres: "10751|18", rule: "평점 높은 순" },
  { id: "linger", group: "after", label: "한참 멍해지는 영화", desc: "엔딩 크레딧까지 보게 되는 영화", genres: "18", rule: "평가 수 많고 평점 높은 순" },
  { id: "relief", group: "after", label: "속이 뻥 뚫리는 영화", desc: "보고 나면 개운한 영화", genres: "28" },
  { id: "flutter", group: "after", label: "설레는 채로 잠들기", desc: "자기 전에 보기 좋은 사랑 이야기", genres: "10749" },
];

export type ThemeMovie = {
  id: number;
  title: string; // 원제
  titleKo: string;
  blurb: string;
  poster: string;
};

// TMDB 공식 이미지 주소(w500). API 키 없이 열리는 공개 주소라 시안에서 바로 쓴다. src/lib/tmdb.ts의 IMG와 같은 값.
const TMDB_IMG = "https://image.tmdb.org/t/p/w500";

// 예시 데이터: TMDB API를 부르지 않고 포스터 주소만으로 테마 탭을 채운다(v1 시안용).
// 실제 목록은 /api/themes가 TMDB에서 가져온다. 여기 배치는 화면 구성을 보여 주기 위한 예시다.
// 11/27: 테마마다 10편 이상. 제목·개봉 연도·러닝타임·장르·포스터는 TMDB 영화 페이지(ko-KR)에서 확인했다.
//   퇴근하고 지친 밤 → 110분 이하, 아무 약속 없는 주말 → 140분 이상(테마 rule 그대로)
//   잠 안 오는 새벽 → TMDB 장르에 스릴러·미스터리 포함, 속이 뻥 뚫리는 영화 → 액션 포함, 설레는 채로 잠들기 → 로맨스 포함
//   나머지(비 오는 날·마음이 데워지는 엔딩·한참 멍해지는 영화)는 장르 조건이 넓어서 분위기로 골랐다(Claude 판단)
// 저장소 PNG를 쓰는 영화(이터널 선샤인·리틀 포레스트·하치 이야기·인사이드 아웃·올드보이)는 TMDB로 확인하지 않았다.
const tmdb = (id: number, title: string, titleKo: string, path: string, blurb: string): ThemeMovie => ({ id, title, titleKo, blurb, poster: `${TMDB_IMG}/${path}` });

const SAMPLE: Record<string, ThemeMovie> = {
  eternal: { id: 1, title: "Eternal Sunshine of the Spotless Mind", titleKo: "이터널 선샤인", blurb: "지우고 싶은 기억도 결국 나의 일부. 조용히 다시 보게 해 주는 영화예요.", poster: "/images/drafts/poster-eternal-sunshine.png" },
  forest: { id: 2, title: "Little Forest", titleKo: "리틀 포레스트", blurb: "계절마다 차려지는 한 끼의 위로. 잠시 쉬어 가도 괜찮다고 말해 줘요.", poster: "/images/drafts/cover-little-forest.png" },
  hachi: { id: 3, title: "Hachi: A Dog's Tale", titleKo: "하치 이야기", blurb: "같은 자리에서 이어지는 기다림. 말없이 전해지는 사랑이 오래 남아요.", poster: "/images/drafts/cover-hachi.png" },
  inside: { id: 4, title: "Inside Out", titleKo: "인사이드 아웃", blurb: "기쁨도 슬픔도 모두 소중한 마음. 내 안의 감정들을 다정하게 만나 봐요.", poster: "/images/drafts/cover-inside-out.png" },
  oldboy: { id: 6, title: "Oldboy", titleKo: "올드보이", blurb: "이유도 모른 채 갇힌 15년. 끝까지 눈을 뗄 수 없는 복수극이에요.", poster: "/images/drafts/poster-oldboy.png" },

  // 퇴근하고 지친 밤 (110분 이하)
  begin: tmdb(198277, "Begin Again", "비긴 어게인", "xVXC1mDkjJ1pK9tTFgO2DGPavJj.jpg", "길 위에서 다시 시작하는 노래. 지친 하루 끝에 가볍게 들어 보기 좋아요."),
  paddington2: tmdb(346648, "Paddington 2", "패딩턴 2", "pNhRayaQXxCDAb4h4Yx1m0qxSsF.jpg", "누구에게나 친절한 곰 한 마리. 보는 내내 입꼬리가 올라가요."),
  paddington: tmdb(116149, "Paddington", "패딩턴", "5VXMYfHN8BSScA9cOQKC59NKwcO.jpg", "런던에 도착한 예의 바른 곰. 소동 끝에 찾은 집이 포근해요."),
  up: tmdb(14160, "Up", "업", "lL2WzkjLZP0RkPgUhybBjb9x9SL.jpg", "풍선을 단 집과 함께 떠나는 약속. 첫 10분부터 마음이 데워져요."),
  totoro: tmdb(8392, "My Neighbor Totoro", "이웃집 토토로", "c9zCkL0rTkNQ1HB9cmeFIqbkS50.jpg", "시골집 숲에 사는 커다란 친구. 아무 걱정 없던 여름으로 돌아가요."),
  kiki: tmdb(16859, "Kiki's Delivery Service", "마녀배달부 키키", "yEbyzK1cLDoZVIJV6auSr9yN5fG.jpg", "낯선 도시에서 혼자 서 보는 꼬마 마녀. 지친 날 조용히 힘이 돼요."),
  zootopia: tmdb(269149, "Zootopia", "주토피아", "uitqZVbhvlQV5iLOdbk3itGoNNd.jpg", "토끼 경찰과 여우 사기꾼의 수사. 빠르고 유쾌하게 흘러가요."),
  budapest: tmdb(120467, "The Grand Budapest Hotel", "그랜드 부다페스트 호텔", "vsibrPwiJlZHhlrX5f4xFptX3q4.jpg", "분홍빛 호텔에서 벌어지는 소동. 장면마다 보는 맛이 있어요."),
  sunshine: tmdb(773, "Little Miss Sunshine", "미스 리틀 선샤인", "fhLgquC3i27p1optlwqMTQSj2C.jpg", "고장 난 버스에 탄 엉망인 가족. 웃다 보면 괜히 뭉클해요."),
  singstreet: tmdb(369557, "Sing Street", "싱 스트리트", "kUYfLv9V5mKPb2lJadzgOI67AFt.jpg", "좋아하는 사람 때문에 만든 밴드. 노래가 끝나도 흥얼거리게 돼요."),

  // 비 오는 날
  notebook: tmdb(11036, "The Notebook", "노트북", "ntdgcdsmMuHd9s4oEKTvWDiUyU7.jpg", "비 내리는 호숫가에서 다시 만난 두 사람. 오래 기억되는 사랑 이야기예요."),
  stillwalk: tmdb(25050, "Still Walking", "걸어도 걸어도", "dyHe44XGmpMlbDajZi2zrOpzBpd.jpg", "여름날 하루, 오랜만에 모인 가족. 별일 없는 대화가 조용히 스며들어요."),
  abouttime: tmdb(122906, "About Time", "어바웃 타임", "moi7AXSaOkIsHAi5h4jdz8ky4h1.jpg", "몇 번이고 다시 살아 보는 평범한 하루. 지금이 가장 좋은 때라고 말해 줘요."),
  garden: tmdb(198375, "The Garden of Words", "언어의 정원", "5KhyIJiLMJ7M2IuKhzaj1cce4Rd.jpg", "비 오는 아침에만 만나는 두 사람. 빗소리까지 그림 같은 46분이에요."),
  sunrise: tmdb(76, "Before Sunrise", "비포 선라이즈", "o7mLGNdzY1z6w2bQv0NJNOoVKks.jpg", "기차에서 만나 걷기만 하는 하룻밤. 대화만으로 마음이 설레요."),
  paris: tmdb(59436, "Midnight in Paris", "미드나잇 인 파리", "hKDpuZIeAjgc26DRIVEcyqyJpmM.jpg", "자정이면 열리는 1920년대 파리. 빗속 산책이 제일 낭만적이에요."),
  her: tmdb(152601, "Her", "그녀", "thUJI82kWMxA2jtjLtPxDIj67tY.jpg", "목소리뿐인 존재와 나누는 사랑. 외로움을 다정하게 들여다봐요."),
  yourname: tmdb(372058, "Your Name.", "너의 이름은.", "2DJCufz3Oa703PbLjNX1pM6MCG2.jpg", "꿈속에서 몸이 바뀌는 두 사람. 이름을 부르는 순간이 오래 남아요."),
  loveletter: tmdb(47002, "Love Letter", "러브레터", "v1ZHoLx5GFUMZJ5jaeBkIeOhsvu.jpg", "닿지 않을 줄 알았던 편지 한 통. 잊고 있던 첫사랑이 되살아나요."),
  translation: tmdb(153, "Lost in Translation", "사랑도 통역이 되나요?", "rGyDyUyepFIdFQLnzBelp3vsSaB.jpg", "잠 못 드는 도쿄의 두 이방인. 말없이 통하는 순간이 따뜻해요."),

  // 잠 안 오는 새벽 (스릴러·미스터리)
  parasite: tmdb(496243, "Parasite", "기생충", "jjHccoFjbqlfr4VGLVLT7yek0Xn.jpg", "반지하와 언덕 위 집 사이의 계단. 끝까지 예측할 수 없이 몰아쳐요."),
  decision: tmdb(705996, "Decision to Leave", "헤어질 결심", "rXEJ28XDQsogIGqwVEgwM2oDdpl.jpg", "안개처럼 번지는 의심과 마음. 다 보고 나서도 한참 생각나요."),
  memories: tmdb(11423, "Memories of Murder", "살인의 추억", "wrsf1ebQ6S4gVhjR9FJElfdxAjj.jpg", "끝내 잡히지 않은 범인을 쫓는 형사들. 마지막 눈빛이 잊히지 않아요."),
  mother: tmdb(30018, "Mother", "마더", "lhxVHEkaOH51oazowpdCHJNLIBE.jpg", "아들의 누명을 벗기려는 엄마. 갈수록 서늘해지는 이야기예요."),
  gonegirl: tmdb(210577, "Gone Girl", "나를 찾아줘", "m2Lw04GIjiTjylqPiccoo3WFMVb.jpg", "결혼기념일에 사라진 아내. 뒤집히는 진실에 눈을 뗄 수 없어요."),
  prisoners: tmdb(146233, "Prisoners", "프리즈너스", "9IDBwAfNzv4Xa03uhT8ggoxg5py.jpg", "사라진 딸을 찾는 아버지와 형사. 숨 막히는 긴장이 끝까지 가요."),
  se7en: tmdb(807, "Se7en", "세븐", "izzk8dbmrLowcoGbFaebqJvzyXg.jpg", "일곱 가지 죄를 따라가는 연쇄 사건. 비 내리는 도시의 어둠이 짙어요."),
  shutter: tmdb(11324, "Shutter Island", "셔터 아일랜드", "5gEu0DqMtRj6IB98BGlb8FyyUtZ.jpg", "외딴섬 병원에서 사라진 환자. 다시 보면 모든 장면이 달라 보여요."),
  memento: tmdb(77, "Memento", "메멘토", "x5FPVwJHyf1SnDW04fwr9rsyWm4.jpg", "10분마다 기억이 사라지는 남자. 거꾸로 맞춰 가는 퍼즐 같아요."),
  zodiac: tmdb(1949, "Zodiac", "조디악", "rREsWQodwtdGFjo9BYAP1smMrIG.jpg", "암호 편지를 보내는 연쇄 살인범. 집착처럼 파고드는 추적극이에요."),

  // 아무 약속 없는 주말 (140분 이상)
  interstellar: tmdb(157336, "Interstellar", "인터스텔라", "gDN2NWtHbs8ZWEBQM8Dh5OVXdb4.jpg", "우주 너머로 떠난 아버지의 약속. 긴 러닝타임이 오히려 반가워요."),
  idiots: tmdb(20453, "3 Idiots", "세 얼간이", "9zQdFVyDoXqFmGYXp4obna6FEMh.jpg", "점수보다 좋아하는 걸 따라간 친구들. 웃다 보면 속이 시원해져요."),
  lotr: tmdb(120, "The Lord of the Rings: The Fellowship of the Ring", "반지의 제왕: 반지 원정대", "r18JdjImbWDRwkbVDIzWoLQqkCo.jpg", "반지를 없애러 떠나는 아홉 동료. 주말을 통째로 걸 만한 모험이에요."),
  potter: tmdb(671, "Harry Potter and the Philosopher's Stone", "해리 포터와 마법사의 돌", "8YaP48tVfngbURGldWk1I5odsBK.jpg", "열한 살 생일에 온 입학 편지. 다시 봐도 설레는 마법의 시작이에요."),
  avatar: tmdb(19995, "Avatar", "아바타", "m5lCha2XcbDowDoYHPc0DTNaCPU.jpg", "푸른 숲의 행성 판도라. 큰 화면으로 빠져들기 좋은 세계예요."),
  inception: tmdb(27205, "Inception", "인셉션", "atSxEGstxXRoSKDQFBgqQ5lpGSt.jpg", "꿈속의 꿈으로 들어가는 작전. 끝나고 나서도 팽이가 떠올라요."),
  gump: tmdb(13, "Forrest Gump", "포레스트 검프", "l8wvbQQIBV8LBHmx3Wx9xbE2kzt.jpg", "그저 달렸을 뿐인 한 사람의 인생. 길지만 내내 따뜻해요."),
  titanic: tmdb(597, "Titanic", "타이타닉", "132KjhVrWUqKFVfMAKKNkherytA.jpg", "가라앉는 배 위의 짧고 깊은 사랑. 세 시간이 금방 지나가요."),
  dune: tmdb(438631, "Dune", "듄", "7zV8FTYofAORGm0Umgh1mNNCym8.jpg", "모래 행성 아라키스에 선 소년. 소리와 풍경에 압도돼요."),
  endgame: tmdb(299534, "Avengers: Endgame", "어벤져스: 엔드게임", "z7ilT5rNN9kDo8JZmgyhM6ej2xv.jpg", "모든 것을 걸고 다시 모인 영웅들. 긴 이야기의 마지막 장이에요."),
  darkknight: tmdb(155, "The Dark Knight", "다크 나이트", "xQPgyZOBhaz1GdCQIPf5A5VeFzO.jpg", "혼돈을 퍼뜨리는 조커와 배트맨. 처음부터 끝까지 팽팽해요."),

  // 마음이 데워지는 엔딩
  coco: tmdb(354912, "Coco", "코코", "pQu93NuwR90AaCULzglVD5Ge4Ml.jpg", "죽은 자들의 세상에서 만난 가족. 마지막 노래에 눈물이 고여요."),
  wonder: tmdb(406997, "Wonder", "원더", "1EX3A8mYkQk7czWj7l1tLVlCV2c.jpg", "처음 학교에 가는 어기의 일 년. 작은 친절이 크게 남아요."),
  intouchables: tmdb(77338, "The Intouchables", "언터처블: 1%의 우정", "4oOf3pmDD5rMNQGgsf7zMbFKtKC.jpg", "전혀 다른 두 남자의 우정. 웃음 끝에 마음이 데워져요."),
  littlewomen: tmdb(331482, "Little Women", "작은 아씨들", "2kfDJEwZ7Rxo3yz5v6rJlwqtY0W.jpg", "각자의 꿈을 향하는 네 자매. 다정한 장면이 오래 머물러요."),
  cell7: tmdb(158445, "Miracle in Cell No. 7", "7번방의 선물", "c9TqJPm4pZCuiEXumTayoNIrBSK.jpg", "감방에서 피어난 아빠와 딸의 하루. 웃다가 울게 돼요."),
  toystory3: tmdb(10193, "Toy Story 3", "토이 스토리 3", "hbUWahBLUon8RaIb9Tq7aWCBCtS.jpg", "어른이 된 앤디와 장난감들의 이별. 마지막 장면이 따뜻해요."),
  greenbook: tmdb(490132, "Green Book", "그린 북", "dyqQ12gZGwl5Y0R9UsLBDkZWOUA.jpg", "두 남자가 함께한 남부 투어. 길 끝에서 우정이 남아요."),

  // 한참 멍해지는 영화
  lalaland: tmdb(313369, "La La Land", "라라랜드", "ad9ndytwOckyShSc0A6tx1rZRkW.jpg", "꿈과 사랑 사이에서 엇갈린 두 사람. 마지막 장면이 오래 머물러요."),
  cmbyn: tmdb(398818, "Call Me by Your Name", "콜 미 바이 유어 네임", "guzNdgRjANTBDkTRYGqgzFOgSWx.jpg", "이탈리아의 어느 여름, 처음 알게 된 마음. 엔딩 크레딧까지 앉아 있게 돼요."),
  pastlives: tmdb(666277, "Past Lives", "패스트 라이브즈", "5igEts2tRTgUd2gz0uuldAx0tcD.jpg", "24년 만에 다시 만난 두 사람. 말하지 못한 인연이 길게 남아요."),
  sunset: tmdb(80, "Before Sunset", "비포 선셋", "2k4KFbEeknXmHbNP0qt7lp2p3Y3.jpg", "9년 만에 파리에서 다시 만난 둘. 80분 대화가 한참 맴돌아요."),
  moodforlove: tmdb(843, "In the Mood for Love", "화양연화", "mjkr1IamzDiL5mLIbnuhiYOXLqg.jpg", "좁은 복도에서 스치는 두 사람. 장면과 음악이 오래 남아요."),
  aftersun: tmdb(965150, "Aftersun", "애프터썬", "8xDGgGqpemdgtKlCVM5E1KkLJb3.jpg", "아빠와 보낸 어느 여름휴가의 기억. 끝나고 나서야 마음이 저려요."),
  spirited: tmdb(129, "Spirited Away", "센과 치히로의 행방불명", "u1L4qxIu5sC2P082uMHYt7Ifvnj.jpg", "신들의 온천장에서 일하게 된 치히로. 다 보고 나면 한동안 조용해져요."),

  // 속이 뻥 뚫리는 영화 (액션)
  madmax: tmdb(76341, "Mad Max: Fury Road", "매드 맥스: 분노의 도로", "cadVm6gKYYukmPysHGCwrawUHHa.jpg", "사막을 가르는 두 시간의 추격. 엔진 소리에 속이 뻥 뚫려요."),
  topgun: tmdb(361743, "Top Gun: Maverick", "탑건: 매버릭", "jeqXUwNilvNqNXqAHsdwm5pEfae.jpg", "다시 조종석에 앉은 매버릭. 하늘을 가르는 비행이 시원해요."),
  johnwick: tmdb(245891, "John Wick", "존 윅", "mjKe6CmoxRcdiwbDeghyQKY09J.jpg", "다시 총을 든 전설의 킬러. 군더더기 없는 액션이 이어져요."),
  fallout: tmdb(353081, "Mission: Impossible - Fallout", "미션 임파서블: 폴아웃", "u8gdbmvbypmVmoCJyPkBiJyvAvv.jpg", "헬기부터 지붕까지 몸으로 부딪히는 작전. 손에 땀을 쥐어요."),
  kingsman: tmdb(207703, "Kingsman: The Secret Service", "킹스맨: 시크릿 에이전트", "pVwvZAgnsuMcDGbeWVtXOpks1oQ.jpg", "양복 입은 비밀 요원들의 액션. 경쾌하고 통쾌해요."),
  babydriver: tmdb(339403, "Baby Driver", "베이비 드라이버", "fUfZ2zECULlN0pGPgXkez5rF7Hj.jpg", "음악에 맞춰 달리는 도주 차량. 리듬감 있는 추격이 짜릿해요."),
  spiderverse: tmdb(324857, "Spider-Man: Into the Spider-Verse", "스파이더맨: 뉴 유니버스", "d9V6Q9vpVpmaca7vwSUbCajtDb3.jpg", "여러 차원의 스파이더맨이 모였다. 화면이 튀어나올 듯 신나요."),

  // 설레는 채로 잠들기 (로맨스)
  nottinghill: tmdb(509, "Notting Hill", "노팅 힐", "1AbAtQSgN4KKVODiiX2452dlDJD.jpg", "작은 서점에 들어온 영화배우. 엉뚱하고 다정한 연애예요."),
  pride: tmdb(4348, "Pride & Prejudice", "오만과 편견", "rgKfvG0PgJBIPR6cNICukRnfMga.jpg", "엇갈린 첫인상의 두 사람. 빗속 고백 장면이 설레요."),
  loveactually: tmdb(508, "Love Actually", "러브 액츄얼리", "tvaPe5kPoJCLn0xycctkHUaph7w.jpg", "크리스마스를 앞둔 여러 사랑. 스케치북 고백이 떠오르는 영화예요."),
  crazyrich: tmdb(455207, "Crazy Rich Asians", "크레이지 리치 아시안", "3l6wpIL6wiq593MnV3AhIhPjww2.jpg", "남자 친구 집안이 알고 보니 갑부. 화려하고 유쾌한 로맨스예요."),
  proposal: tmdb(18240, "The Proposal", "프로포즈", "yM0HNVCWfrb5VrFgPQMec2SmfrZ.jpg", "가짜 약혼에서 시작된 진짜 마음. 가볍게 웃으며 설레요."),
  loverosie: tmdb(200727, "Love, Rosie", "러브, 로지", "pJmYm15nC0mHm5CAoD1WhOE1Jsi.jpg", "12년 동안 엇갈린 친구 사이. 결국 닿는 마음이 달콤해요."),
};

// 테마마다 10편 이상. 한 영화가 여러 테마에 들어가는 건 최대 두 곳까지만 허용했다.
const SAMPLE_BY_THEME: Record<string, (keyof typeof SAMPLE)[]> = {
  "after-work": ["begin", "paddington2", "forest", "up", "paddington", "totoro", "kiki", "zootopia", "budapest", "sunshine", "singstreet", "inside"],
  rainy: ["notebook", "stillwalk", "abouttime", "eternal", "garden", "sunrise", "paris", "her", "yourname", "loveletter", "translation"],
  dawn: ["parasite", "decision", "oldboy", "memories", "mother", "gonegirl", "prisoners", "se7en", "shutter", "memento", "zodiac"],
  weekend: ["interstellar", "idiots", "lotr", "potter", "avatar", "inception", "gump", "titanic", "dune", "endgame", "darkknight"],
  warm: ["up", "hachi", "paddington2", "stillwalk", "coco", "wonder", "intouchables", "littlewomen", "cell7", "toystory3", "greenbook"],
  linger: ["lalaland", "interstellar", "decision", "eternal", "her", "cmbyn", "pastlives", "sunset", "moodforlove", "aftersun", "spirited"],
  relief: ["madmax", "topgun", "johnwick", "fallout", "kingsman", "babydriver", "spiderverse", "darkknight", "inception", "endgame"],
  flutter: ["abouttime", "lalaland", "notebook", "begin", "nottinghill", "pride", "loveactually", "crazyrich", "proposal", "loverosie", "sunrise"],
};

export function sampleThemeMovies(themeId: string): ThemeMovie[] {
  return (SAMPLE_BY_THEME[themeId] ?? []).map((key) => SAMPLE[key]);
}
