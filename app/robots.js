export async function generateRobotsTxt() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: '/private/',
      },
    ],
    sitemap: 'https://www.ekotexelectrificient.com/sitemap.xml',
  };
}

export default generateRobotsTxt;
