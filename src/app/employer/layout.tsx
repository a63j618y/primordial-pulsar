"use client";

import { useState } from "react";
import { 
  Users, Briefcase, MessageSquare, Bell, Search, 
  Calendar, Settings, BarChart3, PanelLeftClose, PanelLeftOpen
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function EmployerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* 企業向け左サイドバー */}
      <aside 
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} shrink-0 bg-zinc-950 border-r border-white/10 transition-all duration-300 flex flex-col sticky top-0 h-[100dvh]`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10 shrink-0">
          {isSidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold">
                T
              </div>
              <span className="font-bold text-sm truncate">TechNexus Inc.</span>
            </div>
          ) : (
            <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold mx-auto shrink-0">
              T
            </div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1 text-zinc-500 hover:text-white transition-colors shrink-0"
          >
            {isSidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeftOpen className="w-5 h-5 mx-auto" />}
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto no-scrollbar">
          <NavItem href="/employer/dashboard" icon={<BarChart3 />} label="ダッシュボード" isActive={pathname === '/employer/dashboard'} isOpen={isSidebarOpen} />
          <NavItem href="/employer/candidates" icon={<Users />} label="候補者・選考管理" badge={12} isActive={pathname === '/employer/candidates'} isOpen={isSidebarOpen} />
          <NavItem href="/employer/jobs" icon={<Briefcase />} label="求人管理" isActive={pathname === '/employer/jobs'} isOpen={isSidebarOpen} />
          <NavItem href="/employer/scout" icon={<Search />} label="スカウト・タレント検索" isActive={pathname === '/employer/scout'} isOpen={isSidebarOpen} />
          <NavItem href="/employer/messages" icon={<MessageSquare />} label="メッセージ" badge={3} isActive={pathname === '/employer/messages'} isOpen={isSidebarOpen} />
          <NavItem href="/employer/calendar" icon={<Calendar />} label="面接日程・カレンダー" isActive={pathname === '/employer/calendar'} isOpen={isSidebarOpen} />
        </nav>

        <div className="p-3 border-t border-white/10 shrink-0">
          <NavItem href="/employer/settings" icon={<Settings />} label="企業設定" isActive={pathname === '/employer/settings'} isOpen={isSidebarOpen} />
        </div>
      </aside>

      {/* メインコンテンツ */}
      <main className="flex-1 min-w-0 flex flex-col h-[100dvh] overflow-hidden">
        {/* ヘッダー */}
        <header className="h-16 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-end px-8 shrink-0">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors mr-4">
              求職者画面へ戻る
            </Link>
            <button className="relative p-2 text-zinc-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-2 pl-4 border-l border-white/10">
              <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-sm font-medium">
                採
              </div>
              <span className="text-sm font-medium hidden sm:block">採用 担当者</span>
            </div>
          </div>
        </header>

        {/* ページコンテンツ（スクロール可能） */}
        <div className="flex-1 overflow-y-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}

function NavItem({ href, icon, label, badge, isActive, isOpen }: { href: string, icon: React.ReactNode, label: string, badge?: number, isActive?: boolean, isOpen: boolean }) {
  return (
    <Link 
      href={href}
      className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${isActive ? 'bg-purple-600 font-medium text-white shadow-lg shadow-purple-900/20' : 'text-zinc-400 hover:bg-white/10 hover:text-white'}`}
      title={!isOpen ? label : undefined}
    >
      <div className="flex items-center gap-3 truncate">
        <div className="shrink-0 w-5 h-5 flex items-center justify-center">
          {icon}
        </div>
        {isOpen && <span className="truncate text-sm">{label}</span>}
      </div>
      {isOpen && badge !== undefined && (
        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white text-purple-600' : 'bg-zinc-800 text-zinc-300'}`}>
          {badge}
        </span>
      )}
    </Link>
  );
}
