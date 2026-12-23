// blume.config.ts
import { defineConfig } from "blume";
import { pagefind } from "blume/search";

// GitHub Actions上（デプロイ時）かどうかの判定
const isProd = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  title: "My Docs",

  // GitHub Pagesのリポジトリ名に合わせて設定
  description: "Documentation powered by Blume.",

  // 日本語OGP画像の文字化け防止（自前のOGP画像を使う場合もfalse）
  seo: {
    og: {
      enabled: false,
    },
  },

  // Pagefindに日本語サイトとして認識させる（CJK単語分割の有効化）
  i18n: {
    defaultLocale: "ja",
    locales: [{ code: "ja", label: "日本語" }],
  },

  // HTMLのH2見出し構造をセクション単位でインデックス化するPagefindを有効化
  search: pagefind(),

  deployment: {
    // ⭕️ GitHub Pages（本番）の時は "/my-docs"、ローカルの時は空文字または未指定（ルート）にします
    base: isProd ? "/my-docs" : "",

    // ⭕️ GitHub Pages（本番）の時は完全なURL、ローカルの時はローカルサーバーのURLにします
    site: isProd
      ? "https://wagner-axis.github.io"
      : "http://localhost:4321",
  },
});