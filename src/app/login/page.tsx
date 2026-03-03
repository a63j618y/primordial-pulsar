"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, User, Building2 } from "lucide-react";

export default function LoginPage() {
  const [role, setRole] = useState<"user" | "company">("user");

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-zinc-400 hover:text-white transition-colors z-10">
        <ArrowLeft className="w-4 h-4" /> ホームに戻る
      </Link>

      <div className="w-full max-w-md bg-zinc-950/80 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl z-10">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
            NexusHR
          </h1>
          <p className="text-sm text-zinc-400 mt-2">
            新しいキャリアの扉を開く
          </p>
        </div>

        {/* ロール選択タブ */}
        <div className="flex p-1 bg-white/5 rounded-xl mb-8">
          <button
            onClick={() => setRole("user")}
            className={`flex-1 flex justify-center items-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${role === "user" ? "bg-white text-black shadow-md" : "text-zinc-400 hover:text-white"}`}
          >
            <User className="w-4 h-4" /> 求職者
          </button>
          <button
            onClick={() => setRole("company")}
            className={`flex-1 flex justify-center items-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${role === "company" ? "bg-black text-white border border-white/20 shadow-md" : "text-zinc-400 hover:text-white"}`}
          >
            <Building2 className="w-4 h-4" /> 採用担当者
          </button>
        </div>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); console.log('Login attempt'); }}>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1.5">メールアドレス</label>
            <input 
              type="email" 
              className="w-full bg-white/5 border border-white/10 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 outline-none transition-all"
              placeholder="example@nexushr.com"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-sm font-medium text-zinc-400">パスワード</label>
              <a href="#" className="text-xs text-purple-400 hover:text-purple-300">パスワードをお忘れですか？</a>
            </div>
            <input 
              type="password" 
              className="w-full bg-white/5 border border-white/10 focus:border-purple-500 rounded-xl px-4 py-3 text-white outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl py-4 hover:opacity-90 transition-opacity active:scale-[0.98]"
          >
            {role === "user" ? "ログインして仕事を探す" : "採用ダッシュボードへ"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-sm text-zinc-400">
            アカウントをお持ちでない場合は <a href="#" className="text-white hover:underline">新規登録</a>
          </p>
        </div>
      </div>
    </div>
  );
}
