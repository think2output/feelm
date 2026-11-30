// 자동으로 만든 파일이다. 손으로 고치지 않는다 → scripts/build-v1-movies.mjs를 다시 돌린다.
// 출처: MOVIE(movie_film)에서 모아 둔 영화 6,682편에 감정×방향 검색 문장 26개를 돌린 결과(data/collected/picks.json, 2026-11-27).
// 포스터는 TMDB 이미지 주소를 그대로 쓴다. 볼 수 있는 곳은 뽑은 날의 TMDB 한국 제공처 기준이다.
// 소개 두 줄과 추천 이유는 EXAONE이 영화마다 적어 둔 한 줄이고, 뺀 이유는 시안용 예시 문장이다.
import type { Candidate } from "./v1";

/**
 * 키: "감정/방향 종류" (예: "tired/rest"). 값은 후보 묶음의 목록이다.
 * 한 묶음은 다섯 편이고 맨 앞이 추천, 나머지 넷이 뺀 후보다. 묶음끼리 영화가 겹치지 않는다.
 * "다른 영화 추천"을 누를 때마다 다음 묶음을 쓴다.
 */
export const LINEUPS: Record<string, Candidate[][]> ={
  "sad/cry": [
    [
      {
        "id": "345920",
        "titleKo": "나는 사랑과 시간과 죽음을 만났다",
        "year": "2016",
        "genre": "드라마",
        "runtime": 97,
        "lines": [
          "가까운 사람을 잃고 마음이 닫힌 듯할",
          "때 조용히 곁에 두고 싶어져요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/eu4utkYTzgL0gtCaDybdrDuirar.jpg",
        "tint": "80 76 75",
        "linkBg": "rgb(28 27 26 / 0.45)",
        "pickReason": "가까운 사람을 잃고 마음이 닫힌 듯할 때 조용히 곁에 두고 싶어져요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "성공한 광고회사 경영자 하워드는 어린 딸을 잃은 뒤 사람들과의 관계를 끊고, 일에도 삶에도 마음을 두지 못한 채 지낸다. 그를 걱정하는 동료들은 회사를 지킬 방법까지 고민하지만, 어떤 위로나 설득도 닫힌 마음에 닿지 않는다.",
        "rating": {
          "votes": "5.6천",
          "score": "7.2"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "428449",
        "titleKo": "고스트 스토리",
        "year": "2017",
        "genre": "드라마",
        "runtime": 92,
        "lines": [
          "상실을 안은 이에게 조용히",
          "위로가 되는 영화입니다."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/znKng6YIRlmbBum5lSpx48KDJdq.jpg",
        "tint": "54 55 54",
        "linkBg": "rgb(19 19 19 / 0.45)",
        "pickReason": "상실을 안은 이에게 조용히 위로가 되는 영화입니다.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "사랑을 잃다 교외의 작고 낡은 집 - 작곡가인 C와 그의 연인 M은 조용하지만 단란한 일상을 보내고 있다. 어느 날, 갑작스런 사고로 C는 세상을 떠나고 홀로 남은 M은 무거운 슬픔에 잠긴다.",
        "rating": {
          "votes": "2.6천",
          "score": "7.1"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "266856",
        "titleKo": "사랑에 대한 모든 것",
        "year": "2014",
        "genre": "드라마",
        "runtime": 123,
        "lines": [
          "불확실한 시간 속 사랑과 돌봄의",
          "마음을 나누고 싶을 때 잘 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/cgjWXNW6hJbmyIo5tsn5MqSduk9.jpg",
        "tint": "80 76 65",
        "linkBg": "rgb(28 27 23 / 0.45)",
        "pickReason": "불확실한 시간 속 사랑과 돌봄의 마음을 나누고 싶을 때 잘 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "우주의 시작을 탐구하는 젊은 물리학도 스티븐은 한 파티에서 인문학을 공부하는 제인을 만나 서로 다른 생각에 매료된다. 장난기 많은 천재와 따뜻하면서도 단단한 여인은 사랑을 키우며 각자의 꿈이 함께하는 미래를 그려간다.",
        "rating": {
          "votes": "1.1만",
          "score": "7.8"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "364111",
        "titleKo": "마음이 외치고 싶어해",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 119,
        "lines": [
          "말의 무게와 외로움이 마음",
          "깊이 와닿는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dUCRlfx59okSkjlczl3ajtzTEkS.jpg",
        "tint": "80 78 73",
        "linkBg": "rgb(28 27 26 / 0.45)",
        "pickReason": "말의 무게와 외로움이 마음 깊이 와닿는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "말 하기를 좋아하는 활발한 소녀 ‘준’. 어느 날 무심코 내뱉은 한 마디로 인해 가족이 뿔뿔이 흩어지게 되고, 슬픔에 빠진 소녀 앞에 나타난 ‘달걀요정’은 두 번 다시 남에게 상처 주는 말을 하지 못하도록 ‘준’의 입을 봉인해 버린다.",
        "rating": {
          "votes": "444",
          "score": "7.6"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "1466115",
        "titleKo": "오늘 밤, 세계에서 이 사랑이 사라진다 해도",
        "year": "2025",
        "genre": "로맨스",
        "runtime": 106,
        "lines": [
          "매일 기억이 사라지는 사랑이",
          "안타까울 때 떠올릴 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bMA6E5cu1QUMehjBZOjWjqQjhey.jpg",
        "tint": "80 66 49",
        "linkBg": "rgb(28 23 17 / 0.45)",
        "pickReason": "매일 기억이 사라지는 사랑이 안타까울 때 떠올릴 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "하루가 지나면 모든 기억이 사라지는 특별한 여고생. 그녀 앞에 조용하고 다정한 같은 반 남학생이 나타난다. 매일이 첫날처럼 새로운 그들의 사랑은 과연 피어날 수 있을까?",
        "rating": {
          "votes": "246",
          "score": "8.5"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "384748",
        "titleKo": "우리들",
        "year": "2016",
        "genre": "드라마",
        "runtime": 94,
        "lines": [
          "외롭고 친구 관계에 상처받은 이들에게",
          "조용한 공감을 건네는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/7yrq2FT4Vm4AtH7KFHeJrZp7Hes.jpg",
        "tint": "80 60 35",
        "linkBg": "rgb(28 21 12 / 0.45)",
        "pickReason": "외롭고 친구 관계에 상처받은 이들에게 조용한 공감을 건네는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "언제나 혼자인 외톨이 선은 모두가 떠나고 홀로 교실에 남아있던 방학식 날, 전학생 지아를 만난다. 서로의 비밀을 나누며 순식간에 세상 누구보다 친한 사이가 된 선과 지아는 생애 가장 반짝이는 여름을 보내는데,개학 후 학교에서 만난 지아는 어쩐 일인지 선에게 차가운 얼굴…",
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "86000",
        "titleKo": "오직 그대만",
        "year": "2011",
        "genre": "로맨스",
        "runtime": 106,
        "lines": [
          "마음의 상처를 안은 이에게",
          "위로가 되는 로맨스예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zqw49pO0FndPZL5LVkq85JCNIVH.jpg",
        "tint": "80 78 78",
        "linkBg": "rgb(28 27 27 / 0.45)",
        "pickReason": "마음의 상처를 안은 이에게 위로가 되는 로맨스예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "잘나가던 복서였지만 어두운 상처 때문에 마음을 굳게 닫아버린 철민. 시력을 잃어가고 있지만, 늘 밝고 씩씩한 정화. 좁은 주차박스에서 외로운 시간을 보내고 있던 철민에게 꽃 같은 그녀, 정화가 나타났다. 나보다 나를 더 사랑해주는 사람.",
        "rating": {
          "votes": "324",
          "score": "7.8"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "617882",
        "titleKo": "소울메이트",
        "year": "2023",
        "genre": "드라마",
        "runtime": 124,
        "lines": [
          "우정과 사랑 사이 엇갈린 마음을",
          "돌아보게 하는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xAKkGNENcRrwYDmqmXIaGPPELTm.jpg",
        "tint": "80 67 59",
        "linkBg": "rgb(28 23 21 / 0.45)",
        "pickReason": "우정과 사랑 사이 엇갈린 마음을 돌아보게 하는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "제주의 초등학교에서 처음 만난 날부터 미소와 하은은 서로를 단번에 알아본다. 바람처럼 자유로운 미소와 차분하게 제자리를 지키는 하은은 정반대의 성격이지만, 둘은 누구보다 가까운 단짝이 되어 함께 자란다.",
        "rating": {
          "votes": "112",
          "score": "8.0"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "42190",
        "titleKo": "클래식",
        "year": "2003",
        "genre": "드라마",
        "runtime": 132,
        "lines": [
          "첫사랑의 설렘과 가족의 온기가",
          "그리운 날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dLK7Raz5FzNaIaTdWNORpLQUjwY.jpg",
        "tint": "80 77 63",
        "linkBg": "rgb(28 27 22 / 0.45)",
        "pickReason": "첫사랑의 설렘과 가족의 온기가 그리운 날 어울리는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "같은 대학에 다니는 지혜와 수경은 연극반 선배 상민을 좋아한다. 하지만 호들갑스런 수경이 상민에게 보낼 편지의 대필을 부탁하고, 지혜는 수경의 이름으로 상민을 향한 자신의 감정을 고백한다.",
        "rating": {
          "votes": "199",
          "score": "7.6"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "565310",
        "titleKo": "페어웰",
        "year": "2019",
        "genre": "코미디",
        "runtime": 100,
        "lines": [
          "가족과 이별을 앞두고 복잡한",
          "마음이 들 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/raRXwrcitx9mTKM83CewUwrLJta.jpg",
        "tint": "61 71 80",
        "linkBg": "rgb(21 25 28 / 0.45)",
        "pickReason": "가족과 이별을 앞두고 복잡한 마음이 들 때 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "뉴욕에 사는 빌리와 그녀의 가족들은 할머니가 살날이 얼마 남지 않은 것을 알게 된다. 할머니에게는 그 사실을 비밀로 한 뒤, 이상하리만큼 갑작스런 결혼식을 핑계로 가족들이 할머니 댁에 모인다.",
        "rating": {
          "votes": "1.6천",
          "score": "7.4"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "113",
        "titleKo": "봄 여름 가을 겨울 그리고 봄",
        "year": "2003",
        "genre": "드라마",
        "runtime": 103,
        "lines": [
          "마음이 복잡할 때 삶의",
          "순환을 돌아보게 돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kxldBREskmn4QKJyGzl7L5hDxdc.jpg",
        "tint": "80 80 80",
        "linkBg": "rgb(28 28 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 삶의 순환을 돌아보게 돼요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "깊은 산 속 호수 위에 떠 있는 작은 암자에서 노승과 어린 동자승이 함께 살아간다. 봄, 장난삼아 물고기와 개구리, 뱀에게 돌을 매단 아이는 노승에게서 그 업을 평생 마음에 지고 살게 될 것이라는 가르침을 듣는다.",
        "rating": {
          "votes": "1.3천",
          "score": "7.8"
        },
        "otts": [
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "345938",
        "titleKo": "오두막",
        "year": "2017",
        "genre": "드라마",
        "runtime": 132,
        "lines": [
          "상실을 안은 이에게",
          "위로가 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4iGBO9AHGgexljwpNhBUNtfZeKl.jpg",
        "tint": "68 77 80",
        "linkBg": "rgb(24 27 28 / 0.45)",
        "pickReason": "상실을 안은 이에게 위로가 되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "가족 여행 중 막내딸을 잃은 맥은 돌이킬 수 없는 상실과 슬픔을 안고 살아가며, 이전과 같은 일상으로 돌아가지 못한다. 어느 날 그에게 파파라는 이름으로 서명된 편지가 도착하고, 딸을 잃은 사건과 연결된 외딴 오두막으로 오라는 초대가 적혀 있다.",
        "rating": {
          "votes": "2.3천",
          "score": "7.5"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "578209",
        "titleKo": "윤희에게",
        "year": "2019",
        "genre": "로맨스",
        "runtime": 105,
        "lines": [
          "엄마의 살아온 시간을",
          "헤아리게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fh8gZVe1gxrCfe8AI9eXrloiykJ.jpg",
        "tint": "44 57 80",
        "linkBg": "rgb(15 20 28 / 0.45)",
        "pickReason": "엄마의 살아온 시간을 헤아리게 되는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "갓 수능을 마친 고등학교 3학년 새봄은 우편함에서 수상한 편지를 발견한다. 일본 북해도의 어느 마을에서 엄마를 향해 날아든, 절절한 연애 편지. 3년 전에 엄마와 이혼한 아빠도, 하나뿐인 삼촌도 엄마에 대해 잘 모르는 눈치다.",
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "45098",
        "titleKo": "슬픔보다 더 슬픈 이야기",
        "year": "2009",
        "genre": "드라마",
        "runtime": 105,
        "lines": [
          "상실과 사랑이 교차하는 마음에",
          "조용히 스며드는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/aa3wNZUBtJSE0frS6fA3Otevsf7.jpg",
        "tint": "80 63 57",
        "linkBg": "rgb(28 22 20 / 0.45)",
        "pickReason": "상실과 사랑이 교차하는 마음에 조용히 스며드는 영화예요.",
        "skipReason": "지금은 볼 수 있는 곳을 찾지 못해서 뺐어요.",
        "overview": "부모에게 버림받은 라디오 PD 케이, 교통사고로 가족을 한날 한시에 모두 잃은 작사가 크림. 두 사람은 서로의 빈자리를 가족처럼, 친구처럼, 연인처럼 메워주며 함께 살아가는 사이이다. 하지만 케이에게는 앞으로 살 날이 200일도 채 남지 않았다.",
        "otts": []
      }
    ]
  ],
  "sad/comfort": [
    [
      {
        "id": "77338",
        "titleKo": "언터처블: 1%의 우정",
        "year": "2011",
        "genre": "드라마",
        "runtime": 112,
        "lines": [
          "삶이 답답할 때 웃음과 정을",
          "건네는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4oOf3pmDD5rMNQGgsf7zMbFKtKC.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "삶이 답답할 때 웃음과 정을 건네는 따뜻한 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "사고로 사지가 마비된 부유한 필립은 자신을 돌볼 사람을 구하던 중, 실업급여에 필요한 서명만 받으러 온 청년 드리스를 만난다. 간병 경험도 면접 예절에도 관심 없는 드리스의 거침없는 태도는 오히려 늘 조심스러운 시선을 받아 온 필립의 호기심을 자극한다.",
        "rating": {
          "votes": "1.9만",
          "score": "8.3"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "448491",
        "titleKo": "리틀 포레스트",
        "year": "2018",
        "genre": "드라마",
        "runtime": 103,
        "lines": [
          "마음이 바쁘고 복잡할 때 천천히",
          "쉬어가기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/adoiOpcuBUKeEqfzLqY47VBZN86.jpg",
        "tint": "80 76 71",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "마음이 바쁘고 복잡할 때 천천히 쉬어가기 좋은 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "서울에서 임용고시를 준비하던 혜원은 어느 겨울, 문득 짐을 챙겨 고향 미성리로 향한다. 집에 도착한 그녀가 가장 먼저 한 일은 꽝꽝 언 땅에 묻힌 배추를 꺼내 얼큰한 배춧국을 끓여먹는 것. 그날부터 혜원의 자급자족 농촌 라이프가 시작된다.",
        "rating": {
          "votes": "190",
          "score": "7.6"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "237791",
        "titleKo": "그의 시선",
        "year": "2014",
        "genre": "드라마",
        "runtime": 96,
        "lines": [
          "자유와 사랑을 향한 마음이",
          "따뜻해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/mMSZyYMy1jMeeCWcD44RBJZAe2k.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "자유와 사랑을 향한 마음이 따뜻해지는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "시각 장애를 가진 레오나르도(레오)는 자신을 향한 엄마의 지나친 관심과 보호에서 벗어나 독립적인 삶을 살기위해 노력하는 10대 소년이다.",
        "rating": {
          "votes": "1.0천",
          "score": "7.9"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "48034",
        "titleKo": "프렌즈 : 하얀 거짓말",
        "year": "2010",
        "genre": "코미디",
        "runtime": 154,
        "lines": [
          "친구 사이의 서툰 마음과 서운함이",
          "떠오를 때 천천히 보기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/VPITaNvzSD0bvxhYaUk72IRmf5.jpg",
        "tint": "80 73 70",
        "linkBg": "rgb(28 26 25 / 0.45)",
        "pickReason": "친구 사이의 서툰 마음과 서운함이 떠오를 때 천천히 보기 좋은 영화예요.",
        "skipReason": "좋은 영화지만 2시간 34분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "오랜 친구들은 해마다 프랑스 남부에 있는 맥스의 별장에 모여 바다와 식탁을 함께하며 일상에서 벗어난 시간을 즐겨왔다. 그러나 휴가를 앞두고 친구 루도가 파리에서 교통사고를 당해 위독해지면서, 늘 당연했던 여행 계획에 무거운 그림자가 드리운다.",
        "rating": {
          "votes": "1.7천",
          "score": "7.1"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "426166",
        "titleKo": "형",
        "year": "2016",
        "genre": "드라마",
        "runtime": 110,
        "lines": [
          "가족 갈등으로 마음이 복잡할",
          "때 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3cumlfgwUWdbxke9s19bqWEDYcs.jpg",
        "tint": "80 72 72",
        "linkBg": "rgb(28 25 25 / 0.45)",
        "pickReason": "가족 갈등으로 마음이 복잡할 때 어울리는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "유도 국가대표 두영은 경기 중 사고로 시력을 잃고, 한순간에 달라진 생활을 감당하지 못한 채 집 안에 틀어박힌다. 교도소에 있던 형 두식은 동생의 소식을 듣자 보호자가 필요하다는 사정을 이용해 가석방을 얻어 낼 궁리를 한다.",
        "rating": {
          "votes": "129",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "72570",
        "titleKo": "서약",
        "year": "2012",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "기억이 사라진 사랑을 다시",
          "되짚는 마음에 공감돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rjHc33xVVEgpbPg6vDjGcZfQSNv.jpg",
        "tint": "65 68 80",
        "linkBg": "rgb(23 24 28 / 0.45)",
        "pickReason": "기억이 사라진 사랑을 다시 되짚는 마음에 공감돼요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "서로를 사랑하며 결혼생활을 이어 가던 페이지와 레오는 뜻밖의 교통사고를 당하고, 페이지는 오랜 의식 불명 끝에 눈을 뜬다. 아내가 깨어났다는 기쁨도 잠시, 레오는 그녀가 자신과 함께 보낸 시간은 물론 결혼했다는 사실조차 기억하지 못한다는 것을 알게 된다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.2"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "364111",
        "titleKo": "마음이 외치고 싶어해",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 119,
        "lines": [
          "말의 무게와 외로움이 마음",
          "깊이 와닿는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dUCRlfx59okSkjlczl3ajtzTEkS.jpg",
        "tint": "80 78 73",
        "linkBg": "rgb(28 27 26 / 0.45)",
        "pickReason": "말의 무게와 외로움이 마음 깊이 와닿는 영화예요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "말 하기를 좋아하는 활발한 소녀 ‘준’. 어느 날 무심코 내뱉은 한 마디로 인해 가족이 뿔뿔이 흩어지게 되고, 슬픔에 빠진 소녀 앞에 나타난 ‘달걀요정’은 두 번 다시 남에게 상처 주는 말을 하지 못하도록 ‘준’의 입을 봉인해 버린다.",
        "rating": {
          "votes": "444",
          "score": "7.6"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "438623",
        "titleKo": "그것만이 내 세상",
        "year": "2018",
        "genre": "드라마",
        "runtime": 120,
        "lines": [
          "가족 사이 서먹하고 복잡한 마음일",
          "때 따뜻하게 볼 수 있는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ccXa1b6V1VzgGSqnRJDDf575S0l.jpg",
        "tint": "80 73 61",
        "linkBg": "rgb(28 26 21 / 0.45)",
        "pickReason": "가족 사이 서먹하고 복잡한 마음일 때 따뜻하게 볼 수 있는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "한때는 WBC 웰터급 동양 챔피언이었지만 지금은 오갈 데 없어진 한물간 전직 복서 조하. 우연히 17년 만에 헤어진 엄마 인숙과 재회하고, 숙식을 해결하기 위해 따라간 집에서 듣지도 보지도 못했던 뜻밖의 동생 진태와 마주한다.",
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "384748",
        "titleKo": "우리들",
        "year": "2016",
        "genre": "드라마",
        "runtime": 94,
        "lines": [
          "외롭고 친구 관계에 상처받은 이들에게",
          "조용한 공감을 건네는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/7yrq2FT4Vm4AtH7KFHeJrZp7Hes.jpg",
        "tint": "80 60 35",
        "linkBg": "rgb(28 21 12 / 0.45)",
        "pickReason": "외롭고 친구 관계에 상처받은 이들에게 조용한 공감을 건네는 영화예요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "언제나 혼자인 외톨이 선은 모두가 떠나고 홀로 교실에 남아있던 방학식 날, 전학생 지아를 만난다. 서로의 비밀을 나누며 순식간에 세상 누구보다 친한 사이가 된 선과 지아는 생애 가장 반짝이는 여름을 보내는데,개학 후 학교에서 만난 지아는 어쩐 일인지 선에게 차가운 얼굴…",
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "1064486",
        "titleKo": "달팽이의 회고록",
        "year": "2024",
        "genre": "애니메이션",
        "runtime": 94,
        "lines": [
          "달팽이의 회고록은 외로운 마음에",
          "다정하게 스며드는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3KcdpigleJPQu1Z0Y0RlspayHlQ.jpg",
        "tint": "77 47 32",
        "linkBg": "rgb(27 16 11 / 0.45)",
        "pickReason": "달팽이의 회고록은 외로운 마음에 다정하게 스며드는 애니메이션이에요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "'그레이스'는 자신의 달팽이, '실비아'에게 살아온 이야기를 시작한다. 잦은 병치레, 수면무호흡증으로 언제 위험해질지 모르는 알코올 중독자 아빠, 또래 친구들의 괴롭힘… 씁쓸한 유년 시절 유일한 빛이자 영웅이 되어준 건 쌍둥이 '길버트'이다.",
        "rating": {
          "votes": "859",
          "score": "8.1"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "471335",
        "titleKo": "치즈인더트랩",
        "year": "2018",
        "genre": "로맨스",
        "runtime": 116,
        "lines": [
          "완벽한 상대의 낯선 면이 신경",
          "쓰일 때 보기 좋은 심리 관계극."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/cRKHelmLoTpYSERZWaE3fITaixg.jpg",
        "tint": "80 68 70",
        "linkBg": "rgb(28 24 25 / 0.45)",
        "pickReason": "완벽한 상대의 낯선 면이 신경 쓰일 때 보기 좋은 심리 관계극.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "등록금과 생활비를 벌기 위해 아르바이트와 수업을 오가는 대학생 홍설은 남들처럼 평범하게 학교를 다니고 싶다. 집안도 외모도 성적도 흠잡을 데 없는 선배 유정은 누구에게나 친절하지만, 홍설은 그의 부드러운 태도에서 설명하기 어려운 서늘함을 느낀다.",
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "435707",
        "titleKo": "피부",
        "year": "2017",
        "genre": "드라마",
        "runtime": 78,
        "lines": [
          "다른 몸 때문에 움츠러든 마음에",
          "다정한 위로를 건네는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bA66jSLXsKXsMu1K0LylDWKxkNf.jpg",
        "tint": "80 67 69",
        "linkBg": "rgb(28 23 24 / 0.45)",
        "pickReason": "다른 몸 때문에 움츠러든 마음에 다정한 위로를 건네는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "분홍과 보랏빛 공간 속에서 사만다와 라우라, 아나는 남들과 다른 신체를 지녔다는 이유로 세상의 시선을 피해 살아간다. 얼굴이나 감각의 차이는 누군가에게 구경거리가 되고, 누군가에게는 가까이 다가갈 수 없게 하는 장벽이 된다.",
        "rating": {
          "votes": "590",
          "score": "6.4"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "15080",
        "titleKo": "추억은 방울방울",
        "year": "1991",
        "genre": "애니메이션",
        "runtime": 119,
        "lines": [
          "설렘과 어린 시절 추억이",
          "마음을 채우는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/v4bzHTNiujvi2gDLI7oCBfXUVsE.jpg",
        "tint": "78 80 80",
        "linkBg": "rgb(27 28 28 / 0.45)",
        "pickReason": "설렘과 어린 시절 추억이 마음을 채우는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "도쿄에서 태어나고 자란 탓에 농촌에 대한 동경을 가지고 있는 오카지마 타에코는 10일간의 여름 휴가를 이용해 형부의 고향인 야마가타로 여름휴가를 떠난다. 회사원 생활을 그만두고 귀농한 청년 토시오가 그녀를 마중 나간다. 그는 타에코에게 농촌의 모든 것을 가르쳐준다.",
        "rating": {
          "votes": "1.3천",
          "score": "7.4"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "33251",
        "titleKo": "집으로...",
        "year": "2002",
        "genre": "드라마",
        "runtime": 87,
        "lines": [
          "정이 그리운 마음에",
          "따뜻함을 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/f7TPMxtqTwVGzFkaaXCYdi0K6u.jpg",
        "tint": "80 65 53",
        "linkBg": "rgb(28 23 19 / 0.45)",
        "pickReason": "정이 그리운 마음에 따뜻함을 주는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "기차를 타고, 버스를 타고, 먼지 풀풀 날리는 시골길을 한참 걸어, 엄마와 7살 상우가 할머니의 집으로 가고 있다. 형편이 어려워진 상우 엄마는 잠시 상우를 외할머니 댁에 맡기기로 한다.",
        "rating": {
          "votes": "242",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      }
    ]
  ],
  "sad/shift": [
    [
      {
        "id": "49051",
        "titleKo": "호빗: 뜻밖의 여정",
        "year": "2012",
        "genre": "모험",
        "runtime": 169,
        "lines": [
          "설렘이 필요한 마음에",
          "어울리는 모험 판타지예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/vtsequVUU3W2NVfWObXkq31VIgN.jpg",
        "tint": "34 26 20",
        "linkBg": "rgb(12 9 7 / 0.45)",
        "pickReason": "설렘이 필요한 마음에 어울리는 모험 판타지예요.",
        "skipReason": "좋은 영화지만 2시간 49분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "호빗족 빌보 배긴스는 어느 날 찾아온 회색의 마법사 간달프로부터 뜻밖의 제안을 받는다. 오래 전 난쟁이족의 영토였지만 무시무시한 용 스마우그에게 빼앗겨 지금은 황무지로 변한 동쪽의 외로운 산 에레보르 왕국을 되찾기 위해 함께 떠나자는 것.",
        "rating": {
          "votes": "2.0만",
          "score": "7.4"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "309809",
        "titleKo": "어린왕자",
        "year": "2015",
        "genre": "모험",
        "runtime": 106,
        "lines": [
          "시간표 밖에서 만난,",
          "마음으로 보는 세상."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dQ9Uz6ZFCQJ32BXonkVu0UUgRDR.jpg",
        "tint": "80 50 19",
        "linkBg": "rgb(28 18 7 / 0.45)",
        "pickReason": "시간표 밖에서 만난, 마음으로 보는 세상.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "명문학교 입학을 준비하는 소녀의 여름방학은 엄마가 짜놓은 촘촘한 계획표에 따라 한 치의 틈도 없이 흘러간다. 친구를 사귀거나 마음껏 놀 시간도 없던 소녀는 옆집의 괴짜 조종사 할아버지와 뜻밖의 우정을 나누게 된다.",
        "rating": {
          "votes": "3.1천",
          "score": "7.6"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "59436",
        "titleKo": "미드나잇 인 파리",
        "year": "2011",
        "genre": "판타지",
        "runtime": 94,
        "lines": [
          "파리의 밤과 예술가들의 낭만을",
          "담은 꿈같은 시간 여행 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/hKDpuZIeAjgc26DRIVEcyqyJpmM.jpg",
        "tint": "37 64 80",
        "linkBg": "rgb(13 22 28 / 0.45)",
        "pickReason": "파리의 밤과 예술가들의 낭만을 담은 꿈같은 시간 여행 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "약혼녀 이네즈와 파리로 여행 온 소설가 길. 파리의 화려함을 즐기고 싶어하는 이네즈와 달리 그곳의 낭만을 좋아하는 길은 홀로 파리의 밤거리를 산책하게 된다.",
        "rating": {
          "votes": "8.0천",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "775",
        "titleKo": "달세계 여행",
        "year": "1902",
        "genre": "모험",
        "runtime": 14,
        "lines": [
          "기발하고 유쾌한 달",
          "모험이 당기는 밤이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3jD6TlobtVWK5jDUCyPGy6nEzm4.jpg",
        "tint": "44 46 44",
        "linkBg": "rgb(15 16 15 / 0.45)",
        "pickReason": "기발하고 유쾌한 달 모험이 당기는 밤이에요.",
        "skipReason": "지금은 볼 수 있는 곳을 찾지 못해서 뺐어요.",
        "overview": "남북전쟁이 끝난 후 남아도는 대포를 처리하는 방법을 연구하다가 큰 대포를 만들어 안에다가 사람을 태운 우주선을 집어 넣고 달로 쏘아 올리기로 결정한다. 사람들에게 환송을 받으며 천문학자를 태운 로켓이 대포로 발사되고 곧 로켓은 달에 착륙한다.",
        "rating": {
          "votes": "2.1천",
          "score": "7.9"
        },
        "otts": []
      },
      {
        "id": "2897",
        "titleKo": "80일간의 세계일주",
        "year": "1956",
        "genre": "모험",
        "runtime": 182,
        "lines": [
          "가볍게 떠나고 싶을 때 어울리는",
          "유쾌한 세계일주 모험이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kk6Rrwh0toMz9tjuUHdS4O3v2Rk.jpg",
        "tint": "80 77 74",
        "linkBg": "rgb(28 27 26 / 0.45)",
        "pickReason": "가볍게 떠나고 싶을 때 어울리는 유쾌한 세계일주 모험이에요.",
        "skipReason": "좋은 영화지만 3시간 2분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "영국 빅토리아 여왕 시기, 모험을 즐기며 꼼꼼하고 감정을 잘 드러내지 않는 성격의 거부 필리스 포그(데이빗 니븐)는 자기가 속한 클럽의 친구들과 내기를 한다. 80일 동안에 지구를 한 바퀴 돌 수 있느냐는 논쟁을 벌인 끝에 그의 전 재산 2만 파운드를 건 것이다.",
        "rating": {
          "votes": "615",
          "score": "6.7"
        },
        "otts": []
      }
    ],
    [
      {
        "id": "451048",
        "titleKo": "정글 크루즈",
        "year": "2021",
        "genre": "판타지",
        "runtime": 127,
        "lines": [
          "설렘이 필요한 날 유쾌한 모험과 로맨스를",
          "즐기고 싶을 때 어울리는 영화."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dhzaUc8AFg5v8nbCfHHto2vqGHU.jpg",
        "tint": "52 58 55",
        "linkBg": "rgb(18 20 19 / 0.45)",
        "pickReason": "설렘이 필요한 날 유쾌한 모험과 로맨스를 즐기고 싶을 때 어울리는 영화.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "미지의 세계 아마존에서 관광객들에게 최고의 스릴을 선사하는 재치 넘치는 크루즈 선장 프랭크. 고대 아마존의 전설을 쫓아 영국에서 온 식물 탐험가 릴리 박사가 의학의 미래를 바꿀 치유의 나무를 찾는 여정에 함께 할 것을 제안하면서, 순탄치 않은 모험을 시작하게 된다.",
        "rating": {
          "votes": "6.4천",
          "score": "7.3"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "7453",
        "titleKo": "은하수를 여행하는 히치하이커를 위한 안내서",
        "year": "2005",
        "genre": "모험",
        "runtime": 109,
        "lines": [
          "뜻밖의 황당함과 우주의 수수께끼가",
          "당길 때 가볍게 떠나봐요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/e0UnZeRjzOzc3i4XhJ3K2JLWcxJ.jpg",
        "tint": "42 70 80",
        "linkBg": "rgb(15 25 28 / 0.45)",
        "pickReason": "뜻밖의 황당함과 우주의 수수께끼가 당길 때 가볍게 떠나봐요.",
        "skipReason": "지금은 볼 수 있는 곳을 찾지 못해서 뺐어요.",
        "overview": "은하계 초공간 개발위원회 소속 우주인들은 초공간 이동용 우회 고속도로의 건설을 위해 도로부지에 위치한 지구의 철거를 결심한다.",
        "rating": {
          "votes": "4.4천",
          "score": "6.7"
        },
        "otts": []
      },
      {
        "id": "2493",
        "titleKo": "프린세스 브라이드",
        "year": "1987",
        "genre": "판타지",
        "runtime": 98,
        "lines": [
          "공주가 될 소녀를 따라 검객과",
          "거인과 사랑이 달린다."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/a0N2wr3rmnoeeDjErvqcxPvTs1L.jpg",
        "tint": "80 58 57",
        "linkBg": "rgb(28 20 20 / 0.45)",
        "pickReason": "공주가 될 소녀를 따라 검객과 거인과 사랑이 달린다.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "몸이 아파 누워 있는 손자에게 할아버지가 책을 펼치자, 플로린 왕국의 농장에 사는 버터컵과 일꾼 웨슬리의 사랑이 시작된다. 결혼할 돈을 벌러 바다로 떠난 웨슬리가 해적에게 목숨을 잃었다는 소식이 전해지고, 버터컵은 슬픔을 품은 채 왕자의 약혼녀가 된다.",
        "rating": {
          "votes": "5.4천",
          "score": "7.7"
        },
        "otts": []
      },
      {
        "id": "228161",
        "titleKo": "홈",
        "year": "2015",
        "genre": "판타지",
        "runtime": 94,
        "lines": [
          "다른 존재와 친해지는 따뜻한",
          "우정이 그리운 날 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/au1Pw7qjqCMTVZDIRg0KhrUK1Yh.jpg",
        "tint": "80 64 62",
        "linkBg": "rgb(28 22 22 / 0.45)",
        "pickReason": "다른 존재와 친해지는 따뜻한 우정이 그리운 날 어울려요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "떴다 하면 대형사건인 우주 최강의 사고뭉치 ‘오’. 부브 종족이 지구로 이사 온 첫 날, 사소한 실수로 모두를 위험에 빠트린 오는 쫓기는 신세가 되고 만다.",
        "rating": {
          "votes": "4.4천",
          "score": "6.8"
        },
        "otts": []
      },
      {
        "id": "1368337",
        "titleKo": "오디세이",
        "year": "2026",
        "genre": "모험",
        "runtime": 173,
        "lines": [
          "긴 여정 끝 집으로 향하는 마음과 모험을",
          "함께 느끼고 싶을 때 잘 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/8ze9OcVuFiy94s6FFPvsn4oC2e1.jpg",
        "tint": "63 35 25",
        "linkBg": "rgb(22 12 9 / 0.45)",
        "pickReason": "긴 여정 끝 집으로 향하는 마음과 모험을 함께 느끼고 싶을 때 잘 어울려요.",
        "skipReason": "좋은 영화지만 2시간 53분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "10년간 이어진 트로이 전쟁을 승리로 이끈 영웅 '오디세우스'는 왕의 부재를 틈타 침탈과 권력 다툼이 벌어진 왕국에서 그를 기다리고 있는 아내 '페넬로페'와 아들 '텔레마코스'에게 돌아가기 위한 여정에 나선다.",
        "rating": {
          "votes": "4.7천",
          "score": "8.0"
        },
        "otts": []
      }
    ]
  ],
  "sad/stay": [
    [
      {
        "id": "4922",
        "titleKo": "벤자민 버튼의 시간은 거꾸로 간다",
        "year": "2008",
        "genre": "드라마",
        "runtime": 166,
        "lines": [
          "그의 시간은",
          "거꾸로 간다."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/9QxP0nzAyPQfqJIB0xcvglND5UL.jpg",
        "tint": "57 43 32",
        "linkBg": "rgb(20 15 11 / 0.45)",
        "pickReason": "그의 시간은 거꾸로 간다.",
        "skipReason": "좋은 영화지만 2시간 46분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "1차 세계 대전 말 뉴올리언즈. 80세의 외모를 가진 아기 벤자민 버튼이 태어난다. 사랑하는 아내가 벤자민을 낳다 세상을 떠난 것에 대한 분노와 아이의 평범하지 않은 외모에 경악한 벤자민의 아버지는 분노를 참지 못하고 그를 놀란 하우스 양로원 현관 앞에 버린다.",
        "rating": {
          "votes": "1.4만",
          "score": "7.6"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "1587",
        "titleKo": "길버트 그레이프",
        "year": "1993",
        "genre": "로맨스",
        "runtime": 118,
        "lines": [
          "가족을 돌보느라 지친",
          "마음이 쉬어가는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/iKyOkIMkgcBFdPas2ArQJHiTW1n.jpg",
        "tint": "80 76 65",
        "linkBg": "rgb(28 27 23 / 0.45)",
        "pickReason": "가족을 돌보느라 지친 마음이 쉬어가는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "아이오와의 작은 마을에서 식료품점 직원으로 일하는 길버트는 아버지가 세상을 떠난 뒤 가족의 생계를 책임져 왔다. 집 밖에 거의 나가지 않는 어머니와 누이들, 늘 돌봄이 필요한 동생 어니를 챙기다 보면 자신의 미래를 생각할 틈도 없다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.7"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "76",
        "titleKo": "비포 선라이즈",
        "year": "1995",
        "genre": "드라마",
        "runtime": 101,
        "lines": [
          "설렘이 필요한 밤에",
          "떠올리게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/o7mLGNdzY1z6w2bQv0NJNOoVKks.jpg",
        "tint": "80 58 51",
        "linkBg": "rgb(28 20 18 / 0.45)",
        "pickReason": "설렘이 필요한 밤에 떠올리게 되는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "프랑스 파리의 소르본느 대학생인 셀린느는 헝가리 부다페스트에 사는 할머니를 만나고, 가을 학기 개강에 맞춰 파리로 돌아가는 길이다.",
        "rating": {
          "votes": "5.0천",
          "score": "8.0"
        },
        "otts": [
          "wavve"
        ]
      },
      {
        "id": "1466115",
        "titleKo": "오늘 밤, 세계에서 이 사랑이 사라진다 해도",
        "year": "2025",
        "genre": "로맨스",
        "runtime": 106,
        "lines": [
          "매일 기억이 사라지는 사랑이",
          "안타까울 때 떠올릴 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bMA6E5cu1QUMehjBZOjWjqQjhey.jpg",
        "tint": "80 66 49",
        "linkBg": "rgb(28 23 17 / 0.45)",
        "pickReason": "매일 기억이 사라지는 사랑이 안타까울 때 떠올릴 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "하루가 지나면 모든 기억이 사라지는 특별한 여고생. 그녀 앞에 조용하고 다정한 같은 반 남학생이 나타난다. 매일이 첫날처럼 새로운 그들의 사랑은 과연 피어날 수 있을까?",
        "rating": {
          "votes": "246",
          "score": "8.5"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "385261",
        "titleKo": "해어화",
        "year": "2016",
        "genre": "로맨스",
        "runtime": 120,
        "lines": [
          "복잡한 마음으로 꿈과 우정을",
          "돌아볼 때 잔잔한 위로가 돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/1izyxWMp1vDdLCI4bEMqPZgXA1p.jpg",
        "tint": "80 62 67",
        "linkBg": "rgb(28 22 23 / 0.45)",
        "pickReason": "복잡한 마음으로 꿈과 우정을 돌아볼 때 잔잔한 위로가 돼요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "1943년 경성의 권번에서 자란 소율과 연희는 서로의 재능을 아끼고 의지하는 둘도 없는 친구다. 전통 가곡에 뛰어난 소율은 사랑하는 작곡가 윤우의 노래를 부르며 더 넓은 무대에 서고 싶은 꿈을 품는다.",
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "382217",
        "titleKo": "가려진 시간",
        "year": "2016",
        "genre": "판타지",
        "runtime": 129,
        "lines": [
          "슬픔과 외로움을 천천히 안아 주고",
          "싶을 때 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/exZ5ZdhaRGWA34tK8KyeMvr8k6o.jpg",
        "tint": "80 54 42",
        "linkBg": "rgb(28 19 15 / 0.45)",
        "pickReason": "슬픔과 외로움을 천천히 안아 주고 싶을 때 어울리는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "엄마를 잃은 뒤 새아빠를 따라 외딴섬 화노도로 이사 온 소녀 수린은 누구와도 어울리지 못한 채 자신만의 공상 속에서 지낸다. 그런 수린에게 같은 반 소년 성민이 먼저 다가오고, 두 아이는 둘만의 암호와 둘만의 비밀 장소에서 둘만 아는 추억을 쌓아 간다.",
        "rating": {
          "votes": "192",
          "score": "7.2"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "313369",
        "titleKo": "라라랜드",
        "year": "2016",
        "genre": "코미디",
        "runtime": 127,
        "lines": [
          "꿈과 사랑을 좇는 마음의 설렘과",
          "아쉬움을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ad9ndytwOckyShSc0A6tx1rZRkW.jpg",
        "tint": "55 54 80",
        "linkBg": "rgb(19 19 28 / 0.45)",
        "pickReason": "꿈과 사랑을 좇는 마음의 설렘과 아쉬움을 담은 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "차들로 빽빽이 들어찬 LA의 고속도로. 거북이 걸음이던 도로가 뚫리기 시작하지만 미아 지금 손에 든 연기 오디션 대본을 놓지 못한다. 세바스찬은 경적을 누르며 미아를 노려보고는 사라진다. 악연의 시작.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "237791",
        "titleKo": "그의 시선",
        "year": "2014",
        "genre": "드라마",
        "runtime": 96,
        "lines": [
          "자유와 사랑을 향한 마음이",
          "따뜻해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/mMSZyYMy1jMeeCWcD44RBJZAe2k.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "자유와 사랑을 향한 마음이 따뜻해지는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "시각 장애를 가진 레오나르도(레오)는 자신을 향한 엄마의 지나친 관심과 보호에서 벗어나 독립적인 삶을 살기위해 노력하는 10대 소년이다.",
        "rating": {
          "votes": "1.0천",
          "score": "7.9"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "10326",
        "titleKo": "사랑 이야기",
        "year": "1992",
        "genre": "모험",
        "runtime": 102,
        "lines": [
          "모험",
          "영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/eKbD77BEhhBmFD7ZE9VTi9o8r2K.jpg",
        "tint": "80 75 75",
        "linkBg": "rgb(28 26 26 / 0.45)",
        "pickReason": "모험 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "1939년, 공군의 테스트 파일럿트 대니얼 맥코믹은 세상에 부러울게 거의 없었다. 그에게는 최신형 폭격기 B-25가 있었고, 둘도 없는 친구인 핀리가 있었으며, 어릴 때부터 사귀어온 사랑하는 애인 헬렌도 있었다.",
        "rating": {
          "votes": "1.0천",
          "score": "6.5"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "1064486",
        "titleKo": "달팽이의 회고록",
        "year": "2024",
        "genre": "애니메이션",
        "runtime": 94,
        "lines": [
          "달팽이의 회고록은 외로운 마음에",
          "다정하게 스며드는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3KcdpigleJPQu1Z0Y0RlspayHlQ.jpg",
        "tint": "77 47 32",
        "linkBg": "rgb(27 16 11 / 0.45)",
        "pickReason": "달팽이의 회고록은 외로운 마음에 다정하게 스며드는 애니메이션이에요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "'그레이스'는 자신의 달팽이, '실비아'에게 살아온 이야기를 시작한다. 잦은 병치레, 수면무호흡증으로 언제 위험해질지 모르는 알코올 중독자 아빠, 또래 친구들의 괴롭힘… 씁쓸한 유년 시절 유일한 빛이자 영웅이 되어준 건 쌍둥이 '길버트'이다.",
        "rating": {
          "votes": "859",
          "score": "8.1"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "162",
        "titleKo": "가위손",
        "year": "1990",
        "genre": "판타지",
        "runtime": 105,
        "lines": [
          "세상에 섞이지 못해 외로울 때",
          "조용히 와닿는 애틋한 이야기예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ePuSSqXxLuOR7cQz70QsGlx3wsy.jpg",
        "tint": "74 77 80",
        "linkBg": "rgb(26 27 28 / 0.45)",
        "pickReason": "세상에 섞이지 못해 외로울 때 조용히 와닿는 애틋한 이야기예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "한 발명가가 만든 인조인간인 에드워드는, 발명가의 갑작스런 죽음으로 가위가 달린 손을 가진 채 미완성으로 남아 있다. 화장품 외판원 펙은 마을 언덕 외딴 성에서 상처투성이 창백한 얼굴과 날카로운 가위손 때문에 외롭게 살고 있는 에드워드를 만나 자신의 집으로 데려온다.",
        "rating": {
          "votes": "1.4만",
          "score": "7.7"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "430214",
        "titleKo": "밤은 짧아 걸어 아가씨야",
        "year": "2017",
        "genre": "코미디",
        "runtime": 93,
        "lines": [
          "설렘이 필요할 때 즐기기",
          "좋은 판타지 로맨스예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i1iNwBM9DrwhGsK95R7WvmLKpOU.jpg",
        "tint": "80 63 62",
        "linkBg": "rgb(28 22 22 / 0.45)",
        "pickReason": "설렘이 필요할 때 즐기기 좋은 판타지 로맨스예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "\"아, 선배! 또 만났네요.\" \"어쩌다 지나가는 길이었어.\" 천진난만한 검은 머리 아가씨를 남몰래 좋아하는 선배는 오늘도 그녀의 관심을 받기 위해 우연을 가장한 *최대한 그녀의 눈앞에서 알짱거리기, 일명 최눈알 작전을 이어간다.",
        "rating": {
          "votes": "268",
          "score": "7.4"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "11104",
        "titleKo": "중경삼림",
        "year": "1994",
        "genre": "드라마",
        "runtime": 102,
        "lines": [
          "이별 후 외롭고 허전할 때",
          "조용히 곁에 두기 좋은 영화."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/pT12E2OfHSSRTCASe2gkJfrBUAE.jpg",
        "tint": "80 64 42",
        "linkBg": "rgb(28 22 15 / 0.45)",
        "pickReason": "이별 후 외롭고 허전할 때 조용히 곁에 두기 좋은 영화.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "경찰 223은 헤어진 옛 애인을 기다리며, 1달 동안 그녀에게서 연락이 오지 않으면 그녀를 잊기로 마음먹는다. 같은 시간, 마약 딜러는 자신을 배신한 마약 중개인을 제거한 뒤 술집을 찾고 그곳에서 경찰 223은 술집으로 처음 들어오는 여자를 사랑하겠노라 마음먹는다.",
        "rating": {
          "votes": "2.3천",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "disney",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "483297",
        "titleKo": "소공녀",
        "year": "2018",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "집과 일, 사랑 사이 흔들리는 마음에",
          "잔잔한 온기를 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/wOHA475h4iV1dXgDhoYHXdcnSSo.jpg",
        "tint": "80 44 57",
        "linkBg": "rgb(28 15 20 / 0.45)",
        "pickReason": "집과 일, 사랑 사이 흔들리는 마음에 잔잔한 온기를 주는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "하루 한 잔의 위스키와 한 모금의 담배 그리고 사랑하는 남자친구만 있다면 더 바라는 것이 없는 3년 차 프로 가사도우미 미소. 새해가 되자 집세도 오르고 담배와 위스키 가격마저 올랐지만 일당은 여전히 그대로다.",
        "rating": {
          "votes": "116",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      }
    ]
  ],
  "tired/rest": [
    [
      {
        "id": "448491",
        "titleKo": "리틀 포레스트",
        "year": "2018",
        "genre": "드라마",
        "runtime": 103,
        "lines": [
          "마음이 바쁘고 복잡할 때 천천히",
          "쉬어가기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/adoiOpcuBUKeEqfzLqY47VBZN86.jpg",
        "tint": "80 76 71",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "마음이 바쁘고 복잡할 때 천천히 쉬어가기 좋은 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "서울에서 임용고시를 준비하던 혜원은 어느 겨울, 문득 짐을 챙겨 고향 미성리로 향한다. 집에 도착한 그녀가 가장 먼저 한 일은 꽝꽝 언 땅에 묻힌 배추를 꺼내 얼큰한 배춧국을 끓여먹는 것. 그날부터 혜원의 자급자족 농촌 라이프가 시작된다.",
        "rating": {
          "votes": "190",
          "score": "7.6"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "294682",
        "titleKo": "리틀 포레스트: 여름과 가을",
        "year": "2014",
        "genre": "드라마",
        "runtime": 111,
        "lines": [
          "지친 마음에 제철 음식과 자연으로",
          "위로받고 싶을 때 잘 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/mtejz9LQxbUpyBNYhod00Isik1v.jpg",
        "tint": "80 72 44",
        "linkBg": "rgb(28 25 15 / 0.45)",
        "pickReason": "지친 마음에 제철 음식과 자연으로 위로받고 싶을 때 잘 어울려요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "도시에서 생활하다 쫓기듯 고향인 코모리로 돌아온 이치코. 시내로 나가려면 한시간 이상이 걸리는 작은 숲 속 같은 그 곳에서 자급자족하며 농촌 생활을 시작한다.",
        "rating": {
          "votes": "126",
          "score": "7.8"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "615643",
        "titleKo": "미나리",
        "year": "2020",
        "genre": "드라마",
        "runtime": 115,
        "lines": [
          "낯설고 지친 마음에 다정함과",
          "희망을 건네는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/yASG4vTcbjQv88ulrv2vIA6s8gg.jpg",
        "tint": "80 75 47",
        "linkBg": "rgb(28 26 16 / 0.45)",
        "pickReason": "낯설고 지친 마음에 다정함과 희망을 건네는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "낯선 미국에서 병아리를 감별하며 생계를 이어가던 제이콥과 모니카. 딸 앤과 아들 데이빗에게 아버지로서 뭔가 해내는 모습을 보여주고 싶은 제이콥은 아칸소로 이주해 자신의 농장을 가꾼다.",
        "rating": {
          "votes": "2.1천",
          "score": "7.3"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "313369",
        "titleKo": "라라랜드",
        "year": "2016",
        "genre": "코미디",
        "runtime": 127,
        "lines": [
          "꿈과 사랑을 좇는 마음의 설렘과",
          "아쉬움을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ad9ndytwOckyShSc0A6tx1rZRkW.jpg",
        "tint": "55 54 80",
        "linkBg": "rgb(19 19 28 / 0.45)",
        "pickReason": "꿈과 사랑을 좇는 마음의 설렘과 아쉬움을 담은 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "차들로 빽빽이 들어찬 LA의 고속도로. 거북이 걸음이던 도로가 뚫리기 시작하지만 미아 지금 손에 든 연기 오디션 대본을 놓지 못한다. 세바스찬은 경적을 누르며 미아를 노려보고는 사라진다. 악연의 시작.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "41091",
        "titleKo": "...ing",
        "year": "2003",
        "genre": "드라마",
        "runtime": 110,
        "lines": [
          "운명적 사랑을 기다리며 외로운 일상을",
          "견디는 마음이 공감되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/uExMssCBHgKNsi8ZzEGFTZiI4o5.jpg",
        "tint": "80 79 79",
        "linkBg": "rgb(28 28 28 / 0.45)",
        "pickReason": "운명적 사랑을 기다리며 외로운 일상을 견디는 마음이 공감되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "평범한 고등학생 민아. 자신이 보기에도 유난히 철이 없어 보이는 엄마와 단 둘이 살고 있는 민아는 그러나, 내성적인 성격탓에 변변한 친구하나 없는 학교생활이 재미 없기만 하다.",
        "otts": [
          "wavve",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "111969",
        "titleKo": "스턱 인 러브",
        "year": "2013",
        "genre": "드라마",
        "runtime": 97,
        "lines": [
          "사랑과 가족 사이의 서툰 마음을",
          "토닥이고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bJzALRv5Kt2EP7dtLRViiILL0Pn.jpg",
        "tint": "80 34 32",
        "linkBg": "rgb(28 12 11 / 0.45)",
        "pickReason": "사랑과 가족 사이의 서툰 마음을 토닥이고 싶을 때 어울려요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "유명 작가 ‘윌리엄’(그렉 키니어)은 전 부인 ‘에리카’(제니퍼 코넬리)와의 이혼 후에도 그녀를 포기하지 못하고, 다른 사람과 새롭게 시작한 그녀의 집에 찾아가 먼발치에서 훔쳐본다.",
        "rating": {
          "votes": "2.1천",
          "score": "7.4"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "2062",
        "titleKo": "라따뚜이",
        "year": "2007",
        "genre": "애니메이션",
        "runtime": 115,
        "lines": [
          "요리와 꿈이 주는 즐거움을",
          "떠올리게 하는 작품이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zFah4LNeWw68y7RRGi20CQlGByY.jpg",
        "tint": "80 78 79",
        "linkBg": "rgb(28 27 28 / 0.45)",
        "pickReason": "요리와 꿈이 주는 즐거움을 떠올리게 하는 작품이에요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "절대미각, 빠른 손놀림, 끓어 넘치는 열정의 소유자 레미. 프랑스 최고의 요리사를 꿈꾸는 그에게 단 한가지 약점이 있었으니, 바로 주방 퇴치대상 1호인 생쥐라는 것. 어느 날 하수구에서 길을 잃은 레미는 파리의 별 다섯개짜리 최고급 레스토랑에 떨어진다.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "420814",
        "titleKo": "곰돌이 푸 다시 만나 행복해",
        "year": "2018",
        "genre": "모험",
        "runtime": 104,
        "lines": [
          "바쁜 일상에 지친 마음을 느긋하게",
          "달래 주는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/aRgqTDrxZtq1YkZx5OUlZiqL3AX.jpg",
        "tint": "80 75 69",
        "linkBg": "rgb(28 26 24 / 0.45)",
        "pickReason": "바쁜 일상에 지친 마음을 느긋하게 달래 주는 따뜻한 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "어린 시절 숲속 친구들과 헤어졌던 크리스토퍼 로빈은 런던에서 직장과 가족을 책임지는 어른이 되었지만, 일에 쫓겨 아내와 딸에게 마음을 쓰지 못한다. 회사에서 큰 폭의 비용 절감안을 요구받은 그는 가족과의 주말 여행마저 포기하고 혼자 남아 해결책을 고민한다.",
        "rating": {
          "votes": "3.0천",
          "score": "7.3"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "364689",
        "titleKo": "페르디난드",
        "year": "2017",
        "genre": "애니메이션",
        "runtime": 108,
        "lines": [
          "따뜻한 꽃향기 같은 마음으로 둘러볼",
          "때 편안함을 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bDlZBCN2lfkWiLZ9qjL8jv5r78e.jpg",
        "tint": "80 16 15",
        "linkBg": "rgb(28 6 5 / 0.45)",
        "pickReason": "따뜻한 꽃향기 같은 마음으로 둘러볼 때 편안함을 주는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "몸집은 거대하지만, 마음은 따뜻한 소블리 페르디난드. 세상에서 가장 좋아하는 것은 아름다운 꽃향기와 사랑스러운 친구 니나. 어느 날 꽃 축제를 구경 간 페르디난드는 벌에 엉덩이를 쏘이고 만다.",
        "rating": {
          "votes": "3.2천",
          "score": "7.2"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "808",
        "titleKo": "슈렉",
        "year": "2001",
        "genre": "애니메이션",
        "runtime": 90,
        "lines": [
          "못생김도 괜찮아, 웃음과",
          "따뜻함이 그리운 날."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/hABnmgdAU3u6Nu61b9GUGaOseVl.jpg",
        "tint": "80 78 71",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "못생김도 괜찮아, 웃음과 따뜻함이 그리운 날.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "성 밖 늪지대에 사는 엄청나게 못생기고 무지무지 큰 괴물 슈렉. 지저분한 진흙으로 샤워를 즐기고 동화책은 화장실 휴지 삼아 쓰는 그는 혼자만의 시간을 즐긴다.",
        "rating": {
          "votes": "2.0만",
          "score": "7.8"
        },
        "otts": [
          "netflix"
        ]
      }
    ],
    [
      {
        "id": "976893",
        "titleKo": "퍼펙트 데이즈",
        "year": "2023",
        "genre": "드라마",
        "runtime": 124,
        "lines": [
          "지친 하루 끝에 작은 기쁨과 차분한",
          "마음이 필요할 때 잘 맞는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/tD5njVBxiDBEPmBiPOSnmP6AmNt.jpg",
        "tint": "66 77 80",
        "linkBg": "rgb(23 27 28 / 0.45)",
        "pickReason": "지친 하루 끝에 작은 기쁨과 차분한 마음이 필요할 때 잘 맞는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "도쿄 시부야의 공공시설 청소부 히라야마는 매일 반복되지만 충만한 일상을 살아간다. 오늘도 그는 카세트 테이프로 올드 팝을 듣고, 필름 카메라로 나무 사이에 비치는 햇살을 찍고, 자전거를 타고 단골 식당에 가서 술 한잔을 마시고, 헌책방에서 산 소설을 읽으며 하루를 마무…",
        "rating": {
          "votes": "2.2천",
          "score": "7.8"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "6878",
        "titleKo": "머나먼 여정",
        "year": "1993",
        "genre": "모험",
        "runtime": 84,
        "lines": [
          "가족과 친구 사이의 따스한 정이",
          "떠오를 때 잘 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/el6dJEpK97OJRQiQhuiSGk2jkV5.jpg",
        "tint": "80 76 62",
        "linkBg": "rgb(28 27 22 / 0.45)",
        "pickReason": "가족과 친구 사이의 따스한 정이 떠오를 때 잘 어울리는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "말썽꾸러기 개 챈스는 나이 든 개 섀도와 고양이 새시와 함께 살지만, 충직한 섀도의 마음을 좀처럼 이해하지 못한다. 주인 가족이 일 때문에 잠시 이사하면서 세 동물을 지인의 농장에 맡기자, 아이들과 떨어진 섀도는 무언가 잘못되었다고 생각한다.",
        "rating": {
          "votes": "1.2천",
          "score": "7.0"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "33251",
        "titleKo": "집으로...",
        "year": "2002",
        "genre": "드라마",
        "runtime": 87,
        "lines": [
          "정이 그리운 마음에",
          "따뜻함을 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/f7TPMxtqTwVGzFkaaXCYdi0K6u.jpg",
        "tint": "80 65 53",
        "linkBg": "rgb(28 23 19 / 0.45)",
        "pickReason": "정이 그리운 마음에 따뜻함을 주는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "기차를 타고, 버스를 타고, 먼지 풀풀 날리는 시골길을 한참 걸어, 엄마와 7살 상우가 할머니의 집으로 가고 있다. 형편이 어려워진 상우 엄마는 잠시 상우를 외할머니 댁에 맡기기로 한다.",
        "rating": {
          "votes": "242",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "862",
        "titleKo": "토이 스토리",
        "year": "1995",
        "genre": "가족",
        "runtime": 81,
        "lines": [
          "우정과 설렘이 그리울 때 마음을",
          "환하게 해 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/iJbm78MxPjLutWUYixbeege8EVe.jpg",
        "tint": "80 76 70",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "우정과 설렘이 그리울 때 마음을 환하게 해 주는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "카우보이 인형 우디는 꼬마 주인인 앤디의 가장 사랑받는 장난감이다. 그러나 어느날 버즈라는 새로운 장난감이 등장한다.",
        "rating": {
          "votes": "2.1만",
          "score": "8.0"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "4523",
        "titleKo": "마법에 걸린 사랑",
        "year": "2007",
        "genre": "코미디",
        "runtime": 107,
        "lines": [
          "동화 같은 로맨스와 노래로 기분",
          "전환하고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/wCd7lm7gKhq1ci0ug3Bw3JUnFNF.jpg",
        "tint": "51 68 80",
        "linkBg": "rgb(18 24 28 / 0.45)",
        "pickReason": "동화 같은 로맨스와 노래로 기분 전환하고 싶을 때 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "인생이 동화 그 자체인 동화속 여자, 지젤. 아름다운 외모, 착한 마음씨, 사랑스런 노래 솜씨, 그리고 동물들과 대화할 수 있는 능력까지 모든 미덕을 갖춘 그녀는 동화 세계인 안달라시아에서 행복하게 살아간다. 유일한 꿈이 있다면 백마 탄 왕자를 만나 결혼하는 것.",
        "rating": {
          "votes": "5.9천",
          "score": "6.9"
        },
        "otts": [
          "disney"
        ]
      }
    ]
  ],
  "tired/energy": [
    [
      {
        "id": "253065",
        "titleKo": "수상한 그녀",
        "year": "2014",
        "genre": "드라마",
        "runtime": 124,
        "lines": [
          "가족과 청춘의 온기가 그리울 때",
          "마음을 환하게 하는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/tmY4b9sO8KDszQCvPKiKYJSNaqe.jpg",
        "tint": "80 69 57",
        "linkBg": "rgb(28 24 20 / 0.45)",
        "pickReason": "가족과 청춘의 온기가 그리울 때 마음을 환하게 하는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "아들 자랑이 유일한 낙인 욕쟁이 칠순 할매 오말순은 어느 날, 가족들이 자신을 요양원으로 독립(?)시키려 한다는 청천벽력 같은 사실을 알게 된다. 뒤숭숭한 마음을 안고 밤길을 방황하던 할매 말순은 오묘한 불빛에 이끌려 ‘청춘 사진관’으로 들어간다.",
        "rating": {
          "votes": "127",
          "score": "7.3"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "1297842",
        "titleKo": "고트: 더 레전드",
        "year": "2026",
        "genre": "애니메이션",
        "runtime": 100,
        "lines": [
          "작은 도전이 통쾌하게",
          "느껴지는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/otP94vckeMXAgQxzhcRkZSeSmYv.jpg",
        "tint": "67 74 80",
        "linkBg": "rgb(23 26 28 / 0.45)",
        "pickReason": "작은 도전이 통쾌하게 느껴지는 애니메이션이에요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "큰 꿈을 품은 작은 염소 윌은 세계에서 가장 빠르고 사나운 동물들이 지배하는 고강도 혼성 풀컨택트 스포츠 ‘로어볼’의 프로 리그에 합류할 단 한 번의 기회를 얻게 된다.",
        "rating": {
          "votes": "1.2천",
          "score": "8.0"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "463257",
        "titleKo": "피넛 버터 팔콘",
        "year": "2019",
        "genre": "모험",
        "runtime": 97,
        "lines": [
          "따뜻한 동행이 그리운 날",
          "마음을 채워 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/qSmSo5WlLrqmChQKaGc7679TAW4.jpg",
        "tint": "74 80 77",
        "linkBg": "rgb(26 28 27 / 0.45)",
        "pickReason": "따뜻한 동행이 그리운 날 마음을 채워 주는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "레슬러가 되고 싶은 잭은 보호소를 탈출해 과거로부터 도망쳐 나온 어부 타일러의 배에 숨어 들게 된다. 예상치 못한 만남이었지만 타일러는 레슬러 ‘피넛 버터 팔콘’이 되고 싶은 잭을 동생처럼 보살피며 레슬링 학교가 있는 ‘에이든’으로 향한다.",
        "rating": {
          "votes": "1.7천",
          "score": "7.4"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "77338",
        "titleKo": "언터처블: 1%의 우정",
        "year": "2011",
        "genre": "드라마",
        "runtime": 112,
        "lines": [
          "삶이 답답할 때 웃음과 정을",
          "건네는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4oOf3pmDD5rMNQGgsf7zMbFKtKC.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "삶이 답답할 때 웃음과 정을 건네는 따뜻한 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "사고로 사지가 마비된 부유한 필립은 자신을 돌볼 사람을 구하던 중, 실업급여에 필요한 서명만 받으러 온 청년 드리스를 만난다. 간병 경험도 면접 예절에도 관심 없는 드리스의 거침없는 태도는 오히려 늘 조심스러운 시선을 받아 온 필립의 호기심을 자극한다.",
        "rating": {
          "votes": "1.9만",
          "score": "8.3"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "10191",
        "titleKo": "드래곤 길들이기",
        "year": "2010",
        "genre": "판타지",
        "runtime": 98,
        "lines": [
          "따뜻한 우정이 그리운",
          "날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5JtTkNwOeztwfCPv965e9bZi6G3.jpg",
        "tint": "23 42 80",
        "linkBg": "rgb(8 15 28 / 0.45)",
        "pickReason": "따뜻한 우정이 그리운 날 어울리는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "바이킹의 세계, 절대 친구가 될 수 없는 둘이 만났다? 용맹한 바이킹과 사나운 드래곤들의 싸움이 끊이지 않는 버크섬. 바이킹 족장의 아들 ‘히컵’은 드래곤 사냥에 소질 없는 마을의 사고뭉치.",
        "rating": {
          "votes": "1.5만",
          "score": "7.9"
        },
        "otts": [
          "netflix"
        ]
      }
    ],
    [
      {
        "id": "9806",
        "titleKo": "인크레더블",
        "year": "2004",
        "genre": "액션",
        "runtime": 115,
        "lines": [
          "무료한 일상에 설렘을 불러오는",
          "가족 모험 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/11Byg6rHkKIvSehlW3R4pcUj8J.jpg",
        "tint": "80 43 38",
        "linkBg": "rgb(28 15 13 / 0.45)",
        "pickReason": "무료한 일상에 설렘을 불러오는 가족 모험 애니메이션이에요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "밥 파는 한때 미스터 인크레더블이라는 이름으로 불리며 보이지 않는 곳에서 악의 무리들을 일망타진하던 슈퍼히어로 가정의 든든한 버팀목이자 정신적 지주인 그는 슈퍼히어로였다가 외압에 의하여 평범한 아버지이자 남편으로 바뀐 자신의 변신을 받아들이기 힘들어한다.",
        "rating": {
          "votes": "2.0만",
          "score": "7.7"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "921",
        "titleKo": "신데렐라 맨",
        "year": "2005",
        "genre": "로맨스",
        "runtime": 144,
        "lines": [
          "마음이 지쳐 있을 때 가족의",
          "사랑으로 따뜻해지는 영화."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/nDR293ikzTSdnnA1anglRRceCOO.jpg",
        "tint": "80 51 31",
        "linkBg": "rgb(28 18 11 / 0.45)",
        "pickReason": "마음이 지쳐 있을 때 가족의 사랑으로 따뜻해지는 영화.",
        "skipReason": "좋은 영화지만 2시간 24분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "미국의 최고 암흑기였던 경제 대공황 시기... 전도유망했던 라이트 헤비급 복서 브래독은 잇단 패배와 부상으로 복싱을 포기하게 되고, 아내와 아이들을 위해 각종 허드렛일을 하며 생계를 꾸려나간다.",
        "rating": {
          "votes": "2.5천",
          "score": "7.6"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "22881",
        "titleKo": "블라인드 사이드",
        "year": "2009",
        "genre": "드라마",
        "runtime": 128,
        "lines": [
          "허전한 마음에 온기를 보태고",
          "싶은 날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fuMFlYb5JTYrG8szAqppQcJ9q4b.jpg",
        "tint": "64 69 44",
        "linkBg": "rgb(22 24 15 / 0.45)",
        "pickReason": "허전한 마음에 온기를 보태고 싶은 날 어울리는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "어린 시절 약물 중독에 걸린 엄마와 강제로 헤어진 후, 여러 가정을 전전하며 커가던 ‘마이클 오어’. 건장한 체격과 남다른 운동 신경을 눈여겨 본 미식축구 코치에 의해 상류 사립학교로 전학하게 되지만 이전 학교에서의 성적 미달로 운동은 시작할 수도 없게 된다.",
        "rating": {
          "votes": "7.1천",
          "score": "7.7"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "371638",
        "titleKo": "디재스터 아티스트",
        "year": "2017",
        "genre": "코미디",
        "runtime": 104,
        "lines": [
          "꿈을 향한 엉뚱한 도전이 웃음과",
          "안타까움을 함께 남기는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2HuLGiyH0TPYxnCvYHAxc8K738o.jpg",
        "tint": "41 45 60",
        "linkBg": "rgb(14 16 21 / 0.45)",
        "pickReason": "꿈을 향한 엉뚱한 도전이 웃음과 안타까움을 함께 남기는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "헐리우드 유명 배우를 꿈꾸지만 소심한 성격으로 무대 위해서 준비한 걸 뽐내지 못하는 배우 지망생 그렉 세스테로 앞에 자신감이 넘치는 배우 지망생 토미 웨소가 나타난다.",
        "rating": {
          "votes": "3.9천",
          "score": "7.1"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "1366",
        "titleKo": "록키",
        "year": "1976",
        "genre": "드라마",
        "runtime": 119,
        "lines": [
          "서툰 마음과 외로움 속에서도",
          "사랑과 용기를 떠올리게 해요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/vpo99XjnIdkM9QDlQRTj5XEuUOH.jpg",
        "tint": "76 76 76",
        "linkBg": "rgb(27 27 27 / 0.45)",
        "pickReason": "서툰 마음과 외로움 속에서도 사랑과 용기를 떠올리게 해요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "이탈리아의 종마라는 별명을 가진 젊은 청년 록키 발보아는 필라델피아 빈민촌에 살면서 4회전 복서를 업으로 삼아 근근히 살아간다.",
        "rating": {
          "votes": "9.1천",
          "score": "7.8"
        },
        "otts": [
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "16996",
        "titleKo": "세븐틴 어게인",
        "year": "2009",
        "genre": "코미디",
        "runtime": 102,
        "lines": [
          "놓친 선택이 아쉬울 때 가볍게",
          "위로가 되는 판타지 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/yEcfFXEWpuXcfsR9nKESVCFneqV.jpg",
        "tint": "80 80 80",
        "linkBg": "rgb(28 28 28 / 0.45)",
        "pickReason": "놓친 선택이 아쉬울 때 가볍게 위로가 되는 판타지 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "고교 농구 스타였던 마이크는 스칼렛과 가정을 꾸리기 위해 유망한 진로를 포기했지만, 중년이 된 지금은 그 선택만 후회한다. 아내는 이혼을 원하고 아이들은 아버지를 멀리하며, 직장에서도 뜻대로 풀리지 않자 그는 친구 네드의 집에 얹혀산다.",
        "rating": {
          "votes": "5.6천",
          "score": "6.3"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "804095",
        "titleKo": "파벨만스",
        "year": "2022",
        "genre": "드라마",
        "runtime": 151,
        "lines": [
          "가족의 틈과 영화에 대한 사랑이 함께",
          "떠오를 때 곱씹게 되는 이야기예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zcpxI4YYFXd2aS1wffa5usKFFbq.jpg",
        "tint": "67 59 52",
        "linkBg": "rgb(23 21 18 / 0.45)",
        "pickReason": "가족의 틈과 영화에 대한 사랑이 함께 떠오를 때 곱씹게 되는 이야기예요.",
        "skipReason": "좋은 영화지만 2시간 31분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "난생 처음 극장에서 스크린을 마주한 순간부터 영화와 사랑에 빠진 소년 새미. 아빠 버트의 8mm 카메라를 들고 일상의 모든 순간을 담기 위해 열중하던 새미는 우연히 필름에 포착된 가족의 비밀을 알게 되고 충격에 휩싸인다.",
        "rating": {
          "votes": "2.9천",
          "score": "7.6"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "10674",
        "titleKo": "뮬란",
        "year": "1998",
        "genre": "애니메이션",
        "runtime": 88,
        "lines": [
          "자기답게 살고 싶은 마음이",
          "간절할 때 힘이 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zlh3FTTu0Q6aEhUKrTByfBuS7iW.jpg",
        "tint": "80 57 56",
        "linkBg": "rgb(28 20 20 / 0.45)",
        "pickReason": "자기답게 살고 싶은 마음이 간절할 때 힘이 되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "파씨 가문의 말썽꾸러기 외동딸 뮬란은 선머슴 같은 성격에 강한 자아를 가지고 있어, 가문의 명예를 걸고 중매쟁이를 만나러 가서도 거듭되는 실수로 퇴짜를 맞게 된다. 뮬란은 나름대로는 부모님과 가문의 자랑이 되려고 노력하지만 그것이 그녀에게는 쉬운 일은 아니다.",
        "rating": {
          "votes": "1.1만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "11978",
        "titleKo": "맨 오브 오너",
        "year": "2000",
        "genre": "드라마",
        "runtime": 129,
        "lines": [
          "차별과 역경 속에서도 꿋꿋이 나아가는",
          "모습이 힘이 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4VzRIWj92fvDWhIRgZ5pRA25BFv.jpg",
        "tint": "80 26 30",
        "linkBg": "rgb(28 9 11 / 0.45)",
        "pickReason": "차별과 역경 속에서도 꿋꿋이 나아가는 모습이 힘이 되는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "1943년, 켄터키주의 가난한 소작인의 아들로 태어난 칼 브레이셔는 더 나은 삶을 찾아 집을 떠나는데, 떠나는 그에게 아버지는 \"절대로 멈추지 말고... 최고가 되어라.\"고 격려해 준다.",
        "rating": {
          "votes": "2.6천",
          "score": "7.5"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "312221",
        "titleKo": "크리드",
        "year": "2015",
        "genre": "드라마",
        "runtime": 132,
        "lines": [
          "자기 이름을 스스로 증명하려는",
          "청춘이 응원되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4g9FMf6KZA56kUiafwv7I2mAWLq.jpg",
        "tint": "70 67 66",
        "linkBg": "rgb(25 23 23 / 0.45)",
        "pickReason": "자기 이름을 스스로 증명하려는 청춘이 응원되는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "복싱 챔피언 아폴로 크리드의 아들 아도니스는 한 번도 만나지 못한 아버지의 이름을 짊어진 채 안정된 직장을 다닌다. 하지만 몰래 출전하던 링에서 느낀 열망을 외면할 수 없게 되자 양어머니의 만류를 뒤로하고 복서의 길을 택한다.",
        "rating": {
          "votes": "8.2천",
          "score": "7.4"
        },
        "otts": [
          "watcha"
        ]
      }
    ]
  ],
  "tired/laugh": [
    [
      {
        "id": "335797",
        "titleKo": "씽",
        "year": "2016",
        "genre": "애니메이션",
        "runtime": 108,
        "lines": [
          "꿈이 흐려질 때 힘이",
          "되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kKDXw5uRCioD522P1skH49YLNAH.jpg",
        "tint": "45 57 80",
        "linkBg": "rgb(16 20 28 / 0.45)",
        "pickReason": "꿈이 흐려질 때 힘이 되는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "관객이 끊긴 극장을 지키려는 코알라 버스터 문은 노래 경연으로 다시 한번 객석을 채우겠다는 계획을 세운다. 하지만 전단지의 실수로 천 달러였던 상금이 십만 달러가 되면서, 저마다 꿈을 품은 동물들이 극장 앞으로 몰려든다.",
        "rating": {
          "votes": "8.7천",
          "score": "7.1"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "575718",
        "titleKo": "해치지않아",
        "year": "2020",
        "genre": "코미디",
        "runtime": 117,
        "lines": [
          "지친 날 가볍게 웃고 싶어질",
          "때 보기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fZq0zMcQakkMV3ap7bRvtq0qJoD.jpg",
        "tint": "80 60 45",
        "linkBg": "rgb(28 21 16 / 0.45)",
        "pickReason": "지친 날 가볍게 웃고 싶어질 때 보기 좋은 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "생계형 수습 변호사 태수에게 찾아온 일생일대의 기회, 위기의 동물원 동산파크를 구하라! 동산파크의 새 원장이 된 그는 손님은커녕 동물조차 없는 동물원을 살리기 위해 직원들에게 동물로 위장근무 하자는 기상천외한 제안을 한다.",
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "453127",
        "titleKo": "청년경찰",
        "year": "2017",
        "genre": "코미디",
        "runtime": 109,
        "lines": [
          "친구와 웃으며 짜릿한 활약을 즐기고",
          "싶은 날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/q80MQrVj8NivteUXd3PHbVsaeAY.jpg",
        "tint": "77 77 80",
        "linkBg": "rgb(27 27 28 / 0.45)",
        "pickReason": "친구와 웃으며 짜릿한 활약을 즐기고 싶은 날 어울리는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "몸부터 움직이는 기준과 이론을 먼저 떠올리는 희열은 성격은 달라도 경찰대에서 함께 훈련하며 가까워진 친구다. 오랜만에 외출한 밤, 두 사람은 거리에서 한 여성이 납치되는 장면을 목격하고 배운 대로 경찰에 신고한다.",
        "rating": {
          "votes": "263",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "430214",
        "titleKo": "밤은 짧아 걸어 아가씨야",
        "year": "2017",
        "genre": "코미디",
        "runtime": 93,
        "lines": [
          "설렘이 필요할 때 즐기기",
          "좋은 판타지 로맨스예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i1iNwBM9DrwhGsK95R7WvmLKpOU.jpg",
        "tint": "80 63 62",
        "linkBg": "rgb(28 22 22 / 0.45)",
        "pickReason": "설렘이 필요할 때 즐기기 좋은 판타지 로맨스예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "\"아, 선배! 또 만났네요.\" \"어쩌다 지나가는 길이었어.\" 천진난만한 검은 머리 아가씨를 남몰래 좋아하는 선배는 오늘도 그녀의 관심을 받기 위해 우연을 가장한 *최대한 그녀의 눈앞에서 알짱거리기, 일명 최눈알 작전을 이어간다.",
        "rating": {
          "votes": "268",
          "score": "7.4"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "313369",
        "titleKo": "라라랜드",
        "year": "2016",
        "genre": "코미디",
        "runtime": 127,
        "lines": [
          "꿈과 사랑을 좇는 마음의 설렘과",
          "아쉬움을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ad9ndytwOckyShSc0A6tx1rZRkW.jpg",
        "tint": "55 54 80",
        "linkBg": "rgb(19 19 28 / 0.45)",
        "pickReason": "꿈과 사랑을 좇는 마음의 설렘과 아쉬움을 담은 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "차들로 빽빽이 들어찬 LA의 고속도로. 거북이 걸음이던 도로가 뚫리기 시작하지만 미아 지금 손에 든 연기 오디션 대본을 놓지 못한다. 세바스찬은 경적을 누르며 미아를 노려보고는 사라진다. 악연의 시작.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "460668",
        "titleKo": "아이 필 프리티",
        "year": "2018",
        "genre": "코미디",
        "runtime": 110,
        "lines": [
          "자존감이 떨어진 순간, 나를",
          "새롭게 보게 하는 유쾌한 이야기."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5tw2FTUOBIyg6BcEtE5N2Dxut2N.jpg",
        "tint": "80 61 61",
        "linkBg": "rgb(28 21 21 / 0.45)",
        "pickReason": "자존감이 떨어진 순간, 나를 새롭게 보게 하는 유쾌한 이야기.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "뛰어난 패션센스에 매력적인 성격이지만 통통한 몸매가 불만인 르네, 예뻐지기만 하면 뭐든 다 할 수 있을 것만 같다. 하늘에 온 마음을 담아 간절히 소원을 빌지만 당연히 달라지는 건 1%도 없고. 오늘도 헬스클럽에서 스피닝에 열중하는 르네.",
        "rating": {
          "votes": "2.2천",
          "score": "6.4"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "2976",
        "titleKo": "헤어스프레이",
        "year": "2007",
        "genre": "코미디",
        "runtime": 116,
        "lines": [
          "기분이 가라앉을 때",
          "들썩이게 해줄 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i5eAYyMmt0SR0wuOTidfX6NEbNR.jpg",
        "tint": "80 73 71",
        "linkBg": "rgb(28 26 25 / 0.45)",
        "pickReason": "기분이 가라앉을 때 들썩이게 해줄 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "1962년 볼티모어, 춤을 사랑하는 트레이시는 매일 친구 페니와 텔레비전 앞에 앉아 인기 댄스 프로그램의 무대에 서는 꿈을 꾼다. 출연자를 뽑는 오디션에 도전하지만, 방송국 매니저 벨마는 그녀의 몸매와 인종차별에 반대하는 태도를 이유로 문을 닫아 버린다.",
        "rating": {
          "votes": "2.7천",
          "score": "6.7"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "9470",
        "titleKo": "쿵푸 허슬",
        "year": "2004",
        "genre": "액션",
        "runtime": 99,
        "lines": [
          "통쾌한 액션과 웃음으로 기분",
          "전환하고 싶은 날 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rX8XXAMyMGZRDhEgG1cmwXmxjZU.jpg",
        "tint": "80 59 33",
        "linkBg": "rgb(28 21 12 / 0.45)",
        "pickReason": "통쾌한 액션과 웃음으로 기분 전환하고 싶은 날 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "도끼파가 거리를 장악한 상하이에서, 가난해 빼앗길 것도 없는 돼지촌은 소란스러운 일상을 이어간다. 조직의 일원이 되어 폼 나게 살고 싶은 소심한 건달은 친구와 함께 마을을 찾아와 도끼파를 사칭하며 주민들을 위협한다.",
        "rating": {
          "votes": "3.4천",
          "score": "7.5"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "872",
        "titleKo": "사랑은 비를 타고",
        "year": "1952",
        "genre": "코미디",
        "runtime": 102,
        "lines": [
          "사랑과 웃음이 필요한 날 보기",
          "좋은 유쾌한 고전 뮤지컬이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xF6VrA1PZHd6IcypGpjmQ3UgLXx.jpg",
        "tint": "69 80 66",
        "linkBg": "rgb(24 28 23 / 0.45)",
        "pickReason": "사랑과 웃음이 필요한 날 보기 좋은 유쾌한 고전 뮤지컬이에요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "1920년대 할리우드, 무성영화 스타 돈 록우드는 여배우 리나와 인기 있는 짝을 이루지만 스크린 밖에서는 그녀의 일방적인 관심이 부담스럽다. 팬들을 피해 달아나다 만난 배우 지망생 캐시는 그의 유명세에 아랑곳하지 않고 연기를 비판해 뜻밖의 인상을 남긴다.",
        "rating": {
          "votes": "3.7천",
          "score": "8.1"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "1139817",
        "titleKo": "무도실무관",
        "year": "2024",
        "genre": "액션",
        "runtime": 108,
        "lines": [
          "범죄 막는 무술 유단자와",
          "보호관찰관의 활약이 통쾌해요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jiihI4Fmu8fUhXllfPX4F8VPG2N.jpg",
        "tint": "80 66 49",
        "linkBg": "rgb(28 23 17 / 0.45)",
        "pickReason": "범죄 막는 무술 유단자와 보호관찰관의 활약이 통쾌해요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "힘든 사람을 그냥 지나치지 못하는 무술 유단자 이정도. 보호관찰관 김선민이 그런 정도를 알아보고 ‘무도실무관’을 권한다. 이제 전자발찌 대상자를 감시하며 범죄를 예방하는 그들의 활약이 펼쳐진다.",
        "rating": {
          "votes": "390",
          "score": "7.7"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "64328",
        "titleKo": "머펫 대소동",
        "year": "2011",
        "genre": "코미디",
        "runtime": 103,
        "lines": [
          "머펫과 옛 친구가 그리울",
          "때 가볍게 웃고 싶어져요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h5N6x5gS45wAALt5fsWVn0oCYQR.jpg",
        "tint": "80 78 77",
        "linkBg": "rgb(28 27 27 / 0.45)",
        "pickReason": "머펫과 옛 친구가 그리울 때 가볍게 웃고 싶어져요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "어린 시절부터 ‘머펫 쇼’를 좋아하던 월터와 게리. 친한 친구 한명 없이 오직 동생 게리만을 친구로 둔 월터는 동생 게리와 그의 여자 친구 기념일에도 같이 여행을 가야하는 불쌍한 처지다.",
        "rating": {
          "votes": "1.8천",
          "score": "6.7"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "8835",
        "titleKo": "금발이 너무해",
        "year": "2001",
        "genre": "코미디",
        "runtime": 96,
        "lines": [
          "세상이 나를 가볍게 볼 때 스스로를",
          "더 믿게 되는 코미디예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fN3beo2iwZqXGJXYBVJ6t1E5mD2.jpg",
        "tint": "80 77 80",
        "linkBg": "rgb(28 27 28 / 0.45)",
        "pickReason": "세상이 나를 가볍게 볼 때 스스로를 더 믿게 되는 코미디예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "패션과 사교에 자신 있는 대학생 엘르는 남자친구 워너와의 결혼을 기대하지만, 진지한 미래에 어울리지 않는다는 이유로 이별을 통보받는다. 자존심이 상한 그녀는 워너의 마음을 되찾겠다는 목표로 공부에 매달려 그와 같은 하버드 로스쿨에 입학한다.",
        "rating": {
          "votes": "4.8천",
          "score": "6.8"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "497828",
        "titleKo": "슬픔의 삼각형",
        "year": "2022",
        "genre": "코미디",
        "runtime": 147,
        "lines": [
          "계급 풍자에 쓴웃음 짓고",
          "싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/cfaMn1kURQXQbEDAr79hzAO4d1a.jpg",
        "tint": "80 74 68",
        "linkBg": "rgb(28 26 24 / 0.45)",
        "pickReason": "계급 풍자에 쓴웃음 짓고 싶을 때 어울려요.",
        "skipReason": "좋은 영화지만 2시간 27분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "호화 크루즈에 협찬으로 승선한 인플루언서 모델 커플. 각양각색의 부자들과 휴가를 즐기던 사이, 뜻밖의 사건으로 배가 전복되고 8명만이 간신히 무인도에 도착한다. 할 줄 아는 거라곤 구조 대기뿐인 사람들. 이때 존재감을 드러내는 건...",
        "rating": {
          "votes": "3.1천",
          "score": "7.0"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      }
    ]
  ],
  "anxious/comfort": [
    [
      {
        "id": "15080",
        "titleKo": "추억은 방울방울",
        "year": "1991",
        "genre": "애니메이션",
        "runtime": 119,
        "lines": [
          "설렘과 어린 시절 추억이",
          "마음을 채우는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/v4bzHTNiujvi2gDLI7oCBfXUVsE.jpg",
        "tint": "78 80 80",
        "linkBg": "rgb(27 28 28 / 0.45)",
        "pickReason": "설렘과 어린 시절 추억이 마음을 채우는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "도쿄에서 태어나고 자란 탓에 농촌에 대한 동경을 가지고 있는 오카지마 타에코는 10일간의 여름 휴가를 이용해 형부의 고향인 야마가타로 여름휴가를 떠난다. 회사원 생활을 그만두고 귀농한 청년 토시오가 그녀를 마중 나간다. 그는 타에코에게 농촌의 모든 것을 가르쳐준다.",
        "rating": {
          "votes": "1.3천",
          "score": "7.4"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "615643",
        "titleKo": "미나리",
        "year": "2020",
        "genre": "드라마",
        "runtime": 115,
        "lines": [
          "낯설고 지친 마음에 다정함과",
          "희망을 건네는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/yASG4vTcbjQv88ulrv2vIA6s8gg.jpg",
        "tint": "80 75 47",
        "linkBg": "rgb(28 26 16 / 0.45)",
        "pickReason": "낯설고 지친 마음에 다정함과 희망을 건네는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "낯선 미국에서 병아리를 감별하며 생계를 이어가던 제이콥과 모니카. 딸 앤과 아들 데이빗에게 아버지로서 뭔가 해내는 모습을 보여주고 싶은 제이콥은 아칸소로 이주해 자신의 농장을 가꾼다.",
        "rating": {
          "votes": "2.1천",
          "score": "7.3"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "483297",
        "titleKo": "소공녀",
        "year": "2018",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "집과 일, 사랑 사이 흔들리는 마음에",
          "잔잔한 온기를 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/wOHA475h4iV1dXgDhoYHXdcnSSo.jpg",
        "tint": "80 44 57",
        "linkBg": "rgb(28 15 20 / 0.45)",
        "pickReason": "집과 일, 사랑 사이 흔들리는 마음에 잔잔한 온기를 주는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "하루 한 잔의 위스키와 한 모금의 담배 그리고 사랑하는 남자친구만 있다면 더 바라는 것이 없는 3년 차 프로 가사도우미 미소. 새해가 되자 집세도 오르고 담배와 위스키 가격마저 올랐지만 일당은 여전히 그대로다.",
        "rating": {
          "votes": "116",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "28276",
        "titleKo": "안녕하세요",
        "year": "1959",
        "genre": "코미디",
        "runtime": 93,
        "lines": [
          "동네 일상이 그리울 때",
          "가볍게 웃게 돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/cN1PAHmkVAL5FvrYAOUUwMTD0SI.jpg",
        "tint": "80 75 62",
        "linkBg": "rgb(28 26 22 / 0.45)",
        "pickReason": "동네 일상이 그리울 때 가볍게 웃게 돼요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "오밀조밀 모여 서로가 서로에 대해 훤히 알고 지내는 마을에서 이웃들간에 사소한 여러 가지 일들이 벌어진다. 접촉이 많으니 만큼 별 것 아닌 마찰도 많고 서로에 대한 구설수도 많다.",
        "rating": {
          "votes": "335",
          "score": "7.7"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "294682",
        "titleKo": "리틀 포레스트: 여름과 가을",
        "year": "2014",
        "genre": "드라마",
        "runtime": 111,
        "lines": [
          "지친 마음에 제철 음식과 자연으로",
          "위로받고 싶을 때 잘 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/mtejz9LQxbUpyBNYhod00Isik1v.jpg",
        "tint": "80 72 44",
        "linkBg": "rgb(28 25 15 / 0.45)",
        "pickReason": "지친 마음에 제철 음식과 자연으로 위로받고 싶을 때 잘 어울려요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "도시에서 생활하다 쫓기듯 고향인 코모리로 돌아온 이치코. 시내로 나가려면 한시간 이상이 걸리는 작은 숲 속 같은 그 곳에서 자급자족하며 농촌 생활을 시작한다.",
        "rating": {
          "votes": "126",
          "score": "7.8"
        },
        "otts": [
          "netflix"
        ]
      }
    ],
    [
      {
        "id": "448491",
        "titleKo": "리틀 포레스트",
        "year": "2018",
        "genre": "드라마",
        "runtime": 103,
        "lines": [
          "마음이 바쁘고 복잡할 때 천천히",
          "쉬어가기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/adoiOpcuBUKeEqfzLqY47VBZN86.jpg",
        "tint": "80 76 71",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "마음이 바쁘고 복잡할 때 천천히 쉬어가기 좋은 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "서울에서 임용고시를 준비하던 혜원은 어느 겨울, 문득 짐을 챙겨 고향 미성리로 향한다. 집에 도착한 그녀가 가장 먼저 한 일은 꽝꽝 언 땅에 묻힌 배추를 꺼내 얼큰한 배춧국을 끓여먹는 것. 그날부터 혜원의 자급자족 농촌 라이프가 시작된다.",
        "rating": {
          "votes": "190",
          "score": "7.6"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "387426",
        "titleKo": "옥자",
        "year": "2017",
        "genre": "모험",
        "runtime": 120,
        "lines": [
          "동물과 기업의 관계를 떠올리며",
          "마음이 복잡해질 때 볼 만해요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/miHNA5DcheO7ax2qon9CmC7qa9j.jpg",
        "tint": "44 44 41",
        "linkBg": "rgb(15 15 14 / 0.45)",
        "pickReason": "동물과 기업의 관계를 떠올리며 마음이 복잡해질 때 볼 만해요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "강원도 산골에서 할아버지와 사는 미자에게 거대한 동물 옥자는 어린 시절부터 함께 뛰놀며 자란 가장 가까운 친구다. 둘만의 평온한 생활은 옥자를 길러 온 사업의 주인인 글로벌 기업 미란도가 찾아오면서 갑자기 끝난다.",
        "rating": {
          "votes": "4.7천",
          "score": "7.3"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "579741",
        "titleKo": "사이다처럼 말이 톡톡 솟아올라",
        "year": "2021",
        "genre": "애니메이션",
        "runtime": 88,
        "lines": [
          "여름의 설렘과 다정한 마음이",
          "그리울 때 어울리는 이야기예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3SUwBkn5Sh7UEOwNQG55um8aq89.jpg",
        "tint": "75 80 52",
        "linkBg": "rgb(26 28 18 / 0.45)",
        "pickReason": "여름의 설렘과 다정한 마음이 그리울 때 어울리는 이야기예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "열일곱 여름, 그 빛나던 계절에, 너를 만났다. 하이쿠를 좋아하는 과묵한 소년과 명랑하지만 콤플렉스가 있는 소녀. 작은 우연이, 평생 못 잊을 마법 같은 여름을 둘에게 선사한다.",
        "rating": {
          "votes": "355",
          "score": "7.3"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "77338",
        "titleKo": "언터처블: 1%의 우정",
        "year": "2011",
        "genre": "드라마",
        "runtime": 112,
        "lines": [
          "삶이 답답할 때 웃음과 정을",
          "건네는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4oOf3pmDD5rMNQGgsf7zMbFKtKC.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "삶이 답답할 때 웃음과 정을 건네는 따뜻한 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "사고로 사지가 마비된 부유한 필립은 자신을 돌볼 사람을 구하던 중, 실업급여에 필요한 서명만 받으러 온 청년 드리스를 만난다. 간병 경험도 면접 예절에도 관심 없는 드리스의 거침없는 태도는 오히려 늘 조심스러운 시선을 받아 온 필립의 호기심을 자극한다.",
        "rating": {
          "votes": "1.9만",
          "score": "8.3"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "72570",
        "titleKo": "서약",
        "year": "2012",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "기억이 사라진 사랑을 다시",
          "되짚는 마음에 공감돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rjHc33xVVEgpbPg6vDjGcZfQSNv.jpg",
        "tint": "65 68 80",
        "linkBg": "rgb(23 24 28 / 0.45)",
        "pickReason": "기억이 사라진 사랑을 다시 되짚는 마음에 공감돼요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "서로를 사랑하며 결혼생활을 이어 가던 페이지와 레오는 뜻밖의 교통사고를 당하고, 페이지는 오랜 의식 불명 끝에 눈을 뜬다. 아내가 깨어났다는 기쁨도 잠시, 레오는 그녀가 자신과 함께 보낸 시간은 물론 결혼했다는 사실조차 기억하지 못한다는 것을 알게 된다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.2"
        },
        "otts": [
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "33251",
        "titleKo": "집으로...",
        "year": "2002",
        "genre": "드라마",
        "runtime": 87,
        "lines": [
          "정이 그리운 마음에",
          "따뜻함을 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/f7TPMxtqTwVGzFkaaXCYdi0K6u.jpg",
        "tint": "80 65 53",
        "linkBg": "rgb(28 23 19 / 0.45)",
        "pickReason": "정이 그리운 마음에 따뜻함을 주는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "기차를 타고, 버스를 타고, 먼지 풀풀 날리는 시골길을 한참 걸어, 엄마와 7살 상우가 할머니의 집으로 가고 있다. 형편이 어려워진 상우 엄마는 잠시 상우를 외할머니 댁에 맡기기로 한다.",
        "rating": {
          "votes": "242",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "1064486",
        "titleKo": "달팽이의 회고록",
        "year": "2024",
        "genre": "애니메이션",
        "runtime": 94,
        "lines": [
          "달팽이의 회고록은 외로운 마음에",
          "다정하게 스며드는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3KcdpigleJPQu1Z0Y0RlspayHlQ.jpg",
        "tint": "77 47 32",
        "linkBg": "rgb(27 16 11 / 0.45)",
        "pickReason": "달팽이의 회고록은 외로운 마음에 다정하게 스며드는 애니메이션이에요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "'그레이스'는 자신의 달팽이, '실비아'에게 살아온 이야기를 시작한다. 잦은 병치레, 수면무호흡증으로 언제 위험해질지 모르는 알코올 중독자 아빠, 또래 친구들의 괴롭힘… 씁쓸한 유년 시절 유일한 빛이자 영웅이 되어준 건 쌍둥이 '길버트'이다.",
        "rating": {
          "votes": "859",
          "score": "8.1"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "237791",
        "titleKo": "그의 시선",
        "year": "2014",
        "genre": "드라마",
        "runtime": 96,
        "lines": [
          "자유와 사랑을 향한 마음이",
          "따뜻해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/mMSZyYMy1jMeeCWcD44RBJZAe2k.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "자유와 사랑을 향한 마음이 따뜻해지는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "시각 장애를 가진 레오나르도(레오)는 자신을 향한 엄마의 지나친 관심과 보호에서 벗어나 독립적인 삶을 살기위해 노력하는 10대 소년이다.",
        "rating": {
          "votes": "1.0천",
          "score": "7.9"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "48034",
        "titleKo": "프렌즈 : 하얀 거짓말",
        "year": "2010",
        "genre": "코미디",
        "runtime": 154,
        "lines": [
          "친구 사이의 서툰 마음과 서운함이",
          "떠오를 때 천천히 보기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/VPITaNvzSD0bvxhYaUk72IRmf5.jpg",
        "tint": "80 73 70",
        "linkBg": "rgb(28 26 25 / 0.45)",
        "pickReason": "친구 사이의 서툰 마음과 서운함이 떠오를 때 천천히 보기 좋은 영화예요.",
        "skipReason": "좋은 영화지만 2시간 34분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "오랜 친구들은 해마다 프랑스 남부에 있는 맥스의 별장에 모여 바다와 식탁을 함께하며 일상에서 벗어난 시간을 즐겨왔다. 그러나 휴가를 앞두고 친구 루도가 파리에서 교통사고를 당해 위독해지면서, 늘 당연했던 여행 계획에 무거운 그림자가 드리운다.",
        "rating": {
          "votes": "1.7천",
          "score": "7.1"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "426166",
        "titleKo": "형",
        "year": "2016",
        "genre": "드라마",
        "runtime": 110,
        "lines": [
          "가족 갈등으로 마음이 복잡할",
          "때 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3cumlfgwUWdbxke9s19bqWEDYcs.jpg",
        "tint": "80 72 72",
        "linkBg": "rgb(28 25 25 / 0.45)",
        "pickReason": "가족 갈등으로 마음이 복잡할 때 어울리는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "유도 국가대표 두영은 경기 중 사고로 시력을 잃고, 한순간에 달라진 생활을 감당하지 못한 채 집 안에 틀어박힌다. 교도소에 있던 형 두식은 동생의 소식을 듣자 보호자가 필요하다는 사정을 이용해 가석방을 얻어 낼 궁리를 한다.",
        "rating": {
          "votes": "129",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      }
    ]
  ],
  "anxious/thrill": [
    [
      {
        "id": "397567",
        "titleKo": "신과함께-죄와 벌",
        "year": "2017",
        "genre": "액션",
        "runtime": 139,
        "lines": [
          "누구나 가지만 아무도 본 적 없는",
          "곳, 새로운 세계의 문이 열린다!"
        ],
        "cover": "https://image.tmdb.org/t/p/w500/z54zrEXAKd5u1SCPNOIAKgvGXte.jpg",
        "tint": "51 45 50",
        "linkBg": "rgb(18 16 18 / 0.45)",
        "pickReason": "누구나 가지만 아무도 본 적 없는 곳, 새로운 세계의 문이 열린다!",
        "skipReason": "좋은 영화지만 2시간 19분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "살인, 나태, 거짓, 불의, 배신, 폭력, 천륜 7개의 지옥에서 7번의 재판을 무사히 통과한 망자만이 환생하여 새로운 삶을 시작할 수 있다. 화재 사고 현장에서 여자아이를 구하고 죽음을 맞이한 소방관 자홍, 그의 앞에 저승차사 해원맥과 덕춘이 나타난다.",
        "rating": {
          "votes": "1.3천",
          "score": "8.1"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "518068",
        "titleKo": "신과함께-인과 연",
        "year": "2018",
        "genre": "액션",
        "runtime": 141,
        "lines": [
          "죽음과 인연의 의미를 차분히",
          "생각해 보고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2ETx0U2Q5gUHtPJZiQ3hakTqyaR.jpg",
        "tint": "36 31 35",
        "linkBg": "rgb(13 11 12 / 0.45)",
        "pickReason": "죽음과 인연의 의미를 차분히 생각해 보고 싶을 때 어울려요.",
        "skipReason": "좋은 영화지만 2시간 21분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "천 년 동안 마흔여덟 명의 망자를 환생시킨 강림과 해원맥, 덕춘은 한 명만 더 환생시키면 자신들도 새 삶을 얻을 수 있다. 강림이 마지막 재판의 대상으로 원귀였던 수홍을 선택하자, 염라대왕은 허락하는 대신 조건을 내건다.",
        "rating": {
          "votes": "791",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "wavve",
          "tving"
        ]
      },
      {
        "id": "75612",
        "titleKo": "오블리비언",
        "year": "2013",
        "genre": "액션",
        "runtime": 124,
        "lines": [
          "모두 떠난 지구, 기억하지",
          "못하는 내가 남아 있다."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zxBmFFeYRKM6kLIxmrhWnyd055C.jpg",
        "tint": "60 66 80",
        "linkBg": "rgb(21 23 28 / 0.45)",
        "pickReason": "모두 떠난 지구, 기억하지 못하는 내가 남아 있다.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "외계인과의 전쟁으로 황폐해진 지구에서 잭 하퍼는 파트너 빅토리아와 함께 남아 있는 설비를 지키는 임무를 수행한다. 마지막 정찰병으로 폐허를 오가며 드론을 수리하는 그에게 지구를 떠나 동료들에게 돌아갈 날은 이제 얼마 남지 않았다.",
        "rating": {
          "votes": "1.2만",
          "score": "6.7"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "601796",
        "titleKo": "외계+인 1부",
        "year": "2022",
        "genre": "SF",
        "runtime": 142,
        "lines": [
          "복잡한 현실에서 잠시 벗어나 신나게",
          "몰입하고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ynyN9hdxL5vq7GnSX8Fdz3TfoTE.jpg",
        "tint": "80 69 71",
        "linkBg": "rgb(28 24 25 / 0.45)",
        "pickReason": "복잡한 현실에서 잠시 벗어나 신나게 몰입하고 싶을 때 어울려요.",
        "skipReason": "좋은 영화지만 2시간 22분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "2022년 현재, 가드와 썬더는 인간의 몸에 가두어진 외계인 죄수를 관리하며 지구에 살고 있다. 어느 날, 서울 상공에 우주선이 나타나고 형사 문도석은 기이한 광경을 목격하게 되는데..",
        "rating": {
          "votes": "609",
          "score": "6.9"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "333339",
        "titleKo": "레디 플레이어 원",
        "year": "2018",
        "genre": "모험",
        "runtime": 140,
        "lines": [
          "암울한 현실에서 잠시 벗어나 설렘을",
          "느끼고 싶을 때 잘 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/j4TIfwFrm8WnckByTnMFEAuIVju.jpg",
        "tint": "56 50 80",
        "linkBg": "rgb(20 18 28 / 0.45)",
        "pickReason": "암울한 현실에서 잠시 벗어나 설렘을 느끼고 싶을 때 잘 어울려요.",
        "skipReason": "좋은 영화지만 2시간 20분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "2045년, 암울한 현실과 달리 가상현실 오아시스에서는 누구든 원하는 캐릭터로 상상하는 모든 걸 할 수 있다. 웨이드 와츠의 유일한 낙은 오아시스에 접속하는 것.",
        "rating": {
          "votes": "1.8만",
          "score": "7.6"
        },
        "otts": [
          "wavve",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "49051",
        "titleKo": "호빗: 뜻밖의 여정",
        "year": "2012",
        "genre": "모험",
        "runtime": 169,
        "lines": [
          "설렘이 필요한 마음에",
          "어울리는 모험 판타지예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/vtsequVUU3W2NVfWObXkq31VIgN.jpg",
        "tint": "34 26 20",
        "linkBg": "rgb(12 9 7 / 0.45)",
        "pickReason": "설렘이 필요한 마음에 어울리는 모험 판타지예요.",
        "skipReason": "좋은 영화지만 2시간 49분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "호빗족 빌보 배긴스는 어느 날 찾아온 회색의 마법사 간달프로부터 뜻밖의 제안을 받는다. 오래 전 난쟁이족의 영토였지만 무시무시한 용 스마우그에게 빼앗겨 지금은 황무지로 변한 동쪽의 외로운 산 에레보르 왕국을 되찾기 위해 함께 떠나자는 것.",
        "rating": {
          "votes": "2.0만",
          "score": "7.4"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "412656",
        "titleKo": "카오스 워킹",
        "year": "2021",
        "genre": "판타지",
        "runtime": 109,
        "lines": [
          "혼돈의 세상, 모든",
          "생각이 노출된다!"
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jlmuSzTXOppShgYZbeetWTFTi6P.jpg",
        "tint": "80 64 42",
        "linkBg": "rgb(28 22 15 / 0.45)",
        "pickReason": "혼돈의 세상, 모든 생각이 노출된다!",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "모든 생각이 실시간으로 노출되는 노이즈에 감염된 세상 뉴 월드. 토드는 이곳에 불시착한 의문의 유입자 바이올라와 마주하게 된다.",
        "rating": {
          "votes": "2.7천",
          "score": "6.5"
        },
        "otts": [
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "20526",
        "titleKo": "트론: 새로운 시작",
        "year": "2010",
        "genre": "모험",
        "runtime": 126,
        "lines": [
          "복잡한 마음이 들 때, 화려한",
          "빛의 세계로 잠깐 떠나요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/pNdgBobMlnsN7J6x1UDb0T5Szcu.jpg",
        "tint": "47 80 80",
        "linkBg": "rgb(16 28 28 / 0.45)",
        "pickReason": "복잡한 마음이 들 때, 화려한 빛의 세계로 잠깐 떠나요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "사라진 아버지 케빈 플린을 잊지 못하는 샘은, 오래전에 문을 닫은 오락실에서 수상한 신호가 왔다는 소식을 듣는다. 그곳을 살피던 그는 알 수 없는 장치에 의해 컴퓨터 속 세계 그리드로 옮겨지고, 빛으로 이루어진 경기장에서 목숨을 건 게임에 내몰린다.",
        "rating": {
          "votes": "8.3천",
          "score": "6.6"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "9016",
        "titleKo": "보물성",
        "year": "2002",
        "genre": "SF",
        "runtime": 96,
        "lines": [
          "외로운 마음이 들 때 우주",
          "모험으로 위로받는 이야기예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/cLEoB6RXkv6d61iVP4q5aLUYuyx.jpg",
        "tint": "80 65 69",
        "linkBg": "rgb(28 23 24 / 0.45)",
        "pickReason": "외로운 마음이 들 때 우주 모험으로 위로받는 이야기예요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "솔라 보드를 타고 전속력으로 허공을 질주하는 것만이 숨막히는 일상의 유일한 탈출구였던 외로운 반항아 짐 호킨스. 우연히 전설로만 전해오는 보물성 지도를 얻게된 그는 주저 없이 보물을 찾아 광활한 우주로 떠난다.",
        "rating": {
          "votes": "4.8천",
          "score": "7.6"
        },
        "otts": [
          "disney"
        ]
      }
    ],
    [
      {
        "id": "950396",
        "titleKo": "'더 캐니언' - The Gorge",
        "year": "2025",
        "genre": "로맨스",
        "runtime": 128,
        "lines": [
          "위험한 경계 너머로 이어지는 두",
          "요원의 온기를 떠올리게 돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dBKMc0Bim0Z8amB7VihuCfhto2v.jpg",
        "tint": "68 68 80",
        "linkBg": "rgb(24 24 28 / 0.45)",
        "pickReason": "위험한 경계 너머로 이어지는 두 요원의 온기를 떠올리게 돼요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "고도의 훈련을 받은 두 요원는 비밀스러운 협곡의 양쪽을 지키는 임무를 받은 후 멀리서 서로와 서서히 친해진다. 도사리고 있던 악이 드러나자, 둘은 협곡 안의 위험으로부터 살아남기 위해 협력해야만 한다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.7"
        },
        "otts": [
          "tving"
        ]
      },
      {
        "id": "62",
        "titleKo": "2001 스페이스 오디세이",
        "year": "1968",
        "genre": "SF",
        "runtime": 149,
        "lines": [
          "인류 기원과 우주의 의미가",
          "궁금할 때 깊게 사유하게 돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2qJjH5mYNlGPdVrPqfEq1J6Mgb4.jpg",
        "tint": "80 78 78",
        "linkBg": "rgb(28 27 27 / 0.45)",
        "pickReason": "인류 기원과 우주의 의미가 궁금할 때 깊게 사유하게 돼요.",
        "skipReason": "좋은 영화지만 2시간 29분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "선사시대, 생존을 다투던 인류의 조상들 앞에 정체불명의 검은 석판이 나타나고 그들의 삶에 변화가 일어난다. 수백만 년 뒤 달에 기지를 세운 인간은 땅속에 묻힌 또 하나의 석판을 발견하고, 그 기원과 신호를 조사하기 시작한다.",
        "rating": {
          "votes": "1.3만",
          "score": "8.0"
        },
        "otts": [
          "wavve"
        ]
      },
      {
        "id": "4523",
        "titleKo": "마법에 걸린 사랑",
        "year": "2007",
        "genre": "코미디",
        "runtime": 107,
        "lines": [
          "동화 같은 로맨스와 노래로 기분",
          "전환하고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/wCd7lm7gKhq1ci0ug3Bw3JUnFNF.jpg",
        "tint": "51 68 80",
        "linkBg": "rgb(18 24 28 / 0.45)",
        "pickReason": "동화 같은 로맨스와 노래로 기분 전환하고 싶을 때 어울려요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "인생이 동화 그 자체인 동화속 여자, 지젤. 아름다운 외모, 착한 마음씨, 사랑스런 노래 솜씨, 그리고 동물들과 대화할 수 있는 능력까지 모든 미덕을 갖춘 그녀는 동화 세계인 안달라시아에서 행복하게 살아간다. 유일한 꿈이 있다면 백마 탄 왕자를 만나 결혼하는 것.",
        "rating": {
          "votes": "5.9천",
          "score": "6.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "537915",
        "titleKo": "애프터",
        "year": "2019",
        "genre": "드라마",
        "runtime": 106,
        "lines": [
          "치열한 첫사랑의 설렘이",
          "당기는 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zTZ7Q9mAwBQoYaR8HgGbmBNp6AC.jpg",
        "tint": "80 47 37",
        "linkBg": "rgb(28 16 13 / 0.45)",
        "pickReason": "치열한 첫사랑의 설렘이 당기는 때 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "대학 입학 후 첫 파티에 초대 받게 된 신입생 ‘테사’는 진실게임을 하던 중 키스 벌칙에 걸리고 만다. 상대는 학교에서 유명한 반항아 ‘하딘’. 키스를 앞둔 0.1초 전, 모두가 주목하는 그 순간 ‘테사’는 ‘하딘’의 입술을 거절하고 만다.",
        "rating": {
          "votes": "8.6천",
          "score": "7.1"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "72570",
        "titleKo": "서약",
        "year": "2012",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "기억이 사라진 사랑을 다시",
          "되짚는 마음에 공감돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rjHc33xVVEgpbPg6vDjGcZfQSNv.jpg",
        "tint": "65 68 80",
        "linkBg": "rgb(23 24 28 / 0.45)",
        "pickReason": "기억이 사라진 사랑을 다시 되짚는 마음에 공감돼요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "서로를 사랑하며 결혼생활을 이어 가던 페이지와 레오는 뜻밖의 교통사고를 당하고, 페이지는 오랜 의식 불명 끝에 눈을 뜬다. 아내가 깨어났다는 기쁨도 잠시, 레오는 그녀가 자신과 함께 보낸 시간은 물론 결혼했다는 사실조차 기억하지 못한다는 것을 알게 된다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.2"
        },
        "otts": [
          "watcha"
        ]
      }
    ]
  ],
  "anxious/energy": [
    [
      {
        "id": "10191",
        "titleKo": "드래곤 길들이기",
        "year": "2010",
        "genre": "판타지",
        "runtime": 98,
        "lines": [
          "따뜻한 우정이 그리운",
          "날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5JtTkNwOeztwfCPv965e9bZi6G3.jpg",
        "tint": "23 42 80",
        "linkBg": "rgb(8 15 28 / 0.45)",
        "pickReason": "따뜻한 우정이 그리운 날 어울리는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "바이킹의 세계, 절대 친구가 될 수 없는 둘이 만났다? 용맹한 바이킹과 사나운 드래곤들의 싸움이 끊이지 않는 버크섬. 바이킹 족장의 아들 ‘히컵’은 드래곤 사냥에 소질 없는 마을의 사고뭉치.",
        "rating": {
          "votes": "1.5만",
          "score": "7.9"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "1402",
        "titleKo": "행복을 찾아서",
        "year": "2006",
        "genre": "드라마",
        "runtime": 117,
        "lines": [
          "하루하루가 버겁게 느껴질 때 따뜻한",
          "가족애가 힘이 되어 줄 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/uRMMtYZkWyqsc4AO4aCoHBbZSwL.jpg",
        "tint": "43 30 16",
        "linkBg": "rgb(15 11 6 / 0.45)",
        "pickReason": "하루하루가 버겁게 느껴질 때 따뜻한 가족애가 힘이 되어 줄 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "샌프란시스코에서 의료기기를 파는 크리스 가드너는 온종일 발품을 팔아도 밀린 집세와 세금을 감당하기 어렵다. 생활고에 지친 아내가 떠난 뒤 어린 아들 크리스토퍼를 맡게 된 그는 우연히 만난 주식중개인을 통해 새로운 직업의 가능성을 발견한다.",
        "rating": {
          "votes": "1.1만",
          "score": "7.9"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "921",
        "titleKo": "신데렐라 맨",
        "year": "2005",
        "genre": "로맨스",
        "runtime": 144,
        "lines": [
          "마음이 지쳐 있을 때 가족의",
          "사랑으로 따뜻해지는 영화."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/nDR293ikzTSdnnA1anglRRceCOO.jpg",
        "tint": "80 51 31",
        "linkBg": "rgb(28 18 11 / 0.45)",
        "pickReason": "마음이 지쳐 있을 때 가족의 사랑으로 따뜻해지는 영화.",
        "skipReason": "좋은 영화지만 2시간 24분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "미국의 최고 암흑기였던 경제 대공황 시기... 전도유망했던 라이트 헤비급 복서 브래독은 잇단 패배와 부상으로 복싱을 포기하게 되고, 아내와 아이들을 위해 각종 허드렛일을 하며 생계를 꾸려나간다.",
        "rating": {
          "votes": "2.5천",
          "score": "7.6"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "22881",
        "titleKo": "블라인드 사이드",
        "year": "2009",
        "genre": "드라마",
        "runtime": 128,
        "lines": [
          "허전한 마음에 온기를 보태고",
          "싶은 날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fuMFlYb5JTYrG8szAqppQcJ9q4b.jpg",
        "tint": "64 69 44",
        "linkBg": "rgb(22 24 15 / 0.45)",
        "pickReason": "허전한 마음에 온기를 보태고 싶은 날 어울리는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "어린 시절 약물 중독에 걸린 엄마와 강제로 헤어진 후, 여러 가정을 전전하며 커가던 ‘마이클 오어’. 건장한 체격과 남다른 운동 신경을 눈여겨 본 미식축구 코치에 의해 상류 사립학교로 전학하게 되지만 이전 학교에서의 성적 미달로 운동은 시작할 수도 없게 된다.",
        "rating": {
          "votes": "7.1천",
          "score": "7.7"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "371638",
        "titleKo": "디재스터 아티스트",
        "year": "2017",
        "genre": "코미디",
        "runtime": 104,
        "lines": [
          "꿈을 향한 엉뚱한 도전이 웃음과",
          "안타까움을 함께 남기는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2HuLGiyH0TPYxnCvYHAxc8K738o.jpg",
        "tint": "41 45 60",
        "linkBg": "rgb(14 16 21 / 0.45)",
        "pickReason": "꿈을 향한 엉뚱한 도전이 웃음과 안타까움을 함께 남기는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "헐리우드 유명 배우를 꿈꾸지만 소심한 성격으로 무대 위해서 준비한 걸 뽐내지 못하는 배우 지망생 그렉 세스테로 앞에 자신감이 넘치는 배우 지망생 토미 웨소가 나타난다.",
        "rating": {
          "votes": "3.9천",
          "score": "7.1"
        },
        "otts": [
          "netflix"
        ]
      }
    ],
    [
      {
        "id": "319888",
        "titleKo": "독수리 에디",
        "year": "2016",
        "genre": "드라마",
        "runtime": 106,
        "lines": [
          "스스로를 의심하는 날, 무모한",
          "열정이 용기를 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/79x0QY6BBwJfVH7ak2AejauXPOA.jpg",
        "tint": "55 73 80",
        "linkBg": "rgb(19 26 28 / 0.45)",
        "pickReason": "스스로를 의심하는 날, 무모한 열정이 용기를 주는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "영국 스키 국가대표 선발전에서 떨어진 '에디'(태런 에저튼) 그는 동계 올림픽 출전에 대한 원대한 꿈을 실현하기 위해 ‘스키 점프’ 선수가 되기로 결심하지만, 돌아오는 건 비웃음과 상처뿐이다.",
        "rating": {
          "votes": "2.4천",
          "score": "7.2"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "1366",
        "titleKo": "록키",
        "year": "1976",
        "genre": "드라마",
        "runtime": 119,
        "lines": [
          "서툰 마음과 외로움 속에서도",
          "사랑과 용기를 떠올리게 해요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/vpo99XjnIdkM9QDlQRTj5XEuUOH.jpg",
        "tint": "76 76 76",
        "linkBg": "rgb(27 27 27 / 0.45)",
        "pickReason": "서툰 마음과 외로움 속에서도 사랑과 용기를 떠올리게 해요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "이탈리아의 종마라는 별명을 가진 젊은 청년 록키 발보아는 필라델피아 빈민촌에 살면서 4회전 복서를 업으로 삼아 근근히 살아간다.",
        "rating": {
          "votes": "9.1천",
          "score": "7.8"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "804095",
        "titleKo": "파벨만스",
        "year": "2022",
        "genre": "드라마",
        "runtime": 151,
        "lines": [
          "가족의 틈과 영화에 대한 사랑이 함께",
          "떠오를 때 곱씹게 되는 이야기예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zcpxI4YYFXd2aS1wffa5usKFFbq.jpg",
        "tint": "67 59 52",
        "linkBg": "rgb(23 21 18 / 0.45)",
        "pickReason": "가족의 틈과 영화에 대한 사랑이 함께 떠오를 때 곱씹게 되는 이야기예요.",
        "skipReason": "좋은 영화지만 2시간 31분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "난생 처음 극장에서 스크린을 마주한 순간부터 영화와 사랑에 빠진 소년 새미. 아빠 버트의 8mm 카메라를 들고 일상의 모든 순간을 담기 위해 열중하던 새미는 우연히 필름에 포착된 가족의 비밀을 알게 되고 충격에 휩싸인다.",
        "rating": {
          "votes": "2.9천",
          "score": "7.6"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "10674",
        "titleKo": "뮬란",
        "year": "1998",
        "genre": "애니메이션",
        "runtime": 88,
        "lines": [
          "자기답게 살고 싶은 마음이",
          "간절할 때 힘이 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zlh3FTTu0Q6aEhUKrTByfBuS7iW.jpg",
        "tint": "80 57 56",
        "linkBg": "rgb(28 20 20 / 0.45)",
        "pickReason": "자기답게 살고 싶은 마음이 간절할 때 힘이 되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "파씨 가문의 말썽꾸러기 외동딸 뮬란은 선머슴 같은 성격에 강한 자아를 가지고 있어, 가문의 명예를 걸고 중매쟁이를 만나러 가서도 거듭되는 실수로 퇴짜를 맞게 된다. 뮬란은 나름대로는 부모님과 가문의 자랑이 되려고 노력하지만 그것이 그녀에게는 쉬운 일은 아니다.",
        "rating": {
          "votes": "1.1만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "11978",
        "titleKo": "맨 오브 오너",
        "year": "2000",
        "genre": "드라마",
        "runtime": 129,
        "lines": [
          "차별과 역경 속에서도 꿋꿋이 나아가는",
          "모습이 힘이 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4VzRIWj92fvDWhIRgZ5pRA25BFv.jpg",
        "tint": "80 26 30",
        "linkBg": "rgb(28 9 11 / 0.45)",
        "pickReason": "차별과 역경 속에서도 꿋꿋이 나아가는 모습이 힘이 되는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "1943년, 켄터키주의 가난한 소작인의 아들로 태어난 칼 브레이셔는 더 나은 삶을 찾아 집을 떠나는데, 떠나는 그에게 아버지는 \"절대로 멈추지 말고... 최고가 되어라.\"고 격려해 준다.",
        "rating": {
          "votes": "2.6천",
          "score": "7.5"
        },
        "otts": [
          "disney"
        ]
      }
    ],
    [
      {
        "id": "77338",
        "titleKo": "언터처블: 1%의 우정",
        "year": "2011",
        "genre": "드라마",
        "runtime": 112,
        "lines": [
          "삶이 답답할 때 웃음과 정을",
          "건네는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4oOf3pmDD5rMNQGgsf7zMbFKtKC.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "삶이 답답할 때 웃음과 정을 건네는 따뜻한 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "사고로 사지가 마비된 부유한 필립은 자신을 돌볼 사람을 구하던 중, 실업급여에 필요한 서명만 받으러 온 청년 드리스를 만난다. 간병 경험도 면접 예절에도 관심 없는 드리스의 거침없는 태도는 오히려 늘 조심스러운 시선을 받아 온 필립의 호기심을 자극한다.",
        "rating": {
          "votes": "1.9만",
          "score": "8.3"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "312221",
        "titleKo": "크리드",
        "year": "2015",
        "genre": "드라마",
        "runtime": 132,
        "lines": [
          "자기 이름을 스스로 증명하려는",
          "청춘이 응원되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4g9FMf6KZA56kUiafwv7I2mAWLq.jpg",
        "tint": "70 67 66",
        "linkBg": "rgb(25 23 23 / 0.45)",
        "pickReason": "자기 이름을 스스로 증명하려는 청춘이 응원되는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "복싱 챔피언 아폴로 크리드의 아들 아도니스는 한 번도 만나지 못한 아버지의 이름을 짊어진 채 안정된 직장을 다닌다. 하지만 몰래 출전하던 링에서 느낀 열망을 외면할 수 없게 되자 양어머니의 만류를 뒤로하고 복서의 길을 택한다.",
        "rating": {
          "votes": "8.2천",
          "score": "7.4"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "440472",
        "titleKo": "업사이드",
        "year": "2019",
        "genre": "코미디",
        "runtime": 126,
        "lines": [
          "사람 사이의 정이 그리울 때",
          "마음을 따뜻하게 하는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/gRS4Ghk2JJ1b53Q9Z1soObN36lK.jpg",
        "tint": "51 67 80",
        "linkBg": "rgb(18 23 28 / 0.45)",
        "pickReason": "사람 사이의 정이 그리울 때 마음을 따뜻하게 하는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "떳떳한 가장이 되기 위해 직장이 필요한 ‘델’(케빈 하트)은 24시간 케어가 필요한 뉴욕의 주식부자 ‘필립’(브라이언 크랜스톤)과 면접을 본다. ‘이본’(니콜 키드먼)은 전과자에 무신경한 ‘델’이 못마땅하지만 ‘필립’은 자신을 동정하지 않는 ‘델’을 채용한다.",
        "rating": {
          "votes": "1.5천",
          "score": "7.1"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "9806",
        "titleKo": "인크레더블",
        "year": "2004",
        "genre": "액션",
        "runtime": 115,
        "lines": [
          "무료한 일상에 설렘을 불러오는",
          "가족 모험 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/11Byg6rHkKIvSehlW3R4pcUj8J.jpg",
        "tint": "80 43 38",
        "linkBg": "rgb(28 15 13 / 0.45)",
        "pickReason": "무료한 일상에 설렘을 불러오는 가족 모험 애니메이션이에요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "밥 파는 한때 미스터 인크레더블이라는 이름으로 불리며 보이지 않는 곳에서 악의 무리들을 일망타진하던 슈퍼히어로 가정의 든든한 버팀목이자 정신적 지주인 그는 슈퍼히어로였다가 외압에 의하여 평범한 아버지이자 남편으로 바뀐 자신의 변신을 받아들이기 힘들어한다.",
        "rating": {
          "votes": "2.0만",
          "score": "7.7"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "760497",
        "titleKo": "승부",
        "year": "2025",
        "genre": "드라마",
        "runtime": 115,
        "lines": [
          "치열한 승부에 가슴이",
          "뛸 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/x1xHVv5rdvvCjF5wmGhtbHrlUgo.jpg",
        "tint": "71 66 58",
        "linkBg": "rgb(25 23 20 / 0.45)",
        "pickReason": "치열한 승부에 가슴이 뛸 때 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "세계 최고 바둑 대회에서 국내 최초 우승자가 된 조훈현. 전 국민적 영웅으로 대접받던 그는 바둑 신동이라 불리는 이창호를 제자로 맞는다. 제자와 한 지붕 아래에서 먹고 자며 가르친 지 수년.",
        "otts": [
          "netflix"
        ]
      }
    ]
  ],
  "angry/vent": [
    [
      {
        "id": "1139817",
        "titleKo": "무도실무관",
        "year": "2024",
        "genre": "액션",
        "runtime": 108,
        "lines": [
          "범죄 막는 무술 유단자와",
          "보호관찰관의 활약이 통쾌해요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jiihI4Fmu8fUhXllfPX4F8VPG2N.jpg",
        "tint": "80 66 49",
        "linkBg": "rgb(28 23 17 / 0.45)",
        "pickReason": "범죄 막는 무술 유단자와 보호관찰관의 활약이 통쾌해요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "힘든 사람을 그냥 지나치지 못하는 무술 유단자 이정도. 보호관찰관 김선민이 그런 정도를 알아보고 ‘무도실무관’을 권한다. 이제 전자발찌 대상자를 감시하며 범죄를 예방하는 그들의 활약이 펼쳐진다.",
        "rating": {
          "votes": "390",
          "score": "7.7"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "1002088",
        "titleKo": "크로스",
        "year": "2024",
        "genre": "액션",
        "runtime": 100,
        "lines": [
          "마음이 복잡할 때 유쾌하게 긴장",
          "풀며 보기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/wfu6FxzW8g1dFE251jSqwQoGlqk.jpg",
        "tint": "80 59 54",
        "linkBg": "rgb(28 21 19 / 0.45)",
        "pickReason": "마음이 복잡할 때 유쾌하게 긴장 풀며 보기 좋은 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "어느 날 결혼생활에 극한의 미션이 떨어진다면? 아내에게 과거를 숨긴 채 베테랑 주부로 살아가는 전직 요원. 뜻하지 않게 위험한 임무에 얽히게 되는데, 어느새 형사인 아내까지 함께 휘말리고 만다.",
        "rating": {
          "votes": "179",
          "score": "6.9"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "421928",
        "titleKo": "럭키",
        "year": "2016",
        "genre": "액션",
        "runtime": 112,
        "lines": [
          "삶에 지친 마음을",
          "웃게 하는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/32ZO0IREGvASVhb2XPnlYNgkCtX.jpg",
        "tint": "54 54 53",
        "linkBg": "rgb(19 19 19 / 0.45)",
        "pickReason": "삶에 지친 마음을 웃게 하는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "냉혹한 킬러 형욱은 사건 처리 후 우연히 들른 목욕탕에서 비누를 밟고 넘어져 과거의 기억을 잃게 된다. 인기도, 삶의 의욕도 없어 죽기로 결심한 무명배우 재성은 신변 정리를 위해 들른 목욕탕에서 그런 형욱을 보게 되고, 자신과 그의 목욕탕 키를 바꿔 도망친다.",
        "rating": {
          "votes": "155",
          "score": "7.2"
        },
        "otts": [
          "netflix",
          "disney",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "34544",
        "titleKo": "A-특공대",
        "year": "2010",
        "genre": "액션",
        "runtime": 117,
        "lines": [
          "답답한 마음을 통쾌한 작전으로",
          "날려버리고 싶은 날 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xfwEfo7EKXU8Urz0s5RmR8jqodR.jpg",
        "tint": "65 36 32",
        "linkBg": "rgb(23 13 11 / 0.45)",
        "pickReason": "답답한 마음을 통쾌한 작전으로 날려버리고 싶은 날 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "기발한 작전의 달인 한니발은 화려한 언변을 지닌 멋쟁이, 강력한 주먹의 비에이, 대담한 조종사 머독과 함께 위험한 임무를 수행한다. 이라크에서 도난당한 달러 인쇄판을 회수하던 네 사람은 뜻밖의 배신으로 작전 실패의 책임을 뒤집어쓴다.",
        "rating": {
          "votes": "5.2천",
          "score": "6.4"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "8835",
        "titleKo": "금발이 너무해",
        "year": "2001",
        "genre": "코미디",
        "runtime": 96,
        "lines": [
          "세상이 나를 가볍게 볼 때 스스로를",
          "더 믿게 되는 코미디예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fN3beo2iwZqXGJXYBVJ6t1E5mD2.jpg",
        "tint": "80 77 80",
        "linkBg": "rgb(28 27 28 / 0.45)",
        "pickReason": "세상이 나를 가볍게 볼 때 스스로를 더 믿게 되는 코미디예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "패션과 사교에 자신 있는 대학생 엘르는 남자친구 워너와의 결혼을 기대하지만, 진지한 미래에 어울리지 않는다는 이유로 이별을 통보받는다. 자존심이 상한 그녀는 워너의 마음을 되찾겠다는 목표로 공부에 매달려 그와 같은 하버드 로스쿨에 입학한다.",
        "rating": {
          "votes": "4.8천",
          "score": "6.8"
        },
        "otts": [
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "560527",
        "titleKo": "내안의 그놈",
        "year": "2019",
        "genre": "판타지",
        "runtime": 122,
        "lines": [
          "웃음이 필요할 때 가볍게",
          "즐기기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ofhf0Tn7hnBtboiUEuVj5IZyD3g.jpg",
        "tint": "80 68 66",
        "linkBg": "rgb(28 24 23 / 0.45)",
        "pickReason": "웃음이 필요할 때 가볍게 즐기기 좋은 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "옥상에서 떨어진 고등학생 동현이 길을 가던 엘리트 아재 판수를 덮치면서 제대로 바뀐다!? 게다가 판수는 동현의 몸으로 첫사랑 미선과 존재도 몰랐던 딸 현정을 만나게 되는데… 대유잼의 향연, 넌 이미 웃고 있다!",
        "rating": {
          "votes": "159",
          "score": "7.7"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "82690",
        "titleKo": "주먹왕 랄프",
        "year": "2012",
        "genre": "가족",
        "runtime": 108,
        "lines": [
          "나만의 자리를 찾고 싶을 때",
          "떠오르는 신나는 모험이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2wVcx484rbNsmP07SRCLdpGtOjM.jpg",
        "tint": "42 25 25",
        "linkBg": "rgb(15 9 9 / 0.45)",
        "pickReason": "나만의 자리를 찾고 싶을 때 떠오르는 신나는 모험이에요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "8비트 게임 ‘다고쳐 펠릭스’에서 건물을 부수는 악당 주먹왕 랄프. 30년째 매일같이 건물을 부수며 직업에 충실해왔지만, 악당이라는 이유로 누구도 그를 좋아하지 않는다.",
        "rating": {
          "votes": "1.3만",
          "score": "7.4"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "38055",
        "titleKo": "메가마인드",
        "year": "2010",
        "genre": "애니메이션",
        "runtime": 95,
        "lines": [
          "허전하거나 심심한 마음일 때",
          "어울리는 유쾌한 애니메이션."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/889qsylbt5Y1TGnwaiKiCcEDaIh.jpg",
        "tint": "80 71 24",
        "linkBg": "rgb(28 25 8 / 0.45)",
        "pickReason": "허전하거나 심심한 마음일 때 어울리는 유쾌한 애니메이션.",
        "skipReason": "지금은 볼 수 있는 곳을 찾지 못해서 뺐어요.",
        "overview": "메트로시티의 막강 라이벌 메트로맨과 메가마인드! 도시의 영웅 메트로맨과 달리 슈퍼 악당 메가마인드는 모든 사람들이 두려워하는 대상. 그러던 어느 날... 꼭 한번 메트로맨을 이기고 싶었던 메가마인드는 회심의 일격을 가하고 얼떨결에 메트로맨을 제거하는데 성공한다.",
        "rating": {
          "votes": "7.8천",
          "score": "7.0"
        },
        "otts": []
      },
      {
        "id": "648579",
        "titleKo": "미친 능력",
        "year": "2022",
        "genre": "액션",
        "runtime": 107,
        "lines": [
          "닉 케이지의 유쾌한 자기 패러디가",
          "반가운 사람에게 잘 맞아요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5x5bPbnW9bS2QbNnc7bjmljuS14.jpg",
        "tint": "80 65 59",
        "linkBg": "rgb(28 23 21 / 0.45)",
        "pickReason": "닉 케이지의 유쾌한 자기 패러디가 반가운 사람에게 잘 맞아요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "이번에는 진짜 제대로 컴백? 왕년에 잘나가던 슈퍼스타에서 누구에게도 인정받지 못하는 빚쟁이 신세가 된 ‘닉 케이지’ 그런 그에게 생일 파티 참석을 조건으로 기꺼이 백만 달러를 주겠다는 슈퍼팬 ‘하비’ 가 등장한다.",
        "rating": {
          "votes": "2.7천",
          "score": "6.8"
        },
        "otts": []
      },
      {
        "id": "20453",
        "titleKo": "세 얼간이",
        "year": "2009",
        "genre": "드라마",
        "runtime": 171,
        "lines": [
          "성적과 취업 압박에 지쳤을 때",
          "웃음과 울림을 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/9zQdFVyDoXqFmGYXp4obna6FEMh.jpg",
        "tint": "80 71 66",
        "linkBg": "rgb(28 25 23 / 0.45)",
        "pickReason": "성적과 취업 압박에 지쳤을 때 웃음과 울림을 주는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 51분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "천재들만 간다는 일류 명문대 ICE, 성적과 취업만을 강요하는 학교를 발칵 뒤집어 놓은 대단한 녀석 란초! 아버지가 정해준 꿈, ‘공학자’가 되기 위해 정작 본인이 좋아하는 일은 포기하고 공부만 하는 파파보이 파르한! 찢어지게 가난한 집, 병든 아버지와 식구들을 책임지…",
        "rating": {
          "votes": "2.9천",
          "score": "8.0"
        },
        "otts": []
      }
    ]
  ],
  "angry/laugh": [
    [
      {
        "id": "2976",
        "titleKo": "헤어스프레이",
        "year": "2007",
        "genre": "코미디",
        "runtime": 116,
        "lines": [
          "기분이 가라앉을 때",
          "들썩이게 해줄 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i5eAYyMmt0SR0wuOTidfX6NEbNR.jpg",
        "tint": "80 73 71",
        "linkBg": "rgb(28 26 25 / 0.45)",
        "pickReason": "기분이 가라앉을 때 들썩이게 해줄 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "1962년 볼티모어, 춤을 사랑하는 트레이시는 매일 친구 페니와 텔레비전 앞에 앉아 인기 댄스 프로그램의 무대에 서는 꿈을 꾼다. 출연자를 뽑는 오디션에 도전하지만, 방송국 매니저 벨마는 그녀의 몸매와 인종차별에 반대하는 태도를 이유로 문을 닫아 버린다.",
        "rating": {
          "votes": "2.7천",
          "score": "6.7"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "64328",
        "titleKo": "머펫 대소동",
        "year": "2011",
        "genre": "코미디",
        "runtime": 103,
        "lines": [
          "머펫과 옛 친구가 그리울",
          "때 가볍게 웃고 싶어져요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h5N6x5gS45wAALt5fsWVn0oCYQR.jpg",
        "tint": "80 78 77",
        "linkBg": "rgb(28 27 27 / 0.45)",
        "pickReason": "머펫과 옛 친구가 그리울 때 가볍게 웃고 싶어져요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "어린 시절부터 ‘머펫 쇼’를 좋아하던 월터와 게리. 친한 친구 한명 없이 오직 동생 게리만을 친구로 둔 월터는 동생 게리와 그의 여자 친구 기념일에도 같이 여행을 가야하는 불쌍한 처지다.",
        "rating": {
          "votes": "1.8천",
          "score": "6.7"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "8835",
        "titleKo": "금발이 너무해",
        "year": "2001",
        "genre": "코미디",
        "runtime": 96,
        "lines": [
          "세상이 나를 가볍게 볼 때 스스로를",
          "더 믿게 되는 코미디예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fN3beo2iwZqXGJXYBVJ6t1E5mD2.jpg",
        "tint": "80 77 80",
        "linkBg": "rgb(28 27 28 / 0.45)",
        "pickReason": "세상이 나를 가볍게 볼 때 스스로를 더 믿게 되는 코미디예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "패션과 사교에 자신 있는 대학생 엘르는 남자친구 워너와의 결혼을 기대하지만, 진지한 미래에 어울리지 않는다는 이유로 이별을 통보받는다. 자존심이 상한 그녀는 워너의 마음을 되찾겠다는 목표로 공부에 매달려 그와 같은 하버드 로스쿨에 입학한다.",
        "rating": {
          "votes": "4.8천",
          "score": "6.8"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "497828",
        "titleKo": "슬픔의 삼각형",
        "year": "2022",
        "genre": "코미디",
        "runtime": 147,
        "lines": [
          "계급 풍자에 쓴웃음 짓고",
          "싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/cfaMn1kURQXQbEDAr79hzAO4d1a.jpg",
        "tint": "80 74 68",
        "linkBg": "rgb(28 26 24 / 0.45)",
        "pickReason": "계급 풍자에 쓴웃음 짓고 싶을 때 어울려요.",
        "skipReason": "좋은 영화지만 2시간 27분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "호화 크루즈에 협찬으로 승선한 인플루언서 모델 커플. 각양각색의 부자들과 휴가를 즐기던 사이, 뜻밖의 사건으로 배가 전복되고 8명만이 간신히 무인도에 도착한다. 할 줄 아는 거라곤 구조 대기뿐인 사람들. 이때 존재감을 드러내는 건...",
        "rating": {
          "votes": "3.1천",
          "score": "7.0"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "490132",
        "titleKo": "그린 북",
        "year": "2018",
        "genre": "드라마",
        "runtime": 130,
        "lines": [
          "서로를 알아 가며 편견을 넘는",
          "여정이 반가운 사람에게 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dyqQ12gZGwl5Y0R9UsLBDkZWOUA.jpg",
        "tint": "47 76 80",
        "linkBg": "rgb(16 27 28 / 0.45)",
        "pickReason": "서로를 알아 가며 편견을 넘는 여정이 반가운 사람에게 어울려요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "1962년 뉴욕에서 일자리를 잃은 토니는 거친 입담과 주먹에 자신이 있지만, 유명 피아니스트 돈 셜리가 내민 제안은 낯설다. 남부 순회공연의 운전기사이자 경호원이 되어 달라는 제안을 받아들인 그는 우아하고 엄격한 셜리와 여행을 시작한다.",
        "rating": {
          "votes": "1.3만",
          "score": "8.2"
        },
        "otts": [
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "9470",
        "titleKo": "쿵푸 허슬",
        "year": "2004",
        "genre": "액션",
        "runtime": 99,
        "lines": [
          "통쾌한 액션과 웃음으로 기분",
          "전환하고 싶은 날 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rX8XXAMyMGZRDhEgG1cmwXmxjZU.jpg",
        "tint": "80 59 33",
        "linkBg": "rgb(28 21 12 / 0.45)",
        "pickReason": "통쾌한 액션과 웃음으로 기분 전환하고 싶은 날 어울려요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "도끼파가 거리를 장악한 상하이에서, 가난해 빼앗길 것도 없는 돼지촌은 소란스러운 일상을 이어간다. 조직의 일원이 되어 폼 나게 살고 싶은 소심한 건달은 친구와 함께 마을을 찾아와 도끼파를 사칭하며 주민들을 위협한다.",
        "rating": {
          "votes": "3.4천",
          "score": "7.5"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "430214",
        "titleKo": "밤은 짧아 걸어 아가씨야",
        "year": "2017",
        "genre": "코미디",
        "runtime": 93,
        "lines": [
          "설렘이 필요할 때 즐기기",
          "좋은 판타지 로맨스예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i1iNwBM9DrwhGsK95R7WvmLKpOU.jpg",
        "tint": "80 63 62",
        "linkBg": "rgb(28 22 22 / 0.45)",
        "pickReason": "설렘이 필요할 때 즐기기 좋은 판타지 로맨스예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "\"아, 선배! 또 만났네요.\" \"어쩌다 지나가는 길이었어.\" 천진난만한 검은 머리 아가씨를 남몰래 좋아하는 선배는 오늘도 그녀의 관심을 받기 위해 우연을 가장한 *최대한 그녀의 눈앞에서 알짱거리기, 일명 최눈알 작전을 이어간다.",
        "rating": {
          "votes": "268",
          "score": "7.4"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "872",
        "titleKo": "사랑은 비를 타고",
        "year": "1952",
        "genre": "코미디",
        "runtime": 102,
        "lines": [
          "사랑과 웃음이 필요한 날 보기",
          "좋은 유쾌한 고전 뮤지컬이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xF6VrA1PZHd6IcypGpjmQ3UgLXx.jpg",
        "tint": "69 80 66",
        "linkBg": "rgb(24 28 23 / 0.45)",
        "pickReason": "사랑과 웃음이 필요한 날 보기 좋은 유쾌한 고전 뮤지컬이에요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "1920년대 할리우드, 무성영화 스타 돈 록우드는 여배우 리나와 인기 있는 짝을 이루지만 스크린 밖에서는 그녀의 일방적인 관심이 부담스럽다. 팬들을 피해 달아나다 만난 배우 지망생 캐시는 그의 유명세에 아랑곳하지 않고 연기를 비판해 뜻밖의 인상을 남긴다.",
        "rating": {
          "votes": "3.7천",
          "score": "8.1"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "335797",
        "titleKo": "씽",
        "year": "2016",
        "genre": "애니메이션",
        "runtime": 108,
        "lines": [
          "꿈이 흐려질 때 힘이",
          "되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kKDXw5uRCioD522P1skH49YLNAH.jpg",
        "tint": "45 57 80",
        "linkBg": "rgb(16 20 28 / 0.45)",
        "pickReason": "꿈이 흐려질 때 힘이 되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "관객이 끊긴 극장을 지키려는 코알라 버스터 문은 노래 경연으로 다시 한번 객석을 채우겠다는 계획을 세운다. 하지만 전단지의 실수로 천 달러였던 상금이 십만 달러가 되면서, 저마다 꿈을 품은 동물들이 극장 앞으로 몰려든다.",
        "rating": {
          "votes": "8.7천",
          "score": "7.1"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "575718",
        "titleKo": "해치지않아",
        "year": "2020",
        "genre": "코미디",
        "runtime": 117,
        "lines": [
          "지친 날 가볍게 웃고 싶어질",
          "때 보기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fZq0zMcQakkMV3ap7bRvtq0qJoD.jpg",
        "tint": "80 60 45",
        "linkBg": "rgb(28 21 16 / 0.45)",
        "pickReason": "지친 날 가볍게 웃고 싶어질 때 보기 좋은 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "생계형 수습 변호사 태수에게 찾아온 일생일대의 기회, 위기의 동물원 동산파크를 구하라! 동산파크의 새 원장이 된 그는 손님은커녕 동물조차 없는 동물원을 살리기 위해 직원들에게 동물로 위장근무 하자는 기상천외한 제안을 한다.",
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "1139817",
        "titleKo": "무도실무관",
        "year": "2024",
        "genre": "액션",
        "runtime": 108,
        "lines": [
          "범죄 막는 무술 유단자와",
          "보호관찰관의 활약이 통쾌해요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jiihI4Fmu8fUhXllfPX4F8VPG2N.jpg",
        "tint": "80 66 49",
        "linkBg": "rgb(28 23 17 / 0.45)",
        "pickReason": "범죄 막는 무술 유단자와 보호관찰관의 활약이 통쾌해요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "힘든 사람을 그냥 지나치지 못하는 무술 유단자 이정도. 보호관찰관 김선민이 그런 정도를 알아보고 ‘무도실무관’을 권한다. 이제 전자발찌 대상자를 감시하며 범죄를 예방하는 그들의 활약이 펼쳐진다.",
        "rating": {
          "votes": "390",
          "score": "7.7"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "453127",
        "titleKo": "청년경찰",
        "year": "2017",
        "genre": "코미디",
        "runtime": 109,
        "lines": [
          "친구와 웃으며 짜릿한 활약을 즐기고",
          "싶은 날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/q80MQrVj8NivteUXd3PHbVsaeAY.jpg",
        "tint": "77 77 80",
        "linkBg": "rgb(27 27 28 / 0.45)",
        "pickReason": "친구와 웃으며 짜릿한 활약을 즐기고 싶은 날 어울리는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "몸부터 움직이는 기준과 이론을 먼저 떠올리는 희열은 성격은 달라도 경찰대에서 함께 훈련하며 가까워진 친구다. 오랜만에 외출한 밤, 두 사람은 거리에서 한 여성이 납치되는 장면을 목격하고 배운 대로 경찰에 신고한다.",
        "rating": {
          "votes": "263",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "460668",
        "titleKo": "아이 필 프리티",
        "year": "2018",
        "genre": "코미디",
        "runtime": 110,
        "lines": [
          "자존감이 떨어진 순간, 나를",
          "새롭게 보게 하는 유쾌한 이야기."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5tw2FTUOBIyg6BcEtE5N2Dxut2N.jpg",
        "tint": "80 61 61",
        "linkBg": "rgb(28 21 21 / 0.45)",
        "pickReason": "자존감이 떨어진 순간, 나를 새롭게 보게 하는 유쾌한 이야기.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "뛰어난 패션센스에 매력적인 성격이지만 통통한 몸매가 불만인 르네, 예뻐지기만 하면 뭐든 다 할 수 있을 것만 같다. 하늘에 온 마음을 담아 간절히 소원을 빌지만 당연히 달라지는 건 1%도 없고. 오늘도 헬스클럽에서 스피닝에 열중하는 르네.",
        "rating": {
          "votes": "2.2천",
          "score": "6.4"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      }
    ]
  ],
  "angry/comfort": [
    [
      {
        "id": "48034",
        "titleKo": "프렌즈 : 하얀 거짓말",
        "year": "2010",
        "genre": "코미디",
        "runtime": 154,
        "lines": [
          "친구 사이의 서툰 마음과 서운함이",
          "떠오를 때 천천히 보기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/VPITaNvzSD0bvxhYaUk72IRmf5.jpg",
        "tint": "80 73 70",
        "linkBg": "rgb(28 26 25 / 0.45)",
        "pickReason": "친구 사이의 서툰 마음과 서운함이 떠오를 때 천천히 보기 좋은 영화예요.",
        "skipReason": "좋은 영화지만 2시간 34분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "오랜 친구들은 해마다 프랑스 남부에 있는 맥스의 별장에 모여 바다와 식탁을 함께하며 일상에서 벗어난 시간을 즐겨왔다. 그러나 휴가를 앞두고 친구 루도가 파리에서 교통사고를 당해 위독해지면서, 늘 당연했던 여행 계획에 무거운 그림자가 드리운다.",
        "rating": {
          "votes": "1.7천",
          "score": "7.1"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "637920",
        "titleKo": "7번방의 기적",
        "year": "2019",
        "genre": "드라마",
        "runtime": 132,
        "lines": [
          "억울한 처지 속에서도 따뜻한",
          "연대가 마음을 보듬는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/sOfUbzu6OUL5cscGODPdpHn9C1g.jpg",
        "tint": "80 71 62",
        "linkBg": "rgb(28 25 22 / 0.45)",
        "pickReason": "억울한 처지 속에서도 따뜻한 연대가 마음을 보듬는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "교도소 7번 방. 지능이 예닐곱 살 수준인 남자가 이곳에 들어왔다. 아동 살해 누명을 쓰고 사형을 기다리지만 그에겐 아끼는 딸이 있다. 감방 동료들이 준비한 특별 선물로 딸과 재회한 남자. 하지만 계속 함께하려면 무죄를 밝혀야 한다.",
        "rating": {
          "votes": "4.6천",
          "score": "8.2"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "111969",
        "titleKo": "스턱 인 러브",
        "year": "2013",
        "genre": "드라마",
        "runtime": 97,
        "lines": [
          "사랑과 가족 사이의 서툰 마음을",
          "토닥이고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bJzALRv5Kt2EP7dtLRViiILL0Pn.jpg",
        "tint": "80 34 32",
        "linkBg": "rgb(28 12 11 / 0.45)",
        "pickReason": "사랑과 가족 사이의 서툰 마음을 토닥이고 싶을 때 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "유명 작가 ‘윌리엄’(그렉 키니어)은 전 부인 ‘에리카’(제니퍼 코넬리)와의 이혼 후에도 그녀를 포기하지 못하고, 다른 사람과 새롭게 시작한 그녀의 집에 찾아가 먼발치에서 훔쳐본다.",
        "rating": {
          "votes": "2.1천",
          "score": "7.4"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "448491",
        "titleKo": "리틀 포레스트",
        "year": "2018",
        "genre": "드라마",
        "runtime": 103,
        "lines": [
          "마음이 바쁘고 복잡할 때 천천히",
          "쉬어가기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/adoiOpcuBUKeEqfzLqY47VBZN86.jpg",
        "tint": "80 76 71",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "마음이 바쁘고 복잡할 때 천천히 쉬어가기 좋은 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "서울에서 임용고시를 준비하던 혜원은 어느 겨울, 문득 짐을 챙겨 고향 미성리로 향한다. 집에 도착한 그녀가 가장 먼저 한 일은 꽝꽝 언 땅에 묻힌 배추를 꺼내 얼큰한 배춧국을 끓여먹는 것. 그날부터 혜원의 자급자족 농촌 라이프가 시작된다.",
        "rating": {
          "votes": "190",
          "score": "7.6"
        },
        "otts": [
          "netflix"
        ]
      }
    ],
    [
      {
        "id": "420814",
        "titleKo": "곰돌이 푸 다시 만나 행복해",
        "year": "2018",
        "genre": "모험",
        "runtime": 104,
        "lines": [
          "바쁜 일상에 지친 마음을 느긋하게",
          "달래 주는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/aRgqTDrxZtq1YkZx5OUlZiqL3AX.jpg",
        "tint": "80 75 69",
        "linkBg": "rgb(28 26 24 / 0.45)",
        "pickReason": "바쁜 일상에 지친 마음을 느긋하게 달래 주는 따뜻한 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "어린 시절 숲속 친구들과 헤어졌던 크리스토퍼 로빈은 런던에서 직장과 가족을 책임지는 어른이 되었지만, 일에 쫓겨 아내와 딸에게 마음을 쓰지 못한다. 회사에서 큰 폭의 비용 절감안을 요구받은 그는 가족과의 주말 여행마저 포기하고 혼자 남아 해결책을 고민한다.",
        "rating": {
          "votes": "3.0천",
          "score": "7.3"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "501907",
        "titleKo": "뷰티풀 데이 인 더 네이버후드",
        "year": "2019",
        "genre": "역사",
        "runtime": 109,
        "lines": [
          "가족에게 서운하고 답답할 때",
          "다정함이 위로가 되는 영화."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/pJI6WWnvsVrMWp8hwMV8B0dQhKk.jpg",
        "tint": "72 80 80",
        "linkBg": "rgb(25 28 28 / 0.45)",
        "pickReason": "가족에게 서운하고 답답할 때 다정함이 위로가 되는 영화.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "1998년, 날카롭고 냉소적인 글로 이름난 잡지 기자 로이드는 영웅을 주제로 한 특집 기사를 위해 미국의 대표 어린이 프로그램 진행자 프레드 로저스를 인터뷰하라는 지시를 받는다.",
        "rating": {
          "votes": "1.8천",
          "score": "7.0"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "9560",
        "titleKo": "구름 속의 산책",
        "year": "1995",
        "genre": "드라마",
        "runtime": 103,
        "lines": [
          "사랑과 가족의 온기가 그리울",
          "때 위로가 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jLhbtlOiYp1j4yHx35buKd9TOf9.jpg",
        "tint": "80 57 43",
        "linkBg": "rgb(28 20 15 / 0.45)",
        "pickReason": "사랑과 가족의 온기가 그리울 때 위로가 되는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "전쟁에서 돌아온 폴은 낯설어진 결혼 생활과 지워지지 않는 기억을 안고 초콜릿을 팔기 위해 길을 나선다. 여행 중 만난 빅토리아는 연인에게 버림받은 채 임신한 몸으로 고향에 돌아가며, 엄격한 아버지에게 사실을 알릴 일을 두려워한다.",
        "rating": {
          "votes": "1.2천",
          "score": "7.4"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "4348",
        "titleKo": "오만과 편견",
        "year": "2005",
        "genre": "드라마",
        "runtime": 128,
        "lines": [
          "첫인상 너머의 마음을",
          "알아갈 때 잘 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rgKfvG0PgJBIPR6cNICukRnfMga.jpg",
        "tint": "80 55 80",
        "linkBg": "rgb(28 19 28 / 0.45)",
        "pickReason": "첫인상 너머의 마음을 알아갈 때 잘 어울려요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "영국 시골에서 네 자매와 살아가는 엘리자베스 베넷은 조건보다 진심으로 사랑하는 사람과 결혼하기를 바란다. 부유한 청년 빙리가 이웃 저택에 들어오자 어머니는 딸들의 혼사에 들뜨지만, 엘리자베스는 그의 친구 다아시에게 반감을 느낀다.",
        "rating": {
          "votes": "9.1천",
          "score": "8.1"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "387426",
        "titleKo": "옥자",
        "year": "2017",
        "genre": "모험",
        "runtime": 120,
        "lines": [
          "동물과 기업의 관계를 떠올리며",
          "마음이 복잡해질 때 볼 만해요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/miHNA5DcheO7ax2qon9CmC7qa9j.jpg",
        "tint": "44 44 41",
        "linkBg": "rgb(15 15 14 / 0.45)",
        "pickReason": "동물과 기업의 관계를 떠올리며 마음이 복잡해질 때 볼 만해요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "강원도 산골에서 할아버지와 사는 미자에게 거대한 동물 옥자는 어린 시절부터 함께 뛰놀며 자란 가장 가까운 친구다. 둘만의 평온한 생활은 옥자를 길러 온 사업의 주인인 글로벌 기업 미란도가 찾아오면서 갑자기 끝난다.",
        "rating": {
          "votes": "4.7천",
          "score": "7.3"
        },
        "otts": [
          "netflix"
        ]
      }
    ],
    [
      {
        "id": "9428",
        "titleKo": "로얄 테넌바움",
        "year": "2001",
        "genre": "코미디",
        "runtime": 110,
        "lines": [
          "가족과 화해가 서툰 사람에게",
          "위로가 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fTw4rK5lqB16DYjyhx9TyP0hQOw.jpg",
        "tint": "80 54 54",
        "linkBg": "rgb(28 19 19 / 0.45)",
        "pickReason": "가족과 화해가 서툰 사람에게 위로가 되는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "테넌바움가의 세 남매는 어려서 사업과 글쓰기, 테니스에서 남다른 재능을 보이며 화려한 미래를 약속받았다. 그러나 부모의 결별과 세월이 남긴 실패 속에서 차스는 아내를 잃은 불안에 갇히고, 마고와 리치도 각자의 삶에서 길을 잃는다.",
        "rating": {
          "votes": "5.3천",
          "score": "7.5"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "77338",
        "titleKo": "언터처블: 1%의 우정",
        "year": "2011",
        "genre": "드라마",
        "runtime": 112,
        "lines": [
          "삶이 답답할 때 웃음과 정을",
          "건네는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4oOf3pmDD5rMNQGgsf7zMbFKtKC.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "삶이 답답할 때 웃음과 정을 건네는 따뜻한 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "사고로 사지가 마비된 부유한 필립은 자신을 돌볼 사람을 구하던 중, 실업급여에 필요한 서명만 받으러 온 청년 드리스를 만난다. 간병 경험도 면접 예절에도 관심 없는 드리스의 거침없는 태도는 오히려 늘 조심스러운 시선을 받아 온 필립의 호기심을 자극한다.",
        "rating": {
          "votes": "1.9만",
          "score": "8.3"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "72570",
        "titleKo": "서약",
        "year": "2012",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "기억이 사라진 사랑을 다시",
          "되짚는 마음에 공감돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rjHc33xVVEgpbPg6vDjGcZfQSNv.jpg",
        "tint": "65 68 80",
        "linkBg": "rgb(23 24 28 / 0.45)",
        "pickReason": "기억이 사라진 사랑을 다시 되짚는 마음에 공감돼요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "서로를 사랑하며 결혼생활을 이어 가던 페이지와 레오는 뜻밖의 교통사고를 당하고, 페이지는 오랜 의식 불명 끝에 눈을 뜬다. 아내가 깨어났다는 기쁨도 잠시, 레오는 그녀가 자신과 함께 보낸 시간은 물론 결혼했다는 사실조차 기억하지 못한다는 것을 알게 된다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.2"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "1064486",
        "titleKo": "달팽이의 회고록",
        "year": "2024",
        "genre": "애니메이션",
        "runtime": 94,
        "lines": [
          "달팽이의 회고록은 외로운 마음에",
          "다정하게 스며드는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3KcdpigleJPQu1Z0Y0RlspayHlQ.jpg",
        "tint": "77 47 32",
        "linkBg": "rgb(27 16 11 / 0.45)",
        "pickReason": "달팽이의 회고록은 외로운 마음에 다정하게 스며드는 애니메이션이에요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "'그레이스'는 자신의 달팽이, '실비아'에게 살아온 이야기를 시작한다. 잦은 병치레, 수면무호흡증으로 언제 위험해질지 모르는 알코올 중독자 아빠, 또래 친구들의 괴롭힘… 씁쓸한 유년 시절 유일한 빛이자 영웅이 되어준 건 쌍둥이 '길버트'이다.",
        "rating": {
          "votes": "859",
          "score": "8.1"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "237791",
        "titleKo": "그의 시선",
        "year": "2014",
        "genre": "드라마",
        "runtime": 96,
        "lines": [
          "자유와 사랑을 향한 마음이",
          "따뜻해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/mMSZyYMy1jMeeCWcD44RBJZAe2k.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "자유와 사랑을 향한 마음이 따뜻해지는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "시각 장애를 가진 레오나르도(레오)는 자신을 향한 엄마의 지나친 관심과 보호에서 벗어나 독립적인 삶을 살기위해 노력하는 10대 소년이다.",
        "rating": {
          "votes": "1.0천",
          "score": "7.9"
        },
        "otts": [
          "watcha"
        ]
      }
    ]
  ],
  "lonely/comfort": [
    [
      {
        "id": "153",
        "titleKo": "사랑도 통역이 되나요?",
        "year": "2003",
        "genre": "드라마",
        "runtime": 102,
        "lines": [
          "외롭고 복잡한 마음일 때",
          "다정한 위로가 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rGyDyUyepFIdFQLnzBelp3vsSaB.jpg",
        "tint": "80 64 52",
        "linkBg": "rgb(28 22 18 / 0.45)",
        "pickReason": "외롭고 복잡한 마음일 때 다정한 위로가 되는 영화예요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "위스키 광고를 찍으러 도쿄에 온 중년 배우 밥 해리스는 낯선 언어와 빽빽한 촬영 일정 속에서 자신의 삶이 공허하게 느껴진다. 같은 호텔에는 사진가 남편을 따라온 샬롯이 머물지만, 바쁜 남편을 기다리는 시간마다 결혼과 앞날에 대한 의문이 쌓인다.",
        "rating": {
          "votes": "8.4천",
          "score": "7.4"
        },
        "otts": [
          "wavve"
        ]
      },
      {
        "id": "384748",
        "titleKo": "우리들",
        "year": "2016",
        "genre": "드라마",
        "runtime": 94,
        "lines": [
          "외롭고 친구 관계에 상처받은 이들에게",
          "조용한 공감을 건네는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/7yrq2FT4Vm4AtH7KFHeJrZp7Hes.jpg",
        "tint": "80 60 35",
        "linkBg": "rgb(28 21 12 / 0.45)",
        "pickReason": "외롭고 친구 관계에 상처받은 이들에게 조용한 공감을 건네는 영화예요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "언제나 혼자인 외톨이 선은 모두가 떠나고 홀로 교실에 남아있던 방학식 날, 전학생 지아를 만난다. 서로의 비밀을 나누며 순식간에 세상 누구보다 친한 사이가 된 선과 지아는 생애 가장 반짝이는 여름을 보내는데,개학 후 학교에서 만난 지아는 어쩐 일인지 선에게 차가운 얼굴…",
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "1007757",
        "titleKo": "뒤바뀐 친구들의 신비한 모험",
        "year": "2026",
        "genre": "모험",
        "runtime": 102,
        "lines": [
          "몸이 뒤바뀐 친구들의 신나는",
          "모험을 함께 떠나요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/uv0iRQXDbtWHo1zPk3TZNo4Biti.jpg",
        "tint": "80 77 76",
        "linkBg": "rgb(28 27 27 / 0.45)",
        "pickReason": "몸이 뒤바뀐 친구들의 신나는 모험을 함께 떠나요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "갑자기 몸이 뒤바뀌게 된 작은 숲속 생물과 위풍당당한 새. 일생일대의 모험을 헤쳐나가기 위해 어쩔 수 없이 힘을 합친다.",
        "rating": {
          "votes": "2.3천",
          "score": "8.8"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "501907",
        "titleKo": "뷰티풀 데이 인 더 네이버후드",
        "year": "2019",
        "genre": "역사",
        "runtime": 109,
        "lines": [
          "가족에게 서운하고 답답할 때",
          "다정함이 위로가 되는 영화."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/pJI6WWnvsVrMWp8hwMV8B0dQhKk.jpg",
        "tint": "72 80 80",
        "linkBg": "rgb(25 28 28 / 0.45)",
        "pickReason": "가족에게 서운하고 답답할 때 다정함이 위로가 되는 영화.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "1998년, 날카롭고 냉소적인 글로 이름난 잡지 기자 로이드는 영웅을 주제로 한 특집 기사를 위해 미국의 대표 어린이 프로그램 진행자 프레드 로저스를 인터뷰하라는 지시를 받는다.",
        "rating": {
          "votes": "1.8천",
          "score": "7.0"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "77117",
        "titleKo": "써니",
        "year": "2011",
        "genre": "드라마",
        "runtime": 135,
        "lines": [
          "친구들과의 빛나는 추억을 떠올리며",
          "마음이 포근해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/39fhpu9WfpvaEfE6UhuxaS93wOe.jpg",
        "tint": "80 60 51",
        "linkBg": "rgb(28 21 18 / 0.45)",
        "pickReason": "친구들과의 빛나는 추억을 떠올리며 마음이 포근해지는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 15분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "전라도 벌교 전학생 나미는 긴장하면 터져 나오는 사투리 탓에 첫날부터 날라리들의 놀림감이 된다. 이때 범상치 않는 포스의 친구들이 어리버리한 그녀를 도와주는데… 그들은 진덕여고 의리짱 춘화, 쌍꺼풀에 목숨 건 못난이 장미, 욕배틀 대표주자 진희, 괴력의 다구발 문학소녀…",
        "rating": {
          "votes": "199",
          "score": "7.8"
        },
        "otts": [
          "netflix",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "77338",
        "titleKo": "언터처블: 1%의 우정",
        "year": "2011",
        "genre": "드라마",
        "runtime": 112,
        "lines": [
          "삶이 답답할 때 웃음과 정을",
          "건네는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4oOf3pmDD5rMNQGgsf7zMbFKtKC.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "삶이 답답할 때 웃음과 정을 건네는 따뜻한 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "사고로 사지가 마비된 부유한 필립은 자신을 돌볼 사람을 구하던 중, 실업급여에 필요한 서명만 받으러 온 청년 드리스를 만난다. 간병 경험도 면접 예절에도 관심 없는 드리스의 거침없는 태도는 오히려 늘 조심스러운 시선을 받아 온 필립의 호기심을 자극한다.",
        "rating": {
          "votes": "1.9만",
          "score": "8.3"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "338729",
        "titleKo": "뷰티 인사이드",
        "year": "2015",
        "genre": "판타지",
        "runtime": 127,
        "lines": [
          "사람을 겉모습보다 마음으로 보고",
          "싶어질 때 떠오르는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i0jsrn3Ex3lvXMOTblABr6AYy1v.jpg",
        "tint": "80 71 72",
        "linkBg": "rgb(28 25 25 / 0.45)",
        "pickReason": "사람을 겉모습보다 마음으로 보고 싶어질 때 떠오르는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "자고 일어나면 다른 사람이 되는 남자가 있다. 매일 국적, 성별, 나이를 넘나드는 남자, 우진은 정체를 드러내지 않고 가구 디자이너로서 살아왔다. 그러던 어느 날, 가구 판매점에서 이수라는 여자를 만난 우진은 처음 사랑이라는 감정을 느낀다.",
        "rating": {
          "votes": "294",
          "score": "7.6"
        },
        "otts": [
          "netflix",
          "disney",
          "watcha"
        ]
      },
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "420814",
        "titleKo": "곰돌이 푸 다시 만나 행복해",
        "year": "2018",
        "genre": "모험",
        "runtime": 104,
        "lines": [
          "바쁜 일상에 지친 마음을 느긋하게",
          "달래 주는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/aRgqTDrxZtq1YkZx5OUlZiqL3AX.jpg",
        "tint": "80 75 69",
        "linkBg": "rgb(28 26 24 / 0.45)",
        "pickReason": "바쁜 일상에 지친 마음을 느긋하게 달래 주는 따뜻한 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "어린 시절 숲속 친구들과 헤어졌던 크리스토퍼 로빈은 런던에서 직장과 가족을 책임지는 어른이 되었지만, 일에 쫓겨 아내와 딸에게 마음을 쓰지 못한다. 회사에서 큰 폭의 비용 절감안을 요구받은 그는 가족과의 주말 여행마저 포기하고 혼자 남아 해결책을 고민한다.",
        "rating": {
          "votes": "3.0천",
          "score": "7.3"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "72570",
        "titleKo": "서약",
        "year": "2012",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "기억이 사라진 사랑을 다시",
          "되짚는 마음에 공감돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rjHc33xVVEgpbPg6vDjGcZfQSNv.jpg",
        "tint": "65 68 80",
        "linkBg": "rgb(23 24 28 / 0.45)",
        "pickReason": "기억이 사라진 사랑을 다시 되짚는 마음에 공감돼요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "서로를 사랑하며 결혼생활을 이어 가던 페이지와 레오는 뜻밖의 교통사고를 당하고, 페이지는 오랜 의식 불명 끝에 눈을 뜬다. 아내가 깨어났다는 기쁨도 잠시, 레오는 그녀가 자신과 함께 보낸 시간은 물론 결혼했다는 사실조차 기억하지 못한다는 것을 알게 된다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.2"
        },
        "otts": [
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "617882",
        "titleKo": "소울메이트",
        "year": "2023",
        "genre": "드라마",
        "runtime": 124,
        "lines": [
          "우정과 사랑 사이 엇갈린 마음을",
          "돌아보게 하는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xAKkGNENcRrwYDmqmXIaGPPELTm.jpg",
        "tint": "80 67 59",
        "linkBg": "rgb(28 23 21 / 0.45)",
        "pickReason": "우정과 사랑 사이 엇갈린 마음을 돌아보게 하는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "제주의 초등학교에서 처음 만난 날부터 미소와 하은은 서로를 단번에 알아본다. 바람처럼 자유로운 미소와 차분하게 제자리를 지키는 하은은 정반대의 성격이지만, 둘은 누구보다 가까운 단짝이 되어 함께 자란다.",
        "rating": {
          "votes": "112",
          "score": "8.0"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "1064486",
        "titleKo": "달팽이의 회고록",
        "year": "2024",
        "genre": "애니메이션",
        "runtime": 94,
        "lines": [
          "달팽이의 회고록은 외로운 마음에",
          "다정하게 스며드는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3KcdpigleJPQu1Z0Y0RlspayHlQ.jpg",
        "tint": "77 47 32",
        "linkBg": "rgb(27 16 11 / 0.45)",
        "pickReason": "달팽이의 회고록은 외로운 마음에 다정하게 스며드는 애니메이션이에요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "'그레이스'는 자신의 달팽이, '실비아'에게 살아온 이야기를 시작한다. 잦은 병치레, 수면무호흡증으로 언제 위험해질지 모르는 알코올 중독자 아빠, 또래 친구들의 괴롭힘… 씁쓸한 유년 시절 유일한 빛이자 영웅이 되어준 건 쌍둥이 '길버트'이다.",
        "rating": {
          "votes": "859",
          "score": "8.1"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "448491",
        "titleKo": "리틀 포레스트",
        "year": "2018",
        "genre": "드라마",
        "runtime": 103,
        "lines": [
          "마음이 바쁘고 복잡할 때 천천히",
          "쉬어가기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/adoiOpcuBUKeEqfzLqY47VBZN86.jpg",
        "tint": "80 76 71",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "마음이 바쁘고 복잡할 때 천천히 쉬어가기 좋은 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "서울에서 임용고시를 준비하던 혜원은 어느 겨울, 문득 짐을 챙겨 고향 미성리로 향한다. 집에 도착한 그녀가 가장 먼저 한 일은 꽝꽝 언 땅에 묻힌 배추를 꺼내 얼큰한 배춧국을 끓여먹는 것. 그날부터 혜원의 자급자족 농촌 라이프가 시작된다.",
        "rating": {
          "votes": "190",
          "score": "7.6"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "237791",
        "titleKo": "그의 시선",
        "year": "2014",
        "genre": "드라마",
        "runtime": 96,
        "lines": [
          "자유와 사랑을 향한 마음이",
          "따뜻해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/mMSZyYMy1jMeeCWcD44RBJZAe2k.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "자유와 사랑을 향한 마음이 따뜻해지는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "시각 장애를 가진 레오나르도(레오)는 자신을 향한 엄마의 지나친 관심과 보호에서 벗어나 독립적인 삶을 살기위해 노력하는 10대 소년이다.",
        "rating": {
          "votes": "1.0천",
          "score": "7.9"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "48034",
        "titleKo": "프렌즈 : 하얀 거짓말",
        "year": "2010",
        "genre": "코미디",
        "runtime": 154,
        "lines": [
          "친구 사이의 서툰 마음과 서운함이",
          "떠오를 때 천천히 보기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/VPITaNvzSD0bvxhYaUk72IRmf5.jpg",
        "tint": "80 73 70",
        "linkBg": "rgb(28 26 25 / 0.45)",
        "pickReason": "친구 사이의 서툰 마음과 서운함이 떠오를 때 천천히 보기 좋은 영화예요.",
        "skipReason": "좋은 영화지만 2시간 34분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "오랜 친구들은 해마다 프랑스 남부에 있는 맥스의 별장에 모여 바다와 식탁을 함께하며 일상에서 벗어난 시간을 즐겨왔다. 그러나 휴가를 앞두고 친구 루도가 파리에서 교통사고를 당해 위독해지면서, 늘 당연했던 여행 계획에 무거운 그림자가 드리운다.",
        "rating": {
          "votes": "1.7천",
          "score": "7.1"
        },
        "otts": [
          "watcha"
        ]
      }
    ]
  ],
  "lonely/cry": [
    [
      {
        "id": "86000",
        "titleKo": "오직 그대만",
        "year": "2011",
        "genre": "로맨스",
        "runtime": 106,
        "lines": [
          "마음의 상처를 안은 이에게",
          "위로가 되는 로맨스예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zqw49pO0FndPZL5LVkq85JCNIVH.jpg",
        "tint": "80 78 78",
        "linkBg": "rgb(28 27 27 / 0.45)",
        "pickReason": "마음의 상처를 안은 이에게 위로가 되는 로맨스예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "잘나가던 복서였지만 어두운 상처 때문에 마음을 굳게 닫아버린 철민. 시력을 잃어가고 있지만, 늘 밝고 씩씩한 정화. 좁은 주차박스에서 외로운 시간을 보내고 있던 철민에게 꽃 같은 그녀, 정화가 나타났다. 나보다 나를 더 사랑해주는 사람.",
        "rating": {
          "votes": "324",
          "score": "7.8"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "42190",
        "titleKo": "클래식",
        "year": "2003",
        "genre": "드라마",
        "runtime": 132,
        "lines": [
          "첫사랑의 설렘과 가족의 온기가",
          "그리운 날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dLK7Raz5FzNaIaTdWNORpLQUjwY.jpg",
        "tint": "80 77 63",
        "linkBg": "rgb(28 27 22 / 0.45)",
        "pickReason": "첫사랑의 설렘과 가족의 온기가 그리운 날 어울리는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "같은 대학에 다니는 지혜와 수경은 연극반 선배 상민을 좋아한다. 하지만 호들갑스런 수경이 상민에게 보낼 편지의 대필을 부탁하고, 지혜는 수경의 이름으로 상민을 향한 자신의 감정을 고백한다.",
        "rating": {
          "votes": "199",
          "score": "7.6"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "1466115",
        "titleKo": "오늘 밤, 세계에서 이 사랑이 사라진다 해도",
        "year": "2025",
        "genre": "로맨스",
        "runtime": 106,
        "lines": [
          "매일 기억이 사라지는 사랑이",
          "안타까울 때 떠올릴 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bMA6E5cu1QUMehjBZOjWjqQjhey.jpg",
        "tint": "80 66 49",
        "linkBg": "rgb(28 23 17 / 0.45)",
        "pickReason": "매일 기억이 사라지는 사랑이 안타까울 때 떠올릴 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "하루가 지나면 모든 기억이 사라지는 특별한 여고생. 그녀 앞에 조용하고 다정한 같은 반 남학생이 나타난다. 매일이 첫날처럼 새로운 그들의 사랑은 과연 피어날 수 있을까?",
        "rating": {
          "votes": "246",
          "score": "8.5"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "345920",
        "titleKo": "나는 사랑과 시간과 죽음을 만났다",
        "year": "2016",
        "genre": "드라마",
        "runtime": 97,
        "lines": [
          "가까운 사람을 잃고 마음이 닫힌 듯할",
          "때 조용히 곁에 두고 싶어져요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/eu4utkYTzgL0gtCaDybdrDuirar.jpg",
        "tint": "80 76 75",
        "linkBg": "rgb(28 27 26 / 0.45)",
        "pickReason": "가까운 사람을 잃고 마음이 닫힌 듯할 때 조용히 곁에 두고 싶어져요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "성공한 광고회사 경영자 하워드는 어린 딸을 잃은 뒤 사람들과의 관계를 끊고, 일에도 삶에도 마음을 두지 못한 채 지낸다. 그를 걱정하는 동료들은 회사를 지킬 방법까지 고민하지만, 어떤 위로나 설득도 닫힌 마음에 닿지 않는다.",
        "rating": {
          "votes": "5.6천",
          "score": "7.2"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "113",
        "titleKo": "봄 여름 가을 겨울 그리고 봄",
        "year": "2003",
        "genre": "드라마",
        "runtime": 103,
        "lines": [
          "마음이 복잡할 때 삶의",
          "순환을 돌아보게 돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kxldBREskmn4QKJyGzl7L5hDxdc.jpg",
        "tint": "80 80 80",
        "linkBg": "rgb(28 28 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 삶의 순환을 돌아보게 돼요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "깊은 산 속 호수 위에 떠 있는 작은 암자에서 노승과 어린 동자승이 함께 살아간다. 봄, 장난삼아 물고기와 개구리, 뱀에게 돌을 매단 아이는 노승에게서 그 업을 평생 마음에 지고 살게 될 것이라는 가르침을 듣는다.",
        "rating": {
          "votes": "1.3천",
          "score": "7.8"
        },
        "otts": [
          "wavve",
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "428449",
        "titleKo": "고스트 스토리",
        "year": "2017",
        "genre": "드라마",
        "runtime": 92,
        "lines": [
          "상실을 안은 이에게 조용히",
          "위로가 되는 영화입니다."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/znKng6YIRlmbBum5lSpx48KDJdq.jpg",
        "tint": "54 55 54",
        "linkBg": "rgb(19 19 19 / 0.45)",
        "pickReason": "상실을 안은 이에게 조용히 위로가 되는 영화입니다.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "사랑을 잃다 교외의 작고 낡은 집 - 작곡가인 C와 그의 연인 M은 조용하지만 단란한 일상을 보내고 있다. 어느 날, 갑작스런 사고로 C는 세상을 떠나고 홀로 남은 M은 무거운 슬픔에 잠긴다.",
        "rating": {
          "votes": "2.6천",
          "score": "7.1"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "345938",
        "titleKo": "오두막",
        "year": "2017",
        "genre": "드라마",
        "runtime": 132,
        "lines": [
          "상실을 안은 이에게",
          "위로가 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4iGBO9AHGgexljwpNhBUNtfZeKl.jpg",
        "tint": "68 77 80",
        "linkBg": "rgb(24 27 28 / 0.45)",
        "pickReason": "상실을 안은 이에게 위로가 되는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "가족 여행 중 막내딸을 잃은 맥은 돌이킬 수 없는 상실과 슬픔을 안고 살아가며, 이전과 같은 일상으로 돌아가지 못한다. 어느 날 그에게 파파라는 이름으로 서명된 편지가 도착하고, 딸을 잃은 사건과 연결된 외딴 오두막으로 오라는 초대가 적혀 있다.",
        "rating": {
          "votes": "2.3천",
          "score": "7.5"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "578209",
        "titleKo": "윤희에게",
        "year": "2019",
        "genre": "로맨스",
        "runtime": 105,
        "lines": [
          "엄마의 살아온 시간을",
          "헤아리게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fh8gZVe1gxrCfe8AI9eXrloiykJ.jpg",
        "tint": "44 57 80",
        "linkBg": "rgb(15 20 28 / 0.45)",
        "pickReason": "엄마의 살아온 시간을 헤아리게 되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "갓 수능을 마친 고등학교 3학년 새봄은 우편함에서 수상한 편지를 발견한다. 일본 북해도의 어느 마을에서 엄마를 향해 날아든, 절절한 연애 편지. 3년 전에 엄마와 이혼한 아빠도, 하나뿐인 삼촌도 엄마에 대해 잘 모르는 눈치다.",
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "713776",
        "titleKo": "혹시 내게 무슨 일이 생기면",
        "year": "2020",
        "genre": "드라마",
        "runtime": 12,
        "lines": [
          "아이를 잃은 부모의 슬픔",
          "곁을 지키는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/85tDhACvKDQxQoJhBYLvDU0ik1n.jpg",
        "tint": "80 79 78",
        "linkBg": "rgb(28 28 27 / 0.45)",
        "pickReason": "아이를 잃은 부모의 슬픔 곁을 지키는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "학교에서 누군가 총을 쏘았다. 아이가 희생됐다. 남겨진 부모의 나날. 공허한 시간은 끝도 없이 길기만 하다. 슬픔 속을 걷는 발걸음 끝에, 언젠가 다시 웃을 수 있을까.",
        "rating": {
          "votes": "1.0천",
          "score": "7.7"
        },
        "otts": [
          "netflix"
        ]
      }
    ],
    [
      {
        "id": "617882",
        "titleKo": "소울메이트",
        "year": "2023",
        "genre": "드라마",
        "runtime": 124,
        "lines": [
          "우정과 사랑 사이 엇갈린 마음을",
          "돌아보게 하는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xAKkGNENcRrwYDmqmXIaGPPELTm.jpg",
        "tint": "80 67 59",
        "linkBg": "rgb(28 23 21 / 0.45)",
        "pickReason": "우정과 사랑 사이 엇갈린 마음을 돌아보게 하는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "제주의 초등학교에서 처음 만난 날부터 미소와 하은은 서로를 단번에 알아본다. 바람처럼 자유로운 미소와 차분하게 제자리를 지키는 하은은 정반대의 성격이지만, 둘은 누구보다 가까운 단짝이 되어 함께 자란다.",
        "rating": {
          "votes": "112",
          "score": "8.0"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "565310",
        "titleKo": "페어웰",
        "year": "2019",
        "genre": "코미디",
        "runtime": 100,
        "lines": [
          "가족과 이별을 앞두고 복잡한",
          "마음이 들 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/raRXwrcitx9mTKM83CewUwrLJta.jpg",
        "tint": "61 71 80",
        "linkBg": "rgb(21 25 28 / 0.45)",
        "pickReason": "가족과 이별을 앞두고 복잡한 마음이 들 때 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "뉴욕에 사는 빌리와 그녀의 가족들은 할머니가 살날이 얼마 남지 않은 것을 알게 된다. 할머니에게는 그 사실을 비밀로 한 뒤, 이상하리만큼 갑작스런 결혼식을 핑계로 가족들이 할머니 댁에 모인다.",
        "rating": {
          "votes": "1.6천",
          "score": "7.4"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "492188",
        "titleKo": "결혼 이야기",
        "year": "2019",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "이별 뒤 복잡한 마음으로 지친",
          "사람에게 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/wpQl0jJp2vZ77eQ4m1Y4tuP9jF3.jpg",
        "tint": "80 70 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "이별 뒤 복잡한 마음으로 지친 사람에게 어울리는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "한때 스타였지만 지금은 남편에게 가려진 연극배우 니콜과 브로드웨이에서 잘나가는 연출가 찰리는 9년 여에 걸친 결혼 생활을 정리하고 이혼을 준비 중이다. 서로에 대한 존중으로 원만한 이혼을 계획하지만 합의 과정이 쉽지만은 않다.",
        "rating": {
          "votes": "7.6천",
          "score": "7.7"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "342470",
        "titleKo": "눈부신 세상 끝에서, 너와 나",
        "year": "2020",
        "genre": "로맨스",
        "runtime": 108,
        "lines": [
          "마음이 외롭고 복잡할 때",
          "곁에 두고 싶은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4SafxuMKQiw4reBiWKVZJpJn80I.jpg",
        "tint": "80 72 63",
        "linkBg": "rgb(28 25 22 / 0.45)",
        "pickReason": "마음이 외롭고 복잡할 때 곁에 두고 싶은 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "왜 그 애에겐 끌리는 걸까? 불안하고 상처 입은 두 십 대. 인디애나의 경이로운 장소들을 찾아다니면서, 전과는 다른 세상을 만난다. 밝고 아름다운 삶을 발견한다.",
        "rating": {
          "votes": "3.1천",
          "score": "7.6"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      }
    ]
  ],
  "lonely/laugh": [
    [
      {
        "id": "77117",
        "titleKo": "써니",
        "year": "2011",
        "genre": "드라마",
        "runtime": 135,
        "lines": [
          "친구들과의 빛나는 추억을 떠올리며",
          "마음이 포근해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/39fhpu9WfpvaEfE6UhuxaS93wOe.jpg",
        "tint": "80 60 51",
        "linkBg": "rgb(28 21 18 / 0.45)",
        "pickReason": "친구들과의 빛나는 추억을 떠올리며 마음이 포근해지는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 15분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "전라도 벌교 전학생 나미는 긴장하면 터져 나오는 사투리 탓에 첫날부터 날라리들의 놀림감이 된다. 이때 범상치 않는 포스의 친구들이 어리버리한 그녀를 도와주는데… 그들은 진덕여고 의리짱 춘화, 쌍꺼풀에 목숨 건 못난이 장미, 욕배틀 대표주자 진희, 괴력의 다구발 문학소녀…",
        "rating": {
          "votes": "199",
          "score": "7.8"
        },
        "otts": [
          "netflix",
          "tving"
        ]
      },
      {
        "id": "335797",
        "titleKo": "씽",
        "year": "2016",
        "genre": "애니메이션",
        "runtime": 108,
        "lines": [
          "꿈이 흐려질 때 힘이",
          "되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kKDXw5uRCioD522P1skH49YLNAH.jpg",
        "tint": "45 57 80",
        "linkBg": "rgb(16 20 28 / 0.45)",
        "pickReason": "꿈이 흐려질 때 힘이 되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "관객이 끊긴 극장을 지키려는 코알라 버스터 문은 노래 경연으로 다시 한번 객석을 채우겠다는 계획을 세운다. 하지만 전단지의 실수로 천 달러였던 상금이 십만 달러가 되면서, 저마다 꿈을 품은 동물들이 극장 앞으로 몰려든다.",
        "rating": {
          "votes": "8.7천",
          "score": "7.1"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "490132",
        "titleKo": "그린 북",
        "year": "2018",
        "genre": "드라마",
        "runtime": 130,
        "lines": [
          "서로를 알아 가며 편견을 넘는",
          "여정이 반가운 사람에게 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dyqQ12gZGwl5Y0R9UsLBDkZWOUA.jpg",
        "tint": "47 76 80",
        "linkBg": "rgb(16 27 28 / 0.45)",
        "pickReason": "서로를 알아 가며 편견을 넘는 여정이 반가운 사람에게 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "1962년 뉴욕에서 일자리를 잃은 토니는 거친 입담과 주먹에 자신이 있지만, 유명 피아니스트 돈 셜리가 내민 제안은 낯설다. 남부 순회공연의 운전기사이자 경호원이 되어 달라는 제안을 받아들인 그는 우아하고 엄격한 셜리와 여행을 시작한다.",
        "rating": {
          "votes": "1.3만",
          "score": "8.2"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "430214",
        "titleKo": "밤은 짧아 걸어 아가씨야",
        "year": "2017",
        "genre": "코미디",
        "runtime": 93,
        "lines": [
          "설렘이 필요할 때 즐기기",
          "좋은 판타지 로맨스예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i1iNwBM9DrwhGsK95R7WvmLKpOU.jpg",
        "tint": "80 63 62",
        "linkBg": "rgb(28 22 22 / 0.45)",
        "pickReason": "설렘이 필요할 때 즐기기 좋은 판타지 로맨스예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "\"아, 선배! 또 만났네요.\" \"어쩌다 지나가는 길이었어.\" 천진난만한 검은 머리 아가씨를 남몰래 좋아하는 선배는 오늘도 그녀의 관심을 받기 위해 우연을 가장한 *최대한 그녀의 눈앞에서 알짱거리기, 일명 최눈알 작전을 이어간다.",
        "rating": {
          "votes": "268",
          "score": "7.4"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "77338",
        "titleKo": "언터처블: 1%의 우정",
        "year": "2011",
        "genre": "드라마",
        "runtime": 112,
        "lines": [
          "삶이 답답할 때 웃음과 정을",
          "건네는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/4oOf3pmDD5rMNQGgsf7zMbFKtKC.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "삶이 답답할 때 웃음과 정을 건네는 따뜻한 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "사고로 사지가 마비된 부유한 필립은 자신을 돌볼 사람을 구하던 중, 실업급여에 필요한 서명만 받으러 온 청년 드리스를 만난다. 간병 경험도 면접 예절에도 관심 없는 드리스의 거침없는 태도는 오히려 늘 조심스러운 시선을 받아 온 필립의 호기심을 자극한다.",
        "rating": {
          "votes": "1.9만",
          "score": "8.3"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "872",
        "titleKo": "사랑은 비를 타고",
        "year": "1952",
        "genre": "코미디",
        "runtime": 102,
        "lines": [
          "사랑과 웃음이 필요한 날 보기",
          "좋은 유쾌한 고전 뮤지컬이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xF6VrA1PZHd6IcypGpjmQ3UgLXx.jpg",
        "tint": "69 80 66",
        "linkBg": "rgb(24 28 23 / 0.45)",
        "pickReason": "사랑과 웃음이 필요한 날 보기 좋은 유쾌한 고전 뮤지컬이에요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "1920년대 할리우드, 무성영화 스타 돈 록우드는 여배우 리나와 인기 있는 짝을 이루지만 스크린 밖에서는 그녀의 일방적인 관심이 부담스럽다. 팬들을 피해 달아나다 만난 배우 지망생 캐시는 그의 유명세에 아랑곳하지 않고 연기를 비판해 뜻밖의 인상을 남긴다.",
        "rating": {
          "votes": "3.7천",
          "score": "8.1"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "575718",
        "titleKo": "해치지않아",
        "year": "2020",
        "genre": "코미디",
        "runtime": 117,
        "lines": [
          "지친 날 가볍게 웃고 싶어질",
          "때 보기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fZq0zMcQakkMV3ap7bRvtq0qJoD.jpg",
        "tint": "80 60 45",
        "linkBg": "rgb(28 21 16 / 0.45)",
        "pickReason": "지친 날 가볍게 웃고 싶어질 때 보기 좋은 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "생계형 수습 변호사 태수에게 찾아온 일생일대의 기회, 위기의 동물원 동산파크를 구하라! 동산파크의 새 원장이 된 그는 손님은커녕 동물조차 없는 동물원을 살리기 위해 직원들에게 동물로 위장근무 하자는 기상천외한 제안을 한다.",
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "453127",
        "titleKo": "청년경찰",
        "year": "2017",
        "genre": "코미디",
        "runtime": 109,
        "lines": [
          "친구와 웃으며 짜릿한 활약을 즐기고",
          "싶은 날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/q80MQrVj8NivteUXd3PHbVsaeAY.jpg",
        "tint": "77 77 80",
        "linkBg": "rgb(27 27 28 / 0.45)",
        "pickReason": "친구와 웃으며 짜릿한 활약을 즐기고 싶은 날 어울리는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "몸부터 움직이는 기준과 이론을 먼저 떠올리는 희열은 성격은 달라도 경찰대에서 함께 훈련하며 가까워진 친구다. 오랜만에 외출한 밤, 두 사람은 거리에서 한 여성이 납치되는 장면을 목격하고 배운 대로 경찰에 신고한다.",
        "rating": {
          "votes": "263",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "808",
        "titleKo": "슈렉",
        "year": "2001",
        "genre": "애니메이션",
        "runtime": 90,
        "lines": [
          "못생김도 괜찮아, 웃음과",
          "따뜻함이 그리운 날."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/hABnmgdAU3u6Nu61b9GUGaOseVl.jpg",
        "tint": "80 78 71",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "못생김도 괜찮아, 웃음과 따뜻함이 그리운 날.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "성 밖 늪지대에 사는 엄청나게 못생기고 무지무지 큰 괴물 슈렉. 지저분한 진흙으로 샤워를 즐기고 동화책은 화장실 휴지 삼아 쓰는 그는 혼자만의 시간을 즐긴다.",
        "rating": {
          "votes": "2.0만",
          "score": "7.8"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "313369",
        "titleKo": "라라랜드",
        "year": "2016",
        "genre": "코미디",
        "runtime": 127,
        "lines": [
          "꿈과 사랑을 좇는 마음의 설렘과",
          "아쉬움을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ad9ndytwOckyShSc0A6tx1rZRkW.jpg",
        "tint": "55 54 80",
        "linkBg": "rgb(19 19 28 / 0.45)",
        "pickReason": "꿈과 사랑을 좇는 마음의 설렘과 아쉬움을 담은 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "차들로 빽빽이 들어찬 LA의 고속도로. 거북이 걸음이던 도로가 뚫리기 시작하지만 미아 지금 손에 든 연기 오디션 대본을 놓지 못한다. 세바스찬은 경적을 누르며 미아를 노려보고는 사라진다. 악연의 시작.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "460668",
        "titleKo": "아이 필 프리티",
        "year": "2018",
        "genre": "코미디",
        "runtime": 110,
        "lines": [
          "자존감이 떨어진 순간, 나를",
          "새롭게 보게 하는 유쾌한 이야기."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5tw2FTUOBIyg6BcEtE5N2Dxut2N.jpg",
        "tint": "80 61 61",
        "linkBg": "rgb(28 21 21 / 0.45)",
        "pickReason": "자존감이 떨어진 순간, 나를 새롭게 보게 하는 유쾌한 이야기.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "뛰어난 패션센스에 매력적인 성격이지만 통통한 몸매가 불만인 르네, 예뻐지기만 하면 뭐든 다 할 수 있을 것만 같다. 하늘에 온 마음을 담아 간절히 소원을 빌지만 당연히 달라지는 건 1%도 없고. 오늘도 헬스클럽에서 스피닝에 열중하는 르네.",
        "rating": {
          "votes": "2.2천",
          "score": "6.4"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "2976",
        "titleKo": "헤어스프레이",
        "year": "2007",
        "genre": "코미디",
        "runtime": 116,
        "lines": [
          "기분이 가라앉을 때",
          "들썩이게 해줄 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i5eAYyMmt0SR0wuOTidfX6NEbNR.jpg",
        "tint": "80 73 71",
        "linkBg": "rgb(28 26 25 / 0.45)",
        "pickReason": "기분이 가라앉을 때 들썩이게 해줄 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "1962년 볼티모어, 춤을 사랑하는 트레이시는 매일 친구 페니와 텔레비전 앞에 앉아 인기 댄스 프로그램의 무대에 서는 꿈을 꾼다. 출연자를 뽑는 오디션에 도전하지만, 방송국 매니저 벨마는 그녀의 몸매와 인종차별에 반대하는 태도를 이유로 문을 닫아 버린다.",
        "rating": {
          "votes": "2.7천",
          "score": "6.7"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "9470",
        "titleKo": "쿵푸 허슬",
        "year": "2004",
        "genre": "액션",
        "runtime": 99,
        "lines": [
          "통쾌한 액션과 웃음으로 기분",
          "전환하고 싶은 날 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rX8XXAMyMGZRDhEgG1cmwXmxjZU.jpg",
        "tint": "80 59 33",
        "linkBg": "rgb(28 21 12 / 0.45)",
        "pickReason": "통쾌한 액션과 웃음으로 기분 전환하고 싶은 날 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "도끼파가 거리를 장악한 상하이에서, 가난해 빼앗길 것도 없는 돼지촌은 소란스러운 일상을 이어간다. 조직의 일원이 되어 폼 나게 살고 싶은 소심한 건달은 친구와 함께 마을을 찾아와 도끼파를 사칭하며 주민들을 위협한다.",
        "rating": {
          "votes": "3.4천",
          "score": "7.5"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      }
    ]
  ],
  "lonely/stay": [
    [
      {
        "id": "11104",
        "titleKo": "중경삼림",
        "year": "1994",
        "genre": "드라마",
        "runtime": 102,
        "lines": [
          "이별 후 외롭고 허전할 때",
          "조용히 곁에 두기 좋은 영화."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/pT12E2OfHSSRTCASe2gkJfrBUAE.jpg",
        "tint": "80 64 42",
        "linkBg": "rgb(28 22 15 / 0.45)",
        "pickReason": "이별 후 외롭고 허전할 때 조용히 곁에 두기 좋은 영화.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "경찰 223은 헤어진 옛 애인을 기다리며, 1달 동안 그녀에게서 연락이 오지 않으면 그녀를 잊기로 마음먹는다. 같은 시간, 마약 딜러는 자신을 배신한 마약 중개인을 제거한 뒤 술집을 찾고 그곳에서 경찰 223은 술집으로 처음 들어오는 여자를 사랑하겠노라 마음먹는다.",
        "rating": {
          "votes": "2.3천",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "disney",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "3082",
        "titleKo": "모던 타임즈",
        "year": "1936",
        "genre": "코미디",
        "runtime": 87,
        "lines": [
          "힘든 시절 서로를 의지하며 희망을",
          "찾는 마음이 따뜻해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/51tKLNNKi8fKZq9DTcGpFAJ7IPc.jpg",
        "tint": "80 78 77",
        "linkBg": "rgb(28 27 27 / 0.45)",
        "pickReason": "힘든 시절 서로를 의지하며 희망을 찾는 마음이 따뜻해지는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "산업의 기계화와 대공황이 맞물려 힘든 시절, 공장의 컨베이어 벨트 위에서 하루 종일 나사못 조이는 일을 하는 찰리. 찰리는 반복되는 작업에 착란 현상을 일으키고, 눈에 보이는 모든 것을 조여버리는 강박 관념에 빠지고 만다.",
        "rating": {
          "votes": "4.3천",
          "score": "8.3"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "17431",
        "titleKo": "더 문",
        "year": "2009",
        "genre": "SF",
        "runtime": 97,
        "lines": [
          "혼자라는 감각이 깊을 때",
          "떠올리게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/gxbxxoaACnd7GwN1QfGDhA5kKqD.jpg",
        "tint": "17 22 24",
        "linkBg": "rgb(6 8 8 / 0.45)",
        "pickReason": "혼자라는 감각이 깊을 때 떠올리게 되는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "달 기지에서 홀로 일해 온 샘 벨은 3년의 근무를 마치고 지구로 돌아갈 날을 몇 주 앞두고 있다. 대화 상대라고는 기지를 관리하는 인공지능 거티뿐이고, 통신 장애로 가족과도 실시간으로 말을 주고받을 수 없다.",
        "rating": {
          "votes": "6.6천",
          "score": "7.6"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "237791",
        "titleKo": "그의 시선",
        "year": "2014",
        "genre": "드라마",
        "runtime": 96,
        "lines": [
          "자유와 사랑을 향한 마음이",
          "따뜻해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/mMSZyYMy1jMeeCWcD44RBJZAe2k.jpg",
        "tint": "80 72 60",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "자유와 사랑을 향한 마음이 따뜻해지는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "시각 장애를 가진 레오나르도(레오)는 자신을 향한 엄마의 지나친 관심과 보호에서 벗어나 독립적인 삶을 살기위해 노력하는 10대 소년이다.",
        "rating": {
          "votes": "1.0천",
          "score": "7.9"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "313369",
        "titleKo": "라라랜드",
        "year": "2016",
        "genre": "코미디",
        "runtime": 127,
        "lines": [
          "꿈과 사랑을 좇는 마음의 설렘과",
          "아쉬움을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ad9ndytwOckyShSc0A6tx1rZRkW.jpg",
        "tint": "55 54 80",
        "linkBg": "rgb(19 19 28 / 0.45)",
        "pickReason": "꿈과 사랑을 좇는 마음의 설렘과 아쉬움을 담은 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "차들로 빽빽이 들어찬 LA의 고속도로. 거북이 걸음이던 도로가 뚫리기 시작하지만 미아 지금 손에 든 연기 오디션 대본을 놓지 못한다. 세바스찬은 경적을 누르며 미아를 노려보고는 사라진다. 악연의 시작.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "1466115",
        "titleKo": "오늘 밤, 세계에서 이 사랑이 사라진다 해도",
        "year": "2025",
        "genre": "로맨스",
        "runtime": 106,
        "lines": [
          "매일 기억이 사라지는 사랑이",
          "안타까울 때 떠올릴 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bMA6E5cu1QUMehjBZOjWjqQjhey.jpg",
        "tint": "80 66 49",
        "linkBg": "rgb(28 23 17 / 0.45)",
        "pickReason": "매일 기억이 사라지는 사랑이 안타까울 때 떠올릴 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "하루가 지나면 모든 기억이 사라지는 특별한 여고생. 그녀 앞에 조용하고 다정한 같은 반 남학생이 나타난다. 매일이 첫날처럼 새로운 그들의 사랑은 과연 피어날 수 있을까?",
        "rating": {
          "votes": "246",
          "score": "8.5"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "4922",
        "titleKo": "벤자민 버튼의 시간은 거꾸로 간다",
        "year": "2008",
        "genre": "드라마",
        "runtime": 166,
        "lines": [
          "그의 시간은",
          "거꾸로 간다."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/9QxP0nzAyPQfqJIB0xcvglND5UL.jpg",
        "tint": "57 43 32",
        "linkBg": "rgb(20 15 11 / 0.45)",
        "pickReason": "그의 시간은 거꾸로 간다.",
        "skipReason": "좋은 영화지만 2시간 46분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "1차 세계 대전 말 뉴올리언즈. 80세의 외모를 가진 아기 벤자민 버튼이 태어난다. 사랑하는 아내가 벤자민을 낳다 세상을 떠난 것에 대한 분노와 아이의 평범하지 않은 외모에 경악한 벤자민의 아버지는 분노를 참지 못하고 그를 놀란 하우스 양로원 현관 앞에 버린다.",
        "rating": {
          "votes": "1.4만",
          "score": "7.6"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "382217",
        "titleKo": "가려진 시간",
        "year": "2016",
        "genre": "판타지",
        "runtime": 129,
        "lines": [
          "슬픔과 외로움을 천천히 안아 주고",
          "싶을 때 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/exZ5ZdhaRGWA34tK8KyeMvr8k6o.jpg",
        "tint": "80 54 42",
        "linkBg": "rgb(28 19 15 / 0.45)",
        "pickReason": "슬픔과 외로움을 천천히 안아 주고 싶을 때 어울리는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "엄마를 잃은 뒤 새아빠를 따라 외딴섬 화노도로 이사 온 소녀 수린은 누구와도 어울리지 못한 채 자신만의 공상 속에서 지낸다. 그런 수린에게 같은 반 소년 성민이 먼저 다가오고, 두 아이는 둘만의 암호와 둘만의 비밀 장소에서 둘만 아는 추억을 쌓아 간다.",
        "rating": {
          "votes": "192",
          "score": "7.2"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "1064486",
        "titleKo": "달팽이의 회고록",
        "year": "2024",
        "genre": "애니메이션",
        "runtime": 94,
        "lines": [
          "달팽이의 회고록은 외로운 마음에",
          "다정하게 스며드는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3KcdpigleJPQu1Z0Y0RlspayHlQ.jpg",
        "tint": "77 47 32",
        "linkBg": "rgb(27 16 11 / 0.45)",
        "pickReason": "달팽이의 회고록은 외로운 마음에 다정하게 스며드는 애니메이션이에요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "'그레이스'는 자신의 달팽이, '실비아'에게 살아온 이야기를 시작한다. 잦은 병치레, 수면무호흡증으로 언제 위험해질지 모르는 알코올 중독자 아빠, 또래 친구들의 괴롭힘… 씁쓸한 유년 시절 유일한 빛이자 영웅이 되어준 건 쌍둥이 '길버트'이다.",
        "rating": {
          "votes": "859",
          "score": "8.1"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "1587",
        "titleKo": "길버트 그레이프",
        "year": "1993",
        "genre": "로맨스",
        "runtime": 118,
        "lines": [
          "가족을 돌보느라 지친",
          "마음이 쉬어가는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/iKyOkIMkgcBFdPas2ArQJHiTW1n.jpg",
        "tint": "80 76 65",
        "linkBg": "rgb(28 27 23 / 0.45)",
        "pickReason": "가족을 돌보느라 지친 마음이 쉬어가는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "아이오와의 작은 마을에서 식료품점 직원으로 일하는 길버트는 아버지가 세상을 떠난 뒤 가족의 생계를 책임져 왔다. 집 밖에 거의 나가지 않는 어머니와 누이들, 늘 돌봄이 필요한 동생 어니를 챙기다 보면 자신의 미래를 생각할 틈도 없다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.7"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "483297",
        "titleKo": "소공녀",
        "year": "2018",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "집과 일, 사랑 사이 흔들리는 마음에",
          "잔잔한 온기를 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/wOHA475h4iV1dXgDhoYHXdcnSSo.jpg",
        "tint": "80 44 57",
        "linkBg": "rgb(28 15 20 / 0.45)",
        "pickReason": "집과 일, 사랑 사이 흔들리는 마음에 잔잔한 온기를 주는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "하루 한 잔의 위스키와 한 모금의 담배 그리고 사랑하는 남자친구만 있다면 더 바라는 것이 없는 3년 차 프로 가사도우미 미소. 새해가 되자 집세도 오르고 담배와 위스키 가격마저 올랐지만 일당은 여전히 그대로다.",
        "rating": {
          "votes": "116",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "76",
        "titleKo": "비포 선라이즈",
        "year": "1995",
        "genre": "드라마",
        "runtime": 101,
        "lines": [
          "설렘이 필요한 밤에",
          "떠올리게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/o7mLGNdzY1z6w2bQv0NJNOoVKks.jpg",
        "tint": "80 58 51",
        "linkBg": "rgb(28 20 18 / 0.45)",
        "pickReason": "설렘이 필요한 밤에 떠올리게 되는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "프랑스 파리의 소르본느 대학생인 셀린느는 헝가리 부다페스트에 사는 할머니를 만나고, 가을 학기 개강에 맞춰 파리로 돌아가는 길이다.",
        "rating": {
          "votes": "5.0천",
          "score": "8.0"
        },
        "otts": [
          "wavve"
        ]
      },
      {
        "id": "385261",
        "titleKo": "해어화",
        "year": "2016",
        "genre": "로맨스",
        "runtime": 120,
        "lines": [
          "복잡한 마음으로 꿈과 우정을",
          "돌아볼 때 잔잔한 위로가 돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/1izyxWMp1vDdLCI4bEMqPZgXA1p.jpg",
        "tint": "80 62 67",
        "linkBg": "rgb(28 22 23 / 0.45)",
        "pickReason": "복잡한 마음으로 꿈과 우정을 돌아볼 때 잔잔한 위로가 돼요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "1943년 경성의 권번에서 자란 소율과 연희는 서로의 재능을 아끼고 의지하는 둘도 없는 친구다. 전통 가곡에 뛰어난 소율은 사랑하는 작곡가 윤우의 노래를 부르며 더 넓은 무대에 서고 싶은 꿈을 품는다.",
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "10326",
        "titleKo": "사랑 이야기",
        "year": "1992",
        "genre": "모험",
        "runtime": 102,
        "lines": [
          "모험",
          "영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/eKbD77BEhhBmFD7ZE9VTi9o8r2K.jpg",
        "tint": "80 75 75",
        "linkBg": "rgb(28 26 26 / 0.45)",
        "pickReason": "모험 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "1939년, 공군의 테스트 파일럿트 대니얼 맥코믹은 세상에 부러울게 거의 없었다. 그에게는 최신형 폭격기 B-25가 있었고, 둘도 없는 친구인 핀리가 있었으며, 어릴 때부터 사귀어온 사랑하는 애인 헬렌도 있었다.",
        "rating": {
          "votes": "1.0천",
          "score": "6.5"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      }
    ]
  ],
  "listless/rest": [
    [
      {
        "id": "420814",
        "titleKo": "곰돌이 푸 다시 만나 행복해",
        "year": "2018",
        "genre": "모험",
        "runtime": 104,
        "lines": [
          "바쁜 일상에 지친 마음을 느긋하게",
          "달래 주는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/aRgqTDrxZtq1YkZx5OUlZiqL3AX.jpg",
        "tint": "80 75 69",
        "linkBg": "rgb(28 26 24 / 0.45)",
        "pickReason": "바쁜 일상에 지친 마음을 느긋하게 달래 주는 따뜻한 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "어린 시절 숲속 친구들과 헤어졌던 크리스토퍼 로빈은 런던에서 직장과 가족을 책임지는 어른이 되었지만, 일에 쫓겨 아내와 딸에게 마음을 쓰지 못한다. 회사에서 큰 폭의 비용 절감안을 요구받은 그는 가족과의 주말 여행마저 포기하고 혼자 남아 해결책을 고민한다.",
        "rating": {
          "votes": "3.0천",
          "score": "7.3"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "6878",
        "titleKo": "머나먼 여정",
        "year": "1993",
        "genre": "모험",
        "runtime": 84,
        "lines": [
          "가족과 친구 사이의 따스한 정이",
          "떠오를 때 잘 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/el6dJEpK97OJRQiQhuiSGk2jkV5.jpg",
        "tint": "80 76 62",
        "linkBg": "rgb(28 27 22 / 0.45)",
        "pickReason": "가족과 친구 사이의 따스한 정이 떠오를 때 잘 어울리는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "말썽꾸러기 개 챈스는 나이 든 개 섀도와 고양이 새시와 함께 살지만, 충직한 섀도의 마음을 좀처럼 이해하지 못한다. 주인 가족이 일 때문에 잠시 이사하면서 세 동물을 지인의 농장에 맡기자, 아이들과 떨어진 섀도는 무언가 잘못되었다고 생각한다.",
        "rating": {
          "votes": "1.2천",
          "score": "7.0"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "33251",
        "titleKo": "집으로...",
        "year": "2002",
        "genre": "드라마",
        "runtime": 87,
        "lines": [
          "정이 그리운 마음에",
          "따뜻함을 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/f7TPMxtqTwVGzFkaaXCYdi0K6u.jpg",
        "tint": "80 65 53",
        "linkBg": "rgb(28 23 19 / 0.45)",
        "pickReason": "정이 그리운 마음에 따뜻함을 주는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "기차를 타고, 버스를 타고, 먼지 풀풀 날리는 시골길을 한참 걸어, 엄마와 7살 상우가 할머니의 집으로 가고 있다. 형편이 어려워진 상우 엄마는 잠시 상우를 외할머니 댁에 맡기기로 한다.",
        "rating": {
          "votes": "242",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "111969",
        "titleKo": "스턱 인 러브",
        "year": "2013",
        "genre": "드라마",
        "runtime": 97,
        "lines": [
          "사랑과 가족 사이의 서툰 마음을",
          "토닥이고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bJzALRv5Kt2EP7dtLRViiILL0Pn.jpg",
        "tint": "80 34 32",
        "linkBg": "rgb(28 12 11 / 0.45)",
        "pickReason": "사랑과 가족 사이의 서툰 마음을 토닥이고 싶을 때 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "유명 작가 ‘윌리엄’(그렉 키니어)은 전 부인 ‘에리카’(제니퍼 코넬리)와의 이혼 후에도 그녀를 포기하지 못하고, 다른 사람과 새롭게 시작한 그녀의 집에 찾아가 먼발치에서 훔쳐본다.",
        "rating": {
          "votes": "2.1천",
          "score": "7.4"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "862",
        "titleKo": "토이 스토리",
        "year": "1995",
        "genre": "가족",
        "runtime": 81,
        "lines": [
          "우정과 설렘이 그리울 때 마음을",
          "환하게 해 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/iJbm78MxPjLutWUYixbeege8EVe.jpg",
        "tint": "80 76 70",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "우정과 설렘이 그리울 때 마음을 환하게 해 주는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "카우보이 인형 우디는 꼬마 주인인 앤디의 가장 사랑받는 장난감이다. 그러나 어느날 버즈라는 새로운 장난감이 등장한다.",
        "rating": {
          "votes": "2.1만",
          "score": "8.0"
        },
        "otts": [
          "disney"
        ]
      }
    ],
    [
      {
        "id": "364689",
        "titleKo": "페르디난드",
        "year": "2017",
        "genre": "애니메이션",
        "runtime": 108,
        "lines": [
          "따뜻한 꽃향기 같은 마음으로 둘러볼",
          "때 편안함을 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bDlZBCN2lfkWiLZ9qjL8jv5r78e.jpg",
        "tint": "80 16 15",
        "linkBg": "rgb(28 6 5 / 0.45)",
        "pickReason": "따뜻한 꽃향기 같은 마음으로 둘러볼 때 편안함을 주는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "몸집은 거대하지만, 마음은 따뜻한 소블리 페르디난드. 세상에서 가장 좋아하는 것은 아름다운 꽃향기와 사랑스러운 친구 니나. 어느 날 꽃 축제를 구경 간 페르디난드는 벌에 엉덩이를 쏘이고 만다.",
        "rating": {
          "votes": "3.2천",
          "score": "7.2"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "4523",
        "titleKo": "마법에 걸린 사랑",
        "year": "2007",
        "genre": "코미디",
        "runtime": 107,
        "lines": [
          "동화 같은 로맨스와 노래로 기분",
          "전환하고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/wCd7lm7gKhq1ci0ug3Bw3JUnFNF.jpg",
        "tint": "51 68 80",
        "linkBg": "rgb(18 24 28 / 0.45)",
        "pickReason": "동화 같은 로맨스와 노래로 기분 전환하고 싶을 때 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "인생이 동화 그 자체인 동화속 여자, 지젤. 아름다운 외모, 착한 마음씨, 사랑스런 노래 솜씨, 그리고 동물들과 대화할 수 있는 능력까지 모든 미덕을 갖춘 그녀는 동화 세계인 안달라시아에서 행복하게 살아간다. 유일한 꿈이 있다면 백마 탄 왕자를 만나 결혼하는 것.",
        "rating": {
          "votes": "5.9천",
          "score": "6.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "11631",
        "titleKo": "맘마미아!",
        "year": "2008",
        "genre": "코미디",
        "runtime": 108,
        "lines": [
          "결혼식 앞둔 설렘과 사랑 노래가",
          "끌리는 순간에 잘 맞아요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/9fnWov6Mb7LJKA2dJLV9h1mcSnF.jpg",
        "tint": "77 76 80",
        "linkBg": "rgb(27 27 28 / 0.45)",
        "pickReason": "결혼식 앞둔 설렘과 사랑 노래가 끌리는 순간에 잘 맞아요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "그리스의 섬에서 엄마 도나와 살아온 소피는 연인 스카이와의 결혼을 앞두고, 만나지 못한 아빠와 함께 식장에 들어가는 꿈을 꾼다. 엄마의 오래된 일기장을 읽은 그녀는 자신이 태어나기 전 도나와 인연을 맺었던 세 남자의 이름을 발견한다.",
        "rating": {
          "votes": "7.2천",
          "score": "7.0"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "560044",
        "titleKo": "윌러비 가족",
        "year": "2020",
        "genre": "모험",
        "runtime": 92,
        "lines": [
          "가족의 온기가 그리운 날",
          "웃음과 정을 느끼게 해줘요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/8FhBT8NUH7GjVhWxZAx2gfF26sJ.jpg",
        "tint": "69 41 36",
        "linkBg": "rgb(24 14 13 / 0.45)",
        "pickReason": "가족의 온기가 그리운 날 웃음과 정을 느끼게 해줘요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "이렇게 살 거라면 고아가 낫겠네! 자기밖에 모르는 부모에게 질린 네 아이. 엄마와 아빠를 영영 보내버리겠다며 깜찍한 계획을 세운다. 우리끼리 진짜 가족을 만드는 거야!",
        "rating": {
          "votes": "1.0천",
          "score": "7.1"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "448491",
        "titleKo": "리틀 포레스트",
        "year": "2018",
        "genre": "드라마",
        "runtime": 103,
        "lines": [
          "마음이 바쁘고 복잡할 때 천천히",
          "쉬어가기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/adoiOpcuBUKeEqfzLqY47VBZN86.jpg",
        "tint": "80 76 71",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "마음이 바쁘고 복잡할 때 천천히 쉬어가기 좋은 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "서울에서 임용고시를 준비하던 혜원은 어느 겨울, 문득 짐을 챙겨 고향 미성리로 향한다. 집에 도착한 그녀가 가장 먼저 한 일은 꽝꽝 언 땅에 묻힌 배추를 꺼내 얼큰한 배춧국을 끓여먹는 것. 그날부터 혜원의 자급자족 농촌 라이프가 시작된다.",
        "rating": {
          "votes": "190",
          "score": "7.6"
        },
        "otts": [
          "netflix"
        ]
      }
    ],
    [
      {
        "id": "808",
        "titleKo": "슈렉",
        "year": "2001",
        "genre": "애니메이션",
        "runtime": 90,
        "lines": [
          "못생김도 괜찮아, 웃음과",
          "따뜻함이 그리운 날."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/hABnmgdAU3u6Nu61b9GUGaOseVl.jpg",
        "tint": "80 78 71",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "못생김도 괜찮아, 웃음과 따뜻함이 그리운 날.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "성 밖 늪지대에 사는 엄청나게 못생기고 무지무지 큰 괴물 슈렉. 지저분한 진흙으로 샤워를 즐기고 동화책은 화장실 휴지 삼아 쓰는 그는 혼자만의 시간을 즐긴다.",
        "rating": {
          "votes": "2.0만",
          "score": "7.8"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "976893",
        "titleKo": "퍼펙트 데이즈",
        "year": "2023",
        "genre": "드라마",
        "runtime": 124,
        "lines": [
          "지친 하루 끝에 작은 기쁨과 차분한",
          "마음이 필요할 때 잘 맞는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/tD5njVBxiDBEPmBiPOSnmP6AmNt.jpg",
        "tint": "66 77 80",
        "linkBg": "rgb(23 27 28 / 0.45)",
        "pickReason": "지친 하루 끝에 작은 기쁨과 차분한 마음이 필요할 때 잘 맞는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "도쿄 시부야의 공공시설 청소부 히라야마는 매일 반복되지만 충만한 일상을 살아간다. 오늘도 그는 카세트 테이프로 올드 팝을 듣고, 필름 카메라로 나무 사이에 비치는 햇살을 찍고, 자전거를 타고 단골 식당에 가서 술 한잔을 마시고, 헌책방에서 산 소설을 읽으며 하루를 마무…",
        "rating": {
          "votes": "2.2천",
          "score": "7.8"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "294682",
        "titleKo": "리틀 포레스트: 여름과 가을",
        "year": "2014",
        "genre": "드라마",
        "runtime": 111,
        "lines": [
          "지친 마음에 제철 음식과 자연으로",
          "위로받고 싶을 때 잘 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/mtejz9LQxbUpyBNYhod00Isik1v.jpg",
        "tint": "80 72 44",
        "linkBg": "rgb(28 25 15 / 0.45)",
        "pickReason": "지친 마음에 제철 음식과 자연으로 위로받고 싶을 때 잘 어울려요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "도시에서 생활하다 쫓기듯 고향인 코모리로 돌아온 이치코. 시내로 나가려면 한시간 이상이 걸리는 작은 숲 속 같은 그 곳에서 자급자족하며 농촌 생활을 시작한다.",
        "rating": {
          "votes": "126",
          "score": "7.8"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "615643",
        "titleKo": "미나리",
        "year": "2020",
        "genre": "드라마",
        "runtime": 115,
        "lines": [
          "낯설고 지친 마음에 다정함과",
          "희망을 건네는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/yASG4vTcbjQv88ulrv2vIA6s8gg.jpg",
        "tint": "80 75 47",
        "linkBg": "rgb(28 26 16 / 0.45)",
        "pickReason": "낯설고 지친 마음에 다정함과 희망을 건네는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "낯선 미국에서 병아리를 감별하며 생계를 이어가던 제이콥과 모니카. 딸 앤과 아들 데이빗에게 아버지로서 뭔가 해내는 모습을 보여주고 싶은 제이콥은 아칸소로 이주해 자신의 농장을 가꾼다.",
        "rating": {
          "votes": "2.1천",
          "score": "7.3"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "313369",
        "titleKo": "라라랜드",
        "year": "2016",
        "genre": "코미디",
        "runtime": 127,
        "lines": [
          "꿈과 사랑을 좇는 마음의 설렘과",
          "아쉬움을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ad9ndytwOckyShSc0A6tx1rZRkW.jpg",
        "tint": "55 54 80",
        "linkBg": "rgb(19 19 28 / 0.45)",
        "pickReason": "꿈과 사랑을 좇는 마음의 설렘과 아쉬움을 담은 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "차들로 빽빽이 들어찬 LA의 고속도로. 거북이 걸음이던 도로가 뚫리기 시작하지만 미아 지금 손에 든 연기 오디션 대본을 놓지 못한다. 세바스찬은 경적을 누르며 미아를 노려보고는 사라진다. 악연의 시작.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      }
    ]
  ],
  "listless/energy": [
    [
      {
        "id": "198277",
        "titleKo": "비긴 어게인",
        "year": "2014",
        "genre": "코미디",
        "runtime": 104,
        "lines": [
          "상실 뒤 음악으로 다시",
          "나를 찾아가는 이야기예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xVXC1mDkjJ1pK9tTFgO2DGPavJj.jpg",
        "tint": "73 80 72",
        "linkBg": "rgb(26 28 25 / 0.45)",
        "pickReason": "상실 뒤 음악으로 다시 나를 찾아가는 이야기예요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "음악 동료이자 연인인 데이브를 따라 뉴욕에 온 그레타는 그의 성공 뒤에 숨은 변심을 알고 홀로 남는다. 한편 자신이 세운 음반사에서 해고된 프로듀서 댄은 술을 마시러 들어간 작은 바에서 그레타가 부르는 노래를 듣는다.",
        "rating": {
          "votes": "4.1천",
          "score": "7.2"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "338729",
        "titleKo": "뷰티 인사이드",
        "year": "2015",
        "genre": "판타지",
        "runtime": 127,
        "lines": [
          "사람을 겉모습보다 마음으로 보고",
          "싶어질 때 떠오르는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i0jsrn3Ex3lvXMOTblABr6AYy1v.jpg",
        "tint": "80 71 72",
        "linkBg": "rgb(28 25 25 / 0.45)",
        "pickReason": "사람을 겉모습보다 마음으로 보고 싶어질 때 떠오르는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "자고 일어나면 다른 사람이 되는 남자가 있다. 매일 국적, 성별, 나이를 넘나드는 남자, 우진은 정체를 드러내지 않고 가구 디자이너로서 살아왔다. 그러던 어느 날, 가구 판매점에서 이수라는 여자를 만난 우진은 처음 사랑이라는 감정을 느낀다.",
        "rating": {
          "votes": "294",
          "score": "7.6"
        },
        "otts": [
          "netflix",
          "disney",
          "watcha"
        ]
      },
      {
        "id": "420814",
        "titleKo": "곰돌이 푸 다시 만나 행복해",
        "year": "2018",
        "genre": "모험",
        "runtime": 104,
        "lines": [
          "바쁜 일상에 지친 마음을 느긋하게",
          "달래 주는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/aRgqTDrxZtq1YkZx5OUlZiqL3AX.jpg",
        "tint": "80 75 69",
        "linkBg": "rgb(28 26 24 / 0.45)",
        "pickReason": "바쁜 일상에 지친 마음을 느긋하게 달래 주는 따뜻한 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "어린 시절 숲속 친구들과 헤어졌던 크리스토퍼 로빈은 런던에서 직장과 가족을 책임지는 어른이 되었지만, 일에 쫓겨 아내와 딸에게 마음을 쓰지 못한다. 회사에서 큰 폭의 비용 절감안을 요구받은 그는 가족과의 주말 여행마저 포기하고 혼자 남아 해결책을 고민한다.",
        "rating": {
          "votes": "3.0천",
          "score": "7.3"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "433310",
        "titleKo": "우리 처음 만났을 때",
        "year": "2018",
        "genre": "코미디",
        "runtime": 97,
        "lines": [
          "첫사랑의 아쉬움을 안고 다시 시작하고",
          "싶은 마음이 들 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/pscQKoikkSJxAu8O5LKtjgGJEt1.jpg",
        "tint": "44 34 41",
        "linkBg": "rgb(15 12 14 / 0.45)",
        "pickReason": "첫사랑의 아쉬움을 안고 다시 시작하고 싶은 마음이 들 때 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "3년 전 핼러윈 파티에서 만난 에이버리에게 첫눈에 반한 노아. 하지만 바로 다음 날 에이버리가 이선을 만나면서 노아는 그저 좋은 친구로 남고 만다.",
        "rating": {
          "votes": "2.4천",
          "score": "6.6"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "257211",
        "titleKo": "인턴",
        "year": "2015",
        "genre": "코미디",
        "runtime": 121,
        "lines": [
          "새로운 시작이 막막할 때",
          "다정한 위로가 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/p61xAS4xprjWbHUkRX7rmI37ImL.jpg",
        "tint": "80 71 70",
        "linkBg": "rgb(28 25 25 / 0.45)",
        "pickReason": "새로운 시작이 막막할 때 다정한 위로가 되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "아내를 떠나보내고 은퇴 생활을 하던 일흔 살 벤은 허전함을 채우고자 다시 일할 기회를 찾는다. 온라인 패션 회사의 시니어 인턴 모집에 지원한 그는 급성장하는 회사를 이끄는 젊은 대표 줄스의 부서에 배치된다.",
        "rating": {
          "votes": "7.6천",
          "score": "7.2"
        },
        "otts": [
          "wavve"
        ]
      }
    ],
    [
      {
        "id": "4244",
        "titleKo": "키드",
        "year": "2000",
        "genre": "판타지",
        "runtime": 104,
        "lines": [
          "마음이 낯설고 공허할 때, 잊고 있던",
          "따뜻한 설렘을 돌아보게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/yL97VpAmEGgilZwWYgIegIOCPJT.jpg",
        "tint": "80 56 34",
        "linkBg": "rgb(28 20 12 / 0.45)",
        "pickReason": "마음이 낯설고 공허할 때, 잊고 있던 따뜻한 설렘을 돌아보게 되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "마흔 번째 생일을 앞둔 이미지 컨설턴트 러스는 남의 약점을 고치는 데 능하지만, 정작 가까운 사람들의 마음에는 무심하다. 돈과 멋진 집을 갖춘 그의 생활에 어느 날 소년 러스티가 나타나고, 두 사람은 기억과 몸의 흔적까지 똑같다는 사실을 발견한다.",
        "rating": {
          "votes": "1.2천",
          "score": "6.8"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "105",
        "titleKo": "빽 투 더 퓨쳐",
        "year": "1985",
        "genre": "모험",
        "runtime": 120,
        "lines": [
          "모험과 설렘, 웃음이 그리운",
          "마음에 잘 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zzxvtXJ9pahjWVX3Q2ko29J0Zf6.jpg",
        "tint": "80 59 48",
        "linkBg": "rgb(28 21 17 / 0.45)",
        "pickReason": "모험과 설렘, 웃음이 그리운 마음에 잘 어울리는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "고등학생 마티 맥플라이는 괴짜 발명가 브라운 박사가 스포츠카를 개조해 만든 타임머신의 실험을 돕게 된다. 뜻밖의 습격을 피해 차를 몰던 마티는 살던 1985년을 떠나 30년 전의 고향 마을에 도착한다.",
        "rating": {
          "votes": "2.3만",
          "score": "8.3"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "422576",
        "titleKo": "당신, 거기 있어줄래요",
        "year": "2016",
        "genre": "드라마",
        "runtime": 111,
        "lines": [
          "잃어버린 사랑을 떠올리며",
          "마음이 복잡할 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/iilpspICckDIGwgm8MGufogWNDE.jpg",
        "tint": "72 80 76",
        "linkBg": "rgb(25 28 27 / 0.45)",
        "pickReason": "잃어버린 사랑을 떠올리며 마음이 복잡할 때 어울려요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "의료 봉사 중 한 아이를 구한 외과의사 수현은 감사의 표시로 과거로 돌아갈 수 있다는 신비한 알약 열 개를 받는다. 오래전 잃은 연인 연아를 한 번만 다시 보고 싶었던 그는 알약을 삼킨 뒤 30년 전의 시간에서 젊은 자신과 마주한다.",
        "otts": [
          "netflix",
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "319888",
        "titleKo": "독수리 에디",
        "year": "2016",
        "genre": "드라마",
        "runtime": 106,
        "lines": [
          "스스로를 의심하는 날, 무모한",
          "열정이 용기를 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/79x0QY6BBwJfVH7ak2AejauXPOA.jpg",
        "tint": "55 73 80",
        "linkBg": "rgb(19 26 28 / 0.45)",
        "pickReason": "스스로를 의심하는 날, 무모한 열정이 용기를 주는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "영국 스키 국가대표 선발전에서 떨어진 '에디'(태런 에저튼) 그는 동계 올림픽 출전에 대한 원대한 꿈을 실현하기 위해 ‘스키 점프’ 선수가 되기로 결심하지만, 돌아오는 건 비웃음과 상처뿐이다.",
        "rating": {
          "votes": "2.4천",
          "score": "7.2"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "440472",
        "titleKo": "업사이드",
        "year": "2019",
        "genre": "코미디",
        "runtime": 126,
        "lines": [
          "사람 사이의 정이 그리울 때",
          "마음을 따뜻하게 하는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/gRS4Ghk2JJ1b53Q9Z1soObN36lK.jpg",
        "tint": "51 67 80",
        "linkBg": "rgb(18 23 28 / 0.45)",
        "pickReason": "사람 사이의 정이 그리울 때 마음을 따뜻하게 하는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "떳떳한 가장이 되기 위해 직장이 필요한 ‘델’(케빈 하트)은 24시간 케어가 필요한 뉴욕의 주식부자 ‘필립’(브라이언 크랜스톤)과 면접을 본다. ‘이본’(니콜 키드먼)은 전과자에 무신경한 ‘델’이 못마땅하지만 ‘필립’은 자신을 동정하지 않는 ‘델’을 채용한다.",
        "rating": {
          "votes": "1.5천",
          "score": "7.1"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "243",
        "titleKo": "사랑도 리콜이 되나요",
        "year": "2000",
        "genre": "드라마",
        "runtime": 113,
        "lines": [
          "이별 뒤 복잡한 마음을 따뜻하게",
          "풀고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/hOwMzzGgJopyLzaDK0Hc9KAV5xh.jpg",
        "tint": "80 71 64",
        "linkBg": "rgb(28 25 22 / 0.45)",
        "pickReason": "이별 뒤 복잡한 마음을 따뜻하게 풀고 싶을 때 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "시카고에서 레코드 가게를 운영하는 롭은 직원 배리와 딕과 음악 취향을 논하고, 온갖 주제의 다섯 손가락 순위를 매기며 하루를 보낸다. 함께 살던 여자친구 로라가 집을 나가자, 그는 이번 이별을 자신의 역대 최악의 실연들과 비교하기 시작한다.",
        "rating": {
          "votes": "2.3천",
          "score": "7.1"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "1402",
        "titleKo": "행복을 찾아서",
        "year": "2006",
        "genre": "드라마",
        "runtime": 117,
        "lines": [
          "하루하루가 버겁게 느껴질 때 따뜻한",
          "가족애가 힘이 되어 줄 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/uRMMtYZkWyqsc4AO4aCoHBbZSwL.jpg",
        "tint": "43 30 16",
        "linkBg": "rgb(15 11 6 / 0.45)",
        "pickReason": "하루하루가 버겁게 느껴질 때 따뜻한 가족애가 힘이 되어 줄 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "샌프란시스코에서 의료기기를 파는 크리스 가드너는 온종일 발품을 팔아도 밀린 집세와 세금을 감당하기 어렵다. 생활고에 지친 아내가 떠난 뒤 어린 아들 크리스토퍼를 맡게 된 그는 우연히 만난 주식중개인을 통해 새로운 직업의 가능성을 발견한다.",
        "rating": {
          "votes": "1.1만",
          "score": "7.9"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "9806",
        "titleKo": "인크레더블",
        "year": "2004",
        "genre": "액션",
        "runtime": 115,
        "lines": [
          "무료한 일상에 설렘을 불러오는",
          "가족 모험 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/11Byg6rHkKIvSehlW3R4pcUj8J.jpg",
        "tint": "80 43 38",
        "linkBg": "rgb(28 15 13 / 0.45)",
        "pickReason": "무료한 일상에 설렘을 불러오는 가족 모험 애니메이션이에요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "밥 파는 한때 미스터 인크레더블이라는 이름으로 불리며 보이지 않는 곳에서 악의 무리들을 일망타진하던 슈퍼히어로 가정의 든든한 버팀목이자 정신적 지주인 그는 슈퍼히어로였다가 외압에 의하여 평범한 아버지이자 남편으로 바뀐 자신의 변신을 받아들이기 힘들어한다.",
        "rating": {
          "votes": "2.0만",
          "score": "7.7"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "760497",
        "titleKo": "승부",
        "year": "2025",
        "genre": "드라마",
        "runtime": 115,
        "lines": [
          "치열한 승부에 가슴이",
          "뛸 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/x1xHVv5rdvvCjF5wmGhtbHrlUgo.jpg",
        "tint": "71 66 58",
        "linkBg": "rgb(25 23 20 / 0.45)",
        "pickReason": "치열한 승부에 가슴이 뛸 때 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "세계 최고 바둑 대회에서 국내 최초 우승자가 된 조훈현. 전 국민적 영웅으로 대접받던 그는 바둑 신동이라 불리는 이창호를 제자로 맞는다. 제자와 한 지붕 아래에서 먹고 자며 가르친 지 수년.",
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "253065",
        "titleKo": "수상한 그녀",
        "year": "2014",
        "genre": "드라마",
        "runtime": 124,
        "lines": [
          "가족과 청춘의 온기가 그리울 때",
          "마음을 환하게 하는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/tmY4b9sO8KDszQCvPKiKYJSNaqe.jpg",
        "tint": "80 69 57",
        "linkBg": "rgb(28 24 20 / 0.45)",
        "pickReason": "가족과 청춘의 온기가 그리울 때 마음을 환하게 하는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "아들 자랑이 유일한 낙인 욕쟁이 칠순 할매 오말순은 어느 날, 가족들이 자신을 요양원으로 독립(?)시키려 한다는 청천벽력 같은 사실을 알게 된다. 뒤숭숭한 마음을 안고 밤길을 방황하던 할매 말순은 오묘한 불빛에 이끌려 ‘청춘 사진관’으로 들어간다.",
        "rating": {
          "votes": "127",
          "score": "7.3"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      }
    ]
  ],
  "listless/thrill": [
    [
      {
        "id": "601796",
        "titleKo": "외계+인 1부",
        "year": "2022",
        "genre": "SF",
        "runtime": 142,
        "lines": [
          "복잡한 현실에서 잠시 벗어나 신나게",
          "몰입하고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ynyN9hdxL5vq7GnSX8Fdz3TfoTE.jpg",
        "tint": "80 69 71",
        "linkBg": "rgb(28 24 25 / 0.45)",
        "pickReason": "복잡한 현실에서 잠시 벗어나 신나게 몰입하고 싶을 때 어울려요.",
        "skipReason": "좋은 영화지만 2시간 22분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "2022년 현재, 가드와 썬더는 인간의 몸에 가두어진 외계인 죄수를 관리하며 지구에 살고 있다. 어느 날, 서울 상공에 우주선이 나타나고 형사 문도석은 기이한 광경을 목격하게 되는데..",
        "rating": {
          "votes": "609",
          "score": "6.9"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "412656",
        "titleKo": "카오스 워킹",
        "year": "2021",
        "genre": "판타지",
        "runtime": 109,
        "lines": [
          "혼돈의 세상, 모든",
          "생각이 노출된다!"
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jlmuSzTXOppShgYZbeetWTFTi6P.jpg",
        "tint": "80 64 42",
        "linkBg": "rgb(28 22 15 / 0.45)",
        "pickReason": "혼돈의 세상, 모든 생각이 노출된다!",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "모든 생각이 실시간으로 노출되는 노이즈에 감염된 세상 뉴 월드. 토드는 이곳에 불시착한 의문의 유입자 바이올라와 마주하게 된다.",
        "rating": {
          "votes": "2.7천",
          "score": "6.5"
        },
        "otts": [
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "20526",
        "titleKo": "트론: 새로운 시작",
        "year": "2010",
        "genre": "모험",
        "runtime": 126,
        "lines": [
          "복잡한 마음이 들 때, 화려한",
          "빛의 세계로 잠깐 떠나요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/pNdgBobMlnsN7J6x1UDb0T5Szcu.jpg",
        "tint": "47 80 80",
        "linkBg": "rgb(16 28 28 / 0.45)",
        "pickReason": "복잡한 마음이 들 때, 화려한 빛의 세계로 잠깐 떠나요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "사라진 아버지 케빈 플린을 잊지 못하는 샘은, 오래전에 문을 닫은 오락실에서 수상한 신호가 왔다는 소식을 듣는다. 그곳을 살피던 그는 알 수 없는 장치에 의해 컴퓨터 속 세계 그리드로 옮겨지고, 빛으로 이루어진 경기장에서 목숨을 건 게임에 내몰린다.",
        "rating": {
          "votes": "8.3천",
          "score": "6.6"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "9016",
        "titleKo": "보물성",
        "year": "2002",
        "genre": "SF",
        "runtime": 96,
        "lines": [
          "외로운 마음이 들 때 우주",
          "모험으로 위로받는 이야기예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/cLEoB6RXkv6d61iVP4q5aLUYuyx.jpg",
        "tint": "80 65 69",
        "linkBg": "rgb(28 23 24 / 0.45)",
        "pickReason": "외로운 마음이 들 때 우주 모험으로 위로받는 이야기예요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "솔라 보드를 타고 전속력으로 허공을 질주하는 것만이 숨막히는 일상의 유일한 탈출구였던 외로운 반항아 짐 호킨스. 우연히 전설로만 전해오는 보물성 지도를 얻게된 그는 주저 없이 보물을 찾아 광활한 우주로 떠난다.",
        "rating": {
          "votes": "4.8천",
          "score": "7.6"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "62",
        "titleKo": "2001 스페이스 오디세이",
        "year": "1968",
        "genre": "SF",
        "runtime": 149,
        "lines": [
          "인류 기원과 우주의 의미가",
          "궁금할 때 깊게 사유하게 돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2qJjH5mYNlGPdVrPqfEq1J6Mgb4.jpg",
        "tint": "80 78 78",
        "linkBg": "rgb(28 27 27 / 0.45)",
        "pickReason": "인류 기원과 우주의 의미가 궁금할 때 깊게 사유하게 돼요.",
        "skipReason": "좋은 영화지만 2시간 29분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "선사시대, 생존을 다투던 인류의 조상들 앞에 정체불명의 검은 석판이 나타나고 그들의 삶에 변화가 일어난다. 수백만 년 뒤 달에 기지를 세운 인간은 땅속에 묻힌 또 하나의 석판을 발견하고, 그 기원과 신호를 조사하기 시작한다.",
        "rating": {
          "votes": "1.3만",
          "score": "8.0"
        },
        "otts": [
          "wavve"
        ]
      }
    ],
    [
      {
        "id": "333339",
        "titleKo": "레디 플레이어 원",
        "year": "2018",
        "genre": "모험",
        "runtime": 140,
        "lines": [
          "암울한 현실에서 잠시 벗어나 설렘을",
          "느끼고 싶을 때 잘 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/j4TIfwFrm8WnckByTnMFEAuIVju.jpg",
        "tint": "56 50 80",
        "linkBg": "rgb(20 18 28 / 0.45)",
        "pickReason": "암울한 현실에서 잠시 벗어나 설렘을 느끼고 싶을 때 잘 어울려요.",
        "skipReason": "좋은 영화지만 2시간 20분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "2045년, 암울한 현실과 달리 가상현실 오아시스에서는 누구든 원하는 캐릭터로 상상하는 모든 걸 할 수 있다. 웨이드 와츠의 유일한 낙은 오아시스에 접속하는 것.",
        "rating": {
          "votes": "1.8만",
          "score": "7.6"
        },
        "otts": [
          "wavve",
          "tving"
        ]
      },
      {
        "id": "38",
        "titleKo": "이터널 선샤인",
        "year": "2004",
        "genre": "SF",
        "runtime": 108,
        "lines": [
          "이별 뒤 마음이 복잡할 때",
          "공감하며 보기 좋은 작품이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jULvvUymAqM18gIDHbMRfKHbCSB.jpg",
        "tint": "72 75 80",
        "linkBg": "rgb(25 26 28 / 0.45)",
        "pickReason": "이별 뒤 마음이 복잡할 때 공감하며 보기 좋은 작품이에요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "조엘은 아픈 기억만을 지워준다는 라쿠나사를 찾아가 헤어진 연인 클레멘타인의 기억을 지우기로 결심한다. 기억이 사라져 갈수록 조엘은 사랑이 시작되던 순간, 행복한 기억들, 가슴 속에 각인된 추억들을 지우기 싫어지기만 하는데...",
        "rating": {
          "votes": "1.7만",
          "score": "8.1"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "397567",
        "titleKo": "신과함께-죄와 벌",
        "year": "2017",
        "genre": "액션",
        "runtime": 139,
        "lines": [
          "누구나 가지만 아무도 본 적 없는",
          "곳, 새로운 세계의 문이 열린다!"
        ],
        "cover": "https://image.tmdb.org/t/p/w500/z54zrEXAKd5u1SCPNOIAKgvGXte.jpg",
        "tint": "51 45 50",
        "linkBg": "rgb(18 16 18 / 0.45)",
        "pickReason": "누구나 가지만 아무도 본 적 없는 곳, 새로운 세계의 문이 열린다!",
        "skipReason": "좋은 영화지만 2시간 19분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "살인, 나태, 거짓, 불의, 배신, 폭력, 천륜 7개의 지옥에서 7번의 재판을 무사히 통과한 망자만이 환생하여 새로운 삶을 시작할 수 있다. 화재 사고 현장에서 여자아이를 구하고 죽음을 맞이한 소방관 자홍, 그의 앞에 저승차사 해원맥과 덕춘이 나타난다.",
        "rating": {
          "votes": "1.3천",
          "score": "8.1"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "76726",
        "titleKo": "크로니클",
        "year": "2012",
        "genre": "SF",
        "runtime": 84,
        "lines": [
          "억울함과 분노가 쌓인 날, 그",
          "마음을 들여다볼 만한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/nehYrjkVckmQiyVx9TB80MPcCsd.jpg",
        "tint": "55 41 38",
        "linkBg": "rgb(19 14 13 / 0.45)",
        "pickReason": "억울함과 분노가 쌓인 날, 그 마음을 들여다볼 만한 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "평범한 고교생 친구 앤드류와 맷, 스티브는 어느 날, 우연히 발견한 땅굴에서 무언가를 본 이후 그들에게 생긴 작은 변화를 알게 된다. 작은 손짓만으로 물건을 이리 저리 움직이거나, 포크로 찔러도 다치지 않는 등 특별한 능력을 갖게 된 것.",
        "rating": {
          "votes": "6.0천",
          "score": "6.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      }
    ],
    [
      {
        "id": "49051",
        "titleKo": "호빗: 뜻밖의 여정",
        "year": "2012",
        "genre": "모험",
        "runtime": 169,
        "lines": [
          "설렘이 필요한 마음에",
          "어울리는 모험 판타지예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/vtsequVUU3W2NVfWObXkq31VIgN.jpg",
        "tint": "34 26 20",
        "linkBg": "rgb(12 9 7 / 0.45)",
        "pickReason": "설렘이 필요한 마음에 어울리는 모험 판타지예요.",
        "skipReason": "좋은 영화지만 2시간 49분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "호빗족 빌보 배긴스는 어느 날 찾아온 회색의 마법사 간달프로부터 뜻밖의 제안을 받는다. 오래 전 난쟁이족의 영토였지만 무시무시한 용 스마우그에게 빼앗겨 지금은 황무지로 변한 동쪽의 외로운 산 에레보르 왕국을 되찾기 위해 함께 떠나자는 것.",
        "rating": {
          "votes": "2.0만",
          "score": "7.4"
        },
        "otts": [
          "netflix",
          "watcha"
        ]
      },
      {
        "id": "9741",
        "titleKo": "언브레이커블",
        "year": "2000",
        "genre": "스릴러",
        "runtime": 106,
        "lines": [
          "평범한 삶 속 숨은 정체와 우연의",
          "의미가 궁금할 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kemmIkIzzzvAAFFWlpzg3XVETeO.jpg",
        "tint": "21 40 48",
        "linkBg": "rgb(7 14 17 / 0.45)",
        "pickReason": "평범한 삶 속 숨은 정체와 우연의 의미가 궁금할 때 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "필라델피아에서 끔찍한 열차 사고가 일어나고, 평범하게 살아가던 데이비드 던은 유일한 생존자로 병원에서 눈을 뜬다. 수많은 사람이 목숨을 잃은 참사에서 자신만 작은 상처 하나 없이 살아남았다는 사실은 그에게 안도보다 설명할 수 없는 의문을 남긴다.",
        "rating": {
          "votes": "1.0만",
          "score": "7.1"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "17431",
        "titleKo": "더 문",
        "year": "2009",
        "genre": "SF",
        "runtime": 97,
        "lines": [
          "혼자라는 감각이 깊을 때",
          "떠올리게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/gxbxxoaACnd7GwN1QfGDhA5kKqD.jpg",
        "tint": "17 22 24",
        "linkBg": "rgb(6 8 8 / 0.45)",
        "pickReason": "혼자라는 감각이 깊을 때 떠올리게 되는 영화예요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "달 기지에서 홀로 일해 온 샘 벨은 3년의 근무를 마치고 지구로 돌아갈 날을 몇 주 앞두고 있다. 대화 상대라고는 기지를 관리하는 인공지능 거티뿐이고, 통신 장애로 가족과도 실시간으로 말을 주고받을 수 없다.",
        "rating": {
          "votes": "6.6천",
          "score": "7.6"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "950396",
        "titleKo": "'더 캐니언' - The Gorge",
        "year": "2025",
        "genre": "로맨스",
        "runtime": 128,
        "lines": [
          "위험한 경계 너머로 이어지는 두",
          "요원의 온기를 떠올리게 돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dBKMc0Bim0Z8amB7VihuCfhto2v.jpg",
        "tint": "68 68 80",
        "linkBg": "rgb(24 24 28 / 0.45)",
        "pickReason": "위험한 경계 너머로 이어지는 두 요원의 온기를 떠올리게 돼요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "고도의 훈련을 받은 두 요원는 비밀스러운 협곡의 양쪽을 지키는 임무를 받은 후 멀리서 서로와 서서히 친해진다. 도사리고 있던 악이 드러나자, 둘은 협곡 안의 위험으로부터 살아남기 위해 협력해야만 한다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.7"
        },
        "otts": [
          "tving"
        ]
      },
      {
        "id": "518068",
        "titleKo": "신과함께-인과 연",
        "year": "2018",
        "genre": "액션",
        "runtime": 141,
        "lines": [
          "죽음과 인연의 의미를 차분히",
          "생각해 보고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2ETx0U2Q5gUHtPJZiQ3hakTqyaR.jpg",
        "tint": "36 31 35",
        "linkBg": "rgb(13 11 12 / 0.45)",
        "pickReason": "죽음과 인연의 의미를 차분히 생각해 보고 싶을 때 어울려요.",
        "skipReason": "좋은 영화지만 2시간 21분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "천 년 동안 마흔여덟 명의 망자를 환생시킨 강림과 해원맥, 덕춘은 한 명만 더 환생시키면 자신들도 새 삶을 얻을 수 있다. 강림이 마지막 재판의 대상으로 원귀였던 수홍을 선택하자, 염라대왕은 허락하는 대신 조건을 내건다.",
        "rating": {
          "votes": "791",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "wavve",
          "tving"
        ]
      }
    ]
  ],
  "excited/stay": [
    [
      {
        "id": "200727",
        "titleKo": "러브, 로지",
        "year": "2014",
        "genre": "로맨스",
        "runtime": 102,
        "lines": [
          "끝없이 엇갈리는 12년의 사랑.",
          "우리, 언제쯤 사랑인 걸 알까요?"
        ],
        "cover": "https://image.tmdb.org/t/p/w500/pJmYm15nC0mHm5CAoD1WhOE1Jsi.jpg",
        "tint": "75 78 36",
        "linkBg": "rgb(26 27 13 / 0.45)",
        "pickReason": "끝없이 엇갈리는 12년의 사랑. 우리, 언제쯤 사랑인 걸 알까요?",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "어릴 때부터 모든 것을 함께 겪어온 단짝 로지와 알렉스는 고등학교 졸업 후 영국의 작은 고향마을을 떠나 미국 보스턴의 대학에 함께 가기로 약속한다. 하지만 서로의 감정을 숨긴 채 각자 다른 파트너와 간 졸업파티에서 한 순간의 실수로 전혀 다른 삶을 살게 된 두 사람.",
        "rating": {
          "votes": "6.6천",
          "score": "7.8"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "662237",
        "titleKo": "새콤달콤",
        "year": "2021",
        "genre": "드라마",
        "runtime": 101,
        "lines": [
          "사랑의 온도가 식어 가는",
          "마음이 이해될 때가 있어요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2eMfHvuKw0QK0CGowPO9TeC4zpA.jpg",
        "tint": "80 67 64",
        "linkBg": "rgb(28 23 22 / 0.45)",
        "pickReason": "사랑의 온도가 식어 가는 마음이 이해될 때가 있어요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "눈에서 멀어지면 마음에서도 멀어진다? 장거리 연애를 시작한 한 커플이 현실의 벽에 부딪힌다. 달콤했던 그들의 연애가 점점 쓴맛으로 변해가는 느낌. 아무리 애써봐도 소용없는 걸까?",
        "rating": {
          "votes": "267",
          "score": "7.7"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "639",
        "titleKo": "해리가 샐리를 만났을 때",
        "year": "1989",
        "genre": "코미디",
        "runtime": 96,
        "lines": [
          "사랑과 우정 사이에서 마음이 흔들릴",
          "때 그리움을 건드리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/m4IfPfmR3LELJgu5aa03CIennTF.jpg",
        "tint": "80 71 74",
        "linkBg": "rgb(28 25 26 / 0.45)",
        "pickReason": "사랑과 우정 사이에서 마음이 흔들릴 때 그리움을 건드리는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "대학 졸업 후 뉴욕행을 함께 하게 된 해리와 샐리. ‘남자와 여자는 친구가 될 수 없다’는 명제로 두 사람은 설전을 벌이고, 성격도 취향도 정반대인 서로를 별종이라 생각한다. 뉴욕에 도착한 두 사람은 짧은 인사를 나누고 곧바로 헤어진다.",
        "rating": {
          "votes": "4.8천",
          "score": "7.4"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "1581",
        "titleKo": "로맨틱 홀리데이",
        "year": "2006",
        "genre": "코미디",
        "runtime": 136,
        "lines": [
          "연애로 지친 마음이 잠시",
          "쉬어 가기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/eN7rAl9kJ390iu9Rfz8shYgToZ1.jpg",
        "tint": "80 61 51",
        "linkBg": "rgb(28 21 18 / 0.45)",
        "pickReason": "연애로 지친 마음이 잠시 쉬어 가기 좋은 영화예요.",
        "skipReason": "좋은 영화지만 2시간 16분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "로스앤젤레스에서 예고편 회사를 운영하는 아만다는 남자친구의 외도에 지치고, 영국의 기자 아이리스는 사랑한 남자의 약혼 소식에 상처받는다. 크리스마스만큼은 익숙한 삶에서 벗어나고 싶은 두 사람은 인터넷에서 만나 이 주 동안 서로의 집을 바꾸기로 한다.",
        "rating": {
          "votes": "5.8천",
          "score": "7.1"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "872",
        "titleKo": "사랑은 비를 타고",
        "year": "1952",
        "genre": "코미디",
        "runtime": 102,
        "lines": [
          "사랑과 웃음이 필요한 날 보기",
          "좋은 유쾌한 고전 뮤지컬이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xF6VrA1PZHd6IcypGpjmQ3UgLXx.jpg",
        "tint": "69 80 66",
        "linkBg": "rgb(24 28 23 / 0.45)",
        "pickReason": "사랑과 웃음이 필요한 날 보기 좋은 유쾌한 고전 뮤지컬이에요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "1920년대 할리우드, 무성영화 스타 돈 록우드는 여배우 리나와 인기 있는 짝을 이루지만 스크린 밖에서는 그녀의 일방적인 관심이 부담스럽다. 팬들을 피해 달아나다 만난 배우 지망생 캐시는 그의 유명세에 아랑곳하지 않고 연기를 비판해 뜻밖의 인상을 남긴다.",
        "rating": {
          "votes": "3.7천",
          "score": "8.1"
        },
        "otts": [
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "72570",
        "titleKo": "서약",
        "year": "2012",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "기억이 사라진 사랑을 다시",
          "되짚는 마음에 공감돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rjHc33xVVEgpbPg6vDjGcZfQSNv.jpg",
        "tint": "65 68 80",
        "linkBg": "rgb(23 24 28 / 0.45)",
        "pickReason": "기억이 사라진 사랑을 다시 되짚는 마음에 공감돼요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "서로를 사랑하며 결혼생활을 이어 가던 페이지와 레오는 뜻밖의 교통사고를 당하고, 페이지는 오랜 의식 불명 끝에 눈을 뜬다. 아내가 깨어났다는 기쁨도 잠시, 레오는 그녀가 자신과 함께 보낸 시간은 물론 결혼했다는 사실조차 기억하지 못한다는 것을 알게 된다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.2"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "4584",
        "titleKo": "센스 앤 센서빌리티",
        "year": "1995",
        "genre": "드라마",
        "runtime": 136,
        "lines": [
          "사랑과 마음앓이 사이에서 복잡할",
          "때 위로가 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/eaBGGS9lrodxadkd1BIBuAiA6qN.jpg",
        "tint": "80 57 46",
        "linkBg": "rgb(28 20 16 / 0.45)",
        "pickReason": "사랑과 마음앓이 사이에서 복잡할 때 위로가 되는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 16분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "헨리 대시우드가 세상을 떠나자 영지 놀랜드 파크는 전처 소생의 아들 존에게 넘어가고, 미망인과 세 딸 엘리너, 메리앤, 마거릿에게는 한 해 500파운드의 유산만 남는다.",
        "rating": {
          "votes": "1.9천",
          "score": "7.4"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "38",
        "titleKo": "이터널 선샤인",
        "year": "2004",
        "genre": "SF",
        "runtime": 108,
        "lines": [
          "이별 뒤 마음이 복잡할 때",
          "공감하며 보기 좋은 작품이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jULvvUymAqM18gIDHbMRfKHbCSB.jpg",
        "tint": "72 75 80",
        "linkBg": "rgb(25 26 28 / 0.45)",
        "pickReason": "이별 뒤 마음이 복잡할 때 공감하며 보기 좋은 작품이에요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "조엘은 아픈 기억만을 지워준다는 라쿠나사를 찾아가 헤어진 연인 클레멘타인의 기억을 지우기로 결심한다. 기억이 사라져 갈수록 조엘은 사랑이 시작되던 순간, 행복한 기억들, 가슴 속에 각인된 추억들을 지우기 싫어지기만 하는데...",
        "rating": {
          "votes": "1.7만",
          "score": "8.1"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "4922",
        "titleKo": "벤자민 버튼의 시간은 거꾸로 간다",
        "year": "2008",
        "genre": "드라마",
        "runtime": 166,
        "lines": [
          "그의 시간은",
          "거꾸로 간다."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/9QxP0nzAyPQfqJIB0xcvglND5UL.jpg",
        "tint": "57 43 32",
        "linkBg": "rgb(20 15 11 / 0.45)",
        "pickReason": "그의 시간은 거꾸로 간다.",
        "skipReason": "좋은 영화지만 2시간 46분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "1차 세계 대전 말 뉴올리언즈. 80세의 외모를 가진 아기 벤자민 버튼이 태어난다. 사랑하는 아내가 벤자민을 낳다 세상을 떠난 것에 대한 분노와 아이의 평범하지 않은 외모에 경악한 벤자민의 아버지는 분노를 참지 못하고 그를 놀란 하우스 양로원 현관 앞에 버린다.",
        "rating": {
          "votes": "1.4만",
          "score": "7.6"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "382217",
        "titleKo": "가려진 시간",
        "year": "2016",
        "genre": "판타지",
        "runtime": 129,
        "lines": [
          "슬픔과 외로움을 천천히 안아 주고",
          "싶을 때 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/exZ5ZdhaRGWA34tK8KyeMvr8k6o.jpg",
        "tint": "80 54 42",
        "linkBg": "rgb(28 19 15 / 0.45)",
        "pickReason": "슬픔과 외로움을 천천히 안아 주고 싶을 때 어울리는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "엄마를 잃은 뒤 새아빠를 따라 외딴섬 화노도로 이사 온 소녀 수린은 누구와도 어울리지 못한 채 자신만의 공상 속에서 지낸다. 그런 수린에게 같은 반 소년 성민이 먼저 다가오고, 두 아이는 둘만의 암호와 둘만의 비밀 장소에서 둘만 아는 추억을 쌓아 간다.",
        "rating": {
          "votes": "192",
          "score": "7.2"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "313369",
        "titleKo": "라라랜드",
        "year": "2016",
        "genre": "코미디",
        "runtime": 127,
        "lines": [
          "꿈과 사랑을 좇는 마음의 설렘과",
          "아쉬움을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ad9ndytwOckyShSc0A6tx1rZRkW.jpg",
        "tint": "55 54 80",
        "linkBg": "rgb(19 19 28 / 0.45)",
        "pickReason": "꿈과 사랑을 좇는 마음의 설렘과 아쉬움을 담은 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "차들로 빽빽이 들어찬 LA의 고속도로. 거북이 걸음이던 도로가 뚫리기 시작하지만 미아 지금 손에 든 연기 오디션 대본을 놓지 못한다. 세바스찬은 경적을 누르며 미아를 노려보고는 사라진다. 악연의 시작.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "1064486",
        "titleKo": "달팽이의 회고록",
        "year": "2024",
        "genre": "애니메이션",
        "runtime": 94,
        "lines": [
          "달팽이의 회고록은 외로운 마음에",
          "다정하게 스며드는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/3KcdpigleJPQu1Z0Y0RlspayHlQ.jpg",
        "tint": "77 47 32",
        "linkBg": "rgb(27 16 11 / 0.45)",
        "pickReason": "달팽이의 회고록은 외로운 마음에 다정하게 스며드는 애니메이션이에요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "'그레이스'는 자신의 달팽이, '실비아'에게 살아온 이야기를 시작한다. 잦은 병치레, 수면무호흡증으로 언제 위험해질지 모르는 알코올 중독자 아빠, 또래 친구들의 괴롭힘… 씁쓸한 유년 시절 유일한 빛이자 영웅이 되어준 건 쌍둥이 '길버트'이다.",
        "rating": {
          "votes": "859",
          "score": "8.1"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "1587",
        "titleKo": "길버트 그레이프",
        "year": "1993",
        "genre": "로맨스",
        "runtime": 118,
        "lines": [
          "가족을 돌보느라 지친",
          "마음이 쉬어가는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/iKyOkIMkgcBFdPas2ArQJHiTW1n.jpg",
        "tint": "80 76 65",
        "linkBg": "rgb(28 27 23 / 0.45)",
        "pickReason": "가족을 돌보느라 지친 마음이 쉬어가는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "아이오와의 작은 마을에서 식료품점 직원으로 일하는 길버트는 아버지가 세상을 떠난 뒤 가족의 생계를 책임져 왔다. 집 밖에 거의 나가지 않는 어머니와 누이들, 늘 돌봄이 필요한 동생 어니를 챙기다 보면 자신의 미래를 생각할 틈도 없다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.7"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "76",
        "titleKo": "비포 선라이즈",
        "year": "1995",
        "genre": "드라마",
        "runtime": 101,
        "lines": [
          "설렘이 필요한 밤에",
          "떠올리게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/o7mLGNdzY1z6w2bQv0NJNOoVKks.jpg",
        "tint": "80 58 51",
        "linkBg": "rgb(28 20 18 / 0.45)",
        "pickReason": "설렘이 필요한 밤에 떠올리게 되는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "프랑스 파리의 소르본느 대학생인 셀린느는 헝가리 부다페스트에 사는 할머니를 만나고, 가을 학기 개강에 맞춰 파리로 돌아가는 길이다.",
        "rating": {
          "votes": "5.0천",
          "score": "8.0"
        },
        "otts": [
          "wavve"
        ]
      },
      {
        "id": "1466115",
        "titleKo": "오늘 밤, 세계에서 이 사랑이 사라진다 해도",
        "year": "2025",
        "genre": "로맨스",
        "runtime": 106,
        "lines": [
          "매일 기억이 사라지는 사랑이",
          "안타까울 때 떠올릴 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bMA6E5cu1QUMehjBZOjWjqQjhey.jpg",
        "tint": "80 66 49",
        "linkBg": "rgb(28 23 17 / 0.45)",
        "pickReason": "매일 기억이 사라지는 사랑이 안타까울 때 떠올릴 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "하루가 지나면 모든 기억이 사라지는 특별한 여고생. 그녀 앞에 조용하고 다정한 같은 반 남학생이 나타난다. 매일이 첫날처럼 새로운 그들의 사랑은 과연 피어날 수 있을까?",
        "rating": {
          "votes": "246",
          "score": "8.5"
        },
        "otts": [
          "netflix"
        ]
      }
    ]
  ],
  "excited/thrill": [
    [
      {
        "id": "4523",
        "titleKo": "마법에 걸린 사랑",
        "year": "2007",
        "genre": "코미디",
        "runtime": 107,
        "lines": [
          "동화 같은 로맨스와 노래로 기분",
          "전환하고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/wCd7lm7gKhq1ci0ug3Bw3JUnFNF.jpg",
        "tint": "51 68 80",
        "linkBg": "rgb(18 24 28 / 0.45)",
        "pickReason": "동화 같은 로맨스와 노래로 기분 전환하고 싶을 때 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "인생이 동화 그 자체인 동화속 여자, 지젤. 아름다운 외모, 착한 마음씨, 사랑스런 노래 솜씨, 그리고 동물들과 대화할 수 있는 능력까지 모든 미덕을 갖춘 그녀는 동화 세계인 안달라시아에서 행복하게 살아간다. 유일한 꿈이 있다면 백마 탄 왕자를 만나 결혼하는 것.",
        "rating": {
          "votes": "5.9천",
          "score": "6.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "570131",
        "titleKo": "러브 앳",
        "year": "2019",
        "genre": "코미디",
        "runtime": 117,
        "lines": [
          "사랑의 설렘을 되찾고",
          "싶은 날 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/6wCCpvdgjVU0Rpo1ar8VyshYc09.jpg",
        "tint": "77 80 76",
        "linkBg": "rgb(27 28 27 / 0.45)",
        "pickReason": "사랑의 설렘을 되찾고 싶은 날 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "아내 ‘올리비아’와 다투고 만취 상태로 잠에서 깨어난 ‘라파엘’은 평소와 다름을 느낀다. 같은 듯 다른 세상. 베스트셀러 스타 작가로서의 삶은 간데없고 중학교 선생님이라고! 베프 ‘펠릭스’는 탁구광이 되어 있고 결정적으로!! 아내 ‘올리비아’는 자신을 아예 모른 채 유…",
        "rating": {
          "votes": "886",
          "score": "7.0"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "1355666",
        "titleKo": "고백의 역사",
        "year": "2025",
        "genre": "로맨스",
        "runtime": 119,
        "lines": [
          "첫사랑의 서툰 감정을",
          "떠올리게 하는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/hOi5K1tx8aAZN239VU1qzvyao87.jpg",
        "tint": "80 79 70",
        "linkBg": "rgb(28 28 25 / 0.45)",
        "pickReason": "첫사랑의 서툰 감정을 떠올리게 하는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "사랑에 빠진 10대 소녀, 학교 최고 인기남의 마음을 얻기 위해 곱슬머리를 생머리로 바꾸기로 결심한다.",
        "rating": {
          "votes": "243",
          "score": "8.2"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "76",
        "titleKo": "비포 선라이즈",
        "year": "1995",
        "genre": "드라마",
        "runtime": 101,
        "lines": [
          "설렘이 필요한 밤에",
          "떠올리게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/o7mLGNdzY1z6w2bQv0NJNOoVKks.jpg",
        "tint": "80 58 51",
        "linkBg": "rgb(28 20 18 / 0.45)",
        "pickReason": "설렘이 필요한 밤에 떠올리게 되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "프랑스 파리의 소르본느 대학생인 셀린느는 헝가리 부다페스트에 사는 할머니를 만나고, 가을 학기 개강에 맞춰 파리로 돌아가는 길이다.",
        "rating": {
          "votes": "5.0천",
          "score": "8.0"
        },
        "otts": [
          "wavve"
        ]
      }
    ],
    [
      {
        "id": "537915",
        "titleKo": "애프터",
        "year": "2019",
        "genre": "드라마",
        "runtime": 106,
        "lines": [
          "치열한 첫사랑의 설렘이",
          "당기는 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/zTZ7Q9mAwBQoYaR8HgGbmBNp6AC.jpg",
        "tint": "80 47 37",
        "linkBg": "rgb(28 16 13 / 0.45)",
        "pickReason": "치열한 첫사랑의 설렘이 당기는 때 어울려요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "대학 입학 후 첫 파티에 초대 받게 된 신입생 ‘테사’는 진실게임을 하던 중 키스 벌칙에 걸리고 만다. 상대는 학교에서 유명한 반항아 ‘하딘’. 키스를 앞둔 0.1초 전, 모두가 주목하는 그 순간 ‘테사’는 ‘하딘’의 입술을 거절하고 만다.",
        "rating": {
          "votes": "8.6천",
          "score": "7.1"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "200727",
        "titleKo": "러브, 로지",
        "year": "2014",
        "genre": "로맨스",
        "runtime": 102,
        "lines": [
          "끝없이 엇갈리는 12년의 사랑.",
          "우리, 언제쯤 사랑인 걸 알까요?"
        ],
        "cover": "https://image.tmdb.org/t/p/w500/pJmYm15nC0mHm5CAoD1WhOE1Jsi.jpg",
        "tint": "75 78 36",
        "linkBg": "rgb(26 27 13 / 0.45)",
        "pickReason": "끝없이 엇갈리는 12년의 사랑. 우리, 언제쯤 사랑인 걸 알까요?",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "어릴 때부터 모든 것을 함께 겪어온 단짝 로지와 알렉스는 고등학교 졸업 후 영국의 작은 고향마을을 떠나 미국 보스턴의 대학에 함께 가기로 약속한다. 하지만 서로의 감정을 숨긴 채 각자 다른 파트너와 간 졸업파티에서 한 순간의 실수로 전혀 다른 삶을 살게 된 두 사람.",
        "rating": {
          "votes": "6.6천",
          "score": "7.8"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "614409",
        "titleKo": "내가 사랑했던 모든 남자들에게: 언제나 그리고 영원히",
        "year": "2021",
        "genre": "로맨스",
        "runtime": 114,
        "lines": [
          "사랑과 미래 사이에서 흔들리는",
          "마음을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/1XPXxDeHpEOsIazFyIhRNCenUZb.jpg",
        "tint": "79 80 75",
        "linkBg": "rgb(28 28 26 / 0.45)",
        "pickReason": "사랑과 미래 사이에서 흔들리는 마음을 담은 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "한국으로 가족 여행을 다녀왔다. 대학 입시는 결과만 기다리면 된다. 고등학교 졸업을 앞둔 라라 진. 하지만 새로운 고민이 시작된다. 나의 미래, 거기에도 피터가 있을까?",
        "rating": {
          "votes": "2.1천",
          "score": "7.5"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "369557",
        "titleKo": "싱 스트리트",
        "year": "2016",
        "genre": "로맨스",
        "runtime": 106,
        "lines": [
          "서툰 첫사랑과 음악이",
          "반짝이는 청춘 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kUYfLv9V5mKPb2lJadzgOI67AFt.jpg",
        "tint": "80 71 59",
        "linkBg": "rgb(28 25 21 / 0.45)",
        "pickReason": "서툰 첫사랑과 음악이 반짝이는 청춘 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "‘코너’는 전학을 가게 된 학교에서 모델처럼 멋진 ‘라피나’를 보고 첫 눈에 반해 사랑에 빠진다. ‘라피나’에게 잘 보이고 싶은 마음에 덜컥 밴드를 하고 있다는 거짓말을 한 ‘코너’는 급기야 뮤직비디오 출연까지 제안하고 승낙을 얻는다.",
        "rating": {
          "votes": "2.5천",
          "score": "7.9"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "666277",
        "titleKo": "패스트 라이브즈",
        "year": "2023",
        "genre": "드라마",
        "runtime": 106,
        "lines": [
          "인연의 타이밍을 놓친 마음을 조용히",
          "들여다보고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5igEts2tRTgUd2gz0uuldAx0tcD.jpg",
        "tint": "80 44 42",
        "linkBg": "rgb(28 15 15 / 0.45)",
        "pickReason": "인연의 타이밍을 놓친 마음을 조용히 들여다보고 싶을 때 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "12살의 어느 날, 해성의 인생에서 갑자기 사라져버린 첫사랑, 나영. 12년 후, 나영은 뉴욕에서 작가의 꿈을 안고 살아가다 SNS를 통해 우연히 어린 시절 첫사랑 해성이 자신을 찾고 있었다는 사실을 알게 된다.",
        "rating": {
          "votes": "2.5천",
          "score": "7.7"
        },
        "otts": [
          "netflix",
          "tving"
        ]
      }
    ],
    [
      {
        "id": "72570",
        "titleKo": "서약",
        "year": "2012",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "기억이 사라진 사랑을 다시",
          "되짚는 마음에 공감돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rjHc33xVVEgpbPg6vDjGcZfQSNv.jpg",
        "tint": "65 68 80",
        "linkBg": "rgb(23 24 28 / 0.45)",
        "pickReason": "기억이 사라진 사랑을 다시 되짚는 마음에 공감돼요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "서로를 사랑하며 결혼생활을 이어 가던 페이지와 레오는 뜻밖의 교통사고를 당하고, 페이지는 오랜 의식 불명 끝에 눈을 뜬다. 아내가 깨어났다는 기쁨도 잠시, 레오는 그녀가 자신과 함께 보낸 시간은 물론 결혼했다는 사실조차 기억하지 못한다는 것을 알게 된다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.2"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "38",
        "titleKo": "이터널 선샤인",
        "year": "2004",
        "genre": "SF",
        "runtime": 108,
        "lines": [
          "이별 뒤 마음이 복잡할 때",
          "공감하며 보기 좋은 작품이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jULvvUymAqM18gIDHbMRfKHbCSB.jpg",
        "tint": "72 75 80",
        "linkBg": "rgb(25 26 28 / 0.45)",
        "pickReason": "이별 뒤 마음이 복잡할 때 공감하며 보기 좋은 작품이에요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "조엘은 아픈 기억만을 지워준다는 라쿠나사를 찾아가 헤어진 연인 클레멘타인의 기억을 지우기로 결심한다. 기억이 사라져 갈수록 조엘은 사랑이 시작되던 순간, 행복한 기억들, 가슴 속에 각인된 추억들을 지우기 싫어지기만 하는데...",
        "rating": {
          "votes": "1.7만",
          "score": "8.1"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "397567",
        "titleKo": "신과함께-죄와 벌",
        "year": "2017",
        "genre": "액션",
        "runtime": 139,
        "lines": [
          "누구나 가지만 아무도 본 적 없는",
          "곳, 새로운 세계의 문이 열린다!"
        ],
        "cover": "https://image.tmdb.org/t/p/w500/z54zrEXAKd5u1SCPNOIAKgvGXte.jpg",
        "tint": "51 45 50",
        "linkBg": "rgb(18 16 18 / 0.45)",
        "pickReason": "누구나 가지만 아무도 본 적 없는 곳, 새로운 세계의 문이 열린다!",
        "skipReason": "좋은 영화지만 2시간 19분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "살인, 나태, 거짓, 불의, 배신, 폭력, 천륜 7개의 지옥에서 7번의 재판을 무사히 통과한 망자만이 환생하여 새로운 삶을 시작할 수 있다. 화재 사고 현장에서 여자아이를 구하고 죽음을 맞이한 소방관 자홍, 그의 앞에 저승차사 해원맥과 덕춘이 나타난다.",
        "rating": {
          "votes": "1.3천",
          "score": "8.1"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "76726",
        "titleKo": "크로니클",
        "year": "2012",
        "genre": "SF",
        "runtime": 84,
        "lines": [
          "억울함과 분노가 쌓인 날, 그",
          "마음을 들여다볼 만한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/nehYrjkVckmQiyVx9TB80MPcCsd.jpg",
        "tint": "55 41 38",
        "linkBg": "rgb(19 14 13 / 0.45)",
        "pickReason": "억울함과 분노가 쌓인 날, 그 마음을 들여다볼 만한 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "평범한 고교생 친구 앤드류와 맷, 스티브는 어느 날, 우연히 발견한 땅굴에서 무언가를 본 이후 그들에게 생긴 작은 변화를 알게 된다. 작은 손짓만으로 물건을 이리 저리 움직이거나, 포크로 찔러도 다치지 않는 등 특별한 능력을 갖게 된 것.",
        "rating": {
          "votes": "6.0천",
          "score": "6.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      }
    ]
  ],
  "excited/laugh": [
    [
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "597219",
        "titleKo": "반쪽의 이야기",
        "year": "2020",
        "genre": "코미디",
        "runtime": 104,
        "lines": [
          "말 못 한 마음을 품은 이들에게",
          "조용히 공감하는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jC1PNXGET1ZZQyrJvdFhPfXdPP1.jpg",
        "tint": "80 77 74",
        "linkBg": "rgb(28 27 26 / 0.45)",
        "pickReason": "말 못 한 마음을 품은 이들에게 조용히 공감하는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "내성적인 모범생 엘리에게 찾아온 로맨스 프로젝트. 학교 운동선수 폴을 도와 인기녀의 마음을 얻어야 한다. 그렇게 예기치 않은 인연을 맺는 세 사람. 하지만 엘리의 마음속에도 그녀를 향한 사랑이 싹트고 만다. 이 묘한 삼각관계, 대체 어디로 향할까?",
        "rating": {
          "votes": "1.6천",
          "score": "7.1"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "449176",
        "titleKo": "러브, 사이먼",
        "year": "2018",
        "genre": "코미디",
        "runtime": 110,
        "lines": [
          "숨긴 마음이 풀려",
          "따뜻해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5Gf4bV9MqB0INHSLlVvVOQ4nAzM.jpg",
        "tint": "80 35 60",
        "linkBg": "rgb(28 12 21 / 0.45)",
        "pickReason": "숨긴 마음이 풀려 따뜻해지는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "사이먼은 평범한 삶을 사는 고등학생이다. 사랑하는 가족이 있고 친구들이있다. 다만, 자신이 게이인 걸 아무도 모른다는 것뿐. 남들과 다를 바가 없지만 게이라는 이유로 남들이 자신을 다르게 볼까 마음 한 켠에 고민을 안고 다닌다.",
        "rating": {
          "votes": "6.4천",
          "score": "8.0"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "19913",
        "titleKo": "500일의 썸머",
        "year": "2009",
        "genre": "코미디",
        "runtime": 95,
        "lines": [
          "사랑이 어긋나 마음이 복잡할",
          "때 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/oQdXN6HQGba1Y2h7DEMJT45xxfn.jpg",
        "tint": "80 54 47",
        "linkBg": "rgb(28 19 16 / 0.45)",
        "pickReason": "사랑이 어긋나 마음이 복잡할 때 어울리는 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "자신의 인생을 바꿔줄 운명적인 사랑이 나타날 것이라 믿는 순수청년 톰. 어느 날 사장의 새로운 비서로 나타난 썸머를 처음 보는 순간 강렬한 스파크를 일으키며 자신의 반쪽임을 직감한다. 이후 대책없이 썸머에게 빠져드는 톰.",
        "rating": {
          "votes": "1.1만",
          "score": "7.3"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "872",
        "titleKo": "사랑은 비를 타고",
        "year": "1952",
        "genre": "코미디",
        "runtime": 102,
        "lines": [
          "사랑과 웃음이 필요한 날 보기",
          "좋은 유쾌한 고전 뮤지컬이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xF6VrA1PZHd6IcypGpjmQ3UgLXx.jpg",
        "tint": "69 80 66",
        "linkBg": "rgb(24 28 23 / 0.45)",
        "pickReason": "사랑과 웃음이 필요한 날 보기 좋은 유쾌한 고전 뮤지컬이에요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "1920년대 할리우드, 무성영화 스타 돈 록우드는 여배우 리나와 인기 있는 짝을 이루지만 스크린 밖에서는 그녀의 일방적인 관심이 부담스럽다. 팬들을 피해 달아나다 만난 배우 지망생 캐시는 그의 유명세에 아랑곳하지 않고 연기를 비판해 뜻밖의 인상을 남긴다.",
        "rating": {
          "votes": "3.7천",
          "score": "8.1"
        },
        "otts": [
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "43949",
        "titleKo": "플립",
        "year": "2010",
        "genre": "로맨스",
        "runtime": 93,
        "lines": [
          "서툰 첫사랑의 마음을 헤아리며",
          "따뜻해지고 싶을 때 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/cTrDvMeKGagEk07x9lwewGNofgh.jpg",
        "tint": "75 67 44",
        "linkBg": "rgb(26 23 15 / 0.45)",
        "pickReason": "서툰 첫사랑의 마음을 헤아리며 따뜻해지고 싶을 때 어울리는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "건너편에 이사 온 브라이스를 보고 첫 눈에 사랑을 직감한 7살 줄리. 그 후로 줄리는 브라이스에게 끊임없이 마음을 표현하지만, 나무가 잘리는 걸 막기 위해 시위를 하는 등 남다른 행동을 하는 줄리의 모습이 이상할 뿐이다. 그런 줄리를 요리조리 피해 다니기를 6년.",
        "rating": {
          "votes": "3.5천",
          "score": "8.0"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "662237",
        "titleKo": "새콤달콤",
        "year": "2021",
        "genre": "드라마",
        "runtime": 101,
        "lines": [
          "사랑의 온도가 식어 가는",
          "마음이 이해될 때가 있어요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2eMfHvuKw0QK0CGowPO9TeC4zpA.jpg",
        "tint": "80 67 64",
        "linkBg": "rgb(28 23 22 / 0.45)",
        "pickReason": "사랑의 온도가 식어 가는 마음이 이해될 때가 있어요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "눈에서 멀어지면 마음에서도 멀어진다? 장거리 연애를 시작한 한 커플이 현실의 벽에 부딪힌다. 달콤했던 그들의 연애가 점점 쓴맛으로 변해가는 느낌. 아무리 애써봐도 소용없는 걸까?",
        "rating": {
          "votes": "267",
          "score": "7.7"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "490132",
        "titleKo": "그린 북",
        "year": "2018",
        "genre": "드라마",
        "runtime": 130,
        "lines": [
          "서로를 알아 가며 편견을 넘는",
          "여정이 반가운 사람에게 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dyqQ12gZGwl5Y0R9UsLBDkZWOUA.jpg",
        "tint": "47 76 80",
        "linkBg": "rgb(16 27 28 / 0.45)",
        "pickReason": "서로를 알아 가며 편견을 넘는 여정이 반가운 사람에게 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "1962년 뉴욕에서 일자리를 잃은 토니는 거친 입담과 주먹에 자신이 있지만, 유명 피아니스트 돈 셜리가 내민 제안은 낯설다. 남부 순회공연의 운전기사이자 경호원이 되어 달라는 제안을 받아들인 그는 우아하고 엄격한 셜리와 여행을 시작한다.",
        "rating": {
          "votes": "1.3만",
          "score": "8.2"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "430214",
        "titleKo": "밤은 짧아 걸어 아가씨야",
        "year": "2017",
        "genre": "코미디",
        "runtime": 93,
        "lines": [
          "설렘이 필요할 때 즐기기",
          "좋은 판타지 로맨스예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i1iNwBM9DrwhGsK95R7WvmLKpOU.jpg",
        "tint": "80 63 62",
        "linkBg": "rgb(28 22 22 / 0.45)",
        "pickReason": "설렘이 필요할 때 즐기기 좋은 판타지 로맨스예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "\"아, 선배! 또 만났네요.\" \"어쩌다 지나가는 길이었어.\" 천진난만한 검은 머리 아가씨를 남몰래 좋아하는 선배는 오늘도 그녀의 관심을 받기 위해 우연을 가장한 *최대한 그녀의 눈앞에서 알짱거리기, 일명 최눈알 작전을 이어간다.",
        "rating": {
          "votes": "268",
          "score": "7.4"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "335797",
        "titleKo": "씽",
        "year": "2016",
        "genre": "애니메이션",
        "runtime": 108,
        "lines": [
          "꿈이 흐려질 때 힘이",
          "되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kKDXw5uRCioD522P1skH49YLNAH.jpg",
        "tint": "45 57 80",
        "linkBg": "rgb(16 20 28 / 0.45)",
        "pickReason": "꿈이 흐려질 때 힘이 되는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "관객이 끊긴 극장을 지키려는 코알라 버스터 문은 노래 경연으로 다시 한번 객석을 채우겠다는 계획을 세운다. 하지만 전단지의 실수로 천 달러였던 상금이 십만 달러가 되면서, 저마다 꿈을 품은 동물들이 극장 앞으로 몰려든다.",
        "rating": {
          "votes": "8.7천",
          "score": "7.1"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "313369",
        "titleKo": "라라랜드",
        "year": "2016",
        "genre": "코미디",
        "runtime": 127,
        "lines": [
          "꿈과 사랑을 좇는 마음의 설렘과",
          "아쉬움을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ad9ndytwOckyShSc0A6tx1rZRkW.jpg",
        "tint": "55 54 80",
        "linkBg": "rgb(19 19 28 / 0.45)",
        "pickReason": "꿈과 사랑을 좇는 마음의 설렘과 아쉬움을 담은 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "차들로 빽빽이 들어찬 LA의 고속도로. 거북이 걸음이던 도로가 뚫리기 시작하지만 미아 지금 손에 든 연기 오디션 대본을 놓지 못한다. 세바스찬은 경적을 누르며 미아를 노려보고는 사라진다. 악연의 시작.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "575718",
        "titleKo": "해치지않아",
        "year": "2020",
        "genre": "코미디",
        "runtime": 117,
        "lines": [
          "지친 날 가볍게 웃고 싶어질",
          "때 보기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fZq0zMcQakkMV3ap7bRvtq0qJoD.jpg",
        "tint": "80 60 45",
        "linkBg": "rgb(28 21 16 / 0.45)",
        "pickReason": "지친 날 가볍게 웃고 싶어질 때 보기 좋은 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "생계형 수습 변호사 태수에게 찾아온 일생일대의 기회, 위기의 동물원 동산파크를 구하라! 동산파크의 새 원장이 된 그는 손님은커녕 동물조차 없는 동물원을 살리기 위해 직원들에게 동물로 위장근무 하자는 기상천외한 제안을 한다.",
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "453127",
        "titleKo": "청년경찰",
        "year": "2017",
        "genre": "코미디",
        "runtime": 109,
        "lines": [
          "친구와 웃으며 짜릿한 활약을 즐기고",
          "싶은 날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/q80MQrVj8NivteUXd3PHbVsaeAY.jpg",
        "tint": "77 77 80",
        "linkBg": "rgb(27 27 28 / 0.45)",
        "pickReason": "친구와 웃으며 짜릿한 활약을 즐기고 싶은 날 어울리는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "몸부터 움직이는 기준과 이론을 먼저 떠올리는 희열은 성격은 달라도 경찰대에서 함께 훈련하며 가까워진 친구다. 오랜만에 외출한 밤, 두 사람은 거리에서 한 여성이 납치되는 장면을 목격하고 배운 대로 경찰에 신고한다.",
        "rating": {
          "votes": "263",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "460668",
        "titleKo": "아이 필 프리티",
        "year": "2018",
        "genre": "코미디",
        "runtime": 110,
        "lines": [
          "자존감이 떨어진 순간, 나를",
          "새롭게 보게 하는 유쾌한 이야기."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5tw2FTUOBIyg6BcEtE5N2Dxut2N.jpg",
        "tint": "80 61 61",
        "linkBg": "rgb(28 21 21 / 0.45)",
        "pickReason": "자존감이 떨어진 순간, 나를 새롭게 보게 하는 유쾌한 이야기.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "뛰어난 패션센스에 매력적인 성격이지만 통통한 몸매가 불만인 르네, 예뻐지기만 하면 뭐든 다 할 수 있을 것만 같다. 하늘에 온 마음을 담아 간절히 소원을 빌지만 당연히 달라지는 건 1%도 없고. 오늘도 헬스클럽에서 스피닝에 열중하는 르네.",
        "rating": {
          "votes": "2.2천",
          "score": "6.4"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      }
    ]
  ],
  "happy/thrill": [
    [
      {
        "id": "10947",
        "titleKo": "하이 스쿨 뮤지컬",
        "year": "2006",
        "genre": "코미디",
        "runtime": 98,
        "lines": [
          "친구들과 꿈을 응원하며 자신감을",
          "찾고 싶을 때 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/7QuALq6XizODLfdEDonzuSUGlPD.jpg",
        "tint": "80 44 39",
        "linkBg": "rgb(28 15 14 / 0.45)",
        "pickReason": "친구들과 꿈을 응원하며 자신감을 찾고 싶을 때 어울리는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "농구부 주장이며 인기 만점의 꽃미남 트로이와 똑똑하지만 부끄러움이 많은 여학생 가브리엘라가 송년 파티에서 우연히 노래를 부르게 된다. 처음엔 친구들의 장난으로 시작했던 노래가 두 사람의 목소리가 절묘한 하모니를 이루자 둘을 한마음으로 노래를 부르게 된다.",
        "rating": {
          "votes": "4.9천",
          "score": "6.5"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "2976",
        "titleKo": "헤어스프레이",
        "year": "2007",
        "genre": "코미디",
        "runtime": 116,
        "lines": [
          "기분이 가라앉을 때",
          "들썩이게 해줄 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i5eAYyMmt0SR0wuOTidfX6NEbNR.jpg",
        "tint": "80 73 71",
        "linkBg": "rgb(28 26 25 / 0.45)",
        "pickReason": "기분이 가라앉을 때 들썩이게 해줄 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "1962년 볼티모어, 춤을 사랑하는 트레이시는 매일 친구 페니와 텔레비전 앞에 앉아 인기 댄스 프로그램의 무대에 서는 꿈을 꾼다. 출연자를 뽑는 오디션에 도전하지만, 방송국 매니저 벨마는 그녀의 몸매와 인종차별에 반대하는 태도를 이유로 문을 닫아 버린다.",
        "rating": {
          "votes": "2.7천",
          "score": "6.7"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "11176",
        "titleKo": "머펫 무비",
        "year": "1979",
        "genre": "가족",
        "runtime": 97,
        "lines": [
          "꿈과 우정이 반짝이는 여정을",
          "기분 좋게 들려주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/8LUjnIW5ph6pHoXDE3Zg4iVi6BV.jpg",
        "tint": "80 74 74",
        "linkBg": "rgb(28 26 26 / 0.45)",
        "pickReason": "꿈과 우정이 반짝이는 여정을 기분 좋게 들려주는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "개구리 머펫이 헐리우드에 오디션을 보러 떠나며 여정에서 친구들을 만나고 악당들에게 쫓기는 과정을 그린 영화",
        "rating": {
          "votes": "736",
          "score": "7.2"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "593691",
        "titleKo": "비욘세의 홈커밍",
        "year": "2019",
        "genre": "다큐멘터리",
        "runtime": 137,
        "lines": [
          "비욘세의 무대를 만드는 에너지로 기운을",
          "얻고 싶을 때 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/nKdP4K3Bj3qnjtDCq9lTg7UOHVy.jpg",
        "tint": "80 79 78",
        "linkBg": "rgb(28 28 27 / 0.45)",
        "pickReason": "비욘세의 무대를 만드는 에너지로 기운을 얻고 싶을 때 어울리는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "비욘세의 2018 코첼라 페스티벌! 세계적인 찬사를 받는 그녀만의 특별함은 무엇인가. 섬세하게 준비된 완벽한 공연을 통해, 음악을 넘어 문화를 창조하는 그녀를 만난다.",
        "rating": {
          "votes": "357",
          "score": "8.0"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "38",
        "titleKo": "이터널 선샤인",
        "year": "2004",
        "genre": "SF",
        "runtime": 108,
        "lines": [
          "이별 뒤 마음이 복잡할 때",
          "공감하며 보기 좋은 작품이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/jULvvUymAqM18gIDHbMRfKHbCSB.jpg",
        "tint": "72 75 80",
        "linkBg": "rgb(25 26 28 / 0.45)",
        "pickReason": "이별 뒤 마음이 복잡할 때 공감하며 보기 좋은 작품이에요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "조엘은 아픈 기억만을 지워준다는 라쿠나사를 찾아가 헤어진 연인 클레멘타인의 기억을 지우기로 결심한다. 기억이 사라져 갈수록 조엘은 사랑이 시작되던 순간, 행복한 기억들, 가슴 속에 각인된 추억들을 지우기 싫어지기만 하는데...",
        "rating": {
          "votes": "1.7만",
          "score": "8.1"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "313369",
        "titleKo": "라라랜드",
        "year": "2016",
        "genre": "코미디",
        "runtime": 127,
        "lines": [
          "꿈과 사랑을 좇는 마음의 설렘과",
          "아쉬움을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ad9ndytwOckyShSc0A6tx1rZRkW.jpg",
        "tint": "55 54 80",
        "linkBg": "rgb(19 19 28 / 0.45)",
        "pickReason": "꿈과 사랑을 좇는 마음의 설렘과 아쉬움을 담은 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "차들로 빽빽이 들어찬 LA의 고속도로. 거북이 걸음이던 도로가 뚫리기 시작하지만 미아 지금 손에 든 연기 오디션 대본을 놓지 못한다. 세바스찬은 경적을 누르며 미아를 노려보고는 사라진다. 악연의 시작.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "397567",
        "titleKo": "신과함께-죄와 벌",
        "year": "2017",
        "genre": "액션",
        "runtime": 139,
        "lines": [
          "누구나 가지만 아무도 본 적 없는",
          "곳, 새로운 세계의 문이 열린다!"
        ],
        "cover": "https://image.tmdb.org/t/p/w500/z54zrEXAKd5u1SCPNOIAKgvGXte.jpg",
        "tint": "51 45 50",
        "linkBg": "rgb(18 16 18 / 0.45)",
        "pickReason": "누구나 가지만 아무도 본 적 없는 곳, 새로운 세계의 문이 열린다!",
        "skipReason": "좋은 영화지만 2시간 19분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "살인, 나태, 거짓, 불의, 배신, 폭력, 천륜 7개의 지옥에서 7번의 재판을 무사히 통과한 망자만이 환생하여 새로운 삶을 시작할 수 있다. 화재 사고 현장에서 여자아이를 구하고 죽음을 맞이한 소방관 자홍, 그의 앞에 저승차사 해원맥과 덕춘이 나타난다.",
        "rating": {
          "votes": "1.3천",
          "score": "8.1"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "76726",
        "titleKo": "크로니클",
        "year": "2012",
        "genre": "SF",
        "runtime": 84,
        "lines": [
          "억울함과 분노가 쌓인 날, 그",
          "마음을 들여다볼 만한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/nehYrjkVckmQiyVx9TB80MPcCsd.jpg",
        "tint": "55 41 38",
        "linkBg": "rgb(19 14 13 / 0.45)",
        "pickReason": "억울함과 분노가 쌓인 날, 그 마음을 들여다볼 만한 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "평범한 고교생 친구 앤드류와 맷, 스티브는 어느 날, 우연히 발견한 땅굴에서 무언가를 본 이후 그들에게 생긴 작은 변화를 알게 된다. 작은 손짓만으로 물건을 이리 저리 움직이거나, 포크로 찔러도 다치지 않는 등 특별한 능력을 갖게 된 것.",
        "rating": {
          "votes": "6.0천",
          "score": "6.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "9741",
        "titleKo": "언브레이커블",
        "year": "2000",
        "genre": "스릴러",
        "runtime": 106,
        "lines": [
          "평범한 삶 속 숨은 정체와 우연의",
          "의미가 궁금할 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kemmIkIzzzvAAFFWlpzg3XVETeO.jpg",
        "tint": "21 40 48",
        "linkBg": "rgb(7 14 17 / 0.45)",
        "pickReason": "평범한 삶 속 숨은 정체와 우연의 의미가 궁금할 때 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "필라델피아에서 끔찍한 열차 사고가 일어나고, 평범하게 살아가던 데이비드 던은 유일한 생존자로 병원에서 눈을 뜬다. 수많은 사람이 목숨을 잃은 참사에서 자신만 작은 상처 하나 없이 살아남았다는 사실은 그에게 안도보다 설명할 수 없는 의문을 남긴다.",
        "rating": {
          "votes": "1.0만",
          "score": "7.1"
        },
        "otts": [
          "disney"
        ]
      }
    ],
    [
      {
        "id": "872",
        "titleKo": "사랑은 비를 타고",
        "year": "1952",
        "genre": "코미디",
        "runtime": 102,
        "lines": [
          "사랑과 웃음이 필요한 날 보기",
          "좋은 유쾌한 고전 뮤지컬이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xF6VrA1PZHd6IcypGpjmQ3UgLXx.jpg",
        "tint": "69 80 66",
        "linkBg": "rgb(24 28 23 / 0.45)",
        "pickReason": "사랑과 웃음이 필요한 날 보기 좋은 유쾌한 고전 뮤지컬이에요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "1920년대 할리우드, 무성영화 스타 돈 록우드는 여배우 리나와 인기 있는 짝을 이루지만 스크린 밖에서는 그녀의 일방적인 관심이 부담스럽다. 팬들을 피해 달아나다 만난 배우 지망생 캐시는 그의 유명세에 아랑곳하지 않고 연기를 비판해 뜻밖의 인상을 남긴다.",
        "rating": {
          "votes": "3.7천",
          "score": "8.1"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "17431",
        "titleKo": "더 문",
        "year": "2009",
        "genre": "SF",
        "runtime": 97,
        "lines": [
          "혼자라는 감각이 깊을 때",
          "떠올리게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/gxbxxoaACnd7GwN1QfGDhA5kKqD.jpg",
        "tint": "17 22 24",
        "linkBg": "rgb(6 8 8 / 0.45)",
        "pickReason": "혼자라는 감각이 깊을 때 떠올리게 되는 영화예요.",
        "skipReason": "마음이 더 가라앉을 수 있어서, 오늘은 아껴 뒀어요.",
        "overview": "달 기지에서 홀로 일해 온 샘 벨은 3년의 근무를 마치고 지구로 돌아갈 날을 몇 주 앞두고 있다. 대화 상대라고는 기지를 관리하는 인공지능 거티뿐이고, 통신 장애로 가족과도 실시간으로 말을 주고받을 수 없다.",
        "rating": {
          "votes": "6.6천",
          "score": "7.6"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "950396",
        "titleKo": "'더 캐니언' - The Gorge",
        "year": "2025",
        "genre": "로맨스",
        "runtime": 128,
        "lines": [
          "위험한 경계 너머로 이어지는 두",
          "요원의 온기를 떠올리게 돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dBKMc0Bim0Z8amB7VihuCfhto2v.jpg",
        "tint": "68 68 80",
        "linkBg": "rgb(24 24 28 / 0.45)",
        "pickReason": "위험한 경계 너머로 이어지는 두 요원의 온기를 떠올리게 돼요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "고도의 훈련을 받은 두 요원는 비밀스러운 협곡의 양쪽을 지키는 임무를 받은 후 멀리서 서로와 서서히 친해진다. 도사리고 있던 악이 드러나자, 둘은 협곡 안의 위험으로부터 살아남기 위해 협력해야만 한다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.7"
        },
        "otts": [
          "tving"
        ]
      },
      {
        "id": "518068",
        "titleKo": "신과함께-인과 연",
        "year": "2018",
        "genre": "액션",
        "runtime": 141,
        "lines": [
          "죽음과 인연의 의미를 차분히",
          "생각해 보고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2ETx0U2Q5gUHtPJZiQ3hakTqyaR.jpg",
        "tint": "36 31 35",
        "linkBg": "rgb(13 11 12 / 0.45)",
        "pickReason": "죽음과 인연의 의미를 차분히 생각해 보고 싶을 때 어울려요.",
        "skipReason": "좋은 영화지만 2시간 21분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "천 년 동안 마흔여덟 명의 망자를 환생시킨 강림과 해원맥, 덕춘은 한 명만 더 환생시키면 자신들도 새 삶을 얻을 수 있다. 강림이 마지막 재판의 대상으로 원귀였던 수홍을 선택하자, 염라대왕은 허락하는 대신 조건을 내건다.",
        "rating": {
          "votes": "791",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "wavve",
          "tving"
        ]
      },
      {
        "id": "2756",
        "titleKo": "어비스",
        "year": "1989",
        "genre": "모험",
        "runtime": 140,
        "lines": [
          "미지의 심해와 마주한 두려움과",
          "호기심을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5SzEKZbm7XQHrQjIoWmWPk33iYN.jpg",
        "tint": "44 63 80",
        "linkBg": "rgb(15 22 28 / 0.45)",
        "pickReason": "미지의 심해와 마주한 두려움과 호기심을 담은 영화예요.",
        "skipReason": "좋은 영화지만 2시간 20분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "미국의 핵잠수함이 정체불명의 물체와 조우한 뒤 침몰하자, 해군은 해저 시추 시설 딥코어에 수색 지원을 요청한다. 현장 책임자 버드는 동료들과 군 특수부대를 맞이하고, 별거 중인 아내이자 시설 설계자인 린지까지 작전에 합류한다.",
        "rating": {
          "votes": "3.7천",
          "score": "7.4"
        },
        "otts": [
          "disney"
        ]
      }
    ]
  ],
  "happy/laugh": [
    [
      {
        "id": "150540",
        "titleKo": "인사이드 아웃",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 102,
        "lines": [
          "마음이 복잡할 때 다정하게",
          "위로받는 애니메이션이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rMXHvHzpuYZXrJUhRVJ3TvDSwe5.jpg",
        "tint": "64 66 80",
        "linkBg": "rgb(22 23 28 / 0.45)",
        "pickReason": "마음이 복잡할 때 다정하게 위로받는 애니메이션이에요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "모든 사람의 머릿속에 존재하는 감정 컨트롤 본부. 그곳에서 불철주야 열심히 일하는 기쁨, 슬픔, 버럭, 까칠, 소심 다섯 감정들. 정든 옛 동네를 떠나 도시로 이사하는 라일리 가족.",
        "rating": {
          "votes": "2.4만",
          "score": "7.9"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "460668",
        "titleKo": "아이 필 프리티",
        "year": "2018",
        "genre": "코미디",
        "runtime": 110,
        "lines": [
          "자존감이 떨어진 순간, 나를",
          "새롭게 보게 하는 유쾌한 이야기."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/5tw2FTUOBIyg6BcEtE5N2Dxut2N.jpg",
        "tint": "80 61 61",
        "linkBg": "rgb(28 21 21 / 0.45)",
        "pickReason": "자존감이 떨어진 순간, 나를 새롭게 보게 하는 유쾌한 이야기.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "뛰어난 패션센스에 매력적인 성격이지만 통통한 몸매가 불만인 르네, 예뻐지기만 하면 뭐든 다 할 수 있을 것만 같다. 하늘에 온 마음을 담아 간절히 소원을 빌지만 당연히 달라지는 건 1%도 없고. 오늘도 헬스클럽에서 스피닝에 열중하는 르네.",
        "rating": {
          "votes": "2.2천",
          "score": "6.4"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "77117",
        "titleKo": "써니",
        "year": "2011",
        "genre": "드라마",
        "runtime": 135,
        "lines": [
          "친구들과의 빛나는 추억을 떠올리며",
          "마음이 포근해지는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/39fhpu9WfpvaEfE6UhuxaS93wOe.jpg",
        "tint": "80 60 51",
        "linkBg": "rgb(28 21 18 / 0.45)",
        "pickReason": "친구들과의 빛나는 추억을 떠올리며 마음이 포근해지는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 15분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "전라도 벌교 전학생 나미는 긴장하면 터져 나오는 사투리 탓에 첫날부터 날라리들의 놀림감이 된다. 이때 범상치 않는 포스의 친구들이 어리버리한 그녀를 도와주는데… 그들은 진덕여고 의리짱 춘화, 쌍꺼풀에 목숨 건 못난이 장미, 욕배틀 대표주자 진희, 괴력의 다구발 문학소녀…",
        "rating": {
          "votes": "199",
          "score": "7.8"
        },
        "otts": [
          "netflix",
          "tving"
        ]
      },
      {
        "id": "808",
        "titleKo": "슈렉",
        "year": "2001",
        "genre": "애니메이션",
        "runtime": 90,
        "lines": [
          "못생김도 괜찮아, 웃음과",
          "따뜻함이 그리운 날."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/hABnmgdAU3u6Nu61b9GUGaOseVl.jpg",
        "tint": "80 78 71",
        "linkBg": "rgb(28 27 25 / 0.45)",
        "pickReason": "못생김도 괜찮아, 웃음과 따뜻함이 그리운 날.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "성 밖 늪지대에 사는 엄청나게 못생기고 무지무지 큰 괴물 슈렉. 지저분한 진흙으로 샤워를 즐기고 동화책은 화장실 휴지 삼아 쓰는 그는 혼자만의 시간을 즐긴다.",
        "rating": {
          "votes": "2.0만",
          "score": "7.8"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "662237",
        "titleKo": "새콤달콤",
        "year": "2021",
        "genre": "드라마",
        "runtime": 101,
        "lines": [
          "사랑의 온도가 식어 가는",
          "마음이 이해될 때가 있어요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/2eMfHvuKw0QK0CGowPO9TeC4zpA.jpg",
        "tint": "80 67 64",
        "linkBg": "rgb(28 23 22 / 0.45)",
        "pickReason": "사랑의 온도가 식어 가는 마음이 이해될 때가 있어요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "눈에서 멀어지면 마음에서도 멀어진다? 장거리 연애를 시작한 한 커플이 현실의 벽에 부딪힌다. 달콤했던 그들의 연애가 점점 쓴맛으로 변해가는 느낌. 아무리 애써봐도 소용없는 걸까?",
        "rating": {
          "votes": "267",
          "score": "7.7"
        },
        "otts": [
          "netflix"
        ]
      }
    ],
    [
      {
        "id": "505600",
        "titleKo": "북스마트",
        "year": "2019",
        "genre": "코미디",
        "runtime": 102,
        "lines": [
          "스무 살을 앞둔 설렘과 우정이",
          "짜릿하게 터지는 코미디."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/oTY3zkK5zzp2CA2c3mSmVEHgFCz.jpg",
        "tint": "80 50 35",
        "linkBg": "rgb(28 18 12 / 0.45)",
        "pickReason": "스무 살을 앞둔 설렘과 우정이 짜릿하게 터지는 코미디.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "꿈도, 연애도, 다이어트도 모든 것이 완벽할 것 같은 스무 살이 가장 기대되는 나이 열아홉♥. 아이비리그에 합격한 ‘에이미’와 ‘몰리’는 대학과 스펙이 인생의 전부라 믿는 파워 범생이.",
        "rating": {
          "votes": "3.0천",
          "score": "7.0"
        },
        "otts": [
          "netflix"
        ]
      },
      {
        "id": "313369",
        "titleKo": "라라랜드",
        "year": "2016",
        "genre": "코미디",
        "runtime": 127,
        "lines": [
          "꿈과 사랑을 좇는 마음의 설렘과",
          "아쉬움을 담은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/ad9ndytwOckyShSc0A6tx1rZRkW.jpg",
        "tint": "55 54 80",
        "linkBg": "rgb(19 19 28 / 0.45)",
        "pickReason": "꿈과 사랑을 좇는 마음의 설렘과 아쉬움을 담은 영화예요.",
        "skipReason": "생각이 많아질 수 있는 영화라, 오늘은 아껴 뒀어요.",
        "overview": "차들로 빽빽이 들어찬 LA의 고속도로. 거북이 걸음이던 도로가 뚫리기 시작하지만 미아 지금 손에 든 연기 오디션 대본을 놓지 못한다. 세바스찬은 경적을 누르며 미아를 노려보고는 사라진다. 악연의 시작.",
        "rating": {
          "votes": "1.9만",
          "score": "7.9"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "227973",
        "titleKo": "스누피: 더 피너츠 무비",
        "year": "2015",
        "genre": "애니메이션",
        "runtime": 93,
        "lines": [
          "서툴러도 다시 도전하고",
          "싶어지는 따뜻한 이야기예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/7sLsRYxMLmTz0c7VDe98YerS0ds.jpg",
        "tint": "80 54 31",
        "linkBg": "rgb(28 19 11 / 0.45)",
        "pickReason": "서툴러도 다시 도전하고 싶어지는 따뜻한 이야기예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "실패투성이 소년 찰리 브라운과 최고의 친구 스누피. 찰리 브라운은 빨간 머리 소녀가 전학 오던 날, 그녀에게 첫 눈에 반하고 만다. 하지만 스누피의 노력과는 달리 찰리는 자신의 마음을 고백할 기회를 번번이 놓치고 만다.",
        "rating": {
          "votes": "1.9천",
          "score": "7.0"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "872",
        "titleKo": "사랑은 비를 타고",
        "year": "1952",
        "genre": "코미디",
        "runtime": 102,
        "lines": [
          "사랑과 웃음이 필요한 날 보기",
          "좋은 유쾌한 고전 뮤지컬이에요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/xF6VrA1PZHd6IcypGpjmQ3UgLXx.jpg",
        "tint": "69 80 66",
        "linkBg": "rgb(24 28 23 / 0.45)",
        "pickReason": "사랑과 웃음이 필요한 날 보기 좋은 유쾌한 고전 뮤지컬이에요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "1920년대 할리우드, 무성영화 스타 돈 록우드는 여배우 리나와 인기 있는 짝을 이루지만 스크린 밖에서는 그녀의 일방적인 관심이 부담스럽다. 팬들을 피해 달아나다 만난 배우 지망생 캐시는 그의 유명세에 아랑곳하지 않고 연기를 비판해 뜻밖의 인상을 남긴다.",
        "rating": {
          "votes": "3.7천",
          "score": "8.1"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "490132",
        "titleKo": "그린 북",
        "year": "2018",
        "genre": "드라마",
        "runtime": 130,
        "lines": [
          "서로를 알아 가며 편견을 넘는",
          "여정이 반가운 사람에게 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/dyqQ12gZGwl5Y0R9UsLBDkZWOUA.jpg",
        "tint": "47 76 80",
        "linkBg": "rgb(16 27 28 / 0.45)",
        "pickReason": "서로를 알아 가며 편견을 넘는 여정이 반가운 사람에게 어울려요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "1962년 뉴욕에서 일자리를 잃은 토니는 거친 입담과 주먹에 자신이 있지만, 유명 피아니스트 돈 셜리가 내민 제안은 낯설다. 남부 순회공연의 운전기사이자 경호원이 되어 달라는 제안을 받아들인 그는 우아하고 엄격한 셜리와 여행을 시작한다.",
        "rating": {
          "votes": "1.3만",
          "score": "8.2"
        },
        "otts": [
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "11178",
        "titleKo": "엽기적인 그녀",
        "year": "2001",
        "genre": "드라마",
        "runtime": 137,
        "lines": [
          "엉뚱한 그녀와 예측 불가",
          "로맨스가 설레는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/h7xTfZbrJ86nzypPvPjwVmxZoHS.jpg",
        "tint": "80 55 52",
        "linkBg": "rgb(28 19 18 / 0.45)",
        "pickReason": "엉뚱한 그녀와 예측 불가 로맨스가 설레는 영화예요.",
        "skipReason": "좋은 영화지만 2시간 17분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "평범한 대학생 견우는 지하철에서 술에 취해 비틀거리는 여자를 지켜보다가 뜻밖의 소동에 휘말린다. 사람들 앞에서 그를 연인처럼 부르며 쓰러진 그녀를 돌본 일을 계기로, 견우의 조용한 일상은 엉뚱한 만남으로 바뀐다.",
        "rating": {
          "votes": "700",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "430214",
        "titleKo": "밤은 짧아 걸어 아가씨야",
        "year": "2017",
        "genre": "코미디",
        "runtime": 93,
        "lines": [
          "설렘이 필요할 때 즐기기",
          "좋은 판타지 로맨스예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/i1iNwBM9DrwhGsK95R7WvmLKpOU.jpg",
        "tint": "80 63 62",
        "linkBg": "rgb(28 22 22 / 0.45)",
        "pickReason": "설렘이 필요할 때 즐기기 좋은 판타지 로맨스예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "\"아, 선배! 또 만났네요.\" \"어쩌다 지나가는 길이었어.\" 천진난만한 검은 머리 아가씨를 남몰래 좋아하는 선배는 오늘도 그녀의 관심을 받기 위해 우연을 가장한 *최대한 그녀의 눈앞에서 알짱거리기, 일명 최눈알 작전을 이어간다.",
        "rating": {
          "votes": "268",
          "score": "7.4"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "335797",
        "titleKo": "씽",
        "year": "2016",
        "genre": "애니메이션",
        "runtime": 108,
        "lines": [
          "꿈이 흐려질 때 힘이",
          "되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/kKDXw5uRCioD522P1skH49YLNAH.jpg",
        "tint": "45 57 80",
        "linkBg": "rgb(16 20 28 / 0.45)",
        "pickReason": "꿈이 흐려질 때 힘이 되는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "관객이 끊긴 극장을 지키려는 코알라 버스터 문은 노래 경연으로 다시 한번 객석을 채우겠다는 계획을 세운다. 하지만 전단지의 실수로 천 달러였던 상금이 십만 달러가 되면서, 저마다 꿈을 품은 동물들이 극장 앞으로 몰려든다.",
        "rating": {
          "votes": "8.7천",
          "score": "7.1"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "575718",
        "titleKo": "해치지않아",
        "year": "2020",
        "genre": "코미디",
        "runtime": 117,
        "lines": [
          "지친 날 가볍게 웃고 싶어질",
          "때 보기 좋은 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/fZq0zMcQakkMV3ap7bRvtq0qJoD.jpg",
        "tint": "80 60 45",
        "linkBg": "rgb(28 21 16 / 0.45)",
        "pickReason": "지친 날 가볍게 웃고 싶어질 때 보기 좋은 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "생계형 수습 변호사 태수에게 찾아온 일생일대의 기회, 위기의 동물원 동산파크를 구하라! 동산파크의 새 원장이 된 그는 손님은커녕 동물조차 없는 동물원을 살리기 위해 직원들에게 동물로 위장근무 하자는 기상천외한 제안을 한다.",
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "453127",
        "titleKo": "청년경찰",
        "year": "2017",
        "genre": "코미디",
        "runtime": 109,
        "lines": [
          "친구와 웃으며 짜릿한 활약을 즐기고",
          "싶은 날 어울리는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/q80MQrVj8NivteUXd3PHbVsaeAY.jpg",
        "tint": "77 77 80",
        "linkBg": "rgb(27 27 28 / 0.45)",
        "pickReason": "친구와 웃으며 짜릿한 활약을 즐기고 싶은 날 어울리는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "몸부터 움직이는 기준과 이론을 먼저 떠올리는 희열은 성격은 달라도 경찰대에서 함께 훈련하며 가까워진 친구다. 오랜만에 외출한 밤, 두 사람은 거리에서 한 여성이 납치되는 장면을 목격하고 배운 대로 경찰에 신고한다.",
        "rating": {
          "votes": "263",
          "score": "7.5"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      }
    ]
  ],
  "happy/think": [
    [
      {
        "id": "111969",
        "titleKo": "스턱 인 러브",
        "year": "2013",
        "genre": "드라마",
        "runtime": 97,
        "lines": [
          "사랑과 가족 사이의 서툰 마음을",
          "토닥이고 싶을 때 어울려요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bJzALRv5Kt2EP7dtLRViiILL0Pn.jpg",
        "tint": "80 34 32",
        "linkBg": "rgb(28 12 11 / 0.45)",
        "pickReason": "사랑과 가족 사이의 서툰 마음을 토닥이고 싶을 때 어울려요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "유명 작가 ‘윌리엄’(그렉 키니어)은 전 부인 ‘에리카’(제니퍼 코넬리)와의 이혼 후에도 그녀를 포기하지 못하고, 다른 사람과 새롭게 시작한 그녀의 집에 찾아가 먼발치에서 훔쳐본다.",
        "rating": {
          "votes": "2.1천",
          "score": "7.4"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "406997",
        "titleKo": "원더",
        "year": "2017",
        "genre": "가족",
        "runtime": 113,
        "lines": [
          "따뜻한 정이 그리운 날 마음을",
          "다독여 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/1EX3A8mYkQk7czWj7l1tLVlCV2c.jpg",
        "tint": "46 62 80",
        "linkBg": "rgb(16 22 28 / 0.45)",
        "pickReason": "따뜻한 정이 그리운 날 마음을 다독여 주는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "누구보다 위트 있고 호기심 많은 매력 부자 어기. 하지만 남들과 다른 외모로 태어난 어기는 모두가 좋아하는 크리스마스 대신 얼굴을 감출 수 있는 할로윈을 더 좋아한다.",
        "rating": {
          "votes": "8.5천",
          "score": "8.1"
        },
        "otts": [
          "netflix",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "85350",
        "titleKo": "보이후드",
        "year": "2014",
        "genre": "드라마",
        "runtime": 165,
        "lines": [
          "가족과 지나온 시간이 복잡하게",
          "느껴질 때 조용히 위로돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/8sF4DESzpmkS3ed2nrzjBcr3u86.jpg",
        "tint": "70 80 63",
        "linkBg": "rgb(25 28 22 / 0.45)",
        "pickReason": "가족과 지나온 시간이 복잡하게 느껴질 때 조용히 위로돼요.",
        "skipReason": "좋은 영화지만 2시간 45분이라, 오늘은 조금 길 것 같아서 뺐어요.",
        "overview": "여섯 살 메이슨 주니어와 그의 누나 사만다는 싱글맘인 올리비아와 텍사스에 살고 있다. 아빠인 메이슨 시니어는 일주일에 한 번씩 들러 메이슨과 사만다를 데리고 캠핑을 가거나 야구장에 데려 가며 친구처럼 놀아 주곤 하지만 함께 살 수는 없다.",
        "rating": {
          "votes": "5.7천",
          "score": "7.5"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "374671",
        "titleKo": "태풍이 지나가고",
        "year": "2016",
        "genre": "드라마",
        "runtime": 117,
        "lines": [
          "가족 사이 서툰 마음을 따뜻하게",
          "돌아보고 싶을 때 떠오르는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rynq2kebG2FWEAzKv1lu79KRLMP.jpg",
        "tint": "77 80 71",
        "linkBg": "rgb(27 28 25 / 0.45)",
        "pickReason": "가족 사이 서툰 마음을 따뜻하게 돌아보고 싶을 때 떠오르는 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "과거의 영광을 잊지 못한 채 유명 작가를 꿈꾸는 사설탐정 료타는 태풍이 휘몰아친 날, 헤어졌던 가족과 함께 예기치 못한 하룻밤을 보내게 된다.",
        "rating": {
          "votes": "413",
          "score": "7.2"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha"
        ]
      },
      {
        "id": "177945",
        "titleKo": "그렇게 아버지가 된다",
        "year": "2013",
        "genre": "드라마",
        "runtime": 120,
        "lines": [
          "가족의 의미를 곱씹고 싶을",
          "때 따뜻하게 닿는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/t8xXK4BfP73Ar07z3O5s9Og9o6O.jpg",
        "tint": "77 78 80",
        "linkBg": "rgb(27 27 28 / 0.45)",
        "pickReason": "가족의 의미를 곱씹고 싶을 때 따뜻하게 닿는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "사립초등학교 입학을 위한 면접장에 노노미야 부부와 여섯살짜리 아들 케이타가 보인다. 이들은 면접관의 질문에 차분하게 대답한다. 아빠는 아이가 엄마를 닮아 성격이 유순하다고 말하면서 승부욕이 없는 걸 단점으로 지목한다.",
        "rating": {
          "votes": "835",
          "score": "7.7"
        },
        "otts": [
          "wavve",
          "watcha"
        ]
      }
    ],
    [
      {
        "id": "33251",
        "titleKo": "집으로...",
        "year": "2002",
        "genre": "드라마",
        "runtime": 87,
        "lines": [
          "정이 그리운 마음에",
          "따뜻함을 주는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/f7TPMxtqTwVGzFkaaXCYdi0K6u.jpg",
        "tint": "80 65 53",
        "linkBg": "rgb(28 23 19 / 0.45)",
        "pickReason": "정이 그리운 마음에 따뜻함을 주는 영화예요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "기차를 타고, 버스를 타고, 먼지 풀풀 날리는 시골길을 한참 걸어, 엄마와 7살 상우가 할머니의 집으로 가고 있다. 형편이 어려워진 상우 엄마는 잠시 상우를 외할머니 댁에 맡기기로 한다.",
        "rating": {
          "votes": "242",
          "score": "8.0"
        },
        "otts": [
          "netflix",
          "wavve",
          "watcha",
          "tving"
        ]
      },
      {
        "id": "12102",
        "titleKo": "크레이머 대 크레이머",
        "year": "1979",
        "genre": "드라마",
        "runtime": 105,
        "lines": [
          "가족 사이에서 마음이 복잡할 때",
          "공감하며 보게 되는 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/bsFM3VR0fJwI5KszXm4RJV7PQZe.jpg",
        "tint": "80 76 74",
        "linkBg": "rgb(28 27 26 / 0.45)",
        "pickReason": "가족 사이에서 마음이 복잡할 때 공감하며 보게 되는 영화예요.",
        "skipReason": "다음에 꼭 권하고 싶은 영화예요. 오늘은 한 편만 고르느라 뺐어요.",
        "overview": "광고회사에서 성공에 몰두하던 테드는 아내 조안나가 집을 떠나면서, 어린 아들 빌리를 혼자 돌봐야 하는 상황에 놓인다. 가족을 위해 일해 왔다고 믿었지만 아침 식사를 차리는 것부터 아이의 마음을 읽는 일까지, 집 안에서 그가 아는 것은 많지 않다.",
        "rating": {
          "votes": "2.6천",
          "score": "7.6"
        },
        "otts": [
          "watcha",
          "tving"
        ]
      },
      {
        "id": "420814",
        "titleKo": "곰돌이 푸 다시 만나 행복해",
        "year": "2018",
        "genre": "모험",
        "runtime": 104,
        "lines": [
          "바쁜 일상에 지친 마음을 느긋하게",
          "달래 주는 따뜻한 영화예요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/aRgqTDrxZtq1YkZx5OUlZiqL3AX.jpg",
        "tint": "80 75 69",
        "linkBg": "rgb(28 26 24 / 0.45)",
        "pickReason": "바쁜 일상에 지친 마음을 느긋하게 달래 주는 따뜻한 영화예요.",
        "skipReason": "끝까지 고민했는데, 오늘 마음에는 다른 한 편이 조금 더 가까웠어요.",
        "overview": "어린 시절 숲속 친구들과 헤어졌던 크리스토퍼 로빈은 런던에서 직장과 가족을 책임지는 어른이 되었지만, 일에 쫓겨 아내와 딸에게 마음을 쓰지 못한다. 회사에서 큰 폭의 비용 절감안을 요구받은 그는 가족과의 주말 여행마저 포기하고 혼자 남아 해결책을 고민한다.",
        "rating": {
          "votes": "3.0천",
          "score": "7.3"
        },
        "otts": [
          "disney"
        ]
      },
      {
        "id": "72570",
        "titleKo": "서약",
        "year": "2012",
        "genre": "드라마",
        "runtime": 104,
        "lines": [
          "기억이 사라진 사랑을 다시",
          "되짚는 마음에 공감돼요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/rjHc33xVVEgpbPg6vDjGcZfQSNv.jpg",
        "tint": "65 68 80",
        "linkBg": "rgb(23 24 28 / 0.45)",
        "pickReason": "기억이 사라진 사랑을 다시 되짚는 마음에 공감돼요.",
        "skipReason": "잘 맞는 영화지만, 고른 방향에는 한 걸음 모자라서 뺐어요.",
        "overview": "서로를 사랑하며 결혼생활을 이어 가던 페이지와 레오는 뜻밖의 교통사고를 당하고, 페이지는 오랜 의식 불명 끝에 눈을 뜬다. 아내가 깨어났다는 기쁨도 잠시, 레오는 그녀가 자신과 함께 보낸 시간은 물론 결혼했다는 사실조차 기억하지 못한다는 것을 알게 된다.",
        "rating": {
          "votes": "4.4천",
          "score": "7.2"
        },
        "otts": [
          "watcha"
        ]
      },
      {
        "id": "66150",
        "titleKo": "라이프 인 어 데이",
        "year": "2011",
        "genre": "다큐멘터리",
        "runtime": 95,
        "lines": [
          "온 세상 사람들의 소소한",
          "오늘이 반갑게 느껴져요."
        ],
        "cover": "https://image.tmdb.org/t/p/w500/g4Kze731McN2WkcN0OLwi1CMa8u.jpg",
        "tint": "80 76 73",
        "linkBg": "rgb(28 27 26 / 0.45)",
        "pickReason": "온 세상 사람들의 소소한 오늘이 반갑게 느껴져요.",
        "skipReason": "지금은 볼 수 있는 곳을 찾지 못해서 뺐어요.",
        "overview": "자전거로 세계 일주를 하고 있는 윤옥환씨는 2001년부터 190개국을 여행해 왔으며, 지금은 네팔의 카트만두의 낯선 거리를 달리고 있다.",
        "rating": {
          "votes": "259",
          "score": "7.2"
        },
        "otts": []
      }
    ]
  ]
};
