import PhotoSwipeLightbox from 'photoswipe/lightbox'
// @ts-expect-error The caption plugin does not publish TypeScript declarations.
import PhotoSwipeDynamicCaption from 'photoswipe-dynamic-caption-plugin'

/** @param {{ gallery: string, followSlide?: boolean }} options */
export function initPhotoLightbox ({ gallery, followSlide = false }) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const lightbox = new PhotoSwipeLightbox({
    gallery,
    children: 'a.imageSwipe',
    returnFocus: !followSlide,
    pswpModule: () => import('photoswipe'),
    showHideAnimationType: reducedMotion.matches ? 'none' : 'zoom',
    zoomAnimationDuration: reducedMotion.matches ? 0 : 333
  })

  // eslint-disable-next-line no-new
  new PhotoSwipeDynamicCaption(lightbox, {
    type: 'auto',
    captionContent: (/** @type {{ data: { element?: HTMLElement } }} */ slide) => {
      const element = slide.data.element
      const caption = element?.closest('figure')?.querySelector('figcaption')?.textContent
      const text = caption?.trim() || element?.querySelector('img')?.alt || ''
      // The caption plugin accepts HTML; keep captions and alt text inert.
      const container = document.createElement('span')
      container.textContent = text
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
