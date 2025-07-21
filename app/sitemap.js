// app/sitemap.js

import blogData from '../data/blogData';

export function generateSitemapEntries() {
  const baseUrl = 'https://www.ekotexelectrificient.com';
  const staticPages = [
    { url: `${baseUrl}/`, changeFrequency: 'yearly', priority: 1 },
    { url: `${baseUrl}/about-us`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/our-product`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/application`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/review`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/contact-us`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${baseUrl}/faq`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${baseUrl}/how-it-works`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${baseUrl}/installation-guide`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${baseUrl}/PrivacyPolicy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/Terms-of-service`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.7 },
  ];

  // Add dynamic blog posts
  const blogPages = (blogData || []).map(post => ({
    url: `${baseUrl}/blog/${post.slug}`,
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  return [...staticPages, ...blogPages];
}

export function generateSitemapXml(entries) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    entries
      .map(
        (entry) => `  <url>\n    <loc>${entry.url}</loc>\n    <changefreq>${entry.changeFrequency}</changefreq>\n    <priority>${entry.priority}</priority>\n    <lastmod>${new Date().toISOString()}</lastmod>\n  </url>`
      )
      .join('\n')
  }\n</urlset>`;
}

export default async function sitemap() {
  const entries = generateSitemapEntries();
  return entries.map(entry => ({
    url: entry.url,
    lastModified: new Date().toISOString(),
  }));
}
