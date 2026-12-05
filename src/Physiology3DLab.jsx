import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import './Physiology3DLab.css'

const organelleInfo = {
  wall: {
    name: 'الجدار الخلوي',
    function: 'طبقة خارجية صلبة تتكون أساسًا من السليلوز، تدعم الخلية النباتية وتحميها وتحافظ على شكلها.'
  },
  membrane: {
    name: 'الغشاء البلازمي',
    function: 'غشاء شبه منفذ ينظم دخول المواد إلى الخلية وخروجها منها.'
  },
  vacuole: {
    name: 'الفجوة العصارية',
    function: 'تخزن الماء والأملاح والمواد المختلفة، وتساعد في الحفاظ على ضغط الامتلاء داخل الخلية.'
  },
  nucleus: {
    name: 'النواة',
    function: 'تحتوي على المادة الوراثية DNA وتتحكم في كثير من أنشطة الخلية.'
  },
  nucleolus: {
    name: 'النوية',
    function: 'تشارك في تصنيع وحدات الريبوسومات داخل النواة.'
  },
  chloroplast: {
    name: 'البلاستيدة الخضراء',
    function: 'تحتوي على الكلوروفيل، وتتم بداخلها عملية البناء الضوئي.'
  },
  mitochondria: {
    name: 'الميتوكوندريا',
    function: 'الموقع الرئيسي للتنفس الخلوي وإنتاج معظم طاقة الخلية في صورة ATP.'
  },
  er: {
    name: 'الشبكة الإندوبلازمية',
    function: 'الشبكة الخشنة تشارك في تصنيع ونقل البروتينات، والملساء تشارك في تصنيع الدهون ووظائف أخرى.'
  },
  golgi: {
    name: 'جهاز جولجي',
    function: 'يعدل البروتينات والدهون ويصنفها ويغلفها في حويصلات لنقلها.'
  },
  amyloplast: {
    name: 'الأميلوبلاست',
    function: 'بلاستيدة عديمة اللون تختص بتكوين وتخزين حبيبات النشا.'
  },
  ribosome: {
    name: 'الريبوسومات',
    function: 'المواقع المسؤولة عن بناء البروتينات.'
  },
  lysosome: {
    name: 'الجسيمات الحالّة',
    function: 'تحتوي على إنزيمات تساعد في هضم المواد والتخلص من المكونات التالفة.'
  },
  centriole: {
    name: 'المريكزات',
    function: 'تسهم في تنظيم الأنابيب الدقيقة وتكوين مغزل الانقسام في الخلايا التي تحتوي عليها.'
  },
  cytoplasm: {
    name: 'السيتوبلازم',
    function: 'مادة شبه هلامية توجد داخل الخلية وتحيط بالعضيات، وتحدث فيها تفاعلات حيوية عديدة.'
  }
}

function addOrgan(scene, geometry, material, position, scale, key, clickable = true) {
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(...position)
  mesh.scale.set(...scale)
  mesh.userData.organelle = clickable ? key : null
  scene.add(mesh)
  return mesh
}

function createPlantCell(scene, clickableObjects) {
  const wallMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x83b96b,
    transparent: true,
    opacity: 0.24,
    roughness: 0.35,
    side: THREE.DoubleSide,
    depthWrite: false
  })

  const membraneMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe5c66e,
    transparent: true,
    opacity: 0.28,
    roughness: 0.25,
    side: THREE.DoubleSide,
    depthWrite: false
  })

  const cytoplasmMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xd9b96b,
    transparent: true,
    opacity: 0.13,
    side: THREE.DoubleSide,
    depthWrite: false
  })

  const outer = addOrgan(
    scene,
    new THREE.SphereGeometry(1, 64, 48),
    wallMaterial,
    [0, 0, 0],
    [2.25, 1.45, 1.35],
    'wall'
  )
  clickableObjects.push(outer)

  const membrane = addOrgan(
    scene,
    new THREE.SphereGeometry(1, 64, 48),
    membraneMaterial,
    [0, 0, 0],
    [2.12, 1.34, 1.25],
    'membrane'
  )
  clickableObjects.push(membrane)

  addOrgan(
    scene,
    new THREE.SphereGeometry(1, 48, 32),
    cytoplasmMaterial,
    [0, 0, 0],
    [2.02, 1.26, 1.17],
    'cytoplasm',
    false
  )

  const vacuole = addOrgan(
    scene,
    new THREE.SphereGeometry(1, 48, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0x55bde0,
      transparent: true,
      opacity: 0.48,
      roughness: 0.18,
      transmission: 0.12
    }),
    [0.15, -0.05, -0.12],
    [1.25, 0.82, 0.83],
    'vacuole'
  )
  clickableObjects.push(vacuole)

  const nucleus = addOrgan(
    scene,
    new THREE.SphereGeometry(1, 48, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0x8051b9,
      roughness: 0.3,
      metalness: 0.05
    }),
    [-1.05, 0.25, 0.72],
    [0.48, 0.43, 0.4],
    'nucleus'
  )
  clickableObjects.push(nucleus)

  const nucleolus = addOrgan(
    scene,
    new THREE.SphereGeometry(1, 32, 24),
    new THREE.MeshStandardMaterial({ color: 0xd9a0e9 }),
    [-1.13, 0.22, 1.02],
    [0.16, 0.16, 0.13],
    'nucleolus'
  )
  clickableObjects.push(nucleolus)

  const chloroplastMaterial = new THREE.MeshStandardMaterial({
    color: 0x279b55,
    roughness: 0.35
  })
  const thylakoidMaterial = new THREE.MeshStandardMaterial({
    color: 0x9be078,
    roughness: 0.4
  })

  const chloroplastPositions = [
    [-1.35, 0.75, -0.25],
    [0.95, 0.88, 0.15],
    [1.55, 0.1, -0.35],
    [-1.5, -0.75, -0.1],
    [0.8, -0.95, 0.15],
    [-0.3, 1.08, -0.25]
  ]

  chloroplastPositions.forEach((position, index) => {
    const chloroplast = addOrgan(
      scene,
      new THREE.SphereGeometry(1, 32, 24),
      chloroplastMaterial,
      position,
      [0.35, 0.19, 0.23],
      'chloroplast'
    )
    chloroplast.rotation.z = index % 2 ? 0.5 : -0.35
    clickableObjects.push(chloroplast)

    for (let i = -1; i <= 1; i++) {
      const disk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.075, 0.075, 0.035, 20),
        thylakoidMaterial
      )
      disk.rotation.x = Math.PI / 2
      disk.position.set(i * 0.12, 0, 0.19)
      chloroplast.add(disk)
    }
  })

  const mitochondriaMaterial = new THREE.MeshStandardMaterial({
    color: 0xd66b45,
    roughness: 0.4
  })

  ;[
    [-0.1, 0.8, 0.72],
    [1.1, -0.55, 0.7],
    [-1.55, -0.1, 0.5]
  ].forEach((position, index) => {
    const mito = addOrgan(
      scene,
      new THREE.SphereGeometry(1, 32, 24),
      mitochondriaMaterial,
      position,
      [0.34, 0.16, 0.17],
      'mitochondria'
    )
    mito.rotation.z = index * 0.65
    clickableObjects.push(mito)

    const innerLine = new THREE.Mesh(
      new THREE.TorusGeometry(0.19, 0.025, 8, 32),
      new THREE.MeshStandardMaterial({ color: 0xffc08a })
    )
    innerLine.scale.set(1, 0.45, 1)
    innerLine.position.copy(mito.position)
    innerLine.rotation.z = mito.rotation.z
    scene.add(innerLine)
  })

  const starchMaterial = new THREE.MeshStandardMaterial({ color: 0xe7c77a })
  ;[
    [-0.9, -0.7, -0.65],
    [0.15, 0.85, -0.7],
    [1.15, 0.55, -0.65]
  ].forEach(position => {
    const starch = addOrgan(
      scene,
      new THREE.SphereGeometry(1, 24, 16),
      starchMaterial,
      position,
      [0.2, 0.16, 0.14],
      'amyloplast'
    )
    clickableObjects.push(starch)
  })

  const golgiMaterial = new THREE.MeshStandardMaterial({ color: 0xe0a04e })
  for (let i = 0; i < 5; i++) {
    const layer = new THREE.Mesh(
      new THREE.TorusGeometry(0.25 + i * 0.025, 0.045, 10, 40),
      golgiMaterial
    )
    layer.scale.set(1.2, 0.45, 0.6)
    layer.position.set(-0.2, -0.75 + i * 0.07, 0.85)
    layer.rotation.x = 0.5
    layer.userData.organelle = 'golgi'
    scene.add(layer)
    clickableObjects.push(layer)
  }

  const erMaterial = new THREE.MeshStandardMaterial({ color: 0x9a83c7 })
  const erPoints = [
    new THREE.Vector3(-1.45, 0.15, 0.85),
    new THREE.Vector3(-0.95, -0.2, 0.95),
    new THREE.Vector3(-0.45, 0.0, 0.9),
    new THREE.Vector3(-0.2, 0.4, 0.75)
  ]
  const erCurve = new THREE.CatmullRomCurve3(erPoints)
  const erMesh = new THREE.Mesh(
    new THREE.TubeGeometry(erCurve, 40, 0.045, 8, false),
    erMaterial
  )
  erMesh.userData.organelle = 'er'
  scene.add(erMesh)
  clickableObjects.push(erMesh)

  const ribosomeMaterial = new THREE.MeshStandardMaterial({ color: 0x594b7a })
  ;[
    [-0.7, 0.45, 1.02],
    [-0.5, -0.25, 1.02],
    [-1.3, -0.2, 0.98],
    [0.25, 0.65, 0.95],
    [0.45, -0.65, 0.95]
  ].forEach(position => {
    const ribosome = addOrgan(
      scene,
      new THREE.SphereGeometry(0.045, 12, 10),
      ribosomeMaterial,
      position,
      [1, 1, 1],
      'ribosome'
    )
    clickableObjects.push(ribosome)
  })
}

function createAnimalCell(scene, clickableObjects) {
  const membrane = addOrgan(
    scene,
    new THREE.SphereGeometry(1, 64, 48),
    new THREE.MeshPhysicalMaterial({
      color: 0xe7a1a1,
      transparent: true,
      opacity: 0.28,
      roughness: 0.25,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    [0, 0, 0],
    [1.85, 1.35, 1.25],
    'membrane'
  )
  clickableObjects.push(membrane)

  const cytoplasm = addOrgan(
    scene,
    new THREE.SphereGeometry(1, 48, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0xe9b8a0,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    [0, 0, 0],
    [1.73, 1.25, 1.15],
    'cytoplasm',
    false
  )
  clickableObjects.push(cytoplasm)

  const nucleus = addOrgan(
    scene,
    new THREE.SphereGeometry(1, 48, 32),
    new THREE.MeshStandardMaterial({ color: 0x8052b5, roughness: 0.3 }),
    [-0.35, 0.2, 0.55],
    [0.53, 0.48, 0.43],
    'nucleus'
  )
  clickableObjects.push(nucleus)

  const nucleolus = addOrgan(
    scene,
    new THREE.SphereGeometry(1, 24, 20),
    new THREE.MeshStandardMaterial({ color: 0xdca0e9 }),
    [-0.45, 0.2, 0.91],
    [0.17, 0.16, 0.13],
    'nucleolus'
  )
  clickableObjects.push(nucleolus)

  const mitoMaterial = new THREE.MeshStandardMaterial({ color: 0xd66b45 })
  ;[
    [0.85, 0.65, 0.35],
    [0.95, -0.55, 0.5],
    [-1.1, -0.55, 0.35],
    [-1.15, 0.65, 0.25]
  ].forEach((position, index) => {
    const mito = addOrgan(
      scene,
      new THREE.SphereGeometry(1, 32, 24),
      mitoMaterial,
      position,
      [0.34, 0.16, 0.17],
      'mitochondria'
    )
    mito.rotation.z = index * 0.7
    clickableObjects.push(mito)
  })

  const lysosomeMaterial = new THREE.MeshStandardMaterial({ color: 0xe5bd53 })
  ;[
    [0.55, 0.15, 0.9],
    [1.2, 0.15, -0.25],
    [-0.85, -0.85, 0.7],
    [0.15, -0.85, 0.75]
  ].forEach(position => {
    const lysosome = addOrgan(
      scene,
      new THREE.SphereGeometry(1, 24, 20),
      lysosomeMaterial,
      position,
      [0.15, 0.15, 0.15],
      'lysosome'
    )
    clickableObjects.push(lysosome)
  })

  const golgiMaterial = new THREE.MeshStandardMaterial({ color: 0xe0a04e })
  for (let i = 0; i < 5; i++) {
    const layer = new THREE.Mesh(
      new THREE.TorusGeometry(0.24 + i * 0.025, 0.04, 10, 40),
      golgiMaterial
    )
    layer.scale.set(1.2, 0.45, 0.6)
    layer.position.set(0.2, -0.5 + i * 0.07, 0.95)
    layer.rotation.x = 0.5
    layer.userData.organelle = 'golgi'
    scene.add(layer)
    clickableObjects.push(layer)
  }

  const erCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.8, 0.3, 0.9),
    new THREE.Vector3(-0.5, -0.2, 0.95),
    new THREE.Vector3(0.1, -0.1, 0.9),
    new THREE.Vector3(0.3, 0.35, 0.8)
  ])
  const er = new THREE.Mesh(
    new THREE.TubeGeometry(erCurve, 40, 0.05, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x9a83c7 })
  )
  er.userData.organelle = 'er'
  scene.add(er)
  clickableObjects.push(er)

  const centrioleMaterial = new THREE.MeshStandardMaterial({ color: 0x4e9da5 })
  const centriole1 = addOrgan(
    scene,
    new THREE.CylinderGeometry(0.11, 0.11, 0.48, 24),
    centrioleMaterial,
    [0.95, 0.35, 0.9],
    [1, 1, 1],
    'centriole'
  )
  centriole1.rotation.z = Math.PI / 2
  clickableObjects.push(centriole1)

  const centriole2 = addOrgan(
    scene,
    new THREE.CylinderGeometry(0.11, 0.11, 0.48, 24),
    centrioleMaterial,
    [1.18, 0.35, 0.9],
    [1, 1, 1],
    'centriole'
  )
  centriole2.rotation.x = Math.PI / 2
  clickableObjects.push(centriole2)

  const ribosomeMaterial = new THREE.MeshStandardMaterial({ color: 0x594b7a })
  ;[
    [-1.2, 0.1, 0.9],
    [-0.8, -0.6, 0.95],
    [0.45, 0.75, 0.9],
    [1.2, -0.2, 0.85],
    [-0.1, -0.85, 0.8]
  ].forEach(position => {
    const ribosome = addOrgan(
      scene,
      new THREE.SphereGeometry(0.045, 12, 10),
      ribosomeMaterial,
      position,
      [1, 1, 1],
      'ribosome'
    )
    clickableObjects.push(ribosome)
  })
}

export default function Physiology3DLab() {
  const mountRef = useRef(null)
  const [cellType, setCellType] = useState('plant')
  const [selectedOrganelle, setSelectedOrganelle] = useState('')

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x101015)

    const camera = new THREE.PerspectiveCamera(
      42,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 0.7, 6.8)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    mount.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.minDistance = 3.5
    controls.maxDistance = 11
    controls.enablePan = true

    scene.add(new THREE.AmbientLight(0xffffff, 2.1))

    const keyLight = new THREE.DirectionalLight(0xffffff, 3)
    keyLight.position.set(4, 5, 6)
    scene.add(keyLight)

    const fillLight = new THREE.PointLight(0x6b91ff, 18, 15)
    fillLight.position.set(-4, 2, 3)
    scene.add(fillLight)

    const rimLight = new THREE.PointLight(0xffd28a, 12, 15)
    rimLight.position.set(2, -3, -3)
    scene.add(rimLight)

    const clickableObjects = []

    if (cellType === 'plant') {
      createPlantCell(scene, clickableObjects)
    } else {
      createAnimalCell(scene, clickableObjects)
    }

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()

    const handleClick = event => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(clickableObjects, false)

      if (hits.length > 0) {
        const key = hits[0].object.userData.organelle
        if (key) setSelectedOrganelle(key)
      }
    }

    renderer.domElement.addEventListener('click', handleClick)

    let animationId
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (!mount) return
      const width = mount.clientWidth
      const height = mount.clientHeight
      if (!width || !height) return

      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      renderer.domElement.removeEventListener('click', handleClick)
      controls.dispose()

      scene.traverse(object => {
        if (object.geometry) object.geometry.dispose()
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose())
          } else {
            object.material.dispose()
          }
        }
      })

      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [cellType])

  const selectedInfo = selectedOrganelle
    ? organelleInfo[selectedOrganelle]
    : null

  return (
    <section className="physiology-lab" dir="rtl">
      <header className="physiology-header">
        <span className="physiology-eyebrow">PHYSIOLOGY 3D LAB</span>
        <h2>معمل فسيولوجيا النبات</h2>
        <p>استكشفي تركيب الخلية وعضياتها في نموذج ثلاثي الأبعاد</p>
      </header>

      <div className="physiology-cell-switch">
        <button
          className={cellType === 'plant' ? 'active' : ''}
          onClick={() => {
            setCellType('plant')
            setSelectedOrganelle('')
          }}
        >
          🌿 الخلية النباتية
        </button>

        <button
          className={cellType === 'animal' ? 'active' : ''}
          onClick={() => {
            setCellType('animal')
            setSelectedOrganelle('')
          }}
        >
          🔬 الخلية الحيوانية
        </button>
      </div>

      <div className="physiology-model-card">
        <div className="physiology-model-title">
          {cellType === 'plant' ? 'نموذج الخلية النباتية' : 'نموذج الخلية الحيوانية'}
        </div>

        <div className="physiology-canvas" ref={mountRef} />

        <div className="physiology-controls-hint">
          اسحبي لتدوير المجسم • استخدمي إصبعين أو عجلة الفأرة للتكبير والتصغير • اضغطي على العضية لاستكشافها
        </div>
      </div>

      <div className="physiology-info-card">
        {selectedInfo ? (
          <>
            <span className="physiology-info-label">العضية المحددة</span>
            <h3>{selectedInfo.name}</h3>
            <p>{selectedInfo.function}</p>
          </>
        ) : (
          <>
            <span className="physiology-info-label">ابدئي الاستكشاف</span>
            <h3>اختاري أي عضية من المجسم</h3>
            <p>اضغطي على أحد أجزاء الخلية لعرض اسم العضية ووظيفتها هنا.</p>
          </>
        )}
      </div>
    </section>
  )
}