import {useState,useRef,useEffect} from 'react'
import {motion,AnimatePresence,MotionConfig,useReducedMotion,useScroll,useTransform} from 'motion/react'
import {ArrowDown,ArrowUp,ArrowUpRight,ArrowLeft,ArrowRight,Sun,Moon,Menu,X,Pause,Play,Copy,Check,Download,Maximize2,Mail,ZoomIn,ZoomOut,Globe,Github,Linkedin} from 'lucide-react'
import {personalData} from './data/personalData'

export type Language='en'|'ar'
export type Theme='light'|'dark'
const {email,github,linkedin,phone}=personalData.contact
const cv='/Khalil_Alkhawlani_CV.pdf'
const company='https://bariqcode.com/'
const live='https://triad-three.vercel.app/home'
const read=(k:string)=>{try{return localStorage.getItem('ka.'+k)}catch{return null}}
const remember=(k:string,v:string)=>{try{localStorage.setItem('ka.'+k,v)}catch{}}
const num=(n:number)=>String(n).padStart(2,'0')
const ease=[.22,1,.36,1] as const
function Seal(){
 return <svg className="seal" viewBox="0 0 53 43" fill="currentColor" aria-hidden="true">
 <path d="M4 4h9v15L28 4h11L22 21l17 18H27L13 24v15H4z"/>
 <path fill="var(--blue)" d="M42 0q0 10-11 11 11 1 11 12 1-11 11-12Q43 10 42 0Z"/>
 </svg>
}
function Current({still,night}:{still:boolean,night:boolean}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const el=ref.current!,ctx=el.getContext('2d')
  if(!ctx)return
  let w=1,h=1,raf=0,inView=true,clock=0,last=0,progress=0,mx=-500,my=-500,tx=-500,ty=-500
  const colors=night?['#377bf5','#67eeec','#7399ff','#6d56f2','#c6ecff']:['#1447f0','#0085fe','#36cbd4','#6555f5','#ffffff']
  function draw(){
   if(!ctx)return
   const t=clock*.00042+progress*1.9,sm=w<700,amp=sm ? .60:1
   ctx.clearRect(0,0,w,h)
   const lines=sm?32:51,cols=sm?87:163
   // Project two folding sheets of short strokes. The waves shift with pointer position and scroll depth.
   for(let side=0;side<2;side++){
    for(let j=0;j<lines;j++){
     const v=j/(lines-1),z=v-.5,phase=t*(side?1:-1)+v*2.3+side*2.2
     const flow=(t*.53+j*.618)%1
     const c=colors[j%12===0?4:j%7===1?2:side?(j%3===0?3:0):(j%4===1?0:1)]
     ctx.fillStyle=c
     for(let i=0;i<cols;i++){
      const u=(i+flow)/cols
      const twist=Math.sin(u*6.7+phase*.74+side*1.5),bend=Math.cos(u*4.1-phase*.46)
      const d=.5+.5*Math.sin(phase+u*8),depth=(.53+d*.63)
      const rise=sm ? .25:.32
      let x=w*(-.1+u*.87+z*.12*bend+Math.sin(u*6+phase)*.026)
      if(side)x=w-x
      let y=h*((side ? .21:.27)+u*.64+rise*(.4*Math.sin(5*u+t*.54+side)+.30*Math.cos(8*u+t*.72+side*1.6))+(z*(.22+.29*twist)+.07*bend)*amp)
      const dx=x-mx,dy=y-my,r2=dx*dx+dy*dy
      if(r2<44000){const k=.62*Math.pow(1-r2/44000,3);x+=dx*k;y+=dy*k}
      const fade=Math.min(1,(1-u)*3.2)*Math.min(1,Math.abs(x/w-.5)*2.45+.01)
      const mask=Math.min(1,Math.max(.025,Math.abs(x/w-.5)*(sm?3.55:4)-.81+(y/h-.51)*2.8))
      const alpha=fade*mask*(.26+.61*d)*(.4+.6*Math.sin(v*Math.PI))
      if(alpha<.028)continue
      ctx.globalAlpha=alpha
      const size=(sm?1.34:1.68)*depth
      ctx.fillRect(x,y,size*(1.4+.6*bend),size)
     }
    }
   }
   ctx.globalAlpha=1
  }
  const tick=(now:number)=>{
   raf=0
   if(!inView||document.hidden)return
   if(now-last>=(w<700?32:24)){
    clock+=Math.min(now-last,60);last=now
    mx+=(tx-mx)*.13;my+=(ty-my)*.13;progress+=(Math.min(1,window.scrollY/h)-progress)*.08
    draw()
   }
   if(!still)raf=requestAnimationFrame(tick)
  }
  const start=()=>{if(!raf&&!still&&inView&&!document.hidden)raf=requestAnimationFrame(tick)}
  const resize=()=>{w=el.clientWidth||1;h=el.clientHeight||1;const scale=Math.min(devicePixelRatio||1,1.6);el.width=w*scale;el.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);draw()}
  const pointer=(e:PointerEvent)=>{if(!inView||still||e.pointerType==='touch')return;tx=e.clientX;ty=e.clientY-el.getBoundingClientRect().top}
  const leave=()=>{tx=mx=-500;ty=my=-500}
  const ob=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;start()})
  const ro=new ResizeObserver(resize);ro.observe(el);ob.observe(el)
  resize();start()
  document.addEventListener('visibilitychange',start);window.addEventListener('pointermove',pointer);document.addEventListener('pointerleave',leave)
  return ()=>{cancelAnimationFrame(raf);ob.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',start);window.removeEventListener('pointermove',pointer);document.removeEventListener('pointerleave',leave)}
 },[still,night])
 return <canvas ref={ref} aria-hidden="true" className="current"/>
}

const projects:Piece[] = [
  {
    "title": [
      "Triad Media",
      "ترياد الإعلامية"
    ],
    "key": "triad",
    "tech": "React · TypeScript · Vite",
    "group": "web",
    "summary": [
      "An Arabic newsroom where a story can be read, heard or explored in 3D.",
      "منصة صحفية عربية تجمع القصة المكتوبة والبودكاست والتجربة ثلاثية الأبعاد."
    ],
    "detail": [
      "I designed the Arabic reading flow from the front page to long-form reporting. Culture, technology and society each have a dedicated section, with Markdown articles and right-to-left navigation.",
      "صممت رحلة القراءة من الصفحة الرئيسية حتى التحقيق المطوّل، مع مسارات مستقلة للتراث والتقنية والمجتمع. بنيت الواجهة من اليمين إلى اليسار وربطتها بمحتوى Markdown."
    ],
    "repo": "https://github.com/khalil-al-khawlani/triad",
    "images": [
      "https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/784d9dfd5c16dbf3c97e278b206f5b6cb7d35cd1/work/triad-home.jpg",
      "https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/784d9dfd5c16dbf3c97e278b206f5b6cb7d35cd1/work/triad-about.jpg"
    ]
  },
  {
    "slug": "SHMRI-STORE",
    "key": "shmri",
    "title": [
      "Al Shamri Store",
      "متجر الشمري"
    ],
    "tech": "Vue · Laravel · Filament",
    "summary": [
      "Packaging supplies by the unit or carton, from cart to delivery and returns.",
      "متجر إلكتروني لمستلزمات التغليف، من اختيار الوحدة والكرتون إلى التوصيل والإرجاع."
    ],
    "detail": [
      "I built the shopping flow around how packaging is sold. Customers select a unit, check delivery costs, place an order and track it by reference. Staff manage inventory, invoices and returns in Filament.",
      "صممت تجربة الشراء حول طريقة بيع مواد التغليف. يختار العميل وحدة البيع، ويحسب التوصيل، ويتابع طلبه بالرقم المرجعي. يدير الفريق المخزون والفواتير والمرتجعات من لوحة واحدة."
    ],
    "repo": "https://github.com/khalilalkhwolani/SHMRI-STORE/tree/codex/complete-shmri-store-v1",
    "group": "web",
    "images": [
      "https://raw.githubusercontent.com/khalilalkhwolani/SHMRI-STORE/81a1356b7f8d1bf0148025b86f6064ef57e792c5/public/brand/hero-banner-studio.jpg",
      "https://raw.githubusercontent.com/khalilalkhwolani/SHMRI-STORE/81a1356b7f8d1bf0148025b86f6064ef57e792c5/public/brand/catalog-banner-studio.jpg",
      "https://raw.githubusercontent.com/khalilalkhwolani/SHMRI-STORE/81a1356b7f8d1bf0148025b86f6064ef57e792c5/public/brand/about-banner-studio.jpg"
    ]
  },
  {
    "slug": "ultimate-clothing-store-ecosystem",
    "key": "store",
    "title": [
      "Clothing Store",
      "متجر الملابس"
    ],
    "tech": "React · Flutter · Laravel",
    "summary": [
      "One catalog connects a shopper’s mobile cart to the store team’s order dashboard.",
      "كتالوج واحد يربط سلّة المتسوّق في الجوال بلوحة متابعة الطلبات."
    ],
    "detail": [
      "The Flutter app takes the shopper from a product list to a saved cart. The React dashboard gives staff an order view backed by the same Laravel API.",
      "يتنقل المتسوّق بين المنتجات وسلته في تطبيق Flutter، وتظهر الطلبات للموظف في لوحة React عبر واجهة Laravel مشتركة."
    ],
    "group": "web",
    "images": [
      "https://raw.githubusercontent.com/khalilalkhwolani/ultimate-clothing-store-ecosystem/8a6b2deb91753237d5fae2ec203adfcde5045e0e/docs/img/mobile_home.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/ultimate-clothing-store-ecosystem/8a6b2deb91753237d5fae2ec203adfcde5045e0e/docs/img/mobile_product.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/ultimate-clothing-store-ecosystem/8a6b2deb91753237d5fae2ec203adfcde5045e0e/docs/img/mobile_cart.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/ultimate-clothing-store-ecosystem/8a6b2deb91753237d5fae2ec203adfcde5045e0e/docs/img/web_dashboard.png"
    ],
    "repo": "https://github.com/khalilalkhwolani/ultimate-clothing-store-ecosystem"
  },
  {
    "slug": "supermarket_pos",
    "key": "pos",
    "title": [
      "Supermarket POS",
      "نقاط بيع السوبرماركت"
    ],
    "tech": "Flutter · Drift · Dart",
    "summary": [
      "Scan an item, adjust the quantity and review stock from an Arabic register that works offline.",
      "مسح الباركود وتعديل الكمية ومراجعة المخزون من شاشة كاشير عربية تعمل دون اتصال."
    ],
    "detail": [
      "The checkout keeps its product and inventory records in a local database, so a cashier can scan, change quantities and sell offline.",
      "يحفظ الكاشير بيانات الأصناف والمخزون على الجهاز. يستطيع الموظف مسح الباركود وتعديل الكميات وإتمام البيع حتى عند انقطاع الاتصال."
    ],
    "group": "mobile",
    "images": [
      "https://raw.githubusercontent.com/khalilalkhwolani/supermarket_pos/e7d0d555b6491f5a7d53d5dda8bb53fc3cbeccff/assets/screenshots/image%20copy%202.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/supermarket_pos/e7d0d555b6491f5a7d53d5dda8bb53fc3cbeccff/assets/screenshots/image%20copy.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/supermarket_pos/e7d0d555b6491f5a7d53d5dda8bb53fc3cbeccff/assets/screenshots/image%20copy%208.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/supermarket_pos/e7d0d555b6491f5a7d53d5dda8bb53fc3cbeccff/assets/screenshots/image%20copy%204.png"
    ],
    "repo": "https://github.com/khalilalkhwolani/supermarket_pos"
  },
  {
    "slug": "ERP-Gold-Project",
    "key": "jewelry",
    "title": [
      "Jewelry ERP",
      "نظام الذهب والمجوهرات"
    ],
    "tech": "Laravel · PHP · MySQL",
    "summary": [
      "Follow jewelry stock by gold purity, then connect sales and purchases to the account tree.",
      "تتبّع المخزون حسب عيار الذهب وربط المبيعات والمشتريات بشجرة الحسابات."
    ],
    "detail": [
      "Track purchases and sales by weight and purity. The manager can move from a daily overview to an account balance and its transactions.",
      "يربط النظام وزن القطعة وعيارها بحركتي البيع والشراء. ينتقل المدير من ملخص اليوم إلى رصيد الحساب وتفاصيل حركته."
    ],
    "group": "business",
    "images": [
      "https://raw.githubusercontent.com/khalilalkhwolani/ERP-Gold-Project/46d0bfcbb6f2b43cb11f7fa5b6d95de97c993bbb/screenshots/dashboard-main.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/ERP-Gold-Project/46d0bfcbb6f2b43cb11f7fa5b6d95de97c993bbb/screenshots/reports-dashboard.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/ERP-Gold-Project/46d0bfcbb6f2b43cb11f7fa5b6d95de97c993bbb/screenshots/inventory-list.png"
    ],
    "repo": "https://github.com/khalilalkhwolani/ERP-Gold-Project"
  },
  {
    "slug": "gold-price-prediction",
    "key": "forecast",
    "title": [
      "Gold Price Forecasting",
      "توقّع أسعار الذهب"
    ],
    "tech": "Python · Keras · Flask",
    "summary": [
      "Compare model estimates with historical prices and explore daily forecasts.",
      "مقارنة تقديرات النموذج بالأسعار التاريخية واستعراض التوقّعات اليومية."
    ],
    "detail": [
      "The notebook compares observed prices with CNN predictions. The Flask interface lets a visitor select a horizon. Historical fit does not guarantee future results.",
      "يقارن الدفتر بين القيم المرصودة وتوقّعات الشبكة العصبية. تتيح واجهة Flask اختيار المدة، ولا تضمن نتائج التقييم التاريخي أداءً مماثلًا في المستقبل."
    ],
    "group": "data",
    "images": [
      "https://raw.githubusercontent.com/khalilalkhwolani/gold-price-prediction/610b5cdb6549590128d58b0758ef94e7ea4d726c/screenshots/main-interface.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/gold-price-prediction/610b5cdb6549590128d58b0758ef94e7ea4d726c/screenshots/price-chart.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/gold-price-prediction/610b5cdb6549590128d58b0758ef94e7ea4d726c/screenshots/prediction-results.png"
    ],
    "repo": "https://github.com/khalilalkhwolani/gold-price-prediction"
  },
  {
    "slug": "CatsMission",
    "key": "cats",
    "title": [
      "Cat’s Mission",
      "مغامرة ميسو"
    ],
    "tech": "Unity · C#",
    "summary": [
      "Help Miso collect fish and find the path home through three gardens.",
      "ساعد ميسو في جمع الأسماك والعثور على طريق المنزل عبر ثلاث حدائق."
    ],
    "detail": [
      "This single-player 3D platformer combines route finding with timed jumps. The repository includes scene files, controls and gameplay captures.",
      "تجمع لعبة المنصات ثلاثية الأبعاد بين اكتشاف الطريق وتوقيت القفز. يضم المستودع المشاهد وأدوات التحكّم ولقطات اللعب."
    ],
    "group": "games",
    "images": [
      "https://raw.githubusercontent.com/khalilalkhwolani/CatsMission/1709e9dd83d3a1e2e600b020741d90f0ac1d3329/Docs/Testing/Final/screenshots/level1.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/CatsMission/1709e9dd83d3a1e2e600b020741d90f0ac1d3329/Docs/Testing/Final/screenshots/level2.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/CatsMission/1709e9dd83d3a1e2e600b020741d90f0ac1d3329/Docs/Testing/Final/screenshots/level3.png"
    ],
    "repo": "https://github.com/khalilalkhwolani/CatsMission"
  },
  {
    "slug": "Control-plane",
    "key": "pro-one",
    "title": [
      "Pro One Control Center",
      "مركز تحكّم برو ون"
    ],
    "tech": "React · Laravel · TypeScript",
    "summary": [
      "Review customer installations and manage license issuance and renewals.",
      "مراجعة تثبيتات العملاء وإدارة إصدار التراخيص وتجديدها."
    ],
    "detail": [
      "The operator registers the customer, reviews the installation and issues a signed license. An audit view records administrative actions.",
      "يسجّل المسؤول العميل ويراجع التثبيت ثم يصدر الترخيص الموقّع. يجمع سجل التدقيق العمليات الإدارية للمراجعة."
    ],
    "group": "business",
    "images": [],
    "repo": "https://github.com/khalilalkhwolani/Control-plane"
  },
  {
    "slug": "superpro",
    "key": "super-pro",
    "title": [
      "Super Pro",
      "سوبر برو"
    ],
    "tech": "React · Laravel · TypeScript",
    "summary": [
      "An ERP in development for branches, warehouses, currencies and purchasing.",
      "نظام قيد التطوير لإدارة الفروع والمخازن والعملات والمشتريات."
    ],
    "detail": [
      "A back office for managing multiple warehouses and comparing purchases and sales across branches.",
      "واجهة لإدارة المستودعات ومقارنة المبيعات والمشتريات بين الفروع."
    ],
    "group": "business",
    "images": [],
    "repo": "https://github.com/khalilalkhwolani/superpro"
  },
  {
    "slug": "clothing_store",
    "key": "shopease",
    "title": [
      "ShopEase",
      "شوب إيزي"
    ],
    "tech": "Flutter · GetX · SQLite",
    "summary": [
      "Choose a size, add a product and check the order total before checkout.",
      "اختيار المقاس وإضافة المنتج ومراجعة إجمالي السلة قبل إتمام الطلب."
    ],
    "detail": [
      "A local catalog and cart share product records. The project includes separate product and category management screens.",
      "يشترك الكتالوج والسلة في بيانات المنتجات المحلية. يتضمن المشروع شاشات مستقلة لإدارة المنتجات والتصنيفات."
    ],
    "group": "mobile",
    "images": [],
    "repo": "https://github.com/khalilalkhwolani/clothing_store"
  }
]
const designs:Piece[] = [
  {
    "key": "hadaf",
    "group": "design",
    "title": [
      "Hadaf · OKR",
      "هدف · إدارة الأهداف"
    ],
    "tech": "Figma · Web",
    "summary": [
      "A dashboard for tracking objectives and key results across departments.",
      "لوحة متابعة الأهداف والنتائج الرئيسية على مستوى الإدارات."
    ],
    "detail": [
      "A director can compare actual progress with the plan, spot delayed goals and see what needs a decision.",
      "صممت لوحة تتيح للإدارة مقارنة الإنجاز الفعلي بالمستهدف، وتحديد الأهداف المتأخرة والقرارات التي تحتاج إلى متابعة."
    ],
    "images": [
      "https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/2eb3621b71a385072b4719fa9fce49c191fd038c/work/interfaces/hadaf-dashboard.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/2eb3621b71a385072b4719fa9fce49c191fd038c/work/interfaces/hadaf-login.png"
    ]
  },
  {
    "key": "akeed",
    "group": "design",
    "title": [
      "Akeed",
      "أكيد"
    ],
    "tech": "Figma · Android",
    "summary": [
      "A payment review flow for store owners and cashiers.",
      "تجربة مراجعة الحوالات للمالك والكاشير."
    ],
    "detail": [
      "Separating transfers awaiting review from those already approved helps cashiers avoid counting a transfer twice.",
      "فصلت الحوالات قيد المراجعة عن المعتمدة حتى يعرف الكاشير حالة كل عملية ويقلّ احتمال احتسابها مرتين."
    ],
    "images": [
      "https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/2eb3621b71a385072b4719fa9fce49c191fd038c/work/interfaces/akeed-login.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/2eb3621b71a385072b4719fa9fce49c191fd038c/work/interfaces/akeed-home.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/2eb3621b71a385072b4719fa9fce49c191fd038c/work/interfaces/akeed-transfers.png"
    ]
  },
  {
    "key": "habit",
    "group": "design",
    "title": [
      "HabitFlow",
      "HabitFlow"
    ],
    "tech": "Figma · Mobile",
    "summary": [
      "A daily routine, from setting a reminder to reviewing a week of progress.",
      "تجربة بناء عادة من ضبط التذكير حتى مراجعة حصيلة الأسبوع."
    ],
    "detail": [
      "I mapped the steps of creating a habit, scheduling a reminder and checking a weekly streak, then connected the screens in an interactive prototype.",
      "صممت خطوات إضافة عادة وتحديد التكرار ومراجعة الاستمرارية خلال الأسبوع، وربطت الشاشات بنموذج تفاعلي."
    ],
    "images": [
      "https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/2eb3621b71a385072b4719fa9fce49c191fd038c/work/interfaces/habitflow-create.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/2eb3621b71a385072b4719fa9fce49c191fd038c/work/interfaces/habitflow-detail.png",
      "https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/2eb3621b71a385072b4719fa9fce49c191fd038c/work/interfaces/habitflow-progress.png"
    ]
  }
]
type Piece={key:string,title:string[],tech:string,summary:string[],detail:string[],repo?:string,images:string[],group:string}
const label=(k:string)=>['pos','store','akeed','habit'].includes(k)
const logo='https://raw.githubusercontent.com/khalilalkhwolani/bariqcode-coming-soon/e355d7521ee646ec91200dff5e8a436c9693d6ae/public/wordmark-dark.png'
function Picture({p,lang}:{p:Piece,lang:number}){
 return <div className={'picture '+p.key} dir="ltr">
 {p.images.slice(0,label(p.key)?3:1).map((url,j)=><img alt={j===0?p.title[lang]:''} key={url} src={url} loading="lazy" decoding="async" />)}
 </div>
}
function Entry({children,still,cls=''}:{children:React.ReactNode,still:boolean,cls?:string}){
 return <motion.div className={cls} initial={still?false:{opacity:0,y:34}} whileInView={{opacity:1,y:0}} transition={{duration:still?0:.68,ease}} viewport={{once:true,margin:'0px 0px 45px 0px'}}>{children}</motion.div>
}
export default function App(){
 const [lang,language]=useState<Language>(()=>read('lang')==='ar'?'ar':'en')
 const [night,darken]=useState(()=>read('theme')==='dark')
 const [paused,pause]=useState(()=>read('pause')==='1')
 const [menu,showMenu]=useState(false), [filter,filterBy]=useState('all'), [selected,select]=useState<Piece|null>(null)
 const [frame,show]=useState(0), [zoom,enlarge]=useState(false), [copied,copy]=useState('')
 const [fixed,fix]=useState(false), [active,activate]=useState('')
 const [atCompany]=useState(()=>location.pathname.replace(/\/$/,'')==='/bariqcode')
 const dialog=useRef<HTMLDialogElement>(null), touch=useRef(0), cover=useRef<HTMLDivElement>(null)
 const ar=lang==='ar',i=ar?1:0,t=(a:string,b:string)=>ar?b:a,name=t('Khalil Al-Khawlani','خليل الخولاني')
 const reduce=useReducedMotion(),still=!!reduce||paused
 const {scrollYProgress:scroll}=useScroll()
 const {scrollYProgress:position}=useScroll({target:cover,offset:['start end','center center']})
 const tilt=useTransform(position,[0,1],[12,0]), size=useTransform(position,[0,1],[.84,1])
 const nav=atCompany?[['company',t('BariqCode','بريق كود')],['services',t('Services','الخدمات')],['founder',t('Founder','المؤسس')],['contact',t('Contact','تواصل')]]:[['projects',t('Work','الأعمال')],['design',t('Design','التصميم')],['company',t('BariqCode','بريق كود')],['skills',t('About','نبذة')]]
 const categories=[['all',t('All','الكل')],['web',t('Web','ويب')],['mobile',t('Mobile','جوال')],['business',t('Business','أعمال')],['data',t('Data','بيانات')],['games',t('Games','ألعاب')]]
 const list=projects.filter(p=>filter==='all'||p.group===filter)
 const hero=projects[0]
 const go=(p:Piece)=>{select(p);show(0);enlarge(false)}
 const cycle=(step:number)=>{if(!selected)return;enlarge(false);show(x=>(x+step+selected.images.length)%selected.images.length)}
 useEffect(()=>{
   const root=document.documentElement
   const canonical=document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
   if(canonical)canonical.href='https://khalilalkhwolani.vercel.app/'+(atCompany?'bariqcode':'')
   if(atCompany) document.querySelector('meta[name="description"]')?.setAttribute('content',t('BariqCode, founded by Khalil Al-Khawlani, builds Arabic retail systems, web and mobile applications and online stores.','بريق كود شركة برمجيات أسسها خليل الخولاني لتطوير تطبيقات الجوال والمتاجر والأنظمة التجارية.'))
   root.dir=ar?'rtl':'ltr';root.lang=lang;root.classList.toggle('dark',night);root.style.colorScheme=night?'dark':'light'
   document.title=atCompany?t('BariqCode — Software studio founded by Khalil Al-Khawlani','بريق كود — شركة برمجيات أسسها خليل الخولاني'):name+t(' — Developer & Founder of BariqCode',' — مطوّر ومؤسس بريق كود')
   remember('lang',lang);remember('theme',night?'dark':'light');remember('pause',paused?'1':'0')
 },[lang,night,paused,atCompany])
 useEffect(()=>{
   const onScroll=()=>{fix(window.scrollY>22);let k='';for(const [id] of nav){const rect=document.getElementById(id)?.getBoundingClientRect();if(rect&&rect.top<=155&&rect.bottom>100)k=id}activate(k)}
   const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')showMenu(false)}
   window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('keydown',escape);onScroll()
   const a=document.getElementById(location.hash.slice(1))
   if(a) requestAnimationFrame(()=>a.scrollIntoView({behavior:'instant'}))
   return ()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('keydown',escape)}
 },[atCompany])
 useEffect(()=>{
  if(!selected)return
  const el=dialog.current!;if(!el.open)el.showModal()
  const old=document.body.style.overflow;document.body.style.overflow='hidden'
  return ()=>{document.body.style.overflow=old}
 },[selected])
 useEffect(()=>{if(!copied)return;const id=setTimeout(()=>copy(''),2400);return()=>clearTimeout(id)},[copied])
 const copyMail=async()=>{try{await navigator.clipboard.writeText(email);copy(t('Copied','تم النسخ'))}catch{copy(t('Select email','حدّد البريد'))}}
 const next=t('Next image','الصورة التالية'),prev=t('Previous image','الصورة السابقة')
 const links=(p:Piece)=><div className="links">
 {p.key==='triad'&&<a className="more" target="_blank" rel="noreferrer" href={live}>{t('Visit Triad','زيارة ترياد')}<ArrowUpRight/></a>}
 {p.repo&&<a className="more" target="_blank" rel="noreferrer" href={p.repo}><Github/>{t('Source','الكود')}</a>}</div>
 const word=<a className="word" href={atCompany?'/':'#home'} onClick={()=>showMenu(false)} aria-label={name}><Seal/><b>{t('Khalil','خليل')}</b></a>
 const navLinks=nav.map(([id,title])=><a key={id} aria-current={id===active?'location':undefined} href={'#'+id} onClick={()=>showMenu(false)}>{title}</a>)
 const card=(p:Piece)=><Entry key={p.key} cls="piece" still={still}>
 <article><button className="art" onClick={()=>go(p)} aria-label={t('View ','استعرض ')+p.title[i]}><Picture p={p} lang={i}/><span className="expand"><Maximize2/></span></button>
 <div className="info"><h3><button onClick={()=>go(p)}>{p.title[i]} <ArrowUpRight/></button></h3><bdi dir="ltr">{p.tech}</bdi></div>
 <p>{p.summary[i]}</p>
 </article></Entry>
 return <MotionConfig reducedMotion={still?'always':'never'}><div className={'portfolio'+(night?' night':'')+(still?' still':'')+(atCompany?' studio':'')} id="home">
 <style>{css}</style>
 <a className="skip" href={atCompany?'#services':'#projects'}>{t('Skip to content','انتقل للمحتوى')}</a>
 <header className={fixed||menu?'fixedBar':''}>
 <div className="wide mast">{word}
 <nav className="desk">{navLinks}</nav>
 <div className="tools">
 <button className="lang" onClick={()=>language(ar?'en':'ar')} lang={ar?'en':'ar'}><Globe/>{t('العربية','EN')}</button>
 <button className="ico" aria-label={night?t('Light mode','الوضع الفاتح'):t('Dark mode','الوضع الداكن')} onClick={()=>darken(!night)}>{night?<Sun/>:<Moon/>}</button>
 <a href="#contact" className="pill small" onClick={()=>showMenu(false)}>{t('Get in touch','تواصل معي')}<ArrowUpRight/></a>
 <button className="ico burger" onClick={()=>showMenu(!menu)} aria-expanded={menu} aria-label={t('Menu','القائمة')}>{menu?<X/>:<Menu/>}</button>
 </div></div>
 {menu&&<nav className="drawer">{navLinks}<a href="#contact" onClick={()=>showMenu(false)}>{t('Contact','تواصل')}</a><a href={cv} download>{t('Download CV','تحميل السيرة')}</a></nav>}
 <motion.div className="meter" style={{scaleX:scroll}}/></header>
 <main>
 <div className="intro">
 <div className="sky"><div className="haze"/><Current still={still} night={night}/></div>
 <div className="lead wrap" id={atCompany?'company':undefined}>
 <motion.div initial={still?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.7,ease}} className="eyebrow"><span/>{atCompany?t('Software company · Yemen','شركة برمجيات · اليمن'):t('Design & engineering  /  Sana’a, Yemen','تصميم وتطوير  /  صنعاء، اليمن')}</motion.div>
 <motion.h1 initial={still?false:{opacity:0,y:38}} animate={{opacity:1,y:0}} transition={{duration:.9,ease,delay:.05}}>{atCompany?t('BariqCode','بريق كود'):name}<em>.</em></motion.h1>
 <motion.div initial={still?false:{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.75,ease,delay:.18}}>
 {!atCompany?<><p className="role">{t('Full-stack developer & founder of ','مطوّر ويب وتطبيقات ومؤسس ')}<a href="/bariqcode">{t('BariqCode','بريق كود')}<ArrowUpRight/></a></p>
 <p className="dek">{t('I design Arabic interfaces and build software for the people who run shops, manage teams and tell stories.','أصمّم واجهات عربية وأبني أنظمة للمتاجر وفرق العمل ومنصات الإعلام.')}</p></>:<><p className="role">{t('Software for the way your business runs.','برمجيات تناسب طريقة عمل منشأتك.')}</p>
 <p className="dek">{t('From a cashier’s first sale to the owner’s end-of-day report, we connect the work behind every screen.','نربط شاشات الكاشير والمخزون والإدارة، من أول عملية بيع إلى تقرير نهاية اليوم.')}</p></>}
 <div className="actions"><a href={atCompany?'#contact':'#projects'} className="pill">{atCompany?t('Discuss a project','ناقش مشروعك'):t('Explore my work','استعرض أعمالي')}<ArrowDown/></a>
 <a className="pill ghost" href={atCompany?company:cv} download={!atCompany} target={atCompany?'_blank':undefined} rel="noreferrer">{atCompany?'bariqcode.com':t('Download CV','تحميل السيرة')}{atCompany?<ArrowUpRight/>:<Download/>}</a></div>
 </motion.div></div>
 {!reduce&&<button className="ico stop" onClick={()=>pause(!paused)} aria-label={paused?t('Play motion','تشغيل الحركة'):t('Pause motion','إيقاف الحركة')} title={paused?t('Play motion','تشغيل الحركة'):t('Pause motion','إيقاف الحركة')}>{paused?<Play/>:<Pause/>}</button>}
 <div className="stage wrap" ref={cover}>
 {!atCompany&&<motion.div style={still?{}:{rotateX:tilt,scale:size}} className="window">
 <div className="chrome" dir="ltr"><div><i/><i/><i/></div><span>{t('Triad Media','ترياد الإعلامية')}</span><a href={live} target="_blank" rel="noreferrer">{t('Visit site','زيارة الموقع')} <ArrowUpRight/></a></div>
 <button className="cover" aria-label={t('Open Triad gallery','فتح معرض ترياد')} onClick={()=>go(hero)}><img src={hero.images[0]} loading="eager" width="1530" height="637" alt={hero.title[i]}/></button>
 </motion.div>}
 </div></div>
{!atCompany&&<>
 <section id="projects" className="wrap block">
 <div className="sectiontop"><div><span className="kicker">{t('Selected work','نماذج من أعمالي')}</span>
 <h2>{t('Projects','المشاريع')}<sup>{num(projects.length)}</sup></h2></div>
 <div className="tabs" role="group" aria-label={t('Filter projects','تصفية المشاريع')}>{categories.map(([id,title])=><button key={id} onClick={()=>filterBy(id)} aria-pressed={filter===id}>{title}</button>)}</div></div>
 {list.includes(hero)&&<div className="editorial"><h3>{hero.title[i]}</h3><p>{hero.summary[i]}</p><div className="links"><button className="more" onClick={()=>go(hero)}>{t('Gallery','الصور')} <Maximize2/></button>{links(hero)}</div></div>}
 <div className="gridwork">{list.filter(p=>p!==hero&&p.images.length).map(card)}</div>
 {list.filter(p=>!p.images.length).map(p=><div className="editorial" key={p.key}><h3>{p.title[i]}</h3><p>{p.summary[i]}</p>{links(p)}</div>)}
 <a className="more all" href={github+'?tab=repositories'} target="_blank" rel="noreferrer">{t('All repositories','كل المستودعات')}<ArrowUpRight/></a>
 </section>
 <section className="gallery" id="design"><div className="wrap block">
 <div className="sectiontop"><div><span className="kicker">Figma · UI / UX</span><h2>{t('Interface design','تصميم الواجهات')}</h2></div>
 <p>{t('A cashier checking a transfer, an executive reviewing goals and a person building a routine each need a different kind of screen.','صممت لكل مهمة تجربة مختلفة، من مراجعة حوالة عند الكاشير إلى متابعة أهداف مؤسسة أو بناء عادة يومية.')}</p></div>
 <div className="designs">{designs.map(p=>p.images.length?card(p):<div key={p.key} className="editorial"><h3>{p.title[i]}</h3><p>{p.detail[i]}</p><bdi dir="ltr">{p.tech}</bdi></div>)}</div>
 </div></section>
 </>}
 <section className="companyBand" id={atCompany?'founder':'company'}>
 <Entry still={still} cls="wrap firm">
 <div className="emblem"><div className="orbit"/><div className="orbit second"/><img alt="BariqCode" src={logo} loading="lazy"/></div>
 <div><span className="kicker">{t('Founder · BariqCode','المؤسس · بريق كود')}</span>
 <h2>{atCompany?name:t('My company','شركتي')}</h2>
 <p>{t('I founded BariqCode to build Arabic software for businesses. I work from the first Figma flow to the mobile app, the web dashboard and the API that connects them.','أسست بريق كود لتطوير برمجيات عربية للشركات والمتاجر. أبدأ بتصميم رحلة المستخدم في Figma، ثم أبني تطبيق الجوال ولوحة الإدارة والواجهة البرمجية التي تربطهما.')}</p>
 <div className="links"><a className="pill" href={atCompany?'/':'/bariqcode'}>{atCompany?t('Founder portfolio','أعمال المؤسس'):t('Explore BariqCode','تعرّف على بريق كود')}<ArrowUpRight/></a>
 <a className="more" target="_blank" rel="noreferrer" href={company}>bariqcode.com<ArrowUpRight/></a></div>
 </div></Entry></section>
 {atCompany?<section id="services" className="wrap block"><div className="sectiontop"><h2>{t('What we build','خدمات بريق كود')}</h2></div>
 {[[t('Retail systems','أنظمة المتاجر'),t('Point of sale, branch management, stock movements and reporting for owners.','نقاط البيع وإدارة الفروع وحركة المخزون وتقارير المالك.')],[t('E-commerce','التجارة الإلكترونية'),t('Web storefronts, mobile shopping, checkout and order management.','متاجر الويب وتطبيقات التسوق والسلة وإدارة الطلبات.')],[t('Product design','تصميم المنتجات'),t('Arabic-first layouts, interactive prototypes and reusable components in Figma.','تجارب عربية ونماذج تفاعلية ومكونات قابلة لإعادة الاستخدام في Figma.')],[t('Web & mobile','الويب والجوال'),t('Flutter applications and React or Vue dashboards connected to Laravel services.','تطبيقات Flutter ولوحات React أو Vue مرتبطة بخدمات Laravel.')]].map(([title,body],k)=><div className="editorial" key={title}><h3>{title}</h3><p>{body}</p><bdi>{num(k+1)}</bdi></div>)}
 </section>:<section id="skills" className="wrap block about">
 <div><span className="kicker">{t('About me','نبذة عنّي')}</span><h2>{t('How I work','كيف أعمل')}</h2>
 <p>{t('I start with one task, like finding an order. I map the steps in Figma, build the screen and connect it to the data that the team needs.','أبدأ بمهمة واحدة مثل العثور على طلب. أرسم خطواتها في Figma، وأبني الواجهة وأربطها بالبيانات التي يحتاجها الفريق.')}</p>
 <a className="more" href={cv} download>{t('Download résumé','تحميل السيرة الذاتية')} <Download/></a></div>
 <div id="resume">
 {[[t('Design','التصميم'),'Figma · UI / UX · RTL'],[t('Web & mobile','الويب والجوال'),'React · Vue · TypeScript · Flutter'],[t('Backend','الخوادم'),'Laravel · PHP · PostgreSQL · MySQL'],[t('Data','البيانات'),'Python · R · Jupyter']].map(([k,v])=><div className="row" key={k}><b>{k}</b><bdi dir="ltr">{v}</bdi></div>)}
 {personalData.experience.map((j,k)=><div className="row" key={k}><b>{k===0?t('Independent developer','مطور مستقل'):t('Software developer','مطور برمجيات')}</b><bdi dir="ltr">{j.period.replace('Present',t('Present','الآن'))}</bdi></div>)}
 {personalData.education.map(j=><div className="row" key={j.degree.en}><b>{j.degree[lang]}</b><span>{j.institution[lang]}</span></div>)}
 </div></section>}
 </main>
 <footer id="contact"><div className="wrap">
 <div className="cta"><div><span className="kicker">{t('Get in touch','تواصل معي')}</span>
 <h2><a href={'mailto:'+email}>{t('Let’s talk','خلّينا نتواصل')}<ArrowUpRight/></a></h2></div>
 <div><div className="links"><a dir="ltr" href={'mailto:'+email}>{email}</a>
 <button className="ico" aria-label={t('Copy email','نسخ البريد')} onClick={copyMail}>{copied?<Check/>:<Copy/>}</button></div><span aria-live="polite">{copied}</span>
 <a className="tel" dir="ltr" href={'tel:'+phone.replace(/\s/g,'')}>{phone}</a></div></div>
 <div className="footlinks">{word}<nav>{navLinks}</nav>
 <div className="links"><a href={github} aria-label="GitHub"><Github/></a><a href={linkedin} aria-label="LinkedIn"><Linkedin/></a><a href={'mailto:'+email} aria-label={t('Email','البريد')}><Mail/></a></div></div>
 <div className="base"><span>© {new Date().getFullYear()} {name}</span><a className="more" href="#home">{t('Back to top','العودة للأعلى')}<ArrowUp/></a></div>
 </div></footer>
 <dialog ref={dialog} aria-labelledby="piece-title" onClose={()=>select(null)} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}} onKeyDown={e=>{if(e.key==='ArrowRight')cycle(1);if(e.key==='ArrowLeft')cycle(-1)}}>
 {selected&&<div className="inner">
 <div className="bar"><h3 id="piece-title">{selected.title[i]}</h3>
 <div className="tools"><button className="ico" onClick={()=>enlarge(!zoom)} aria-label={t('Zoom','تكبير وتصغير')}>{zoom?<ZoomOut/>:<ZoomIn/>}</button><button className="ico" onClick={()=>dialog.current?.close()} aria-label={t('Close','إغلاق')}><X/></button></div></div>
 <div dir="ltr" className={'screen'+(zoom?' zoom':'')} onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{let diff=touch.current-e.changedTouches[0].clientX;if(!zoom&&Math.abs(diff)>65)cycle(diff>0?1:-1)}}>
 <AnimatePresence mode="wait" initial={false}><motion.img key={selected.images[frame]} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:still?0:.14}} alt={selected.title[i]+' '+(frame+1)} src={selected.images[frame]} onClick={()=>enlarge(!zoom)}/></AnimatePresence></div>
 <div className="bar"><bdi>{selected.key==='shmri'?t('Store brand assets','صور المتجر الأصلية'):selected.group==='design'?t('Original Figma frames','واجهات Figma الأصلية'):t('Project screenshots','لقطات المشروع')}</bdi>
 {selected.images.length>1&&<div className="tools" dir="ltr"><button className="ico" aria-label={prev} onClick={()=>cycle(-1)}><ArrowLeft/></button><span aria-live="polite">{num(frame+1)} / {num(selected.images.length)}</span><button className="ico" aria-label={next} onClick={()=>cycle(1)}><ArrowRight/></button></div>}</div>
 <p>{selected.detail[i]}</p>{links(selected)}
 </div>}
 </dialog>
 </div></MotionConfig>
}

const css=`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Alexandria:wght@300;400;500;600;700&display=swap');
html{scroll-behavior:smooth;scroll-padding-top:82px}
body{margin:0}
.portfolio{--paper:#fff;--ink:#09152d;--sub:#485872;--line:#dfe6ef;--wash:#f4f7fc;--blue:#164ee7;--glass:rgba(255,255,255,.86);--rim:#ffffff9e;--gutter:clamp(18px,5.2vw,100px);font:500 16px/1.6 Manrope,Arial,sans-serif;color:var(--ink);background:var(--paper);overflow:clip;isolation:isolate;min-height:100vh;text-align:start}
.portfolio.night{--paper:#080f20;--ink:#f1f7ff;--sub:#b1c0de;--line:#283654;--wash:#0e192e;--blue:#83aeff;--glass:#091225e6;--rim:#ffffff25}
.portfolio *{box-sizing:border-box}
.portfolio :is(h1,h2,h3,p,button,nav,a){padding:0;margin:0;font:inherit;color:inherit;text-decoration:none;letter-spacing:inherit}
.portfolio :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:9px;cursor:pointer;transition:color .22s,background .25s,transform .26s,border-color .25s;touch-action:manipulation}
.portfolio button{background:none;border:none}
.portfolio :focus-visible{outline:3px solid var(--blue);outline-offset:4px}
.portfolio :is(button,a):active{transform:scale(.97)}
.portfolio a:hover,.portfolio button:hover{color:var(--blue)}
.portfolio svg:not(.seal){width:19px;height:19px;flex:none;stroke-width:1.8}
.portfolio img{display:block;max-width:100%;height:auto}
.portfolio .wrap,.portfolio .wide{width:calc(100% - 2 * var(--gutter));max-width:1220px;margin-inline:auto}
.portfolio .wide{max-width:1540px}
.portfolio .skip{position:fixed;top:-80px;background:var(--paper);z-index:101;padding:12px}
.portfolio .skip:focus{top:4px}
.portfolio header{position:fixed;inset:0 0 auto;z-index:90;transition:background .3s,border-color .3s;border-bottom:1px solid transparent}
.portfolio .fixedBar{background:var(--glass);border-color:var(--line);backdrop-filter:blur(22px) saturate(150%)}
.portfolio .meter{position:absolute;bottom:-1px;height:2px;inset-inline:0;background:var(--blue);transform-origin:left}
.portfolio :is(.mast,.base,.bar,.info,.footlinks,.sectiontop,.cta,.row){display:flex;align-items:center;justify-content:space-between;gap:18px}
.portfolio .mast{height:80px;display:grid;grid-template-columns:1fr auto 1fr}
.portfolio .word{gap:6px;font-size:23px;letter-spacing:-1.15px;justify-self:start;width:fit-content}
.portfolio .word b{font-weight:800}
.portfolio .seal{width:42px;height:40px}
.portfolio nav,.portfolio .tools,.portfolio .links,.portfolio .actions,.portfolio .tabs{display:flex;align-items:center;gap:22px}
.portfolio .tools{gap:8px;justify-self:end}
.portfolio nav{gap:clamp(18px,2.6vw,44px);font-size:14px;font-weight:650}
.portfolio nav a{padding-block:10px;position:relative}
.portfolio nav a[aria-current]{color:var(--blue)}
.portfolio .ico{width:41px;height:41px;border-radius:50%;flex:none}
.portfolio .ico:hover,.portfolio .lang:hover{background:var(--rim)}
.portfolio .lang{font-size:14px;gap:6px;font-family:Alexandria,Manrope,sans-serif;border-radius:22px;padding:9px}
.portfolio .ico svg,.portfolio .lang svg{width:17px;height:17px}
.portfolio .pill{padding:0 25px;min-height:54px;background:var(--ink);border:1px solid transparent;color:var(--paper);border-radius:40px;font-size:15px;gap:12px;font-weight:650;white-space:nowrap}
.portfolio .small{min-height:42px;padding-inline:19px;font-size:14px}
.portfolio .pill:hover{background:var(--blue);color:var(--paper);transform:translateY(-3px)}
.portfolio .ghost{color:var(--ink);background:var(--rim);border:1px solid color-mix(in srgb,var(--ink) 13%,transparent);backdrop-filter:blur(12px)}
.portfolio .ghost svg{width:17px}
.portfolio .burger,.portfolio .drawer{display:none}
.portfolio .intro{position:relative;z-index:0}
.portfolio .sky{position:absolute;inset:0 0 auto;height:clamp(740px,105vh,1140px);overflow:hidden;pointer-events:none;z-index:-1;background:radial-gradient(ellipse 45% 65% at 50% 27%,#fbfdff 12%,#f8fcffbb 54%,transparent),linear-gradient(154deg,#dbf4ff 0%,#f1f7ff 35%,#ebf4ff 55%,#dceaff 84%);mask-image:linear-gradient(#000 76%,transparent)}
.portfolio.night .sky{background:radial-gradient(ellipse at 50% 30%,#101e3c,#071025 85%)}
.portfolio .haze{position:absolute;inset:-8%;background:radial-gradient(ellipse 33% 41% at 84% 52%,#6094ff99,transparent),radial-gradient(ellipse 34% 29% at 27% 68%,#63d9ffab,transparent),radial-gradient(ellipse 31% 42% at 74% 79%,#9384ff85,transparent);animation:drift 13s ease-in-out infinite alternate}
.portfolio.night .haze{opacity:.35}
@keyframes drift{to{transform:translate(-5%,4%) rotate(9deg) scale(1.14)}}
.portfolio .current{width:100%;height:100%;display:block;position:relative}
.portfolio .lead{text-align:center;padding-top:clamp(144px,19.8vh,230px);padding-bottom:clamp(62px,10vh,125px)}
.portfolio .eyebrow,.portfolio .kicker{display:inline-flex;gap:10px;align-items:center;font-weight:700;font-size:12px;line-height:1.6;letter-spacing:.1em;text-transform:uppercase;color:var(--sub)}
.portfolio .eyebrow span{width:8px;height:8px;border-radius:50%;background:var(--blue);box-shadow:0 0 0 5px #4085ed1c}
.portfolio h1{font-size:clamp(52px,7.55vw,134px);line-height:1.11;letter-spacing:-.061em;word-spacing:.04em;font-weight:700;margin:24px 0 18px}
.portfolio h1 em{color:var(--blue);font:inherit}
.portfolio .role{font-size:clamp(22px,2.2vw,38px);font-weight:600;line-height:1.5;letter-spacing:-.045em}
.portfolio .role a{color:var(--blue);gap:3px;white-space:nowrap}
.portfolio .role a svg{align-self:flex-start;margin-top:.3em;width:.73em;height:.73em;stroke-width:2.3;transition:transform .3s}
.portfolio .role a:hover svg,.portfolio .info button:hover svg{transform:translate(3px,-3px)}
.portfolio p{color:var(--sub);line-height:1.8;font-size:17px;text-wrap:pretty}
.portfolio .dek{max-width:535px;margin:13px auto 0;font-weight:500;text-wrap:balance}
.portfolio .actions{justify-content:center;gap:14px;margin-top:30px}
.portfolio .stop{position:absolute;inset-inline-end:var(--gutter);top:390px;top:clamp(384px,56vh,560px);background:var(--rim);border:1px solid var(--rim);backdrop-filter:blur(12px)}
.portfolio .stop svg{width:15px;stroke-width:2.35}
.portfolio .stage{max-width:1080px;perspective:1400px}
.portfolio .window{background:var(--glass);padding:6px;border:1px solid var(--rim);border-radius:20px;box-shadow:0 35px 75px -25px #08296438,0 3px 12px #0720560f;backdrop-filter:blur(22px);overflow:hidden}
.portfolio .chrome{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:6px 14px 11px;font-size:13px;font-weight:700}
.portfolio .chrome div{display:flex;gap:6px}
.portfolio .chrome i{height:8px;width:8px;border-radius:100%;background:#91a7c7}
.portfolio .chrome a{justify-self:end;gap:5px}
.portfolio .chrome svg{width:15px}
.portfolio .cover,.portfolio .cover img{width:100%;display:block;border-radius:13px}
.portfolio .cover{overflow:hidden}
.portfolio .cover img{aspect-ratio:1530/637;object-fit:cover}
.portfolio .block{padding-block:clamp(76px,8vw,140px)}
.portfolio .sectiontop{align-items:end;margin-bottom:42px}
.portfolio .sectiontop p{max-width:480px}
.portfolio .kicker{color:var(--blue);margin-bottom:14px}
.portfolio h2{font-size:clamp(42px,5vw,78px);line-height:1.15;letter-spacing:-.065em;font-weight:650}
.portfolio sup{font-size:16px;letter-spacing:0;top:-1.75em;margin-inline-start:12px;color:var(--blue)}
.portfolio .tabs{gap:5px;flex-wrap:wrap}
.portfolio .tabs button{font-size:14px;border-radius:40px;padding:10px 17px;font-weight:650}
.portfolio .tabs button:hover{background:var(--wash)}
.portfolio .tabs button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
.portfolio .editorial{display:grid;grid-template-columns:1fr 1.8fr auto;gap:36px;padding:31px 0;border-top:1px solid var(--line);align-items:center}
.portfolio .editorial p,.portfolio .piece p{font-size:16px}
.portfolio h3{font-size:clamp(22px,2vw,30px);font-weight:700;line-height:1.4;letter-spacing:-.04em}
.portfolio .more{font-size:15px;font-weight:700;gap:7px}
.portfolio .all{margin-top:30px;color:var(--blue);padding-bottom:3px;border-bottom:1px solid currentColor}
.portfolio .gridwork,.portfolio .designs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:62px 32px}
.portfolio .gridwork:not(:empty){margin:32px 0 66px}
.portfolio .piece{min-width:0}
.portfolio .art{width:100%;display:block;position:relative;border-radius:15px;overflow:hidden;background:var(--wash)}
.portfolio .picture{aspect-ratio:1.55;display:flex;align-items:center;justify-content:center;gap:2%;width:100%;overflow:hidden;transition:transform .7s cubic-bezier(.2,.7,.2,1);background:linear-gradient(138deg,#d7e7ff,#97bcf0)}
.portfolio .art:hover .picture{transform:scale(1.035)}
.portfolio .picture img{border-radius:7px;max-width:91%;max-height:88%;object-fit:contain;box-shadow:0 12px 32px -8px #10205040}
.portfolio :is(.pos,.store,.akeed,.habit) img{max-width:26%;border-radius:10px;box-shadow:0 14px 25px -8px #0c1b413f}
.portfolio .picture img:nth-child(2):not(:only-child){transform:translateY(-4%)}
.portfolio .picture.pos{background:linear-gradient(135deg,#efe6ff,#bfabef)}
.portfolio .picture.shmri{background:#e7ded2}
.portfolio .shmri img{height:100%;width:100%;max-width:none;max-height:none;object-fit:cover;border-radius:0;object-position:34% center}
.portfolio .picture.cats,.portfolio .picture.habit{background:linear-gradient(115deg,#d7eee9,#9ccaca)}
.portfolio .picture.jewelry,.portfolio .picture.forecast{background:linear-gradient(135deg,#fff3d4,#e1c494)}
.portfolio .expand{position:absolute;inset-inline-end:16px;bottom:16px;width:42px;height:42px;border-radius:50%;background:var(--paper);display:grid;place-items:center;box-shadow:0 3px 9px #18274920}
.portfolio .info{margin:22px 0 6px;gap:8px;flex-wrap:wrap}
.portfolio bdi{color:var(--sub);font-size:13px;font-weight:600}
.portfolio .gallery{background:var(--wash)}
.portfolio .designs .editorial{grid-column:1/-1}
.portfolio .designs:has(.editorial){gap:0}
.portfolio .designs .piece:first-child{grid-column:1/-1}
.portfolio .designs .piece:first-child .picture{aspect-ratio:2.25}
.portfolio .designs .piece:first-child img{max-height:none;width:80%;transform:translateY(17%)}

.portfolio .companyBand{background:#071127;color:#f6fbff;position:relative;overflow:hidden;isolation:isolate;--blue:#87beff}
.portfolio .firm,.portfolio .about{display:grid;align-items:center;grid-template-columns:1fr 1fr;gap:9%}
.portfolio .firm{padding-block:110px}
.portfolio .companyBand p{color:#c0ceea;margin:22px 0 32px}
.portfolio .companyBand .pill{background:#f5faff;color:#0c1733}
.portfolio .companyBand .pill:hover{background:#b5dcff}
.portfolio .emblem{min-height:300px;display:grid;place-items:center;position:relative;background:radial-gradient(ellipse,#1c4a996b,transparent 68%)}
.portfolio .emblem img{width:61%;position:relative}
.portfolio .orbit{position:absolute;width:90%;height:90%;border-radius:50%;transform:rotate(-20deg);border:1px solid #5787ff55;animation:orbit 12s ease-in-out infinite alternate}
.portfolio .orbit:after{content:"";position:absolute;top:50%;inset-inline-start:-4px;width:8px;height:8px;border-radius:50%;background:#ccf5ff;box-shadow:0 0 18px 4px #4c8bff}
.portfolio .second{width:108%;height:78%;animation-direction:alternate-reverse;animation-duration:10s}
@keyframes orbit{from{transform:rotate(-24deg)}to{transform:rotate(23deg)}}
.portfolio .about p{margin:24px 0}
.portfolio .row{border-bottom:1px solid var(--line);padding:19px 0;font-size:15px}
.portfolio .row span,.portfolio .row bdi{text-align:end;font-size:14px}
.portfolio footer{background:linear-gradient(145deg,var(--wash),transparent),radial-gradient(ellipse at 90% 100%,#73caff59,transparent 57%),radial-gradient(ellipse at 30% 0%,#4481ff33,transparent 62%);padding:88px 0 26px}
.portfolio .cta{margin-bottom:82px}
.portfolio .cta h2{font-size:clamp(48px,7.5vw,124px)}
.portfolio .cta h2 a{gap:20px}
.portfolio .cta h2 svg{width:.94em;height:.94em;color:var(--blue);stroke-width:1.35}
.portfolio .cta .links{gap:8px;font-size:clamp(18px,1.65vw,28px);letter-spacing:-.025em}
.portfolio .tel{color:var(--sub);font-size:17px}
.portfolio .footlinks,.portfolio .base{padding:22px 0;border-top:1px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.portfolio .base,.portfolio .base .more{font-size:13px;color:var(--sub)}
.portfolio dialog{border:none;border-radius:20px;background:var(--paper);color:var(--ink);margin:auto;width:min(1060px,94vw);max-height:94dvh;padding:0;overscroll-behavior:contain}
.portfolio dialog::backdrop{background:#020920ae;backdrop-filter:blur(10px)}
.portfolio .inner{padding:0 25px 24px}
.portfolio .bar{padding:10px 0}
.portfolio .bar:first-child{position:sticky;top:0;z-index:2;background:var(--paper)}
.portfolio .bar span{font-size:13px;font-variant-numeric:tabular-nums}
.portfolio .bar h3{font-size:21px}
.portfolio .screen{background:var(--wash);border-radius:10px;overflow:auto;text-align:center}
.portfolio .screen img{object-fit:contain;max-height:55dvh;margin:auto;cursor:zoom-in}
.portfolio .screen.zoom{max-height:58dvh}
.portfolio .screen.zoom img{max-width:none;max-height:none;width:max(140%,900px);cursor:zoom-out}
.portfolio dialog p{font-size:16px}
.portfolio dialog .links:not(:empty){margin-top:18px;color:var(--blue)}
.portfolio .links{flex-wrap:wrap}
.portfolio.studio .lead{padding-block:clamp(170px,24vh,265px) clamp(105px,18vh,230px)}
.portfolio.studio .stage{height:1px}
[dir=rtl] .portfolio{font-family:Alexandria,Tahoma,sans-serif;font-weight:400}
[dir=rtl] .portfolio :is(h1,h2,h3,.word,.role,.kicker,.eyebrow,.cta .links){letter-spacing:0}
[dir=rtl] .portfolio h1{font-size:clamp(52px,7vw,122px);line-height:1.35;margin:14px auto 32px}
[dir=rtl] .portfolio h2{font-size:clamp(36px,4.3vw,68px);line-height:1.45}
[dir=rtl] .portfolio h3{font-size:clamp(20px,1.8vw,28px);line-height:1.6}
[dir=rtl] .portfolio .role{font-weight:500;font-size:clamp(20px,1.85vw,34px)}
[dir=rtl] .portfolio p{line-height:1.95}
[dir=rtl] .portfolio .dek{max-width:510px;font-weight:400}
[dir=rtl] .portfolio :is(nav,.pill,.tabs button,.more,.eyebrow){font-weight:500}
[dir=rtl] .portfolio .meter{transform-origin:right}
.portfolio [dir=ltr]:not(.screen,.picture){font-family:Manrope,Alexandria,Arial,sans-serif}
@media(max-width:1020px){
 .portfolio .mast{display:flex;gap:8px;height:70px}
 .portfolio .desk,.portfolio .mast .small{display:none}
 .portfolio .burger{display:inline-flex}
 .portfolio .drawer{display:flex;flex-direction:column;padding:10px 5vw 24px;gap:2px;max-height:75dvh;overflow:auto}
 .portfolio .drawer a{width:100%;justify-content:start;border-top:1px solid var(--line);font-size:18px}
 .portfolio .sectiontop{align-items:start;flex-direction:column;gap:24px}
 .portfolio .sectiontop p{max-width:none}
 .portfolio .editorial{grid-template-columns:1fr 2fr;gap:12px 26px}
 .portfolio .editorial>.links{grid-column:2}
 .portfolio .gridwork,.portfolio .designs{gap:35px 22px}
 .portfolio .firm,.portfolio .about{gap:5%}
 .portfolio .footlinks nav{display:none}
 .portfolio .stop{top:auto;bottom:-49px}
}
@media(max-width:740px){
 .portfolio .seal{width:35px;height:34px}
 .portfolio .word{font-size:21px;gap:4px}
 .portfolio .tools{gap:1px}
 .portfolio .lang{font-size:13px}
 .portfolio .mast{height:65px}
 .portfolio .sky{height:720px}
 .portfolio .lead{padding-top:136px;padding-bottom:70px}
 .portfolio .lead h1{font-size:clamp(42px,11.6vw,72px);letter-spacing:-.052em;line-height:1.09;text-wrap:balance}
 [dir=rtl] .portfolio .lead h1{font-size:clamp(34px,10.1vw,70px);line-height:1.48;margin-block:23px 14px}
 .portfolio .role,[dir=rtl] .portfolio .role{font-size:clamp(17px,4.5vw,23px);text-wrap:balance;line-height:1.7}
 .portfolio p,.portfolio .piece p,.portfolio .editorial p{font-size:15px}
 .portfolio .eyebrow,.portfolio .kicker{font-size:11px}
 .portfolio .dek{max-width:360px;text-wrap:pretty}
 .portfolio .actions{gap:8px;margin-top:26px;flex-wrap:wrap}
 .portfolio .pill{padding:0 17px;min-height:49px;font-size:14px;gap:7px}
 .portfolio .stage{width:94%}
 .portfolio .window{padding:3px;border-radius:10px}
 .portfolio .cover,.portfolio .cover img{border-radius:7px}
 .portfolio .chrome{padding:2px 8px 5px;font-size:10px}
 .portfolio .chrome i{width:5px;height:5px}
 .portfolio .chrome div{gap:3px}
 .portfolio .chrome a{gap:2px}
 .portfolio .art{border-radius:11px}
 .portfolio .info{margin:14px 0 6px}
 .portfolio .info bdi{font-size:12px}
 .portfolio .block{padding-block:74px}
 .portfolio .sectiontop{margin-bottom:22px;gap:20px}
 .portfolio .tabs{gap:4px}
 .portfolio .tabs button{padding:8px 11px;font-size:13px}
 .portfolio .editorial,.portfolio .gridwork,.portfolio .designs,.portfolio .firm,.portfolio .about{grid-template-columns:1fr}
 .portfolio .editorial{padding:24px 0;gap:12px}
 .portfolio .editorial>.links{grid-column:1}
 .portfolio .gridwork:not(:empty){margin:14px 0 42px}
 .portfolio .firm,.portfolio .about{gap:36px}
 .portfolio .firm{padding-block:68px}
 .portfolio .emblem{min-height:200px;max-width:400px;margin:auto;width:100%}
 .portfolio .about p{margin:13px 0}
 .portfolio .row{font-size:14px;flex-wrap:wrap;gap:7px}
 .portfolio .row bdi{font-size:13px}
 .portfolio .cta{flex-direction:column;align-items:start;margin-bottom:40px}
 .portfolio .cta h2 a{gap:10px}
 .portfolio .links{gap:16px}
 .portfolio .base,.portfolio .base .more{font-size:12px}
 .portfolio .inner{padding:0 13px 22px}
 .portfolio .bar{gap:5px}
 .portfolio .bar bdi{font-size:12px}
 .portfolio .bar span{font-size:11px}
 .portfolio .bar h3,[dir=rtl] .portfolio .bar h3{font-size:18px}
 .portfolio .expand{width:36px;height:36px;bottom:10px;inset-inline-end:10px}
 .portfolio .screen.zoom img{width:760px}
 .portfolio .stop{height:34px;width:34px}
}
@media(max-width:380px){.portfolio .actions .pill{padding-inline:11px;font-size:12px}.portfolio .tabs button{padding:8px}.portfolio .lang svg{display:none}.portfolio .base{flex-wrap:wrap}}
.portfolio.still *{animation:none!important;transition:none!important}
html:has(.portfolio.still){scroll-behavior:auto}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.portfolio *{animation:none!important;transition:none!important}}`
