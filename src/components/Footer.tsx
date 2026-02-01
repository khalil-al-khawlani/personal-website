import { Heart } from 'lucide-react';
import { Language } from '../App';

interface FooterProps {
  language: Language;
}

const translations = {
  en: {
    madeWith: 'Made with',
    by: 'by',
    rights: 'All rights reserved.',
    quickLinks: 'Quick Links',
    links: {
      home: 'Home',
      projects: 'Projects',
      skills: 'Skills',
      resume: 'Resume',
      blog: 'Blog',
      contact: 'Contact'
    }
  },
  ar: {
    madeWith: 'صنع بـ',
    by: 'بواسطة',
    rights: 'جميع الحقوق محفوظة.',
    quickLinks: 'روابط سريعة',
    links: {
      home: 'الرئيسية',
      projects: 'المشاريع',
      skills: 'المهارات',
      resume: 'السيرة الذاتية',
      blog: 'المدونة',
      contact: 'اتصل بنا'
    }
  }
};

export function Footer({ language }: FooterProps) {
  const t = translations[language];
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              {'<Dev />'}
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              {language === 'en' 
                ? 'Building real-world business solutions, one line of code at a time.'
                : 'بناء حلول أعمال واقعية، سطر برمجي واحد في كل مرة.'
              }
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">{t.quickLinks}</h3>
            <nav className="grid grid-cols-2 gap-2">
              {Object.entries(t.links).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="text-start text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">
              {language === 'en' ? 'Contact' : 'اتصل بنا'}
            </h3>
            <div className="space-y-2 text-gray-600 dark:text-gray-400">
              <p>alkholanycjad@gmail.com</p>
              <p>+967 776 007 366</p>
              <p>{language === 'en' ? "Sana'a, Yemen" : 'صنعاء، اليمن'}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600 dark:text-gray-400">
          <p>
            © {currentYear} {language === 'en' ? 'Khalil Alkhawlani' : 'خليل الخولاني'}. {t.rights}
          </p>
          <p className="flex items-center gap-2">
            {t.madeWith}
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            {t.by} {language === 'en' ? 'Khalil Alkhawlani' : 'خليل الخولاني'}
          </p>
        </div>
      </div>
    </footer>
  );
}