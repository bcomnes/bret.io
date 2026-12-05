import { initMasonryGrids } from '#lib/masonry/index.js'
import { initPhotoLightbox } from '#lib/photo-gallery/lightbox.js'

initMasonryGrids()
initPhotoLightbox({ gallery: '.article-layout', followSlide: true })
