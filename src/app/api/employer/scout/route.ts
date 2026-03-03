import { NextRequest, NextResponse } from "next/server";

function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const names = ["山田 太郎", "佐藤 美咲", "鈴木 一郎", "田中 花子", "渡辺 健", "伊藤 さくら", "高橋 大輝", "中村 陽菜", "小林 誠", "加藤 翔太"];
const positions = ["シニアフロントエンドエンジニア", "UI/UXデザイナー", "バックエンドエンジニア", "フルスタックエンジニア", "プロダクトマネージャー"];
const locations = ["東京都", "大阪府", "愛知県", "神奈川県", "リモート"];
const skills = ["React", "TypeScript", "Vue.js", "Python", "Go", "AWS", "Figma", "Docker", "Next.js", "Node.js"];
const salaries = ["500万〜700万", "600万〜900万", "700万〜1000万", "800万〜1200万", "400万〜600万"];

const talentPool = Array.from({ length: 30 }).map((_, i) => {
  const s = i + 1;
  const ni = Math.floor(seededRandom(s * 3) * names.length);
  const pi = Math.floor(seededRandom(s * 7) * positions.length);
  const li = Math.floor(seededRandom(s * 11) * locations.length);
  const si = Math.floor(seededRandom(s * 13) * salaries.length);
  const exp = 2 + Math.floor(seededRandom(s * 17) * 13);
  const tagCount = 3 + Math.floor(seededRandom(s * 19) * 3);
  const shuffled = [...skills].sort((a, b) => seededRandom(s * skills.indexOf(a) + 1) - 0.5);
  return {
    id: `t${i + 1}`,
    name: names[ni],
    currentPosition: positions[pi],
    location: locations[li],
    experience: exp,
    salary: salaries[si],
    tags: shuffled.slice(0, tagCount),
    isOpen: seededRandom(s * 29) > 0.3,
    score: Math.round(seededRandom(s * 31) * 30 + 70),
  };
});

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const keyword = searchParams.get("keyword") ?? "";
  const location = searchParams.get("location") ?? "";

  let filtered = talentPool;
  if (keyword) {
    filtered = filtered.filter(t =>
      t.name.includes(keyword) ||
      t.currentPosition.includes(keyword) ||
      t.tags.some(tag => tag.includes(keyword))
    );
  }
  if (location) {
    filtered = filtered.filter(t => t.location.includes(location));
  }

  return NextResponse.json({ data: filtered, total: filtered.length });
}
