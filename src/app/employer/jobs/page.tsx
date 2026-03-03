"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Eye, Edit, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { getEmployerJobs, type EmployerJob } from "@/lib/api";

export default function JobsPage() {
  const [jobs, setJobs] = useState<EmployerJob[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getEmployerJobs()
      .then(res => { setJobs(res.data); setTotal(res.total); })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">求人管理</h1>
          <p className="text-sm text-zinc-400">現在 {total} 件の求人が登録されています</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="求人を検索..." className="pl-9 pr-4 py-2 bg-zinc-900 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500 transition-colors w-64" />
          </div>
          <Link href="/employer/jobs/new" className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-purple-900/20">
            <Plus className="w-4 h-4" /> 新規求人作成
          </Link>
        </div>
      </div>

      <div className="bg-zinc-900 border border-white/10 rounded-2xl shadow-xl shadow-black/40 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full" />
          </div>
        ) : error ? (
          <div className="p-8 text-center text-rose-400">{error}</div>
        ) : (
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-black/50 text-zinc-400 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 font-medium">求人タイトル</th>
                <th className="px-6 py-4 font-medium">雇用形態</th>
                <th className="px-6 py-4 font-medium">ステータス</th>
                <th className="px-6 py-4 font-medium text-right">応募者数</th>
                <th className="px-6 py-4 font-medium text-right">閲覧数</th>
                <th className="px-6 py-4 text-center font-medium">アクション</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {jobs.map((job, idx) => (
                <motion.tr
                  key={job.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="hover:bg-white/5 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <span className="font-bold text-white group-hover:text-purple-400 transition-colors cursor-pointer">{job.title}</span>
                  </td>
                  <td className="px-6 py-4 text-zinc-300">{job.type}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded text-[11px] font-bold border ${
                      job.status === "公開中" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" :
                      job.status === "非公開" ? "bg-zinc-500/20 text-zinc-400 border-zinc-500/30" :
                      "bg-amber-500/20 text-amber-400 border-amber-500/30"
                    }`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 text-xs font-bold border border-purple-500/30">
                      {job.applicants}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-500 text-right">{job.views.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/jobs/${job.id}`} className="p-1.5 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-300 transition-colors" title="プレビュー">
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link href={`/employer/jobs/${job.id}/edit`} className="p-1.5 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-300 transition-colors" title="編集">
                        <Edit className="w-4 h-4" />
                      </Link>
                      <div className="w-px h-4 bg-white/10 mx-1" />
                      <button className="p-1.5 hover:bg-rose-500/20 rounded text-zinc-500 hover:text-rose-400 transition-colors" title="削除">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
