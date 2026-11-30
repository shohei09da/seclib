// src/lib/constants.ts
export const GLOSSARY_CATEGORIES: Record<string, string> = {
  crypto: '暗号技術・PKI',
  network: 'ネットワーク・通信',
  auth: '認証・認可',
  governance: 'ガバナンス・管理策',
  attack: '攻撃手法・脆弱性',
  defense: '防御技術・監視',
};

export const EXAM_TYPES: Record<string, { short: string; label: string; description: string }> = {
  sc: {
    short: 'SC',
    label: '情報処理安全確保支援士',
    description: 'セキュリティ設計・インシデント対応・セキュアプログラミングなど午後問題の思考プロセスを解説します。',
  },
  ap: {
    short: 'AP',
    label: '応用情報技術者試験',
    description: '情報セキュリティ分野の午後問題を中心に、ネットワークやシステム構成と絡めた実践的な対策をまとめています。',
  },
  fe: {
    short: 'FE',
    label: '基本情報技術者試験',
    description: '科目B（旧午後）のセキュリティ問題を中心に、基礎概念と頻出パターンの読み解き方を解説します。',
  },
};

export const TOPIC_TYPES: Record<string, string> = {
  incident: 'インシデント分析',
  regulation: '制度・ガイドライン',
  product: 'セキュリティ製品',
  news: 'ニュース解説',
  book: '書籍紹介',
};

export const EXAM_SEASONS: Record<string, { label: string; order: number }> = {
  autumn: { label: '秋期', order: 2 },
  spring: { label: '春期', order: 1 },
};

export const EXAM_SESSIONS: Record<string, { label: string; order: number }> = {
  pm1: { label: '午後Ⅰ', order: 1 },
  pm2: { label: '午後Ⅱ', order: 2 },
  pm: { label: '午後', order: 3 },
  subjectB: { label: '科目B', order: 4 },
};

export interface ExamSortData {
  year: number;
  season: string;
  session: string;
  questionNumber: number;
  examYear?: string;
}

/** 試験一覧・詳細の表示ラベルを生成（examYear が明示されていればそちらを優先） */
export function formatExamLabel(data: ExamSortData): string {
  if (data.examYear) return data.examYear;
  const seasonLabel = EXAM_SEASONS[data.season]?.label ?? data.season;
  const sessionLabel = EXAM_SESSIONS[data.session]?.label ?? data.session;
  return `${data.year}年 ${seasonLabel} ${sessionLabel} 問${data.questionNumber}`;
}

/** 年度(降順) > シーズン(秋→春) > 区分(午後Ⅰ→午後Ⅱ) > 問題番号(昇順) */
export function compareExams(a: { data: ExamSortData }, b: { data: ExamSortData }): number {
  if (a.data.year !== b.data.year) {
    return b.data.year - a.data.year;
  }
  const seasonA = EXAM_SEASONS[a.data.season]?.order ?? 0;
  const seasonB = EXAM_SEASONS[b.data.season]?.order ?? 0;
  if (seasonA !== seasonB) {
    return seasonB - seasonA;
  }
  const sessionA = EXAM_SESSIONS[a.data.session]?.order ?? 99;
  const sessionB = EXAM_SESSIONS[b.data.session]?.order ?? 99;
  if (sessionA !== sessionB) {
    return sessionA - sessionB;
  }
  return a.data.questionNumber - b.data.questionNumber;
}

/** entry.id（例: "sc/2025-autumn-pm-q1-oauth"）から先頭の区分フォルダ名を除いたスラッグを返す */
export function getExamSlug(id: string): string {
  return id.replace(/^(sc|ap|fe)\//, '');
}