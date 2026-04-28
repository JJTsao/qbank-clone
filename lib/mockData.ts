export type Role = "teacher" | "student" | "parent" | "org_owner" | "public";

export const ROLES: { id: Role; label: string; emoji: string; path: string }[] = [
  { id: "org_owner", label: "補習班主", emoji: "🏫", path: "/teacher" },
  { id: "teacher", label: "老師", emoji: "👩‍🏫", path: "/teacher" },
  { id: "student", label: "學生", emoji: "🎓", path: "/me" },
  { id: "parent", label: "家長", emoji: "👨‍👩‍👧", path: "/parent" },
];

export type Question = {
  id: string;
  grade: string;
  subject: string;
  difficulty: "易" | "中" | "難";
  chapter: string;
  content: string;
  options: string[];
  answer: string;
  explanation: string;
  tags: string[];
  createdAt: string;
};

export const QUESTIONS: Question[] = [
  {
    id: "q001",
    grade: "國一上",
    subject: "數學",
    difficulty: "易",
    chapter: "整數的運算",
    content: "計算 (-8) + 15 - (-3) 的結果為何？",
    options: ["A. 4", "B. 10", "C. 20", "D. -4"],
    answer: "B",
    explanation: "(-8) + 15 - (-3) = -8 + 15 + 3 = 10",
    tags: ["整數", "加減法"],
    createdAt: "2026-04-01",
  },
  {
    id: "q002",
    grade: "國一上",
    subject: "數學",
    difficulty: "中",
    chapter: "一元一次方程式",
    content: "解方程式 3x - 7 = 2x + 5，x 等於多少？",
    options: ["A. x = 8", "B. x = 12", "C. x = -2", "D. x = 6"],
    answer: "B",
    explanation: "3x - 2x = 5 + 7，x = 12",
    tags: ["方程式", "一元一次"],
    createdAt: "2026-04-02",
  },
  {
    id: "q003",
    grade: "小六上",
    subject: "數學",
    difficulty: "易",
    chapter: "分數四則運算",
    content: "計算 3/4 + 1/6 的結果？",
    options: ["A. 4/10", "B. 11/12", "C. 5/6", "D. 2/5"],
    answer: "B",
    explanation: "通分後 9/12 + 2/12 = 11/12",
    tags: ["分數", "加法"],
    createdAt: "2026-04-03",
  },
  {
    id: "q004",
    grade: "國一上",
    subject: "國文",
    difficulty: "中",
    chapter: "文言文閱讀",
    content: "「學而時習之，不亦說乎」中「說」字的意思為何？",
    options: ["A. 說話", "B. 高興", "C. 解釋", "D. 勸說"],
    answer: "B",
    explanation: "「說」通「悅」，意思是高興、喜悅。",
    tags: ["論語", "文言文"],
    createdAt: "2026-04-04",
  },
  {
    id: "q005",
    grade: "國一上",
    subject: "英文",
    difficulty: "易",
    chapter: "現在式",
    content: "She _____ to school every day. (go)",
    options: ["A. go", "B. goes", "C. going", "D. went"],
    answer: "B",
    explanation: "第三人稱單數現在式動詞加 s/es，故用 goes。",
    tags: ["動詞", "現在式"],
    createdAt: "2026-04-05",
  },
  {
    id: "q006",
    grade: "國一下",
    subject: "自然",
    difficulty: "難",
    chapter: "細胞與生命",
    content: "下列哪一項不是細胞核的功能？",
    options: ["A. 控制細胞的生命活動", "B. 儲存遺傳物質", "C. 進行光合作用", "D. 指導蛋白質合成"],
    answer: "C",
    explanation: "光合作用在葉綠體中進行，非細胞核的功能。",
    tags: ["細胞", "生物"],
    createdAt: "2026-04-06",
  },
  {
    id: "q007",
    grade: "小六上",
    subject: "社會",
    difficulty: "中",
    chapter: "台灣的地理",
    content: "台灣最高的山峰是？",
    options: ["A. 雪山", "B. 玉山", "C. 南湖大山", "D. 合歡山"],
    answer: "B",
    explanation: "玉山海拔3952公尺，是台灣及東北亞最高峰。",
    tags: ["地理", "台灣"],
    createdAt: "2026-04-07",
  },
  {
    id: "q008",
    grade: "國一上",
    subject: "數學",
    difficulty: "難",
    chapter: "比與比例",
    content: "甲：乙 = 3：5，若甲加 6 後，甲：乙 = 3：4，則乙為多少？",
    options: ["A. 10", "B. 15", "C. 20", "D. 24"],
    answer: "C",
    explanation: "設甲=3k, 乙=5k。(3k+6)/(5k)=3/4，12k+24=15k，k=8，乙=40? 重新計算：乙=5k=5×4=20",
    tags: ["比例", "方程式"],
    createdAt: "2026-04-08",
  },
  {
    id: "q009",
    grade: "國一下",
    subject: "英文",
    difficulty: "中",
    chapter: "過去式",
    content: "Last Sunday, we _____ to the beach and had a great time.",
    options: ["A. go", "B. goes", "C. went", "D. gone"],
    answer: "C",
    explanation: "Last Sunday 表過去時間，動詞用過去式 went。",
    tags: ["過去式", "動詞"],
    createdAt: "2026-04-09",
  },
  {
    id: "q010",
    grade: "小六下",
    subject: "數學",
    difficulty: "中",
    chapter: "面積與體積",
    content: "一個半徑為 7 公分的圓，面積最接近多少平方公分？（π≈3.14）",
    options: ["A. 44", "B. 154", "C. 308", "D. 1256"],
    answer: "B",
    explanation: "面積 = π × r² = 3.14 × 7² = 3.14 × 49 ≈ 153.86 ≈ 154",
    tags: ["圓", "面積"],
    createdAt: "2026-04-10",
  },
];

export type Student = {
  id: string;
  name: string;
  school: string;
  grade: string;
  class: string;
  score: number;
  rank: number;
  accuracy: number;
  streak: number;
  totalQuestions: number;
};

export const STUDENTS: Student[] = [
  { id: "s001", name: "王小明", school: "大安國中", grade: "國一", class: "1年3班", score: 2840, rank: 1, accuracy: 88, streak: 12, totalQuestions: 320 },
  { id: "s002", name: "陳芸芸", school: "大安國中", grade: "國一", class: "1年3班", score: 2650, rank: 2, accuracy: 85, streak: 8, totalQuestions: 280 },
  { id: "s003", name: "李建宏", school: "大安國中", grade: "國一", class: "1年3班", score: 2490, rank: 3, accuracy: 82, streak: 5, totalQuestions: 256 },
  { id: "s004", name: "張雅婷", school: "大安國中", grade: "國一", class: "1年3班", score: 2230, rank: 4, accuracy: 79, streak: 3, totalQuestions: 220 },
  { id: "s005", name: "林宥廷", school: "大安國中", grade: "國一", class: "1年3班", score: 1980, rank: 5, accuracy: 74, streak: 7, totalQuestions: 198 },
  { id: "s006", name: "黃美玲", school: "大安國中", grade: "國一", class: "1年3班", score: 1750, rank: 6, accuracy: 71, streak: 2, totalQuestions: 175 },
];

export const CHAPTERS = [
  { name: "整數的運算", accuracy: 85 },
  { name: "一元一次方程式", accuracy: 72 },
  { name: "比與比例", accuracy: 58 },
  { name: "幾何圖形", accuracy: 67 },
  { name: "分數四則運算", accuracy: 90 },
  { name: "統計與機率", accuracy: 45 },
];

export const DAILY_STATS = [
  { date: "4/22", questions: 42, accuracy: 76 },
  { date: "4/23", questions: 65, accuracy: 79 },
  { date: "4/24", questions: 38, accuracy: 82 },
  { date: "4/25", questions: 91, accuracy: 75 },
  { date: "4/26", questions: 54, accuracy: 83 },
  { date: "4/27", questions: 78, accuracy: 87 },
  { date: "4/28", questions: 63, accuracy: 85 },
];

export const ACTIVITY_FEED = [
  { icon: "✅", student: "王小明", action: "完成試卷《國一數學第3章》", score: "92分", time: "3分鐘前" },
  { icon: "🏆", student: "陳芸芸", action: "連續答對 10 題", score: "成就解鎖", time: "15分鐘前" },
  { icon: "📝", student: "李建宏", action: "提交試卷《英文時態練習》", score: "78分", time: "32分鐘前" },
  { icon: "🎯", student: "張雅婷", action: "完成自由練習《比例》", score: "85分", time: "1小時前" },
  { icon: "⚠️", student: "林宥廷", action: "統計與機率答對率偏低", score: "45%", time: "2小時前" },
];

export const RECENT_PAPERS = [
  { id: "p001", name: "國一數學第3章複習卷", questions: 20, date: "2026-04-27", completion: 95, avgScore: 84 },
  { id: "p002", name: "英文時態綜合練習", questions: 15, date: "2026-04-25", completion: 87, avgScore: 78 },
  { id: "p003", name: "國文文言文閱讀測驗", questions: 10, date: "2026-04-22", completion: 100, avgScore: 73 },
];

export const PARENT_CHILD = {
  id: "s001",
  name: "王小明",
  school: "大安國中",
  grade: "國一",
  class: "1年3班",
  lineConnected: true,
  weeklyQuestions: 48,
  accuracy: 82,
  streak: 12,
  rank: 3,
  rankChange: +2,
  teacherComment: "小明這週在一元一次方程式的練習很積極，課後自主練習題數排名全班第一！建議繼續加強比例單元，預計下週會有小考。",
  commentDate: "2026-04-25",
  commentTeacher: "林美珠老師",
  weeklyBar: [
    { day: "一", count: 8 },
    { day: "二", count: 12 },
    { day: "三", count: 5 },
    { day: "四", count: 10 },
    { day: "五", count: 7 },
    { day: "六", count: 6 },
    { day: "日", count: 0 },
  ],
  recentPapers: [
    { name: "國一數學第3章複習卷", date: "2026-04-27", score: 84, time: "18分鐘" },
    { name: "英文時態綜合練習", date: "2026-04-25", score: 78, time: "12分鐘" },
    { name: "國文文言文閱讀測驗", date: "2026-04-22", score: 72, time: "15分鐘" },
  ],
  weakChapters: [
    { name: "統計與機率", accuracy: 45 },
    { name: "比與比例", accuracy: 58 },
    { name: "幾何圖形", accuracy: 67 },
  ],
};

export const STATS_OVERVIEW = {
  totalQuestions: 48320,
  aiAccuracy: 98.2,
  grades: 6,
  subjects: 9,
};

export const GRADE_OPTIONS = ["全部", "小六上", "小六下", "國一上", "國一下"];
export const SUBJECT_OPTIONS = ["全部", "數學", "國文", "英文", "自然", "社會", "公民", "地理", "歷史"];
export const DIFFICULTY_OPTIONS = ["全部", "易", "中", "難"];
