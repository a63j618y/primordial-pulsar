"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, MapPin, SlidersHorizontal, ChevronRight, ChevronLeft, Briefcase, ArrowRight } from "lucide-react";
import { MOCK_JOBS, MOCK_COMPANIES } from "@/lib/mock-data";
import { TAG_CATEGORIES } from "@/lib/tag-categories";
import { motion } from "framer-motion";
import { LocationSelect } from "@/components/ui/LocationSelect";
import Link from "next/link";

function JobsContent() {
  const searchParams = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("q") || "");
  const [location, setLocation] = useState<string[]>(searchParams.get("loc") ? searchParams.get("loc")!.split(",") : []);
  
  // 新規追加：フィルター用のState
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedMinSalary, setSelectedMinSalary] = useState<string>("");
  const [selectedMaxSalary, setSelectedMaxSalary] = useState<string>("");
  const [selectedMinEmployees, setSelectedMinEmployees] = useState<string>("");
  const [selectedMaxEmployees, setSelectedMaxEmployees] = useState<string>("");
  const [selectedMinCommute, setSelectedMinCommute] = useState<string>("");
  const [selectedMaxCommute, setSelectedMaxCommute] = useState<string>("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  
  // 並び替え用のState
  const [sortOption, setSortOption] = useState<string>("recommend"); // recommend, new, salary_desc
  
  // ページネーション用のState
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 20;

  // タグのカテゴリー別マスターデータ

  const toggleFilter = (setState: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
    setState(prev => prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]);
  };

  const filteredJobs = MOCK_JOBS.filter(job => {
    // 1. キーワード検索（職種、企業名、タグ）
    const matchKeyword = keyword === "" || 
      job.title.toLowerCase().includes(keyword.toLowerCase()) || 
      job.company.toLowerCase().includes(keyword.toLowerCase()) || 
      job.tags.some(tag => tag.toLowerCase().includes(keyword.toLowerCase()));
      
    // 2. 勤務地検索（複数選択対応：選択したいずれかの勤務地が含まれていればOK）
    const matchLocation = location.length === 0 || 
      location.some(loc => job.location.includes(loc));
    
    // 3. 雇用形態フィルター (MOCKDATAに直接データがないため擬似的に判定するか全通し)
    // ※今回はUIデモとして用意するため、全通しとするかdescription等で判定
    const matchType = selectedTypes.length === 0 || true; 
    
    // 4. 年収フィルター (文字列「年収 X万〜Y万円」から数値を抽出して簡易判定)
    let matchMinSalary = true;
    let matchMaxSalary = true;
    
    // MOCK_JOBSの salary は "年収 700万〜1200万円" のようなフォーマット
    const salaryMatch = job.salary.match(/(\d+)万/g);
    
    if (salaryMatch && salaryMatch.length >= 1) {
       const jobMinSalary = parseInt(salaryMatch[0].replace('万', ''), 10);
       // 上限が記載されている場合はそれを採用、なければ下限と同じにする（簡易判定）
       const jobMaxSalary = salaryMatch.length >= 2 ? parseInt(salaryMatch[1].replace('万', ''), 10) : jobMinSalary;

       if (selectedMinSalary) {
          const targetMinSalary = parseInt(selectedMinSalary, 10);
          matchMinSalary = jobMaxSalary >= targetMinSalary; // 求人の上限が、希望の最低年収以上か
       }
       if (selectedMaxSalary) {
          const targetMaxSalary = parseInt(selectedMaxSalary, 10);
          matchMaxSalary = jobMinSalary <= targetMaxSalary; // 求人の下限が、希望の最高年収以下か
       }
    }

    // 5. 従業員数フィルター
    let matchMinEmployees = true;
    let matchMaxEmployees = true;
    if (selectedMinEmployees) {
       matchMinEmployees = job.employees !== undefined && job.employees >= parseInt(selectedMinEmployees, 10);
    }
    if (selectedMaxEmployees) {
       matchMaxEmployees = job.employees !== undefined && job.employees <= parseInt(selectedMaxEmployees, 10);
    }

    // 6. 徒歩時間フィルター
    let matchMinCommute = true;
    let matchMaxCommute = true;
    if (selectedMinCommute) {
       matchMinCommute = job.commuteTime !== undefined && job.commuteTime >= parseInt(selectedMinCommute, 10);
    }
    if (selectedMaxCommute) {
       matchMaxCommute = job.commuteTime !== undefined && job.commuteTime <= parseInt(selectedMaxCommute, 10);
    }

    // 7. こだわり条件（タグ）フィルター（すべての選択タグが含まれているか）
    const matchTags = selectedTags.length === 0 || 
      selectedTags.every(targetTag => job.tags.includes(targetTag));

    return matchKeyword && matchLocation && matchType && 
           matchMinSalary && matchMaxSalary && 
           matchMinEmployees && matchMaxEmployees &&
           matchMinEmployees && matchMaxEmployees &&
           matchMinCommute && matchMaxCommute && 
           matchTags;
  });

  // ソート処理
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortOption === "salary_desc") {
      const getSalaryMax = (salaryStr: string) => {
        const matches = salaryStr.match(/(\d+)万/g);
        if (!matches) return 0;
        return matches.length >= 2 
          ? parseInt(matches[1].replace('万', ''), 10) 
          : parseInt(matches[0].replace('万', ''), 10);
      };
      return getSalaryMax(b.salary) - getSalaryMax(a.salary);
    } else if (sortOption === "new") {
      // idがstringの場合も考慮して数値として比較し、降順（新しい順）として擬似的にソート
      const idA = typeof a.id === 'string' ? parseInt(a.id, 10) : a.id;
      const idB = typeof b.id === 'string' ? parseInt(b.id, 10) : b.id;
      return (idB || 0) - (idA || 0);
    }
    // recommend (デフォルト:元の順序を維持)
    return 0;
  });

  // ページネーションの計算
  const totalPages = Math.ceil(sortedJobs.length / ITEMS_PER_PAGE);
  const paginatedJobs = sortedJobs.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const clearFilters = () => {
    setKeyword("");
    setLocation([]);
    setSelectedTypes([]);
    setSelectedMinSalary("");
    setSelectedMaxSalary("");
    setSelectedMinEmployees("");
    setSelectedMaxEmployees("");
    setSelectedMinCommute("");
    setSelectedMaxCommute("");
    setSelectedTags([]);
    setCurrentPage(1);
  };

  // フィルター変更時にページを1に戻すヘルパー関数
  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      
      {/* 検索ヘッダー（スティッキー） */}
      <div className="sticky top-16 z-40 bg-zinc-950/80 backdrop-blur-xl border-b border-white/10 py-6">
        <div className="container mx-auto px-4">
          <form className="flex flex-col md:flex-row gap-3 max-w-5xl mx-auto">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-zinc-500" />
              </div>
              <input
                type="text"
                placeholder="職種、キーワード、会社名"
                className="w-full bg-white/5 border border-white/10 focus:border-purple-500 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-zinc-500 outline-none transition-all"
                value={keyword}
                onChange={handleKeywordChange}
              />
            </div>
            <button
              type="button"
              className="bg-purple-600 text-white font-medium rounded-xl py-3 px-8 hover:bg-purple-700 transition-colors shadow-lg shadow-purple-900/20 active:scale-95 shrink-0"
            >
              検索
            </button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 flex flex-col md:flex-row gap-8 max-w-7xl">
        
        {/* サイドバー（フィルター） */}
        <aside className="w-full md:w-64 shrink-0 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              絞り込み
            </h2>
            <button onClick={clearFilters} className="text-xs text-zinc-400 hover:text-white transition-colors">クリア</button>
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-zinc-400 mb-3">勤務地</h3>
              <div className="bg-white/5 border border-white/10 rounded-xl">
                <LocationSelect 
                  value={location} 
                  onChange={(val) => {
                    setLocation(val);
                    setCurrentPage(1);
                  }} 
                />
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <h3 className="text-sm font-medium text-zinc-400 mb-3">雇用形態</h3>
              <div className="space-y-2">
                {["正社員", "契約社員", "業務委託", "アルバイト・パート"].map(type => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-white/20 bg-transparent text-purple-600 focus:ring-purple-600 focus:ring-offset-black accent-purple-600"
                      checked={selectedTypes.includes(type)}
                      onChange={() => toggleFilter(setSelectedTypes, type)}
                    />
                    <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <h3 className="text-sm font-medium text-zinc-400 mb-3">年収</h3>
              <div className="flex items-center gap-2">
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-2 text-sm text-white focus:border-purple-500 outline-none appearance-none cursor-pointer"
                  value={selectedMinSalary}
                  onChange={(e) => setSelectedMinSalary(e.target.value)}
                >
                  <option value="" className="bg-zinc-900">下限なし</option>
                  <option value="400" className="bg-zinc-900">400万円</option>
                  <option value="600" className="bg-zinc-900">600万円</option>
                  <option value="800" className="bg-zinc-900">800万円</option>
                  <option value="1000" className="bg-zinc-900">1000万円</option>
                </select>
                <span className="text-zinc-500 text-sm">〜</span>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-2 text-sm text-white focus:border-purple-500 outline-none appearance-none cursor-pointer"
                  value={selectedMaxSalary}
                  onChange={(e) => setSelectedMaxSalary(e.target.value)}
                >
                  <option value="" className="bg-zinc-900">上限なし</option>
                  <option value="600" className="bg-zinc-900">600万円</option>
                  <option value="800" className="bg-zinc-900">800万円</option>
                  <option value="1000" className="bg-zinc-900">1000万円</option>
                  <option value="1500" className="bg-zinc-900">1500万円</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <h3 className="text-sm font-medium text-zinc-400 mb-3">従業員数</h3>
              <div className="flex items-center gap-2">
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-2 text-sm text-white focus:border-purple-500 outline-none appearance-none cursor-pointer"
                  value={selectedMinEmployees}
                  onChange={(e) => setSelectedMinEmployees(e.target.value)}
                >
                  <option value="" className="bg-zinc-900">下限なし</option>
                  <option value="10" className="bg-zinc-900">10人</option>
                  <option value="50" className="bg-zinc-900">50人</option>
                  <option value="100" className="bg-zinc-900">100人</option>
                  <option value="500" className="bg-zinc-900">500人</option>
                  <option value="1000" className="bg-zinc-900">1000人</option>
                </select>
                <span className="text-zinc-500 text-sm">〜</span>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-2 text-sm text-white focus:border-purple-500 outline-none appearance-none cursor-pointer"
                  value={selectedMaxEmployees}
                  onChange={(e) => setSelectedMaxEmployees(e.target.value)}
                >
                  <option value="" className="bg-zinc-900">上限なし</option>
                  <option value="50" className="bg-zinc-900">50人</option>
                  <option value="100" className="bg-zinc-900">100人</option>
                  <option value="500" className="bg-zinc-900">500人</option>
                  <option value="1000" className="bg-zinc-900">1000人</option>
                  <option value="5000" className="bg-zinc-900">5000人</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <h3 className="text-sm font-medium text-zinc-400 mb-3">最寄駅からの徒歩</h3>
              <div className="flex items-center gap-2">
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-2 text-sm text-white focus:border-purple-500 outline-none appearance-none cursor-pointer"
                  value={selectedMinCommute}
                  onChange={(e) => setSelectedMinCommute(e.target.value)}
                >
                  <option value="" className="bg-zinc-900">下限なし</option>
                  <option value="0" className="bg-zinc-900">0分 (直結)</option>
                  <option value="5" className="bg-zinc-900">5分</option>
                  <option value="10" className="bg-zinc-900">10分</option>
                  <option value="15" className="bg-zinc-900">15分</option>
                </select>
                <span className="text-zinc-500 text-sm">〜</span>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-2 text-sm text-white focus:border-purple-500 outline-none appearance-none cursor-pointer"
                  value={selectedMaxCommute}
                  onChange={(e) => setSelectedMaxCommute(e.target.value)}
                >
                  <option value="" className="bg-zinc-900">上限なし</option>
                  <option value="5" className="bg-zinc-900">5分</option>
                  <option value="10" className="bg-zinc-900">10分</option>
                  <option value="15" className="bg-zinc-900">15分</option>
                  <option value="20" className="bg-zinc-900">20分</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <h3 className="text-sm font-medium text-zinc-400 mb-3">こだわり条件</h3>
              <div className="space-y-6">
                {TAG_CATEGORIES.map(category => (
                  <div key={category.label}>
                    <h4 className="text-xs font-semibold text-zinc-500 mb-2">{category.label}</h4>
                    <div className="flex flex-wrap gap-2">
                      {category.tags.map(tag => (
                        <label 
                          key={tag} 
                          className={`px-3 py-1.5 rounded-full border text-xs cursor-pointer transition-colors
                            ${selectedTags.includes(tag) ? 'bg-purple-600/20 border-purple-500 text-purple-300' : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white hover:border-white/30'}
                          `}
                        >
                          <input 
                            type="checkbox" 
                            className="hidden"
                            checked={selectedTags.includes(tag)}
                            onChange={() => toggleFilter(setSelectedTags, tag)}
                          />
                          {tag}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* 検索結果リスト */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 border-b border-white/10 pb-4">
            <div className="text-sm text-zinc-400">
              {filteredJobs.length} 件の求人が見つかりました
            </div>
            
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              {/* 上部ページネーション（簡易版） */}
              {totalPages > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
                  >
                    <ChevronLeft className="w-4 h-4 text-white" />
                  </button>
                  <span className="text-sm text-zinc-400">{currentPage} / {totalPages}</span>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
                  >
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                <span className="text-sm text-zinc-400 hidden sm:inline">並び替え:</span>
                <select 
                  title="並び替え"
                  value={sortOption}
                  onChange={(e) => {
                    setSortOption(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="bg-white/5 border border-white/10 rounded-lg text-sm text-white px-3 py-1.5 focus:border-purple-500 outline-none cursor-pointer"
                >
                  <option value="recommend" className="bg-zinc-900">おすすめ順</option>
                  <option value="new" className="bg-zinc-900">新着順</option>
                  <option value="salary_desc" className="bg-zinc-900">年収（高い順）</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {paginatedJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link href={`/jobs/${job.id}`} className="block group p-6 rounded-2xl bg-zinc-900/80 border border-white/10 shadow-xl shadow-black/40 hover:bg-white/10 hover:border-purple-500/50 transition-all relative overflow-hidden">
                  {/* 装飾グラデーション */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      {/* 企業ロゴ */}
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 shrink-0 border border-white/10">
                        <img 
                          src={MOCK_COMPANIES.find(c => c.name === job.company)?.logo || `https://api.dicebear.com/7.x/shapes/svg?seed=${job.company}&backgroundColor=000000`} 
                          alt={`${job.company} logo`} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        {job.isNew && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30 mb-1 inline-block">
                            NEW
                          </span>
                        )}
                        <object>
                          <Link 
                            href={`/companies/${MOCK_COMPANIES.find(c => c.name === job.company)?.id || "c1"}`} 
                            className="text-sm text-zinc-400 flex items-center gap-1 hover:text-purple-400 hover:underline transition-colors"
                            onClick={(e) => e.stopPropagation()} 
                          >
                            <Briefcase className="w-3 h-3" /> {job.company}
                          </Link>
                        </object>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-purple-300 transition-colors">
                    {job.title}
                  </h3>
                  
                  <p className="text-sm text-zinc-400 mb-4 line-clamp-2">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 mt-auto pt-4 border-t border-white/5">
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="px-2.5 py-1 bg-white/5 rounded-md text-zinc-300 flex items-center gap-1">
                         <MapPin className="w-3 h-3 text-zinc-500" />
                         {job.location}
                      </span>
                      <span className="px-2.5 py-1 bg-white/5 rounded-md text-zinc-300">
                         {job.salary}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {job.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-1 bg-purple-500/10 text-purple-300 rounded-md text-[10px] border border-purple-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                </Link>
              </motion.div>
            ))}

            {filteredJobs.length === 0 && (
              <div className="text-center py-20 text-zinc-500">
                <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>条件に一致する求人が見つかりませんでした。</p>
              </div>
            )}
            
            {/* ページネーションコントロール */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8 pt-8 border-t border-white/10">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
                >
                  <ChevronLeft className="w-5 h-5 text-white" />
                </button>
                <div className="flex items-center gap-1 mx-4">
                  {Array.from({ length: totalPages }).map((_, i) => {
                    // 省略表示ロジック（簡易的）
                    if (
                      totalPages > 7 && 
                      i !== 0 && 
                      i !== totalPages - 1 && 
                      Math.abs(currentPage - 1 - i) > 1
                    ) {
                      if (i === 1 || i === totalPages - 2) return <span key={i} className="text-zinc-500 px-1">...</span>;
                      return null;
                    }

                    return (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors border ${
                          currentPage === i + 1 
                            ? "bg-purple-600 border-purple-500 text-white" 
                            : "bg-white/5 border-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors border border-white/5"
                >
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>}>
      <JobsContent />
    </Suspense>
  );
}
