/** @import PhotoSwipeLightbox from 'photoswipe/lightbox' */

/**
 * Let videos scale up to the available space without cropping, while keeping PhotoSwipe's default fit for photos.
 *
 * @satisfies {import('photoswipe').PhotoSwipeOptions}
 */
export const videoSlideOptions = {
  initialZoomLevel: ({ itemData, panAreaSize, elementSize, fit }) => {
    if (itemData?.type !== 'video' || !panAreaSize || !elementSize) return fit
    return Math.min(panAreaSize.x / elementSize.x, panAreaSize.y / elementSize.y)
  }
}

/**
 * Register native playback for `data-pswp-type="video"` slides. Videos autoplay muted when active,
 * pause on navigation or close, and keep their native controls usable without triggering swipe gestures.
 *
 * @param {PhotoSwipeLightbox} lightbox Lightbox instance to extend before initialization.
 */
export function addVideoSlides (lightbox) {
  lightbox.on('contentLoad', event => {
    const { content } = event
    if (content.type !== 'video') return
    event.preventDefault()
    if (content.element) return

    const player = document.createElement('video')
    player.controls = true
    player.playsInline = true
    player.muted = true
    player.preload = 'metadata'
    if (content.data.msrc) player.poster = content.data.msrc
    player.setAttribute('aria-label', content.data.alt || 'Gallery video')

    const container = document.createElement('div')
    container.className = 'pswp__content pswp-video-slide'
    container.append(player)
    content.element = container
  })

  lightbox.on('contentActivate', ({ content }) => {
    const player = content.element?.querySelector('video')
    if (!player || !content.data.src) return
    if (!player.hasAttribute('src')) player.src = content.data.src
    // Keep native controls available if the browser blocks autoplay or navigation interrupts it.
    player.play().catch(() => {})
  })
  lightbox.on('contentDeactivate', ({ content }) => content.element?.querySelector('video')?.pause())
  lightbox.on('close', () => lightbox.pswp?.currSlide?.content.element?.querySelector('video')?.pause())
  lightbox.on('pointerDown', event => {
    // Let the browser handle input on the native player rather than starting a swipe.
    if (event.originalEvent.target instanceof HTMLVideoElement) event.preventDefault()
  })
}
