"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  Calendar as CalendarIcon, 
  MapPin, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle,
  Video
} from "lucide-react";
import Link from "next/link";
import { MOCK_COMPANIES, MOCK_JOBS } from "@/lib/mock-data";

export default function SchedulePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  // URLから取得したidに基づくモックデータ（ここでは簡便にjobのデータを使います）
  const job = MOCK_JOBS[Math.min(Number(id) || 0, MOCK_JOBS.length - 1)];
  const company = job?.company || "株式会社テックネクサス";
  const position = job?.title || "シニア・フロントエンドエンジニア";

  // 今月のカレンダー計算用の状態
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1)); // 2026年3月
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // カレンダーの日付生成
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const isToday = (day: number) => {
    const today = new Date(2026, 2, 3); // 疑似的に2026年3月3日を今日として扱う
    return day === today.getDate() && currentDate.getMonth() === today.getMonth() && currentDate.getFullYear() === today.getFullYear();
  };

  const isPast = (day: number) => {
    const today = new Date(2026, 2, 3);
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };

  const isSelected = (day: number) => {
    const dateStr = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();
    return selectedDates.some(d => d.toDateString() === dateStr);
  };

  const toggleDate = (day: number) => {
    if (isPast(day)) return;
    
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dateStr = date.toDateString();
    
    if (isSelected(day)) {
      setSelectedDates(prev => prev.filter(d => d.toDateString() !== dateStr));
      // 選択解除時に時間枠もクリア
      const newTimeSlots = { ...selectedTimeSlots };
      delete newTimeSlots[dateStr];
      setSelectedTimeSlots(newTimeSlots);
    } else {
      // 最大3日までの選択に制限
      if (selectedDates.length < 3) {
        setSelectedDates(prev => [...prev, date].sort((a, b) => a.getTime() - b.getTime()));
      }
    }
  };

  const toggleTimeSlot = (dateStr: string, time: string) => {
    setSelectedTimeSlots(prev => {
      const currentSlots = prev[dateStr] || [];
      if (currentSlots.includes(time)) {
        return { ...prev, [dateStr]: currentSlots.filter(t => t !== time) };
      } else {
        return { ...prev, [dateStr]: [...currentSlots, time].sort() };
      }
    });
  };

  const availableTimeSlots = ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

  const handleSubmit = () => {
    // 少なくとも1つの日時が選択されているかチェック
    const hasSelections = selectedDates.some(d => (selectedTimeSlots[d.toDateString()] || []).length > 0);
    if (!hasSelections) return;

    setIsSubmitting(true);
    
    // API通信を模した遅延
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // 完了画面の表示後ダッシュボードへ遷移
      setTimeout(() => {
        router.push("/dashboard");
      }, 3000);
    }, 1500);
  };

  const hasSelections = selectedDates.some(d => (selectedTimeSlots[d.toDateString()] || []).length > 0);

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="bg-zinc-950/80 border-b border-white/10 pt-12 pb-6 sticky top-16 z-30 backdrop-blur-md">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/dashboard" className="text-zinc-500 hover:text-white transition-colors flex items-center gap-1 text-sm mb-4 w-fit">
            <ChevronLeft className="w-4 h-4" /> ダッシュボードへ戻る
          </Link>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <CalendarIcon className="w-8 h-8 text-blue-400" />
            面接日程の調整
          </h1>
          <p className="text-zinc-400 mt-2">
             企業へ希望する面接の候補日時を提示します。第3希望まで選択してください。
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 max-w-4xl">
        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900/80 border border-white/10 rounded-2xl shadow-xl p-12 flex flex-col items-center justify-center text-center"
            >
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <h2 className="text-2xl font-bold mb-4">日程希望を送信しました</h2>
              <p className="text-zinc-400 mb-8 max-w-md">
                ご提示いただいた候補日時を企業（{company}）に共有しました。担当者からの日程確定の連絡をお待ちください。
              </p>
              <p className="text-sm text-zinc-500 animate-pulse">
                まもなくダッシュボードへ自動的に戻ります...
              </p>
            </motion.div>
          ) : (
            <motion.div 
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              
              {/* 左側：企業情報とカレンダー */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* 企業・ポジション情報 */}
                <section className="bg-zinc-900/80 border border-white/10 rounded-2xl shadow-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center shrink-0">
                      <Building2 className="w-6 h-6 text-zinc-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold mb-1">{position}</h2>
                      <p className="text-zinc-400 text-sm mb-3">{company}</p>
                      <div className="flex flex-wrap gap-3">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/20">
                          <Video className="w-3.5 h-3.5" /> 1次面接（オンライン）
                        </span>
                        <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                          <Clock className="w-3.5 h-3.5" /> 所要時間：約60分
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* カレンダーUI */}
                <section className="bg-zinc-900/80 border border-white/10 rounded-2xl shadow-xl overflow-hidden">
                  <div className="p-6 border-b border-white/10 flex justify-between items-center">
                    <h2 className="text-lg font-bold">希望日を選択（最大3日まで）</h2>
                    <div className="flex items-center gap-4">
                      <button onClick={handlePrevMonth} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                        <ChevronLeft className="w-5 h-5 text-zinc-400" />
                      </button>
                      <span className="font-bold min-w-[100px] text-center">
                        {currentDate.getFullYear()}年 {currentDate.getMonth() + 1}月
                      </span>
                      <button onClick={handleNextMonth} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                        <ChevronRight className="w-5 h-5 text-zinc-400" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      {['日', '月', '火', '水', '木', '金', '土'].map(day => (
                        <div key={day} className="text-center text-xs font-medium text-zinc-500 pb-2">
                          {day}
                        </div>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-7 gap-2">
                      {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                        <div key={`empty-${i}`} className="h-12" />
                      ))}
                      
                      {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const past = isPast(day);
                        const selected = isSelected(day);
                        const today = isToday(day);
                        const disabled = past || (!selected && selectedDates.length >= 3);
                        
                        return (
                          <button
                            key={day}
                            disabled={disabled}
                            onClick={() => toggleDate(day)}
                            className={`
                              h-12 rounded-xl flex items-center justify-center text-sm font-medium transition-all relative
                              ${past ? 'text-zinc-700 cursor-not-allowed' : ''}
                              ${!past && !selected ? 'hover:bg-white/5 text-zinc-300' : ''}
                              ${selected ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30' : ''}
                              ${!past && !selected && disabled ? 'opacity-50 cursor-not-allowed' : ''}
                              ${today && !selected ? 'border border-blue-500/50 text-blue-400' : ''}
                            `}
                          >
                            {day}
                            {selected && (
                              <span className="absolute -top-1 -right-1 w-4 h-4 bg-white text-blue-600 rounded-full text-[10px] font-bold flex items-center justify-center pb-0.5">
                                {selectedDates.findIndex(d => d.getDate() === day) + 1}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>
                
              </div>

              {/* 右側：時間帯選択・送信セクション */}
              <div className="space-y-6">
                
                <section className="bg-zinc-900/80 border border-white/10 rounded-2xl shadow-xl p-6 sticky top-48">
                  <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-400" />
                    時間帯の選択
                  </h2>
                  
                  {selectedDates.length === 0 ? (
                    <div className="text-center py-8 bg-black/30 rounded-xl border border-white/5">
                      <CalendarIcon className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
                      <p className="text-sm text-zinc-500">カレンダーからカレンダーから希望日を<br />選択してください（最大3日）</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {selectedDates.map((date, i) => {
                        const dateStr = date.toDateString();
                        const selectedForThisDate = selectedTimeSlots[dateStr] || [];
                        const formattedDate = `${date.getMonth() + 1}/${date.getDate()} (${['日', '月', '火', '水', '木', '金', '土'][date.getDay()]})`;
                        
                        return (
                          <div key={dateStr} className="space-y-3">
                            <h3 className="font-bold flex items-center justify-between text-sm">
                              <span className="flex items-center gap-2">
                                <span className="w-5 h-5 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs">
                                  {i + 1}
                                </span>
                                {formattedDate}
                              </span>
                              <span className="text-xs text-zinc-500 font-normal">
                                {selectedForThisDate.length}枠選択済み
                              </span>
                            </h3>
                            
                            <div className="grid grid-cols-3 gap-2">
                              {availableTimeSlots.map(time => {
                                const isSelectedTime = selectedForThisDate.includes(time);
                                return (
                                  <button
                                    key={time}
                                    onClick={() => toggleTimeSlot(dateStr, time)}
                                    className={`
                                      py-2 text-xs font-medium rounded-lg transition-colors border
                                      ${isSelectedTime 
                                        ? 'bg-blue-600 border-blue-500 text-white' 
                                        : 'bg-black border-white/10 text-zinc-400 hover:border-zinc-500 hover:text-white'
                                      }
                                    `}
                                  >
                                    {time}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                      
                      <div className="pt-6 border-t border-white/10 mt-6">
                        {!hasSelections && (
                          <div className="flex items-start gap-2 text-amber-500 text-xs mb-4 bg-amber-500/10 p-3 rounded-lg border border-amber-500/20">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <p>候補日を最低1枠以上選択してください。</p>
                          </div>
                        )}
                        
                        <button 
                          onClick={handleSubmit}
                          disabled={!hasSelections || isSubmitting}
                          className={`
                            w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all shadow-lg text-sm
                            ${hasSelections && !isSubmitting
                              ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/40 hover:scale-[1.02] active:scale-95'
                              : 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-white/5'
                            }
                          `}
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              送信中...
                            </>
                          ) : (
                            <>候補日時を提示する</>
                          )}
                        </button>
                        <p className="text-center text-[10px] text-zinc-500 mt-3">
                          送信後、企業からの確定連絡をお待ちください。
                        </p>
                      </div>
                    </div>
                  )}
                </section>
                
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
