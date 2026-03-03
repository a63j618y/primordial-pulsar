import { NextRequest, NextResponse } from "next/server";

const lastNames = ["佐藤", "鈴木", "高橋", "田中", "伊藤", "渡辺", "山本", "中村", "小林", "加藤", "吉田", "山田", "佐々木", "山口", "松本", "井上", "木村", "林", "斎藤", "清水"];
const firstNames = ["太郎", "健太", "翔太", "大輝", "達也", "美咲", "さくら", "結衣", "陽菜", "美和", "大介", "直樹", "一郎", "誠", "智也"];
const positions = ["シニアフロントエンドエンジニア", "UI/UXデザイナー", "バックエンド開発", "フルスタックエンジニア", "プロダクトマネージャー", "SREエンジニア", "QAエンジニア", "データサイエンティスト"];
const statuses = ["書類選考中", "一次面接調整中", "一次面接", "最終面接調整中", "最終面接", "内定", "お見送り"];

function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const candidates = Array.from({ length: 50 }).map((_, i) => {
  const s = i + 1;
  const li = Math.floor(seededRandom(s * 3) * lastNames.length);
  const fi = Math.floor(seededRandom(s * 7) * firstNames.length);
  const pi = Math.floor(seededRandom(s * 11) * positions.length);
  const si = Math.floor(seededRandom(s * 13) * statuses.length);
  const daysAgo = Math.floor(seededRandom(s * 17) * 30);
  const hour = 9 + Math.floor(seededRandom(s * 19) * 10);
  const minute = Math.floor(seededRandom(s * 23) * 60);
  const d = new Date(2026, 2, 3);
  d.setDate(d.getDate() - daysAgo);
  const formattedDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  return {
    id: i + 1,
    name: `${lastNames[li]} ${firstNames[fi]}`,
    position: positions[pi],
    status: statuses[si],
    date: formattedDate,
  };
});

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const keyword = searchParams.get("keyword") ?? "";
  const status = searchParams.get("status") ?? "";
  const page = Number(searchParams.get("page") ?? "1");
  const limit = Number(searchParams.get("limit") ?? "20");

  let filtered = candidates;
  if (keyword) {
    filtered = filtered.filter(c =>
      c.name.includes(keyword) || c.position.includes(keyword)
    );
  }
  if (status) {
    filtered = filtered.filter(c => c.status === status);
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  return NextResponse.json({ data, total, page, totalPages: Math.ceil(total / limit) });
}
