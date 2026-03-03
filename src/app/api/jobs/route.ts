import { NextRequest, NextResponse } from "next/server";
import { MOCK_JOBS } from "@/lib/mock-data";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const keyword = searchParams.get("keyword") ?? "";
  const location = searchParams.getAll("location");
  const minSalary = searchParams.get("minSalary") ? Number(searchParams.get("minSalary")) : null;
  const maxSalary = searchParams.get("maxSalary") ? Number(searchParams.get("maxSalary")) : null;
  const tags = searchParams.getAll("tags");
  const page = Number(searchParams.get("page") ?? "1");
  const limit = Number(searchParams.get("limit") ?? "20");

  let filtered = MOCK_JOBS;

  if (keyword) {
    filtered = filtered.filter(
      j =>
        j.title.toLowerCase().includes(keyword.toLowerCase()) ||
        j.company.toLowerCase().includes(keyword.toLowerCase()) ||
        j.tags.some((t: string) => t.toLowerCase().includes(keyword.toLowerCase()))
    );
  }

  if (location.length > 0) {
    filtered = filtered.filter(j => location.some(loc => j.location.includes(loc)));
  }

  if (minSalary !== null || maxSalary !== null) {
    filtered = filtered.filter(j => {
      const match = j.salary.match(/(\d+)万/g);
      if (!match) return true;
      const jobMin = parseInt(match[0].replace("万", ""), 10) * 10000;
      if (minSalary !== null && jobMin < minSalary) return false;
      if (maxSalary !== null && jobMin > maxSalary) return false;
      return true;
    });
  }

  if (tags.length > 0) {
    filtered = filtered.filter(j => tags.every(tag => j.tags.includes(tag)));
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  return NextResponse.json({ data, total, page, totalPages: Math.ceil(total / limit) });
}
