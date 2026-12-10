/** @import { PageInfo } from '@domstack/static/types.js' */
/** @import { LayoutChildren } from './root.layout.js' */

import test from 'node:test'
import assert from 'node:assert/strict'
import { html, render } from 'fragtml'
import rootLayout from './root.layout.js'
import articleLayout, { parentLayout as articleParent } from './article.layout.js'
import bookReviewLayout, { parentLayout as bookParent, vars as bookDefaults } from './book-review.layout.js'
import blogIndexLayout, { parentLayout as blogParent } from './blog-index.layout.js'
import redirectLayout, { parentLayout as redirectParent, vars as redirectDefaults } from './redirect.layout.js'
import globalVars from '../globals/global.vars.js'
import blogPages from '../blog.pages.js'
import { renderBlogIndexList } from '#components/blog-index-list/index.js'
import { breadcrumb } from '#components/breadcrumb/index.js'
import { topNavBar, bottomFooterBar } from '#components/top-nav-bar/index.js'

const defaults = await globalVars()

/**
 * @template {object} Vars
 * @param {Vars} vars
 * @param {LayoutChildren} [children]
 * @param {string} [path]
 */
function args (vars, children = '<p>Rendered page content</p>', path = 'blog/example') {
  const isHtmlFile = path.endsWith('.html')
  const url = path && !isHtmlFile ? `/${path}/` : `/${path}`
  const outputRelname = isHtmlFile ? path : `${path ? `${path}/` : ''}index.html`
  /** @type {PageInfo} */
  const page = {
    path,
    url,
    outputName: `/public/${outputRelname}`,
    outputRelname,
    pageFile: {
      root: '/src',
      filepath: '/src/page.html',
      relname: 'page.html',
      basename: 'page.html',
      parentName: 'src'
    },
    type: 'html',
    compose: true,
    draft: false
  }
  return {
    vars: { ...defaults, title: 'Example', ...vars },
    children,
    page,
    data: {},
    scripts: ['/client.js'],
    styles: ['/style.css']
  }
}

test('article dates preserve date-only precision', async () => {
  const dateOnly = render(await articleLayout(args({ publishDate: '2014-08-25' })))
  assert.match(dateOnly, /datetime="2014-08-25"/)
  assert.match(dateOnly, /Aug 25, 2014/)
  assert.doesNotMatch(dateOnly, /12:00|AM|PM/)

  const timestamp = render(await articleLayout(args({ publishDate: '2014-06-08T14:24:52-07:00' })))
  assert.match(timestamp, /datetime="2014-06-08T14:24:52-07:00"/)
  assert.match(timestamp, /9:24 PM/)
})

test('layouts declare their parent chains and defaults', () => {
  assert.equal(articleParent, 'root')
  assert.equal(blogParent, 'root')
  assert.equal(redirectParent, 'root')
  assert.equal(bookParent, 'article')
  assert.equal(bookDefaults.articleType, 'http://schema.org/Review')
  assert.equal(bookDefaults.bodyType, 'description')
  assert.equal(redirectDefaults.noindex, true)
})

test('root preserves trusted child HTML and escapes ordinary substitutions', async () => {
  const content = '<pre>first\n  second\n</pre>'
  const output = render(await rootLayout(args({ title: '<script>alert("x")</script>' }, content)))
  assert.ok(output.includes(content), 'preformatted child content is unchanged')
  assert.match(output, /<title>&lt;script&gt;alert\(&quot;x&quot;\)&lt;\/script&gt; \| bret\.io<\/title>/)
  assert.doesNotMatch(output, /<script>alert|&lt;pre&gt;|\[object Object\]/)
  assert.match(output, /<link rel="stylesheet" href="\/style\.css">/)
  assert.match(output, /<script src="\/client\.js" type='module'><\/script>/)
  assert.match(output, /class="markdown-body mine-layout"/)

  const nested = render(await rootLayout(args({}, html`<p>${'<unsafe>'}</p>`)))
  assert.match(nested, /<p>&lt;unsafe&gt;<\/p>/)
  assert.doesNotMatch(nested, /&amp;lt;unsafe/)
})

test('navigation names its landmark and every decorative icon link', () => {
  const output = render(topNavBar())
  assert.match(output, /<nav class="site-top-bar hide-print" aria-label="Main navigation">/)
  const iconLinks = [...output.matchAll(/<a\b([^>]*)>(<img\b[^>]*>)<\/a>/g)]
  assert.equal(iconLinks.length, 9)
  assert.deepEqual(iconLinks.map(([, attributes]) => attributes?.match(/aria-label="([^"]+)"/)?.[1]), [
    'Bret on Neocities',
    'Bret on Mastodon',
    'Bret on GitHub',
    'Contact Bret on Signal',
    'Bret on npm',
    'Bret on Bluesky',
    'Bret on X',
    'JSON Feed',
    'Atom feed'
  ])
  for (const [, , image] of iconLinks) {
    assert.ok(image)
    assert.match(image, / alt=""/)
    assert.match(image, / height="18" width="18"/)
  }
  assert.match(output, /id="mastodon"/)
  assert.match(output, /href="\/resume\/"/)
  assert.doesNotMatch(output, /mastadon|toggleTheme|light-dark-button/)
})

test('root includes a device-width viewport and the renamed footer component', async () => {
  const context = args({ githubRootUrl: 'https://github.com/bcomnes/bret.io/blob/master/src/' })
  const footer = render(bottomFooterBar({ githubRootUrl: context.vars.githubRootUrl, page: context.page }))
  const output = render(await rootLayout(context))
  assert.match(output, /<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">/)
  assert.ok(output.includes(footer))
  assert.equal((output.match(/<footer\b/g) ?? []).length, 1)
  assert.match(footer, /href="https:\/\/github\.com\/bcomnes\/bret\.io\/blob\/master\/src\/page\.html"/)
})

test('breadcrumbs default their label and escape custom labels without changing links', async () => {
  const pathSegments = ['blog', '2026', 'example']
  const output = render(breadcrumb({ pathSegments }))
  assert.match(output, /aria-label="Breadcrumb"/)
  assert.deepEqual([...output.matchAll(/href="([^"]+)"/g)].map(match => match[1]), [
    '../../../blog/', '../../2026/', './'
  ])
  const custom = render(breadcrumb({ pathSegments, label: 'Breadcrumb "top" <nav>' }))
  assert.match(custom, /aria-label="Breadcrumb &quot;top&quot; &lt;nav&gt;"/)
  assert.match(render(await blogIndexLayout(args({}))), /aria-label="Breadcrumb"/)
})

test('articles distinguish breadcrumbs and format dates consistently in en-US UTC', async () => {
  const publishDate = '2024-02-13T17:24:49.707-08:00'
  const updatedDate = '2024-02-15T09:05:00+09:00'
  const output = render(await articleLayout(args({ publishDate, updatedDate })))
  assert.deepEqual([...output.matchAll(/<nav\b[^>]*aria-label="([^"]+)"/g)].map(match => match[1]), [
    'Breadcrumb at top', 'Breadcrumb at bottom'
  ])
  assert.ok(output.indexOf('Breadcrumb at top') < output.indexOf('<article'))
  assert.ok(output.indexOf('Breadcrumb at bottom') > output.indexOf('</giscus-widget>'))
  assert.match(output, /loading="lazy"\s*><\/giscus-widget>/)
  assert.ok(output.includes(`datetime="${publishDate}"`))
  assert.ok(output.includes(`datetime="${updatedDate}"`))
  assert.match(output, /<a href="#" class="u-url">\s*Feb 14, 2024, 1:24 AM\s*<\/a>/)
  assert.match(output, />Updated Feb 15, 2024, 12:05 AM<\/time>/)
  assert.doesNotMatch(render(await articleLayout(args({}))), /<time\b/)
})

test('root emits matching canonical and Open Graph URLs for indexable pages', async () => {
  for (const siteUrl of ['https://bret.io', 'https://bret.io/']) {
    for (const [path, expected] of [
      ['', 'https://bret.io/'],
      ['blog/example', 'https://bret.io/blog/example/'],
      ['example.html', 'https://bret.io/example.html']
    ]) {
      const output = render(await rootLayout(args({ siteUrl }, '', path)))
      assert.ok(output.includes(`<meta property="og:url" content="${expected}">`))
      assert.deepEqual(output.match(/<link rel="canonical"[^>]*>/g), [`<link rel="canonical" href="${expected}">`])
      assert.ok(output.split('</head>')[0]?.includes(`<link rel="canonical" href="${expected}">`))
    }
  }
})

test('root uses the original URL as the canonical for republished articles', async () => {
  const canonicalUrl = 'https://publisher.example/interviews/example'
  const output = render(await rootLayout(args({ canonicalUrl, image: 'img/cover.jpg' }, '', 'blog/example')))
  assert.deepEqual(output.match(/<link rel="canonical"[^>]*>/g), [`<link rel="canonical" href="${canonicalUrl}">`])
  assert.ok(output.includes(`<meta property="og:url" content="${canonicalUrl}">`))
  assert.ok(output.includes('<meta property="og:image" content="https://bret.io/blog/example/img/cover.jpg">'))
})

test('root omits the self-canonical on noindex pages', async () => {
  const output = render(await rootLayout(args({ noindex: true })))
  assert.match(output, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(output, /rel="canonical"/)
})

test('book review nests through article and root without escaping or duplicating wrappers', async () => {
  const context = args({
    ...bookDefaults,
    title: 'Book <review>',
    book: {
      title: 'A <book>',
      author: 'An Author',
      ISBN: '1732265178',
      ISBN13: '9781732265172',
      OCLC: '1227304365',
      reference: { 'Book <link>': 'https://example.com/?q="book"&x=1' },
      publishDate: '2020',
      publisher: 'A Publisher'
    },
    review: { rating: 4 },
    publishDate: '2024-02-13T18:24:49.707Z'
  })
  const review = await bookReviewLayout(context)
  const article = await articleLayout({ ...context, children: review })
  const output = render(await rootLayout({ ...context, children: article }))
  assert.equal((output.match(/<html\b/g) ?? []).length, 1)
  assert.equal((output.match(/<article\b/g) ?? []).length, 1)
  assert.equal((output.match(/<giscus-widget\b/g) ?? []).length, 1)
  assert.match(output, /itemtype="http:\/\/schema\.org\/Review"/)
  assert.match(output, /<section class="e-content" itemprop="description">/)
  assert.match(output, /<p>Rendered page content<\/p>/)
  assert.match(output, /<span itemprop="name">A &lt;book&gt;<\/span>/)
  assert.match(output, /href="https:\/\/example\.com\/\?q=&quot;book&quot;&amp;x=1"/)
  assert.match(output, /<meta content="4" itemprop="ratingValue">/)
  assert.equal((output.match(/⭐️/gu) ?? []).length, 4)
  const ratingHeading = output.match(/<h3 itemprop="reviewRating"[^>]*>([\s\S]*?)<\/h3>/)?.[1]
  assert.ok(ratingHeading)
  assert.match(ratingHeading, /<span class="star-review" title="4"\s*>(?:⭐️\s*){4}<\/span>/u)
  assert.doesNotMatch(ratingHeading, /<div\b/)
  assert.doesNotMatch(output, /&lt;article|&lt;footer|\[object Object\]/)
})

test('blog lists preserve year separators, draft badges, and escaped attributes', () => {
  const posts = [
    { url: '/blog/?q="x"&a=1', title: '<script>title</script>', publishDate: '2026-02-01T00:00:00Z', draft: true },
    { url: '/blog/second/', title: 'Second', publishDate: '2026-01-01T00:00:00Z' },
    { url: '/blog/older/', title: 'Older', publishDate: '2025-01-01T00:00:00Z' }
  ]
  const output = renderBlogIndexList(posts, { yearSeparators: true })
  assert.deepEqual([...output.matchAll(/class="blog-entry h-entry"\s+data-year="(\d+)"/g)].map(match => match[1]), ['2026', '2025'])
  assert.doesNotMatch(output, /"data-year|data-year="(?:null|undefined)?"/)
  assert.match(output, /href="\/blog\/\?q=&quot;x&quot;&amp;a=1"/)
  assert.match(output, /&lt;script&gt;title&lt;\/script&gt;/)
  assert.equal((output.match(/class="blog-entry-draft draft-badge"/g) ?? []).length, 1)
  assert.doesNotMatch(renderBlogIndexList(posts), /data-year/)
})

test('generated blog indexes preserve rendered lists and archive links through nested layouts', async () => {
  const posts = [{ path: 'blog/example', url: '/blog/example/', title: 'Example', publishDate: '2026-01-01T00:00:00Z', draft: false }]
  const generated = await blogPages({
    vars: defaults,
    data: { blogPosts: posts, blogIndexes: [{ year: 2026, posts }] },
    pagesFile: {
      name: 'blog',
      path: 'blog',
      pagesFile: {
        root: '/src',
        filepath: '/src/blog.pages.js',
        relname: 'blog.pages.js',
        basename: 'blog.pages.js',
        parentName: 'src'
      }
    }
  })
  assert.ok(Array.isArray(generated))
  assert.equal(generated.length, 2)
  for (const page of generated) {
    assert.ok(page.outputName)
    assert.ok(typeof page.children === 'string')
    const context = args(page.vars, page.children, page.outputName.replace(/\/index\.html$/, ''))
    const output = render(await rootLayout({ ...context, children: await blogIndexLayout(context) }))
    assert.match(output, /<ul class="blog-index-list">/)
    assert.match(output, /<footer class="blog-index-footer">/)
    assert.match(output, /<a href="\/blog\/2026\/">2026<\/a>/)
    assert.doesNotMatch(output, /&lt;ul|&lt;footer|\[object Object\]/)
  }
})

test('redirects retain head metadata and a styled manual link', async () => {
  const context = args({ ...redirectDefaults, title: 'Redirecting…', redirectTo: '/resume/?a=1&b=2' }, '', 'cv')
  const output = render(await rootLayout({ ...context, children: await redirectLayout(context) }))
  assert.match(output, /<meta name="robots" content="noindex">/)
  assert.match(output, /<meta http-equiv="refresh" content="0;url=\/resume\/\?a=1&amp;b=2">/)
  assert.deepEqual(output.match(/<link rel="canonical"[^>]*>/g), ['<link rel="canonical" href="/resume/?a=1&amp;b=2">'])
  assert.match(output, /<main class="markdown-body mine-layout"/)
  assert.match(output, /<a href="\/resume\/\?a=1&amp;b=2">\/resume\/\?a=1&amp;b=2<\/a>/)
  assert.match(output, /<section class="redirect-page" aria-labelledby="redirect-title">/)
  assert.match(output, /<h1 id="redirect-title">Redirecting…<\/h1>/)
  assert.match(output, /<a class="redirect-continue" href="\/resume\/\?a=1&amp;b=2">Continue to page/)
  assert.match(output, /<a class="redirect-home" href="\/">Back to home<\/a>/)
  assert.equal((output.match(/<html\b/g) ?? []).length, 1)
})
