"use client";

import { useState } from "react";
import { Search, MapPin, Building2, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LocationSelect } from "@/components/ui/LocationSelect";
import { MOCK_JOBS } from "@/lib/mock-data";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState<string[]>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword) params.append("q", keyword);
    if (location.length > 0) params.append("loc", location.join(","));
    router.push(`/jobs?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      
      {/* ヒーローセクション */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* 背景のアニメーション効果（Glassmorphism） */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/50"
          >
            本気のあなたに、<br className="md:hidden" />透明な出会いを。
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-zinc-400 mb-12 max-w-2xl mx-auto"
          >
            {MOCK_JOBS.length}件の求人と、リアルな企業カルチャーから、<br className="hidden md:block"/>
            あなたの価値を最大化する「次」のステージを見つけよう。
          </motion.p>

          {/* 検索フォーム */}
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSearch} 
            className="flex flex-col md:flex-row gap-3 max-w-4xl mx-auto bg-white/5 p-3 rounded-3xl backdrop-blur-xl border border-white/10 shadow-2xl"
          >
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-zinc-400" />
              </div>
              <input
                type="text"
                placeholder="職種、キーワード、会社名"
                className="w-full bg-white/5 border border-transparent focus:border-purple-500/50 focus:bg-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-zinc-500 outline-none transition-all"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <div className="relative flex-1 md:max-w-[30%]">
              <LocationSelect 
                value={location} 
                onChange={(val) => setLocation(val)} 
              />
            </div>
            <button
              type="submit"
              className="bg-white text-black font-semibold rounded-2xl py-4 px-8 hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.15)] active:scale-95 shrink-0"
            >
              仕事を探す
            </button>
          </motion.form>

          {/* 人気のキーワード */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap justify-center gap-2 text-sm text-zinc-400"
          >
            <span className="flex items-center gap-1"><TrendingUp className="w-4 h-4" /> 人気:</span>
            {["フロントエンドエンジニア", "フルリモート", "プロダクトマネージャー", "スタートアップ"].map((tag) => (
              <Link key={tag} href={`/jobs?q=${tag}`} className="hover:text-white transition-colors cursor-pointer bg-white/5 px-3 py-1 rounded-full border border-white/5 hover:border-white/20">
                {tag}
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 特徴セクション */}
      <section className="py-24 bg-zinc-950/50 border-t border-white/5 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            <div className="group p-8 rounded-3xl bg-zinc-900/80 border border-white/10 shadow-xl shadow-black/40 hover:bg-white/10 hover:border-white/10 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">あらゆる求人を網羅</h3>
              <p className="text-zinc-400 leading-relaxed">
                Web上の無数の求人情報を一つの検索窓で。Indeedの圧倒的なカバー力で、あなたにピッタリの求人を素早く見つけ出します。
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-zinc-900/80 border border-white/10 shadow-xl shadow-black/40 hover:bg-white/10 hover:border-white/10 transition-all duration-300">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">職場のリアルを知る</h3>
              <p className="text-zinc-400 leading-relaxed">
                現役社員や元社員による給与情報、面接体験、口コミを公開。Glassdoorの透明性で、入社後のミスマッチを防ぎます。
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-zinc-900/80 border border-white/10 shadow-xl shadow-black/40 hover:bg-white/10 hover:border-white/10 transition-all duration-300">
              <div className="w-12 h-12 bg-rose-500/20 rounded-xl flex items-center justify-center mb-6 text-rose-400 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">企業からの熱いオファー</h3>
              <p className="text-zinc-400 leading-relaxed">
                レジュメを登録して待つだけ。リクナビNEXTのスカウト機能で、あなたの経験を高く評価する企業から直接アプローチが届きます。
              </p>
            </div>

          </div>
        </div>
      </section>
      
      {/* ログイン誘導 */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">可能性を広げよう</h2>
          <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
            会員登録すると、スカウト受信、選考状況の管理、採用担当者とのダイレクトチャットなど、すべての機能が利用可能になります。
          </p>
          <Link 
            href="/login" 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-full py-4 px-8 hover:opacity-90 transition-all active:scale-95"
          >
            無料で登録する
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
