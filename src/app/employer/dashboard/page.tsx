"use client";

import { useState, useEffect } from "react";
import {
  Users, Briefcase, MessageSquare, TrendingUp, Bell,
  ChevronRight, Calendar, UserPlus, FileText
} from "lucide-react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { getEmployerDashboard, type DashboardData } from "@/lib/api";

export default function EmployerDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getEmployerDashboard()
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 text-center text-rose-400">データの取得に失敗しました: {error}</div>
    );
  }

  const { kpi, weeklyApplicants, tasks, recentApplicants } = data;

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">ダッシュボード</h1>
      </div>

      {/* KPIカード */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="新規応募" value={String(kpi.newApplicants)} subtext={`+${kpi.newApplicantsDiff} (前週比)`} icon={<UserPlus className="w-5 h-5 text-emerald-400" />} />
        <KpiCard title="未読メッセージ" value={String(kpi.unreadMessages)} subtext="対応が必要です" icon={<MessageSquare className="w-5 h-5 text-amber-400" />} />
        <KpiCard title="本日の面接" value={String(kpi.todayInterviews)} subtext={`次回: ${kpi.nextInterview}`} icon={<Calendar className="w-5 h-5 text-indigo-400" />} />
        <KpiCard title="公開中の求人" value={String(kpi.activeJobs)} subtext={`${kpi.expiringJobs}件が掲載期限間近`} icon={<Briefcase className="w-5 h-5 text-purple-400" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* グラフ */}
        <div className="lg:col-span-2 bg-zinc-900 border border-white/10 rounded-2xl p-6 shadow-xl shadow-black/40">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              日別応募数推移（直近7日間）
            </h2>
            <select className="bg-black border border-white/10 text-sm rounded-lg px-3 py-1.5 text-zinc-300">
              <option>直近7日間</option>
              <option>直近30日間</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyApplicants} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46", borderRadius: "8px" }}
                  itemStyle={{ color: "#fff" }}
                  cursor={{ fill: "#ffffff05" }}
                />
                <Bar dataKey="count" name="応募数" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* タスク */}
        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 shadow-xl shadow-black/40 flex flex-col">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-400" />
            対応が必要なタスク
          </h2>
          <div className="space-y-3 flex-1">
            {tasks.map(task => (
              <div key={task.id} className="flex gap-3 items-start p-3 bg-black/30 rounded-xl border border-white/5 hover:border-white/10 transition-colors cursor-pointer">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${task.done ? "bg-zinc-600" : task.due === "本日中" ? "bg-rose-500" : "bg-indigo-500"}`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm mb-1 line-clamp-2 ${task.done ? "text-zinc-500 line-through" : "text-zinc-300"}`}>{task.text}</p>
                  <span className="text-[10px] text-zinc-500">{task.due}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-600 shrink-0" />
              </div>
            ))}
          </div>
          <Link href="/employer/messages" className="w-full mt-4 py-2 border border-white/10 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-colors block text-center">
            すべてのタスクを見る
          </Link>
        </div>
      </div>

      {/* 最新応募者リスト */}
      <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 shadow-xl shadow-black/40">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            最新の応募（未対応）
          </h2>
          <Link href="/employer/candidates" className="flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300">
            候補者管理へ <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-zinc-500 border-b border-white/10">
              <tr>
                <th className="pb-3 font-medium">候補者名</th>
                <th className="pb-3 font-medium">応募ポジション</th>
                <th className="pb-3 font-medium">応募日時</th>
                <th className="pb-3 font-medium">ステータス</th>
                <th className="pb-3 text-right font-medium">アクション</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {recentApplicants.map((candidate) => (
                <tr key={candidate.id} className="hover:bg-white/5 transition-colors group">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-xs">{candidate.name[0]}</div>
                      <span className="font-medium text-white">{candidate.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-zinc-300">{candidate.pos}</td>
                  <td className="py-4 text-zinc-400">{candidate.time}</td>
                  <td className="py-4">
                    <span className="px-2.5 py-1 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[11px] font-bold">未確認</span>
                  </td>
                  <td className="py-4 text-right">
                    <Link href="/employer/candidates" style={{ display: "inline-block" }} className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-medium transition-colors opacity-0 group-hover:opacity-100">
                      詳細を見る
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, subtext, icon }: { title: string; value: string; subtext: string; icon: React.ReactNode }) {
  return (
    <div className="bg-zinc-900 border border-white/10 rounded-2xl p-5 shadow-xl shadow-black/40 group hover:bg-zinc-800 transition-colors cursor-pointer">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-zinc-400 text-sm font-medium">{title}</h3>
        <div className="p-2 bg-black/50 rounded-lg group-hover:scale-110 transition-transform">{icon}</div>
      </div>
      <div className="text-3xl font-bold text-white mb-2">{value}</div>
      <p className="text-xs text-zinc-500">{subtext}</p>
    </div>
  );
}
