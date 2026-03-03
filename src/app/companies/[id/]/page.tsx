"use client";

import { Building2, MapPin, Star, Users, MessageSquare, TrendingUp, CheckCircle2 } from "lucide-react";
import { use } from "react";
import Link from "next/link";
import { MOCK_JOBS } from "@/lib/mock-data";

export default function CompanyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Promise を unwrap
  const resolvedParams = use(params);
  
  // モックデータから適当に企業情報を取得（シンプル化のため最初の企業のデータを流用）
  const company = {
    name: "株式会社テックネクサス",
    industry: "IT/Web・SaaS",
    rating: 4.2,
    reviews: 128,
    employees: "100-500人",
    location: "東京都 渋谷区",
    description: "最新のWeb技術を駆使し、BtoB向けのSaaSプロダクトを提供するグローバルスタートアップ。エンジニア主導の組織文化が特徴です。",
    score: {
      culture: 4.5,
      workLife: 3.8,
      salary: 4.1,
      career: 4.0
    }
  };

  const relatedJobs = MOCK_JOBS.filter(job => job.company === company.name);

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      
      {/* 企業ヘッダー */}
      <div className="bg-zinc-950 border-b border-white/10 pt-12 pb-8">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center p-0.5">
                <div className="w-full h-full bg-zinc-900 rounded-[14px] flex items-center justify-center">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{company.name}</h1>
                <div className="flex flex-wrap gap-4 text-sm text-zinc-400">
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{company.location}</span>
                  <span className="flex items-center gap-1"><Users className="w-4 h-4" />{company.employees}</span>
                  <span className="px-2 py-0.5 bg-white/10 rounded">{company.industry}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-3">
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-yellow-400">{company.rating}</span>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < Math.floor(company.rating) ? 'fill-yellow-400' : 'text-zinc-600'}`} />
                  ))}
                </div>
              </div>
              <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-lg font-medium transition-colors border border-white/10">
                口コミを投稿する
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* メインコンテンツ */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* スコア概要 */}
          <section className="bg-zinc-900/80 border border-white/10 rounded-2xl shadow-xl shadow-black/40 p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              評価スコア
            </h2>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "企業カルチャー", value: company.score.culture },
                { label: "ワークライフバランス", value: company.score.workLife },
                { label: "給与・待遇", value: company.score.salary },
                { label: "キャリア成長", value: company.score.career }
              ].map(score => (
                <div key={score.label}>
                  <div className="flex justify-between text-sm text-zinc-400 mb-2">
                    <span>{score.label}</span>
                    <span className="font-medium text-white">{score.value.toFixed(1)}</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                      style={{ width: `${(score.value / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 代表的な口コミ（モック） */}
          <section>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-400" />
              社員の口コミ <span className="text-sm font-normal text-zinc-400">({company.reviews}件)</span>
            </h2>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="bg-zinc-900/80 border border-white/10 rounded-2xl shadow-xl shadow-black/40 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="font-semibold text-white mr-3">フロントエンドエンジニア</span>
                      <span className="text-xs text-zinc-500">在籍3年未満 / 現職</span>
                    </div>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className={`w-4 h-4 ${idx < 4 ? 'fill-yellow-400' : 'text-zinc-600'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    最新の技術スタックを積極的に採用する文化があり、エンジニアとして非常に働きがいのある環境です。フルリモートも導入されており、ライフスタイルに合わせた働き方が可能です。ただし、成長スピードが速いため主体性が求められます。
                  </p>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* サイドバー */}
        <div className="space-y-6">
          <div className="bg-zinc-900/80 border border-white/10 rounded-2xl shadow-xl shadow-black/40 p-6">
            <h3 className="font-bold mb-4">企業概要</h3>
            <p className="text-sm text-zinc-400 leading-relaxed mb-4">
              {company.description}
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-purple-500/20 rounded-2xl p-6">
            <h3 className="font-bold mb-4">募集中の求人</h3>
            {relatedJobs.length > 0 ? (
              <div className="space-y-3">
                {relatedJobs.map(job => (
                  <Link key={job.id} href="/jobs" className="block p-3 rounded-lg bg-black/40 border border-white/5 hover:border-purple-500/50 transition-colors">
                    <p className="text-sm font-medium text-white mb-1 line-clamp-1">{job.title}</p>
                    <p className="text-xs text-purple-300">{job.salary}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-zinc-400">現在募集中の求人はありません。</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
