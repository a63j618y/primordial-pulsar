"use client";

import { useState } from "react";
import { User, Mail, Phone, MapPin, Briefcase, GraduationCap, Award, FileText, Camera, Plus, Trash2, Save } from "lucide-react";
import { motion } from "framer-motion";

// 仮のプロフィールデータ
const INITIAL_PROFILE = {
  name: "山田 太郎",
  nameKana: "ヤマダ タロウ",
  email: "taro.yamada@example.com",
  phone: "090-1234-5678",
  location: "東京都 渋谷区",
  birthYear: 1990,
  birthMonth: 5,
  birthDay: 15,
  gender: "男性",
  summary: "Webエンジニアとして5年の経験があります。React, Node.jsを用いたフロントエンドおよびバックエンド開発が得意です。直近ではSaaSプロダクトの大規模リファクタリングを主導し、パフォーマンス改善に貢献しました。\n今後はテックリードとして組織全体の技術力向上に携わりたいと考えています。",
  experiences: [
    {
      id: "1",
      company: "株式会社テックフロント",
      role: "フロントエンドエンジニア",
      startDate: "2020-04",
      endDate: "現在",
      description: "・React/Next.jsを用いた自社SaaSのUI開発\n・デザインシステム構築のリード\n・ジュニアメンバーのメンター"
    },
    {
      id: "2",
      company: "システムクリエイト株式会社",
      role: "システムエンジニア",
      startDate: "2018-04",
      endDate: "2020-03",
      description: "・受託開発におけるJava/Spring Bootを用いたバックエンド開発\n・詳細設計〜テスト工程までの担当"
    }
  ],
  education: [
    {
      id: "e1",
      school: "東西大学",
      faculty: "情報学部 情報工学科",
      gradYear: "2018",
      gradMonth: "03"
    }
  ],
  skills: ["React", "TypeScript", "Next.js", "Node.js", "AWS", "Figma"],
  desiredConditions: {
    salary: "800万円以上",
    locations: ["東京都", "フルリモート"],
    jobTypes: ["正社員"],
    roles: ["フロントエンドエンジニア", "テックリード", "VPoE"]
  }
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"profile" | "resume" | "preferences">("profile");
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [isEditing, setIsEditing] = useState(false);

  // フォーム入力ハンドラー（簡易版）
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // 実際のアプリではここでAPI通信を行う
    
    // 保存時に職歴を在籍期間（新しい順）でソートする
    setProfile(prev => ({
      ...prev,
      experiences: [...prev.experiences].sort((a, b) => {
        if (!a.startDate && !b.startDate) return 0;
        if (!a.startDate) return 1;
        if (!b.startDate) return -1;
        return b.startDate.localeCompare(a.startDate);
      })
    }));

    setIsEditing(false);
    alert("プロフィールを保存しました。");
  };

  // 学歴データのハンドラー
  const handleEducationChange = (id: string, field: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      education: prev.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const handleAddEducation = () => {
    const newId = `e${Date.now()}`;
    setProfile(prev => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: newId,
          school: "",
          faculty: "",
          gradYear: "",
          gradMonth: ""
        }
      ]
    }));
    setTimeout(() => {
      document.getElementById(newId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleRemoveEducation = (id: string) => {
    setProfile(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  // 職務経歴データのハンドラー
  const handleExperienceChange = (id: string, field: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const handleAddExperience = () => {
    const newId = `exp${Date.now()}`;
    setProfile(prev => ({
      ...prev,
      experiences: [
        {
          id: newId,
          company: "",
          role: "",
          startDate: "",
          endDate: "",
          description: ""
        },
        ...prev.experiences
      ]
    }));
    setTimeout(() => {
      document.getElementById(newId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleRemoveExperience = (id: string) => {
    setProfile(prev => ({
      ...prev,
      experiences: prev.experiences.filter(exp => exp.id !== id)
    }));
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);
  const months = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      
      {/* ページヘッダー */}
      <div className="bg-zinc-950/80 backdrop-blur-xl border-b border-white/10 pt-24 pb-6 px-4 sticky top-0 z-40">
        <div className="container mx-auto max-w-4xl flex items-center justify-between">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <User className="w-6 h-6 text-purple-500" /> マイプロフィール
          </h1>
          <button 
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all ${isEditing ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-900/50' : 'bg-white/10 hover:bg-white/20 text-white'}`}
          >
            {isEditing ? <><Save className="w-4 h-4" /> 保存する</> : '編集する'}
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl mt-8">
        
        {/* プロフィール入力率 */}
        <div className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-purple-500/30 rounded-2xl p-6 mb-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-purple-900/20">
           <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
           <div className="w-full md:w-auto flex-1 relative z-10">
             <h3 className="font-bold flex items-center gap-2 mb-2"><User className="w-5 h-5 text-purple-400" /> プロフィール入力率</h3>
             <p className="text-sm text-zinc-300">
               職務要約を追加すると、企業からのスカウト受信率が2倍にアップします。
             </p>
           </div>
           <div className="w-full md:w-72 shrink-0 flex flex-col gap-2 relative z-10">
             <div className="flex items-end justify-between">
               <span className="text-2xl font-bold text-white leading-none">85<span className="text-zinc-400 text-sm ml-1">%</span></span>
               <span className="text-xs text-purple-300 font-medium">あと少しで完了！</span>
             </div>
             <div className="h-2.5 w-full bg-black/50 rounded-full overflow-hidden">
               <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" style={{ width: '85%' }} />
             </div>
           </div>
        </div>
        
        {/* プロフィールヘッダーエリア */}
        <div className="bg-zinc-900/80 border border-white/10 rounded-3xl shadow-xl shadow-black/40 p-6 md:p-10 mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-purple-900/50 to-indigo-900/50" />
          
          <div className="relative z-10 flex flex-col md:flex-row gap-6 items-end mt-12 md:mt-8">
            <div className="relative group">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-zinc-800 border-4 border-black rounded-full flex items-center justify-center overflow-hidden shadow-2xl">
                <User className="w-12 h-12 text-zinc-500" />
              </div>
              {isEditing && (
                <button className="absolute bottom-0 right-0 w-8 h-8 md:w-10 md:h-10 bg-purple-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-purple-500 transition-colors border-2 border-black">
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>
            
            <div className="flex-1 pb-2">
              <div className="flex flex-col gap-1">
                {isEditing ? (
                  <div className="flex gap-4">
                    <input type="text" name="name" value={profile.name} onChange={handleChange} className="bg-white/10 border border-white/20 rounded-lg px-3 py-1 text-2xl font-bold w-full max-w-xs focus:outline-none focus:border-purple-500" />
                    <input type="text" name="nameKana" value={profile.nameKana} onChange={handleChange} className="bg-white/10 border border-white/20 rounded-lg px-3 py-1 text-sm w-full max-w-xs focus:outline-none focus:border-purple-500" placeholder="フリガナ" />
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl md:text-4xl font-extrabold">{profile.name}</h2>
                    <p className="text-zinc-500 text-sm">{profile.nameKana}</p>
                  </>
                )}
              </div>
            </div>
          </div>
          
          <div className="relative z-10 mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 text-sm text-zinc-300 bg-black/40 p-3 rounded-xl border border-white/5">
              <Mail className="w-4 h-4 text-purple-400" />
              {isEditing ? <input type="email" name="email" value={profile.email} onChange={handleChange} className="bg-transparent border-b border-white/20 focus:border-purple-500 outline-none w-full" /> : <span className="truncate">{profile.email}</span>}
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-300 bg-black/40 p-3 rounded-xl border border-white/5">
              <Phone className="w-4 h-4 text-emerald-400" />
              {isEditing ? <input type="tel" name="phone" value={profile.phone} onChange={handleChange} className="bg-transparent border-b border-white/20 focus:border-purple-500 outline-none w-full" /> : <span>{profile.phone}</span>}
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-300 bg-black/40 p-3 rounded-xl border border-white/5">
              <MapPin className="w-4 h-4 text-rose-400" />
              {isEditing ? <input type="text" name="location" value={profile.location} onChange={handleChange} className="bg-transparent border-b border-white/20 focus:border-purple-500 outline-none w-full" /> : <span>{profile.location}</span>}
            </div>
          </div>
        </div>

        {/* タブナビゲーション */}
        <div className="flex border-b border-white/10 mb-8 overflow-x-auto no-scrollbar">
          <button 
            className={`px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap relative ${activeTab === 'profile' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            onClick={() => setActiveTab('profile')}
          >
            基本情報・自己PR
            {activeTab === 'profile' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />}
          </button>
          <button 
            className={`px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap relative ${activeTab === 'resume' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            onClick={() => setActiveTab('resume')}
          >
            職務経歴・スキル
            {activeTab === 'resume' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />}
          </button>
          <button 
            className={`px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap relative ${activeTab === 'preferences' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            onClick={() => setActiveTab('preferences')}
          >
            希望条件
            {activeTab === 'preferences' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />}
          </button>
        </div>

        {/* コンテンツエリア */}
        <div className="min-h-[500px]">
          
          {/* 基本情報タブ */}
          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <section className="bg-zinc-900/50 rounded-3xl p-6 md:p-8 border border-white/5">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-400" /> サマリー（自己PR）
                </h3>
                {isEditing ? (
                  <textarea 
                    name="summary" 
                    value={profile.summary} 
                    onChange={handleChange}
                    className="w-full h-48 bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 resize-none leading-relaxed"
                  />
                ) : (
                  <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">{profile.summary}</p>
                )}
              </section>

              <section className="bg-zinc-900/50 rounded-3xl p-6 md:p-8 border border-white/5">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-purple-400" /> もう少し詳しい情報
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm">
                  <div className="flex flex-col gap-1 border-b border-white/5 pb-3">
                    <span className="text-zinc-500">生年月日</span>
                    {isEditing ? (
                      <div className="flex gap-2">
                        <input type="number" name="birthYear" value={profile.birthYear} onChange={handleChange} className="w-20 bg-black/40 border border-white/10 rounded px-2 py-1" />年
                        <input type="number" name="birthMonth" value={profile.birthMonth} onChange={handleChange} className="w-16 bg-black/40 border border-white/10 rounded px-2 py-1" />月
                        <input type="number" name="birthDay" value={profile.birthDay} onChange={handleChange} className="w-16 bg-black/40 border border-white/10 rounded px-2 py-1" />日
                      </div>
                    ) : (
                      <span className="text-zinc-300">{profile.birthYear}年 {profile.birthMonth}月 {profile.birthDay}日</span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1 border-b border-white/5 pb-3">
                    <span className="text-zinc-500">性別</span>
                    {isEditing ? (
                      <select name="gender" value={profile.gender} onChange={handleChange} className="bg-black/40 border border-white/10 rounded px-2 py-1 w-full max-w-[200px]">
                        <option value="男性">男性</option>
                        <option value="女性">女性</option>
                        <option value="その他">その他</option>
                        <option value="回答しない">回答しない</option>
                      </select>
                    ) : (
                      <span className="text-zinc-300">{profile.gender}</span>
                    )}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* 職務経歴タブ */}
          {activeTab === 'resume' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              
              <section className="bg-zinc-900/50 rounded-3xl p-6 md:p-8 border border-white/5">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-rose-400" /> 職歴
                  </h3>
                  {isEditing && (
                    <button 
                      onClick={handleAddExperience}
                      className="text-sm flex items-center gap-1 text-purple-400 hover:text-purple-300 bg-purple-500/10 px-3 py-1.5 rounded-full"
                    >
                      <Plus className="w-4 h-4" /> 追加する
                    </button>
                  )}
                </div>

                <div className="bg-zinc-900/80 border border-white/10 rounded-2xl shadow-xl shadow-black/40 overflow-hidden mt-6">
                  {/* PC用ヘッダー */}
                  <div className="hidden md:grid grid-cols-12 gap-6 p-4 border-b border-white/10 bg-black/40 text-zinc-400 font-bold text-sm">
                    <div className="col-span-4 lg:col-span-3 pl-2">在籍期間</div>
                    <div className="col-span-8 lg:col-span-9">企業名・職務内容</div>
                  </div>
                  
                  <div className="divide-y divide-white/5">
                    {profile.experiences.map((exp, index) => (
                      <div key={exp.id} id={exp.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 p-5 md:p-6 relative group hover:bg-white/[0.02] transition-colors">
                        
                        {isEditing && (
                          <button 
                            onClick={() => handleRemoveExperience(exp.id)}
                            className="absolute top-4 right-4 md:top-6 md:right-6 text-zinc-500 hover:text-rose-500 transition-colors z-20"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                        
                        {/* 期間カラム */}
                        <div className="md:col-span-4 lg:col-span-3 pt-1">
                          {isEditing ? (
                            <div className="flex flex-col gap-3">
                              <div className="flex flex-wrap items-center gap-1 text-sm font-bold">
                                <div>
                                  <select 
                                    value={exp.startDate.split('-')[0] || ""} 
                                    onChange={(e) => handleExperienceChange(exp.id, 'startDate', `${e.target.value}-${exp.startDate.split('-')[1] || '01'}`)}
                                    className="bg-black/40 border border-white/10 rounded px-1.5 py-1.5 text-purple-400 focus:outline-none focus:border-purple-500"
                                  >
                                    <option value="" disabled>yyyy</option>
                                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                                  </select>
                                  <span className="text-zinc-500 mx-1">-</span>
                                  <select 
                                    value={exp.startDate.split('-')[1] || ""} 
                                    onChange={(e) => handleExperienceChange(exp.id, 'startDate', `${exp.startDate.split('-')[0] || currentYear}-${e.target.value}`)}
                                    className="bg-black/40 border border-white/10 rounded px-1.5 py-1.5 text-purple-400 focus:outline-none focus:border-purple-500"
                                  >
                                    <option value="" disabled>MM</option>
                                    {months.map(m => <option key={m} value={m}>{m}</option>)}
                                  </select>
                                </div>
                                <span className="text-zinc-500 w-full md:w-auto my-1 md:my-0 text-center md:text-left">〜</span>
                                <div className={`flex items-center ${exp.endDate === '現在' ? 'opacity-50 pointer-events-none' : ''}`}>
                                  <select 
                                    value={exp.endDate === '現在' ? '' : (exp.endDate.split('-')[0] || "")} 
                                    onChange={(e) => handleExperienceChange(exp.id, 'endDate', `${e.target.value}-${exp.endDate === '現在' || !exp.endDate.split('-')[1] ? '01' : exp.endDate.split('-')[1]}`)}
                                    className="bg-black/40 border border-white/10 rounded px-1.5 py-1.5 text-purple-400 focus:outline-none focus:border-purple-500"
                                    disabled={exp.endDate === '現在'}
                                  >
                                    <option value="" disabled>yyyy</option>
                                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                                  </select>
                                  <span className="text-zinc-500 mx-1">-</span>
                                  <select 
                                    value={exp.endDate === '現在' ? '' : (exp.endDate.split('-')[1] || "")} 
                                    onChange={(e) => handleExperienceChange(exp.id, 'endDate', `${exp.endDate === '現在' || !exp.endDate.split('-')[0] ? currentYear : exp.endDate.split('-')[0]}-${e.target.value}`)}
                                    className="bg-black/40 border border-white/10 rounded px-1.5 py-1.5 text-purple-400 focus:outline-none focus:border-purple-500"
                                    disabled={exp.endDate === '現在'}
                                  >
                                    <option value="" disabled>MM</option>
                                    {months.map(m => <option key={m} value={m}>{m}</option>)}
                                  </select>
                                </div>
                              </div>
                              <label className="flex items-center gap-2 text-sm text-zinc-300 w-fit cursor-pointer mt-1">
                                <input 
                                  type="checkbox" 
                                  checked={exp.endDate === '現在'}
                                  onChange={(e) => handleExperienceChange(exp.id, 'endDate', e.target.checked ? '現在' : '')}
                                  className="w-4 h-4 accent-purple-600 rounded cursor-pointer"
                                />
                                現在も在籍中
                              </label>
                            </div>
                          ) : (
                            <div className="flex flex-row md:flex-col gap-2 md:gap-1 text-sm md:text-base font-bold text-purple-400">
                              <span>{exp.startDate || '未入力'}</span>
                              <span className="hidden md:inline text-zinc-600 text-xs my-0.5">|</span>
                              <span className="md:hidden text-zinc-500">〜</span>
                              <span>{exp.endDate || '未入力'}</span>
                            </div>
                          )}
                        </div>

                        {/* 詳細カラム */}
                        <div className="md:col-span-8 lg:col-span-9">
                          {isEditing ? (
                            <div className="space-y-3 pr-6 md:pr-8">
                              <input 
                                type="text" 
                                value={exp.company} 
                                onChange={(e) => handleExperienceChange(exp.id, 'company', e.target.value)} 
                                placeholder="企業名 (例: 株式会社テックフロント)" 
                                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white font-bold focus:outline-none focus:border-purple-500" 
                              />
                              <input 
                                type="text" 
                                value={exp.role} 
                                onChange={(e) => handleExperienceChange(exp.id, 'role', e.target.value)} 
                                placeholder="役職・ポジション (例: フロントエンドエンジニア)" 
                                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-zinc-300 focus:outline-none focus:border-purple-500" 
                              />
                              <textarea 
                                value={exp.description} 
                                onChange={(e) => handleExperienceChange(exp.id, 'description', e.target.value)} 
                                placeholder="職務内容" 
                                className="w-full h-40 bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-zinc-300 focus:border-purple-500 outline-none resize-none leading-relaxed" 
                              />
                            </div>
                          ) : (
                            <div>
                              <div className="flex flex-col mb-3">
                                <h4 className="text-xl font-bold text-white leading-tight">{exp.company}</h4>
                                <div className="text-zinc-400 text-sm mt-1">{exp.role}</div>
                              </div>
                              <div className="text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">
                                {exp.description}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="bg-zinc-900/50 rounded-3xl p-6 md:p-8 border border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Award className="w-5 h-5 text-blue-400" /> スキル・ツール
                  </h3>
                  {isEditing && (
                    <button className="text-sm flex items-center gap-1 text-purple-400 hover:text-purple-300">
                      編集する
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map(skill => (
                    <span key={skill} className="px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-sm font-medium flex items-center gap-2">
                      {skill}
                      {isEditing && <button className="text-zinc-500 hover:text-rose-500"><Trash2 className="w-3 h-3" /></button>}
                    </span>
                  ))}
                  {isEditing && (
                    <button className="px-3 py-1.5 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-lg text-sm flex items-center gap-1">
                      <Plus className="w-3 h-3" /> 追加
                    </button>
                  )}
                </div>
              </section>

              <section className="bg-zinc-900/50 rounded-3xl p-6 md:p-8 border border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-emerald-400" /> 学歴
                  </h3>
                  {isEditing && (
                    <button 
                      onClick={handleAddEducation}
                      className="text-sm flex items-center gap-1 text-purple-400 hover:text-purple-300 bg-purple-500/10 px-3 py-1.5 rounded-full transition-colors"
                    >
                      <Plus className="w-4 h-4" /> 追加する
                    </button>
                  )}
                </div>
                <div className="space-y-4">
                  {profile.education.map(edu => (
                    <div key={edu.id} id={edu.id} className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10 relative ${isEditing ? 'gap-4 items-start' : ''}`}>
                      {isEditing && (
                        <button 
                          onClick={() => handleRemoveEducation(edu.id)}
                          className="absolute top-4 right-4 text-zinc-500 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      
                      {isEditing ? (
                        <div className="w-full space-y-3 pr-8">
                          <div>
                            <input 
                              type="text" 
                              value={edu.school} 
                              onChange={(e) => handleEducationChange(edu.id, 'school', e.target.value)}
                              placeholder="学校名 (例: 東西大学)"
                              className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white font-bold focus:outline-none focus:border-purple-500"
                            />
                          </div>
                          <div>
                            <input 
                              type="text" 
                              value={edu.faculty} 
                              onChange={(e) => handleEducationChange(edu.id, 'faculty', e.target.value)}
                              placeholder="学部・学科 (例: 情報学部 情報工学科)"
                              className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-zinc-300 focus:outline-none focus:border-purple-500"
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <input 
                              type="number" 
                              value={edu.gradYear} 
                              onChange={(e) => handleEducationChange(edu.id, 'gradYear', e.target.value)}
                              placeholder="2018"
                              className="w-24 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-purple-500"
                            />
                            <span className="text-sm text-zinc-500">年</span>
                            <input 
                              type="number" 
                              value={edu.gradMonth} 
                              onChange={(e) => handleEducationChange(edu.id, 'gradMonth', e.target.value)}
                              placeholder="03"
                              className="w-16 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-purple-500"
                            />
                            <span className="text-sm text-zinc-500">月 卒業</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div>
                            <div className="font-bold text-lg">{edu.school}</div>
                            <div className="text-sm text-zinc-400">{edu.faculty}</div>
                          </div>
                          <div className="text-zinc-500 text-sm mt-2 sm:mt-0 font-medium">
                            {edu.gradYear ? `${edu.gradYear}年 ${edu.gradMonth}月 卒業` : '卒業年月未設定'}
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                  
                  {profile.education.length === 0 && !isEditing && (
                    <div className="text-zinc-500 text-sm py-4">学歴情報が登録されていません。</div>
                  )}
                </div>
              </section>

            </motion.div>
          )}

          {/* 希望条件タブ */}
          {activeTab === 'preferences' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              
              <div className="bg-purple-900/20 border border-purple-500/30 rounded-2xl p-4 flex items-start gap-4 mb-6">
                <div className="bg-purple-500/20 p-2 rounded-full mt-1 shrink-0">
                  <Briefcase className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h4 className="font-bold text-purple-300 mb-1">企業からのスカウトを受け取る</h4>
                  <p className="text-sm text-purple-200/70">希望条件を詳細に入力することで、あなたにマッチした企業から直接オファーが届く確率が高まります。</p>
                </div>
                {isEditing ? (
                  <div className="ml-auto w-12 h-6 bg-purple-600 rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </div>
                ) : (
                  <span className="ml-auto px-2 py-1 bg-purple-600 text-xs font-bold rounded">受信中</span>
                )}
              </div>

              <section className="bg-zinc-900/50 rounded-3xl p-6 md:p-8 border border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-500 mb-3">希望年収</h4>
                    {isEditing ? (
                      <select className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500">
                        <option>こだわらない</option>
                        <option>400万円以上</option>
                        <option>600万円以上</option>
                        <option selected>800万円以上</option>
                        <option>1000万円以上</option>
                      </select>
                    ) : (
                      <div className="font-medium text-lg text-rose-300">{profile.desiredConditions.salary}</div>
                    )}
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-zinc-500 mb-3">希望雇用形態</h4>
                    <div className="flex flex-wrap gap-2">
                      {["正社員", "契約社員", "業務委託"].map(type => (
                        <span key={type} className={`px-4 py-2 rounded-xl text-sm border font-medium ${profile.desiredConditions.jobTypes.includes(type) ? 'bg-purple-600/20 border-purple-500 text-purple-300' : 'bg-black/40 border-white/10 text-zinc-400'}`}>
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <h4 className="text-sm font-semibold text-zinc-500 mb-3">希望勤務地</h4>
                    <div className="flex flex-wrap gap-2">
                      {profile.desiredConditions.locations.map(loc => (
                        <span key={loc} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-zinc-400" /> {loc}
                        </span>
                      ))}
                      {isEditing && (
                        <button className="px-4 py-2 border border-dashed border-white/30 text-white/50 rounded-xl text-sm hover:bg-white/5 transition-colors">
                          <Plus className="w-4 h-4 inline-block -mt-1" /> 条件を追加
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <h4 className="text-sm font-semibold text-zinc-500 mb-3">希望職種</h4>
                    <div className="flex flex-wrap gap-2">
                      {profile.desiredConditions.roles.map(role => (
                        <span key={role} className="px-3 py-1.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-lg text-sm font-medium">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
