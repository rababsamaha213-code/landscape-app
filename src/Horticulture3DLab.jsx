import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import './Horticulture3DLab.css'

const models = [
  { id: 'potato', name: 'درنة البطاطس', icon: '🥔', group: 'التكاثر الخضري' },
  { id: 'taro', name: 'كورمة القلقاس', icon: '🌱', group: 'التكاثر الخضري' },
  { id: 'garlic', name: 'فصوص الثوم', icon: '🧄', group: 'التكاثر الخضري' },
  { id: 'strawberry', name: 'مدادات الفراولة', icon: '🍓', group: 'التكاثر الخضري' },
  { id: 'flower', name: 'تركيب الزهرة', icon: '🌺', group: 'النباتات الزهرية' },
  { id: 'fruit', name: 'تركيب الثمرة', icon: '🍎', group: 'إنتاج الفاكهة' },
  { id: 'grape', name: 'أفرع العنب والبراعم', icon: '🍇', group: 'تقليم الفاكهة' },
  { id: 'orchard', name: 'تخطيط البستان', icon: '🌳', group: 'تصميم البساتين' }
]

const info = {
  'درنة البطاطس': ['Potato tuber', 'ساق أرضية متحورة لتخزين الغذاء، وتحمل عيونًا تحتوي على براعم يمكنها تكوين نبات جديد.'],
  'عين الدرنة': ['Tuber eye', 'برعم على سطح الدرنة يمكن أن ينمو ليعطي ساقًا وأوراقًا جديدة.'],
  'كورمة القلقاس': ['Taro corm', 'ساق أرضية قصيرة متضخمة تختزن المواد الغذائية وتستخدم في التكاثر الخضري.'],
  'فص الثوم': ['Garlic clove', 'برعم جانبي محاط بأوراق حرشفية لحمية، ويستخدم في زراعة الثوم.'],
  'مداد الفراولة': ['Runner', 'ساق أفقية زاحفة تنمو فوق سطح التربة وتكوّن نباتات جديدة عند العقد.'],
  'زهرة': ['Flower', 'عضو التكاثر الجنسي في النباتات الزهرية.'],
  'بتلة': ['Petal', 'جزء من التويج ويساعد في جذب الملقحات.'],
  'سبلة': ['Sepal', 'تحمي البرعم الزهري قبل التفتح.'],
  'مئبر': ['Anther', 'جزء من السداة تتكون داخله حبوب اللقاح.'],
  'مدقة': ['Pistil', 'عضو التأنيث ويتكون من الميسم والقلم والمبيض.'],
  'ثمرة': ['Fruit', 'تتكون غالبًا من المبيض بعد الإخصاب وتحتوي على البذور.'],
  'بذرة': ['Seed', 'تحتوي على الجنين ومخزون غذائي يساعد على الإنبات.'],
  'فرع العنب': ['Grape shoot', 'نمو خضري يحمل الأوراق والمحاليق وقد يحمل العناقيد الثمرية.'],
  'برعم': ['Bud', 'تركيب ينشأ منه نمو جديد وقد يحمل نموًا خضريًا أو زهريًا.'],
  'شجرة': ['Fruit tree', 'نبات خشبي معمر يزرع لإنتاج الثمار.'],
  'تربة': ['Soil', 'الوسط الذي تنمو فيه الجذور وتحصل منه على الماء والعناصر الغذائية.']
}

const mat = (color, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...extra })

export default function Horticulture3DLab() {
  const mountRef = useRef(null)
  const [selected, setSelected] = useState('potato')
  const [part, setPart] = useState(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#10150f')

    const camera = new THREE.PerspectiveCamera(
      40,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    )
    camera.position.set(5, 4, 7)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.shadowMap.enabled = true
    mount.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.minDistance = 2.5
    controls.maxDistance = 14

    scene.add(new THREE.HemisphereLight(0xffffff, 0x566044, 2))
    const light = new THREE.DirectionalLight(0xffffff, 3)
    light.position.set(5, 8, 6)
    light.castShadow = true
    scene.add(light)

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(4, 48),
      mat('#263321')
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -1.5
    scene.add(floor)

    const objects = []

    function add(geometry, color, position, name, scale = [1, 1, 1]) {
      const mesh = new THREE.Mesh(geometry, mat(color))
      mesh.position.set(...position)
      mesh.scale.set(...scale)
      mesh.castShadow = true
      mesh.userData.partName = name
      scene.add(mesh)
      objects.push(mesh)
      return mesh
    }

    function ball(color, position, name, scale = [1, 1, 1]) {
      return add(new THREE.SphereGeometry(1, 32, 24), color, position, name, scale)
    }

    function stem(a, b, radius, color, name) {
      const start = new THREE.Vector3(...a)
      const end = new THREE.Vector3(...b)
      const direction = new THREE.Vector3().subVectors(end, start)
      const mesh = add(
        new THREE.CylinderGeometry(radius, radius, direction.length(), 16),
        color,
        [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2],
        name
      )
      mesh.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        direction.normalize()
      )
      return mesh
    }

    function tube(points, radius, color, name) {
      const curve = new THREE.CatmullRomCurve3(
        points.map(p => new THREE.Vector3(...p))
      )
      return add(new THREE.TubeGeometry(curve, 32, radius, 10, false), color, [0, 0, 0], name)
    }

    function makePotato() {
      ball('#b88a4b', [0, 0, 0], 'درنة البطاطس', [1.5, 0.85, 0.9])
      const eyes = [
        [-0.8, 0.45, 0.45], [0.2, 0.7, 0.45],
        [0.8, 0.2, 0.55], [-0.4, -0.4, 0.8],
        [0.6, -0.35, 0.65]
      ]
      eyes.forEach(p => {
        ball('#5d4229', p, 'عين الدرنة', [0.13, 0.1, 0.06])
        ball('#80a64b', [p[0], p[1] + 0.13, p[2]], 'برعم', [0.08, 0.12, 0.08])
      })
    }

    function makeTaro() {
      ball('#a78b63', [0, -0.1, 0], 'كورمة القلقاس', [1.05, 1.15, 0.95])
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5
        ball('#8d704d', [Math.cos(a) * 0.55, -0.9, Math.sin(a) * 0.55], 'كورمة القلقاس', [0.15, 0.3, 0.15])
      }
      stem([0, 0.7, 0], [0, 1.6, 0], 0.09, '#558b43', 'برعم')
      ball('#6b9b4c', [0, 1.5, 0], 'برعم', [0.3, 0.4, 0.25])
    }

    function makeGarlic() {
      ball('#e5d8b8', [0, 0, 0], 'فص الثوم', [0.9, 0.65, 0.9])
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4
        ball('#f3e7ce', [Math.cos(a) * 0.48, 0.05, Math.sin(a) * 0.48], 'فص الثوم', [0.3, 0.5, 0.3])
      }
      stem([0, 0.5, 0], [0, 1.3, 0], 0.1, '#7b9b4e', 'برعم')
    }

    function makeStrawberry() {
      tube([[-1.5, 0, 0], [-0.5, 0.1, 0], [0.5, -0.1, 0], [1.5, 0.15, 0]], 0.07, '#4c984d', 'مداد الفراولة')
      for (const x of [-0.7, 0.7]) {
        stem([x, 0, 0], [x, -0.7, 0], 0.045, '#4c984d', 'مداد الفراولة')
        ball('#4d984c', [x, -0.85, 0], 'مداد الفراولة', [0.4, 0.15, 0.3])
        for (let i = 0; i < 3; i++) {
          const a = i * Math.PI * 2 / 3
          ball('#75a94d', [x + Math.cos(a) * 0.2, -0.68, Math.sin(a) * 0.2], 'مداد الفراولة', [0.15, 0.08, 0.12])
        }
      }
    }

    function makeFlower() {
      stem([0, -1, 0], [0, 0, 0], 0.09, '#468a46', 'زهرة')
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3
        const p = [Math.cos(a) * 0.65, 0.3, Math.sin(a) * 0.65]
        const petal = ball('#d8799b', p, 'بتلة', [0.48, 0.2, 0.24])
        petal.rotation.y = -a
      }
      ball('#e5bd54', [0, 0.35, 0], 'مدقة', [0.2, 0.45, 0.2])
      ball('#d5a23f', [0, 0.8, 0], 'مئبر', [0.12, 0.2, 0.12])
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5
        stem([Math.cos(a) * 0.3, 0.1, Math.sin(a) * 0.3], [Math.cos(a) * 0.5, 0.65, Math.sin(a) * 0.5], 0.025, '#b59a4d', 'مئبر')
      }
    }

    function makeFruit() {
      ball('#c94d42', [0, 0, 0], 'ثمرة', [0.9, 1.1, 0.85])
      stem([0, 0.9, 0], [0.1, 1.3, 0], 0.07, '#79552e', 'ثمرة')
      ball('#4f984a', [0.35, 1.15, 0], 'ثمرة', [0.35, 0.12, 0.2])
      ball('#e6d49b', [0.15, 0, 0], 'بذرة', [0.15, 0.28, 0.1])
    }

    function makeGrape() {
      stem([0, -1, 0], [0, 1.3, 0], 0.09, '#8b663c', 'فرع العنب')
      for (let i = 0; i < 5; i++) {
        const y = 0.2 + i * 0.22
        ball('#9b6539', [0, y, 0.1], 'برعم', [0.13, 0.12, 0.13])
      }
      tube([[0, 0.3, 0], [0.5, 0.8, 0], [0.8, 1.1, 0]], 0.035, '#5c9a48', 'فرع العنب')
    }

    function makeOrchard() {
      const positions = [
        [-1.2, -0.8], [0, -0.8], [1.2, -0.8],
        [-1.2, 0.8], [0, 0.8], [1.2, 0.8]
      ]
      positions.forEach(([x, z]) => {
        stem([x, -1.2, z], [x, -0.1, z], 0.09, '#795332', 'شجرة')
        ball('#438b49', [x, 0.35, z], 'شجرة', [0.48, 0.55, 0.48])
      })
      const ground = add(
        new THREE.BoxGeometry(3.8, 0.08, 3.1),
        '#806b43',
        [0, -1.35, 0],
        'تربة'
      )
    }

    switch (selected) {
      case 'potato': makePotato(); break
      case 'taro': makeTaro(); break
      case 'garlic': makeGarlic(); break
      case 'strawberry': makeStrawberry(); break
      case 'flower': makeFlower(); break
      case 'fruit': makeFruit(); break
      case 'grape': makeGrape(); break
      case 'orchard': makeOrchard(); break
      default: makePotato()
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
        const name = hits[0].object.userData.partName
        const item = info[name]
        setPart({
          name,
          english: item?.[0] || 'Horticultural structure',
          description: item?.[1] || 'جزء من النموذج التعليمي المعروض.'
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
      const h = Math.max(mount.clientHeight, 350)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', resize)

    return () => {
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
  }, [selected])

  const current = models.find(model => model.id === selected)

  return (
    <section className="horti-lab" dir="rtl">
      <header className="horti-heading">
        <span>✦ LANDSCAPE • HORTICULTURE LAB</span>
        <h2>معمل إنتاج البساتين ثلاثي الأبعاد</h2>
        <p>استكشفي عينات الخضر والفاكهة والتكاثر الخضري والتقليم وتصميم البساتين.</p>
      </header>

      <div className="horti-stats">
        <div><strong>{models.length}</strong><span>نماذج تعليمية</span></div>
        <div><strong>360°</strong><span>تدوير واستكشاف</span></div>
        <div><strong>3D</strong><span>تعلم تفاعلي</span></div>
      </div>

      <h3 className="horti-list-title">اختاري النموذج</h3>
      <div className="horti-tabs">
        {models.map(model => (
          <button
            key={model.id}
            className={selected === model.id ? 'active' : ''}
            onClick={() => {
              setSelected(model.id)
              setPart(null)
            }}
          >
            {model.icon} {model.name}
          </button>
        ))}
      </div>

      <div className="horti-current">
        <span>{current?.group}</span>
        <h3>{current?.name}</h3>
      </div>

      <div className="horti-view">
        <div className="horti-view-label">اسحبي للتدوير • قرّبي بإصبعين • اضغطي على الأجزاء</div>
        <div className="horti-canvas" ref={mountRef} />
      </div>

      <div className="horti-info">
        <span>✧ دليل التعرف على الأجزاء</span>
        <h3>{part?.name || 'اختاري جزءًا من المجسم'}</h3>
        {part && <small>{part.english}</small>}
        <p>{part?.description || 'اضغطي على جزء من النموذج لعرض اسمه ووظيفته.'}</p>
      </div>

      <footer className="horti-owner">
        LANDSCAPE
        <span>إعداد وتصميم: رباب سماحه مختار</span>
      </footer>
    </section>
  )
}
