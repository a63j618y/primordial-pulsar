/**
 * /api/employer/jobs、/api/employer/messages、/api/employer/scout の単体テスト
 */
import { NextRequest } from "next/server";
import { GET as getEmployerJobs } from "@/app/api/employer/jobs/route";
import { GET as getMessages } from "@/app/api/employer/messages/route";
import { GET as getScout } from "@/app/api/employer/scout/route";

function makeRequest(path: string, params: Record<string, string> = {}): NextRequest {
  const url = new URL(`http://localhost:3000${path}`);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return new NextRequest(url);
}

// ─── /api/employer/jobs ───────────────────────────────────────────────────────

describe("GET /api/employer/jobs", () => {
  it("200を返しdata・totalを含む", async () => {
    const res = await getEmployerJobs();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("data");
    expect(body).toHaveProperty("total");
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.total).toBeGreaterThan(0);
  });

  it("各求人にステータスが含まれる", async () => {
    const res = await getEmployerJobs();
    const body = await res.json();
    const validStatuses = ["公開中", "非公開", "下書き", "募集中断"];

    body.data.forEach((job: { status: string }) => {
      expect(validStatuses).toContain(job.status);
    });
  });

  it("応募者数・閲覧数は数値である", async () => {
    const res = await getEmployerJobs();
    const body = await res.json();

    body.data.forEach((job: { applicants: unknown; views: unknown }) => {
      expect(typeof job.applicants).toBe("number");
      expect(typeof job.views).toBe("number");
    });
  });
});

// ─── /api/employer/messages ───────────────────────────────────────────────────

describe("GET /api/employer/messages", () => {
  it("200を返しdata配列を含む", async () => {
    const res = await getMessages();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("data");
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);
  });

  it("各会話にmessages配列が含まれる", async () => {
    const res = await getMessages();
    const body = await res.json();

    body.data.forEach((conv: { messages: unknown[] }) => {
      expect(Array.isArray(conv.messages)).toBe(true);
      expect(conv.messages.length).toBeGreaterThan(0);
    });
  });

  it("各メッセージにfrom・text・timeフィールドがある", async () => {
    const res = await getMessages();
    const body = await res.json();

    body.data[0].messages.forEach((msg: { from: string; text: string; time: string }) => {
      expect(msg).toHaveProperty("from");
      expect(msg).toHaveProperty("text");
      expect(msg).toHaveProperty("time");
      expect(["candidate", "employer"]).toContain(msg.from);
    });
  });

  it("unreadは数値である", async () => {
    const res = await getMessages();
    const body = await res.json();

    body.data.forEach((conv: { unread: unknown }) => {
      expect(typeof conv.unread).toBe("number");
    });
  });
});

// ─── /api/employer/scout ─────────────────────────────────────────────────────

describe("GET /api/employer/scout", () => {
  it("200を返しdata・totalを含む", async () => {
    const req = makeRequest("/api/employer/scout");
    const res = await getScout(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("data");
    expect(body).toHaveProperty("total");
    expect(body.total).toBeGreaterThan(0);
  });

  it("30件のタレントが存在する", async () => {
    const req = makeRequest("/api/employer/scout");
    const res = await getScout(req);
    const body = await res.json();
    expect(body.total).toBe(30);
  });

  it("キーワード検索が機能する", async () => {
    const req = makeRequest("/api/employer/scout", { keyword: "React" });
    const res = await getScout(req);
    const body = await res.json();

    body.data.forEach((talent: { name: string; currentPosition: string; tags: string[] }) => {
      const match =
        talent.name.includes("React") ||
        talent.currentPosition.includes("React") ||
        talent.tags.some(t => t.includes("React"));
      expect(match).toBe(true);
    });
  });

  it("isOpen は boolean である", async () => {
    const req = makeRequest("/api/employer/scout");
    const res = await getScout(req);
    const body = await res.json();

    body.data.forEach((talent: { isOpen: unknown }) => {
      expect(typeof talent.isOpen).toBe("boolean");
    });
  });

  it("score は 70〜100 の範囲にある", async () => {
    const req = makeRequest("/api/employer/scout");
    const res = await getScout(req);
    const body = await res.json();

    body.data.forEach((talent: { score: number }) => {
      expect(talent.score).toBeGreaterThanOrEqual(70);
      expect(talent.score).toBeLessThanOrEqual(100);
    });
  });
});
