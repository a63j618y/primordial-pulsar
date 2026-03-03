import { test, expect } from "@playwright/test";

/**
 * トップページ（/）の E2E テスト
 */
test.describe("トップページ", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("ページが正常にロードされh1が表示される", async ({ page }) => {
    await expect(page).toHaveTitle(/NexusHR|HR|転職/i);
    const hero = page.locator("h1").first();
    await expect(hero).toBeVisible();
  });

  test("「仕事を探す」ボタンが表示されクリックで/jobsへ遷移する", async ({ page }) => {
    const searchButton = page.getByRole("button", { name: "仕事を探す" });
    await expect(searchButton).toBeVisible();
    await searchButton.click();
    await expect(page).toHaveURL(/\/jobs/);
  });

  test("人気キーワードのリンクが/jobsを含むURLへ遷移する", async ({ page }) => {
    const popularLink = page.getByRole("link", { name: "フルリモート" });
    await expect(popularLink).toBeVisible();
    await popularLink.click();
    await expect(page).toHaveURL(/\/jobs\?q=/);
  });

  test("「無料で登録する」ボタンが/loginへリンクしている", async ({ page }) => {
    const registerLink = page.getByRole("link", { name: /無料で登録する/i });
    await expect(registerLink).toBeVisible();
    await expect(registerLink).toHaveAttribute("href", "/login");
  });
});
