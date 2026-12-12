# RESON Music

音楽配信・アーティスト支援プラットフォーム。Next.js App Router、TypeScript、Supabase を中心に実装しています。

## ディレクトリ構成

```text
.
├── app/                 # ページ・API（Next.js App Router）
│   ├── [locale]/        # 多言語対応UI
│   └── api/             # サーバーAPI
├── components/          # 共有UI
├── lib/                 # ドメインロジック・外部サービス連携
├── i18n/                # 国際化設定
├── messages/            # 翻訳カタログ
├── public/              # 静的アセット
├── tests/               # アプリケーションのテスト
│   ├── unit/            # Jest（機能別）
│   ├── sql/             # DB統合テスト
│   └── e2e/             # Playwright（独立パッケージ）
│       ├── specs/       # E2Eテスト
│       └── visual-baselines/
├── storybook/           # UIカタログ・コンポーネントテスト
├── supabase/            # DB設定・マイグレーション
├── scripts/             # 開発・ビルド補助
├── docs/                # 技術文書
└── .github/workflows/   # CI/CD
```

## ローカル開発

Node.js 20 以上を使用します。

```bash
npm ci
npm run dev
```

ブラウザで http://localhost:3000 を開きます。認証・データベース等を使用するには、対応するサービスのローカル環境と環境変数を設定してください。

## 検証

```bash
npm run lint
npm run typecheck
npm test -- --runInBand
npm run build
```

- [Playwright E2E の実行手順](tests/e2e/README.md)
- [SQL統合テスト](tests/sql/)：決済・会計マイグレーションの回帰検証（GitHub Actions の決済・会計チェックで実行）。
- [Storybook](storybook/README.md)：独立したUIカタログとコンポーネントテスト。

## 技術文書

- [EU向け提供の準備状況](docs/eu-readiness.md)
- [国際化](docs/i18n.md)
- [オフライン再生](docs/offline-playback.md)
- [二次元音楽メタデータ](docs/two-dimensional-music.md)
- [実装コンテキスト](CLAUDE.md)
- [セキュリティポリシー](SECURITY.md)
