/**
 * /api/employer/dashboard の単体テスト
 */
import { GET as getDashboard } from "@/app/api/employer/dashboard/route";

describe("GET /api/employer/dashboard", () => {
  it("200を返す", async () => {
    const res = await getDashboard();
    expect(res.status).toBe(200);
  });

  it("kpi オブジェクトを含む", async () => {
    const res = await getDashboard();
    const body = await res.json();

    expect(body).toHaveProperty("kpi");
    expect(body.kpi).toHaveProperty("newApplicants");
    expect(body.kpi).toHaveProperty("unreadMessages");
    expect(body.kpi).toHaveProperty("todayInterviews");
    expect(body.kpi).toHaveProperty("activeJobs");
    expect(typeof body.kpi.newApplicants).toBe("number");
  });

  it("weeklyApplicants は7日分のデータを持つ", async () => {
    const res = await getDashboard();
    const body = await res.json();

    expect(Array.isArray(body.weeklyApplicants)).toBe(true);
    expect(body.weeklyApplicants.length).toBe(7);
    body.weeklyApplicants.forEach((d: { name: string; count: number }) => {
      expect(d).toHaveProperty("name");
      expect(d).toHaveProperty("count");
      expect(typeof d.count).toBe("number");
    });
  });

  it("tasks は配列で、各タスクに text・due・done フィールドを持つ", async () => {
    const res = await getDashboard();
    const body = await res.json();

    expect(Array.isArray(body.tasks)).toBe(true);
    body.tasks.forEach((task: { id: number; text: string; due: string; done: boolean }) => {
      expect(task).toHaveProperty("id");
      expect(task).toHaveProperty("text");
      expect(task).toHaveProperty("due");
      expect(typeof task.done).toBe("boolean");
    });
  });

  it("recentApplicants は配列で存在する", async () => {
    const res = await getDashboard();
    const body = await res.json();

    expect(Array.isArray(body.recentApplicants)).toBe(true);
    expect(body.recentApplicants.length).toBeGreaterThan(0);
    body.recentApplicants.forEach((a: { id: number; name: string; pos: string; time: string }) => {
      expect(a).toHaveProperty("name");
      expect(a).toHaveProperty("pos");
      expect(a).toHaveProperty("time");
    });
  });
});
