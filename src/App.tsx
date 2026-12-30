import { useEffect, useRef, useState } from 'react';
import { personalData } from './data/personalData';

export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

const assets = 'https://raw.githubusercontent.com/khalilalkhwolani/khalilalkhwolani/c79bd56068cf794ea86b41b84a68b552305df249/work/';
const { github, linkedin, email, phone } = personalData.contact;
const cv = '/Khalil_Alkhawlani_CV.pdf';
const groups = [
  ['all','All work','الكل'], ['business','Business systems','أنظمة الأعمال'],
  ['mobile','Mobile','الجوال'], ['web','Web','الويب'], ['data','Data','البيانات'], ['games','Games','الألعاب']
];
const work = [
  {
    "slug": "supermarket_pos",
    "key": "pos",
    "title": [
      "Supermarket POS",
      "نقاط بيع السوبرماركت"
    ],
    "group": "mobile",
    "tech": "Flutter · Drift · Dart",
    "summary": [
      "Scan an item, adjust the quantity and review stock from an Arabic register that works offline.",
      "مسح الباركود وتعديل الكمية ومراجعة المخزون من شاشة كاشير عربية تعمل دون اتصال."
    ],
    "detail": [
      "The register stores records locally. The gallery follows the cashier from the dashboard to checkout and shows how a new product is entered.",
      "يحتفظ الكاشير بالسجلات محليًا. تعرض الصور لوحة المتابعة وشاشة البيع ونموذج إضافة منتج جديد."
    ],
    "concept": false
  },
  {
    "slug": "Control-plane",
    "key": "pro-one",
    "title": [
      "Pro One Control Center",
      "مركز تحكّم برو ون"
    ],
    "group": "business",
    "tech": "React · Laravel · TypeScript",
    "summary": [
      "Review customer installations and manage license issuance and renewals.",
      "مراجعة تثبيتات العملاء وإدارة إصدار التراخيص وتجديدها."
    ],
    "detail": [
      "The operator registers the customer, reviews the installation and issues a signed license. An audit view records administrative actions.",
      "يسجّل المسؤول العميل ويراجع التثبيت ثم يصدر الترخيص الموقّع. يجمع سجل التدقيق العمليات الإدارية للمراجعة."
    ],
    "concept": true
  },
  {
    "slug": "ultimate-clothing-store-ecosystem",
    "key": "store",
    "title": [
      "Clothing Store",
      "متجر الملابس"
    ],
    "group": "web",
    "tech": "React · Flutter · Laravel",
    "summary": [
      "One catalog connects a shopper’s mobile cart to the store team’s order dashboard.",
      "كتالوج واحد يربط سلّة المتسوّق في الجوال بلوحة متابعة الطلبات."
    ],
    "detail": [
      "A shared Laravel API serves both clients. Follow a product from the React dashboard to its listing in the Flutter app.",
      "تستخدم الواجهتان واجهة Laravel البرمجية نفسها. تابع المنتج من لوحة React إلى قائمة المنتجات في تطبيق Flutter."
    ],
    "concept": false
  },
  {
    "slug": "ERP-Gold-Project",
    "key": "jewelry",
    "title": [
      "Jewelry ERP",
      "نظام الذهب والمجوهرات"
    ],
    "group": "business",
    "tech": "Laravel · PHP · MySQL",
    "summary": [
      "Follow jewelry stock by gold purity, then connect sales and purchases to the account tree.",
      "تتبّع المخزون حسب عيار الذهب وربط المبيعات والمشتريات بشجرة الحسابات."
    ],
    "detail": [
      "The dashboard exposes sales and stock values. The account tree lets a bookkeeper look up balances by account type.",
      "تعرض اللوحة المبيعات وقيمة المخزون، ويتيح دليل الحسابات للمحاسب مراجعة الأرصدة حسب نوع الحساب."
    ],
    "concept": false
  },
  {
    "slug": "SHMRI-STORE",
    "key": "shmri",
    "title": [
      "SHMRI Catalog",
      "كتالوج الشمري"
    ],
    "group": "web",
    "tech": "Vue · Laravel · Filament",
    "summary": [
      "Search a packaging catalog in Arabic and ask the store about a particular product.",
      "البحث في كتالوج مواد التغليف وإرسال استفسار للمؤسسة عن منتج محدد."
    ],
    "detail": [
      "Visitors browse product specifications and submit an inquiry. Staff can follow up from the same system they use to manage the catalog.",
      "يقرأ الزائر مواصفات المنتج ويرسل استفساره، ويتابعه الموظف من النظام الذي يدير فيه الكتالوج."
    ],
    "concept": true
  },
  {
    "slug": "gold-price-prediction",
    "key": "forecast",
    "title": [
      "Gold Price Forecasting",
      "توقّع أسعار الذهب"
    ],
    "group": "data",
    "tech": "Python · Keras · Flask",
    "summary": [
      "Compare model estimates with historical prices and explore daily forecasts.",
      "مقارنة تقديرات النموذج بالأسعار التاريخية واستعراض التوقّعات اليومية."
    ],
    "detail": [
      "The notebook compares observed prices with CNN predictions. The Flask interface lets a visitor select a horizon. Historical fit does not guarantee future results.",
      "يقارن الدفتر بين القيم المرصودة وتوقّعات الشبكة العصبية. تتيح واجهة Flask اختيار المدة، ولا تضمن نتائج التقييم التاريخي أداءً مماثلًا في المستقبل."
    ],
    "concept": false
  },
  {
    "slug": "superpro",
    "key": "super-pro",
    "title": [
      "Super Pro",
      "سوبر برو"
    ],
    "group": "business",
    "tech": "React · Laravel · TypeScript",
    "summary": [
      "An ERP in development for branches, warehouses, currencies and purchasing.",
      "نظام قيد التطوير لإدارة الفروع والمخازن والعملات والمشتريات."
    ],
    "detail": [
      "The manager dashboard compares sales and purchases across a week and groups activity by category. Values shown are sample data.",
      "تقارن لوحة المدير بين المبيعات والمشتريات خلال الأسبوع وتعرض النشاط حسب الفئة. الأرقام المعروضة تجريبية."
    ],
    "concept": true
  },
  {
    "slug": "CatsMission",
    "key": "cats",
    "title": [
      "Cat’s Mission",
      "مغامرة ميسو"
    ],
    "group": "games",
    "tech": "Unity · C#",
    "summary": [
      "Help Miso collect fish and find the path home through three gardens.",
      "ساعد ميسو في جمع الأسماك والعثور على طريق المنزل عبر ثلاث حدائق."
    ],
    "detail": [
      "This single-player 3D platformer combines route finding with timed jumps. The repository includes scene files, controls and gameplay captures.",
      "تجمع لعبة المنصات ثلاثية الأبعاد بين اكتشاف الطريق وتوقيت القفز. يضم المستودع المشاهد وأدوات التحكّم ولقطات اللعب."
    ],
    "concept": false
  },
  {
    "slug": "bariqcode-coming-soon",
    "key": "bariq",
    "title": [
      "BariqCode",
      "بريق كود"
    ],
    "group": "web",
    "tech": "JavaScript · Canvas · CSS",
    "summary": [
      "A bilingual launch page with a wave pattern drawn in the browser.",
      "صفحة إطلاق ثنائية اللغة بموجات تُرسم داخل المتصفح."
    ],
    "detail": [
      "Switching languages updates the title, layout direction and text together. The canvas redraws when the viewport changes.",
      "يتغير العنوان واتجاه الصفحة والنص مع تبديل اللغة، ويعاد رسم الموجات عند تغيير حجم النافذة."
    ],
    "concept": true
  },
  {
    "slug": "clothing_store",
    "key": "shopease",
    "title": [
      "ShopEase",
      "شوب إيزي"
    ],
    "group": "mobile",
    "tech": "Flutter · GetX · SQLite",
    "summary": [
      "Choose a size, add a product and check the order total before checkout.",
      "اختيار المقاس وإضافة المنتج ومراجعة إجمالي السلة قبل إتمام الطلب."
    ],
    "detail": [
      "A local catalog and cart share product records. The project includes separate product and category management screens.",
      "يشترك الكتالوج والسلة في بيانات المنتجات المحلية. يتضمن المشروع شاشات مستقلة لإدارة المنتجات والتصنيفات."
    ],
    "concept": true
  }
];
const specialties = [
  ['Mobile & offline','الجوال والعمل دون اتصال','Flutter, Dart, Drift, SQLite'],
  ['Web interfaces','واجهات الويب','React, TypeScript, Vue, Tailwind CSS'],
  ['APIs & services','الخوادم والخدمات','Laravel, PHP, PostgreSQL, MySQL'],
  ['Data analysis','تحليل البيانات','Python, Jupyter, Keras, Flask']
];

function read(key:string) {
  try { return localStorage.getItem('ka.'+key) } catch { return null }
}
function save(key:string,value:string) {
  try { localStorage.setItem('ka.'+key,value) } catch { /* Storage is optional. */ }
}
function Mark() {
  return <svg width="50" height="28" viewBox="0 0 76 40" fill="currentColor" aria-hidden="true">
    <path d="M0 0H11V40H0ZM13 19L27 0H40L25 19L41 40H27Z"/>
    <path fill="var(--accent)" d="M39 40H49L57 25L64 40H76L57 3Z"/>
  </svg>
}
function Arrow(){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>}
export default function App(){
  const [language,setLanguage]=useState<Language>(()=>read('lang')==='ar'?'ar':'en');
  const [theme,setTheme]=useState<Theme>(()=>read('theme')==='dark'?'dark':'light');
  const [group,setGroup]=useState('all');
  const [selected,select]=useState(work[0]);
  const [copied,copyState]=useState('');
  const dlg=useRef<HTMLDialogElement>(null);
  const ar=language==='ar', i=ar?1:0;
  const tr=(en:string,arabic:string)=>ar?arabic:en;
  const name=tr('Khalil Al-Khawlani','خليل الخولاني');
  const list=work.filter(p=>group==='all'||p.group===group);
  const nav=[['projects',tr('Work','الأعمال')],['skills',tr('Skills','المهارات')],['resume',tr('Experience','الخبرة')],['contact',tr('Contact','تواصل')]];
  useEffect(()=>{
    const root=document.documentElement;
    root.lang=language;root.dir=ar?'rtl':'ltr';
    root.classList.toggle('dark',theme==='dark');
    root.style.colorScheme=theme;
    document.title=name+' — '+tr('Full-stack Developer | Flutter, Laravel & React','مطور تطبيقات ويب وجوال');
    save('lang',language);save('theme',theme);
  },[language,theme]);
  useEffect(()=>{
    const anchor=document.getElementById(location.hash.slice(1));
    if(anchor) requestAnimationFrame(()=>anchor.scrollIntoView());
  },[]);
  useEffect(()=>{
    if(!copied) return;
    const id=window.setTimeout(()=>copyState(''),3000);
    return ()=>clearTimeout(id)
  },[copied]);
  async function copyEmail(){
    try{await navigator.clipboard.writeText(email);copyState('ok')}
    catch{copyState('manual')}
  }
  return <div className="folio" id="home" data-mode={theme} dir={ar?'rtl':'ltr'}>
    <style>{styles}</style>
    <a className="skip" href="#projects">{tr('Skip to projects','انتقل إلى المشاريع')}</a>
    <header><div className="wrap navline">
      <a className="brand" href="#home" aria-label={name}><Mark/></a>
      <nav>{nav.map(([id,txt])=><a key={id} href={'#'+id}>{txt}</a>)}</nav>
      <div className="switches"><button lang={ar?'en':'ar'} onClick={()=>setLanguage(ar?'en':'ar')}>{tr('العربية','English')}</button>
        <button aria-label={theme==='light'?tr('Dark mode','الوضع الداكن'):tr('Light mode','الوضع الفاتح')} onClick={()=>setTheme(theme==='dark'?'light':'dark')}>
          <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" aria-hidden="true">{theme==='light'?<path d="M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z"/>:<><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></>}</svg>
        </button>
      </div>
    </div></header>
    <main>
      <div className="wrap hero">
        <div className="meta"><span className="dot"/>{tr('Full-stack developer','مطور ويب وتطبيقات جوال')} <span>/</span> {personalData.location[language]}</div>
        <h1>{name}<span>.</span></h1>
        <div className="intro">
          <p>{tr('I build software for shops, from a checkout that works offline to the dashboards that track orders, inventory and licenses.','أطوّر أنظمة للمتاجر، من كاشير يعمل دون إنترنت إلى لوحات لمتابعة الطلبات والمخزون والتراخيص.')}</p>
          <div className="actions"><a className="primary" href="#projects">{tr('Explore my work','استعرض أعمالي')} <span>↓</span></a>
          <a className="secondary" href={cv} download>{tr('Download CV','تحميل السيرة')} <Arrow/></a></div>
        </div>
      </div>
      <section id="projects" className="wrap block">
        <div className="sectiontop"><h2>{tr('Selected work','أعمال مختارة')} <sup>{String(list.length).padStart(2,'0')}</sup></h2>
          <div className="filters" role="group" aria-label={tr('Filter projects','تصفية المشاريع')}>{groups.map(([id,en,arabic])=><button key={id} aria-pressed={group===id} onClick={()=>setGroup(id)}>{tr(en,arabic)}</button>)}</div>
        </div>
        <div className="projects">{list.map(p=><article key={p.slug}>
          <button className="project" aria-haspopup="dialog" onClick={()=>{select(p);dlg.current?.showModal()}}>
            <div className="cover"><img width="1200" height="730" src={assets+p.key+'.webp'} loading={p===work[0]||p===work[1]?'eager':'lazy'} alt={p.title[i]} /></div>
            <div className="projecttitle"><h3>{p.title[i]}</h3><Arrow/></div>
          </button>
          <p>{p.summary[i]}</p>
          <div className="details"><bdi dir="ltr">{p.tech}</bdi><a href={github+'/'+p.slug} aria-label={'GitHub · '+p.title[i]}>GitHub <Arrow/></a></div>
        </article>)}</div>
        <a className="textlink" href={github+'?tab=repositories'}>{tr('All repositories on GitHub','كل المشاريع على GitHub')} <Arrow/></a>
      </section>
      <section id="skills" className="wrap block split"><h2>{tr('My toolkit','أدواتي')}</h2><div>{specialties.map(row=><div className="skill" key={row[0]}><h3>{row[i]}</h3><bdi dir="ltr">{row[2]}</bdi></div>)}</div></section>
      <section id="resume" className="wrap block split"><div><h2>{tr('Experience','الخبرة')}</h2><a href={cv} className="textlink" download>{tr('Download CV (PDF)','تحميل السيرة (PDF)')} <Arrow/></a></div>
      <div>{personalData.experience.map(j=><div key={j.title.en} className="job"><div className="meta">{ar?j.period.replace('Present','الآن'):j.period}</div><h3>{ar && j.period.startsWith('2022')?'مطور برمجيات مستقل':j.title[language]}</h3><p>{j.description[language]}</p></div>)}
      {personalData.education.map(j=><div key={j.degree.en} className="job"><h3>{j.degree[language]}</h3><p>{j.institution[language]}</p></div>)}</div></section>
      <section id="blog" className="wrap block split"><h2>{tr('Project notes','من المشاريع')}</h2><div>
        {[work[0],work[2],work[5]].map(p=><details key={p.key}><summary>{p.title[i]}</summary><p>{p.detail[i]}</p><a href={github+'/'+p.slug} className="textlink">{tr('Read the project guide','اقرأ دليل المشروع')} <Arrow/></a></details>)}
      </div></section>
      <section id="contact"><div className="wrap block">
        <h2>{tr('Get in touch','تواصل معي')}</h2>
        <div className="emailrow"><a href={'mailto:'+email} dir="ltr">{email}</a><button onClick={copyEmail} aria-live="polite">{copied==='ok'?tr('Copied','تم النسخ'):copied==='manual'?tr('Select the email to copy it','حدّد البريد لنسخه'):tr('Copy email','نسخ البريد')}</button></div>
        <div className="social"><a href={github}>GitHub <Arrow/></a><a href={linkedin}>LinkedIn <Arrow/></a><a dir="ltr" href={'tel:'+phone.replace(/\s/g,'')}>{phone}</a></div>
      </div></section>
    </main>
    <footer className="wrap"><span>© {new Date().getFullYear()} {name}</span><a href="#home">{tr('Back to top','للأعلى')} ↑</a></footer>
    <dialog ref={dlg} aria-labelledby="project-title" onClick={e=>{if(e.target===dlg.current)dlg.current?.close()}}>
      <div className="panel"><div className="projecttitle"><h2 id="project-title">{selected.title[i]}</h2><button onClick={()=>dlg.current?.close()} aria-label={tr('Close','إغلاق')}>×</button></div>
      <img alt={selected.title[i]} src={assets+selected.key+'.webp'} width="1200" height="730"/>
      <small>{selected.concept?tr('Interface concept with sample data','تصوّر للواجهة ببيانات تجريبية'):tr('From the project gallery','من معرض المشروع')}</small>
      <p>{selected.detail[i]}</p><a className="primary" href={github+'/'+selected.slug}>{tr('View source on GitHub','المصدر على GitHub')} <Arrow/></a></div>
    </dialog>
  </div>
}

const styles = `html{scroll-behavior:smooth;scroll-padding-top:92px}
body{margin:0}body:has(dialog[open]){overflow:hidden}
.folio{--ink:#111d38;--bg:#fbfcff;--muted:#465773;--rule:#d8e0ed;--accent:#204bda;--button:#204bda;--soft:#edf2ff;--mint:#49b589;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,"Segoe UI",Arial,sans-serif;text-rendering:optimizeLegibility}
.folio[data-mode=dark]{--ink:#f0f4ff;--bg:#0d1527;--muted:#b5c3dc;--rule:#2e3a55;--accent:#9bb5ff;--button:#3157d6;--soft:#192946}
.folio[dir=rtl]{font-family:"Noto Sans Arabic",Tahoma,Arial,sans-serif;line-height:1.85}
.folio *{box-sizing:border-box}
.folio :is(a,button,summary){color:inherit;cursor:pointer;text-decoration:none;touch-action:manipulation}
.folio button{background:none;font:inherit;padding:0;border:0;text-align:inherit}
.folio :is(a,button,summary):focus-visible{outline:3px solid var(--accent);outline-offset:5px}
.folio :is(h1,h2,h3,p){margin:0;font:inherit;letter-spacing:normal}
.folio svg{display:block;flex-shrink:0}
.folio .wrap{margin-inline:auto;width:min(1184px,89%)}
.folio .skip{position:absolute;top:-100px;z-index:55;padding:10px;background:var(--bg)}
.folio .skip:focus{top:0}
.folio header{border-bottom:1px solid var(--rule);position:sticky;top:0;z-index:10;background:var(--bg)}
.folio :is(.navline,nav,.switches,.actions,.intro,.sectiontop,.projecttitle,.details,.emailrow,.social,footer,.skill,.filters){display:flex;align-items:center;gap:16px}
.folio :is(.navline,.intro,.sectiontop,.projecttitle,.details,footer,.skill){justify-content:space-between}
.folio .navline{height:78px}
.folio nav{gap:clamp(18px,3vw,48px);font-size:15px;font-weight:600}
.folio .switches{gap:12px}
.folio .switches button{border:1px solid var(--rule);border-radius:7px;min-width:42px;height:42px;display:grid;place-items:center;padding:0 11px;font-weight:600}
.folio nav a:hover,.folio .details a:hover,.folio footer a:hover,.folio summary:hover,.folio .switches button:hover{color:var(--accent)}
.folio .hero{padding:clamp(65px,8vw,114px) 0 clamp(62px,7.2vw,108px)}
.folio .meta{display:flex;align-items:center;gap:13px;font-size:14px;color:var(--muted);font-weight:600}
.folio .dot{width:9px;height:9px;background:var(--mint);border-radius:50%;box-shadow:0 0 0 4px #4cba8c20}
.folio h1{font-size:clamp(42px,9.4vw,126px);font-weight:730;letter-spacing:-.066em;line-height:1.08;margin:22px 0 33px}
.folio h1 span{color:var(--accent)}
.folio[dir=rtl] h1{line-height:1.5;letter-spacing:normal;margin:8px 0 19px}
.folio .intro{gap:38px;flex-wrap:wrap}
.folio .intro p{max-width:650px;font-size:clamp(19px,1.7vw,23px);color:var(--muted);text-wrap:pretty}
.folio :is(.primary,.secondary,.textlink,.social a,.details a){display:inline-flex;align-items:center;gap:10px;font-weight:650}
.folio :is(.primary,.secondary){padding:13px 21px;border-radius:7px;border:1px solid var(--rule);font-size:15px}
.folio .primary{color:white;background:var(--button);border-color:var(--button)}
.folio .primary:hover{background:#1839ab}
.folio .secondary:hover{background:var(--soft)}
.folio .block{border-top:1px solid var(--rule);padding-block:56px 76px}
.folio h2{font-size:clamp(30px,3vw,46px);letter-spacing:-.048em;line-height:1.25;font-weight:670}
.folio h2 sup{font:600 15px monospace;letter-spacing:0;color:var(--accent);vertical-align:super;top:auto}
.folio[dir=rtl] :is(h2,h3){letter-spacing:normal;line-height:1.65}
.folio .sectiontop{flex-wrap:wrap;margin-bottom:34px}
.folio .filters{gap:5px;flex-wrap:wrap}
.folio .filters button{padding:9px 13px;font-size:14px;border-radius:6px;color:var(--muted);font-weight:570}
.folio .filters button:hover{background:var(--soft)}
.folio .filters button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.folio .projects{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:54px 32px}
.folio .project{width:100%;display:block}
.folio .cover{overflow:hidden;border-radius:10px;background:var(--soft)}
.folio img{display:block;width:100%;height:auto;aspect-ratio:1200/730;object-fit:contain}
.folio .cover img{transition:transform .35s ease}
.folio .project:hover img{transform:scale(1.018)}
.folio .project:hover h3,.folio .textlink{color:var(--accent)}
.folio .projecttitle{margin-block:20px 8px}
.folio .projecttitle svg{width:23px;height:23px;color:var(--accent)}
.folio h3,.folio summary{font-size:clamp(22px,2vw,28px);letter-spacing:-.035em;line-height:1.3;font-weight:665}
.folio :is(article,.job,details,.panel) p{color:var(--muted);font-size:17px;line-height:1.65}
.folio .details{font-size:14px;color:var(--muted);margin-top:17px;flex-wrap:wrap;gap:9px}
.folio .details a{color:var(--ink);gap:4px}
.folio .details svg{width:15px}
.folio .textlink{margin-top:30px}
.folio .textlink:hover,.folio .social a:hover{text-decoration:underline}
.folio .split{display:grid;grid-template-columns:1fr 2fr;gap:36px}
.folio :is(.skill,.job,details){padding:24px 0;border-bottom:1px solid var(--rule)}
.folio :is(.skill,.job,details):first-child{padding-top:0}
.folio :is(.skill,.job,details):last-child{border-bottom:0;padding-bottom:0}
.folio .skill h3,.folio .job h3,.folio summary{font-size:21px}
.folio .skill bdi{color:var(--muted)}
.folio .job h3,.folio details p{margin-block:11px}
.folio details .textlink{margin-top:4px}
.folio #contact{background:var(--soft)}
.folio #contact .block{border:0;padding-block:74px}
.folio .emailrow{margin-block:24px;gap:24px;flex-wrap:wrap}
.folio .emailrow a{font-size:clamp(19px,4.6vw,66px);letter-spacing:-.055em;font-weight:650;color:var(--accent);overflow-wrap:anywhere}
.folio .emailrow button{padding:9px 16px;border-radius:6px;background:var(--bg);font-size:15px}
.folio .social{gap:28px;flex-wrap:wrap}
.folio footer{padding:28px 0;color:var(--muted);font-size:14px}
.folio dialog{margin:auto;max-width:min(860px,94vw);max-height:91dvh;width:100%;border:none;border-radius:12px;padding:0;color:var(--ink);background:var(--bg);overscroll-behavior:contain}
.folio dialog::backdrop{background:#06132dbc}
.folio .panel{padding:clamp(16px,3vw,30px)}
.folio .panel .projecttitle{margin:0 0 18px}
.folio .panel h2{font-size:26px}
.folio .panel button{width:42px;height:42px;border:1px solid var(--rule);text-align:center;line-height:1;font-size:26px;border-radius:8px;flex:none}
.folio .panel small{font-size:13px;color:var(--muted)}
.folio .panel p{margin-block:15px}
@media(max-width:850px){.folio .split{grid-template-columns:1fr}.folio .projects{gap:42px 24px}.folio .intro{gap:22px}.folio .meta{font-size:13px}.folio .skill{align-items:start;flex-direction:column;gap:8px}}
@media(max-width:700px){html{scroll-padding-top:114px}.folio .navline{height:auto;padding:12px 0;gap:9px;flex-wrap:wrap}.folio nav{order:3;width:100%;justify-content:space-between;gap:6px;font-size:14px}.folio nav a{padding:5px 0}.folio .projects{grid-template-columns:1fr}.folio .switches{gap:8px}.folio h1{font-size:clamp(44px,13vw,76px);margin:19px 0 24px;max-width:9.5em}.folio[dir=rtl] h1{font-size:11.2vw}.folio .hero{padding:54px 0}.folio .actions{gap:9px;flex-wrap:wrap}.folio :is(.primary,.secondary){font-size:14px;padding:12px 15px}.folio .block{padding-block:36px 48px}.folio .filters{gap:5px}.folio .filters button{padding:8px 10px;font-size:13px}.folio .sectiontop{margin-bottom:21px}.folio .social{gap:15px}.folio .meta{gap:8px;flex-wrap:wrap}.folio .emailrow{gap:10px}.folio .emailrow a{font-size:6.25vw}.folio .projecttitle{margin-top:14px}.folio .skill h3,.folio .job h3{font-size:19px}.folio footer{flex-wrap:wrap}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.folio *{transition:none!important}}
`;
