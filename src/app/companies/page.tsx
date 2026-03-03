"use client";

import { useState } from "react";
import { Search, Building2, MapPin, Star, Users, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { MOCK_COMPANIES } from "@/lib/mock-data";
import { motion } from "framer-motion";
import Link from "next/link";

// MOCK_COMPANIESから一覧表示用のデータを生成
const mockCompanies = MOCK_COMPANIES.map(company => ({
  id: company.id,
  name: company.name,
  rating: company.rating.toFixed(1),
  reviews: Math.floor(company.rating * 123) % 400 + 10, // Deterministic based on rating
  industry: company.industry,
  location: company.headquarters.split(' ')[0] || "東京都",
  employees: company.employees + "人",
  logo: company.logo
}));

export default function CompaniesPage() {
  const [keyword, setKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState("recommend"); // recommend, name_asc, rating_desc
  const ITEMS_PER_PAGE = 20;

  const filteredCompanies = mockCompanies.filter(comp => 
    keyword === "" || comp.name.includes(keyword) || comp.industry.includes(keyword)
  );

  // ソート処理
  const sortedCompanies = [...filteredCompanies].sort((a, b) => {
    if (sortOption === "name_asc") {
      // 五十音などの文字列基準で昇順
      return a.name.localeCompare(b.name, 'ja');
    } else if (sortOption === "rating_desc") {
      // 評価スコアの高い順
      return parseFloat(b.rating) - parseFloat(a.rating);
    }
    // recommend (デフォルト)
    return 0;
  });

  const totalPages = Math.ceil(sortedCompanies.length / ITEMS_PER_PAGE);
  const paginatedCompanies = sortedCompanies.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      
      {/* 検索ヘッダー */}
      <div className="bg-zinc-950/80 border-b border-white/10 py-12 relative overflow-hidden">
        {/* 背景装飾 */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">企業の「リアル」を探る</h1>
          <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
            現役社員・元社員の口コミ、年収データ、面接の傾向から、あなたに最適な企業カルチャーを見つけましょう。
          </p>
          
          <form className="flex flex-col md:flex-row gap-3 max-w-3xl mx-auto">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Building2 className="h-5 w-5 text-zinc-500" />
              </div>
              <input
                type="text"
                placeholder="企業名、または業界（例: SaaS）"
                className="w-full bg-white/5 border border-white/10 focus:border-blue-500 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-zinc-500 outline-none transition-all"
                value={keyword}
                onChange={handleKeywordChange}
              />
            </div>
            <button
              type="button"
              className="bg-blue-600 text-white font-medium rounded-xl py-4 px-8 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20 active:scale-95 shrink-0"
            >
              企業を検索
            </button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 max-w-5xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 border-b border-white/10 pb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            注目の企業 <span className="text-sm font-normal text-zinc-400">({filteredCompanies.length}件)</span>
          </h2>

          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
            {/* 上部ページネーション（簡易版） */}
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
                >
                  <ChevronLeft className="w-4 h-4 text-white" />
                </button>
                <span className="text-sm text-zinc-400">{currentPage} / {totalPages}</span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
                >
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
              </div>
            )}

            <div className="flex items-center gap-2">
              <span className="text-sm text-zinc-400 hidden sm:inline">並び替え:</span>
              <select 
                title="並び替え"
                value={sortOption}
                onChange={(e) => {
                  setSortOption(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-white/5 border border-white/10 rounded-lg text-sm text-white px-3 py-1.5 focus:border-blue-500 outline-none cursor-pointer"
              >
                <option value="recommend" className="bg-zinc-900">おすすめ順</option>
                <option value="name_asc" className="bg-zinc-900">名前順（五十音）</option>
                <option value="rating_desc" className="bg-zinc-900">評価が高い順</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {paginatedCompanies.map((company, index) => (
            <Link key={company.id} href={`/companies/${company.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group p-6 rounded-2xl bg-zinc-900/80 border border-white/10 shadow-xl shadow-black/40 hover:bg-white/10 hover:border-blue-500/50 transition-all cursor-pointer h-full flex flex-col relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    {/* 企業ロゴ */}
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-zinc-800 shrink-0 border border-white/10">
                      <img 
                        src={company.logo || `https://api.dicebear.com/7.x/shapes/svg?seed=${company.name}&backgroundColor=000000`} 
                        alt={`${company.name} logo`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                        {company.name}
                      </h3>
                      <p className="text-sm text-zinc-400 mt-1">{company.industry}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1 text-yellow-400 font-bold text-lg">
                      <Star className="w-5 h-5 fill-yellow-400" />
                      {company.rating}
                    </div>
                    <span className="text-xs text-zinc-500 underline decoration-zinc-500/50 underline-offset-2">
                      {company.reviews} 件の口コミ
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-auto pt-4 border-t border-white/5 text-sm text-zinc-300">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-zinc-500" />
                    {company.location}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-zinc-500" />
                    {company.employees}
                  </div>
                </div>

                </motion.div>
              </Link>
          ))}
        </div>
        
        {filteredCompanies.length === 0 && (
          <div className="text-center py-20 text-zinc-500">
            <Building2 className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p>条件に一致する企業が見つかりませんでした。</p>
          </div>
        )}

        {/* ページネーションコントロール */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-8 pt-8 border-t border-white/10">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex items-center gap-1 mx-4">
              {Array.from({ length: totalPages }).map((_, i) => {
                // 省略表示ロジック（簡易的）
                if (
                  totalPages > 7 && 
                  i !== 0 && 
                  i !== totalPages - 1 && 
                  Math.abs(currentPage - 1 - i) > 1
                ) {
                  if (i === 1 || i === totalPages - 2) return <span key={i} className="text-zinc-500 px-1">...</span>;
                  return null;
                }

                return (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors border ${
                      currentPage === i + 1 
                        ? "bg-blue-600 border-blue-500 text-white" 
                        : "bg-white/5 border-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
