import { NextRequest, NextResponse } from "next/server";
import { MOCK_COMPANIES } from "@/lib/mock-data";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const keyword = searchParams.get("keyword") ?? "";
  const industry = searchParams.get("industry") ?? "";
  const page = Number(searchParams.get("page") ?? "1");
  const limit = Number(searchParams.get("limit") ?? "20");

  let filtered = MOCK_COMPANIES;

  if (keyword) {
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().includes(keyword.toLowerCase()) ||
        c.industry.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  if (industry) {
    filtered = filtered.filter((c) => c.industry === industry);
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  return NextResponse.json({ data, total, page, totalPages: Math.ceil(total / limit) });
}
