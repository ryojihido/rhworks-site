# RHworks - Official Portfolio Site
氷堂リョージ（Ryoji Hido）の公式ポートフォリオサイトのソースコードです。

## URL
- https://edenthedoors.com

## Tech Stack
- **Framework**: [Astro](https://astro.build/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Interactions**: [Alpine.js](https://alpinejs.dev/)
- **Hosting**: GitHub Pages
- **DNS / CDN**: Cloudflare

## Deployment
GitHub Actionsを使用して、`main` ブランチへのプッシュ時に自動的にデプロイされます。

次の設定はリポジトリではなく Cloudflare 側で管理しています。

- `robots.txt` の AI ボット規則と Content-Signal（`public/robots.txt` の内容は、その後ろに追記されます）
- トップページの `Link` レスポンスヘッダー（`/sitemap.xml` と `/llms.txt` を案内）

## Usage and Rights
このリポジトリは、サイト実装とオリジナル作品コンテンツを含むため、利用条件を分けて明示しています。

- サイトの構成や実装は、参考・改変して利用できます
- 作品画像、文章、キャラクター、ブランド要素などのオリジナルコンテンツは、原則として無断利用できません
- `αβlab` で配布している画像は、`αβlab` の利用規約に従う範囲で利用できます

詳細は [LICENSE.md](./LICENSE.md) を参照してください。

## Third-Party Licenses
このプロジェクトで利用しているオープンソース依存関係のライセンス表記は、[THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md) にまとめています。
