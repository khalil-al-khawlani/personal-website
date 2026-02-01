import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Language } from '../App';

interface BlogProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Latest Articles',
    subtitle: 'Thoughts on software development and technology',
    readMore: 'Read More',
    minRead: 'min read',
    posts: [
      {
        title: 'Building Offline-First POS Systems with Flutter',
        excerpt: 'Learn how to build POS systems that work seamlessly without internet connection using SQLite and Flutter local storage strategies.',
        date: 'January 20, 2026',
        readTime: 10,
        category: 'Flutter',
        slug: 'building-offline-pos-flutter'
      },
      {
        title: 'Arabic RTL Support in Flutter Apps',
        excerpt: 'Complete guide to implementing proper right-to-left text direction and localization for Arabic language in Flutter applications.',
        date: 'January 12, 2026',
        readTime: 8,
        category: 'Flutter',
        slug: 'arabic-rtl-flutter'
      },
      {
        title: 'Real-World Business Problems: A Developer\'s Guide',
        excerpt: 'How to identify and solve actual business challenges through software development, focusing on practical solutions over complex tech.',
        date: 'January 5, 2026',
        readTime: 12,
        category: 'Business',
        slug: 'real-world-business-problems'
      },
      {
        title: 'ERP Systems for Small Businesses',
        excerpt: 'Understanding ERP fundamentals and how to build custom solutions tailored for small and medium enterprises in emerging markets.',
        date: 'December 28, 2025',
        readTime: 15,
        category: 'ERP',
        slug: 'erp-for-small-businesses'
      }
    ]
  },
  ar: {
    title: 'أحدث المقالات',
    subtitle: 'أفكار حول تطوير البرمجيات والتكنولوجيا',
    readMore: 'اقرأ المزيد',
    minRead: 'دقيقة قراءة',
    posts: [
      {
        title: 'بناء أنظمة POS تعمل بدون اتصال بالإنترنت باستخدام Flutter',
        excerpt: 'تعلم كيفية بناء أنظمة نقاط البيع التي تعمل بسلاسة بدون اتصال بالإنترنت باستخدام SQLite واستراتيجيات التخزين المحلي في Flutter.',
        date: '20 يناير 2026',
        readTime: 10,
        category: 'Flutter',
        slug: 'building-offline-pos-flutter'
      },
      {
        title: 'دعم RTL العربية في تطبيقات Flutter',
        excerpt: 'دليل كامل لتنفيذ اتجاه النص من اليمين إلى اليسار والترجمة الصحيحة للغة العربية في تطبيقات Flutter.',
        date: '12 يناير 2026',
        readTime: 8,
        category: 'Flutter',
        slug: 'arabic-rtl-flutter'
      },
      {
        title: 'مشاكل الأعمال الواقعية: دليل المطور',
        excerpt: 'كيفية تحديد وحل تحديات الأعمال الفعلية من خلال تطوير البرمجيات، مع التركيز على الحلول العملية بدلاً من التقنيات المعقدة.',
        date: '5 يناير 2026',
        readTime: 12,
        category: 'أعمال',
        slug: 'real-world-business-problems'
      },
      {
        title: 'أنظمة ERP للشركات الصغيرة',
        excerpt: 'فهم أساسيات ERP وكيفية بناء حلول مخصصة مصممة للمؤسسات الصغيرة والمتوسطة في الأسواق الناشئة.',
        date: '28 ديسمبر 2025',
        readTime: 15,
        category: 'ERP',
        slug: 'erp-for-small-businesses'
      }
    ]
  }
};

export function Blog({ language }: BlogProps) {
  const t = translations[language];

  const categoryColors: Record<string, string> = {
    Flutter: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    Business: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    ERP: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
  };

  return (
    <section id="blog" className="py-20 px-6 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.title}</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">{t.subtitle}</p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {t.posts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-gray-50 dark:bg-gray-900 rounded-xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Category Badge */}
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${categoryColors[post.category]}`}>
                  {post.category}
                </span>
              </div>

              {/* Post Title */}
              <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {post.title}
              </h3>

              {/* Post Excerpt */}
              <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                {post.excerpt}
              </p>

              {/* Post Meta */}
              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500 mb-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime} {t.minRead}</span>
                  </div>
                </div>
              </div>

              {/* Read More Link */}
              <button className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium group-hover:gap-3 transition-all">
                {t.readMore}
                <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}