export async function generateRobotsTxt() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/private/',
          '/api/',
          '/admin/',
          '/dashboard/',
          '/server/',
          '/.well-known/',
        ],
      },
    ],
    sitemap: 'https://www.ekotexelectrificient.com/api/sitemap.xml',
  };
}

export default generateRobotsTxt;
