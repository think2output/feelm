import { expect, test, type Page } from "@playwright/test";
import { apiError, copy, goToResult, input, mockApi, recommendOk, retryCard, send, skipButton } from "./helpers";

// "다른 영화 추천"을 거듭 눌러 이 감정·방향으로 보여 줄 영화가 더 없을 때의 안내 (11/27 태오 시안).
// 처음으로 돌려보내지 않고 "이 마음에 맞는 영화는 다 보여 드렸어요."를 띄운다.
// 서버에 "다 보여 줬다"는 신호가 따로 없어서, 지금은 다른 영화 추천에 no_provider가 올 때 띄운다.

const A = { id: 496243, title: "기생충" };
const B = { id: 508442, title: "리틀 포레스트" };

const notice = (page: Page) => page.getByRole("main").getByRole("status").filter({ hasText: copy.noMore.message.split("\n")[0] });
const fresh = (page: Page) => page.getByRole("button", { name: copy.noMore.fresh });
const back = (page: Page) => page.getByRole("button", { name: copy.noMore.back });

/** 앞의 영화들을 차례로 추천하고, 그다음부터는 "고를 영화가 없음"으로 답한다 */
const thenNoMore = (...movies: { id: number; title: string }[]) => ({
  recommend: (_body: Record<string, unknown>, nth: number) => (nth <= movies.length ? recommendOk(movies[nth - 1]) : apiError("no_provider")),
});

test.describe("추천을 다 보여 줬을 때 안내", () => {
  test('"다른 영화 추천"에 고를 영화가 없으면 오류 화면 대신 안내가 뜬다', async ({ page }) => {
    await mockApi(page, thenNoMore(A));
    await goToResult(page);
    await retryCard(page).click();

    await expect(notice(page)).toBeVisible();
    await expect(fresh(page)).toBeVisible();
    await expect(back(page)).toBeVisible();
    // 오류가 아니다: 오류 문구와 "다시 시도"는 없다
    await expect(page.getByText(copy.error.messages.no_provider)).toHaveCount(0);
    await expect(page.getByRole("button", { name: copy.error.retry })).toHaveCount(0);
  });

  test('"방금 영화 다시 보기"를 누르면 직전 결과로 돌아가고, 추천을 다시 요청하지 않는다', async ({ page }) => {
    const calls = await mockApi(page, thenNoMore(A, B));
    await goToResult(page);
    await retryCard(page).click();
    await expect(page.getByRole("heading", { name: B.title })).toBeVisible();
    await retryCard(page).click();
    await expect(notice(page)).toBeVisible();

    await back(page).click();
    await expect(page.getByRole("heading", { name: B.title })).toBeVisible(); // 맨 처음 영화가 아니라 방금 본 영화
    expect(calls.recommend).toHaveLength(3);
  });

  test('"다른 마음으로 찾기"를 누르면 첫 화면으로 돌아간다', async ({ page }) => {
    await mockApi(page, thenNoMore(A));
    await goToResult(page);
    await retryCard(page).click();
    await expect(notice(page)).toBeVisible();

    await fresh(page).click();
    await expect(input(page)).toBeVisible();
    await expect(notice(page)).toHaveCount(0);
  });

  test("안내에서 뒤로 가기를 누르면 방향 고르기로 돌아간다", async ({ page }) => {
    await mockApi(page, thenNoMore(A));
    await goToResult(page);
    await retryCard(page).click();
    await expect(notice(page)).toBeVisible();

    await page.goBack();
    await expect(skipButton(page)).toBeVisible();
    await expect(notice(page)).toHaveCount(0);
  });

  test("다시 돌아간 결과에서 한 번 더 눌러도 안내가 다시 뜬다", async ({ page }) => {
    await mockApi(page, thenNoMore(A));
    await goToResult(page);
    await retryCard(page).click();
    await back(page).click();
    await expect(page.getByRole("heading", { name: A.title })).toBeVisible();

    await retryCard(page).click();
    await expect(notice(page)).toBeVisible();
  });

  test("다른 영화 추천이 다른 오류로 실패한 뒤 다시 시도했을 때도, 고를 영화가 없으면 안내가 뜬다", async ({ page }) => {
    await mockApi(page, {
      recommend: (_body, nth) => (nth === 1 ? recommendOk(A) : nth === 2 ? apiError("timeout") : apiError("no_provider")),
    });
    await goToResult(page);
    await retryCard(page).click();
    await page.getByRole("button", { name: copy.error.retry }).click();

    await expect(notice(page)).toBeVisible();
  });

  test("첫 추천에서 볼 수 있는 곳이 없으면 지금처럼 오류 화면이 뜬다 (안내가 아니다)", async ({ page }) => {
    await mockApi(page, { recommend: apiError("no_provider") });
    await page.goto("/");
    await send(page);
    await skipButton(page).click();

    await expect(page.getByRole("main").getByRole("alert")).toContainText(copy.error.messages.no_provider);
    await expect(notice(page)).toHaveCount(0);
  });
});
