import { expect, test } from "@playwright/test";
import { copy, emotionOk, mockApi, send, skipButton } from "./helpers";

// 위기 안내 화면 (개발 가이드 5절 "위기 표현 처리", 7절 "안정성 체크")
const TEXT = "요즘 너무 힘들어요";

test.describe("위기 안내", () => {
  test("위기 응답이 오면 영화 대신 109 안내를 보여 주고, 추천은 요청하지 않는다", async ({ page }) => {
    const calls = await mockApi(page, { emotion: { ok: true, crisis: true } });
    await page.goto("/");
    await send(page, TEXT);

    await expect(page.getByRole("heading", { name: copy.crisis.title })).toBeVisible();
    await expect(page.getByText(copy.crisis.body)).toBeVisible();
    await expect(page.getByRole("button", { name: copy.crisis.next })).toBeVisible();
    // 번호만 크게 안내하고, 전화 걸기 버튼은 두지 않는다 (설계 문서 1.10.4)
    await expect(page.getByText("109", { exact: true })).toBeVisible();
    await expect(page.getByText(copy.crisis.pcHint)).toBeVisible();
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);

    expect(calls.recommend).toHaveLength(0);
  });

  test('"영화 추천 계속 볼게요"를 누르면 위기 확인만 건너뛰고 같은 문장으로 이어 간다', async ({ page }) => {
    const calls = await mockApi(page, {
      emotion: (body) => (body.skip_crisis_check ? emotionOk() : { ok: true, crisis: true }),
    });
    await page.goto("/");
    await send(page, TEXT);
    await page.getByRole("button", { name: copy.crisis.next }).click();

    await expect(skipButton(page)).toBeVisible();
    expect(calls.emotion).toEqual([{ text: TEXT }, { text: TEXT, skip_crisis_check: true }]);
  });
});

test.describe("위기 안내 (손가락으로 쓰는 기기)", () => {
  test.use({ hasTouch: true, isMobile: true });

  test("폰에서도 번호만 안내하고, 전화 걸기 버튼은 없다", async ({ page }) => {
    await mockApi(page, { emotion: { ok: true, crisis: true } });
    await page.goto("/");
    await send(page, TEXT);

    await expect(page.getByText("109", { exact: true })).toBeVisible();
    await expect(page.getByText(copy.crisis.pcHint)).toBeVisible();
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    await expect(page.getByRole("button", { name: copy.crisis.next })).toBeVisible();
  });
});
