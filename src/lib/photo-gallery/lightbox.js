import PhotoSwipeLightbox from 'photoswipe/lightbox'
// @ts-expect-error The caption plugin does not publish TypeScript declarations.
import PhotoSwipeDynamicCaption from 'photoswipe-dynamic-caption-plugin'
import { addVideoSlides, videoSlideOptions } from './video-plugin.js'

/**
 * Rebuild a caption as text and HTTP(S) links so PhotoSwipe never receives arbitrary caption markup.
 *
 * @param {Node} source Caption node or subtree to read.
 * @param {HTMLElement} target Container to receive the rebuilt content.
 */
function appendCaptionContent (source, target) {
  for (const child of source.childNodes) {
    if (child.nodeType === Node.TEXT_NODE) {
      target.append(child.textContent ?? '')
    } else if (child instanceof HTMLAnchorElement && ['http:', 'https:'].includes(child.protocol) && child.hasAttribute('href')) {
      const link = document.createElement('a')
      link.href = child.href
      link.rel = child.rel
      link.textContent = child.textContent
      target.append(link)
    } else if (child instanceof HTMLElement) {
      appendCaptionContent(child, target)
    }
  }
}

/**
 * Enable PhotoSwipe for `a.imageSwipe` links, with captions, video slides, and reduced-motion support.
 *
 * @param {object} options Gallery settings.
 * @param {string} options.gallery Selector for the gallery container.
 * @param {boolean} [options.followSlide=false] Keep the underlying page aligned with the active slide and return focus to that slide's thumbnail on close.
 */
export function initPhotoLightbox ({ gallery, followSlide = false }) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const lightbox = new PhotoSwipeLightbox({
    gallery,
    children: 'a.imageSwipe',
    returnFocus: !followSlide,
    pswpModule: () => import('photoswipe'),
    ...videoSlideOptions,
    showHideAnimationType: reducedMotion.matches ? 'none' : 'zoom',
    zoomAnimationDuration: reducedMotion.matches ? 0 : 333
  })

  addVideoSlides(lightbox)

  // eslint-disable-next-line no-new
  new PhotoSwipeDynamicCaption(lightbox, {
    type: 'auto',
    captionContent: (/** @type {{ data: { element?: HTMLElement } }} */ slide) => {
      const element = slide.data.element
      const caption = element?.closest('figure')?.querySelector('figcaption')

      const container = document.createElement('span')
      if (caption?.textContent?.trim()) appendCaptionContent(caption, container)
      else container.textContent = element?.querySelector('img')?.alt || ''
      return container.innerHTML
    }
  })

  if (followSlide) {
    lightbox.on('beforeOpen', () => {
      const viewer = lightbox.pswp
      if (!viewer) return

      // Arrow buttons and keyboard shortcuts share these navigation actions.
      viewer.next = () => { viewer.mainScroll.moveIndexBy(1, !reducedMotion.matches) }
      viewer.prev = () => { viewer.mainScroll.moveIndexBy(-1, !reducedMotion.matches) }

      const scrollToSlide = () => {
        viewer.currSlide?.data.element?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      }
      // Don't move the opening thumbnail while PhotoSwipe measures it for the zoom.
      viewer.on('change', () => {
        if (viewer.opener.isOpen) scrollToSlide()
      })
      viewer.on('close', scrollToSlide)
      viewer.on('destroy', () => {
        viewer.currSlide?.data.element?.focus({ preventScroll: true })
      })
    })
  }

  lightbox.init()
}
