// Personal Data for Khalil Alkhawlani
export const personalData = {
  // Basic Information
  name: {
    en: "Khalil Alkhawlani",
    ar: "خليل الخولاني"
  },
  title: {
    en: "Software Developer & AI Enthusiast",
    ar: "مطور برمجيات ومتحمس للذكاء الاصطناعي"
  },
  location: {
    en: "Sana'a, Yemen",
    ar: "صنعاء، اليمن"
  },
  description: {
    en: "Full-stack developer specialized in building POS & ERP systems, AI-powered applications, and mobile solutions. Experienced in Flutter, Laravel, React, and Deep Learning. Passionate about solving real-world business problems and creating innovative solutions with cutting-edge technology.",
    ar: "مطور Full-Stack متخصص في بناء أنظمة POS و ERP، تطبيقات مدعومة بالذكاء الاصطناعي، وحلول الموبايل. لدي خبرة في Flutter و Laravel و React والتعلم العميق. شغوف بحل مشاكل الأعمال الواقعية وإنشاء حلول مبتكرة باستخدام أحدث التقنيات."
  },

  // Contact Information
  contact: {
    email: "alkholanycjad@gmail.com",
    phone: "+967 776 007 366",
    github: "https://github.com/khalilalkhwolani",
    linkedin: "https://www.linkedin.com/in/khalil-alkhawlani/"
  },

  // Statistics
  stats: {
    technologies: "10+",
    projectsDelivered: "6+",
    yearsExperience: "2+"
  },

  // Skills with levels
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
  },

  // Projects
  projects: [
    {
      id: 1,
      title: {
        en: 'Supermarket POS System',
        ar: 'نظام نقاط البيع للسوبر ماركت'
      },
      description: {
        en: 'A comprehensive real-world POS system for supermarkets with offline-first architecture and full Arabic RTL support. Includes product management, sales operations, inventory tracking, and comprehensive reporting features.',
        ar: 'نظام نقاط بيع شامل وواقعي للسوبر ماركت مع بنية تعمل بدون اتصال بالإنترنت ودعم كامل للغة العربية RTL. يتضمن إدارة المنتجات وعمليات المبيعات وتتبع المخزون وميزات تقارير شاملة.'
      },
      technologies: ['Flutter', 'Dart', 'SQLite', 'Arabic RTL'],
      github: 'https://github.com/khalilalkhwolani/supermarket_pos',
      image: 'https://images.unsplash.com/photo-1760432794122-fa000107a4bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBlcm1hcmtldCUyMGNhc2hpZXIlMjBwb3MlMjBzeXN0ZW18ZW58MXx8fHwxNzY5NTMwNTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 2,
      title: {
        en: 'Gold & Jewelry ERP System',
        ar: 'نظام إدارة المجوهرات والذهب'
      },
      description: {
        en: 'A complete modern solution designed specifically for gold and jewelry traders. Provides comprehensive management for inventory, sales, purchases, and financial accounts with full support for different gold calibers and prices.',
        ar: 'حل متكامل وحديث مصمم خصيصاً لتجار الذهب والمجوهرات. يوفر إدارة شاملة للمخزون، المبيعات، المشتريات، والحسابات المالية مع دعم كامل للعيارات المختلفة وأسعار الذهب.'
      },
      technologies: ['PHP', 'Laravel', 'API', 'JWT Authentication'],
      github: 'https://github.com/khalilalkhwolani/ERP-Gold-Project',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwamV3ZWxyeSUyMHNob3AlMjBtYW5hZ2VtZW50fGVufDF8fHx8MTc2OTUzMDg5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 3,
      title: {
        en: 'Ultimate Clothing Store Ecosystem',
        ar: 'نظام متجر الملابس المتكامل'
      },
      description: {
        en: 'Complete e-commerce solution for clothing stores with mobile app and web admin panel. Features include product catalog, shopping cart, payment integration, and order management.',
        ar: 'حل تجارة إلكترونية متكامل لمتاجر الملابس مع تطبيق موبايل ولوحة تحكم ويب. يتضمن كتالوج منتجات وسلة تسوق وتكامل الدفع وإدارة الطلبات.'
      },
      technologies: ['Flutter', 'React', 'Laravel', 'Vite'],
      github: 'https://github.com/khalilalkhwolani/ultimate-clothing-store-ecosystem',
      image: 'https://images.unsplash.com/photo-1585144860106-998ca0f2922a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBjbG90aGluZyUyMHN0b3JlJTIwZWNvbW1lcmNlfGVufDF8fHx8MTc2OTUzMDg5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 4,
      title: {
        en: 'Gold Price Prediction System',
        ar: 'نظام التنبؤ بأسعار الذهب'
      },
      description: {
        en: 'An advanced AI-powered system for predicting gold prices using cutting-edge machine learning techniques. Built with deep learning models to provide accurate and reliable price forecasts.',
        ar: 'نظام متقدم مدعوم بالذكاء الاصطناعي للتنبؤ بأسعار الذهب باستخدام تقنيات التعلم الآلي المتطورة. تم بناؤه باستخدام نماذج التعلم العميق لتوفير توقعات دقيقة وموثوقة للأسعار.'
      },
      technologies: ['Python', 'AI', 'Deep Learning', 'Jupyter Notebook'],
      github: 'https://github.com/khalilalkhwolani/gold-price-prediction',
      image: 'https://images.unsplash.com/photo-1651340927948-26826aaef4b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwcHJpY2UlMjBjaGFydCUyMHRyYWRpbmd8ZW58MXx8fHwxNzY5NTMwODk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 5,
      title: {
        en: 'SuperPro ERP System',
        ar: 'نظام سوبر برو ERP'
      },
      description: {
        en: 'A comprehensive ERP system currently in development. Designed for small and medium businesses with modules for inventory management, accounting, HR, and business analytics.',
        ar: 'نظام تخطيط موارد مؤسسات شامل قيد التطوير حالياً. مصمم للشركات الصغيرة والمتوسطة مع وحدات لإدارة المخزون والمحاسبة والموارد البشرية وتحليلات الأعمال.'
      },
      technologies: ['React', 'Node.js', 'Laravel', 'PHP'],
      github: 'https://github.com/khalilalkhwolani/superpro',
      image: 'https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlcnAlMjBidXNpbmVzcyUyMHNvZnR3YXJlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc2OTUzMDg5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 6,
      title: {
        en: 'CDH1 Mutation Analysis',
        ar: 'تحليل طفرات بروتين CDH1'
      },
      description: {
        en: 'Advanced academic project for analyzing mutations in the CDH1 protein (E-cadherin) associated with hereditary gastric cancer. Multi-species analysis with AI-powered prediction models.',
        ar: 'مشروع أكاديمي متقدم لتحليل الطفرات في بروتين CDH1 (E-cadherin) المرتبط بسرطان المعدة الوراثي. تحليل متعدد الأنواع مع نماذج تنبؤ مدعومة بالذكاء الاصطناعي.'
      },
      technologies: ['Python', 'AI', 'Deep Learning', 'Bioinformatics'],
      github: 'https://github.com/khalilalkhwolani/cdh1-mutation-analysis',
      image: 'https://images.unsplash.com/photo-1557105573-ebe3a7d9bfb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkbmElMjBtdXRhdGlvbiUyMGJpb2xvZ3klMjByZXNlYXJjaHxlbnwxfHx8fDE3Njk1MzA4OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ],

  // Experience
  experience: [
    {
      title: {
        en: 'Senior Full-Stack Developer (Freelance)',
        ar: 'مطور تطبيقات كاملة النسق أول (عمل حر)'
      },
      company: {
        en: 'Self-Employed',
        ar: 'عمل مستقل'
      },
      period: '2022 - Present',
      description: {
        en: 'Developing custom POS and ERP systems for local businesses. Building mobile apps with Flutter and web applications with React and Laravel.',
        ar: 'تطوير أنظمة نقاط البيع وتخطيط موارد المؤسسات المخصصة للشركات المحلية. بناء تطبيقات الهاتف المحمول باستخدام Flutter وتطبيقات الويب باستخدام React و Laravel.'
      },
      achievements: {
        en: [
          'Built 6+ production-ready applications',
          'Implemented offline-first architecture',
          'Achieved 95% RTL support across all projects',
          'Specialized in POS & ERP systems for local market',
          'Integrated AI-powered features in business applications'
        ],
        ar: [
          'بناء أكثر من 6 تطبيقات جاهزة للإنتاج',
          'تنفيذ بنية تعمل بدون اتصال بالإنترنت',
          'تحقيق دعم 95٪ لـ RTL في جميع المشاريع',
          'التخصص في أنظمة نقاط البيع وتخطيط موارد المؤسسات للسوق المحلي',
          'دمج ميزات مدعومة بالذكاء الاصطناعي في تطبيقات الأعمال'
        ]
      }
    },
    {
      title: {
        en: 'Software Developer (Various Projects)',
        ar: 'مطور برمجيات (مشاريع متنوعة)'
      },
      company: {
        en: 'Remote',
        ar: 'عمل عن بُعد'
      },
      period: '2021 - 2022',
      description: {
        en: 'Worked on diverse projects including e-commerce platforms, inventory management systems, and AI-powered applications.',
        ar: 'العمل على مشاريع متنوعة تشمل منصات التجارة الإلكترونية وأنظمة إدارة المخزون والتطبيقات المدعومة بالذكاء الاصطناعي.'
      },
      achievements: {
        en: [
          'Delivered 10+ client projects',
          'Specialized in Arabic RTL interfaces',
          'Integrated payment gateways',
          'Built responsive web applications',
          'Developed mobile-first solutions'
        ],
        ar: [
          'تسليم أكثر من 10 مشاريع للعملاء',
          'التخصص في واجهات RTL العربية',
          'دمج بوابات الدفع',
          'بناء تطبيقات ويب متجاوبة',
          'تطوير حلول تركز على الهاتف المحمول أولاً'
        ]
      }
    }
  ],

  // Education
  education: [
    {
      degree: {
        en: 'Bachelor in Computer Science',
        ar: 'بكالوريوس علوم الحاسوب'
      },
      institution: {
        en: 'Sana\'a University',
        ar: 'جامعة صنعاء'
      },
      period: '2019 - 2023',
      description: {
        en: 'Focused on software engineering, AI, and bioinformatics. Graduated with honors.',
        ar: 'التركيز على هندسة البرمجيات والذكاء الاصطناعي والمعلوماتية الحيوية. تخرج بمرتبة الشرف.'
      },
      gpa: '3.8/4.0'
    }
  ]
};

export default personalData;