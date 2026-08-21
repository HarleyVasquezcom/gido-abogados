/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://gidoabogados.vercel.app',
  generateRobotsTxt: true,
  exclude: ['/privacidad', '/terminos', '/api/*'],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: '/api/' },
    ],
  },
  transform: async (config, path) => {
    const priorities = {
      '/': 1.0,
      '/contacto': 0.9,
      '/servicios': 0.9,
    }

    const isServicio = path.startsWith('/servicios/')
    const isBlog = path.startsWith('/blog/')

    return {
      loc: path,
      changefreq: isBlog ? 'monthly' : isServicio ? 'monthly' : 'weekly',
      priority: priorities[path] || (isServicio ? 0.8 : isBlog ? 0.6 : 0.7),
      lastmod: new Date().toISOString(),
    }
  },
}
