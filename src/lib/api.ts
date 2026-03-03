/**
 * APIフェッチクライアント
 * 全コンポーネントはこのモジュール経由でデータを取得します。
 * バックエンドが完成したら BASE_URL を差し替えるだけで本番対応できます。
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

async function fetchApi<T>(path: string, params?: Record<string, string | string[] | number>): Promise<T> {
  const url = new URL(`${BASE_URL}/api${path}`, typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach(v => url.searchParams.append(key, String(v)));
      } else {
        url.searchParams.set(key, String(value));
      }
    });
  }
  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

// ─── 求人 ────────────────────────────────────────────────────────────────────

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  employees: number;
  commuteTime: number;
  tags: string[];
  isNew: boolean;
  description: string;
  employmentType: string;
  probationaryPeriod: string;
  workHours: string;
  holidays: string;
  benefits: string[];
  process: string[];
  mustRequirements: string[];
  welcomeRequirements: string[];
}

export interface JobListResponse {
  data: Job[];
  total: number;
  page: number;
  totalPages: number;
}

export interface JobSearchParams {
  keyword?: string;
  location?: string[];
  minSalary?: number;
  maxSalary?: number;
  tags?: string[];
  page?: number;
  limit?: number;
}

export async function getJobs(params?: JobSearchParams): Promise<JobListResponse> {
  return fetchApi<JobListResponse>("/jobs", params as Record<string, string | string[] | number>);
}

export async function getJob(id: string): Promise<Job> {
  return fetchApi<Job>(`/jobs/${id}`);
}

// ─── 企業 ────────────────────────────────────────────────────────────────────

export interface Company {
  id: string;
  name: string;
  industry: string;
  established: string;
  capital: string;
  employees: number;
  headquarters: string;
  website: string;
  description: string;
  culture: string[];
  rating: number;
  logo: string;
  reviews?: Review[];
  jobs?: Job[];
}

export interface CompanyListResponse {
  data: Company[];
  total: number;
  page: number;
  totalPages: number;
}

export async function getCompanies(params?: { keyword?: string; industry?: string; page?: number }): Promise<CompanyListResponse> {
  return fetchApi<CompanyListResponse>("/companies", params as Record<string, string | number>);
}

export async function getCompany(id: string): Promise<Company> {
  return fetchApi<Company>(`/companies/${id}`);
}

export interface Review {
  id: string;
  companyId: string;
  title: string;
  content: string;
  score: number;
  authorStatus: string;
  date: string;
}

// ─── 採用担当者ポータル ────────────────────────────────────────────────────────

export interface DashboardData {
  kpi: {
    newApplicants: number;
    newApplicantsDiff: number;
    unreadMessages: number;
    todayInterviews: number;
    nextInterview: string;
    activeJobs: number;
    expiringJobs: number;
  };
  weeklyApplicants: { name: string; count: number }[];
  tasks: { id: number; text: string; due: string; done: boolean }[];
  recentApplicants: { id: number; name: string; pos: string; time: string }[];
}

export async function getEmployerDashboard(): Promise<DashboardData> {
  return fetchApi<DashboardData>("/employer/dashboard");
}

export interface Candidate {
  id: number;
  name: string;
  position: string;
  status: string;
  date: string;
}

export interface CandidateListResponse {
  data: Candidate[];
  total: number;
  page: number;
  totalPages: number;
}

export async function getCandidates(params?: { keyword?: string; status?: string; page?: number; limit?: number }): Promise<CandidateListResponse> {
  return fetchApi<CandidateListResponse>("/employer/candidates", params as Record<string, string | number>);
}

export interface EmployerJob {
  id: string;
  title: string;
  type: string;
  status: string;
  applicants: number;
  views: number;
  postedDays: number;
}

export async function getEmployerJobs(): Promise<{ data: EmployerJob[]; total: number }> {
  return fetchApi<{ data: EmployerJob[]; total: number }>("/employer/jobs");
}

export interface Conversation {
  id: number;
  name: string;
  role: string;
  lastMsg: string;
  time: string;
  unread: number;
  messages: { id: number; from: string; text: string; time: string }[];
}

export async function getMessages(): Promise<{ data: Conversation[] }> {
  return fetchApi<{ data: Conversation[] }>("/employer/messages");
}

export interface TalentProfile {
  id: string;
  name: string;
  currentPosition: string;
  location: string;
  experience: number;
  salary: string;
  tags: string[];
  isOpen: boolean;
  score: number;
}

export async function getScoutTalents(params?: { keyword?: string; location?: string }): Promise<{ data: TalentProfile[]; total: number }> {
  return fetchApi<{ data: TalentProfile[]; total: number }>("/employer/scout", params as Record<string, string>);
}
