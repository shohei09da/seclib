// src/lib/constants.ts
export const GLOSSARY_CATEGORIES: Record<string, string> = {
  crypto: '暗号技術・PKI',
  network: 'ネットワーク・通信',
  auth: '認証・認可',
  governance: 'ガバナンス・管理策',
  attack: '攻撃手法・脆弱性',
  defense: '防御技術・監視',
};

export const EXAM_TYPES: Record<string, { short: string; label: string }> = {
  fe: { short: 'FE', label: '基本情報技術者試験' },
  ap: { short: 'AP', label: '応用情報技術者試験' },
  sc: { short: 'SC', label: '情報処理安全確保支援士試験' },
};

export const TOPIC_TYPES: Record<string, string> = {
  incident: 'インシデント分析',
  regulation: '制度・ガイドライン',
  product: 'セキュリティ製品',
  news: 'ニュース解説',
  book: '書籍紹介',
};