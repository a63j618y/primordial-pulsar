"use client";

import { Save, Briefcase, MapPin, DollarSign, FileText, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { TAG_CATEGORIES } from "@/lib/tag-categories";

export default function EditJobPage() {
  const router = useRouter();
  const params = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // ダミーの初期データ
  const [formData, setFormData] = useState({
    title: "",
    type: "正社員",
    count: "",
    minSalary: "",
    maxSalary: "",
    location: "",
    skills: "",
    description: "",
    mustRequirements: "",
    welcomeRequirements: "",
    workHours: "",
    holidays: "",
    benefits: "",
    tags: [] as string[],
  });

  useEffect(() => {
    // IDに基づいてデータを取得するシミュレーション
    setTimeout(() => {
      setFormData({
        title: "シニアフロントエンドエンジニア",
        type: "正社員",
        count: "2",
        minSalary: "6000000",
        maxSalary: "10000000",
        location: "東京都渋谷区（フルリモート可）",
        skills: "React, TypeScript, Next.js, AWS",
        description: "自社開発のHRプラットフォームにおけるフロントエンド開発全般をお任せします。\n\n詳細な業務内容は面談・面接を通してお伝えいたします。",
        mustRequirements: "・React/TypeScriptを用いた3年以上の開発経験\n・パフォーマンス最適化の経験",
        welcomeRequirements: "・大規模トラフィックのBtoCサービスの運用経験\n・UI/UXデザインに対する理解",
        workHours: "フレックスタイム制（コアタイム 11:00〜15:00）",
        holidays: "完全週休2日制（土・日）、祝日、年末年始休暇",
        benefits: "各種社会保険完備、リモートワーク手当、書籍購入補助",
        tags: ["フレックス", "フルリモート", "土日祝休み"],
      });
      setIsLoading(false);
    }, 600);
  }, [params.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      router.push("/employer/jobs");
    }, 1000);
  };

  if (isLoading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <Link href="/employer/jobs" className="text-xs text-indigo-400 hover:text-indigo-300 mb-2 inline-block">
            ← 求人管理へ戻る
          </Link>
          <h1 className="text-2xl font-bold mb-1">求人情報の編集</h1>
          <p className="text-sm text-zinc-400">ID: {params.id}</p>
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
            {isSubmitting ? <span className="animate-pulse">保存中...</span> : <><Save className="w-4 h-4" /> 変更を保存</>}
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
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" 
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">雇用形態 <span className="text-rose-400">*</span></label>
                <select 
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value})}
                  className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none"
                >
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
                  value={formData.count}
                  onChange={e => setFormData({...formData, count: e.target.value})}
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
                  <input 
                    type="number" 
                    value={formData.minSalary}
                    onChange={e => setFormData({...formData, minSalary: e.target.value})}
                    className="w-full pl-8 pr-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">想定年収 (上限)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">¥</span>
                  <input 
                    type="number" 
                    value={formData.maxSalary}
                    onChange={e => setFormData({...formData, maxSalary: e.target.value})}
                    className="w-full pl-8 pr-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">勤務地</label>
              <div className="relative">
                <MapPin className="w-5 h-5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={formData.location}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                  className="w-full pl-10 pr-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" 
                />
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
                        formData.tags.includes(tag) 
                          ? "bg-purple-500/20 border-purple-500/50 text-purple-300" 
                          : "bg-black border-white/10 text-zinc-400 hover:border-white/30"
                      }`}>
                        <input 
                          type="checkbox" 
                          className="hidden"
                          checked={formData.tags.includes(tag)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({ ...formData, tags: [...formData.tags, tag] });
                            } else {
                              setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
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
              <input 
                type="text" 
                value={formData.skills}
                onChange={e => setFormData({...formData, skills: e.target.value})}
                className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors" 
              />
              <p className="text-xs text-zinc-500">カンマ区切りで入力してください</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">必須要件 <span className="text-rose-400">*</span></label>
              <textarea 
                rows={4} 
                value={formData.mustRequirements}
                onChange={e => setFormData({...formData, mustRequirements: e.target.value})}
                className="w-full px-4 py-3 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y leading-relaxed whitespace-pre-wrap"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">歓迎要件</label>
              <textarea 
                rows={4} 
                value={formData.welcomeRequirements}
                onChange={e => setFormData({...formData, welcomeRequirements: e.target.value})}
                className="w-full px-4 py-3 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y leading-relaxed whitespace-pre-wrap"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">業務内容の詳細 <span className="text-rose-400">*</span></label>
              <textarea 
                rows={6} 
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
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
                  value={formData.workHours}
                  onChange={e => setFormData({...formData, workHours: e.target.value})}
                  className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">休日・休暇</label>
                <textarea 
                  rows={3}
                  value={formData.holidays}
                  onChange={e => setFormData({...formData, holidays: e.target.value})}
                  className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">福利厚生</label>
              <textarea 
                rows={3}
                value={formData.benefits}
                onChange={e => setFormData({...formData, benefits: e.target.value})}
                className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors resize-y" 
              />
              <p className="text-xs text-zinc-500">各種社会保険、各種手当などの詳細</p>
            </div>
          </section>

        </div>

        {/* フッター */}
        <div className="p-6 bg-black/50 border-t border-white/10 flex justify-end gap-3">
          <button type="button" className="flex items-center gap-2 px-6 py-3 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 rounded-xl text-sm font-bold transition-colors border border-emerald-500/30">
            プレビューを確認
          </button>
          <button type="submit" className="flex items-center gap-2 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-colors shadow-lg shadow-indigo-900/20">
            <CheckCircle2 className="w-5 h-5" /> 公開状態を更新
          </button>
        </div>
      </form>
    </div>
  );
}
