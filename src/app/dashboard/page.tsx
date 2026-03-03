"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Briefcase, MessageSquare, Star, Clock, CheckCircle2, XCircle, Bell, Building2, TrendingUp, Sparkles, ChevronLeft, ChevronRight, Filter, Settings, Lock, Palette, Calendar, Heart, MapPin, Send, Paperclip, MoreVertical, Search } from "lucide-react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';

import { MOCK_COMPANIES, MOCK_JOBS } from "@/lib/mock-data";

// 50件の応募データを生成する関数
function generateApplications() {
  const apps = [];
  
  // シード付きの確定的（Deterministic）な乱数生成ヘルパー
  let seed = 42;
  const random = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };
  const randomInt = (min: number, max: number) => Math.floor(random() * (max - min + 1)) + min;

  // 1件分のデータを生成する内部関数
  const createMockApp = (id: number, company: string, position: string, dateStr: string, forceStepIdx?: number, forceIsRejected?: boolean, forceInterviewCount?: number) => {
    const interviewCount = forceInterviewCount ?? randomInt(1, 3);
    const steps = ["書類選考"];
    for (let j = 1; j < interviewCount; j++) {
      steps.push(`${j}次面接`);
    }
    steps.push("最終面接");
    steps.push("内定");
    const totalSteps = steps.length;
    
    const isRejected = forceIsRejected ?? (randomInt(0, 100) > 80);
    
    let currentStepIdx = 0;
    if (forceStepIdx !== undefined) {
      currentStepIdx = forceStepIdx;
    } else if (isRejected) {
      currentStepIdx = randomInt(0, totalSteps - 2); 
    } else {
      const r = randomInt(0, 100);
      if (r > 90) currentStepIdx = totalSteps - 1; // 内定
      else if (r > 70) currentStepIdx = totalSteps - 2; // 最終面接
      else if (r > 40) currentStepIdx = Math.min(1, totalSteps - 2); // 途中面接
      else currentStepIdx = 0; // 書類選考
    }
    
    const currentStepName = steps[currentStepIdx];
    
    let statusName = "";
    let color = ""; let bg = ""; let border = "";
    
    if (isRejected) {
      statusName = "お見送り";
      color = "text-zinc-400"; bg = "bg-zinc-400/10"; border = "border-zinc-400/20";
    } else if (currentStepIdx === 0) {
      statusName = "書類選考中";
      color = "text-amber-400"; bg = "bg-amber-400/10"; border = "border-amber-400/20";
    } else if (currentStepIdx === totalSteps - 1) {
      statusName = "内定";
      color = "text-emerald-400"; bg = "bg-emerald-400/10"; border = "border-emerald-400/20";
    } else {
      statusName = `${currentStepName} 調整中`;
      if (currentStepName === "最終面接") {
        color = "text-purple-400"; bg = "bg-purple-400/10"; border = "border-purple-400/20";
      } else {
        color = "text-blue-400"; bg = "bg-blue-400/10"; border = "border-blue-400/20";
      }
    }
    
    return {
      id, company, position, date: dateStr,
      status: statusName,
      currentStep: currentStepIdx + 1,
      totalSteps,
      steps,
      statusColor: color,
      bgColor: bg,
      border
    };
  };

  // 最新の3件は以前の固定データに近いものを設定
  apps.push(createMockApp(1, "株式会社テックネクサス", "シニア・フロントエンドエンジニア", "2026-03-01", 0, false, 2)); // 書類選考中
  apps.push(createMockApp(2, "Global Innovations Inc.", "UI/UXデザイナー", "2026-02-25", 1, false, 2)); // 1次面接調整中
  apps.push(createMockApp(3, "Creative Studio Alpha", "プロダクトマネージャー", "2026-02-15", 3, false, 2)); // 内定

  // 残り47件の自動生成
  for (let i = 4; i <= 50; i++) {
    const job = MOCK_JOBS[randomInt(0, MOCK_JOBS.length - 1)];
    const d = new Date(2025, randomInt(9, 11) + randomInt(0, 3), randomInt(1, 28));
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    apps.push(createMockApp(i, job.company, job.title, dateStr));
  }

  // 日付の降順でソート
  apps.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return apps;
}

// ==========================================
// お気に入りタブ コンポーネント
// ==========================================
function FavoritesTab() {
  const favoriteJobs = MOCK_JOBS.filter((_, index) => index % 3 === 0);

  return (
    <motion.div
      key="favorites"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
          お気に入り求人
        </h2>
        <p className="text-sm text-zinc-400 mt-2">保存した求人は {favoriteJobs.length} 件あります。</p>
      </div>

      {favoriteJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {favoriteJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
              className="group p-5 rounded-2xl bg-zinc-900/80 border border-white/10 shadow-xl hover:border-rose-500/50 transition-all relative overflow-hidden flex flex-col h-full"
            >
              <div className="absolute top-4 right-4 text-rose-500 cursor-pointer hover:scale-110 transition-transform">
                <Heart className="w-5 h-5 fill-rose-500" />
              </div>
              <div className="mb-2 pr-10 flex gap-3 items-start">
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 shrink-0 border border-white/10 mt-1">
                   <img 
                     src={MOCK_COMPANIES.find(c => c.name === job.company)?.logo || `https://api.dicebear.com/7.x/shapes/svg?seed=${job.company}&backgroundColor=000000`} 
                     alt={`${job.company} logo`} 
                     className="w-full h-full object-cover"
                   />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Link 
                      href={`/companies/${MOCK_COMPANIES.find(c => c.name === job.company)?.id || 1}`}
                      className="text-xs flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Briefcase className="w-3.5 h-3.5" /> {job.company}
                    </Link>
                  </div>
                  <Link href={`/jobs/${job.id}`} className="block text-lg font-bold text-white group-hover:text-rose-300 transition-colors leading-tight">
                    {job.title}
                  </Link>
                </div>
              </div>
              <p className="text-xs text-zinc-400 mb-4 line-clamp-3 flex-1 mt-1">
                {job.description}
              </p>
              <div className="mt-auto pt-3 border-t border-white/5 flex flex-wrap gap-2 text-[11px]">
                <span className="px-2 py-1 bg-white/5 rounded text-zinc-300 flex items-center gap-1">
                   <MapPin className="w-3 h-3 text-zinc-500" /> {job.location}
                </span>
                <span className="px-2 py-1 bg-white/5 rounded text-zinc-300">
                   {job.salary}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
          <Heart className="w-12 h-12 mx-auto mb-4 text-zinc-600" />
          <p className="text-zinc-400">お気に入りに登録された求人はまだありません。</p>
        </div>
      )}
    </motion.div>
  );
}

// ==========================================
// メッセージタブ コンポーネント
// ==========================================
let msgSeed = 42;
const msgRandom = () => {
  const x = Math.sin(msgSeed++) * 10000;
  return x - Math.floor(x);
};
const msgRandomInt = (min: number, max: number) => Math.floor(msgRandom() * (max - min + 1)) + min;

function MessagesTab() {
  const [message, setMessage] = useState("");
  const [activeContactId, setActiveContactId] = useState<number | string>(1);

  const contacts = useMemo(() => {
    const generatedContacts = [];
    const now = Date.now();
    const DAY_MS = 24 * 60 * 60 * 1000;
    
    const scoutCompany1 = MOCK_COMPANIES[msgRandomInt(0, 20)];
    const scoutCompany2 = MOCK_COMPANIES[msgRandomInt(20, 50)];
    
    generatedContacts.push({ 
      id: "s1", name: `${scoutCompany1.name} 採用担当`, company: "特別スカウト", 
      unread: 1, time: "11:00", lastMsg: "【プレジデント直轄】ポジション急募のお知らせ", 
      isScout: true, originalCompany: scoutCompany1,
      timestamp: now - msgRandomInt(1000 * 60 * 30, 1000 * 60 * 120)
    });
    
    generatedContacts.push({ 
      id: 1, name: "佐藤 人事担当", company: MOCK_COMPANIES[0].name, 
      unread: 1, time: "10:30", lastMsg: "次回面接の日程について...", 
      isScout: false, originalCompany: MOCK_COMPANIES[0],
      timestamp: now - msgRandomInt(1000 * 60 * 10, 1000 * 60 * 60)
    });

    generatedContacts.push({ 
      id: "s2", name: `${scoutCompany2.name} リクルーター`, company: "スカウト", 
      unread: 0, time: "昨日", lastMsg: "弊社の新規事業に参画しませんか？", 
      isScout: true, originalCompany: scoutCompany2,
      timestamp: now - DAY_MS - msgRandomInt(0, DAY_MS / 2)
    });

    for (let i = 2; i <= 20; i++) {
        const comp = MOCK_COMPANIES[i + 5];
        if(!comp) break;
        const isUnread = msgRandomInt(0, 10) > 8; 
        const daysAgo = isUnread ? 0 : msgRandomInt(1, 5);
        let timeStr = daysAgo === 0 ? "今日" : daysAgo === 1 ? "昨日" : `${daysAgo}日前`;

        generatedContacts.push({
            id: i,
            name: `${["鈴木", "田中", "高橋", "伊藤", "渡辺"][msgRandomInt(0, 4)]} ${["人事担当", "エンジニアリングマネージャー", "採用担当", "CEO"][msgRandomInt(0, 3)]}`,
            company: comp.name,
            unread: isUnread ? 1 : 0,
            time: timeStr,
            lastMsg: isUnread ? "カジュアル面談のお誘い" : "ご応募ありがとうございました。",
            isScout: false,
            originalCompany: comp,
            timestamp: now - (daysAgo * DAY_MS) - msgRandomInt(0, DAY_MS - 1000)
        });
    }

    return generatedContacts.sort((a, b) => b.timestamp - a.timestamp);
  }, []);

  const activeContact = contacts.find(c => c.id === activeContactId) || contacts[0];

  const chatHistory = useMemo(() => {
    if (activeContact.isScout) {
      return [
        { id: 1, sender: "other", text: `${activeContact.originalCompany.name}の${activeContact.name.split(' ')[0]}と申します。`, time: "昨日 14:00" },
        { id: 2, sender: "other", text: `山田様のご経歴を拝見し、ぜひ弊社の${activeContact.originalCompany.industry}事業にてご活躍いただきたくご連絡いたしました。`, time: "昨日 14:01" },
        { id: 3, sender: "other", text: activeContact.lastMsg, time: activeContact.time === "今日" ? "10:00" : "昨日 14:05" },
      ];
    } else {
      return [
        { id: 1, sender: "other", text: `山田様、初めまして。${activeContact.company}の${activeContact.name.split(' ')[0]}と申します。`, time: "10:00" },
        { id: 2, sender: "other", text: "先日は弊社にご応募いただきありがとうございました。書類選考を通過しましたので、ぜひ一度面接でお話できればと存じます。", time: "10:01" },
        { id: 3, sender: "me", text: "ご連絡ありがとうございます！山田です。面接の機会をいただけて大変嬉しく思います。", time: "10:15", read: true },
        { id: 4, sender: "other", text: activeContact.lastMsg, time: activeContact.time === "今日" || activeContact.time.includes(":") ? activeContact.time : "10:30" },
      ];
    }
  }, [activeContact]);

  return (
    <motion.div
      key="messages"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="h-[600px] flex flex-col md:flex-row gap-6"
    >
      {/* 左側：連絡先リスト */}
      <div className="w-full md:w-80 h-full flex flex-col bg-zinc-950/80 border border-white/10 rounded-2xl overflow-hidden shrink-0">
        <div className="p-4 border-b border-white/10">
          <div className="relative">
            <input 
              type="text" 
              placeholder="名前や会社名で検索" 
              className="w-full bg-white/5 border border-transparent focus:border-purple-500 rounded-lg py-2 pl-10 pr-4 text-sm outline-none transition-all"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2">
          {contacts.map(contact => (
             <div 
               key={contact.id} 
               onClick={() => setActiveContactId(contact.id)}
               className={`flex items-start gap-4 p-3 rounded-xl cursor-pointer transition-all ${contact.id === activeContactId ? 'bg-white/10 border border-white/5' : 'hover:bg-white/5 border border-transparent'}`}
             >
               <div className="relative shrink-0">
                 <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center">
                   <User className="w-5 h-5 text-zinc-400" />
                 </div>
                 {contact.id === activeContactId && (
                   <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-zinc-950 rounded-full" />
                 )}
               </div>
               <div className="flex-1 min-w-0">
                 <div className="flex justify-between items-baseline mb-1">
                   <h3 className="font-bold text-sm truncate flex items-center gap-1">
                     {contact.isScout && <span className="text-[10px] bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-1.5 py-0.5 rounded font-bold shrink-0">スカウト</span>}
                     {contact.name}
                   </h3>
                   <span className="text-[10px] text-zinc-500">{contact.time}</span>
                 </div>
                 <p className={`text-[11px] mb-1 truncate ${contact.isScout ? 'text-purple-400' : 'text-indigo-400'}`}>
                   {contact.company}
                 </p>
                 <div className="flex justify-between items-center">
                   <p className="text-xs text-zinc-400 truncate pr-2">{contact.lastMsg}</p>
                   {contact.unread > 0 && (
                     <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                       {contact.unread}
                     </span>
                   )}
                 </div>
               </div>
             </div>
          ))}
        </div>
      </div>

      {/* 右側：チャット画面 */}
      <div className="flex-1 h-full flex flex-col bg-zinc-950/80 border border-white/10 rounded-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="p-4 border-b border-white/10 flex justify-between items-center z-10 bg-zinc-950/80 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-zinc-400" />
            </div>
            <div>
              <h2 className="font-bold text-sm">{activeContact.name}</h2>
              <p className="text-[11px] flex items-center gap-2">
                <span className={activeContact.isScout ? "text-purple-400 font-bold" : "text-indigo-400"}>{activeContact.company}</span>
              </p>
            </div>
          </div>
          <button className="text-zinc-500 hover:text-white p-2">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 z-10">
          {chatHistory.map(msg => (
            <motion.div 
              key={msg.id} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${msg.sender === "me" ? "items-end" : "items-start"}`}
            >
              <div 
                className={`max-w-[85%] md:max-w-[75%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === "me" 
                    ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-tr-sm" 
                    : "bg-white/10 text-zinc-200 border border-white/5 rounded-tl-sm"
                }`}
              >
                {msg.text}
              </div>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-[10px] text-zinc-500">{msg.time}</span>
                {msg.sender === "me" && msg.read && (
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-4 border-t border-white/10 bg-zinc-950/80 backdrop-blur-sm z-10">
          <div className="flex items-end gap-3 p-1.5 bg-zinc-900/80 border border-white/10 rounded-xl shadow-xl focus-within:border-purple-500/50 transition-colors">
            <button className="p-2.5 text-zinc-500 hover:text-white transition-colors">
              <Paperclip className="w-4 h-4" />
            </button>
            <textarea 
              rows={1}
              placeholder="メッセージを入力..."
              className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-600 outline-none resize-none py-2.5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button 
              className={`p-2.5 rounded-lg transition-all ${
                message.trim() ? "bg-purple-600 text-white shadow-lg shadow-purple-900/50" : "bg-white/5 text-zinc-600 cursor-not-allowed"
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
// ==========================================

export default function DashboardPage() {
  const applications = generateApplications();
  const [activeTab, setActiveTab] = useState<"dashboard" | "messages" | "favorites" | "settings">("dashboard");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState("new"); // new, old, step_desc, step_asc
  const itemsPerPage = 8;
  
  // URLクエリから初期タブを読み込むためのエフェクト
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    if (tab === 'messages' || tab === 'favorites' || tab === 'settings' || tab === 'dashboard') {
      setActiveTab(tab);
    }
  }, []);

  // 週別のステータスデータ集計
  let minTime = Infinity;
  let maxTime = -Infinity;
  applications.forEach(a => {
    const t = new Date(a.date).getTime();
    if (t < minTime) minTime = t;
    if (t > maxTime) maxTime = t;
  });
  if (minTime === Infinity) minTime = new Date().getTime();
  if (maxTime === -Infinity) maxTime = new Date().getTime();

  const getMonday = (d: Date) => {
    const date = new Date(d);
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(date.setDate(diff));
  };

  const trendsMap: Record<string, any> = {};
  const currentMonday = getMonday(new Date(minTime));
  const lastMonday = getMonday(new Date(maxTime));

  while (currentMonday.getTime() <= lastMonday.getTime()) {
    const weekStr = `${currentMonday.getMonth() + 1}/${currentMonday.getDate()}週`;
    trendsMap[weekStr] = { name: weekStr, '書類選考中': 0, '面接中': 0, '最終面接': 0, '内定': 0, 'お見送り': 0 };
    currentMonday.setDate(currentMonday.getDate() + 7);
  }

  applications.forEach(app => {
    const monday = getMonday(new Date(app.date));
    const weekStr = `${monday.getMonth() + 1}/${monday.getDate()}週`;
    if (trendsMap[weekStr]) {
      let cat = app.status;
      if (cat.includes("最終面接")) cat = "最終面接";
      else if (cat.includes("面接")) cat = "面接中";
      
      if (trendsMap[weekStr][cat] !== undefined) {
        trendsMap[weekStr][cat]++;
      }
    }
  });

  const applicationTrends = Object.values(trendsMap);

  // 選考状況リストの並び替え・ページネーション処理
  const sortedAndPaginatedApps = useMemo(() => {
    let sorted = [...applications];
    
    // ソート処理
    if (sortOption === "new") {
      sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (sortOption === "old") {
      sorted.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    } else if (sortOption === "step_desc") {
      sorted.sort((a, b) => b.currentStep - a.currentStep || new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (sortOption === "step_asc") {
      sorted.sort((a, b) => a.currentStep - b.currentStep || new Date(b.date).getTime() - new Date(a.date).getTime());
    }
    
    const maxPage = Math.ceil(sorted.length / itemsPerPage);
    const validCurrentPage = Math.min(currentPage, maxPage > 0 ? maxPage : 1);
    
    // ページネーション処理
    const startIndex = (validCurrentPage - 1) * itemsPerPage;
    const paginated = sorted.slice(startIndex, startIndex + itemsPerPage);
    
    return {
      paginatedApps: paginated,
      totalPages: maxPage,
      totalCount: sorted.length
    };
  }, [applications, sortOption, currentPage]);

  const { paginatedApps, totalPages, totalCount } = sortedAndPaginatedApps;

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      
      {/* ダッシュボードヘッダー */}
      <div className="bg-zinc-950/80 border-b border-white/10 pt-12 pb-0 sticky top-16 z-30 backdrop-blur-md">
        <div className="container mx-auto px-4 max-w-6xl flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">マイページ</h1>
            <p className="text-zinc-400">山田 太郎 さん、こんにちは。</p>
          </div>
          <div className="flex gap-3 items-center">
             <button className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors relative">
               <Bell className="w-5 h-5" />
               <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-zinc-950"></span>
             </button>
             <Link href="/profile" className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center font-bold text-lg hover:opacity-80 transition-opacity">
               山
             </Link>
          </div>
        </div>
        {/* タブナビゲーション */}
        <div className="container mx-auto px-4 max-w-6xl flex gap-6 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={`pb-4 font-medium transition-colors relative flex items-center gap-2 ${activeTab === 'dashboard' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Briefcase className="w-4 h-4" /> 選考・ダッシュボード
            {activeTab === 'dashboard' && <motion.div layoutId="dashboard-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" />}
          </button>
          <button 
            onClick={() => setActiveTab("messages")}
            className={`pb-4 font-medium transition-colors relative flex items-center gap-2 ${activeTab === 'messages' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <MessageSquare className="w-4 h-4" /> メッセージ
            {activeTab === 'messages' && <motion.div layoutId="dashboard-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" />}
            <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-1">2</span>
          </button>
          <button 
            onClick={() => setActiveTab("favorites")}
            className={`pb-4 font-medium transition-colors relative flex items-center gap-2 ${activeTab === 'favorites' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Heart className="w-4 h-4" /> お気に入り
            {activeTab === 'favorites' && <motion.div layoutId="dashboard-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" />}
          </button>
          <button 
            onClick={() => setActiveTab("settings")}
            className={`pb-4 font-medium transition-colors relative flex items-center gap-2 ${activeTab === 'settings' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Settings className="w-4 h-4" /> アカウント・設定
            {activeTab === 'settings' && <motion.div layoutId="dashboard-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" />}
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 max-w-6xl">
        
        {/* メインコンテンツ切り替え */}
        {activeTab === "dashboard" && (
        <motion.div 
          key="dashboard"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="space-y-8"
        >

          {/* グラフ・インサイト表示 */}
          <section>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              選考インサイト（週別の推移とステータス）
            </h2>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900/80 border border-white/10 shadow-xl shadow-black/40 rounded-2xl p-6 h-[400px] flex flex-col mb-8"
            >
              <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={applicationTrends}
                    margin={{ top: 20, right: 30, left: -20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', fontSize: '13px' }}
                      itemStyle={{ color: '#fff' }}
                      cursor={{ fill: '#ffffff05' }}
                    />
                    <Legend 
                      verticalAlign="top" 
                      height={36}
                      iconType="circle"
                      wrapperStyle={{ fontSize: '13px', color: '#a1a1aa' }}
                    />
                    <Bar dataKey="書類選考中" stackId="a" fill="#f59e0b" />
                    <Bar dataKey="面接中" stackId="a" fill="#60a5fa" />
                    <Bar dataKey="最終面接" stackId="a" fill="#c084fc" />
                    <Bar dataKey="内定" stackId="a" fill="#34d399" />
                    <Bar dataKey="お見送り" stackId="a" fill="#9ca3af" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </section>
          
          {/* 選考ステータスカンバン（リストビュー） */}
          <section>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 border-b border-white/10 pb-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-400" />
                選考状況ダッシュボード
              </h2>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Filter className="w-4 h-4 text-zinc-400" />
                <select 
                  value={sortOption}
                  onChange={(e) => {
                    setSortOption(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="bg-black/50 border border-white/20 text-sm rounded-lg px-3 py-2 text-white outline-none focus:border-purple-500 transition-colors cursor-pointer appearance-none w-full sm:w-auto"
                >
                  <option value="new">応募日が新しい順</option>
                  <option value="old">応募日が古い順</option>
                  <option value="step_desc">選考が進んでいる順</option>
                  <option value="step_asc">選考が浅い順</option>
                </select>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
              <p className="text-sm text-zinc-400">{totalCount}件の応募履歴</p>
              
              {/* 上部ページネーション */}
              {totalPages > 1 && (
                <div className="flex justify-end items-center gap-2">
                  <span className="text-sm text-zinc-500 mr-2">{currentPage} / {totalPages} ページ</span>
                  <button 
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            
            <div className="space-y-4">
              {paginatedApps.map((app, index) => (
                <motion.div 
                  key={app.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-zinc-900/80 border border-white/10 shadow-md rounded-xl p-4 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 hover:bg-white/5 transition-colors group"
                >
                  {/* 左側：企業情報と応募情報 */}
                  <div className="flex items-start gap-3 w-full lg:w-1/3 shrink-0">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 shrink-0 border border-white/10 mt-1">
                      <img 
                        src={MOCK_COMPANIES.find(c => c.name === app.company)?.logo || `https://api.dicebear.com/7.x/shapes/svg?seed=${app.company}&backgroundColor=000000`} 
                        alt={`${app.company} logo`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <Link href={`/jobs/${app.id}`} className="text-base font-bold text-white leading-tight mb-1 hover:text-indigo-300 truncate block">
                        {app.position}
                      </Link>
                      <p className="text-xs text-zinc-400 truncate mb-1">{app.company}</p>
                      <span className="text-[10px] text-zinc-500 block">応募日: {app.date}</span>
                    </div>
                  </div>
                  
                  {/* 中央：ステータスとプログレス */}
                  <div className="w-full lg:w-1/3 flex flex-col justify-center">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${app.bgColor} ${app.statusColor} ${app.border} border`}>
                        {app.status}
                      </span>
                      <span className="text-[10px] text-zinc-500">Step {app.currentStep} / {app.totalSteps}</span>
                    </div>
                    
                    <div className="relative h-1.5 w-full bg-black/50 rounded-full overflow-hidden">
                      <motion.div 
                        className={`absolute top-0 left-0 h-full rounded-full ${app.currentStep === app.totalSteps ? 'bg-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-purple-500'}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(app.currentStep / app.totalSteps) * 100}%` }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.2, ease: "easeOut" }}
                      />
                    </div>
                    <div className="flex justify-between mt-1 px-0.5">
                        {app.steps.map((stepName: string, i: number) => (
                          <span key={i} className={`text-[9px] ${i < app.currentStep ? 'text-zinc-400' : 'text-zinc-600'}`}>{stepName}</span>
                        ))}
                    </div>
                  </div>

                  {/* 右側：アクションボタン群 */}
                  <div className="w-full lg:w-1/3 flex flex-wrap lg:justify-end items-center gap-2 shrink-0 ml-auto">
                    {app.status !== "お見送り" ? (
                      <>
                        {app.status.includes("面接") && app.status.includes("調整中") && !app.status.includes("最終") && (
                          <Link href={`/schedule/${app.id}`} className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors">
                            <Calendar className="w-3 h-3" /> 日程調整
                          </Link>
                        )}
                        {app.status.includes("最終面接") && app.status.includes("調整中") && (
                          <Link href={`/schedule/${app.id}`} className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors">
                            <Calendar className="w-3 h-3" /> 最終面接調整
                          </Link>
                        )}
                        {app.status === "内定" && (
                          <button className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors">
                            <CheckCircle2 className="w-3 h-3" /> 内定承諾
                          </button>
                        )}
                        {app.status === "書類選考中" && (
                          <button className="flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors border border-zinc-700">
                            <MessageSquare className="w-3 h-3" /> メッセージ
                          </button>
                        )}
                        <button className="flex items-center gap-1.5 bg-zinc-800 hover:bg-rose-900/50 hover:text-rose-400 text-zinc-400 text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors border border-zinc-700 hover:border-rose-500/30">
                          <XCircle className="w-3 h-3" /> 辞退
                        </button>
                      </>
                    ) : (
                      <div className="hidden lg:block flex-1" /> /* 空白を埋めるためのスペーサー */
                    )}
                    <Link 
                      href={`/jobs/${app.id}`} 
                      className="flex items-center justify-center p-1.5 rounded-lg bg-zinc-800/50 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors border border-white/5 shrink-0"
                      title="詳細を見る"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* ページネーション */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    // シンプルなページネーション表示（常に最大5ページ表示）
                    let pageNum = i + 1;
                    if (totalPages > 5) {
                      if (currentPage > 3) {
                        pageNum = currentPage - 2 + i;
                        if (pageNum > totalPages) pageNum = totalPages - (4 - i);
                      }
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                          currentPage === pageNum 
                            ? 'bg-purple-600 text-white' 
                            : 'bg-transparent hover:bg-white/10 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </section>

        </motion.div>
        )}

        {activeTab === "messages" && <MessagesTab />}

        {activeTab === "favorites" && <FavoritesTab />}

        {activeTab === "settings" && (
        <motion.div
          key="settings"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
        >
          {/* サイドナビ */}
          <aside className="space-y-2">
            <Link href="/profile" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm text-zinc-400 hover:text-white hover:bg-white/5">
              <User className="w-5 h-5"/>
              履歴書（プロフィール編集）
            </Link>
            <Link href="/profile" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm text-zinc-400 hover:text-white hover:bg-white/5">
              <Briefcase className="w-5 h-5"/>
              職務経歴書
            </Link>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm text-zinc-400 hover:text-white hover:bg-white/5">
              <Bell className="w-5 h-5"/>
              通知設定
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm text-zinc-400 hover:text-white hover:bg-white/5">
              <Lock className="w-5 h-5"/>
              プライバシー・セキュリティ
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm text-zinc-400 hover:text-white hover:bg-white/5">
              <Palette className="w-5 h-5"/>
              テーマと表示
            </button>
          </aside>

          {/* メイン設定エリア */}
          <div className="md:col-span-3 space-y-8">
            <section className="bg-zinc-900/80 border border-white/10 rounded-2xl shadow-xl shadow-black/40 p-6">
              <h2 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">プロフィール設定</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">表示名</label>
                  <input 
                    type="text" 
                    defaultValue="山田 太郎"
                    className="w-full bg-black border border-white/10 focus:border-purple-500 rounded-lg py-2.5 px-4 text-white outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">メールアドレス</label>
                  <input 
                    type="email" 
                    defaultValue="taro.yamada@example.com"
                    className="w-full bg-black border border-white/10 focus:border-purple-500 rounded-lg py-2.5 px-4 text-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">職務要約 (スカウト用)</label>
                  <textarea 
                    rows={4}
                    defaultValue="フロントエンドエンジニアとして5年の経験があり、React/Next.jsを中心としたモダンWebフロントエンド開発を得意としています。"
                    className="w-full bg-black border border-white/10 focus:border-purple-500 rounded-lg py-3 px-4 text-white outline-none resize-none transition-colors"
                  />
                  <p className="text-xs text-zinc-500 mt-2">※ より詳細な職歴や希望条件は<Link href="/profile" className="text-indigo-400 hover:underline">マイプロフィール画面</Link>から編集してください。</p>
                </div>

                <div className="pt-4">
                  <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                    変更を保存
                  </button>
                </div>
              </div>
            </section>

            <section className="bg-zinc-900/80 border border-white/10 rounded-2xl shadow-xl shadow-black/40 p-6">
               <h2 className="text-xl font-bold mb-6 border-b border-white/10 pb-4 text-rose-400">危険な操作</h2>
               <p className="text-zinc-400 text-sm mb-4">アカウントを削除すると、すべてのデータや応募履歴、スカウトメッセージが完全に削除され、元に戻すことはできません。</p>
               <button className="border border-rose-500/50 text-rose-400 hover:bg-rose-500 hover:text-white font-medium py-2 px-6 rounded-lg transition-colors">
                 アカウントを削除する
               </button>
            </section>
          </div>
        </motion.div>
        )}
      </div>
    </div>
  );
}
