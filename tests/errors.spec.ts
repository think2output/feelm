import { expect, test } from "@playwright/test";
import type { ApiError } from "../types/api";
import { apiError, copy, emotionOk, input, mockApi, recommendOk, retryCard, send, skipButton } from "./helpers";

// 오류 화면: 오류 코드별 화면, 서버 오류, 시간 초과 (개발 가이드 7절 "안정성 체크")

const message = (code: ApiError | "network") => copy.error.messages[code];
const retry = (page: import("@playwright/test").Page) => page.getByRole("button", { name: copy.error.retry });
const back = (page: import("@playwright/test").Page) => page.getByRole("button", { name: copy.error.back, exact: true }); // 로고 버튼("FEELM 처음으로")과 구분
// 오류 화면의 안내 상자. Next.js가 화면 밖에 숨겨 둔 안내 요소(role="alert")와 겹치지 않게 본문 안에서만 찾는다
const errorBox = (page: import("@playwright/test").Page) => page.getByRole("main").getByRole("alert");

// 다시 해도 소용없는 오류(오늘은 쉬어요, 입력 문제)에는 "다시 시도"가 없어야 한다
const NO_RETRY: ApiError[] = ["invalid_input", "rate_limited", "daily_cap", "budget_exhausted"];
const WITH_RETRY: ApiError[] = ["timeout", "ai_invalid", "no_provider"];

test.describe("오류 코드별 화면", () => {
  // 감정 읽기 단계가 보내는 오류 (개발 가이드: invalid_input·rate_limited·budget_exhausted)
  for (const code of ["invalid_input", "rate_limited", "budget_exhausted"] as ApiError[]) {
    test(`감정 읽기에서 ${code}`, async ({ page }) => {
      const calls = await mockApi(page, { emotion: apiError(code) });
      await page.goto("/");
      await send(page);

      await expect(errorBox(page)).toContainText(message(code).split("\n")[0]);
      await expect(retry(page)).toHaveCount(0);
      expect(calls.recommend).toHaveLength(0);

      await back(page).click();
      await expect(input(page)).toBeVisible();
    });
  }

  // 추천 단계의 오류
  for (const code of [...NO_RETRY.filter((c) => c !== "invalid_input"), ...WITH_RETRY]) {
    test(`추천에서 ${code}`, async ({ page }) => {
      await mockApi(page, { recommend: apiError(code) });
      await page.goto("/");
      await send(page);
      await skipButton(page).click();

      await expect(errorBox(page)).toContainText(message(code).split("\n")[0]);
      await expect(retry(page)).toHaveCount(WITH_RETRY.includes(code) ? 1 : 0);
      await expect(back(page)).toBeVisible();
    });
  }
});

test.describe("서버가 제대로 답하지 못할 때", () => {
  test("JSON이 아닌 응답(서버가 강제로 끊김)이면 다시 시도 화면을 보여 준다", async ({ page }) => {
    await mockApi(page, { emotion: { status: 500, raw: "<html>Internal Server Error</html>" } });
    await page.goto("/");
    await send(page);
    await expect(errorBox(page)).toContainText(message("network").split("\n")[0]);
    await expect(retry(page)).toBeVisible();
  });

  test("연결이 끊기면 다시 시도 화면을 보여 준다", async ({ page }) => {
    await mockApi(page, { recommend: "abort" });
    await page.goto("/");
    await send(page);
    await skipButton(page).click();
    await expect(errorBox(page)).toContainText(message("network").split("\n")[0]);
    await expect(retry(page)).toBeVisible();
  });

  test("추천이 실패한 뒤 다시 시도하면 추천만 다시 요청하고 결과가 나온다", async ({ page }) => {
    const calls = await mockApi(page, { recommend: (_body, nth) => (nth === 1 ? apiError("timeout") : recommendOk()) });
    await page.goto("/");
    await send(page);
    await page.getByRole("button", { name: copy.direction.labels.tired.laugh }).click();
    await retry(page).click();

    await expect(retryCard(page)).toBeVisible();
    expect(calls.emotion).toHaveLength(1); // 감정 읽기는 다시 하지 않는다
    expect(calls.recommend).toHaveLength(2);
    expect(calls.recommend[1]).toMatchObject({ emotion: "tired", direction: "laugh" }); // 고른 방향 그대로
  });

  test("감정 읽기가 실패한 뒤 다시 시도하면 감정 읽기부터 다시 한다", async ({ page }) => {
    const calls = await mockApi(page, { emotion: (_body, nth) => (nth === 1 ? { status: 502, raw: "Bad Gateway" } : emotionOk()) });
    await page.goto("/");
    await send(page);
    await retry(page).click();
    await expect(skipButton(page)).toBeVisible();
    expect(calls.emotion).toHaveLength(2);
  });
});

test.describe("시간 초과", () => {
  test("10초가 넘으면 기다려 달라는 문구로 바뀌고, 20초가 넘으면 화면이 스스로 끊는다", async ({ page }) => {
    await page.clock.install(); // 시계를 테스트가 직접 넘긴다 (실제로 20초를 기다리지 않는다)
    await mockApi(page, { emotion: "hang" }); // 서버가 끝까지 답하지 않는다
    await page.goto("/");
    await send(page);

    await page.clock.runFor(500);
    await expect(page.getByRole("status")).toHaveText(copy.reading.status);

    await page.clock.runFor(10_000);
    await expect(page.getByRole("status")).toHaveText(copy.reading.slow);

    await page.clock.runFor(10_000); // 요청을 보낸 지 20초가 지났다
    await expect(async () => {
      await page.clock.runFor(300);
      await expect(errorBox(page)).toContainText(message("network").split("\n")[0], { timeout: 500 });
    }).toPass();
    await expect(retry(page)).toBeVisible();
  });
});

test.describe("감정을 못 읽었을 때", () => {
  test("감정을 직접 고르면 그 감정의 방향 칩으로 이어지고, 고른 감정으로 추천을 요청한다", async ({ page }) => {
    const calls = await mockApi(page, { emotion: emotionOk({ emotion: null, direction_guess: null, keywords: [] }) });
    await page.goto("/");
    await send(page);

    await expect(page.getByText(copy.emotionPick.title)).toBeVisible();
    await expect(page.getByRole("list").filter({ has: page.getByRole("button", { name: copy.emotionPick.labels.sad }) }).getByRole("button")).toHaveCount(8);

    await page.getByRole("button", { name: copy.emotionPick.labels.angry }).click();
    await expect(page.getByText(`${copy.direction.lead} ${copy.direction.feel.angry}`)).toBeVisible();
    await expect(page.getByRole("button", { name: copy.direction.labels.angry.vent })).toBeVisible();

    await skipButton(page).click();
    await expect(retryCard(page)).toBeVisible();
    expect(calls.recommend[0]).toMatchObject({ emotion: "angry", direction: "vent" }); // angry의 기본 방향
  });

  test('"다시 적을게요"를 누르면 처음 화면으로 돌아간다', async ({ page }) => {
    await mockApi(page, { emotion: emotionOk({ emotion: null, direction_guess: null, keywords: [] }) });
    await page.goto("/");
    await send(page);
    await page.getByRole("button", { name: copy.emotionPick.back }).click();
    await expect(input(page)).toBeVisible();
  });
});
