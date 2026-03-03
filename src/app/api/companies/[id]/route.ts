import { NextRequest, NextResponse } from "next/server";
import { MOCK_COMPANIES, MOCK_REVIEWS, MOCK_JOBS } from "@/lib/mock-data";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const company = MOCK_COMPANIES.find((c) => c.id === id);
  if (!company) {
    return NextResponse.json({ error: "Company not found" }, { status: 404 });
  }
  const reviews = MOCK_REVIEWS.filter((r) => r.companyId === id);
  const jobs = MOCK_JOBS.filter((j) => j.company === company.name);
  return NextResponse.json({ ...company, reviews, jobs });
}
