"use client";

import { Save, Building, Users, MapPin, Globe, Mail, Phone, Camera } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">企業プロフ・設定</h1>
        <p className="text-sm text-zinc-400">会社情報や採用ページに表示される内容を管理します</p>
      </div>

      <div className="bg-zinc-900 border border-white/10 rounded-2xl shadow-xl shadow-black/40 overflow-hidden text-sm">
        
        {/* プロフィール画像・バナー等 */}
        <div className="h-32 bg-gradient-to-r from-purple-900/40 to-indigo-900/40 relative">
          <button className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/50 hover:bg-black/70 text-white rounded-lg backdrop-blur text-xs font-medium flex items-center gap-2 transition-colors border border-white/10">
            <Camera className="w-3.5 h-3.5" /> カバー画像を変更
          </button>
        </div>
        
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end mb-8 -mt-10">
            <div className="w-24 h-24 rounded-xl bg-zinc-800 border-4 border-zinc-900 flex items-center justify-center relative group cursor-pointer overflow-hidden">
              <span className="text-3xl font-bold text-white">T</span>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <button className="flex items-center gap-2 px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-medium transition-colors shadow-lg shadow-purple-900/20">
              <Save className="w-4 h-4" /> 変更を保存
            </button>
          </div>

          <div className="space-y-6 max-w-2xl">
            {/* 基本情報フォーム */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400">企業名 <span className="text-rose-400">*</span></label>
                <div className="relative">
                  <Building className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" defaultValue="TechNexus Inc." className="w-full pl-9 pr-4 py-2 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400">設立年</label>
                <input type="text" defaultValue="2018年" className="w-full px-4 py-2 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400">従業員数</label>
                <div className="relative">
                  <Users className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select className="w-full pl-9 pr-4 py-2 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none">
                    <option>1-10名</option>
                    <option>11-50名</option>
                    <option selected>51-200名</option>
                    <option>201-500名</option>
                    <option>501名以上</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400">業界・ドメイン</label>
                <input type="text" defaultValue="IT・ソフトウェア開発" className="w-full px-4 py-2 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">本社所在地</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" defaultValue="東京都渋谷区〇〇 1-2-3" className="w-full pl-9 pr-4 py-2 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">企業サイト URL</label>
              <div className="relative">
                <Globe className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" defaultValue="https://technexus.example.com" className="w-full pl-9 pr-4 py-2 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors" />
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 mt-6">
              <h3 className="text-base font-bold mb-4">採用担当者アカウント情報</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400">担当者名</label>
                  <input type="text" defaultValue="採用 担当" className="w-full px-4 py-2 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400">連絡先メールアドレス</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="email" defaultValue="hr@technexus.example.com" className="w-full pl-9 pr-4 py-2 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors" />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 mt-6">
              <h3 className="text-base font-bold text-rose-400 mb-2">危険ゾーン</h3>
              <p className="text-xs text-zinc-400 mb-4">企業アカウントの停止・削除は取り消すことができません。</p>
              <button className="px-4 py-2 bg-transparent border border-rose-500/50 text-rose-400 hover:bg-rose-500/10 rounded-lg text-sm font-medium transition-colors">
                アカウントを無効化する
              </button>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
