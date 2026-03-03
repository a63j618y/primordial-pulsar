import { NextResponse } from "next/server";

const jobs = [
  {
    id: "ej1",
    title: "シニアフロントエンドエンジニア",
    type: "正社員",
    status: "公開中",
    applicants: 24,
    views: 1820,
    postedDays: 15,
  },
  {
    id: "ej2",
    title: "UI/UXデザイナー",
    type: "正社員",
    status: "公開中",
    applicants: 12,
    views: 940,
    postedDays: 8,
  },
  {
    id: "ej3",
    title: "バックエンドエンジニア (Go/Rust)",
    type: "正社員",
    status: "非公開",
    applicants: 0,
    views: 0,
    postedDays: 0,
  },
  {
    id: "ej4",
    title: "プロダクトマネージャー",
    type: "正社員",
    status: "公開中",
    applicants: 7,
    views: 620,
    postedDays: 30,
  },
  {
    id: "ej5",
    title: "SREエンジニア",
    type: "業務委託",
    status: "下書き",
    applicants: 0,
    views: 0,
    postedDays: 0,
  },
];

export async function GET() {
  return NextResponse.json({ data: jobs, total: jobs.length });
}
