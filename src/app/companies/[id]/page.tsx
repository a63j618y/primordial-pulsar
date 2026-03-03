"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Building2, MapPin, Users, Globe, ExternalLink, Star, Briefcase } from "lucide-react";
import { MOCK_COMPANIES, MOCK_JOBS, MOCK_REVIEWS } from "@/lib/mock-data";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CompanyPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [activeTab, setActiveTab] = useState<"about" | "jobs" | "reviews">("about");

  // デモ用に、IDが一致しなければ「株式会社テックネクサス」を表示する
  const company = MOCK_COMPANIES.find(c => c.id === id) || MOCK_COMPANIES[0];
  const companyJobs = MOCK_JOBS.filter(j => j.company === company.name);
  const companyReviews = MOCK_REVIEWS.filter(r => r.companyId === company.id);

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* ヘッダー画像部分 */}
      <div className="h-64 md:h-80 bg-gradient-to-br from-indigo-900 via-purple-900 to-black relative">
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-6 left-4 flex items-center gap-4">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-black/20 hover:bg-black/40 px-4 py-2 rounded-full backdrop-blur-sm"
          >
            <ArrowLeft className="w-4 h-4" /> 戻る
          </button>
          
          <div className="hidden md:flex items-center gap-2 text-sm text-white/70 bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm pointer-events-auto">
             <Link href="/" className="hover:text-white transition-colors">ホーム</Link>
             <span>/</span>
             <Link href="/companies" className="hover:text-white transition-colors">企業クチコミ</Link>
             <span>/</span>
             <span className="text-white truncate max-w-[200px]">{company.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-24 relative z-10 max-w-5xl">
        {/* 企業ヘッダー情報 */}
        <div className="bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-zinc-800 border-4 border-zinc-900 rounded-2xl flex items-center justify-center shrink-0 shadow-xl overflow-hidden">
              <img 
                src={company.logo || `https://api.dicebear.com/7.x/shapes/svg?seed=${company.name}&backgroundColor=000000`} 
                alt={`${company.name} logo`} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-zinc-300">
                  {company.industry}
                </span>
                <div className="flex items-center gap-1 text-yellow-500 text-sm font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  {company.rating}
                  <span className="text-zinc-500 text-xs ml-1 font-normal">({companyReviews.length}件の口コミ)</span>
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-4">{company.name}</h1>
              
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> {company.headquarters}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> {company.employees.toLocaleString()} 名
                </div>
                <a href={company.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-purple-400 transition-colors">
                  <Globe className="w-4 h-4" /> 企業サイト <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* タブナビゲーション */}
        <div className="flex border-b border-white/10 mb-8 overflow-x-auto no-scrollbar">
          <button 
            className={`px-8 py-4 font-semibold text-sm transition-colors whitespace-nowrap relative ${activeTab === 'about' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            onClick={() => setActiveTab('about')}
          >
            企業概要
            {activeTab === 'about' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />}
          </button>
          <button 
            className={`px-8 py-4 font-semibold text-sm transition-colors whitespace-nowrap relative ${activeTab === 'jobs' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            onClick={() => setActiveTab('jobs')}
          >
            募集中の求人 ({companyJobs.length})
            {activeTab === 'jobs' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />}
          </button>
          <button 
            className={`px-8 py-4 font-semibold text-sm transition-colors whitespace-nowrap relative ${activeTab === 'reviews' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            onClick={() => setActiveTab('reviews')}
          >
            口コミ・評判 ({companyReviews.length})
            {activeTab === 'reviews' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />}
          </button>
        </div>

        {/* コンテンツエリア */}
        <div className="min-h-[400px]">
          {/* 企業概要タブ */}
          {activeTab === 'about' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <section className="bg-zinc-900/50 rounded-3xl p-8 border border-white/5">
                <h2 className="text-xl font-bold mb-4">私たちについて</h2>
                <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">
                  {company.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {company.culture.map(c => (
                    <span key={c} className="px-3 py-1 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full text-sm">
                      #{c}
                    </span>
                  ))}
                </div>
              </section>

              <section className="bg-zinc-900/50 rounded-3xl p-8 border border-white/5">
                <h2 className="text-xl font-bold mb-6">会社情報</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm">
                  <div className="flex border-b border-white/5 pb-2">
                    <span className="text-zinc-500 w-32 shrink-0">設立</span>
                    <span className="text-zinc-300">{company.established}</span>
                  </div>
                  <div className="flex border-b border-white/5 pb-2">
                    <span className="text-zinc-500 w-32 shrink-0">資本金</span>
                    <span className="text-zinc-300">{company.capital}</span>
                  </div>
                  <div className="flex border-b border-white/5 pb-2">
                    <span className="text-zinc-500 w-32 shrink-0">従業員数</span>
                    <span className="text-zinc-300">{company.employees.toLocaleString()}名</span>
                  </div>
                  <div className="flex border-b border-white/5 pb-2">
                    <span className="text-zinc-500 w-32 shrink-0">本社所在地</span>
                    <span className="text-zinc-300">{company.headquarters}</span>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* 求人タブ */}
          {activeTab === 'jobs' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              {companyJobs.length === 0 ? (
                <div className="text-center py-20 text-zinc-500 bg-zinc-900/50 rounded-3xl border border-white/5">
                  募集中の求人はありません
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {companyJobs.map(job => (
                    <Link key={job.id} href={`/jobs/${job.id}`}>
                      <div className="group p-6 rounded-2xl bg-zinc-900/80 border border-white/10 shadow-xl shadow-black/40 hover:bg-white/10 hover:border-purple-500/50 transition-all cursor-pointer h-full">
                        <div className="flex justify-between items-start mb-2">
                           <div className="flex items-center gap-3">
                             {/* 企業ロゴ */}
                             <div className="w-8 h-8 rounded-lg overflow-hidden bg-zinc-800 shrink-0 border border-white/10">
                               <img 
                                 src={company.logo || `https://api.dicebear.com/7.x/shapes/svg?seed=${company.name}&backgroundColor=000000`} 
                                 alt={`${job.company} logo`} 
                                 className="w-full h-full object-cover"
                               />
                             </div>
                             <div>
                               {job.isNew && (
                                 <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30 mb-1 inline-block">
                                   NEW
                                 </span>
                               )}
                               <span className="text-sm text-zinc-400 flex items-center gap-1">
                                 <Briefcase className="w-3 h-3" /> {job.company}
                               </span>
                             </div>
                           </div>
                         </div>
                         <h3 className="text-lg font-bold mb-3 text-white group-hover:text-purple-300 transition-colors">
                           {job.title}
                         </h3>
                         <div className="flex flex-wrap items-center gap-4 mt-4">
                           <span className="text-xs px-2.5 py-1 bg-black/40 rounded-md text-zinc-300 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-zinc-500" />
                              {job.location}
                           </span>
                           <span className="text-xs px-2.5 py-1 bg-black/40 rounded-md text-zinc-300">
                              {job.salary}
                           </span>
                         </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* 口コミタブ */}
          {activeTab === 'reviews' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
               {companyReviews.length === 0 ? (
                <div className="text-center py-20 text-zinc-500 bg-zinc-900/50 rounded-3xl border border-white/5">
                  口コミはまだありません
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {companyReviews.map(review => (
                    <div key={review.id} className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 shadow-xl shadow-black/40">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map(star => (
                              <Star key={star} className={`w-4 h-4 ${star <= review.score ? 'text-yellow-500 fill-current' : 'text-zinc-700'}`} />
                            ))}
                          </div>
                          <h3 className="font-bold text-lg">{review.title}</h3>
                        </div>
                        <div className="text-xs text-zinc-500">
                          {review.authorStatus} • {review.date}
                        </div>
                      </div>
                      <p className="text-zinc-300 text-sm leading-relaxed">
                        {review.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
