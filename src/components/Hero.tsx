import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { Language } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  language: Language;
}

const translations = {
  en: {
    greeting: "Hi, I'm",
    name: "Khalil Alkhawlani",
    title: "Software Developer & AI Enthusiast",
    description: "Full-stack developer specialized in building POS & ERP systems, AI-powered applications, and mobile solutions. Experienced in Flutter, Laravel, React, and Deep Learning. Passionate about solving real-world business problems and creating innovative solutions with cutting-edge technology.",
    location: "Sana'a, Yemen",
    downloadCV: "Download CV",
    viewWork: "View My Work",
  },
  ar: {
    greeting: "مرحباً، أنا",
    name: "خليل الخولاني",
    title: "مطور برمجيات ومتحمس للذكاء الاصطناعي",
    description: "مطور Full-Stack متخصص في بناء أنظمة POS و ERP، تطبيقات مدعومة بالذكاء الاصطناعي، وحلول الموبايل. لدي خبرة في Flutter و Laravel و React والتعلم العميق. شغوف بحل مشاكل الأعمال الواقعية وإنشاء حلول مبتكرة باستخدام أحدث التقنيات.",
    location: "صنعاء، اليمن",
    downloadCV: "تحميل السيرة الذاتية",
    viewWork: "عرض أعمالي",
  }
};

export function Hero({ language }: HeroProps) {
  const t = translations[language];

  const handleDownloadCV = () => {
    // Download CV
    const link = document.createElement('a');
    link.href = '/Khalil_Alkhawlani_CV.pdf';
    link.download = 'Khalil_Alkhawlani_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-blue-600 dark:text-blue-400">{t.greeting}</p>
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t.name}
              </h1>
              <h2 className="text-3xl md:text-4xl text-gray-700 dark:text-gray-300">
                {t.title}
              </h2>
            </div>

            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl">
              {t.description}
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span>{t.location}</span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">10+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {language === 'en' ? 'Technologies' : 'تقنية'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">6+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {language === 'en' ? 'Projects Delivered' : 'مشروع مكتمل'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">2+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {language === 'en' ? 'Years Experience' : 'سنة خبرة'}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleDownloadCV}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <Download className="w-5 h-5" />
                {t.downloadCV}
              </button>
              <button
                onClick={scrollToProjects}
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 rounded-lg transition-colors"
              >
                {t.viewWork}
              </button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://github.com/khalilalkhwolani"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/khalil-alkhawlani/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:alkholanycjad@gmail.com"
                className="p-3 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-2xl opacity-20"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk0NzQ1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Profile"
                className="relative w-80 h-80 rounded-full object-cover shadow-2xl border-4 border-white dark:border-gray-800"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}