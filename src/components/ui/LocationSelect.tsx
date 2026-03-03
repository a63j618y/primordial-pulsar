import { useState, useRef, useEffect, useMemo } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';
import { MOCK_JOBS } from '@/lib/mock-data';

// 簡易的な都道府県・市区町村データ
const PREFECTURES = [
  { id: "hk", name: "北海道", cities: ["札幌市", "帯広市", "旭川市"] },
  { id: "tk", name: "東京都", cities: ["千代田区", "中央区", "港区", "新宿区", "渋谷区", "品川区", "目黒区"] },
  { id: "kn", name: "神奈川県", cities: ["横浜市", "川崎市", "相模原市"] },
  { id: "st", name: "埼玉県", cities: ["さいたま市", "川口市"] },
  { id: "cb", name: "千葉県", cities: ["千葉市", "船橋市"] },
  { id: "sz", name: "静岡県", cities: ["静岡市", "浜松市", "焼津市"] },
  { id: "nn", name: "長野県", cities: ["長野市", "松本市"] },
  { id: "ai", name: "愛知県", cities: ["名古屋市", "豊田市"] },
  { id: "ky", name: "京都府", cities: ["京都市", "宇治市"] },
  { id: "os", name: "大阪府", cities: ["大阪市 北区", "大阪市 中央区", "堺市", "吹田市"] },
  { id: "hg", name: "兵庫県", cities: ["神戸市", "芦屋市"] },
  { id: "fk", name: "福岡県", cities: ["福岡市 博多区", "福岡市 中央区", "北九州市"] },
  { id: "sg", name: "佐賀県", cities: ["佐賀市", "有田町"] }
];

import { Check } from 'lucide-react';

interface LocationSelectProps {
  value: string[];
  onChange: (value: string[]) => void;
  className?: string;
}

export function LocationSelect({ value, onChange, className = "" }: LocationSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPref, setSelectedPref] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // MOCK_JOBSに存在する勤務地のみを抽出して都道府県・市区町村の選択肢を生成
  const availablePrefectures = useMemo(() => {
    return PREFECTURES.map(pref => {
      // その都道府県が含まれる求人が存在するかチェック
      const isPrefectureAvailable = MOCK_JOBS.some(job => job.location.includes(pref.name));
      // 市区町村ごとの求人存在チェック
      const availableCities = pref.cities.filter(city => 
        MOCK_JOBS.some(job => job.location.includes(pref.name) && job.location.includes(city))
      );
      return {
        ...pref,
        isAvailable: isPrefectureAvailable || availableCities.length > 0,
        cities: availableCities
      };
    }).filter(pref => pref.isAvailable); // 有効な市区町村または都道府県が存在するもののみ表示
  }, []);

  // 外部クリックで閉じる
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (val: string) => {
    if (val === "") {
      onChange([]); // 「指定しない」が選ばれたらすべてクリア
      setIsOpen(false);
      return;
    }

    if (value.includes(val)) {
      onChange(value.filter(v => v !== val));
    } else {
      onChange([...value, val]);
    }
    // 複数選択のためポップアップは閉じない
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div 
        className="w-full flex items-center bg-white/5 border border-transparent hover:border-white/10 focus-within:border-purple-500/50 focus-within:bg-white/10 rounded-2xl py-3 px-4 text-white transition-all cursor-pointer h-[56px] md:h-auto"
        onClick={() => setIsOpen(!isOpen)}
      >
        <MapPin className="h-5 w-5 text-zinc-400 mr-3 shrink-0" />
        <span className={`flex-1 truncate ${value.length === 0 ? "text-zinc-500" : "text-white"}`}>
          {value.length > 0 ? value.join(', ') : "勤務地を選択"}
        </span>
        <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-900 border border-white/10 rounded-xl shadow-2xl z-50 flex flex-col overflow-hidden">
          <div className="flex max-h-[300px]">
            {/* 左カラム：都道府県 */}
            <div className="w-[120px] bg-black/40 border-r border-white/5 overflow-y-auto">
               <button 
                 type="button"
                 className="w-full text-left px-4 py-3 text-sm text-zinc-300 hover:bg-white/5 transition-colors"
                 onClick={() => handleSelect("")}
               >
                 指定しない
               </button>
             {availablePrefectures.map(pref => {
               const isSelected = value.includes(pref.name) || pref.cities.some(city => value.includes(`${pref.name} ${city}`));
               return (
                 <button 
                   type="button"
                   key={pref.id}
                   className={`w-full text-left px-4 py-3 text-sm transition-colors flex items-center justify-between ${selectedPref === pref.id ? "bg-white/10 text-white font-bold" : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"}`}
                   onMouseEnter={() => setSelectedPref(pref.id)}
                   onClick={(e) => {
                     e.preventDefault();
                     handleSelect(pref.name);
                   }} // 都道府県だけ選択も可
                 >
                   {pref.name}
                   {isSelected && <Check className="w-4 h-4 text-purple-500 shrink-0" />}
                 </button>
               );
             })}
          </div>

          {/* 右カラム：市区町村 */}
          <div className="flex-1 overflow-y-auto p-2">
            {!selectedPref ? (
              <div className="h-full flex items-center justify-center text-xs text-zinc-600 p-4 text-center">
                左側から都道府県を<br/>選択してください
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-1">
                <button 
                  type="button"
                  className="text-left px-3 py-2 rounded-lg text-sm text-zinc-300 hover:bg-white/5 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(availablePrefectures.find(p => p.id === selectedPref)?.name || "");
                  }}
                >
                  すべての市区町村
                </button>
                {availablePrefectures.find(p => p.id === selectedPref)?.cities.map(city => {
                   const prefName = availablePrefectures.find(p => p.id === selectedPref)?.name;
                   const fullName = `${prefName} ${city}`;
                   const isSelected = value.includes(fullName);
                   return (
                     <button
                       type="button"
                       key={city}
                       className="text-left px-3 py-2 rounded-lg text-sm text-zinc-400 hover:bg-white/5 hover:text-white transition-colors flex items-center justify-between"
                       onClick={(e) => {
                         e.preventDefault();
                         handleSelect(fullName);
                       }}
                     >
                       <span className="truncate">{city}</span>
                       <div className={`w-4 h-4 ml-2 border rounded shrink-0 flex items-center justify-center ${isSelected ? 'bg-purple-500 border-purple-500' : 'border-white/20'}`}>
                         {isSelected && <Check className="w-3 h-3 text-white" />}
                       </div>
                     </button>
                   );
                })}
              </div>
            )}
          </div>
          </div>
          <div className="p-3 border-t border-white/10 flex justify-end items-center bg-black/40">
             <button
               type="button"
               onClick={() => setIsOpen(false)}
               className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-xl transition-all shadow-md active:scale-95"
             >
               確定して閉じる
             </button>
          </div>
        </div>
      )}
    </div>
  );
}
