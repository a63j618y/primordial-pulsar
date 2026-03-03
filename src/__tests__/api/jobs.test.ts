/**
 * /api/jobs と /api/jobs/[id] の単体テスト
 * Next.js の Route Handler を直接 import してテストします
 */
import { NextRequest } from "next/server";
import { GET as getJobs } from "@/app/api/jobs/route";
import { GET as getJobById } from "@/app/api/jobs/[id]/route";

// Helper: URLを組み立てたNextRequestを生成する
function makeRequest(path: string, params: Record<string, string | string[]> = {}): NextRequest {
  const url = new URL(`http://localhost:3000${path}`);
  Object.entries(params).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach(v => url.searchParams.append(key, v));
    } else {
      url.searchParams.set(key, value);
    }
  });
  return new NextRequest(url);
}

// ─── /api/jobs ───────────────────────────────────────────────────────────────

describe("GET /api/jobs", () => {
  it("200を返し、dataとtotalを含むレスポンスを返す", async () => {
    const req = makeRequest("/api/jobs");
    const res = await getJobs(req);

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("data");
    expect(body).toHaveProperty("total");
    expect(body).toHaveProperty("page");
    expect(body).toHaveProperty("totalPages");
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.total).toBeGreaterThan(0);
  });

  it("ページネーションが機能する（limit=5で5件以下）", async () => {
    const req = makeRequest("/api/jobs", { page: "1", limit: "5" });
    const res = await getJobs(req);
    const body = await res.json();

    expect(body.data.length).toBeLessThanOrEqual(5);
    expect(body.page).toBe(1);
  });

  it("キーワード検索でフィルタリングできる", async () => {
    const req = makeRequest("/api/jobs", { keyword: "エンジニア" });
    const res = await getJobs(req);
    const body = await res.json();

    expect(body.data.length).toBeGreaterThan(0);
    body.data.forEach((job: { title: string; company: string; tags: string[] }) => {
      const matchesTitleOrCompanyOrTag =
        job.title.includes("エンジニア") ||
        job.company.includes("エンジニア") ||
        job.tags.some((t: string) => t.includes("エンジニア"));
      expect(matchesTitleOrCompanyOrTag).toBe(true);
    });
  });

  it("存在しないキーワードで検索するとdataが空になる", async () => {
    const req = makeRequest("/api/jobs", { keyword: "XYZXYZXYZ_存在しない職種12345" });
    const res = await getJobs(req);
    const body = await res.json();

    expect(body.data.length).toBe(0);
    expect(body.total).toBe(0);
  });

  it("タグフィルターが機能する", async () => {
    const req = makeRequest("/api/jobs", { tags: ["フルリモート"] });
    const res = await getJobs(req);
    const body = await res.json();

    body.data.forEach((job: { tags: string[] }) => {
      expect(job.tags).toContain("フルリモート");
    });
  });

  it("各求人データに必須フィールドが含まれる", async () => {
    const req = makeRequest("/api/jobs", { limit: "5" });
    const res = await getJobs(req);
    const body = await res.json();
    const requiredFields = ["id", "title", "company", "location", "salary", "tags"];

    body.data.forEach((job: Record<string, unknown>) => {
      requiredFields.forEach(field => {
        expect(job).toHaveProperty(field);
      });
    });
  });
});

// ─── /api/jobs/[id] ──────────────────────────────────────────────────────────

describe("GET /api/jobs/[id]", () => {
  it("有効なIDで求人詳細が取得できる", async () => {
    const req = makeRequest("/api/jobs/j1");
    const res = await getJobById(req, { params: Promise.resolve({ id: "j1" }) });

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.id).toBe("j1");
    expect(body).toHaveProperty("title");
    expect(body).toHaveProperty("description");
    expect(body).toHaveProperty("mustRequirements");
    expect(body).toHaveProperty("benefits");
  });

  it("存在しないIDで404が返る", async () => {
    const req = makeRequest("/api/jobs/not_exist");
    const res = await getJobById(req, { params: Promise.resolve({ id: "not_exist" }) });

    expect(res.status).toBe(404);
    const body = await res.json();
    expect(body).toHaveProperty("error");
  });
});
