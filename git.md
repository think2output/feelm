# 깃 협업 규칙

feelm의 깃 규칙은 두 문서에 있어요. 이 파일은 핵심만 모은 안내예요.

- [`CONTRIBUTING.md`](CONTRIBUTING.md): 팀원이 따르는 작업 순서 (브랜치 → 최신 main 받기 → 빌드 → PR)
- [`CLAUDE.md`](CLAUDE.md): 팀원의 Claude가 지키는 규칙 (2번 파일 주인, 4번 깃 작업, 5번 커밋·PR 형식)

## 핵심

1. **main에 직접 올리지 않아요.** main에 머지되면 실제 서비스에 자동으로 배포돼요.
2. **작업마다 최신 main에서 새 브랜치를 만들어요.** 이름은 영어로 (`feature/…`, `fix/…`).
3. **한 파일은 한 사람만 고쳐요.** 남의 파일은 담당자에게 부탁하거나 PR "요청" 칸에 적어요.
4. **push 전에 최신 main을 합치고 `npm run build`가 성공하는지 확인해요.**
5. **같이 쓰는 파일**(`types/api.ts`, `package.json` 등)은 그 파일만 바꾸는 작은 PR로 따로 올려요.
6. **머지는 저장소 주인(PO)이 명시적으로 승인할 때만 해요.** AI는 머지하지 않고, 자동 머지도 켜지 않아요.
7. 하지 않는 것: `git push --force` · `git reset --hard` · `git rebase` · 승인 없이 커밋·push.
