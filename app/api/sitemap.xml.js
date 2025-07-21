import { generateSitemapEntries, generateSitemapXml } from '../sitemap';

export async function GET(req) {
  const entries = generateSitemapEntries();
  const xml = generateSitemapXml(entries);
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
} 