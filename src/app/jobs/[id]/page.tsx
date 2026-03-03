"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Building2, MapPin, Briefcase, Clock, Users, Heart, Share2, Star, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { MOCK_JOBS, MOCK_COMPANIES, MOCK_REVIEWS } from "@/lib/mock-data";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [isSaved, setIsSaved] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  // 求人情報の取得。IDが一致しなければ最初のデータを表示
  const job = MOCK_JOBS.find(j => j.id === id) || MOCK_JOBS[0];
  // 求人企業情報の取得。見つからなければ c1(テックネクサス) を紐付ける
  const company = MOCK_COMPANIES.find(c => c.name === job.company) || MOCK_COMPANIES[0];
  const companyReviews = MOCK_REVIEWS.filter(r => r.companyId === company.id);

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      {/* ナビゲーション */}
      <div className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-xl border-b border-white/10 px-4 py-4">
        <div className="container mx-auto max-w-5xl flex items-center justify-between">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> 戻る
          </button>
          
          {/* パンくずリスト風ナビゲーション追加（PC用） */}
          <div className="hidden md:flex items-center gap-2 text-sm text-zinc-500 ml-4">
             <Link href="/" className="hover:text-white transition-colors">ホーム</Link>
             <span>/</span>
             <Link href="/jobs" className="hover:text-white transition-colors">求人検索</Link>
             <span>/</span>
             <span className="text-zinc-300 truncate max-w-[200px]">{job.title}</span>
          </div>
          <div className="flex gap-4">
            <button className="text-zinc-400 hover:text-white transition-colors" title="シェア">
              <Share2 className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsSaved(!isSaved)}
              className={`${isSaved ? 'text-rose-500' : 'text-zinc-400 hover:text-white'} transition-colors`}
              title="お気に入り"
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 pt-8 max-w-5xl flex flex-col lg:flex-row gap-8">
        {/* メインコンテンツ */}
        <div className="flex-1 space-y-8">
          
          {/* ヘッダー情報 */}
          <motion.section 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900/80 border border-white/10 rounded-3xl shadow-xl shadow-black/40 p-6 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-bl-full blur-3xl pointer-events-none" />
            
            <div className="mb-6">
              {job.isNew && (
                <span className="inline-block px-3 py-1 mb-4 rounded-full text-xs font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30">
                  NEW
                </span>
              )}
              <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">{job.title}</h1>
              
              <Link 
                href={`/companies/${company.id}`}
                className="inline-flex items-center gap-4 p-3 pr-6 rounded-2xl bg-black/40 border border-white/5 hover:border-purple-500/50 hover:bg-white/10 transition-all group"
              >
                <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center shrink-0 overflow-hidden border border-white/10">
                  <img 
                    src={company.logo || `https://api.dicebear.com/7.x/shapes/svg?seed=${company.name}&backgroundColor=000000`} 
                    alt={`${company.name} logo`} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-bold text-lg group-hover:text-white transition-colors">{job.company}</div>
                  <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold">
                    <Star className="w-3 h-3 fill-current" />
                    {company.rating}
                    <span className="text-zinc-500 ml-1 font-normal">({companyReviews.length}件の口コミ)</span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm mt-8 p-4 bg-black/40 rounded-2xl border border-white/5">
              <div className="flex items-center gap-2 text-zinc-300">
                <div className="p-2 bg-white/5 rounded-lg"><MapPin className="w-4 h-4 text-purple-400" /></div>
                <div>
                  <div className="text-xs text-zinc-500 mb-0.5">勤務地</div>
                  <div className="font-medium">{job.location}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <div className="p-2 bg-white/5 rounded-lg"><Briefcase className="w-4 h-4 text-rose-400" /></div>
                <div>
                  <div className="text-xs text-zinc-500 mb-0.5">想定年収</div>
                  <div className="font-medium text-rose-300">{job.salary}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <div className="p-2 bg-white/5 rounded-lg"><Users className="w-4 h-4 text-blue-400" /></div>
                <div>
                  <div className="text-xs text-zinc-500 mb-0.5">従業員数</div>
                  <div className="font-medium">{job.employees !== undefined ? `${job.employees.toLocaleString()} 名` : '非公開'}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <div className="p-2 bg-white/5 rounded-lg"><Clock className="w-4 h-4 text-emerald-400" /></div>
                <div>
                  <div className="text-xs text-zinc-500 mb-0.5">最寄駅より</div>
                  <div className="font-medium">{job.commuteTime !== undefined ? `徒歩 ${job.commuteTime} 分` : '-'}</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {job.tags.map(tag => (
                <span key={tag} className="px-3 py-1.5 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full text-xs font-medium">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.section>

          {/* 募集要項 */}
          <motion.section 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 md:p-10"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-purple-500" /> 募集要項
            </h2>
            
            <div className="space-y-10">
              {/* 仕事内容 */}
              <div>
                <h3 className="text-lg font-bold text-white mb-3 bg-white/5 inline-block px-4 py-2 rounded-xl border border-white/10">仕事内容</h3>
                <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap pl-2 border-l-2 border-purple-500/50">
                  {job.description}
                </p>
              </div>

              {/* 応募要件 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h3 className="text-base font-bold text-purple-300 mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" /> 必須要件
                  </h3>
                  <ul className="list-disc list-outside text-sm text-zinc-300 leading-relaxed space-y-3 ml-4">
                    {job.mustRequirements?.map((req: string, idx: number) => (
                      <li key={idx} className="pl-1">{req}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h3 className="text-base font-bold text-indigo-300 mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" /> 歓迎要件
                  </h3>
                  <ul className="list-disc list-outside text-sm text-zinc-300 leading-relaxed space-y-3 ml-4">
                    {job.welcomeRequirements?.map((req: string, idx: number) => (
                      <li key={idx} className="pl-1">{req}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 勤務条件 */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4 bg-white/5 inline-block px-4 py-2 rounded-xl border border-white/10">勤務条件・待遇</h3>
                <div className="grid grid-cols-1 gap-y-4">
                  <div className="flex flex-col md:flex-row md:items-start border-b border-white/10 pb-4">
                    <span className="text-zinc-500 font-medium w-40 shrink-0 mb-1 md:mb-0">雇用形態</span>
                    <span className="text-zinc-300">{job.employmentType || "正社員"}</span>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-start border-b border-white/10 pb-4">
                    <span className="text-zinc-500 font-medium w-40 shrink-0 mb-1 md:mb-0">試用期間</span>
                    <span className="text-zinc-300 whitespace-pre-wrap">{job.probationaryPeriod || "あり"}</span>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-start border-b border-white/10 pb-4">
                    <span className="text-zinc-500 font-medium w-40 shrink-0 mb-1 md:mb-0">勤務時間</span>
                    <span className="text-zinc-300 whitespace-pre-wrap">{job.workHours || "9:00〜18:00（実働8時間）"}</span>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-start border-b border-white/10 pb-4">
                    <span className="text-zinc-500 font-medium w-40 shrink-0 mb-1 md:mb-0">休日・休暇</span>
                    <span className="text-zinc-300 whitespace-pre-wrap">{job.holidays || "完全週休2日制（土日祝）"}</span>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-start border-b border-white/10 pb-4">
                    <span className="text-zinc-500 font-medium w-40 shrink-0 mb-1 md:mb-0">福利厚生</span>
                    <div className="flex flex-wrap gap-2 text-zinc-300">
                      {job.benefits?.map((benefit: string, idx: number) => (
                        <span key={idx} className="bg-white/10 border border-white/10 px-3 py-1 rounded-full text-xs">
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 選考プロセス */}
              {job.process && (
                <div>
                  <h3 className="text-lg font-bold text-white mb-6 bg-white/5 inline-block px-4 py-2 rounded-xl border border-white/10">選考プロセス</h3>
                  <div className="flex flex-col md:flex-row gap-4 items-center">
                    {job.process.map((step: string, idx: number) => (
                      <div key={idx} className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                        <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 rounded-xl p-4 text-center min-w-[140px] shadow-lg">
                          <div className="text-xs text-purple-400 font-bold mb-1">STEP {idx + 1}</div>
                          <div className="text-sm font-medium text-white">{step}</div>
                        </div>
                        {idx < job.process.length - 1 && (
                          <ArrowRight className="w-5 h-5 text-zinc-600 rotate-90 md:rotate-0" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
            </div>
          </motion.section>

        </div>

        {/* 右サイドバー：アクション＆企業情報 */}
        <aside className="w-full lg:w-80 shrink-0 space-y-6">
          
          {/* フローティング応募ボタン（モバイルでは画面下部固定、PCではサイドバー追従） */}
          <div className="fixed bottom-0 left-0 right-0 p-4 lg:p-0 bg-zinc-950/90 backdrop-blur-md border-t border-white/10 lg:static lg:bg-transparent lg:border-none z-50">
            <div className="container mx-auto max-w-5xl flex gap-3">
              <button 
                onClick={() => setIsApplied(true)}
                disabled={isApplied}
                className={`flex-1 flex items-center justify-center font-bold rounded-2xl py-4 transition-all active:scale-95 text-lg ${
                  isApplied 
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-white/10' 
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90 shadow-[0_0_30px_rgba(168,85,247,0.3)]'
                }`}
              >
                {isApplied ? '応募済み' : '応募する'}
              </button>
            </div>
          </div>

          <div className="bg-zinc-900/80 border border-white/10 rounded-3xl shadow-xl shadow-black/40 p-6 hidden lg:block">
             <h3 className="font-bold mb-4">企業情報</h3>
             <div className="text-sm space-y-4">
               <div>
                 <div className="text-zinc-500 text-xs mb-1">企業名</div>
                 <Link href={`/companies/${company.id}`} className="font-semibold text-white hover:text-purple-400 transition-colors">
                   {company.name}
                 </Link>
               </div>
               <div>
                 <div className="text-zinc-500 text-xs mb-1">事業内容</div>
                 <div className="text-zinc-300">
                   {company.description.substring(0, 60)}...
                 </div>
               </div>
               <div>
                 <Link href={`/companies/${company.id}`} className="text-purple-400 hover:text-purple-300 font-medium text-xs flex items-center gap-1">
                   詳細・口コミを見る <ArrowLeft className="w-3 h-3 rotate-180" />
                 </Link>
               </div>
             </div>
          </div>
        </aside>

      </main>
    </div>
  );
}
