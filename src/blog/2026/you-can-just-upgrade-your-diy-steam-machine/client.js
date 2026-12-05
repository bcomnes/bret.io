import { initMasonryGrids } from '#lib/masonry/index.js'
import { initPhotoLightbox } from '#lib/photo-gallery/lightbox.js'
import { initStlViewers } from '#lib/stl-viewer/index.js'

initMasonryGrids()
initPhotoLightbox({ gallery: '.article-layout', followSlide: true })
initStlViewers()
