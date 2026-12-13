import { create } from 'xmlbuilder2'

/** @import { DataDeps, AsyncTemplateFunction } from '@domstack/static/types.js' */
/** @import { SitemapData } from './global.data.js' */

/** @satisfies {DataDeps<SitemapData>} */
export const dataDeps = ['sitemapUrls']

/** @type {AsyncTemplateFunction<{
 *  siteName: string,
 *  description: string,
 *  siteUrl: string,
 *  authorName: string,
 *  authorUrl: string,
 *  authorImgUrl: string
 *  layout: string,
 *  publishDate: string
 *  title: string,
 *  noindex?: boolean
 * }, SitemapData>} */
export default async ({
  vars: {
    siteUrl
  },
  data: { sitemapUrls }
}) => {
  const sitemapObj = {
    urlset: {
      '@xmlns': 'http://www.sitemaps.org/schemas/sitemap/0.9',
      url: sitemapUrls.map(url => ({
        loc: `${siteUrl}${url}`
      }))
    }
  }
  return create({ encoding: 'utf-8' }, sitemapObj).end({ prettyPrint: true })
}
