/**
 * /api/employer/candidates の単体テスト
 */
import { NextRequest } from "next/server";
import { GET as getCandidates } from "@/app/api/employer/candidates/route";

function makeRequest(path: string, params: Record<string, string> = {}): NextRequest {
  const url = new URL(`http://localhost:3000${path}`);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return new NextRequest(url);
}

describe("GET /api/employer/candidates", () => {
  it("200を返し、50件のデータを持つ", async () => {
    const req = makeRequest("/api/employer/candidates", { limit: "100" });
    const res = await getCandidates(req);

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.total).toBe(50);
    expect(Array.isArray(body.data)).toBe(true);
  });

  it("ページネーションが機能する（limit=10）", async () => {
    const req = makeRequest("/api/employer/candidates", { page: "1", limit: "10" });
    const res = await getCandidates(req);
    const body = await res.json();

    expect(body.data.length).toBeLessThanOrEqual(10);
    expect(body.totalPages).toBeGreaterThanOrEqual(5);
  });

  it("2ページ目は1ページ目と異なるデータを返す", async () => {
    const [res1, res2] = await Promise.all([
      getCandidates(makeRequest("/api/employer/candidates", { page: "1", limit: "10" })),
      getCandidates(makeRequest("/api/employer/candidates", { page: "2", limit: "10" })),
    ]);
    const [body1, body2] = await Promise.all([res1.json(), res2.json()]);

    expect(body1.data[0].id).not.toBe(body2.data[0].id);
  });

  it("キーワード検索が名前でフィルタリングできる", async () => {
    // 最初のデータから名前の一部を使って検索
    const allReq = makeRequest("/api/employer/candidates", { limit: "50" });
    const allRes = await getCandidates(allReq);
    const allBody = await allRes.json();
    const firstName = allBody.data[0].name.split(" ")[0]; // 姓のみ抽出

    const filterReq = makeRequest("/api/employer/candidates", { keyword: firstName });
    const filterRes = await getCandidates(filterReq);
    const filterBody = await filterRes.json();

    expect(filterBody.data.length).toBeGreaterThan(0);
    filterBody.data.forEach((c: { name: string }) => {
      expect(c.name).toContain(firstName);
    });
  });

  it("ステータスフィルターが機能する", async () => {
    const req = makeRequest("/api/employer/candidates", { status: "内定" });
    const res = await getCandidates(req);
    const body = await res.json();

    body.data.forEach((c: { status: string }) => {
      expect(c.status).toBe("内定");
    });
  });

  it("各候補者データに必須フィールドが含まれる", async () => {
    const req = makeRequest("/api/employer/candidates", { limit: "5" });
    const res = await getCandidates(req);
    const body = await res.json();

    body.data.forEach((c: Record<string, unknown>) => {
      expect(c).toHaveProperty("id");
      expect(c).toHaveProperty("name");
      expect(c).toHaveProperty("position");
      expect(c).toHaveProperty("status");
      expect(c).toHaveProperty("date");
    });
  });
});
