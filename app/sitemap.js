// app/sitemap.js

import blogData from '../data/blogData';

export function generateSitemapEntries() {
  const baseUrl = 'https://www.ekotexelectrificient.com';
  const staticPages = [
    { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about-us`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/our-product`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/application`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/application/Residential`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/application/Commercial`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/application/Industrial`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/application/Agricultural`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/review`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact-us`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/faq`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/how-it-works`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/installation-guide`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/branches`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/certificate`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/PrivacyPolicy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/Terms-of-service`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/solutions/hard-water-solution-housing-societies`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/solutions/borewell-water-scaling-solution`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/solutions/pipeline-descaling-system-apartments`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/solutions/salt-free-water-softener-buildings`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/solutions/industrial-anti-scaling-systems`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/solutions/anti-gravity-water-descaling-system`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/solutions/hard-water-solution-housing-societies-mumbai`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/solutions/electronic-water-descaler`, changeFrequency: 'monthly', priority: 0.9 },
  ];

  // Add dynamic blog posts
  const blogPages = (blogData || []).map(post => ({
    url: `${baseUrl}/blog/${post.slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}

export function generateSitemapXml(entries) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries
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
