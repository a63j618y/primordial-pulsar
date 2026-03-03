"use client";

import { useEffect, useState, useCallback } from "react";
import { Search, Filter, Send, Star, MapPin, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { getScoutTalents, type TalentProfile } from "@/lib/api";

export default function ScoutPage() {
  const [talents, setTalents] = useState<TalentProfile[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const fetchData = useCallback((kw: string, loc: string) => {
    setIsLoading(true);
    getScoutTalents({ keyword: kw, location: loc })
      .then(res => { setTalents(res.data); setTotal(res.total); })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => { fetchData("", ""); }, [fetchData]);

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-1">スカウト・タレント検索</h1>
        <p className="text-sm text-zinc-400">求めているスキルを持つ候補者を検索し、直接スカウトを送れます</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* 検索・絞り込みサイドバー */}
        <div className="w-full md:w-64 shrink-0 space-y-6">
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-5 shadow-xl shadow-black/40">
            <h2 className="font-bold flex items-center gap-2 mb-4">
              <Filter className="w-4 h-4 text-purple-400" /> 検索条件
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-zinc-400 mb-1.5 block">キーワード・スキル</label>
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="例: React, TypeScript"
                    value={keyword}
                    onChange={e => setKeyword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-black border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-400 mb-1.5 block">勤務地</label>
                <select
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="w-full px-3 py-2 bg-black border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="">すべて</option>
                  <option>東京都</option>
                  <option>大阪府</option>
                  <option>愛知県</option>
                  <option>リモート</option>
                </select>
              </div>
              <button
                onClick={() => fetchData(keyword, location)}
                className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-purple-900/20"
              >
                検索を適用
              </button>
            </div>
          </div>
        </div>

        {/* タレントカード一覧 */}
        <div className="flex-1">
          <p className="text-sm text-zinc-500 mb-4">{total} 名が見つかりました</p>
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full" />
            </div>
          ) : error ? (
            <div className="text-rose-400 text-sm">{error}</div>
          ) : (
            <div className="space-y-4">
              {talents.map((talent, idx) => (
                <motion.div
                  key={talent.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  className="bg-zinc-900 border border-white/10 rounded-2xl p-5 shadow-xl shadow-black/40 hover:border-purple-500/30 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-bold text-lg shrink-0">
                        {talent.name[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-white">{talent.name}</h3>
                          {talent.isOpen && (
                            <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-[10px] font-bold">転職活動中</span>
                          )}
                        </div>
                        <p className="text-sm text-zinc-400">{talent.currentPosition}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-zinc-500">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{talent.location}</span>
                          <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />経験 {talent.experience}年</span>
                          <span>{talent.salary}円</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-400">{talent.score}</div>
                        <div className="text-[10px] text-zinc-500">マッチ度</div>
                      </div>
                      <button className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-400 hover:text-amber-400 transition-colors">
                        <Star className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {talent.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full text-xs">{tag}</span>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-3">
                    <Link href="/employer/messages" className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-medium transition-colors shadow-lg shadow-purple-900/20">
                      <Send className="w-3.5 h-3.5" /> スカウトを送る
                    </Link>
                    <Link href="/employer/candidates" className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg text-xs font-medium transition-colors">
                      詳細プロフィール
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
