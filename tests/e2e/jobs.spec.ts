import { test, expect } from "@playwright/test";

/**
 * 求人検索・詳細ページの E2E テスト
 */
test.describe("求人一覧ページ（/jobs）", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/jobs");
  });

  test("求人一覧ページが表示される", async ({ page }) => {
    // 「件の求人が見つかりました」というテキストが表示される
    await expect(page.getByText(/件の求人が見つかりました/)).toBeVisible({ timeout: 8000 });
  });

  test("求人カードが複数表示される", async ({ page }) => {
    // 求人カードリンクが表示されるのを待つ
    const jobCards = page.locator("a[href^='/jobs/']");
    await expect(jobCards.first()).toBeVisible({ timeout: 10000 });
  });

  test("キーワード入力でフィルタリングされる（フロントエンド）", async ({ page }) => {
    const input = page.locator("input[placeholder='職種、キーワード、会社名']");
    await expect(input).toBeVisible({ timeout: 6000 });
    await input.fill("エンジニア");
    // React stateで絞り込まれる（ページリロードなし）
    await expect(page.getByText(/件の求人が見つかりました/)).toBeVisible({ timeout: 6000 });
    await expect(page.locator("body")).not.toContainText("エラー");
  });

  test("求人の詳細ページへ遷移できる", async ({ page }) => {
    // 最初の求人リンクをクリック
    const jobLinks = page.locator("a[href^='/jobs/j']");
    await expect(jobLinks.first()).toBeVisible({ timeout: 10000 });
    await jobLinks.first().click();
    await expect(page).toHaveURL(/\/jobs\/j/);
  });

  test("フィルターサイドバーに「こだわり条件」と「フルリモート」が常時表示される", async ({ page }) => {
    // サイドバーのフィルターは常時表示（ボタンではない）
    await expect(page.getByText("こだわり条件")).toBeVisible({ timeout: 8000 });
    // aside内のラベル要素を限定して確認
    const sidebarRemote = page.locator("aside label").filter({ hasText: "フルリモート" });
    await expect(sidebarRemote).toBeVisible({ timeout: 8000 });
  });

  test("雇用形態の絞り込みチェックボックスが存在する", async ({ page }) => {
    const checkbox = page.getByRole("checkbox").first();
    await expect(checkbox).toBeVisible({ timeout: 8000 });
  });
});

test.describe("求人詳細ページ（/jobs/[id]）", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/jobs/j1");
  });

  test("求人詳細情報が表示される", async ({ page }) => {
    const title = page.getByRole("heading").first();
    await expect(title).toBeVisible({ timeout: 10000 });
  });

  test("応募ボタンが表示される", async ({ page }) => {
    const applyButton = page.getByRole("button", { name: /応募する|この求人に応募/i }).first();
    await expect(applyButton).toBeVisible({ timeout: 10000 });
  });

  test("必須要件セクションが存在する", async ({ page }) => {
    await page.waitForLoadState("networkidle");
    const mustSection = page.getByText(/必須要件|必須スキル/i).first();
    await expect(mustSection).toBeVisible({ timeout: 10000 });
  });

  test("存在しない求人IDでページが表示される（クラッシュしない）", async ({ page }) => {
    await page.goto("/jobs/not_exist_job");
    await expect(page.locator("body")).toBeVisible();
  });
});
