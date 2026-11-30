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
├── src/
│   ├── components/
│   │   └── Callout.astro              # 記事内のポイント・注意・補足枠
│   ├── content/
│   │   ├── exams/                     # IPA試験 過去問解説（区分別サブフォルダ）
│   │   │   ├── sc/                    # 情報処理安全確保支援士
│   │   │   ├── ap/                    # 応用情報技術者試験
│   │   │   └── fe/                    # 基本情報技術者試験
│   │   ├── glossary/                  # セキュリティ用語集
│   │   └── topics/                    # インシデント・制度・製品・書籍紹介
│   ├── layouts/
│   │   └── BaseLayout.astro           # 共通レイアウト
│   ├── lib/
│   │   └── constants.ts               # 区分定数・ソート関数・ラベル整形・スラッグ整形
│   ├── pages/
│   │   ├── exams/
│   │   │   ├── index.astro            # /exams/（試験区分選択ハブ）
│   │   │   └── [category]/
│   │   │       ├── index.astro        # /exams/sc/ 等（区分別の全件一覧）
│   │   │       └── [slug].astro       # /exams/sc/[slug]（解説詳細ページ）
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
| **過去問解説** | `src/content/exams/[sc\|ap\|fe]/` | `YYYY-season-session-qN-theme.mdx` | `/exams/sc/2025-autumn-pm-q1-oauth` |
| **用語集** | `src/content/glossary/` | `term-name.mdx`（略称または英語） | `/glossary/oauth2` |
| **トピックス** | `src/content/topics/` | `topic-theme.mdx`（書籍は `book-...`） | `/topics/nist-csf-2` |

### 過去問ファイル名の要素定義
* `YYYY`: 西暦4桁（`2026`, `2025`, `2024` ...）
* `season`: `autumn`（秋期） / `spring`（春期）
* `session`: `pm1`（午後Ⅰ） / `pm2`（午後Ⅱ） / `pm`（午後 ※R5秋以降のSC試験） / `subject-b`（科目B ※FE試験）
* `qN`: 問題番号（`q1`, `q2`, `q3` ...）
* `theme`: 問題の主題を表す短い英語（例: `oauth`, `dnssec`, `zero-trust`）

---

## 4. フロントマター仕様（`src/content.config.ts`）

### ① IPA試験 過去問解説（`exams`）
* **並び順:** 年度（降順） ＞ シーズン（秋期 → 春期） ＞ 区分（午後Ⅰ → 午後Ⅱ → 午後 → 科目B） ＞ 問題番号（昇順）
* **Callout インポートパス:** `../../../components/Callout.astro`（階層が1つ深いため `../` が3つ）

```yaml
---
title: "OAuth 2.0 における認可コード横取り攻撃と PKCE による対策"
examType: "sc"                     # "sc" | "ap" | "fe"
year: 2025                         # 西暦（数値）
season: "autumn"                   # "autumn" | "spring"
session: "pm"                      # "pm1" | "pm2" | "pm" | "subjectB"
questionNumber: 1                  # 問題番号（数値）
themeTags: ["OAuth 2.0", "PKCE"]   # テーマタグ配列
relatedGlossary: ["oauth2", "pkce"] # 関連用語のファイル名（拡張子なし・省略可）
draft: false                       # true にすると本番ビルドから除外
---
import Callout from '../../../components/Callout.astro';
```

### ② セキュリティ用語集（`glossary`）
* **並び順:** `reading`（なければ `title`）による五十音・アルファベット順
* **Callout インポートパス:** `../../components/Callout.astro`

```yaml
---
title: "PKCE"
reading: "ぴーけーしーいー"          # ソート・検索用よみがな（省略可）
category: "auth"                   # "crypto" | "network" | "auth" | "governance" | "attack" | "defense"
summary: "認可コード横取り攻撃を防ぐための OAuth 2.0 拡張仕様。"
draft: false
---
import Callout from '../../components/Callout.astro';
```

#### 用語カテゴリの振り分け基準
| キー | 表示名 | 主な対象領域 |
| :--- | :--- | :--- |
| `crypto` | 暗号技術・PKI | 共通鍵・公開鍵暗号、ハッシュ、デジタル署名、PKI、電子証明書、PQC |
| `network` | ネットワーク・通信 | DNS/DNSSEC、BGP、VPN、FW、プロキシ、ゼロトラスト、SASE、TLS |
| `auth` | 認証・認可 | OAuth 2.0、OIDC、SAML、パスキー（FIDO2）、MFA、IAM、アクセス制御 |
| `attack` | 攻撃手法・脆弱性 | XSS、SQLi、CSRF、SSRF、ランサムウェア、サプライチェーン攻撃 |
| `defense` | 防御技術・監視 | WAF、EDR、SIEM/SOAR、IDS/IPS、CSP、SBOM、脆弱性診断 |
| `governance` | ガバナンス・管理策 | ISMS、リスク評価、CSIRT、インシデント対応、BCP、関連法規 |

### ③ トピックス（`topics`）
* **並び順:** `publishedAt`（公開日）の降順
* **Callout インポートパス:** `../../components/Callout.astro`

```yaml
---
title: "NIST CSF 2.0 の改訂ポイントとガバナンス機能の追加"
topicType: "regulation"            # "incident" | "regulation" | "product" | "news" | "book"
publishedAt: 2026-11-30            # 公開日（YYYY-MM-DD）
draft: false
---
import Callout from '../../components/Callout.astro';
```

---

## 5. 記事執筆用 VS Code スニペット

`.mdx` ファイル内で以下のプレフィックスを入力し `Tab` キーを押すとテンプレートが展開されます。

* `sec-exam` : IPA試験 過去問解説のテンプレートを挿入
* `sec-glossary` : セキュリティ用語集のテンプレートを挿入
* `sec-topic` : トピックスのテンプレートを挿入
* `sec-callout` : `<Callout>` ボックスを挿入