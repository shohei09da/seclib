# seclib (`seclib.net`)

情報処理技術者試験（IPA試験）のセキュリティ過去問解説・セキュリティ用語集・最新トピックスを体系的に蓄積する技術ドキュメントサイトです。  
フレームワークに **Astro**（Content Collections / `glob` ローダー）を採用しています。

---

## 1. 開発・ビルド・デプロイコマンド

```bash
# ローカル開発サーバーの起動（http://localhost:4321）
npm run dev

# 本番用ビルド（スキーマ検証・静的ページ生成のチェック）
npm run build

# ビルド結果のローカルプレビュー
npm run preview
```

### Git 更新フロー
```bash
npm run build
git add .
git commit -m "docs: 記事追加や機能更新の内容"
git push
```

---

## 2. ディレクトリ構成

```text
seclib/
├── .vscode/
│   └── seclib.code-snippets           # 記事作成用スニペット（プロジェクトローカル配置時）
├── src/
│   ├── components/
│   │   └── Callout.astro              # 記事内のポイント・注意・補足枠
│   ├── content/
│   │   ├── exams/                     # IPA試験 過去問解説（先頭に sc- / ap- / fe-）
│   │   ├── glossary/                  # セキュリティ用語集
│   │   └── topics/                    # インシデント・制度・製品・書籍紹介
│   ├── layouts/
│   │   └── BaseLayout.astro           # 共通レイアウト
│   ├── lib/
│   │   └── constants.ts               # 区分定数・ソート関数・ラベル整形
│   ├── pages/
│   │   ├── exams/
│   │   │   ├── index.astro            # /exams/（全科目一覧・区分/年度/検索・20件表示制御）
│   │   │   └── [slug].astro           # /exams/[slug]（解説詳細ページ）
│   │   ├── glossary/
│   │   │   ├── index.astro            # /glossary/（分野ボタン＋即時検索つき一覧）
│   │   │   └── [slug].astro           # /glossary/[slug]（用語詳細ページ）
│   │   └── topics/
│   │       ├── index.astro            # /topics/（トピックス一覧）
│   │       └── [slug].astro           # /topics/[slug]（トピックス詳細ページ）
│   └── content.config.ts              # コレクションのスキーマ定義
└── README.md
```

---

## 3. ファイル命名規則（URL設計）

コンテンツのファイル名（拡張子 `.mdx` を除いた部分）がそのまま URL の末尾（スラッグ）になります。

* **基本ルール:** **半角英小文字・数字・ハイフン（`-`）のみ**を使用する（大文字・アンダースコア `_`・日本語は不可）。
* **原則不変:** 公開後のファイル名変更はリンク切れや `relatedGlossary` 参照エラーの原因になるため避ける。

| コレクション | 保存先パス | ファイル名規則 | 生成されるURL例 |
| :--- | :--- | :--- | :--- |
| **過去問解説** | `src/content/exams/` | `[sc\|ap\|fe]-YYYY-season-session-qN-theme.mdx` | `/exams/sc-2025-autumn-pm-q1-oauth` |
| **用語集** | `src/content/glossary/` | `term-name.mdx`（略称または英語） | `/glossary/oauth2` |
| **トピックス** | `src/content/topics/` | `topic-theme.mdx`（書籍は `book-...`） | `/topics/nist-csf-2` |

### 過去問ファイル名の要素定義
* `[sc|ap|fe]`: 試験区分（`sc`: 安全確保支援士 / `ap`: 応用情報 / `fe`: 基本情報）
* `YYYY`: 西暦4桁（`2026`, `2025`, `2019` ...）
* `season`: `autumn`（秋期） / `spring`（春期）
* `session`: `pm1`（午後Ⅰ） / `pm2`（午後Ⅱ） / `pm`（午後 ※R5秋以降のSC・旧制度FE） / `subject-b`（科目B ※2023春以降のFE）
* `qN`: 問題番号（`q1`, `q2`, `q3` ...）
* `theme`: 問題の主題を表す短い英語（例: `oauth`, `dnssec`, `access-control`）

---

## 4. フロントマター仕様（`src/content.config.ts`）

全コレクションで `Callout` コンポーネントのインポートパスは **`../../components/Callout.astro`** に統一されています。

### ① IPA試験 過去問解説（`exams`）
* **並び順:** 年度（降順） ＞ シーズン（秋期 → 春期） ＞ 区分（午後Ⅰ → 午後Ⅱ → 午後 → 科目B） ＞ 問題番号（昇順）
* **日付項目:** なし（ストック型コンテンツのため実施年度・回次で管理）

```yaml
---
title: "OAuth 2.0 における認可コード横取り攻撃と PKCE による対策"
examType: "sc"                      # "sc" | "ap" | "fe"
year: 2025                          # 西暦（数値）
season: "autumn"                    # "autumn" | "spring"
session: "pm"                       # "pm1" | "pm2" | "pm" | "subjectB"
questionNumber: