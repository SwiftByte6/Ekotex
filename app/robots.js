export default function robots() {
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
    sitemap: 'https://www.ekotexelectrificient.com/sitemap.xml',
  };
}
