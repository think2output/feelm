import { expect, test } from "@playwright/test";
import { copy, input, mockApi, skipButton } from "./helpers";

// 입력 안정성: 빈 입력, 300자 초과 (개발 가이드 7절 "안정성 체크")
test.describe("입력", () => {
  test("아무것도 적지 않으면 보낼 수 없다", async ({ page }) => {
    const calls = await mockApi(page);
    await page.goto("/");
    const submit = page.getByRole("button", { name: copy.input.submit });

    await expect(submit).toBeDisabled();
    await input(page).press("Enter");

    await input(page).fill("     "); // 공백만 적은 경우
    await expect(submit).toBeDisabled();
    await input(page).press("Enter");

    await expect(input(page)).toBeVisible(); // 화면이 넘어가지 않는다
    expect(calls.emotion).toHaveLength(0); // 서버에 아무것도 보내지 않는다
  });

  test("300자를 넘게 적어도 300자까지만 들어가고 보내진다", async ({ page }) => {
    const calls = await mockApi(page);
    await page.goto("/");

    await input(page).fill("가".repeat(350));
    await expect(input(page)).toHaveValue("가".repeat(300));

    await input(page).press("Enter");
    await expect(skipButton(page)).toBeVisible();
    expect((calls.emotion[0].text as string).length).toBe(300);
  });

  test("문장 앞뒤의 공백은 빼고 보낸다", async ({ page }) => {
    const calls = await mockApi(page);
    await page.goto("/");
    await input(page).fill("   오늘 좀 지쳤어요   ");
    await input(page).press("Enter");
    await expect(skipButton(page)).toBeVisible();
    expect(calls.emotion[0].text).toBe("오늘 좀 지쳤어요");
  });

  test("응답을 기다리는 동안 여러 번 눌러도 한 번만 보낸다", async ({ page }) => {
    const calls = await mockApi(page);
    await page.goto("/");
    await input(page).fill("오늘 좀 지쳤어요");
    await input(page).press("Enter");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
    await expect(skipButton(page)).toBeVisible();
    expect(calls.emotion).toHaveLength(1);
  });
});
