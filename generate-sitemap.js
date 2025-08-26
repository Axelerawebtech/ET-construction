// generate-sitemap.js
import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream } from 'fs';

const sitemap = new SitemapStream({ hostname: 'https://evertrustbuilders.com' });

const links = [
  { url: '/', changefreq: 'monthly', priority: 1.0 },
  { url: '/about', changefreq: 'monthly', priority: 0.8 },
  { url: '/services', changefreq: 'monthly', priority: 0.8 },
  { url: '/contact', changefreq: 'monthly', priority: 0.7 },
  { url: '/blogs', changefreq: 'monthly', priority: 0.7 },
  { url: '/design-gallery', changefreq: 'monthly', priority: 0.7 },
  { url: '/recent-construction-works', changefreq: 'monthly', priority: 0.7 },
  { url: '/blogs/how-to-select-the-right-building-materials-for-your-project', changefreq: 'monthly', priority: 0.6 },
  { url: '/blogs/understanding-the-construction-timeline-what-to-expect-and-when', changefreq: 'monthly', priority: 0.6 },
  { url: '/privacy-policy', changefreq: 'yearly', priority: 0.3 },      // 👈 footer link
  { url: '/terms-and-conditions', changefreq: 'yearly', priority: 0.3 },   // 👈 footer link
];

(async () => {
  const writeStream = createWriteStream('./public/sitemap.xml');
  sitemap.pipe(writeStream);

  links.forEach(link => sitemap.write(link));

  sitemap.end();
  await streamToPromise(sitemap);
  console.log('✅ Sitemap generated at public/sitemap.xml');
})();
