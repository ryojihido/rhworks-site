import type { APIRoute } from 'astro';
import { allWorks } from '../data/works';

// Lists every static .astro page under src/pages so new pages are included automatically.
const pageModules = import.meta.glob('./**/*.astro');

const EXCLUDED_PAGES = new Set(['./404.astro', './500.astro', './works/[slug].astro', './work-with-me/[...draft].astro']);

function toRoutePath(modulePath: string): string {
  if (modulePath.includes('[')) {
    throw new Error(
      `sitemap.xml: dynamic route "${modulePath}" needs its URLs listed explicitly in src/pages/sitemap.xml.ts`,
    );
  }
  const withoutExt = modulePath.replace(/^\.\//, '').replace(/\.astro$/, '');
  const withoutIndex = withoutExt === 'index' ? '' : withoutExt.replace(/\/index$/, '');
  return withoutIndex === '' ? '/' : `/${withoutIndex}/`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error('sitemap.xml: `site` must be set in astro.config.mjs');
  }

  const urls = Object.keys(pageModules)
    .filter((modulePath) => !modulePath.split('/').some((part) => part.startsWith('_')))
    .filter((modulePath) => !EXCLUDED_PAGES.has(modulePath))
    .map(toRoutePath)
    .concat('/work-with-me/', allWorks.map(work => work.href))
    .map(path => new URL(path, site).href)
    .sort();

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
