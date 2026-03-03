"use client";

import { useEffect, useState } from "react";
import { Search, Filter, MoreHorizontal, MessageSquare, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { getCandidates, type Candidate } from "@/lib/api";

function getStatusColor(status: string) {
  switch (status) {
    case "書類選考中": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    case "一次面接調整中": case "最終面接": return "bg-purple-500/20 text-purple-400 border-purple-500/30";
    case "内定": return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
    case "お見送り": return "bg-rose-500/20 text-rose-400 border-rose-500/30";
    default: return "bg-zinc-500/20 text-zinc-400 border-zinc-500/30";
  }
}

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const fetchData = (keyword: string) => {
    setIsLoading(true);
    getCandidates({ keyword, limit: 50 })
      .then(res => {
        setCandidates(res.data);
        setTotal(res.total);
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchData("");
  }, []);

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">候補者・選考管理</h1>
          <p className="text-sm text-zinc-400">現在 {total} 名の候補者が登録されています</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="候補者を検索..."
              value={search}
              onChange={e => { setSearch(e.target.value); fetchData(e.target.value); }}
              className="pl-9 pr-4 py-2 bg-zinc-900 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500 transition-colors w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-white/10 rounded-lg text-sm hover:bg-white/5 transition-colors">
            <Filter className="w-4 h-4" /> 絞り込み
          </button>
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
                <th className="px-6 py-4 font-medium">候補者名</th>
                <th className="px-6 py-4 font-medium">応募ポジション</th>
                <th className="px-6 py-4 font-medium">現在のステータス</th>
                <th className="px-6 py-4 font-medium">最終更新日時</th>
                <th className="px-6 py-4 text-center font-medium">アクション</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {candidates.map((candidate) => (
                <motion.tr
                  key={candidate.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="hover:bg-white/5 transition-colors group cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-bold text-xs">
                        {candidate.name[0]}
                      </div>
                      <span className="font-bold text-white group-hover:text-purple-400 transition-colors">{candidate.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-zinc-300">{candidate.position}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold border ${getStatusColor(candidate.status)}`}>
                      {candidate.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-400">{candidate.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href="/employer/messages" className="p-1.5 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-300 transition-colors" title="メッセージ">
                        <MessageSquare className="w-4 h-4" />
                      </Link>
                      <Link href="/employer/calendar" className="p-1.5 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-300 transition-colors" title="日程調整">
                        <Calendar className="w-4 h-4" />
                      </Link>
                      <div className="w-px h-4 bg-white/10 mx-1" />
                      <button className="p-1.5 hover:bg-white/10 rounded text-zinc-500 hover:text-white transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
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
