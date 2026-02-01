import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Download } from 'lucide-react';
import { Language } from '../App';

interface ResumeProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Resume',
    subtitle: 'My professional journey',
    downloadCV: 'Download Full CV',
    experience: 'Experience',
    education: 'Education',
    experiences: [
      {
        title: 'Senior Full-Stack Developer (Freelance)',
        company: 'Self-Employed',
        period: '2022 - Present',
        description: 'Developing custom POS and ERP systems for local businesses. Building mobile apps with Flutter and web applications with React and Laravel.',
        achievements: [
          'Built 6+ production-ready applications',
          'Implemented offline-first architecture',
          'Achieved 95% RTL support across all projects',
          'Specialized in POS & ERP systems for local market',
          'Integrated AI-powered features in business applications'
        ]
      },
      {
        title: 'Software Developer (Various Projects)',
        company: 'Remote',
        period: '2021 - 2022',
        description: 'Worked on diverse projects including e-commerce platforms, inventory management systems, and AI-powered applications.',
        achievements: [
          'Delivered 10+ client projects',
          'Specialized in Arabic RTL interfaces',
          'Integrated payment gateways',
          'Built responsive web applications',
          'Developed mobile-first solutions'
        ]
      }
    ],
    educations: [
      {
        degree: 'Bachelor in Computer Science',
        institution: 'Sana\'a University',
        period: '2019 - 2023',
        description: 'Focused on software engineering, AI, and bioinformatics. Graduated with honors.',
        gpa: '3.8/4.0'
      }
    ]
  },
  ar: {
    title: 'السيرة الذاتية',
    subtitle: 'رحلتي المهنية',
    downloadCV: 'تحميل السيرة الذاتية الكاملة',
    experience: 'الخبرة',
    education: 'التعليم',
    experiences: [
      {
        title: 'مطور تطبيقات كاملة النسق أول (عمل حر)',
        company: 'عمل مستقل',
        period: '2022 - الحاضر',
        description: 'تطوير أنظمة نقاط البيع وتخطيط موارد المؤسسات المخصصة للشركات المحلية. بناء تطبيقات الهاتف المحمول باستخدام Flutter وتطبيقات الويب باستخدام React و Laravel.',
        achievements: [
          'بناء أكثر من 6 تطبيقات جاهزة للإنتاج',
          'تنفيذ بنية تعمل بدون اتصال بالإنترنت',
          'تحقيق دعم 95٪ لـ RTL في جميع المشاريع',
          'التخصص في أنظمة نقاط البيع وتخطيط موارد المؤسسات للسوق المحلي',
          'دمج ميزات مدعومة بالذكاء الاصطناعي في تطبيقات الأعمال'
        ]
      },
      {
        title: 'مطور برمجيات (مشاريع متنوعة)',
        company: 'عمل عن بُعد',
        period: '2021 - 2022',
        description: 'العمل على مشاريع متنوعة تشمل منصات التجارة الإلكترونية وأنظمة إدارة المخزون والتطبيقات المدعومة بالذكاء الاصطناعي.',
        achievements: [
          'تسليم أكثر من 10 مشاريع للعملاء',
          'التخصص في واجهات RTL العربية',
          'دمج بوابات الدفع',
          'بناء تطبيقات ويب متجاوبة',
          'تطوير حلول تركز على الهاتف المحمول أولاً'
        ]
      }
    ],
    educations: [
      {
        degree: 'بكالوريوس علوم الحاسوب',
        institution: 'جامعة صنعاء',
        period: '2019 - 2023',
        description: 'التركيز على هندسة البرمجيات والذكاء الاصطناعي والمعلوماتية الحيوية. تخرج بمرتبة الشرف.',
        gpa: '3.8/4.0'
      }
    ]
  }
};

export function Resume({ language }: ResumeProps) {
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

  return (
    <section id="resume" className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.title}</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">{t.subtitle}</p>
          <button
            onClick={handleDownloadCV}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-lg hover:shadow-xl"
          >
            <Download className="w-5 h-5" />
            {t.downloadCV}
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Section */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold">{t.experience}</h3>
            </div>

            <div className="space-y-6">
              {t.experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative p-6 bg-white dark:bg-gray-800 rounded-xl border-l-4 border-blue-600 dark:border-blue-400"
                >
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-lg font-semibold">{exp.title}</h4>
                      <p className="text-blue-600 dark:text-blue-400">{exp.company}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{exp.period}</p>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{exp.description}</p>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                          <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold">{t.education}</h3>
            </div>

            <div className="space-y-6">
              {t.educations.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: language === 'ar' ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative p-6 bg-white dark:bg-gray-800 rounded-xl border-l-4 border-purple-600 dark:border-purple-400"
                >
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-lg font-semibold">{edu.degree}</h4>
                      <p className="text-purple-600 dark:text-purple-400">{edu.institution}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{edu.period}</p>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{edu.description}</p>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      GPA: {edu.gpa}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}