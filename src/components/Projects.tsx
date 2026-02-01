import { motion } from 'motion/react';
import { Github, ExternalLink } from 'lucide-react';
import { Language } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectsProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Featured Projects',
    subtitle: 'Some of my recent work',
    viewCode: 'View Code',
    liveDemo: 'Live Demo',
    projects: [
      {
        title: 'Supermarket POS System',
        description: 'A comprehensive real-world POS system for supermarkets with offline-first architecture and full Arabic RTL support. Includes product management, sales operations, inventory tracking, and comprehensive reporting features.',
        image: 'https://images.unsplash.com/photo-1760432794122-fa000107a4bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBlcm1hcmtldCUyMGNhc2hpZXIlMjBwb3MlMjBzeXN0ZW18ZW58MXx8fHwxNzY5NTMwNTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['Flutter', 'Dart', 'SQLite', 'Arabic RTL'],
        github: 'https://github.com/khalilalkhwolani/supermarket_pos',
        demo: null
      },
      {
        title: 'Gold & Jewelry ERP System',
        description: 'A complete modern solution designed specifically for gold and jewelry traders. Provides comprehensive management for inventory, sales, purchases, and financial accounts with full support for different gold calibers and prices.',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwamV3ZWxyeSUyMHNob3AlMjBtYW5hZ2VtZW50fGVufDF8fHx8MTc2OTUzMDg5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['PHP', 'Laravel', 'API', 'JWT Authentication'],
        github: 'https://github.com/khalilalkhwolani/ERP-Gold-Project',
        demo: null
      },
      {
        title: 'Ultimate Clothing Store Ecosystem',
        description: 'Complete e-commerce solution for clothing stores with mobile app and web admin panel. Features include product catalog, shopping cart, payment integration, and order management.',
        image: 'https://images.unsplash.com/photo-1585144860106-998ca0f2922a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBjbG90aGluZyUyMHN0b3JlJTIwZWNvbW1lcmNlfGVufDF8fHx8MTc2OTUzMDg5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['Flutter', 'React', 'Laravel', 'Vite'],
        github: 'https://github.com/khalilalkhwolani/ultimate-clothing-store-ecosystem',
        demo: null
      },
      {
        title: 'Gold Price Prediction System',
        description: 'An advanced AI-powered system for predicting gold prices using cutting-edge machine learning techniques. Built with deep learning models to provide accurate and reliable price forecasts.',
        image: 'https://images.unsplash.com/photo-1651340927948-26826aaef4b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwcHJpY2UlMjBjaGFydCUyMHRyYWRpbmd8ZW58MXx8fHwxNzY5NTMwODk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['Python', 'AI', 'Deep Learning', 'Jupyter Notebook'],
        github: 'https://github.com/khalilalkhwolani/gold-price-prediction',
        demo: null
      },
      {
        title: 'SuperPro ERP System',
        description: 'A comprehensive ERP system currently in development. Designed for small and medium businesses with modules for inventory management, accounting, HR, and business analytics.',
        image: 'https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlcnAlMjBidXNpbmVzcyUyMHNvZnR3YXJlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc2OTUzMDg5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['React', 'Node.js', 'Laravel', 'PHP'],
        github: 'https://github.com/khalilalkhwolani/superpro',
        demo: null
      },
      {
        title: 'CDH1 Mutation Analysis',
        description: 'Advanced academic project for analyzing mutations in the CDH1 protein (E-cadherin) associated with hereditary gastric cancer. Multi-species analysis with AI-powered prediction models.',
        image: 'https://images.unsplash.com/photo-1557105573-ebe3a7d9bfb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkbmElMjBtdXRhdGlvbiUyMGJpb2xvZ3klMjByZXNlYXJjaHxlbnwxfHx8fDE3Njk1MzA4OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['Python', 'AI', 'Deep Learning', 'Bioinformatics'],
        github: 'https://github.com/khalilalkhwolani/cdh1-mutation-analysis',
        demo: null
      }
    ]
  },
  ar: {
    title: 'المشاريع المميزة',
    subtitle: 'بعض من أعمالي الأخيرة',
    viewCode: 'عرض الكود',
    liveDemo: 'معاينة حية',
    projects: [
      {
        title: 'نظام نقاط البيع للسوبر ماركت',
        description: 'نظام نقاط بيع شامل وواقعي للسوبر ماركت مع بنية تعمل بدون اتصال بالإنترنت ودعم كامل للغة العربية RTL. يتضمن إدارة المنتجات وعمليات المبيعات وتتبع المخزون وميزات تقارير شاملة.',
        image: 'https://images.unsplash.com/photo-1760432794122-fa000107a4bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBlcm1hcmtldCUyMGNhc2hpZXIlMjBwb3MlMjBzeXN0ZW18ZW58MXx8fHwxNzY5NTMwNTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['Flutter', 'Dart', 'SQLite', 'Arabic RTL'],
        github: 'https://github.com/khalilalkhwolani/supermarket_pos',
        demo: null
      },
      {
        title: 'نظام إدارة المجوهرات والذهب',
        description: 'حل متكامل وحديث مصمم خصيصاً لتجار الذهب والمجوهرات. يوفر إدارة شاملة للمخزون، المبيعات، المشتريات، والحسابات المالية مع دعم كامل للعيارات المختلفة وأسعار الذهب.',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwamV3ZWxyeSUyMHNob3AlMjBtYW5hZ2VtZW50fGVufDF8fHx8MTc2OTUzMDg5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['PHP', 'Laravel', 'API', 'JWT Authentication'],
        github: 'https://github.com/khalilalkhwolani/ERP-Gold-Project',
        demo: null
      },
      {
        title: 'نظام متجر الملابس المتكامل',
        description: 'حل تجارة إلكترونية متكامل لمتاجر الملابس مع تطبيق موبايل ولوحة تحكم ويب. يتضمن كتالوج منتجات وسلة تسوق وتكامل الدفع وإدارة الطلبات.',
        image: 'https://images.unsplash.com/photo-1585144860106-998ca0f2922a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBjbG90aGluZyUyMHN0b3JlJTIwZWNvbW1lcmNlfGVufDF8fHx8MTc2OTUzMDg5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['Flutter', 'React', 'Laravel', 'Vite'],
        github: 'https://github.com/khalilalkhwolani/ultimate-clothing-store-ecosystem',
        demo: null
      },
      {
        title: 'نظام التنبؤ بأسعار الذهب',
        description: 'نظام متقدم مدعوم بالذكاء الاصطناعي للتنبؤ بأسعار الذهب باستخدام تقنيات التعلم الآلي المتطورة. تم بناؤه باستخدام نماذج التعلم العميق لتوفير توقعات دقيقة وموثوقة للأسعار.',
        image: 'https://images.unsplash.com/photo-1651340927948-26826aaef4b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwcHJpY2UlMjBjaGFydCUyMHRyYWRpbmd8ZW58MXx8fHwxNzY5NTMwODk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['Python', 'AI', 'Deep Learning', 'Jupyter Notebook'],
        github: 'https://github.com/khalilalkhwolani/gold-price-prediction',
        demo: null
      },
      {
        title: 'نظام سوبر برو ERP',
        description: 'نظام تخطيط موارد مؤسسات شامل قيد التطوير حالياً. مصمم للشركات الصغيرة والمتوسطة مع وحدات لإدارة المخزون والمحاسبة والموارد البشرية وتحليلات الأعمال.',
        image: 'https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlcnAlMjBidXNpbmVzcyUyMHNvZnR3YXJlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc2OTUzMDg5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['React', 'Node.js', 'Laravel', 'PHP'],
        github: 'https://github.com/khalilalkhwolani/superpro',
        demo: null
      },
      {
        title: 'تحليل طفرات بروتين CDH1',
        description: 'مشروع أكاديمي متقدم لتحليل الطفرات في بروتين CDH1 (E-cadherin) المرتبط بسرطان المعدة الوراثي. تحليل متعدد الأنواع مع نماذج تنبؤ مدعومة بالذكاء الاصطناعي.',
        image: 'https://images.unsplash.com/photo-1557105573-ebe3a7d9bfb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkbmElMjBtdXRhdGlvbiUyMGJpb2xvZ3klMjByZXNlYXJjaHxlbnwxfHx8fDE3Njk1MzA4OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        tech: ['Python', 'AI', 'Deep Learning', 'Bioinformatics'],
        github: 'https://github.com/khalilalkhwolani/cdh1-mutation-analysis',
        demo: null
      }
    ]
  }
};

export function Projects({ language }: ProjectsProps) {
  const t = translations[language];

  return (
    <section id="projects" className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.title}</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">{t.subtitle}</p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    {t.viewCode}
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {t.liveDemo}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}