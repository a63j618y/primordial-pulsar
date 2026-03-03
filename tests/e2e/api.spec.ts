import { test, expect } from "@playwright/test";

/**
 * APIエンドポイントの E2E テスト（実際のHTTPレスポンスを検証）
 * ブラウザから fetch して JSON レスポンスの内容を確認する
 */
test.describe("APIエンドポイント（ブラウザ経由）", () => {
  test("GET /api/jobs が 200 を返しデータを含む", async ({ request }) => {
    const res = await request.get("/api/jobs");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.total).toBeGreaterThan(0);
  });

  test("GET /api/jobs?keyword=エンジニア がフィルタリングされた結果を返す", async ({ request }) => {
    const res = await request.get("/api/jobs?keyword=エンジニア");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBeGreaterThan(0);
    body.data.forEach((job: { title: string; company: string; tags: string[] }) => {
      const match =
        job.title.includes("エンジニア") ||
        job.company.includes("エンジニア") ||
        job.tags.some((t: string) => t.includes("エンジニア"));
      expect(match).toBe(true);
    });
  });

  test("GET /api/jobs/j1 が求人詳細を返す", async ({ request }) => {
    const res = await request.get("/api/jobs/j1");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe("j1");
    expect(body).toHaveProperty("title");
    expect(body).toHaveProperty("mustRequirements");
  });

  test("GET /api/jobs/not_exist が 404 を返す", async ({ request }) => {
    const res = await request.get("/api/jobs/not_exist");
    expect(res.status()).toBe(404);
  });

  test("GET /api/companies が企業一覧を返す", async ({ request }) => {
    const res = await request.get("/api/companies");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBeGreaterThan(0);
  });

  test("GET /api/companies/c1 が企業詳細と口コミ・求人を返す", async ({ request }) => {
    const res = await request.get("/api/companies/c1");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe("c1");
    expect(Array.isArray(body.reviews)).toBe(true);
    expect(Array.isArray(body.jobs)).toBe(true);
  });

  test("GET /api/employer/dashboard が KPI データを返す", async ({ request }) => {
    const res = await request.get("/api/employer/dashboard");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.kpi).toBeDefined();
    expect(body.weeklyApplicants).toHaveLength(7);
  });

  test("GET /api/employer/candidates が候補者一覧を返す", async ({ request }) => {
    const res = await request.get("/api/employer/candidates");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.total).toBe(50);
  });

  test("GET /api/employer/candidates?status=内定 がフィルタリングされた候補者を返す", async ({ request }) => {
    const res = await request.get("/api/employer/candidates?status=内定");
    expect(res.status()).toBe(200);
    const body = await res.json();
    body.data.forEach((c: { status: string }) => {
      expect(c.status).toBe("内定");
    });
  });

  test("GET /api/employer/jobs が求人一覧を返す", async ({ request }) => {
    const res = await request.get("/api/employer/jobs");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBeGreaterThan(0);
  });

  test("GET /api/employer/messages が会話一覧とメッセージ履歴を返す", async ({ request }) => {
    const res = await request.get("/api/employer/messages");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBeGreaterThan(0);
    expect(Array.isArray(body.data[0].messages)).toBe(true);
  });

  test("GET /api/employer/scout が候補者タレント一覧を返す", async ({ request }) => {
    const res = await request.get("/api/employer/scout");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.total).toBe(30);
  });

  test("GET /api/employer/scout?keyword=React でフィルタリングできる", async ({ request }) => {
    const res = await request.get("/api/employer/scout?keyword=React");
    expect(res.status()).toBe(200);
    const body = await res.json();
    body.data.forEach((t: { tags: string[]; currentPosition: string; name: string }) => {
      const match =
        t.tags.includes("React") ||
        t.currentPosition.includes("React") ||
        t.name.includes("React");
      expect(match).toBe(true);
    });
  });
});
