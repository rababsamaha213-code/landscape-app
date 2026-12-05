import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import './ThreeDLab.css'

const models = [
  { id: 'flower', name: 'الزهرة', group: 'النباتات الزهرية', icon: '🌺' },
  { id: 'cell', name: 'الخلية النباتية', group: 'تركيب الخلية', icon: '🧬' },
  { id: 'pollen', name: 'حبة اللقاح', group: 'التكاثر', icon: '🌾' },
  { id: 'fern', name: 'البروثالوس', group: 'السرخسيات', icon: '🌿' },
  { id: 'chara', name: 'طحلب الكارا', group: 'الطحالب', icon: '🪴' },
  { id: 'sexorgans', name: 'الأرشيجونة والأنثريدة', group: 'الأعضاء الجنسية', icon: '🔬' },
  { id: 'marchantia', name: 'حوامل الماركانتيا', group: 'الحزازيات', icon: '🍃' },
  { id: 'sporangium', name: 'الكيس الجرثومي', group: 'السرخسيات', icon: '🟤' },
  { id: 'funaria', name: 'إنبات الفيوناريا', group: 'الحزازيات', icon: '🌱' },
  { id: 'flowerparts', name: 'التراكيب الزهرية', group: 'النباتات الزهرية', icon: '🌸' }
]

const details = {
  ساق: ['Stem', 'يحمل الأوراق والأزهار وينقل الماء والأملاح والمواد الغذائية.'],
  ورقة: ['Leaf', 'عضو البناء الضوئي، وتحتوي على أنسجة متخصصة لتبادل الغازات.'],
  بتلة: ['Petal', 'جزء من التويج، ويساعد في جذب الملقحات.'],
  سبلة: ['Sepal', 'تحمي البرعم الزهري قبل تفتح الزهرة.'],
  مئبر: ['Anther', 'جزء من السداة تتكون داخله حبوب اللقاح.'],
  مدقة: ['Pistil', 'عضو التأنيث ويتكون من الميسم والقلم والمبيض.'],
  جدار: ['Cell wall', 'جدار سليلوزي يدعم الخلية ويحافظ على شكلها.'],
  غشاء: ['Cell membrane', 'ينظم مرور المواد من الخلية وإليها.'],
  نواة: ['Nucleus', 'تحتوي على المادة الوراثية وتتحكم في أنشطة الخلية.'],
  بلاستيدة: ['Chloroplast', 'تحتوي على الكلوروفيل وتتم فيها عملية البناء الضوئي.'],
  فجوة: ['Vacuole', 'تخزن الماء والمواد الذائبة وتساعد في ضغط الامتلاء.'],
  Exine: ['Exine', 'الجدار الخارجي لحبة اللقاح، وغالبًا ما يتميز بمقاومة عالية.'],
  Intine: ['Intine', 'الجدار الداخلي لحبة اللقاح ويساهم في تكوين أنبوبة اللقاح.'],
  بروثالوس: ['Prothallus', 'الطور المشيجي للسرخس ويحمل الأعضاء الجنسية.'],
  عقدة: ['Node', 'منطقة على محور الكارا تخرج منها الأشباه الورقية أو الأفرع.'],
  سلامية: ['Internode', 'جزء المحور الواقع بين عقدتين متتاليتين.'],
  ورقة_كارا: ['Whorl branchlet', 'فرع جانبي يخرج في شكل سوارة عند عقدة الكارا.'],
  أوجونة: ['Oogonium', 'العضو الجنسي الأنثوي في الكارا ويحتوي على البيضة.'],
  غلاف_حلزوني: ['Spiral tube cells', 'خلايا تحيط بالأوجونة في صفوف حلزونية.'],
  تاج: ['Coronula', 'تركيب خماسي الخلايا عند قمة أوجونة الكارا.'],
  أنثريدة: ['Antheridium', 'العضو الجنسي الذكري الذي تتكون داخله الخلايا المنتجة للسابحات.'],
  صفائح: ['Shield cells', 'خلايا عقيمة تكوّن الصفائح الواقية للأنثريدة.'],
  سابحات: ['Antherozoids', 'أمشاج ذكرية متحركة تشارك في الإخصاب.'],
  بطن: ['Venter', 'الجزء المنتفخ من الأرشيجونة ويحتوي على البيضة.'],
  بيضة: ['Egg cell', 'المشيج الأنثوي الذي يتحد مع المشيج الذكري أثناء الإخصاب.'],
  عنق: ['Neck', 'الجزء العلوي الضيق من الأرشيجونة.'],
  قناة: ['Neck canal cells', 'خلايا القناة العنيقية التي تتحلل عند النضج وتساعد في مرور المشيج الذكري.'],
  جدار_الأنثريدة: ['Antheridial wall', 'طبقة من الخلايا العقيمة تحيط بمحتويات الأنثريدة.'],
  خلايا_أندروجينية: ['Androcytes', 'خلايا تتمايز لتكوين السابحات الذكرية.'],
  حامل_مؤنث: ['Archegoniophore', 'حامل التكاثر الأنثوي في الماركانتيا.'],
  حامل_مذكر: ['Antheridiophore', 'حامل التكاثر الذكري في الماركانتيا.'],
  قرص: ['Receptacle', 'القرص الطرفي الذي يحمل التراكيب الجنسية.'],
  أشعة: ['Rays', 'امتدادات القرص المظلي في الحامل المؤنث.'],
  أرشيجونات: ['Archegonia', 'أعضاء جنسية أنثوية تتكون داخلها البيوض.'],
  أغلفة: ['Involucres', 'تراكيب واقية تحيط بالأرشيجونات.'],
  تجاويف: ['Chambers', 'تجاويف داخل القرص الذكري تحتوي على الأنثريدات.'],
  أنثريدات: ['Antheridia', 'أعضاء التكاثر الذكرية داخل تجاويف الحامل المذكر.'],
  حافظة: ['Sporangium', 'تركيب جرثومي تتكون بداخله الجراثيم.'],
  طوق: ['Annulus', 'خلايا ذات جدر سميكة تساعد على فتح الكيس الجرثومي ونثر الجراثيم.'],
  ثغر: ['Stomium', 'منطقة ضعيفة الجدر يحدث عندها انفتاح الكيس الجرثومي.'],
  خلايا_شفة: ['Lip cells', 'خلايا تقع قرب منطقة الفتح في الكيس الجرثومي.'],
  جراثيم: ['Spores', 'وحدات تكاثرية تنبت عند توافر الظروف المناسبة.'],
  عنق_الحافظة: ['Sporangial stalk', 'سويقة تحمل الكيس الجرثومي.'],
  بروتونيما: ['Protonema', 'طور خيطي أخضر متفرع ينشأ من إنبات جرثومة الفيوناريا.'],
  أشباه_جذور: ['Rhizoids', 'تراكيب خيطية تساعد على تثبيت النبات وامتصاص الماء.'],
  برعم: ['Bud', 'ينشأ على البروتونيما وينمو ليكوّن النبات الجاميطي.'],
  مبيض: ['Ovary', 'الجزء القاعدي من المتاع ويحتوي على البويضات.'],
  قلم: ['Style', 'يربط الميسم بالمبيض ويمر خلاله أنبوب اللقاح.'],
  ميسم: ['Stigma', 'سطح يستقبل حبوب اللقاح.'],
  سداة: ['Stamen', 'عضو التذكير ويتكون من خيط ومئبر.'],
  خيط: ['Filament', 'يحمل المئبر ويرفعه إلى موضع مناسب.'],
  مئبر_زهري: ['Anther', 'تتكون داخله حبوب اللقاح.'],
  مشيمة: ['Placenta', 'نسيج داخل المبيض تتصل به البويضات.'],
  بويضة: ['Ovule', 'تحتوي على الكيس الجنيني وتتطور بعد الإخصاب إلى بذرة.'],
  تويج: ['Corolla', 'مجموعة البتلات في الزهرة.'],
  كأس: ['Calyx', 'مجموعة السبلات التي تحيط بالزهرة وتحميها.'],
  التحام: ['Fusion', 'اتحاد أو التحام أجزاء زهرية متماثلة في بعض النباتات.'],
  تراكب: ['Aestivation', 'طريقة ترتيب أجزاء الغلاف الزهري داخل البرعم.'],
  التفافي: ['Contorted', 'ترتيب تتراكب فيه حواف البتلات باتجاه واحد.'],
  خماسي: ['Quincuncial', 'ترتيب خماسي: ورقتان خارجيتان وورقتان داخليتان وواحدة نصف خارجية ونصف داخلية.'],
  نسيج: ['Tissue', 'مجموعة خلايا متشابهة تؤدي وظيفة محددة.'],
  خلية: ['Cell', 'الوحدة التركيبية والوظيفية الأساسية للكائن الحي.'],
  ثغور: ['Stomata', 'فتحات تنظم تبادل الغازات وفقد الماء.']
}

const modelFiles = {
  flower: '/models/flower-anatomy-model.glb',
  pollen: '/models/pollen-grain-model.glb'
}
const material = (color, roughness = 0.72, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, ...extra })

export default function ThreeDLab() {
  const mountRef = useRef(null)
  const [selected, setSelected] = useState('flower')
  const [part, setPart] = useState(null)
  const [view, setView] = useState('model')
  const [modelLoading, setModelLoading] = useState(false)
const [modelError, setModelError] = useState('')

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const width = Math.max(mount.clientWidth, 280)
    const height = Math.max(mount.clientHeight, 360)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#edf2e9')

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
    camera.position.set(5.2, 3.4, 7.5)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    mount.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.minDistance = 2.7
    controls.maxDistance = 16
    controls.target.set(0, 0, 0)

    scene.add(new THREE.HemisphereLight(0xf5fff0, 0x6a765e, 2.1))

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2)
    keyLight.position.set(5, 8, 6)
    keyLight.castShadow = true
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xd8e9ff, 1.1)
    fillLight.position.set(-5, 2, -4)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xffe4bd, 1.4)
    rimLight.position.set(0, 4, -6)
    scene.add(rimLight)

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(5, 64),
      material('#e3eadf', 0.95)
    )
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -2.15
    ground.receiveShadow = true
    scene.add(ground)

   const objects = []
let cancelled = false

setModelLoading(Boolean(modelFiles[selected]))
setModelError('')
setPart(null)

    function add(geometry, color, position, name, options = {}) {
      const mesh = new THREE.Mesh(
        geometry,
        options.material || material(color, options.roughness ?? 0.72, options.extra || {})
      )
      mesh.name = name
      mesh.position.set(...position)
      mesh.castShadow = true
      mesh.receiveShadow = true
      mesh.userData.partName = name
      if (options.scale) mesh.scale.set(...options.scale)
      if (options.rotation) mesh.rotation.set(...options.rotation)
      scene.add(mesh)
      objects.push(mesh)
      return mesh
    }

    function ball(color, position, name, scale = [1, 1, 1], detail = 32) {
      return add(new THREE.SphereGeometry(1, detail, 24), color, position, name, { scale })
    }

    function tube(points, radius, color, name, segments = 32) {
      const curve = new THREE.CatmullRomCurve3(
        points.map(point => new THREE.Vector3(...point))
      )
      return add(
        new THREE.TubeGeometry(curve, segments, radius, 10, false),
        color,
        [0, 0, 0],
        name
      )
    }

    function stem(a, b, radius, color, name, radial = 12) {
      const start = new THREE.Vector3(...a)
      const end = new THREE.Vector3(...b)
      const direction = new THREE.Vector3().subVectors(end, start)
      const mesh = add(
        new THREE.CylinderGeometry(radius * 0.82, radius, direction.length(), radial),
        color,
        [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2],
        name
      )
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize())
      return mesh
    }

    function leaf(position, angle, length = 0.9, color = '#3d8747', name = 'ورقة') {
      const mesh = ball(color, position, name, [length * 0.62, length * 0.16, 0.075], 28)
      mesh.rotation.z = angle
      mesh.rotation.y = angle * 0.22
      return mesh
    }

    function torus(position, radius, tubeRadius, color, name, rotation = [0, 0, 0]) {
      return add(
        new THREE.TorusGeometry(radius, tubeRadius, 12, 64),
        color,
        position,
        name,
        { rotation }
      )
    }

    function petal(position, angle, color = '#d77f9e', scale = [0.72, 0.3, 0.13]) {
      const mesh = ball(color, position, 'بتلة', scale, 36)
      mesh.rotation.z = angle
      mesh.rotation.y = Math.sin(angle) * 0.18
      return mesh
    }

    function makeFlower() {
      stem([0, -1.8, 0], [0, 0.45, 0], 0.11, '#397a42', 'ساق')
      for (let i = 0; i < 3; i++) {
        leaf([i % 2 ? 0.43 : -0.42, -0.55 - i * 0.4, 0.02], i % 2 ? 0.45 : 2.7, 0.9)
      }

      for (let layer = 0; layer < 2; layer++) {
        const count = layer === 0 ? 7 : 6
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2 + layer * 0.3
          const r = layer === 0 ? 0.7 : 0.48
          petal([Math.cos(a) * r, 0.65 + Math.sin(a) * r * 0.45, Math.sin(a) * r], a, layer ? '#eea6b6' : '#c9688b')
        }
      }

      ball('#e7b13e', [0, 0.72, 0], 'مدقة', [0.24, 0.45, 0.24])
      ball('#d89b2e', [0, 1.1, 0], 'ميسم', [0.24, 0.14, 0.24])

      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4
        stem([Math.cos(a) * 0.35, 0.45, Math.sin(a) * 0.35], [Math.cos(a) * 0.65, 0.95, Math.sin(a) * 0.65], 0.035, '#8e873e', 'خيط')
        ball('#d9a33c', [Math.cos(a) * 0.65, 1.02, Math.sin(a) * 0.65], 'مئبر', [0.13, 0.19, 0.12])
      }
    }

    function makeCell(section) {
      const wall = new THREE.BoxGeometry(3.5, 2.3, 1.5)
      add(wall, '#78a96c', [0, 0, 0], 'جدار', {
        extra: {
  transparent: true,
  opacity: section ? 0.25 : 0.35,
  side: THREE.DoubleSide,
  depthWrite: false
}
      })
      add(new THREE.BoxGeometry(3.28, 2.08, 1.28), '#b8d99b', [0, 0, 0], 'غشاء', {
        extra: { transparent: true, opacity: 0.22, side: THREE.DoubleSide }
      })
      ball('#d6e6a5', [0.35, 0, 0], 'فجوة', [1.05, 0.76, 0.48])
      ball('#9265a9', [-0.95, 0.25, 0.52], 'نواة', [0.38, 0.38, 0.34])
      ball('#6f4c8c', [-1.03, 0.27, 0.82], 'نواة', [0.14, 0.14, 0.08])

      for (let i = 0; i < 12; i++) {
        const x = -1.25 + (i % 4) * 0.75
        const y = -0.72 + Math.floor(i / 4) * 0.7
        if (Math.abs(x + 0.95) > 0.5) {
          ball('#327c4a', [x, y, 0.58], 'بلاستيدة', [0.2, 0.11, 0.1])
        }
      }

      for (let i = 0; i < 7; i++) {
        ball('#e7b96c', [-1.2 + i * 0.38, 0.95, 0.62], 'خلية', [0.045, 0.045, 0.045], 12)
      }
    }

    function makePollen(section) {
      ball('#c99a35', [0, 0, 0], 'Exine', [1.18, 1.18, 1.18], 48)
      ball('#f3d58a', [0, 0, 0.06], 'Intine', [0.94, 0.94, 0.94], 48)

      for (let i = 0; i < 18; i++) {
        const a = i * Math.PI * (3 - Math.sqrt(5))
        const y = 1 - (i / 17) * 2
        const r = Math.sqrt(1 - y * y)
        const x = Math.cos(a) * r
        const z = Math.sin(a) * r
        ball('#9e782d', [x * 1.16, y * 1.16, z * 1.16], 'Exine', [0.055, 0.055, 0.055], 12)
      }

      torus([0.1, 0.15, 1.03], 0.22, 0.07, '#e8bd5e', 'Exine', [0.5, 0.2, 0])
      if (section) {
        ball('#f8e6ae', [0.12, 0, 0.25], 'Intine', [0.55, 0.7, 0.65])
        tube([[0.1, 0.2, 0.7], [0.2, 0.65, 1.1], [0.45, 1.1, 1.4]], 0.09, '#e8bd5e', 'Intine')
      }
    }

    function makeFern() {
      const shape = new THREE.Shape()
      shape.moveTo(0, 0.95)
      shape.bezierCurveTo(-0.25, 0.65, -1.1, 0.55, -1.25, -0.1)
      shape.bezierCurveTo(-1.15, -0.95, -0.45, -1.25, 0, -1.45)
      shape.bezierCurveTo(0.45, -1.25, 1.15, -0.95, 1.25, -0.1)
      shape.bezierCurveTo(1.1, 0.55, 0.25, 0.65, 0, 0.95)
      const geometry = new THREE.ShapeGeometry(shape, 32)
      add(geometry, '#5d9b59', [0, 0, 0], 'بروثالوس', {
        extra: { side: THREE.DoubleSide }
      })
      tube([[0, 0.75, 0.05], [0, 0.1, 0.08], [0, -0.7, 0.08], [0, -1.2, 0.05]], 0.035, '#d7d09b', 'بروثالوس')
      for (let i = 0; i < 8; i++) {
        const y = 0.45 - i * 0.19
        stem([0, y, 0.1], [i % 2 ? 0.6 : -0.6, y - 0.12, 0.1], 0.012, '#c9d9a3', 'بروثالوس')
      }
      for (let i = 0; i < 8; i++) {
        const x = (i - 3.5) * 0.17
        tube([[x, -1.15, 0], [x + 0.08, -1.45, 0], [x - 0.04, -1.85, 0]], 0.025, '#8b7651', 'أشباه_جذور', 12)
      }
      for (let i = 0; i < 5; i++) {
        ball('#b0c47c', [-0.7 + i * 0.35, 0.05, 0.12], 'نسيج', [0.08, 0.08, 0.04])
      }
    }

    function makeChara(section) {
      const ys = [-1.65, -0.85, -0.05, 0.75, 1.55]
      stem([0, -1.9, 0], [0, 1.9, 0], 0.075, '#347b47', 'سلامية')
      ys.forEach((y, index) => {
        ball('#4c9655', [0, y, 0], 'عقدة', [0.16, 0.13, 0.16])
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3
          const x = Math.cos(a)
          const z = Math.sin(a)
          tube([[0, y, 0], [x * 0.45, y + 0.1, z * 0.45], [x * 0.9, y + 0.18, z * 0.9]], 0.035, '#62a85c', 'ورقة_كارا')
          for (let j = 1; j <= 3; j++) {
            ball('#70b56a', [x * j * 0.24, y + 0.08 * j, z * j * 0.24], 'ورقة_كارا', [0.06, 0.06, 0.06], 12)
          }
        }
        if (index === 2) {
          ball('#c67e36', [0.34, y + 0.35, 0.15], 'أوجونة', [0.2, 0.34, 0.2])
          for (let k = 0; k < 5; k++) {
            const a = k * Math.PI * 2 / 5
            tube([[0.34 + Math.cos(a) * 0.16, y + 0.15, 0.15 + Math.sin(a) * 0.16], [0.34 + Math.cos(a) * 0.2, y + 0.5, 0.15 + Math.sin(a) * 0.2]], 0.035, '#e2b45c', 'غلاف_حلزوني', 10)
          }
          for (let k = 0; k < 5; k++) {
            ball('#e5c16e', [0.34 + Math.cos(k * Math.PI * 2 / 5) * 0.1, y + 0.67, 0.15 + Math.sin(k * Math.PI * 2 / 5) * 0.1], 'تاج', [0.045, 0.07, 0.045], 12)
          }
        }
        if (index === 1) {
          ball('#d9953e', [-0.38, y - 0.18, 0.1], 'أنثريدة', [0.25, 0.25, 0.25])
          for (let k = 0; k < 5; k++) {
            ball('#efc477', [-0.38 + Math.cos(k * 1.25) * 0.16, y - 0.18 + Math.sin(k * 1.25) * 0.16, 0.25], 'صفائح', [0.1, 0.1, 0.05], 12)
          }
        }
      })
      if (section) {
        ball('#f1d9a1', [0.35, 0.25, 0.35], 'بيضة', [0.12, 0.18, 0.12])
      }
    }

    function makeSexOrgans(section) {
      // Archegonium
      const x = -1.15
      stem([x, -0.1, 0], [x, 1.2, 0], 0.13, '#4c965c', 'عنق')
      ball('#6cae6b', [x, -0.45, 0], 'بطن', [0.42, 0.48, 0.36])
      ball('#e5b0a0', [x, -0.5, 0.32], 'بيضة', [0.19, 0.23, 0.14])
      if (section) {
        stem([x, 0.25, 0.18], [x, 1.1, 0.18], 0.055, '#d7c58a', 'قناة')
        for (let i = 0; i < 4; i++) {
          ball('#d4c18c', [x, 0.38 + i * 0.16, 0.2], 'قناة', [0.065, 0.07, 0.065])
        }
      }
      // Antheridium
      ball('#d99842', [1.05, 0.05, 0], 'أنثريدة', [0.78, 0.78, 0.58])
      ball('#f2ce83', [1.05, 0.05, 0.36], 'جدار_الأنثريدة', [0.62, 0.62, 0.2])
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI * 2 / 12
        ball('#a95e32', [1.05 + Math.cos(a) * 0.38, 0.05 + Math.sin(a) * 0.38, 0.56], 'خلايا_أندروجينية', [0.12, 0.12, 0.12])
      }
      ball('#f5d98d', [1.05, 0.05, 0.6], 'سابحات', [0.09, 0.09, 0.09])
    }

    function makeMarchantia(section) {
      // Female receptacle
      stem([-1.1, -1.5, 0], [-1.1, 0.5, 0], 0.09, '#46834d', 'حامل_مؤنث')
      ball('#57985a', [-1.1, 0.65, 0], 'قرص', [0.83, 0.16, 0.83])
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4
        tube([[-1.1, 0.6, 0], [-1.1 + Math.cos(a) * 0.55, 0.3, Math.sin(a) * 0.55], [-1.1 + Math.cos(a) * 0.82, 0.02, Math.sin(a) * 0.82]], 0.045, '#8bbd78', 'أشعة')
        if (section) {
          tube([[-1.1 + Math.cos(a) * 0.5, 0.3, Math.sin(a) * 0.5], [-1.1 + Math.cos(a) * 0.58, -0.2, Math.sin(a) * 0.58]], 0.055, '#d7b5a0', 'أرشيجونات')
        }
      }
      ball('#a4c58a', [-1.1, -0.1, 0], 'أغلفة', [0.5, 0.18, 0.5])
      // Male receptacle
      stem([1.1, -1.5, 0], [1.1, 0.5, 0], 0.09, '#46834d', 'حامل_مذكر')
      ball('#d9ae62', [1.1, 0.65, 0], 'قرص', [0.78, 0.15, 0.78])
      for (let i = 0; i < 7; i++) {
        const a = i * Math.PI * 2 / 7
        ball('#a96c3b', [1.1 + Math.cos(a) * 0.48, 0.78, Math.sin(a) * 0.48], 'تجاويف', [0.18, 0.06, 0.18])
        if (section) {
          ball('#e6c17b', [1.1 + Math.cos(a) * 0.48, 0.87, Math.sin(a) * 0.48], 'أنثريدات', [0.09, 0.09, 0.09])
        }
      }
    }

    function makeSporangium(section) {
      stem([0, -1.65, 0], [0, -0.45, 0], 0.07, '#94734e', 'عنق_الحافظة')
      ball('#c99a59', [0, 0.2, 0], 'حافظة', [0.82, 0.62, 0.48])
      // annulus around capsule
      for (let i = 0; i < 15; i++) {
        const a = i * Math.PI * 2 / 15
        ball('#9a6334', [Math.cos(a) * 0.72, 0.2 + Math.sin(a) * 0.46, 0.26], 'طوق', [0.12, 0.12, 0.07], 16)
      }
      tube([[-0.12, 0.78, 0.38], [0.05, 0.88, 0.4], [0.25, 0.8, 0.38]], 0.045, '#f0d59a', 'ثغر')
      ball('#c58d4c', [-0.28, 0.78, 0.38], 'خلايا_شفة', [0.12, 0.09, 0.08])
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI * 2 / 16
        ball('#79579a', [Math.cos(a) * 0.42, 0.2 + Math.sin(a) * 0.3, 0.42], 'جراثيم', [0.065, 0.065, 0.065], 16)
      }
      if (section) {
        ball('#e2bd7b', [0, 0.2, 0.44], 'حافظة', [0.53, 0.4, 0.12])
        for (let i = 0; i < 20; i++) {
          const a = i * 2.4
          ball('#76569a', [Math.cos(a) * 0.3, 0.2 + Math.sin(a) * 0.23, 0.6], 'جراثيم', [0.045, 0.045, 0.045], 12)
        }
      }
    }

    function makeFunaria() {
      // branching protonema
      const branches = [
        [[-1.7, 0.2, 0], [-1.1, 0.35, 0], [-0.5, 0.15, 0], [0.1, 0.35, 0]],
        [[-1.1, 0.35, 0], [-1.2, 0.8, 0], [-1.55, 1.1, 0]],
        [[-0.5, 0.15, 0], [-0.35, -0.25, 0], [0.05, -0.5, 0]],
        [[0.1, 0.35, 0], [0.65, 0.55, 0], [1.2, 0.35, 0]],
        [[0.65, 0.55, 0], [0.85, 0.95, 0], [1.25, 1.15, 0]]
      ]
      branches.forEach(points => {
        tube(points, 0.045, '#4b9857', 'بروتونيما')
        points.slice(1, -1).forEach(point => ball('#8fc47a', point, 'بروتونيما', [0.07, 0.07, 0.07], 12))
      })
      for (let i = 0; i < 5; i++) {
        tube([[ -1.2 + i * 0.35, -0.05, 0], [-1.25 + i * 0.35, -0.5, 0], [-1.1 + i * 0.35, -1.15, 0]], 0.025, '#92764e', 'أشباه_جذور', 16)
      }
      stem([1.2, 0.35, 0], [1.35, 1.0, 0], 0.08, '#548f4d', 'برعم')
      ball('#77ad5b', [1.35, 1.08, 0], 'برعم', [0.25, 0.34, 0.2])
      for (let i = 0; i < 4; i++) {
        leaf([1.35 + Math.cos(i * Math.PI / 2) * 0.2, 1.05 + Math.sin(i * Math.PI / 2) * 0.2, 0.1], i * Math.PI / 2, 0.38, '#6fa65b', 'برعم')
      }
    }

    function makeFlowerParts(section) {
      // gynoecium
      stem([-1.25, -0.6, 0], [-1.25, 0.9, 0], 0.09, '#4b9858', 'قلم')
      ball('#579c58', [-1.25, 1.05, 0], 'ميسم', [0.28, 0.13, 0.25])
      ball('#78ae69', [-1.25, -0.95, 0], 'مبيض', [0.48, 0.43, 0.4])
      ball('#e9c477', [-1.05, -0.95, 0.3], 'بويضة', [0.12, 0.2, 0.12])
      ball('#d2a45e', [-1.45, -0.95, 0.3], 'مشيمة', [0.09, 0.25, 0.08])

      if (section) {
        ball('#b6d58c', [-1.25, -0.95, 0.34], 'مبيض', [0.3, 0.28, 0.12])
        for (let i = 0; i < 4; i++) {
          ball('#e9c477', [-1.45 + i * 0.13, -0.95 + (i % 2) * 0.2, 0.52], 'بويضة', [0.07, 0.1, 0.07])
        }
      }

      // androecium
      stem([0.25, -0.8, 0], [0.25, 0.65, 0], 0.055, '#789c50', 'خيط')
      ball('#d7a13e', [0.25, 0.82, 0], 'مئبر_زهري', [0.23, 0.35, 0.17])
      torus([0.25, -0.9, 0], 0.32, 0.055, '#d1a65e', 'التحام', [Math.PI / 2, 0, 0])

      // floral whorls
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5
        petal([1.45 + Math.cos(a) * 0.28, 0.25 + Math.sin(a) * 0.2, Math.sin(a) * 0.15], a, '#d985a1', [0.48, 0.2, 0.1])
        ball('#65945a', [1.45 + Math.cos(a) * 0.25, -0.55 + Math.sin(a) * 0.15, 0], 'كأس', [0.2, 0.1, 0.1])
      }
      if (section) {
        for (let i = 0; i < 5; i++) {
          const a = i * Math.PI * 2 / 5
          ball('#d8b36a', [1.45 + Math.cos(a) * 0.35, 0.25 + Math.sin(a) * 0.25, 0.25], 'تراكب', [0.12, 0.12, 0.06])
        }
      }
    }

    // Build selected specimen
const sectional = view === 'section'

const modelPath = modelFiles[selected]

if (modelPath) {
  const loader = new GLTFLoader()

  loader.load(
    modelPath,
    (gltf) => {
      const root = gltf.scene

      if (cancelled) {
        root.traverse((obj) => {
          obj.geometry?.dispose()

          if (obj.material) {
            const materials = Array.isArray(obj.material)
              ? obj.material
              : [obj.material]

            materials.forEach((m) => m.dispose())
          }
        })
        return
      }

      const box = new THREE.Box3().setFromObject(root)
      const size = box.getSize(new THREE.Vector3())
      const maxDim = Math.max(size.x, size.y, size.z) || 1

      root.scale.setScalar(3.6 / maxDim)
      root.updateMatrixWorld(true)

      const centeredBox = new THREE.Box3().setFromObject(root)
      const center = centeredBox.getCenter(new THREE.Vector3())
      root.position.sub(center)

      const identifyPart = (meshName) => {
        const name = (meshName || '').toLowerCase()

        const partMap = [
          { keys: ['cell wall', 'cellwall', 'wall', 'جدار'], part: 'جدار' },
          { keys: ['plasma membrane', 'membrane', 'غشاء'], part: 'غشاء' },
          { keys: ['nucleus', 'نواة'], part: 'نواة' },
          { keys: ['chloroplast', 'plastid', 'بلاستيدة'], part: 'بلاستيدة' },
          { keys: ['vacuole', 'فجوة'], part: 'فجوة' },
          { keys: ['exine'], part: 'Exine' },
          { keys: ['intine'], part: 'Intine' },
          { keys: ['petal', 'بتلة'], part: 'بتلة' },
          { keys: ['sepal', 'سبلة'], part: 'سبلة' },
          { keys: ['anther', 'مئبر'], part: 'مئبر' },
          { keys: ['pistil', 'مدقة'], part: 'مدقة' },
          { keys: ['stem', 'ساق'], part: 'ساق' },
          { keys: ['leaf', 'ورقة'], part: 'ورقة' }
        ]

        const match = partMap.find(item =>
          item.keys.some(key => name.includes(key))
        )

        return match ? match.part : (meshName || 'تركيب نباتي')
      }

      root.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true
          obj.receiveShadow = true
          obj.userData.partName = identifyPart(obj.name)
         console.log('اسم الجزء:', obj.name, '| النوع:', obj.type, '| الأب:', obj.parent?.name)
console.log('الموقع:', obj.position, '| الحجم:', new THREE.Box3().setFromObject(obj).getSize(new THREE.Vector3()))
          objects.push(obj)
        }
      })

      scene.add(root)

      controls.target.set(0, 0, 0)
      controls.update()

      setModelLoading(false)
      setModelError('')
    },

    (progress) => {
      if (!cancelled && progress.total > 0) {
        const percent = Math.round(
          (progress.loaded / progress.total) * 100
        )
        console.log(`3D model loading: ${percent}%`)
      }
    },

    (error) => {
      console.error('3D model loading error:', error)

      if (!cancelled) {
        setModelLoading(false)
        setModelError(
          `تعذر تحميل المجسم. تأكدي من وجود الملف: ${modelPath}`
        )
      }
    }
  )
} else {
  switch (selected) {
    case 'flower': makeFlower(); break
    case 'cell': makeCell(sectional); break
    case 'pollen': makePollen(sectional); break
    case 'fern': makeFern(); break
    case 'chara': makeChara(sectional); break
    case 'sexorgans': makeSexOrgans(sectional); break
    case 'marchantia': makeMarchantia(sectional); break
    case 'sporangium': makeSporangium(sectional); break
    case 'funaria': makeFunaria(); break
    case 'flowerparts': makeFlowerParts(sectional); break
    default: makeFlower()
  }
}

    // Section mode: transparent cutting plane for a clear anatomy view
    if (sectional && !modelFiles[selected]) {
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(4.8, 4.8),
        new THREE.MeshBasicMaterial({
          color: '#d9b77a',
          transparent: true,
          opacity: 0.12,
          side: THREE.DoubleSide,
          depthWrite: false
        })
      )
      plane.position.set(0, 0, 0.9)
      scene.add(plane)
    }

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()

    function onClick(event) {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(objects, false)
      if (hits.length) {
        const clicked = hits[0].object
const name = clicked.userData.partName || clicked.name || 'جزء غير معروف'

console.log('الجزء المضغوط:', clicked)
console.log('اسم الجزء:', name)
        const info = details[name]
        setPart({
          name,
          english: info?.[0] || 'Botanical structure',
          description: info?.[1] || 'جزء من التركيب النباتي المعروض.'
        })
      }
    }

    renderer.domElement.addEventListener('click', onClick)

    let frame
    function animate() {
      frame = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    function resize() {
      const w = Math.max(mount.clientWidth, 280)
      const h = Math.max(mount.clientHeight, 360)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', resize)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      renderer.domElement.removeEventListener('click', onClick)
      controls.dispose()
      scene.traverse(obj => {
        obj.geometry?.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose())
          else obj.material.dispose()
        }
      })
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [selected, view])

  const currentModel = models.find(model => model.id === selected)

  return (
    <section className="lab-page" dir="rtl">
      <header className="lab-heading">
        <div className="lab-brandline">
          <span className="lab-brand-icon">✦</span>
          <span>LANDSCAPE • BOTANICAL SCIENCE LAB</span>
        </div>
        <h2>المعمل النباتي ثلاثي الأبعاد</h2>
        <p>استكشفي التراكيب النباتية من الخارج والداخل، ودوّري المجسم واضغطي على أجزائه للتعرف عليها.</p>
      </header>

      <div className="lab-summary">
        <div>
          <strong>{models.length}</strong>
          <span>نماذج تعليمية</span>
        </div>
        <div>
          <strong>360°</strong>
          <span>استكشاف ودوران</span>
        </div>
        <div>
          <strong>2</strong>
          <span>أنماط عرض</span>
        </div>
      </div>

      <div className="lab-model-list">
        <h3>اختاري العينة</h3>
        <div className="lab-tabs">
          {models.map(model => (
            <button
              key={model.id}
              type="button"
              className={selected === model.id ? 'active' : ''}
              onClick={() => {
                setSelected(model.id)
                setPart(null)
              }}
            >
              <span>{model.icon}</span>
              {model.name}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-current">
        <div>
          <span>{currentModel?.group}</span>
          <h3>{currentModel?.name}</h3>
        </div>
        <span className="lab-live-dot">● عرض تفاعلي</span>
      </div>

      <div className="lab-view-switch">
        <button
          type="button"
          className={view === 'model' ? 'active' : ''}
          onClick={() => {
            setView('model')
            setPart(null)
          }}
        >
          <span>◉</span> المجسم الكامل
        </button>
        <button
          type="button"
          className={view === 'section' ? 'active' : ''}
          onClick={() => {
            setView('section')
            setPart(null)
          }}
        >
          <span>⌕</span> القطاع التشريحي
        </button>
      </div>

      <div className="lab-view">
  <div className="lab-view-top">
    <span>
      {view === 'model' ? 'FULL 3D SPECIMEN' : 'ANATOMICAL SECTION'}
    </span>
    <span>اسحب للتدوير • قرّب بإصبعين</span>
  </div>

  {modelLoading && modelFiles[selected] && (
    <div className="lab-loading">
جاري تحميل المجسم ثلاثي الأبعاد...
    </div>
  )}

  {modelError && modelFiles[selected] && (
    <div className="lab-error">
      {modelError}
    </div>
  )}

  <div className="lab-canvas" ref={mountRef} />

  <div className="lab-view-foot">
    <span>⟲ تدوير حر</span>
    <span>＋ تكبير وتصغير</span>
    <span>◎ اضغط على الأجزاء</span>
  </div>
</div>

      <div className="lab-info">
        <div className="lab-info-icon">⌖</div>
        <div>
          <span className="lab-info-label">دليل التعرف على الأجزاء</span>
          <h3>{part ? part.name : 'اختاري جزءًا من المجسم'}</h3>
          {part && <span className="lab-english">{part.english}</span>}
          <p>{part ? part.description : 'اضغطي على أي جزء ظاهر في العينة لعرض اسمه العلمي ووظيفته.'}</p>
        </div>
      </div>

      <div className="lab-study-tip">
        <span>✦</span>
        <div>
          <strong>تحدي المعمل</strong>
          <p>حاولي تحديد أسماء الأجزاء ووظائفها بنفسك قبل الضغط عليها. استخدمي نمط القطاع لفهم التراكيب الداخلية.</p>
        </div>
      </div>

      <footer className="lab-owner">
        <span>LANDSCAPE</span>
        <span>إعداد وتصميم: <strong>رباب سماحه مختار</strong></span>
      </footer>
    </section>
  )
}