import "server-only";

// 데모(movie_film-main/src/lib/care.ts)의 규칙을 그대로 옮겨 왔다. 실제 사례로 다듬어진 규칙이라 손대지 않았다.
// 임시 추천 로직에서는 TMDB 키워드(영어)로 후보를 거르는 데 쓴다. (데모의 영화 주석용 THEME_KEYWORD는 옮기지 않음)

// 조심해서 권해야 하는 상황을 사용자의 말에서 찾는다.
// 모델에게 "피할 소재를 적어라"고만 하면 자주 비워서 돌려준다(확인함). 그래서 다시 겪으면 아픈 일은 규칙으로 먼저 잡고,
// 모델이 적어 낸 것은 여기에 더하는 용도로만 쓴다.
//
// themes: 영화를 고르는 모델에게 알려 줄 "피할 소재" (한국어)
// keywords: 영화에 붙은 소재 키워드(TMDB, 영어 소문자)와 낱말 단위로 맞대어 볼 말. 맞는 영화는 후보에서 뺀다.

// seed: 영화 검색 문장 앞에 붙이는 말. 검색이 사용자의 말('엄마', '사랑')을 따라 로맨스로 흐르지 않고, 그 소재 없이 곁을 지켜 주는 영화를 찾게 한다
type Care = { when: RegExp; theme: string; seed: string; keywords: string[] };

const CARES: Care[] = [
  {
    // 반려동물을 떠나보냄. 그 동물이 나오는 영화 자체가 아플 수 있어 동물 이름도 넣는다
    // ('보냈다', '아이'처럼 흔한 말은 넣지 않는다: "아이를 유치원에 보냈어요"가 걸린다)
    when: /무지개\s?다리|펫로스|(강아지|(^|\s)개(가|를)|우리\s?개|고양이|냥이|댕댕이|멍멍이|반려\s?(견|묘|동물)).{0,24}(죽었|죽고|죽은|떠났|떠나보|하늘나라|별이 (됐|되))/,
    theme: "반려동물의 죽음",
    seed: "상실 뒤에 사람들 사이에서 다시 웃음을 찾는 따뜻한 이야기, 일상이 주는 조용한 위로", // 동물이 나오는 말을 쓰면 반려동물 영화가 잔뜩 검색돼 모두 걸러진다
    keywords: ["pet", "pets", "dog", "dogs", "puppy", "cat", "cats", "kitten", "family dog", "death of pet", "animal death", "human animal relationship"],
  },
  {
    // 가까운 사람을 떠나보냄
    when: /돌아가(셨|시고|신)|세상을 떠|사별|장례|발인|상을 당|부고|기일|유품|하늘나라|(엄마|아빠|어머니|아버지|할머니|할아버지|남편|아내|동생|언니|오빠|형|누나|친구|아들|딸)(가|이|를|을)?.{0,12}(죽었|죽고|죽은 (지|뒤|후)|떠나보냈|떠나보내고)/,
    theme: "가까운 사람의 죽음",
    seed: "남은 사람이 곁을 지켜 주는 이들과 함께 다시 일상을 살아갈 힘을 얻는 따뜻한 이야기",
    keywords: ["bereavement", "grief", "grieving", "mourning", "funeral", "death of father", "death of mother", "death of parent", "death of husband", "death of wife", "death of child", "death of son", "death of daughter", "death of friend", "death of brother", "death of sister", "loss of loved one", "loss of child", "widow", "widower", "terminal illness", "dying"],
  },
  {
    // 본인이나 가족의 큰 병. '암'은 '암울', '암기'에도 들어 있어 뒤따르는 말까지 본다
    when: /암\s?(진단|판정|수술|투병|환자|이래|이라|이세요|이에요|에 걸|으로)|항암|시한부|투병|중환자실|말기|치매|뇌졸중|쓰러지셨|수술을? 받/,
    theme: "가족의 투병과 죽음",
    seed: "가족이 서로를 아끼고 곁을 지키는 따뜻한 가족 이야기, 두려움 속에서 용기와 희망을 얻는 이야기",
    keywords: ["cancer", "terminal illness", "terminal cancer", "illness", "disease", "dying", "dying mother", "dying father", "sick mother", "sick father", "leukemia", "tumor", "chemotherapy", "hospice", "dementia", "alzheimer's disease", "alzheimer", "stroke", "death of mother", "death of father", "death of parent", "bereavement", "grief", "mourning", "funeral"],
  },
  {
    // 스스로를 해치는 생각 (위기 신호와는 따로, 소재만 본다)
    when: /죽고 싶|사라지고 싶|살기 싫|그만 살|자해|극단적/,
    theme: "자살과 자해",
    seed: "살아갈 이유를 다시 발견하는 따뜻한 이야기, 작은 일상과 사람이 주는 위로",
    keywords: ["suicide", "suicide attempt", "suicidal", "self-harm", "self harm", "self-destruction", "overdose"],
  },
  {
    // 따돌림과 괴롭힘
    when: /왕따|따돌림|따돌리|괴롭힘|괴롭히|학폭|은따|직장 내 괴롭/,
    theme: "따돌림과 괴롭힘",
    seed: "나를 있는 그대로 받아 주는 친구를 만나는 이야기, 다름을 존중받으며 자라는 성장 이야기",
    // 괴롭힘을 다룬 영화뿐 아니라 죽음·투병·상실로 우는 영화도 뺀다. 따돌림을 당하는 사람에게 '하치 이야기'가 나왔다 (2026-11-21).
    // 지금 필요한 건 함께 울 이야기가 아니라 곁에 있어 줄 이야기다. 뒤의 다섯은 EXAONE 소재가 바뀌는 키워드(THEME_KEYWORD)와 TMDB의 슬픈 영화 키워드
    keywords: ["bullying", "school bullying", "bully", "cyberbullying", "workplace bullying", "harassment",
      "bereavement", "death of pet", "terminal illness", "loss of child", "suicide", "tearjerker", "tragedy", "depressing", "sad ending"],
  },
  {
    // 폭력과 학대의 피해
    when: /가정\s?폭력|폭행|맞았|맞고 살|학대|성폭|성추행|스토킹|데이트\s?폭력/,
    theme: "폭력과 학대",
    seed: "안전한 곳에서 다시 일어서는 사람의 이야기, 자신을 지키고 회복하는 용기",
    keywords: ["domestic violence", "domestic abuse", "abuse", "child abuse", "rape", "sexual abuse", "sexual assault", "sexual harassment", "stalking", "stalker", "abusive husband", "abusive father", "abusive relationship"],
  },
  {
    // 아이를 잃음. '유산'은 물려받는 재산이기도 해서 동사가 붙은 것만 본다
    when: /유산(했|하고|됐|을 했|이 됐)|사산|아이를 잃|아기를 잃/,
    theme: "아이를 잃는 일",
    seed: "깊은 슬픔 속에서 서로를 보듬는 사람들의 조용하고 따뜻한 회복 이야기",
    keywords: ["miscarriage", "stillbirth", "loss of child", "death of child", "death of son", "death of daughter", "infant death", "abortion"],
  },
];

// 사용자가 그런 이야기를 보고 싶다고 말한 경우에는 거르지 않는다 (같은 처지의 영화, 실컷 울고 싶다)
const WANTS_IT = /울고 싶|펑펑|실컷 울|눈물\s?(나는|빼는|쏟)|슬픈 (영화|거)|같은 처지|비슷한 (처지|상황|이야기|영화)|공감되는|나 같은 (사람|이야기)/;

// 마음을 위로받으러 온 사람에게 사용자가 무엇을 말했든 권하지 않는 소재 (TMDB 키워드).
// 성폭행이나 아동 학대가 중심 사건인 영화가 "관계가 힘들다"는 말에 나온 적이 있다 ('그녀에게', 2026-11-20).
export const ALWAYS_AVOID = ["rape", "sexual assault", "sexual abuse", "incest", "pedophilia", "child abuse", "child molestation"];

// 마음이 약해진 말(슬픔·상처·불안·공허·지침)에는 빼는 소재. 결말이 조력 자살인 영화가 관계가 버겁다는 말에 나온 적이 있다 ('미 비포 유').
// TMDB에 안락사 키워드가 없는 영화도 있어, "우울하게 만드는(depressing)" 키워드도 함께 본다 ('미 비포 유'에 붙어 있다)
export const DARK_THEMES = ["suicide", "assisted suicide", "euthanasia", "self-harm", "self harm", "depressing"];

/** 사용자의 말에서 조심할 상황을 찾아, 피할 소재와 그 소재의 영화 키워드를 돌려준다. 없으면 둘 다 빈 배열 */
export function careFor(text: string): { themes: string[]; keywords: string[]; seed: string } {
  if (WANTS_IT.test(text)) return { themes: [], keywords: [], seed: "" };
  const hit = CARES.filter((c) => c.when.test(text));
  return { themes: hit.map((c) => c.theme), keywords: [...new Set(hit.flatMap((c) => c.keywords))], seed: hit[0]?.seed ?? "" };
}

/** 영화의 키워드 중에 피할 키워드가 낱말 단위로 들어 있는지 ('pet'이 'competition' 속에서 걸리지 않게) */
export function touchesAny(movieKeywords: string[], avoid: string[]): boolean {
  const norm = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim()} `;
  const wanted = avoid.map(norm).filter((a) => a.trim().length >= 3);
  return movieKeywords.some((k) => wanted.some((a) => norm(k).includes(a)));
}

// 추천 RAG(recommendRag.ts)가 같은 규칙을 영화 표의 소재 칸에 적용하려고 가져다 쓴다. 규칙 내용은 위 그대로다.
export { CARES, WANTS_IT };
export type { Care };
