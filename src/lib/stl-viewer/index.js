/** @param {ParentNode} [root] */
export function initStlViewers (root = document) {
  for (const viewer of root.querySelectorAll('.stl-viewer[data-model]')) {
    const url = viewer.getAttribute('data-model')
    const preview = viewer.querySelector('.stl-viewer-preview')
    const status = viewer.querySelector('[role="status"]')
    if (!url || !(preview instanceof HTMLElement) || !status) continue

    status.textContent = 'Loading the 3D model…'
    showModel(preview, url, viewer.getAttribute('data-label') || 'Interactive 3D model').then(() => {
      status.textContent = 'Drag to rotate, scroll or pinch to zoom, and right-drag or use two fingers to pan.'
    }).catch((error) => {
      console.warn('Unable to load the STL viewer:', error)
      status.textContent = 'The 3D viewer couldn’t load.'
    })
  }
}

/** @param {HTMLElement} container @param {string} url @param {string} label */
async function showModel (container, url, label) {
  const [THREE, { OrbitControls }, { STLLoader }] = await Promise.all([
    import('three'),
    import('three/addons/controls/OrbitControls.js'),
    import('three/addons/loaders/STLLoader.js'),
  ])

  const geometry = await new STLLoader().loadAsync(url)
  geometry.center()
  geometry.computeBoundingSphere()
  const radius = geometry.boundingSphere?.radius || 1

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(40, 1, radius / 100, radius * 25)
  camera.up.set(0, 0, 1) // Use the Z-up convention common to CAD exports.
  camera.position.set(1, -1, 1.2).setLength(radius * 3.6)
  scene.add(new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x6b9ecd })))
  scene.add(new THREE.HemisphereLight(0xffffff, 0x72758a, 2.5))
  const light = new THREE.DirectionalLight(0xffffff, 3)
  light.position.copy(camera.position)
  scene.add(light)

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const canvas = renderer.domElement
  canvas.tabIndex = 0
  canvas.setAttribute('aria-label', label)
  const controls = new OrbitControls(camera, canvas)
  controls.minDistance = radius
  controls.maxDistance = radius * 10
  controls.listenToKeyEvents(canvas)

  const render = () => renderer.render(scene, camera)
  controls.addEventListener('change', render)
  container.append(canvas)
  container.hidden = false
  new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = container
    if (!width || !height) return
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    render()
  }).observe(container)
}
