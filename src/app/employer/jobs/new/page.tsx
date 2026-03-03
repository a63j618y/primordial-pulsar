"use client";

import { Save, X, Briefcase, MapPin, DollarSign, FileText, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { TAG_CATEGORIES } from "@/lib/tag-categories";

export default function NewJobPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tags, setTags] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // モック用のディレイ
    setTimeout(() => {
      setIsSubmitting(false);
      router.push("/employer/jobs");
    }, 1000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <Link href="/employer/jobs" className="text-xs text-indigo-400 hover:text-indigo-300 mb-2 inline-block">
            ← 求人管理へ戻る
          </Link>
          <h1 className="text-2xl font-bold mb-1">新規求人を作成</h1>
          <p className="text-sm text-zinc-400">新しい募集ポジションの要件を入力して公開します</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/employer/jobs" className="px-5 py-2.5 bg-zinc-900 border border-white/10 hover:bg-white/5 text-white rounded-xl text-sm font-medium transition-colors">
            キャンセル
          </Link>
          <button 
            onClick={handleSubmit} 
            disabled={isSubmitting}
            className="flex items-center gap-2 px-6 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-600/50 text-white rounded-xl text-sm font-medium transition-colors shadow-lg shadow-purple-900/20"
          >
            {isSubmitting ? <span className="animate-pulse">保存中...</span> : <><Save className="w-4 h-4" /> 下書き保存</>}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-white/10 rounded-2xl shadow-xl shadow-black/40 overflow-hidden">
        <div className="p-8 space-y-8">
          
          {/* 基本情報 */}
          <section className="space-y-6">
            <h2 className="text-lg font-bold flex items-center gap-2 border-b border-white/10 pb-2">
              <Briefcase className="w-5 h-5 text-purple-400" /> 基本情報
            </h2>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">求人タイトル <span className="text-rose-400">*</span></label>
              <input 
                type="text" 
                placeholder="例: フロントエンドエンジニア (React/Next.js)" 
                className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" 
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">雇用形態 <span className="text-rose-400">*</span></label>
                <select className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none">
                  <option>正社員</option>
                  <option>契約社員</option>
                  <option>業務委託</option>
                  <option>アルバイト・パート</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">募集人数</label>
                <input 
                  type="number" 
                  placeholder="例: 2" 
                  className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" 
                />
              </div>
            </div>
          </section>

          {/* 条件・待遇 */}
          <section className="space-y-6">
            <h2 className="text-lg font-bold flex items-center gap-2 border-b border-white/10 pb-2">
              <DollarSign className="w-5 h-5 text-emerald-400" /> 条件・待遇
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">想定年収 (下限)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">¥</span>
                  <input type="number" placeholder="4000000" className="w-full pl-8 pr-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">想定年収 (上限)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">¥</span>
                  <input type="number" placeholder="8000000" className="w-full pl-8 pr-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">勤務地</label>
              <div className="relative">
                <MapPin className="w-5 h-5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" placeholder="例: 東京都渋谷区（リモートワーク可）" className="w-full pl-10 pr-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium text-zinc-300">こだわり条件</label>
              {TAG_CATEGORIES.map(category => (
                <div key={category.label} className="space-y-2">
                  <h4 className="text-xs font-semibold text-zinc-500">{category.label}</h4>
                  <div className="flex flex-wrap gap-2">
                    {category.tags.map(tag => (
                      <label key={tag} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs cursor-pointer transition-colors ${
                        tags.includes(tag) 
                          ? "bg-purple-500/20 border-purple-500/50 text-purple-300" 
                          : "bg-black border-white/10 text-zinc-400 hover:border-white/30"
                      }`}>
                        <input 
                          type="checkbox" 
                          className="hidden"
                          checked={tags.includes(tag)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setTags([...tags, tag]);
                            } else {
                              setTags(tags.filter(t => t !== tag));
                            }
                          }}
                        />
                        {tag}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 業務内容・要件 */}
          <section className="space-y-6">
            <h2 className="text-lg font-bold flex items-center gap-2 border-b border-white/10 pb-2">
              <FileText className="w-5 h-5 text-indigo-400" /> 業務内容・必須要件
            </h2>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">求めるスキル・キーワード</label>
              <input type="text" placeholder="例: React, TypeScript, AWS, アジャイル" className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" />
              <p className="text-xs text-zinc-500">カンマ区切りで入力してください</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">必須要件 <span className="text-rose-400">*</span></label>
              <textarea 
                rows={4} 
                placeholder="必須となるスキルや経験を入力してください"
                className="w-full px-4 py-3 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y leading-relaxed whitespace-pre-wrap"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">歓迎要件</label>
              <textarea 
                rows={4} 
                placeholder="歓迎するスキルや経験を入力してください"
                className="w-full px-4 py-3 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y leading-relaxed whitespace-pre-wrap"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">業務内容の詳細 <span className="text-rose-400">*</span></label>
              <textarea 
                rows={6} 
                placeholder="具体的な業務内容や開発環境、チームの雰囲気などを記入してください..."
                className="w-full px-4 py-3 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y leading-relaxed whitespace-pre-wrap"
                required
              />
            </div>
          </section>

          {/* 募集要項・働き方 */}
          <section className="space-y-6">
            <h2 className="text-lg font-bold flex items-center gap-2 border-b border-white/10 pb-2">
              <CheckCircle2 className="w-5 h-5 text-amber-400" /> 募集要項・働き方
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">勤務時間</label>
                <textarea 
                  rows={3}
                  placeholder="例: フレックスタイム制（コアタイム 11:00〜15:00）"
                  className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">休日・休暇</label>
                <textarea 
                  rows={3}
                  placeholder="例: 完全週休2日制（土・日）、祝日、年末年始休暇"
                  className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">福利厚生</label>
              <textarea 
                rows={3}
                placeholder="例: 各種社会保険完備、リモートワーク手当"
                className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y" 
              />
              <p className="text-xs text-zinc-500">各種社会保険、各種手当などの詳細</p>
            </div>
          </section>

        </div>

        {/* フッター */}
        <div className="p-6 bg-black/50 border-t border-white/10 flex justify-end gap-3">
          <button type="submit" onClick={() => {}} className="flex items-center gap-2 px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold transition-colors shadow-lg shadow-emerald-900/20">
            <CheckCircle2 className="w-5 h-5" /> 今すぐ公開する
          </button>
        </div>
      </form>
    </div>
  );
}
