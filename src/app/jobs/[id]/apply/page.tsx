"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Building2, Briefcase, FileText, Send, Loader2 } from "lucide-react";
import { MOCK_JOBS, MOCK_COMPANIES } from "@/lib/mock-data";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function ApplyPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    message: "これまでの経験を活かし、御社の事業成長に貢献したいと考えております。詳細は添付のレジュメをご確認ください。",
  });

  // 対象求人と企業の取得
  const job = MOCK_JOBS.find(j => j.id === id) || MOCK_JOBS[0];
  const company = MOCK_COMPANIES.find(c => c.name === job.company) || MOCK_COMPANIES[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // API送信を模倣（2秒待機）
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setStep(3); // 完了画面へ
  };

  return (
    <div className="min-h-screen bg-black text-white relative flex flex-col pt-16">
      {/* 背景装飾 */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-purple-900/20 to-black pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-3xl flex-1 flex flex-col mb-20 relative z-10">
        
        {/* ナビゲーション */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors self-start mb-8"
        >
          <ArrowLeft className="w-5 h-5" /> 求人詳細へ戻る
        </button>

        {/* 応募ヘッダー情報 */}
        <div className="bg-zinc-900/80 border border-white/10 rounded-3xl shadow-xl shadow-black/40 p-6 mb-8 flex items-center gap-4">
          <div className="w-16 h-16 bg-zinc-900 rounded-xl flex items-center justify-center shrink-0 border border-white/5">
            <Building2 className="w-8 h-8 text-zinc-500" />
          </div>
          <div>
            <h1 className="text-xl font-bold mb-1 leading-tight">{job.title}</h1>
            <p className="text-zinc-400 text-sm flex items-center gap-1">
              <span className="text-purple-400 font-medium">{job.company}</span> への応募
            </p>
          </div>
        </div>

        {/* ステップナビゲーション */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-white/10 -z-10" />
          <div className="absolute left-0 top-1/2 h-0.5 bg-purple-500 -z-10 transition-all duration-500" style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }} />
          
          {[
            { num: 1, label: "情報確認" },
            { num: 2, label: "内容入力" },
            { num: 3, label: "応募完了" }
          ].map((s) => (
            <div key={s.num} className="flex flex-col items-center gap-2 bg-black px-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
                step >= s.num 
                  ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)]' 
                  : 'bg-zinc-900 text-zinc-500 border border-white/10'
              }`}>
                {step > s.num ? <CheckCircle2 className="w-5 h-5" /> : s.num}
              </div>
              <span className={`text-xs font-medium ${step >= s.num ? 'text-purple-300' : 'text-zinc-500'}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* フォームコンテンツ */}
        <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-6 md:p-10 relative overflow-hidden flex-1">
          <AnimatePresence mode="wait">
            
            {/* ステップ1: レジュメ確認 */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold mb-2">提出するプロフィールの確認</h2>
                  <p className="text-zinc-400 text-sm">マイページに登録されている以下の情報が企業へ送信されます。</p>
                </div>

                <div className="bg-black/40 border border-white/5 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 font-bold">
                        山
                      </div>
                      <div>
                        <p className="font-bold">山田 太郎</p>
                        <p className="text-xs text-zinc-500">yamada.taro@example.com</p>
                      </div>
                    </div>
                    <Link href="/profile" className="text-xs text-purple-400 hover:text-purple-300 bg-purple-500/10 px-3 py-1.5 rounded-full transition-colors">
                      編集する
                    </Link>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                       <Briefcase className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
                       <div>
                         <p className="text-sm font-medium text-zinc-300">直近の職歴</p>
                         <p className="text-xs text-zinc-500">株式会社サンプル / フロントエンドエンジニア (2020年〜現在)</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-2">
                       <FileText className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
                       <div>
                         <p className="text-sm font-medium text-zinc-300">スキル</p>
                         <div className="flex flex-wrap gap-1 mt-1">
                           {["React", "TypeScript", "Next.js", "UI/UX"].map(s => (
                             <span key={s} className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-zinc-400">{s}</span>
                           ))}
                         </div>
                       </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    onClick={() => setStep(2)}
                    className="w-full bg-white text-black font-bold text-lg py-4 rounded-xl hover:bg-zinc-200 transition-colors active:scale-95"
                  >
                    次へ進む
                  </button>
                </div>
              </motion.div>
            )}

            {/* ステップ2: 志望動機・メッセージ入力 */}
            {step === 2 && (
              <motion.form
                key="step2"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold mb-2">採用担当者へのメッセージ</h2>
                  <p className="text-zinc-400 text-sm">熱意やアピールポイントを伝えると選考通過率が上がります。</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    メッセージ（任意）
                  </label>
                  <textarea 
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all resize-none"
                    placeholder="志望動機や自己PRを自由に記入してください"
                  />
                  <p className="text-xs text-zinc-500 mt-2 text-right">
                    {formData.message.length} / 1000文字
                  </p>
                </div>

                <div className="flex gap-3 pt-6">
                  <button 
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-4 rounded-xl font-bold bg-white/5 text-white hover:bg-white/10 transition-colors"
                  >
                    戻る
                  </button>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-lg py-4 rounded-xl hover:opacity-90 transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> 送信中...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" /> 応募を完了する
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}

            {/* ステップ3: 完了 */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-6"
              >
                <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                  <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping" />
                  <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                </div>
                
                <h2 className="text-3xl font-extrabold text-white">応募が完了しました！</h2>
                <p className="text-zinc-400 leading-relaxed max-w-sm mx-auto">
                  企業へあなたのプロフィールが送信されました。書類選考のプロセスに進みます。結果はメッセージにてお知らせします。
                </p>

                <div className="pt-8 space-y-3 max-w-sm mx-auto">
                  <Link 
                    href="/dashboard"
                    className="block w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-zinc-200 transition-colors"
                  >
                    選考状況を確認する
                  </Link>
                  <Link 
                    href="/jobs"
                    className="block w-full bg-white/5 text-white font-bold py-4 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    他の求人を探す
                  </Link>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
