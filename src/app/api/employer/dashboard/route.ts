import { NextResponse } from "next/server";

const dashboard = {
  kpi: {
    newApplicants: 12,
    newApplicantsDiff: 3,
    unreadMessages: 3,
    todayInterviews: 4,
    nextInterview: "14:00〜",
    activeJobs: 5,
    expiringJobs: 2,
  },
  weeklyApplicants: [
    { name: "月", count: 4 },
    { name: "火", count: 7 },
    { name: "水", count: 5 },
    { name: "木", count: 12 },
    { name: "金", count: 8 },
    { name: "土", count: 3 },
    { name: "日", count: 2 },
  ],
  tasks: [
    { id: 1, text: "山田 太郎さんの書類選考結果を返信する", due: "本日中", done: false },
    { id: 2, text: "佐藤 美咲さんの一次面接スケジュールを確定する", due: "明日まで", done: false },
    { id: 3, text: "シニアフロントエンドエンジニアの求人を更新する", due: "3日以内", done: true },
    { id: 4, text: "鈴木 一郎さんに内定通知を送る", due: "本日中", done: false },
  ],
  recentApplicants: [
    { id: 1, name: "山田 太郎", pos: "シニアFE エンジニア", time: "2時間前" },
    { id: 2, name: "佐藤 美咲", pos: "UI/UXデザイナー", time: "4時間前" },
    { id: 3, name: "鈴木 一郎", pos: "バックエンドエンジニア", time: "昨日" },
    { id: 4, name: "田中 花子", pos: "プロダクトマネージャー", time: "昨日" },
  ],
};

export async function GET() {
  return NextResponse.json(dashboard);
}
