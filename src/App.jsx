import { useEffect, useState } from 'react'
import {
  BookOpen, GraduationCap, ClipboardList, Clock3,
  Layers3, CalendarDays, ChartNoAxesCombined,
  Home, UserRound, Bell, ChevronLeft, Play,
  Sparkles, Target, BookMarked, ArrowRight,
  CheckCircle2, XCircle, Lock, RotateCcw,
  Leaf, Award, Download
} from 'lucide-react'
import ThreeDLab from './ThreeDLab'
import './App.css'

const OWNER = 'رباب سماحه مختار'
const STORAGE_KEY = 'landscape-app-progress'

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : {}
  } catch {
    return {}
  }
}

const initialProgress = loadProgress()

const subjects = [
  { name: 'علم النبات', detail: '7 مستويات علمية', icon: Leaf, color: 'green' },
  { name: 'الكيمياء', detail: 'المحاضرات والاختبارات', icon: Layers3, color: 'purple' },
  { name: 'الفيزياء', detail: 'المحاضرات والاختبارات', icon: GraduationCap, color: 'blue' },
  { name: 'الرياضيات', detail: 'المحاضرات والاختبارات', icon: BookOpen, color: 'pink' },
  { name: 'الهندسة الزراعية', detail: '5 فصول علمية', icon: GraduationCap, color: 'green' }
]

const summaries = [
  { level: 1, title: 'الطحالب الخضراء المزرقة Cyanobacteria', content: 'كائنات بدائية النواة تحتوي على كلوروفيل A وصبغات الفيكوسيانين الزرقاء والفيكوارثرين الحمراء.' },
  { level: 1, title: 'الدياتومات Diatoms', content: 'تتميز بمظهر زجاجي لامع نتيجة وجود مادة السيليكا في جدارها الخلوي.' },
  { level: 1, title: 'كلاميدوموناس Chlamydomonas', content: 'طحلب أخضر أحادي الخلية يحتوي على بلاستيدة خضراء فنجانية الشكل وبقعة عينية حمراء حساسة للضوء.' },
  { level: 1, title: 'الطحالب الحمراء Rhodophyta', content: 'طحالب بحرية يغلب عليها اللون الأحمر لوجود صبغة الفيكوارثرين، مثل طحلب التيروكلاديا Pterocladia.' },

  { level: 2, title: 'ماركانتيا Marchantia', content: 'نبات حزازي كبدي منبطح، يمتد من سطحه السفلي أشباه جذور وحيدة الخلية وشريطية.' },
  { level: 2, title: 'فيوناريا Funaria', content: 'حزازي قائم يبدأ نموه بتكوين خيط أولي أخضر يسمى البيوتونيما Protonema عند إنبات الجراثيم.' },
  { level: 2, title: 'الأرشيجونة Archegonium', content: 'عضو التأنيث، ويتكون من جزء منتفخ يسمى البطن Venter يحتوي على البيضة، ويعلوه العنق Neck.' },
  { level: 2, title: 'الاستخدام الطبي للحزازيات', content: 'تستخدم بعض الحزازيات في الضمادات لقدرتها على امتصاص الماء، كما دُرست بعض مستخلصاتها لخصائصها المضادة للميكروبات.' },

  { level: 3, title: 'عاريات البذور Pinophyta', content: 'تحمل بويضاتها عارية على أوراق جرثومية، ولا تتكون لها ثمار حقيقية بعد الإخصاب.' },
  { level: 3, title: 'السيكادات Cycas', content: 'نباتات تشبه النخيل، وتنتج جاميطات ذكرية كبيرة يزيد قطرها عن 0.3 مم وفقًا للمحاضرة.' },
  { level: 3, title: 'الجنكو Ginkgo biloba', content: 'النوع الوحيد المتبقي من صفه، ويمتلك أوراقًا مروحية ثنائية الفص.' },
  { level: 3, title: 'تكون الثمار', content: 'يتحول جدار المبيض بعد الإخصاب إلى جدار الثمرة Pericarp، وتتحول أغلفة البويضة إلى قصرة البذرة Testa.' },

  { level: 4, title: 'سرخس كزبرة البئر Adiantum', content: 'يتكون النبات الجرثومي من ساق ريزومية تنمو تحت التربة وأوراق مركبة ريشية. تنثني حواف الوريقات لتكوّن غطاءً كاذبًا يحمي البثرات الجرثومية.' },
  { level: 4, title: 'سرخس البوليبوديوم Polypodium', content: 'تظهر البثرات الجرثومية على السطح السفلي للأوراق الخصبة، وتكون عارية دون أغطية.' },
  { level: 4, title: 'الكيس الجرثومي', content: 'يحتوي على طوق Annulus من خلايا ذات جدر سميكة يساعد في انفتاح الكيس وإطلاق الجراثيم، وتشارك خلايا الشفة في عملية الانفتاح.' },
  { level: 4, title: 'النبات الجاميطي Prothallus', content: 'تركيب أحادي المجموعة الكروموسومية، غالبًا قلبي الشكل. توجد الأرشيجونات قرب الثلمة القلبية، والأنثريدات ناحية الجزء الخلفي.' },

  { level: 5, title: 'النورة السنبلية المركبة', content: 'توجد في القمح، وتتكون من محور يحمل سنيبلات جالسة، وتوجد عند قاعدة السنيبلة قنابتان تعرفان بالقنابتين الخارجيتين Glumes.' },
  { level: 5, title: 'نورة الرأس Capitulum', content: 'توجد في عباد الشمس، ويتسع محور النورة ليحمل زهيرات شعاعية عند المحيط وزهيرات قرصية أنبوبية في المركز.' },
  { level: 5, title: 'تماثل الأزهار', content: 'شعاعي Actinomorphic: يمكن تقسيم الزهرة إلى نصفين متماثلين عبر أكثر من مستوى. وحيد التناظر Zygomorphic: عبر مستوى واحد فقط. وغير متناظر: لا يمكن تقسيمها إلى نصفين متماثلين.' },
  { level: 5, title: 'تحت الكأس Epicalyx', content: 'محيط زهري إضافي قد يوجد خارج الكأس، ويتكون من قنابات أو تراكيب تشبه السبلات.' },

  { level: 6, title: 'الكيس الجنيني Embryo Sac', content: 'الكيس الجنيني الناضج الشائع يحتوي على 8 أنوية موزعة في 7 خلايا: 3 خلايا مضادة، وخلية بيضية وخليتين مساعدتين، ونواتين قطبيتين.' },
  { level: 6, title: 'جدار حبة اللقاح', content: 'يتكون من جدار داخلي رقيق يسمى Intine، وجدار خارجي أكثر صلابة يسمى Exine، وقد يحمل زخارف ونتوءات مميزة.' },
  { level: 6, title: 'أغلفة البويضة', content: 'تحيط أغلفة البويضة بالنيوسيلة، ويختلف عدد الأغلفة باختلاف النوع النباتي.' },
  { level: 6, title: 'الإخصاب المزدوج', content: 'في النباتات الزهرية تتحد نواة ذكرية مع البيضة لتكوين الزيجوت، وتتحد النواة الذكرية الأخرى مع النواتين القطبيتين لتكوين نواة الأندوسبرم الأولية.' },

  { level: 7, title: 'الألجينيات Alginates', content: 'مواد غروية تستخرج من الطحالب البنية، وتستخدم في الصناعات الغذائية والدوائية كمثبتات ومكثفات، وتتميز بقدرتها العالية على امتصاص الماء.' },
  { level: 7, title: 'الآجار Agar-agar', content: 'مادة تستخلص من بعض الطحالب الحمراء مثل Gelidium وPterocladia، وتستخدم في إعداد البيئات الصلبة لتنمية الكائنات الدقيقة.' },
  { level: 7, title: 'اللاميناريا Laminaria', content: 'من الطحالب البنية التي تعد مصدرًا مهمًا لاستخلاص اليود.' },
  { level: 7, title: 'النوستوك Nostoc', content: 'من الطحالب الخضراء المزرقة القادرة على تثبيت النيتروجين الجوي، مما يساهم في زيادة خصوبة التربة.' }
]
const agriculturalSummaries = [
  {
    level: 1,
    title: 'آلات تجهيز الأرض والحرث',
    content: 'تُستخدم آلات تجهيز الأرض لتفكيك التربة وتقليبها وتهيئتها للزراعة. ومن أهمها المحاريث، ومنها المحراث القلاب المطرحي الذي يعمل على قطع شريحة من التربة وقلبها. ويُراعى عند اختيار آلة الحرث نوع التربة وحالتها والغرض من العملية.'
  },
  {
    level: 1,
    title: 'أجزاء المحراث القلاب المطرحي',
    content: 'يتكون المحراث القلاب المطرحي من أجزاء تعمل معًا لقطع التربة ورفعها وقلبها، ومن أهم الأجزاء سلاح المحراث والمطرحة واللوح المنزلق والإطار. تختلف وظيفة كل جزء بحسب تصميم المحراث.'
  },
  {
    level: 2,
    title: 'آلات البذر والزراعة والتسطير',
    content: 'تُستخدم آلات البذر لوضع البذور في التربة بطريقة منتظمة. وتساعد آلات التسطير على توزيع البذور في صفوف، مع التحكم في معدل التقاوي وعمق الزراعة وتغطية البذور بالتربة.'
  },
  {
    level: 2,
    title: 'أهمية انتظام الزراعة',
    content: 'يساعد انتظام توزيع البذور وعمق الزراعة على تحسين ظروف الإنبات وتقليل التزاحم بين النباتات. ويجب ضبط آلة الزراعة وفق نوع البذور وطبيعة الأرض.'
  },
  {
    level: 3,
    title: 'نظم الري السطحي',
    content: 'يعتمد الري السطحي على انتقال المياه فوق سطح التربة بفعل الجاذبية. ومن صوره الري بالأحواض والشرائح والخطوط. ويتأثر نجاحه بتسوية الأرض ونوع التربة ومعدل تصرف المياه.'
  },
  {
    level: 3,
    title: 'مميزات ومحددات الري السطحي',
    content: 'يتميز الري السطحي ببساطة مكوناته وإمكانية استخدامه في الأراضي المناسبة، لكن سوء التسوية أو عدم انتظام توزيع المياه قد يؤدي إلى اختلاف كمية المياه التي تصل إلى أجزاء الحقل.'
  },
  {
    level: 4,
    title: 'نظم الري بالتنقيط',
    content: 'يعتمد الري بالتنقيط على توصيل المياه بكميات صغيرة ومتكررة بالقرب من منطقة جذور النبات من خلال شبكة تضم مصدر المياه وخطوط الأنابيب والنقاطات. ويساعد ذلك على توجيه المياه إلى منطقة الجذور.'
  },
  {
    level: 4,
    title: 'مكونات شبكة الري بالتنقيط',
    content: 'تتضمن الشبكة عادة وحدة تحكم وترشيح، وخطوطًا رئيسية وفرعية، وخطوطًا جانبية ونقاطات. ويُعد الترشيح والصيانة الدورية من الأمور المهمة للمحافظة على انتظام التصرف ومنع انسداد النقاطات.'
  },
  {
    level: 5,
    title: 'نظم الري بالرش',
    content: 'يعتمد الري بالرش على ضخ المياه خلال شبكة من الأنابيب ثم توزيعها في صورة قطرات تشبه المطر بواسطة الرشاشات. ويتأثر انتظام التوزيع بضغط التشغيل ونوع الرشاش والمسافات بين الرشاشات والظروف الجوية.'
  },
  {
    level: 5,
    title: 'آلات رش المبيدات',
    content: 'تُستخدم آلات رش المبيدات لتوزيع محلول الرش على النباتات أو الأسطح المستهدفة. ومن أجزائها خزان المحلول والمضخة والمرشحات ومنظم الضغط والأنابيب والبشبوريات. ويجب معايرة آلة الرش واتباع تعليمات السلامة والملصق المعتمد للمبيد.'
  }
]

const agriculturalLevelsData = [
  {
    id: 1,
    title: 'آلات تجهيز الأرض والحرث',
    icon: '🚜',
    questions: [
      {
        type: 'mcq',
        q: 'ما الهدف الأساسي من عملية الحرث؟',
        options: [
          'تهيئة التربة للزراعة',
          'حصاد المحصول',
          'تجفيف البذور'
        ],
        correct: 0,
        explanation: 'تعمل عملية الحرث على تفكيك التربة وتهيئتها لاستقبال البذور ونمو النباتات.'
      },
      {
        type: 'mcq',
        q: 'ما الوظيفة الأساسية للمحراث القلاب المطرحي؟',
        options: [
          'قطع شريحة من التربة وقلبها',
          'توزيع البذور في صفوف',
          'ضخ المياه إلى الحقل'
        ],
        correct: 0,
        explanation: 'يقوم المحراث القلاب المطرحي بقطع شريحة التربة ورفعها وقلبها.'
      }
    ]
  },
  {
    id: 2,
    title: 'آلات البذر والزراعة والتسطير',
    icon: '🌱',
    questions: [
      {
        type: 'mcq',
        q: 'ما الوظيفة الأساسية لآلة التسطير؟',
        options: [
          'وضع البذور في صفوف منتظمة',
          'قلب التربة',
          'رش المبيدات'
        ],
        correct: 0,
        explanation: 'تعمل آلة التسطير على توزيع البذور في صفوف مع ضبط عمق الزراعة ومعدل التقاوي.'
      },
      {
        type: 'tf',
        q: 'يساعد ضبط عمق الزراعة على توفير ظروف مناسبة لإنبات البذور.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'عمق الزراعة من العوامل المؤثرة في الإنبات وظهور البادرات.'
      }
    ]
  },
  {
    id: 3,
    title: 'نظم الري السطحي',
    icon: '💧',
    questions: [
      {
        type: 'mcq',
        q: 'على أي قوة يعتمد انتقال المياه في الري السطحي؟',
        options: [
          'قوة الجاذبية',
          'الطاقة الشمسية مباشرة',
          'ضغط الهواء داخل الأنابيب'
        ],
        correct: 0,
        explanation: 'تتحرك المياه على سطح الأرض في نظم الري السطحي بفعل الجاذبية.'
      },
      {
        type: 'mcq',
        q: 'أي مما يلي يُعد من صور الري السطحي؟',
        options: [
          'الري بالأحواض',
          'الري بالتنقيط',
          'الري بالرش'
        ],
        correct: 0,
        explanation: 'الري بالأحواض من طرق الري السطحي، إلى جانب الري بالشرائح والخطوط.'
      }
    ]
  },
  {
    id: 4,
    title: 'نظم الري بالتنقيط',
    icon: '🌿',
    questions: [
      {
        type: 'mcq',
        q: 'أين توصل المياه في نظام الري بالتنقيط؟',
        options: [
          'بالقرب من منطقة جذور النبات',
          'إلى جميع أجزاء الحقل على هيئة أمطار',
          'إلى أعلى أوراق النبات فقط'
        ],
        correct: 0,
        explanation: 'يوصل نظام التنقيط المياه بكميات صغيرة بالقرب من منطقة الجذور.'
      },
      {
        type: 'tf',
        q: 'تساعد المرشحات في شبكة الري بالتنقيط على تقليل الشوائب التي قد تسبب انسداد النقاطات.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'الترشيح من العمليات المهمة لحماية النقاطات والمحافظة على انتظام خروج المياه.'
      }
    ]
  },
  {
    id: 5,
    title: 'الري بالرش وآلات رش المبيدات',
    icon: '🚿',
    questions: [
      {
        type: 'mcq',
        q: 'كيف توزع المياه في نظام الري بالرش؟',
        options: [
          'في صورة قطرات تشبه المطر',
          'من خلال غمر سطح الحقل بالكامل',
          'عن طريق نقاطات بجوار الجذور فقط'
        ],
        correct: 0,
        explanation: 'تقوم الرشاشات بتوزيع المياه في صورة قطرات تشبه المطر.'
      },
      {
        type: 'mcq',
        q: 'أي جزء من آلة رش المبيدات يُستخدم لرفع ضغط سائل الرش؟',
        options: [
          'المضخة',
          'خزان المحلول فقط',
          'الإطار'
        ],
        correct: 0,
        explanation: 'تعمل المضخة على تحريك سائل الرش وتوفير الضغط اللازم لتشغيل نظام الرش.'
      }
    ]
  }
]
const levelsData = [
  {
    id: 1, title: 'عالم الطحالب والبدائيات', icon: '🧪',
    questions: [
      {
        type: 'mcq',
        q: 'ما المادة المسؤولة عن المظهر الزجاجي اللامع في الدياتومات؟',
        options: ['السيليكا', 'الكلوروفيل b', 'الفيكوسيانين'],
        correct: 0,
        explanation: 'يحتوي جدار الدياتومات على السيليكا، وهي التي تمنحه المظهر الزجاجي اللامع.'
      },
      {
        type: 'mcq',
        q: 'ما شكل البلاستيدة الخضراء في طحلب كلاميدوموناس؟',
        options: ['شريطية حلزونية', 'فنجانية الشكل', 'قرصية متقطعة'],
        correct: 1,
        explanation: 'يتميز كلاميدوموناس ببلاستيدة خضراء كبيرة فنجانية الشكل.'
      },
      {
        type: 'tf',
        q: 'يغلب اللون الأحمر على الطحالب الحمراء لوجود صبغة الفيكوارثرين.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'الفيكوارثرين صبغة حمراء تساعد الطحالب الحمراء على امتصاص الضوء.'
      },
      {
        type: 'timed',
        q: 'ما وظيفة البقعة العينية في طحلب الكلاميدوموناس؟',
        options: ['توجيه الحركة نحو الضوء', 'تخزين النشا', 'الانقسام الخلوي'],
        correct: 0, time: 12,
        explanation: 'البقعة العينية حساسة للضوء وتساعد الطحلب على توجيه حركته نحوه.'
      }
    ]
  },
  {
    id: 2, title: 'الحزازيات والأرشيجونات', icon: '🌿',
    questions: [
      {
        type: 'mcq',
        q: 'ما اسم الخيط الأول الأخضر الذي ينشأ عند إنبات جراثيم حزاز الفيوناريا؟',
        options: ['الكاليبترا', 'البيوتونيما Protonema', 'الأرشيجونة'],
        correct: 1,
        explanation: 'البيوتونيما هي المرحلة الخيطية الخضراء الأولية التي تنشأ من إنبات الجرثومة.'
      },
      {
        type: 'mcq',
        q: 'ماذا يسمى الجزء المنتفخ في قاعدة الأرشيجونة الذي يحتوي على البيضة؟',
        options: ['العنق Neck', 'البطن Venter', 'العلبة Capsule'],
        correct: 1,
        explanation: 'البطن هو الجزء المنتفخ من الأرشيجونة، ويحتوي على الخلية البيضية.'
      },
      {
        type: 'tf',
        q: 'تستخدم بعض الحزازيات في الضمادات الطبية لقدرتها على امتصاص الماء.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'تتميز بعض الحزازيات بقدرة مرتفعة على امتصاص السوائل، ولذلك استخدمت في الضمادات.'
      },
      {
        type: 'timed',
        q: 'أشباه الجذور في نبات الماركانتيا من أي نوع؟',
        options: ['وحيدة الخلية', 'عديدة الخلايا', 'غضروفية سميكة'],
        correct: 0, time: 10,
        explanation: 'يمتد من السطح السفلي للماركانتيا أشباه جذور وحيدة الخلية.'
      }
    ]
  },
  {
    id: 3, title: 'عاريات ومغطاة البذور', icon: '🌲',
    questions: [
      {
        type: 'mcq',
        q: 'كم يبلغ قطر الجاميطات الذكرية في نباتات السيكاس وفقًا للمحاضرة؟',
        options: ['أقل من 0.01 مم', 'تزيد عن 0.3 مم', 'حوالي 5 مم'],
        correct: 1,
        explanation: 'تتميز السيكادات بجاميطات ذكرية كبيرة الحجم، ويزيد قطرها وفقًا للمحاضرة عن 0.3 مم.'
      },
      {
        type: 'mcq',
        q: 'إلى ماذا يتحول جدار المبيض بعد الإخصاب؟',
        options: ['قصرة البذرة Testa', 'جدار الثمرة Pericarp', 'الشمراخ الزهري'],
        correct: 1,
        explanation: 'جدار المبيض يتحول إلى جدار الثمرة، أما أغلفة البويضة فتتحول إلى قصرة البذرة.'
      },
      {
        type: 'tf',
        q: 'نبات Ginkgo biloba هو النوع الوحيد المتبقي من صفه.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'الجنكو هو النوع الحي الوحيد المتبقي من مجموعته النباتية.'
      },
      {
        type: 'mcq',
        q: 'أي صف من عاريات البذور يحتوي على أوعية خشبية حقيقية؟',
        options: ['الصف الصنوبري', 'الصف النيتي Gnetopsida', 'الصف السيكادي'],
        correct: 1,
        explanation: 'تتميز مجموعة النيتوفايت بوجود عناصر وعائية خشبية حقيقية وفق التصنيف الدراسي الشائع.'
      }
    ]
  },
  {
    id: 4, title: 'السرخسيات والنباتات الوعائية اللابذرية', icon: '🌿',
    questions: [
      {
        type: 'mcq',
        q: 'ما التركيب الذي يغطي البثرات الجرثومية في سرخس كزبرة البئر Adiantum؟',
        options: ['غطاء كاذب من حافة الوريقة', 'غطاء حقيقي منفصل', 'بثرات عارية دون غطاء'],
        correct: 0,
        explanation: 'تنثني حافة الوريقة إلى أسفل لتكوّن غطاءً كاذبًا يحمي البثرات الجرثومية.'
      },
      {
        type: 'mcq',
        q: 'ما اسم الخلايا التي تشارك في انفتاح الكيس الجرثومي؟',
        options: ['خلايا الشفة Lip cells', 'خلايا القناة', 'الخلايا المساعدة'],
        correct: 0,
        explanation: 'تشارك خلايا الشفة في عملية انفتاح الكيس، بينما يساعد الطوق Annulus في آلية إطلاق الجراثيم.'
      },
      {
        type: 'tf',
        q: 'تكون البثرات الجرثومية في سرخس البوليبوديوم عارية دون أغطية.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'يتميز Polypodium بوجود بثرات جرثومية عارية على السطح السفلي للأوراق الخصبة.'
      },
      {
        type: 'timed',
        q: 'أين توجد الأرشيجونات على النبات الجاميطي Prothallus؟',
        options: ['قرب الثلمة القلبية', 'عند الساق الريزومية', 'على الأوراق الجرثومية'],
        correct: 0, time: 12,
        explanation: 'توجد الأرشيجونات قرب الثلمة القلبية في الجزء الأمامي من البروثالوس، والأنثريدات ناحية الجزء الخلفي.'
      }
    ]
  },
  {
    id: 5, title: 'مورفولوجيا الأزهار والنورات', icon: '🌸',
    questions: [
      {
        type: 'mcq',
        q: 'ما نوع النورة الموجودة في نبات القمح؟',
        options: ['سنبلية مركبة Compound spike', 'نورة رأسية', 'نورة مشطية'],
        correct: 0,
        explanation: 'القمح يحمل نورة سنبلية مركبة، ويتكون محورها من سنيبلات جالسة.'
      },
      {
        type: 'mcq',
        q: 'ما نوع الزهيرات الموجودة في مركز نورة عباد الشمس؟',
        options: ['زهيرات قرصية أنبوبية', 'زهيرات شعاعية', 'قنابع خارجية'],
        correct: 0,
        explanation: 'توجد الزهيرات القرصية الأنبوبية في المركز، وتحيط بها الزهيرات الشعاعية.'
      },
      {
        type: 'tf',
        q: 'الزهرة وحيدة التناظر يمكن تقسيمها إلى نصفين متماثلين بمستوى واحد فقط.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'الزهرة وحيدة التناظر Zygomorphic لها مستوى واحد فقط يقسمها إلى نصفين متماثلين.'
      },
      {
        type: 'mcq',
        q: 'ما اسم المحيط الزهري الإضافي الذي يوجد خارج الكأس؟',
        options: ['تحت الكأس Epicalyx', 'التويج Corolla', 'التخت Receptacle'],
        correct: 0,
        explanation: 'تحت الكأس محيط إضافي يوجد خارج الكأس، ويظهر في بعض النباتات.'
      }
    ]
  },
  {
    id: 6, title: 'التلقيح والتكاثر وتكون البذور', icon: '🔬',
    questions: [
      {
        type: 'mcq',
        q: 'كم عدد الأنوية في الكيس الجنيني الناضج الشائع؟',
        options: ['8 أنوية', '4 أنوية', '16 نواة'],
        correct: 0,
        explanation: 'الكيس الجنيني الشائع يحتوي على 8 أنوية موزعة في 7 خلايا.'
      },
      {
        type: 'mcq',
        q: 'ما اسم الخليتين المجاورتين للبيضة عند القطب النقيري؟',
        options: ['الخليتان المساعدتان Synergids', 'الخلايا المضادة Antipodals', 'النواتان القطبيتان'],
        correct: 0,
        explanation: 'توجد الخليتان المساعدتان بجوار البيضة عند القطب النقيري، وتشكلان معها جهاز البيضة.'
      },
      {
        type: 'tf',
        q: 'يتكون الجدار الداخلي لحبة اللقاح من مادة سليلوزية رقيقة.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'يسمى الجدار الداخلي Intine، أما الجدار الخارجي Exine فيتميز بصلابته وزخارفه.'
      },
      {
        type: 'timed',
        q: 'ماذا ينتج عن اتحاد النواتين القطبيتين في الكيس الجنيني؟',
        options: ['نواة ثنائية المجموعة الكروموسومية', 'الزيجوت مباشرة', 'نواة النيوسيلة'],
        correct: 0, time: 10,
        explanation: 'ينتج عن اتحادهما نواة مركزية ثنائية المجموعة الكروموسومية، ثم تشارك في تكوين الأندوسبرم بعد الإخصاب المزدوج.'
      }
    ]
  },
  {
    id: 7, title: 'الأهمية الاقتصادية والصناعية للنباتات', icon: '🏆',
    questions: [
      {
        type: 'mcq',
        q: 'من أين تستخرج مادة الألجينيات Alginates؟',
        options: ['الطحالب البنية', 'الطحالب الخضراء', 'الحزازيات'],
        correct: 0,
        explanation: 'تستخرج الألجينيات من الطحالب البنية، وتستخدم في الصناعات الغذائية والدوائية كمثبتات ومكثفات.'
      },
      {
        type: 'mcq',
        q: 'من أي الطحالب تستخرج مادة الآجار Agar-agar؟',
        options: ['Gelidium و Pterocladia', 'Fucus فقط', 'Spirogyra'],
        correct: 0,
        explanation: 'يستخرج الآجار من بعض الطحالب الحمراء، ويستخدم في إعداد بيئات صلبة لزراعة الكائنات الدقيقة.'
      },
      {
        type: 'tf',
        q: 'يعد طحلب Laminaria البني مصدرًا مهمًا لاستخلاص اليود.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'بعض الطحالب البنية ومنها Laminaria تتراكم فيها مركبات اليود.'
      },
      {
        type: 'mcq',
        q: 'لماذا تستخدم بعض الحزازيات في صناعة الضمادات الطبية؟',
        options: ['لقدرتها على امتصاص السوائل', 'لأنها تنتج بذورًا كبيرة', 'لأنها لا تحتاج إلى الماء'],
        correct: 0,
        explanation: 'تتميز بعض الحزازيات بقدرتها العالية على امتصاص الماء والسوائل، ولذلك استخدمت في تطبيقات الضمادات.'
      }
    ]
  }
]

const pages = [
  'الرئيسية',
  'المواد',
  'الاختبارات',
  'الملخصات',
  'المذاكرة',
  'مستوايا',
  'المعمل 3D',
  'حسابي'
]

const pageIcons = [
  Home,
  BookOpen,
  ClipboardList,
  BookMarked,
  Clock3,
  ChartNoAxesCombined,
  Leaf,
  UserRound
]

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [installPrompt, setInstallPrompt] = useState(null)

  useEffect(() => {
    const handleInstall = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }

    window.addEventListener('beforeinstallprompt', handleInstall)

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .catch(error => console.log('PWA registration error:', error))
      })
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstall)
    }
  }, [])

  async function installApp() {
    if (!installPrompt) {
      alert('لو بتستخدم iPhone افتح قائمة المشاركة واختر إضافة إلى الشاشة الرئيسية.')
      return
    }

    installPrompt.prompt()
    await installPrompt.userChoice
    setInstallPrompt(null)
  }

  const [active, setActive] = useState('الرئيسية')
  const [selectedSubject, setSelectedSubject] = useState('علم النبات')
  const [selectedLevel, setSelectedLevel] = useState(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const [unlocked, setUnlocked] = useState(
    initialProgress.unlocked || [1]
  )

  const [completed, setCompleted] = useState(
    initialProgress.completed || []
  )

  const [bestScores, setBestScores] = useState(
    initialProgress.bestScores || {}
  )

  const [studySeconds, setStudySeconds] = useState(
    initialProgress.studySeconds || 0
  )

  const [quizSeconds, setSecondsForQuiz] = useState(0)

  const [tasks, setTasks] = useState(
    initialProgress.tasks || [
      { text: 'مراجعة المحاضرة الأولى', done: false },
      { text: 'حل اختبار علم النبات', done: false },
      { text: 'قراءة الملخص', done: false }
    ]
  )

 const activeLevelsData = selectedSubject === 'الهندسة الزراعية'
  ? agriculturalLevelsData
  : levelsData

const activeSummaries = selectedSubject === 'الهندسة الزراعية'
  ? agriculturalSummaries
  : summaries

const level = activeLevelsData.find(item => item.id === selectedLevel)
  const question = level?.questions[questionIndex]
  const doneTasks = tasks.filter(task => task.done).length

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        unlocked,
        completed,
        bestScores,
        studySeconds,
        tasks
      }))
    } catch (error) {
      console.error('Landscape save error:', error)
    }
  }, [unlocked, completed, bestScores, studySeconds, tasks])

  useEffect(() => {
    if (!question || question.type !== 'timed' || answered || finished) return

    setSecondsForQuiz(question.time || 10)

    const timer = setInterval(() => {
      setSecondsForQuiz(value => {
        if (value <= 1) {
          clearInterval(timer)
          setAnswered(true)
          setSelectedAnswer(-1)
          return 0
        }
        return value - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [questionIndex, selectedLevel, answered, finished])

  function openLevel(id) {
    if (!unlocked.includes(id)) return
    setSelectedLevel(id)
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setAnswered(false)
    setScore(0)
    setFinished(false)
    setActive('الاختبارات')
  }

  function chooseAnswer(index) {
    if (answered) return
    setSelectedAnswer(index)
    setAnswered(true)
    if (index === question.correct) setScore(value => value + 1)
  }

  function nextQuestion() {
    if (questionIndex < level.questions.length - 1) {
      setQuestionIndex(value => value + 1)
      setSelectedAnswer(null)
      setAnswered(false)
    } else {
      setFinished(true)

      setCompleted(value =>
        value.includes(level.id) ? value : [...value, level.id]
      )

      setBestScores(value => ({
        ...value,
        [level.id]: Math.max(value[level.id] ?? 0, score)
      }))

      const nextId = level.id + 1

      if (nextId <= activeLevelsData.length && !unlocked.includes(nextId)) {
        setUnlocked(value => [...value, nextId])
      }
    }
  }

  function backToLevels() {
    setSelectedLevel(null)
    setFinished(false)
    setActive('الاختبارات')
  }

  function navigate(page) {
    setActive(page)
    setSelectedLevel(null)
    setFinished(false)
  }

  function openService(name) {
    if (name === 'كروت المراجعة') {
      navigate('الملخصات')
    } else if (name === 'مؤقت المذاكرة') {
      navigate('المذاكرة')
    } else if (name === 'المعمل ثلاثي الأبعاد') {
      navigate('المعمل 3D')
    } else {
      navigate(name)
    }
  }

  return (
    <div className="app" dir="rtl">
      {showIntro && (
        <div className="intro-screen">
          <div className="intro-glow"></div>

          <div className="intro-content">
            <div className="intro-logo">
              <GraduationCap size={55} />
            </div>

            <span className="intro-small">WELCOME TO YOUR WORLD</span>

            <h1>LANDSCAPE</h1>

            <p>رحلتك نحو التفوق تبدأ من هنا</p>

            <div className="intro-line"></div>

            <span className="intro-owner">
              تصميم وتطوير {OWNER}
            </span>

            <button
              className="intro-start"
              onClick={() => setShowIntro(false)}
            >
              ابدأ رحلتك
              <ArrowRight size={19} />
            </button>

            <button
              className="intro-install"
              onClick={installApp}
            >
              <Download size={17} />
              تثبيت التطبيق
            </button>
          </div>

          <div className="intro-footer">LEARN • GROW • ACHIEVE</div>
        </div>
      )}

      <header className="topbar">
        <div className="brand">
          <div className="brand-icon"><GraduationCap size={25} /></div>
          <div>
            <h1>Landscape</h1>
            <span>رحلتك نحو التفوق</span>
          </div>
        </div>

        <div className="owner-mini">{OWNER}</div>

        <button className="icon-button" aria-label="الإشعارات">
          <Bell size={21} />
          <i />
        </button>
      </header>

      <main>
        {active === 'الرئيسية' && (
          <>
            <section className="welcome">
              <div>
                <span className="eyebrow">مساحة نجاحك تبدأ هنا ✨</span>
                <h2>أهلًا بك!</h2>
                <p>كل خطوة صغيرة تقربك من حلمك.</p>
                <small>تصميم وتطوير {OWNER}</small>
              </div>
              <div className="welcome-art"><GraduationCap size={58} /></div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div>
                  <h3>ملخص إنجازك</h3>
                  <p>تابع تقدمك الدراسي</p>
                </div>
                <ChartNoAxesCombined size={23} />
              </div>

              <div className="stats">
                <div className="stat-card">
                  <div className="stat-icon purple"><BookOpen /></div>
                  <strong>{subjects.length}</strong>
                  <span>المواد الدراسية</span>
                </div>

                <div className="stat-card">
                  <div className="stat-icon pink"><Clock3 /></div>
                  <strong>{(studySeconds / 3600).toFixed(1)}</strong>
                  <span>ساعات المذاكرة</span>
                </div>

                <div className="stat-card">
                  <div className="stat-icon blue"><ClipboardList /></div>
                  <strong>{completed.length}</strong>
                  <span>المستويات المكتملة</span>
                </div>
              </div>
            </section>

            <section className="goal-card">
              <div className="goal-top">
                <div>
                  <span>مهامك اليومية</span>
                  <h3>إنجازك اليومي</h3>
                </div>
                <div className="target-icon"><Target size={27} /></div>
              </div>

              <div className="progress-info">
                <span>تقدم المهام</span>
                <strong>
                  {tasks.length ? Math.round(doneTasks / tasks.length * 100) : 0}%
                </strong>
              </div>

              <div className="progress-track">
                <div style={{
                  width: `${tasks.length ? doneTasks / tasks.length * 100 : 0}%`
                }} />
              </div>

              <p>كل مهمة تنجزها تقربك من هدفك.</p>
            </section>

            <section className="section">
              <div className="section-heading">
                <div>
                  <h3>خدماتك الدراسية</h3>
                  <p>كل أدواتك في مكان واحد</p>
                </div>
                <Sparkles size={22} />
              </div>

              <div className="services-grid">
                {[
                  ['الاختبارات', ClipboardList, 'purple'],
                  ['الملخصات', BookOpen, 'pink'],
                  ['كروت المراجعة', Layers3, 'blue'],
                  ['مؤقت المذاكرة', Clock3, 'green'],
                  ['المعمل ثلاثي الأبعاد', Leaf, 'green']
                ].map(([name, Icon, color]) => (
                  <button
                    className="service-card"
                    key={name}
                    onClick={() => openService(name)}
                  >
                    <div className={`service-icon ${color}`}>
                      <Icon size={25} />
                    </div>
                    <span>{name}</span>
                    <ChevronLeft size={17} />
                  </button>
                ))}
              </div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div>
                  <h3>مهام اليوم</h3>
                  <p>خطط ليومك وحقق أهدافك</p>
                </div>
                <CalendarDays size={22} />
              </div>

              {tasks.map((task, i) => (
                <label className="task" key={i}>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={e => setTasks(value =>
                      value.map((item, index) =>
                        index === i
                          ? { ...item, done: e.target.checked }
                          : item
                      )
                    )}
                  />
                  <span className={task.done ? 'task-done' : ''}>
                    {task.text}
                  </span>
                </label>
              ))}
            </section>

            <section className="timer-banner">
              <div>
                <span>وقتك هو استثمارك</span>
                <h3>ابدأ جلسة مذاكرة</h3>
                <button onClick={() => navigate('المذاكرة')}>
                  <Play size={16} fill="currentColor" />
                  ابدأ الآن
                </button>
              </div>
              <Clock3 size={60} />
            </section>
          </>
        )}

        {active === 'المواد' && (
          <section className="page-section">
            <div className="page-title">
              <h2>موادي الدراسية</h2>
              <p>اختر المادة لبدء رحلتك</p>
            </div>

            {subjects.map(subject => {
              const Icon = subject.icon

              return (
                <button
                  className="subject-card"
                  key={subject.name}
                 onClick={() => {
  setSelectedSubject(subject.name)
  setSelectedLevel(null)
  setFinished(false)
  navigate('الملخصات')
}}
                >
                  <div className={`subject-icon ${subject.color}`}>
                    <Icon size={23} />
                  </div>

                  <div className="subject-info">
                    <strong>{subject.name}</strong>
                    <span>{subject.detail}</span>
                  </div>

                  <ChevronLeft size={18} />
                </button>
              )
            })}

            <p className="owner-note">
              المحتوى الدراسي يضاف ويحدّث باستمرار.
            </p>
          </section>
        )}

        {active === 'الاختبارات' && (
          <section className="page-section">
            {!selectedLevel && (
              <>
                <div className="page-title">
                  <h2>اختبارات المستويات</h2>
                  <p>{activeLevelsData.length} فصول · {activeLevelsData.reduce((total, item) => total + item.questions.length, 0)} أسئلة · تعلم من كل إجابة</p>
                </div>

                <div className="level-progress">
                  <strong>{completed.length} / {activeLevelsData.length}</strong>
                  <span>مستويات مكتملة</span>
                </div>

                {activeLevelsData.map(item => {
                  const isOpen = unlocked.includes(item.id)

                  return (
                    <button
                      className={`level-card ${!isOpen ? 'locked' : ''}`}
                      key={item.id}
                      onClick={() => openLevel(item.id)}
                      disabled={!isOpen}
                    >
                      <span className="level-emoji">{item.icon}</span>

                      <span className="level-info">
                        <strong>
                          المستوى {item.id}: {item.title}
                        </strong>
                        <small>
                          {item.questions.length} أسئلة ·{' '}
                          {completed.includes(item.id)
                            ? `مكتمل · أفضل درجة ${bestScores[item.id] ?? 0}/${item.questions.length}`
                            : isOpen ? 'متاح الآن' : 'مغلق'}
                        </small>
                      </span>

                      {isOpen ? <ChevronLeft /> : <Lock />}
                    </button>
                  )
                })}
              </>
            )}

            {selectedLevel && level && !finished && question && (
              <div className="quiz-card">
                <button className="back-button" onClick={backToLevels}>
                  <ArrowRight size={18} />
                  العودة للمستويات
                </button>

                <div className="quiz-meta">
                  <span>المستوى {level.id}</span>
                  <span>
                    السؤال {questionIndex + 1} من {level.questions.length}
                  </span>
                </div>

                <div className="progress-track">
                  <div style={{
                    width: `${(questionIndex + 1) / level.questions.length * 100}%`
                  }} />
                </div>

                {question.type === 'timed' && (
                  <div className="timer-chip">
                    <Clock3 size={16} />
                    الوقت المتبقي: {quizSeconds} ثانية
                  </div>
                )}

                <h3 className="question-text">{question.q}</h3>

                <div className="answers">
                  {question.options.map((option, index) => {
                    let className = 'answer-option'

                    if (answered && index === question.correct) {
                      className += ' correct'
                    } else if (answered && index === selectedAnswer) {
                      className += ' wrong'
                    }

                    return (
                      <button
                        className={className}
                        key={option}
                        onClick={() => chooseAnswer(index)}
                        disabled={answered}
                      >
                        <span>{['أ', 'ب', 'ج', 'د'][index]}</span>
                        {option}

                        {answered && index === question.correct && (
                          <CheckCircle2 />
                        )}

                        {answered && index === selectedAnswer &&
                          index !== question.correct && <XCircle />}
                      </button>
                    )
                  })}
                </div>

                {answered && (
                  <div className="answer-feedback">
                    <strong>
                      {selectedAnswer === question.correct
                        ? '🎉 إجابة صحيحة! ممتاز'
                        : '💡 راجع المعلومة مرة أخرى'}
                    </strong>

                    <p>
                      <b>الإجابة الصحيحة:</b> {question.options[question.correct]}
                    </p>

                    <p>
                      <b>التفسير العلمي:</b> {question.explanation}
                    </p>
                  </div>
                )}

                <button
                  className="primary-button"
                  onClick={nextQuestion}
                  disabled={!answered}
                >
                  {questionIndex === level.questions.length - 1
                    ? 'إنهاء الاختبار'
                    : 'السؤال التالي'}
                  <ChevronLeft size={18} />
                </button>
              </div>
            )}

            {selectedLevel && finished && level && (
              <div className="result-card">
                <div className="result-icon"><Award size={48} /></div>
                <h2>أحسنت!</h2>
                <p>أنهيت {level.title}</p>
                <strong className="result-score">
                  {score} / {level.questions.length}
                </strong>
                <p>درجتك في هذا المستوى</p>

                <div className="result-message">
                  {score === level.questions.length
                    ? 'رائع! كل إجاباتك صحيحة 🌟'
                    : 'استمر في المراجعة، ويمكنك إعادة الاختبار.'}
                </div>

                <button className="primary-button" onClick={backToLevels}>
                  العودة للمستويات
                </button>

                <button
                  className="secondary-button"
                  onClick={() => openLevel(level.id)}
                >
                  <RotateCcw size={17} />
                  إعادة الاختبار
                </button>
              </div>
            )}
          </section>
        )}

        {active === 'الملخصات' && (
          <section className="page-section">
            <div className="page-title">
              
             <h2>ملخصات {selectedSubject}</h2>
<p>
  {selectedSubject === 'الهندسة الزراعية'
    ? 'خمسة فصول للمراجعة والفهم والتدريب'
    : 'مراجعة مركزة للمحاضرات السبعة'}
</p>
            </div>

            {Array.from(
  { length: activeLevelsData.length },
  (_, index) => index + 1
).map(number => {
  const currentLevel = activeLevelsData.find(item => item.id === number)

  return (
    <div className="summary-group" key={number}>
      <h3>
        <span>{currentLevel?.icon || '📚'}</span>
        الفصل {number}: {currentLevel?.title}
      </h3>

      {activeSummaries
        .filter(item => item.level === number)
        .map(item => (
          <details className="summary-card" key={item.title}>
            <summary>
              <BookMarked size={19} />
              <span>{item.title}</span>
              <ChevronLeft size={17} />
            </summary>
            <p>{item.content}</p>
          </details>
        ))}
    </div>
  )
})}
          </section>
        )}

        {active === 'المعمل 3D' && <ThreeDLab />}

        {active === 'المذاكرة' && (
          <StudyTimer
            onStudySecond={() => setStudySeconds(value => value + 1)}
          />
        )}

        {active === 'مستوايا' && (
          <section className="page-section">
            <div className="page-title">
              <h2>مستواي الدراسي</h2>
              <p>تابع تقدمك في Landscape</p>
            </div>

            <div className="result-card">
              <ChartNoAxesCombined size={42} />
              <h2>{completed.length} من 7 مستويات</h2>
              <p>مستويات الاختبارات المكتملة</p>
              <strong className="result-score">
                {Math.round(completed.length / 7 * 100)}%
              </strong>

              <div className="progress-track">
                <div style={{
                  width: `${completed.length / 7 * 100}%`
                }} />
              </div>

              <p>
                إجمالي وقت المذاكرة: {(studySeconds / 3600).toFixed(1)} ساعة
              </p>
            </div>

            {activeLevelsData.map(item => (
              <div className="progress-row" key={item.id}>
                <span>{item.icon} المستوى {item.id}</span>
                <strong>
                  {completed.includes(item.id)
                    ? `مكتمل · ${bestScores[item.id] ?? 0}/${item.questions.length}`
                    : unlocked.includes(item.id) ? 'متاح' : 'مغلق'}
                </strong>
              </div>
            ))}
          </section>
        )}

        {active === 'حسابي' && (
          <section className="page-section">
            <div className="profile-card">
              <div className="profile-avatar">
                <GraduationCap size={42} />
              </div>
              <h2>{OWNER}</h2>
              <p>صاحبة ومصممة تطبيق Landscape</p>
              <div className="profile-brand">Landscape</div>
              <div className="profile-credit">
                بالعلم نصنع طريقنا نحو المستقبل ✨
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="owner-footer">
        <strong>Landscape</strong>
        <span>تصميم وتطوير {OWNER}</span>
      </footer>

      <nav className="bottom-nav">
        {pages.map((page, i) => {
          const Icon = pageIcons[i]

          return (
            <button
              key={page}
              className={active === page ? 'nav-item active' : 'nav-item'}
              onClick={() => navigate(page)}
            >
              <Icon size={21} />
              <span>{page}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

function StudyTimer({ onStudySecond }) {
  const [seconds, setSeconds] = useState(25 * 60)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return

    const timer = setInterval(() => {
      onStudySecond?.()

      setSeconds(value => {
        if (value <= 1) {
          clearInterval(timer)
          setRunning(false)
          return 0
        }
        return value - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [running, onStudySecond])

  const minutesText = String(Math.floor(seconds / 60)).padStart(2, '0')
  const secondsText = String(seconds % 60).padStart(2, '0')

  return (
    <section className="page-section timer-page">
      <div className="page-title">
        <h2>مؤقت المذاكرة</h2>
        <p>ركز في هدفك وخذ وقتك</p>
      </div>

      <div className="timer-circle">
        <Clock3 size={35} />
        <strong>{minutesText}:{secondsText}</strong>
        <span>
          {running
            ? 'وقت التركيز'
            : seconds === 0 ? 'انتهت الجلسة' : 'جلسة تركيز'}
        </span>
      </div>

      <button
        className="primary-button"
        onClick={() => setRunning(value => !value)}
        disabled={seconds === 0}
      >
        {running ? 'إيقاف مؤقت' : 'ابدأ المذاكرة'}
        <Play size={17} />
      </button>

      <button
        className="secondary-button"
        onClick={() => {
          setRunning(false)
          setSeconds(25 * 60)
        }}
      >
        <RotateCcw size={17} />
        إعادة ضبط
      </button>

      <p className="owner-note">Landscape · {OWNER}</p>
    </section>
  )
}

export default App