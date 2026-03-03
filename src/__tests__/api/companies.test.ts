/**
 * /api/companies と /api/companies/[id] の単体テスト
 */
import { NextRequest } from "next/server";
import { GET as getCompanies } from "@/app/api/companies/route";
import { GET as getCompanyById } from "@/app/api/companies/[id]/route";

function makeRequest(path: string, params: Record<string, string> = {}): NextRequest {
  const url = new URL(`http://localhost:3000${path}`);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return new NextRequest(url);
}

// ─── /api/companies ───────────────────────────────────────────────────────────

describe("GET /api/companies", () => {
  it("200を返し、data・total を含む", async () => {
    const req = makeRequest("/api/companies");
    const res = await getCompanies(req);

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("data");
    expect(body).toHaveProperty("total");
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.total).toBeGreaterThan(0);
  });

  it("ページネーションが機能する", async () => {
    const req = makeRequest("/api/companies", { page: "1", limit: "10" });
    const res = await getCompanies(req);
    const body = await res.json();

    expect(body.data.length).toBeLessThanOrEqual(10);
  });

  it("キーワードで絞り込みできる", async () => {
    const req = makeRequest("/api/companies", { keyword: "IT" });
    const res = await getCompanies(req);
    const body = await res.json();

    body.data.forEach((company: { name: string; industry: string }) => {
      const match = company.name.includes("IT") || company.industry.includes("IT");
      expect(match).toBe(true);
    });
  });

  it("業種フィルターが機能する", async () => {
    const req = makeRequest("/api/companies", { industry: "金融" });
    const res = await getCompanies(req);
    const body = await res.json();

    body.data.forEach((company: { industry: string }) => {
      expect(company.industry).toBe("金融");
    });
  });

  it("各企業データに必須フィールドが含まれる", async () => {
    const req = makeRequest("/api/companies", { limit: "5" });
    const res = await getCompanies(req);
    const body = await res.json();
    const requiredFields = ["id", "name", "industry", "employees", "headquarters", "rating"];

    body.data.forEach((company: Record<string, unknown>) => {
      requiredFields.forEach(field => {
        expect(company).toHaveProperty(field);
      });
    });
  });
});

// ─── /api/companies/[id] ─────────────────────────────────────────────────────

describe("GET /api/companies/[id]", () => {
  it("有効なIDで企業詳細が取得できる（関連口コミ・求人も含む）", async () => {
    const req = makeRequest("/api/companies/c1");
    const res = await getCompanyById(req, { params: Promise.resolve({ id: "c1" }) });

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.id).toBe("c1");
    expect(body).toHaveProperty("name");
    expect(body).toHaveProperty("reviews");
    expect(body).toHaveProperty("jobs");
    expect(Array.isArray(body.reviews)).toBe(true);
    expect(Array.isArray(body.jobs)).toBe(true);
  });

  it("存在しないIDで404が返る", async () => {
    const req = makeRequest("/api/companies/not_exist");
    const res = await getCompanyById(req, { params: Promise.resolve({ id: "not_exist" }) });

    expect(res.status).toBe(404);
  });
});
