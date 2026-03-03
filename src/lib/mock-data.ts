// 動的にモックデータを生成するモジュール
const industries = [
  "メーカー", "商社", "流通・小売", "金融", 
  "サービス・インフラ", "IT・通信", "マスコミ・広告", "官公庁・団体"
];

const companyParts: Record<string, { prefixes: string[], suffixes: string[] }> = {
  "メーカー": {
    prefixes: ["日本", "グローバル", "先進", "東洋", "未来", "第一", "帝都", "中央", "富士", "令和", "昭和", "和協", "共創", "光", "大和"],
    suffixes: ["工業", "電機", "化成", "精密", "重工", "製作所", "マニュファクチャリング", "エンジニアリング", "マテリアル", "デバイス"]
  },
  "商社": {
    prefixes: ["極東", "アジア", "パシフィック", "ジャパン", "総合", "ユニバーサル", "アライアンス", "グローバル", "新世界", "日米", "日欧", "三協", "丸和", "大東", "協和"],
    suffixes: ["商事", "物産", "貿易", "トレーディング", "インポート", "ホールディングス", "コマース"]
  },
  "流通・小売": {
    prefixes: ["デイリー", "フレッシュ", "ライフ", "タウン", "エブリー", "サン", "ハッピー", "スマート", "バリュー", "エコ", "ナチュラル", "グッド", "スーパー", "メガ", "ローカル"],
    suffixes: ["リテール", "マート", "ストア", "スーパー", "ショッピング", "マーケット", "流通"]
  },
  "金融": {
    prefixes: ["みらい", "信用", "中央", "第一", "新日本", "あおぞら", "国民", "大和", "さくら", "ひまわり", "共済", "フィナンシャル", "トラスト", "ウェルス", "キャピタル"],
    suffixes: ["銀行", "証券", "生命保険", "損害保険", "信託", "ファイナンス", "クレジット", "リース"]
  },
  "サービス・インフラ": {
    prefixes: ["東日本", "西日本", "首都圏", "アーバン", "メトロ", "新世代", "スマート", "エコ", "クリーン", "国民", "パブリック", "ソーシャル", "ライフ", "タウン", "シティ"],
    suffixes: ["電力", "交通", "ガス", "インフラ", "サービス", "メンテナンス", "ファシリティ", "エネルギー", "ロジスティクス", "エクスプレス"]
  },
  "IT・通信": {
    prefixes: ["サイバー", "デジタル", "ネクスト", "クラウド", "データ", "スマート", "AI", "ウェブ", "フロンティア", "イノベーション", "テック", "フューチャー", "ソーシャル", "グローバル", "アドバンスド"],
    suffixes: ["テクノロジー", "システムズ", "ネットワークス", "ソリューションズ", "プラットフォーム", "デジタル", "ソフト", "コミュニケーションズ"]
  },
  "マスコミ・広告": {
    prefixes: ["クリエイティブ", "メディア", "ビジョン", "パブリック", "ソーシャル", "トレンド", "フロンティア", "オムニ", "アドバンス", "デジタル", "グローバル", "新時代", "電波", "表現", "アート"],
    suffixes: ["エージェンシー", "放送", "出版", "マーケティング", "プロモーション", "企画", "アド", "メディア", "スタジオ", "コミュニケーションズ"]
  },
  "官公庁・団体": {
    prefixes: ["日本", "全国", "地域", "都市", "産業", "文化", "環境", "未来", "次世代", "国際", "福祉", "教育", "医療", "科学", "スポーツ"],
    suffixes: ["推進機構", "協会", "財団", "振興会", "会議", "センター", "連合会", "研究所", "基金", "事業団"]
  }
};

const jobTitles: Record<string, string[]> = {
  "メーカー": ["生産管理・品質保証", "機械設計エンジニア", "組み込みソフトウェア開発", "セールスエンジニア", "製造ライン現場監督", "資材調達・購買", "工場長候補"],
  "商社": ["海外営業（英語必須）", "貿易事務・アシスタント", "法人営業・ルートセールス", "新規事業開発", "物流管理", "営業企画"],
  "流通・小売": ["店舗マネージャー（店長候補）", "バイヤー・仕入れ担当", "販売スタッフ", "スーパーバイザー（SV）", "ECサイト運営ディレクター", "エリア統括マネージャー"],
  "金融": ["ファイナンシャルプランナー", "法人向け融資担当", "証券ディーラー", "リテール営業", "アクチュアリー（数理業務）", "コンプライアンス担当", "フィンテック事業企画"],
  "サービス・インフラ": ["施工管理（電気・通信）", "設備保全・メンテナンス", "カスタマーサポート責任者", "インフラ運行管理", "物流ルートドライバー", "施設警備マネージャー"],
  "IT・通信": ["フロントエンドエンジニア", "バックエンドエンジニア", "インフラエンジニア（AWS/GCP）", "プロジェクトマネージャー", "データサイエンティスト", "UI/UXデザイナー", "SREエンジニア"],
  "マスコミ・広告": ["Webディレクター", "アカウントエグゼクティブ（広告営業）", "コピーライター", "映像クリエイター", "SNSマーケター", "イベントプランナー"],
  "官公庁・団体": ["一般事務・窓口業務", "企画広報・イベント運営", "調査研究員", "政策立案アシスタント", "地域活性化プロジェクトマネージャー", "国際交流コーディネーター"]
};

const locations = ["東京都 千代田区", "東京都 渋谷区", "東京都 港区", "東京都 新宿区", "大阪府 大阪市 北区", "愛知県 名古屋市 中区", "福岡県 福岡市 博多区", "北海道 札幌市 中央区", "宮城県 仙台市 青葉区", "神奈川県 横浜市 西区", "フルリモート"];
const tagsPool = ["フレックス", "フルリモート", "土日祝休み", "資格取得支援", "語学学習支援", "退職金制度", "服装自由", "住宅手当", "年間休日120日以上", "OJT制度", "完全週休2日制", "副業OK"];

// Seeded PRNG to avoid Hydration Error
let _seed = 1234567;
function random(): number {
  _seed = (_seed * 9301 + 49297) % 233280;
  return _seed / 233280;
}

function randomInt(min: number, max: number): number {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(random() * arr.length)];
}

// 企業データの生成 (120件)
function generateCompanies(count: number) {
  const companies = [];
  let idCounter = 1;
  const companiesPerIndustry = Math.ceil(count / industries.length);
  
  for (const ind of industries) {
    const parts = companyParts[ind];
    for (let i = 0; i < companiesPerIndustry; i++) {
        const prefix = randomItem(parts.prefixes);
        const suffix = randomItem(parts.suffixes);
        const name = (['官公庁・団体'].includes(ind) ? '' : '株式会社') + prefix + suffix;
        companies.push({
            id: 'c' + idCounter++,
            name: name,
            industry: ind,
            established: `${randomInt(1950, 2020)}年`,
            capital: `${randomInt(1, 100)}億円`,
            employees: randomInt(10, 5000),
            headquarters: randomItem(locations),
            website: `https://example.com/${prefix.toLowerCase()}`,
            description: `私たちは${ind}業界において、社会に貢献する事業を展開しています。`,
            culture: [randomItem(tagsPool), randomItem(tagsPool), randomItem(tagsPool)],
            rating: parseFloat((random() * 2 + 3).toFixed(1)),
            logo: `https://api.dicebear.com/7.x/shapes/svg?seed=${name}&backgroundColor=000000,18181b,27272a`
        });
        if(companies.length === count) return companies;
    }
  }
  return companies;
}

// 求人データの生成 (200件)
function generateJobs(count: number, companiesList: any[]) {
  const jobs = [];
  let idCounter = 1;
  // 必ずすべての業種の企業が含まれるようにランダムに選出
  for (let i = 1; i <= count; i++) {
    const company = randomItem(companiesList);
    const title = randomItem(jobTitles[company.industry]);
    
    // タグをランダムに3〜5個抽出
    const shuffledTags = [...tagsPool].sort(() => 0.5 - random()).slice(0, randomInt(3, 5));
    
    const isTech = company.industry === "IT・Webサービス" || title.includes("エンジニア");
    
    // 必須要件のランダム生成
    const mustRequirements = isTech 
      ? ["Webアプリケーションの設計・開発経験（3年以上）", "React, Vueなどモダンフロントエンドを用いた開発経験", "チームでのアジャイル開発経験"]
      : ["当該職種における実務経験（3年以上）", "基本的なPCスキル（Word, Excel, PowerPoint）", "主体的に課題を発見し解決に向けたアクションが取れる方"];
      
    // 歓迎要件のランダム生成
    const welcomeRequirements = isTech
      ? ["TypeScriptを用いた静的型付言語での開発経験", "Next.jsなどのフレームワークを用いたSSRの実装経験", "UI/UXデザインに対する理解と実装の経験"]
      : ["マネジメント経験（人数規模問わず）", "新規事業の立ち上げ経験", "ビジネスレベルの英語力"];

    // 福利厚生
    const allBenefits = ["各種社会保険完備", "交通費全額支給", "リモートワーク手当", "住宅手当", "家族手当", "退職金制度", "資格取得支援制度", "書籍購入補助"];
    const benefits = allBenefits.sort(() => 0.5 - random()).slice(0, randomInt(4, 7));

    jobs.push({
      id: "j" + idCounter++,
      title: title,
      company: company.name,
      location: company.headquarters === "フルリモート" ? "フルリモート" : (random() > 0.8 ? "フルリモート" : company.headquarters),
      salary: `年収 ${randomInt(300, 800)}万〜${randomInt(850, 2000)}万円`,
      employees: company.employees,
      commuteTime: randomInt(0, 60),
      tags: shuffledTags,
      isNew: random() > 0.7,
      description: `${company.name}での${title}の募集です。\n\n現在、さらなる事業拡大を目指し、各ポジションでプロフェッショナルを募集しています。\n入社後はご自身の得意領域を活かしながら、チームと連携してプロジェクトを牽引していただきます。\n詳細な業務内容は面談・面接を通してお伝えいたします。`,
      employmentType: random() > 0.1 ? "正社員" : "契約社員",
      probationaryPeriod: "あり（入社後3ヶ月間。※期間中の待遇変更はありません）",
      workHours: random() > 0.5 ? "フレックスタイム制（コアタイム 11:00〜15:00）\n標準労働時間：1日8時間" : "9:00〜18:00（実働8時間 / 休憩60分）\n※残業は月平均20時間程度です。",
      holidays: "完全週休2日制（土・日）、祝日\n年末年始休暇、夏季休暇、有給休暇、慶弔休暇\n※年間休日125日以上",
      benefits: benefits,
      process: ["書類選考", "1次面接（現場マネージャー）", "最終面接（役員・代表）", "内定"],
      mustRequirements,
      welcomeRequirements
    });
  }
  return jobs;
}

// 口コミデータの生成 (100件)
function generateReviews(companiesList: any[]) {
  const reviews = [];
  let idCounter = 1;
  const reviewContents = [
    "有給が取りやすく、プライベートとの両立がしやすいです。",
    "最新技術に触れられる環境で、成長を実感できます。",
    "人間関係は良好ですが、繁忙期は残業が多くなります。",
    "福利厚生が充実しており、長く働きやすい環境です。",
    "実力主義の社風で、結果を出せば若手でも評価されます。",
    "部署間のコミュニケーションが活発で風通しが良いです。"
  ];
  
  for(let i = 0; i < 100; i++) {
     const comp = randomItem(companiesList);
     reviews.push({
        id: "r" + idCounter++,
        companyId: comp.id,
        title: "働きやすい環境です",
        content: randomItem(reviewContents),
        score: randomInt(3, 5),
        authorStatus: random() > 0.5 ? "現職 / 一般社員" : "退職済み / マネージャー",
        date: `202${randomInt(1,3)}年${randomInt(1,12)}月`
     });
  }
  return reviews;
}

// アプリケーション起動時に静的な変数としてモックデータを生成（クライアント/サーバー両用）
export const MOCK_COMPANIES = generateCompanies(120);
export const MOCK_JOBS = generateJobs(200, MOCK_COMPANIES);
export const MOCK_REVIEWS = generateReviews(MOCK_COMPANIES);
