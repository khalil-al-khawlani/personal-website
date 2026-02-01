import { motion } from 'motion/react';
import { Code2, Server, Database, Wrench } from 'lucide-react';
import { Language } from '../App';

interface SkillsProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Skills & Technologies',
    subtitle: 'Technologies I work with',
    categories: {
      frontend: 'Frontend Development',
      backend: 'Backend Development',
      mobile: 'Mobile Development',
      ai: 'AI & Machine Learning',
      tools: 'Tools & DevOps'
    },
    skills: {
      frontend: [
        { name: 'React', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Next.js', level: 80 },
        { name: 'Vite', level: 90 },
      ],
      backend: [
        { name: 'Laravel', level: 90 },
        { name: 'PHP', level: 88 },
        { name: 'Node.js', level: 80 },
        { name: 'API Development', level: 92 },
        { name: 'JWT Authentication', level: 85 },
      ],
      mobile: [
        { name: 'Flutter', level: 95 },
        { name: 'Dart', level: 92 },
        { name: 'SQLite', level: 88 },
        { name: 'Mobile UI/UX', level: 90 },
        { name: 'RTL Support', level: 95 },
      ],
      ai: [
        { name: 'Python', level: 85 },
        { name: 'Deep Learning', level: 80 },
        { name: 'TensorFlow', level: 75 },
        { name: 'Jupyter Notebook', level: 88 },
        { name: 'Data Analysis', level: 82 },
      ],
      tools: [
        { name: 'Git & GitHub', level: 92 },
        { name: 'VS Code', level: 95 },
        { name: 'Figma', level: 95 },
        { name: 'Postman', level: 90 },
        { name: 'Docker', level: 75 },
      ]
    }
  },
  ar: {
    title: 'المهارات والتقنيات',
    subtitle: 'التقنيات التي أعمل بها',
    categories: {
      frontend: 'الواجهات الأمامية',
      backend: 'البرمجة الخلفية',
      mobile: 'تطبيقات الموبايل',
      ai: 'الذكاء الاصطناعي',
      tools: 'الأدوات والتطوير'
    },
    skills: {
      frontend: [
        { name: 'React', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Next.js', level: 80 },
        { name: 'Vite', level: 90 },
      ],
      backend: [
        { name: 'Laravel', level: 90 },
        { name: 'PHP', level: 88 },
        { name: 'Node.js', level: 80 },
        { name: 'API Development', level: 92 },
        { name: 'JWT Authentication', level: 85 },
      ],
      mobile: [
        { name: 'Flutter', level: 95 },
        { name: 'Dart', level: 92 },
        { name: 'SQLite', level: 88 },
        { name: 'Mobile UI/UX', level: 90 },
        { name: 'RTL Support', level: 95 },
      ],
      ai: [
        { name: 'Python', level: 85 },
        { name: 'Deep Learning', level: 80 },
        { name: 'TensorFlow', level: 75 },
        { name: 'Jupyter Notebook', level: 88 },
        { name: 'Data Analysis', level: 82 },
      ],
      tools: [
        { name: 'Git & GitHub', level: 92 },
        { name: 'VS Code', level: 95 },
        { name: 'Figma', level: 95 },
        { name: 'Postman', level: 90 },
        { name: 'Docker', level: 75 },
      ]
    }
  }
};

export function Skills({ language }: SkillsProps) {
  const t = translations[language];

  const skillCategories = [
    { 
      key: 'frontend', 
      icon: Code2, 
      title: t.categories.frontend,
      color: 'blue'
    },
    { 
      key: 'backend', 
      icon: Server, 
      title: t.categories.backend,
      color: 'green'
    },
    { 
      key: 'mobile', 
      icon: Database, 
      title: t.categories.mobile,
      color: 'purple'
    },
    { 
      key: 'ai', 
      icon: Wrench, 
      title: t.categories.ai,
      color: 'orange'
    },
    { 
      key: 'tools', 
      icon: Wrench, 
      title: t.categories.tools,
      color: 'red'
    },
  ];

  const colorClasses = {
    blue: 'bg-blue-600 dark:bg-blue-500',
    green: 'bg-green-600 dark:bg-green-500',
    purple: 'bg-purple-600 dark:bg-purple-500',
    orange: 'bg-orange-600 dark:bg-orange-500',
    red: 'bg-red-600 dark:bg-red-500',
  };

  const iconColorClasses = {
    blue: 'text-blue-600 dark:text-blue-400',
    green: 'text-green-600 dark:text-green-400',
    purple: 'text-purple-600 dark:text-purple-400',
    orange: 'text-orange-600 dark:text-orange-400',
    red: 'text-red-600 dark:text-red-400',
  };

  return (
    <section id="skills" className="py-20 px-6 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.title}</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">{t.subtitle}</p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 space-y-6"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg bg-white dark:bg-gray-800 ${iconColorClasses[category.color as keyof typeof iconColorClasses]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {t.skills[category.key as keyof typeof t.skills].map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                          viewport={{ once: true }}
                          className={`h-full ${colorClasses[category.color as keyof typeof colorClasses]} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}