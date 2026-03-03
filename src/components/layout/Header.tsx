"use client";

import Link from "next/link";
import { Search, Building2, User, Menu, Settings } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-1.5 rounded-lg">
            <Search className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
            NexusHR
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          <NavLink href="/jobs" icon={<Search className="w-4 h-4" />}>求人検索</NavLink>
          <NavLink href="/companies" icon={<Building2 className="w-4 h-4" />}>企業クチコミ</NavLink>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
           {/* Navigation to Dashboard */}
          <Link href="/dashboard" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors flex items-center gap-1">
            <User className="w-4 h-4" /> マイページ
          </Link>

          <Link href="/employer/dashboard" className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1 ml-2 bg-purple-500/10 px-3 py-1.5 rounded-full border border-purple-500/20">
            <Building2 className="w-4 h-4" /> 企業ポータル
          </Link>

          <div className="w-px h-4 bg-white/20 mx-2" />
          <Link href="/login" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
            ログイン / 登録
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-zinc-400 hover:text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-zinc-950 px-4 py-4 space-y-4">
          <nav className="flex flex-col space-y-2">
            <MobileNavLink href="/jobs" icon={<Search className="w-5 h-5" />}>求人検索</MobileNavLink>
            <MobileNavLink href="/companies" icon={<Building2 className="w-5 h-5" />}>企業クチコミ</MobileNavLink>
            <MobileNavLink href="/dashboard" icon={<User className="w-5 h-5" />}>マイページ</MobileNavLink>
            <MobileNavLink href="/employer/dashboard" icon={<Building2 className="w-5 h-5 text-purple-400" />}>
              <span className="text-purple-400">企業ポータル</span>
            </MobileNavLink>

            <div className="h-px bg-white/10 my-2" />
            <MobileNavLink href="/login" icon={<User className="w-5 h-5" />}>ログイン / 登録</MobileNavLink>
          </nav>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-200"
    >
      {icon}
      {children}
    </Link>
  );
}

function MobileNavLink({ href, icon, children, badge }: { href: string; icon: React.ReactNode; children: React.ReactNode; badge?: number }) {
  return (
    <Link 
      href={href} 
      className="flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5 transition-all"
    >
      <div className="relative">
        {icon}
        {badge !== undefined && (
          <span className="absolute -top-2 -right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-xs font-bold text-white border-2 border-zinc-950">
            {badge > 9 ? '9+' : badge}
          </span>
        )}
      </div>
      {children}
    </Link>
  );
}

// スマホ用ボトムナビゲーションの追加
export function BottomNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-zinc-950/90 backdrop-blur-lg border-t border-white/10 z-50 flex items-center justify-around px-2 pb-safe">
      <BottomNavItem href="/" icon={<Search className="w-6 h-6" />} label="検索" />
      <BottomNavItem href="/companies" icon={<Building2 className="w-6 h-6" />} label="企業" />
      <BottomNavItem href="/dashboard" icon={<User className="w-6 h-6" />} label="マイページ" />
    </div>
  );
}

function BottomNavItem({ href, icon, label, badge }: { href: string; icon: React.ReactNode; label: string; badge?: number }) {
  return (
    <Link href={href} className="flex flex-col items-center justify-center w-16 h-full text-zinc-400 hover:text-purple-400 transition-colors active:scale-95">
      <div className="relative">
        {icon}
        {badge !== undefined && (
          <span className="absolute -top-2 -right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-xs font-bold text-white border-2 border-zinc-950">
            {badge > 9 ? '9+' : badge}
          </span>
        )}
      </div>
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </Link>
  );
}
