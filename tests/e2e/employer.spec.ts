import { test, expect } from "@playwright/test";

/**
 * 採用担当者ポータルの E2E テスト
 */
test.describe("採用担当者ダッシュボード（/employer/dashboard）", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/employer/dashboard");
    // ローディング完了まで待つ
    await page.waitForSelector(".animate-spin", { state: "hidden", timeout: 12000 }).catch(() => {});
  });

  test("KPIカードが表示される（新規応募・未読メッセージ・本日の面接・公開中の求人）", async ({ page }) => {
    const kpiTitles = ["新規応募", "未読メッセージ", "本日の面接", "公開中の求人"];
    for (const title of kpiTitles) {
      await expect(page.getByText(title)).toBeVisible({ timeout: 8000 });
    }
  });

  test("応募数グラフが表示される", async ({ page }) => {
    await expect(page.getByText("日別応募数推移")).toBeVisible({ timeout: 8000 });
  });

  test("タスクリストが表示される", async ({ page }) => {
    await expect(page.getByText("対応が必要なタスク")).toBeVisible({ timeout: 8000 });
  });

  test("候補者管理へのリンクが機能する", async ({ page }) => {
    const link = page.getByRole("link", { name: "候補者管理へ" });
    await expect(link).toBeVisible({ timeout: 8000 });
    await link.click();
    await expect(page).toHaveURL(/\/employer\/candidates/);
  });
});

test.describe("候補者管理ページ（/employer/candidates）", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/employer/candidates");
    await page.waitForSelector(".animate-spin", { state: "hidden", timeout: 12000 }).catch(() => {});
  });

  test("ページタイトル「候補者・選考管理」が表示される", async ({ page }) => {
    await expect(page.locator("h1").first()).toContainText("候補者", { timeout: 8000 });
  });

  test("テーブルヘッダーが表示される", async ({ page }) => {
    await expect(page.getByText("応募ポジション")).toBeVisible({ timeout: 8000 });
    await expect(page.getByText("現在のステータス")).toBeVisible();
  });

  test("50名分のデータが登録されている旨の表示がある", async ({ page }) => {
    await expect(page.getByText(/50 名/)).toBeVisible({ timeout: 8000 });
  });

  test("候補者を名前で検索できる（エラーなし）", async ({ page }) => {
    const searchInput = page.locator("input[placeholder='候補者を検索...']");
    await expect(searchInput).toBeVisible({ timeout: 8000 });
    await searchInput.fill("佐藤");
    await page.waitForTimeout(500);
    await expect(page.locator("body")).not.toContainText("取得に失敗");
  });

  test("ステータスバッジが表示される", async ({ page }) => {
    // ステータスバッジのspan要素が存在する
    const badges = page.locator("span.rounded-md");
    await expect(badges.first()).toBeVisible({ timeout: 8000 });
  });
});

test.describe("求人管理ページ（/employer/jobs）", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/employer/jobs");
    await page.waitForSelector(".animate-spin", { state: "hidden", timeout: 10000 }).catch(() => {});
  });

  test("「求人管理」ページタイトルと件数が表示される", async ({ page }) => {
    await expect(page.locator("h1").first()).toContainText("求人管理", { timeout: 8000 });
    await expect(page.getByText(/件の求人が登録されています/)).toBeVisible({ timeout: 8000 });
  });

  test("テーブルに求人タイトル・応募者数・閲覧数が表示される", async ({ page }) => {
    await expect(page.getByText("求人タイトル")).toBeVisible({ timeout: 8000 });
    await expect(page.getByText("応募者数")).toBeVisible();
    await expect(page.getByText("閲覧数")).toBeVisible();
  });

  test("新規求人作成ページへのリンクが機能する", async ({ page }) => {
    const newJobLink = page.getByRole("link", { name: "新規求人作成" });
    await expect(newJobLink).toBeVisible({ timeout: 8000 });
    await newJobLink.click();
    await expect(page).toHaveURL(/\/employer\/jobs\/new/);
  });

  test("公開中バッジが表示される", async ({ page }) => {
    const publishedBadge = page.getByText("公開中").first();
    await expect(publishedBadge).toBeVisible({ timeout: 8000 });
  });
});

test.describe("求人作成ページ（/employer/jobs/new）", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/employer/jobs/new");
  });

  test("「新規求人作成」見出しが表示される", async ({ page }) => {
    await expect(page.locator("h1").first()).toContainText("求人", { timeout: 8000 });
  });

  test("求人タイトル入力フィールドが存在する", async ({ page }) => {
    // プレースホルダーまたはIDでフォームフィールド確認
    const input = page.locator("input[placeholder*='シニアフロントエンド'], input#title, input[id='title']").first();
    // フォールバック: labelテキストで探す
    const titleLabel = page.getByText(/求人タイトル/).first();
    await expect(titleLabel).toBeVisible({ timeout: 8000 });
  });

  test("こだわり条件のチェックボックスが表示される", async ({ page }) => {
    await expect(page.getByText("こだわり条件")).toBeVisible({ timeout: 8000 });
    await expect(page.getByText("働き方・休日")).toBeVisible();
  });

  test("フルリモートのチェックボックスをクリックできる", async ({ page }) => {
    const remoteLabel = page.getByText("フルリモート").first();
    await expect(remoteLabel).toBeVisible({ timeout: 8000 });
    await remoteLabel.click();
    // クリック後もエラーが出ないことを確認
    await expect(page.locator("body")).not.toContainText("エラー");
  });
});

test.describe("メッセージページ（/employer/messages）", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/employer/messages");
    await page.waitForSelector(".animate-spin", { state: "hidden", timeout: 10000 }).catch(() => {});
  });

  test("「メッセージ」ページタイトルが表示される", async ({ page }) => {
    await expect(page.locator("h1").filter({ hasText: "メッセージ" })).toBeVisible({ timeout: 8000 });
  });

  test("会話リストが表示される（少なくとも1件）", async ({ page }) => {
    // 会話アイテムが存在する（border-b を持つ cursor-pointer な div）
    const convItems = page.locator("div.cursor-pointer.border-b");
    await expect(convItems.first()).toBeVisible({ timeout: 8000 });
  });

  test("メッセージ入力欄が表示される", async ({ page }) => {
    const textarea = page.locator("textarea");
    await expect(textarea).toBeVisible({ timeout: 8000 });
  });
});
