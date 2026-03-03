"use client";

import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, Users, Video } from "lucide-react";

export default function CalendarPage() {
  return (
    <div className="p-8 space-y-6 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold mb-1">面接日程・カレンダー</h1>
          <p className="text-sm text-zinc-400">候補者との面接予定を管理します</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 bg-zinc-900 border border-white/10 rounded-lg text-sm hover:bg-white/5 transition-colors">
            <ChevronLeft className="w-5 h-5 text-zinc-400" />
          </button>
          <span className="font-bold text-lg min-w-32 text-center">2026年 3月</span>
          <button className="p-2 bg-zinc-900 border border-white/10 rounded-lg text-sm hover:bg-white/5 transition-colors">
            <ChevronRight className="w-5 h-5 text-zinc-400" />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* 今日の予定リスト（サイドバー） */}
        <div className="w-full lg:w-80 shrink-0 bg-zinc-900 border border-white/10 rounded-2xl p-5 shadow-xl shadow-black/40 flex flex-col">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-indigo-400" />
            今日の予定 (2件)
          </h2>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            
            <div className="p-4 bg-black/40 border border-indigo-500/30 rounded-xl relative overflow-hidden group hover:border-indigo-500/50 transition-colors cursor-pointer">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />
              <p className="text-xs text-indigo-400 font-bold mb-1 flex items-center gap-1"><Clock className="w-3 h-3" /> 14:00 - 15:00</p>
              <h3 className="font-bold text-sm mb-1">山田 太郎さん</h3>
              <p className="text-[11px] text-zinc-400 mb-2">カジュアル面談 (オンライン)</p>
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5">
                <span className="flex items-center gap-1 text-[10px] text-zinc-500 bg-white/5 px-2 py-1 rounded">
                  <Video className="w-3 h-3" /> Zoom
                </span>
                <button className="text-[10px] text-white font-medium bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-lg transition-colors">
                  参加
                </button>
              </div>
            </div>

            <div className="p-4 bg-black/40 border border-purple-500/30 rounded-xl relative overflow-hidden group hover:border-purple-500/50 transition-colors cursor-pointer">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500" />
              <p className="text-xs text-purple-400 font-bold mb-1 flex items-center gap-1"><Clock className="w-3 h-3" /> 16:30 - 17:30</p>
              <h3 className="font-bold text-sm mb-1">鈴木 一郎さん</h3>
              <p className="text-[11px] text-zinc-400 mb-2">最終面接 (オフィス)</p>
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5">
                <span className="flex items-center gap-1 text-[10px] text-zinc-500 bg-white/5 px-2 py-1 rounded">
                  <Users className="w-3 h-3" /> 対面
                </span>
                <button className="text-[10px] text-white font-medium bg-purple-600 hover:bg-purple-700 px-3 py-1.5 rounded-lg transition-colors">
                  詳細
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* カレンダー本体モック */}
        <div className="flex-1 bg-zinc-900 border border-white/10 rounded-2xl shadow-xl shadow-black/40 overflow-hidden flex flex-col">
          <div className="grid grid-cols-7 border-b border-white/10 shrink-0">
            {['日', '月', '火', '水', '木', '金', '土'].map((day, i) => (
              <div key={day} className={`p-3 text-center text-xs font-medium border-r border-white/5 last:border-r-0 ${i === 0 ? 'text-rose-400' : i === 6 ? 'text-blue-400' : 'text-zinc-400'}`}>
                {day}
              </div>
            ))}
          </div>
          
          <div className="flex-1 grid grid-cols-7 grid-rows-5 text-sm">
            {/* カレンダーマスのダミー描画（一部のみデータあり） */}
            {Array.from({ length: 35 }).map((_, i) => {
              const day = i - 1; // 1日が月曜からの想定
              const isToday = day === 3;
              const isCurrentMonth = day > 0 && day <= 31;
              const hasEvent1 = day === 3 || day === 15;
              const hasEvent2 = day === 3 || day === 8 || day === 22;

              return (
                <div key={i} className={`min-h-[100px] border-r border-b border-white/5 last:border-r-0 relative p-1.5 hover:bg-white/5 transition-colors cursor-pointer ${isCurrentMonth ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  <div className={`w-6 h-6 flex items-center justify-center rounded-full text-xs mx-auto md:mx-0 md:ml-1 mb-1 ${isToday ? 'bg-indigo-600 text-white font-bold' : ''}`}>
                    {isCurrentMonth ? day : day <= 0 ? 28 + day : day - 31}
                  </div>
                  
                  {isCurrentMonth && (
                    <div className="space-y-1 mt-1 hidden md:block">
                      {hasEvent1 && (
                        <div className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 text-[10px] truncate border border-indigo-500/20">
                          14:00 山田(カジュ...)
                        </div>
                      )}
                      {hasEvent2 && (
                        <div className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-400 text-[10px] truncate border border-purple-500/20">
                          16:30 鈴木(最終)
                        </div>
                      )}
                    </div>
                  )}
                  {/* スマホ用ドット表示 */}
                  <div className="flex justify-center gap-0.5 mt-1 md:hidden">
                    {hasEvent1 && <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />}
                    {hasEvent2 && <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
