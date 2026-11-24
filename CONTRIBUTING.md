# 팀원용 작업 규칙

feelm 프로젝트에 함께해 줘서 고마워요! 모두가 편하게 작업할 수 있도록 아래 규칙을 꼭 지켜 주세요.

## 1. main에 직접 올리지 않기

`main` 브랜치는 "완성본"을 모아두는 곳이에요. `main`에 바로 커밋하거나 push하지 마세요.

## 2. 작업마다 브랜치 만들기

새 작업을 시작할 때마다 브랜치를 하나 만들어요. 이름은 무슨 작업인지 알 수 있게 지어 주세요.

- 새 기능: `feature/메인화면`, `feature/로그인`
- 버그 수정: `fix/검색오류`

```bash
git switch main
git pull
git switch -c feature/메인화면
```

## 3. 작업이 끝나면 PR 올리기

작업이 끝나면 내 브랜치를 올리고 PR(Pull Request)을 만들어요.
PR 설명에는 **무엇을, 왜** 바꿨는지 짧게 적어 주세요.

```bash
git push -u origin feature/메인화면
```

그다음 GitHub 저장소 페이지에서 "Compare & pull request" 버튼을 누르면 돼요.

## 4. 머지는 저장소 주인이 승인한 뒤에만 하기

PR을 올렸다고 바로 합치면 안 돼요. **저장소 주인이 확인하고 승인한 뒤에만** `main`에 머지해요.
저장소 주인이 올린 PR은 **다른 팀원 1명**이 확인하고 승인한 뒤에 머지해요.

## 5. PR 올리기 전에 최신 main 받아오기

다른 사람이 먼저 `main`을 바꿨을 수 있어요. PR을 올리기 전에 최신 `main`을 내 브랜치에 합쳐서 충돌이 없는지 확인해 주세요.

```bash
git switch main
git pull
git switch feature/메인화면
git merge main
```

충돌이 나면 혼자 고민하지 말고 팀 채팅방에 물어봐 주세요!
