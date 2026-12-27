export const locales = ['en', 'fr', 'ar'] as const;

export type Locale = (typeof locales)[number];
export type Direction = 'ltr' | 'rtl';

export const localeMeta: Record<Locale, { label: string; short: string; dir: Direction; ogLocale: string }> = {
  en: { label: 'English', short: 'EN', dir: 'ltr', ogLocale: 'en_US' },
  fr: { label: 'Français', short: 'FR', dir: 'ltr', ogLocale: 'fr_FR' },
  ar: { label: 'العربية', short: 'AR', dir: 'rtl', ogLocale: 'ar_DZ' },
};

export const localePaths: Record<Locale, string> = {
  en: '/',
  fr: '/fr/',
  ar: '/ar/',
};

export interface Translation {
  meta: {
    title: string;
    description: string;
  };
  common: {
    skip: string;
    homeAria: string;
    langAria: string;
    menu: string;
    close: string;
    themeLight: string;
    themeDark: string;
  };
  nav: {
    primaryAria: string;
    items: { key: string; label: string }[];
  };
  hero: {
    title: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  work: {
    title: string;
    quest: {
      status: string;
      meta: string;
      deck: string;
      text: string;
      modules: { title: string; text: string }[];
      calloutText: string;
      calloutCta: string;
      issueTitle: string;
    };
    side: {
      title: string;
      body: string;
      sourceCta: string;
    };
  };
  laws: {
    title: string;
    items: string[];
  };
  about: {
    title: string;
    body: string;
    kitTitle: string;
    kit: string[];
  };
  contact: {
    title: string;
    lead: string;
    issueCta: string;
    link: string;
  };
  footer: {
    line: string;
    contents: string;
    elsewhere: string;
    github: string;
    source: string;
    issue: string;
    baseMotto: string;
    backToTop: string;
  };
}

const en: Translation = {
  meta: {
    title: 'dekukoda41 | System administrator and Frappe developer',
    description:
      'System administrator in Algeria. Linux servers, and Frappe and ERPNext applications for construction and public works.',
  },
  common: {
    skip: 'Skip to content',
    homeAria: 'dekukoda41 — home',
    langAria: 'Language',
    menu: 'Menu',
    close: 'Close',
    themeLight: 'Switch to light theme',
    themeDark: 'Switch to dark theme',
  },
  nav: {
    primaryAria: 'Primary',
    items: [
      { key: 'work', label: 'Work' },
      { key: 'laws', label: 'How I work' },
      { key: 'about', label: 'About' },
      { key: 'contact', label: 'Contact' },
    ],
  },
  hero: {
    title: 'System administrator and Frappe developer',
    lead: 'I manage Linux servers and develop Frappe and ERPNext applications for Algerian businesses.',
    ctaPrimary: 'View my work',
    ctaSecondary: 'Contact me',
  },
  work: {
    title: 'Current project',
    quest: {
      status: 'In development',
      meta: 'Frappe v16',
      deck: 'ERPNext and Frappe HR, adapted to construction and public works in Algeria.',
      text:
        'Quest adds what companies in the sector need on top of standard records, workflows and permissions, without modifying core code. Every change is kept in Git.',
      modules: [
        {
          title: 'Company setup',
          text: 'Algerian legal details on the standard Company record.',
        },
        {
          title: 'Job titles',
          text: 'More than 200 job titles in French, added to the Designation list in Frappe HR.',
        },
        {
          title: 'Fleet management',
          text: 'Vehicles, drivers, maintenance plans, breakdowns and inspections, with reports that respect user permissions.',
        },
      ],
      calloutText: 'The source code is not yet public. A demonstration is available on request.',
      calloutCta: 'Request a demonstration',
      issueTitle: 'Quest demonstration request',
    },
    side: {
      title: 'This website',
      body: 'A static site built with Astro, without trackers or cookies.',
      sourceCta: 'View the source code',
    },
  },
  laws: {
    title: 'How I work',
    items: [
      'A backup counts only after a successful restore.',
      'Configuration and customizations are kept in Git.',
      'Release notes are read before every update.',
      'Standard features come first. Core code stays unmodified.',
    ],
  },
  about: {
    title: 'About',
    body:
      'I am a system administrator in Algeria. My daily work covers deployments, backups, systemd services and server maintenance. On Frappe and ERPNext, I build custom applications, DocTypes, workflows, reports and permissions.',
    kitTitle: 'Tools',
    kit: ['Python', 'Frappe / ERPNext', 'Frappe HR', 'JavaScript', 'Bash', 'systemd', 'Linux', 'Git'],
  },
  contact: {
    title: 'Contact',
    lead: 'For server administration, Frappe or ERPNext work, or a look at Quest, open an issue.',
    issueCta: 'Open an issue',
    link: 'GitHub',
  },
  footer: {
    line: 'System administrator and Frappe developer, Algeria.',
    contents: 'Sections',
    elsewhere: 'Links',
    github: 'GitHub',
    source: 'Website source',
    issue: 'Open an issue',
    baseMotto: 'No trackers or cookies.',
    backToTop: 'Back to top',
  },
};

const fr: Translation = {
  meta: {
    title: 'dekukoda41 | Administrateur système et développeur Frappe',
    description:
      'Administrateur système en Algérie. Serveurs Linux et applications Frappe et ERPNext pour le bâtiment et les travaux publics.',
  },
  common: {
    skip: 'Aller au contenu',
    homeAria: 'dekukoda41 — accueil',
    langAria: 'Langue',
    menu: 'Menu',
    close: 'Fermer',
    themeLight: 'Passer au thème clair',
    themeDark: 'Passer au thème sombre',
  },
  nav: {
    primaryAria: 'Navigation principale',
    items: [
      { key: 'work', label: 'Projets' },
      { key: 'laws', label: 'Méthode' },
      { key: 'about', label: 'À propos' },
      { key: 'contact', label: 'Contact' },
    ],
  },
  hero: {
    title: 'Administrateur système et développeur Frappe',
    lead: 'J’administre des serveurs Linux et je développe des applications Frappe et ERPNext pour des entreprises algériennes.',
    ctaPrimary: 'Voir mes travaux',
    ctaSecondary: 'Me contacter',
  },
  work: {
    title: 'Projet en cours',
    quest: {
      status: 'En développement',
      meta: 'Frappe v16',
      deck: 'ERPNext et Frappe HR, adaptés au bâtiment et aux travaux publics en Algérie.',
      text:
        'Quest ajoute ce dont les entreprises du secteur ont besoin, à partir des fiches, des flux et des droits standard, sans modifier le code du cœur. Chaque modification est conservée dans Git.',
      modules: [
        {
          title: 'Société',
          text: 'Les mentions légales algériennes sur la fiche Société standard.',
        },
        {
          title: 'Intitulés de postes',
          text: 'Plus de 200 intitulés en français, ajoutés à la liste Designation de Frappe HR.',
        },
        {
          title: 'Gestion du parc',
          text: 'Véhicules, conducteurs, plans d’entretien, pannes et contrôles, avec des rapports qui respectent les droits des utilisateurs.',
        },
      ],
      calloutText: 'Le code source n’est pas encore public. Une démonstration est possible sur demande.',
      calloutCta: 'Demander une démonstration',
      issueTitle: 'Demande de démonstration de Quest',
    },
    side: {
      title: 'Ce site',
      body: 'Un site statique construit avec Astro, sans traceurs ni cookies.',
      sourceCta: 'Voir le code source',
    },
  },
  laws: {
    title: 'Méthode de travail',
    items: [
      'Une sauvegarde ne compte qu’après une restauration réussie.',
      'La configuration et les personnalisations sont conservées dans Git.',
      'Les notes de version sont lues avant chaque mise à jour.',
      'Le standard passe en premier. Le code du cœur reste inchangé.',
    ],
  },
  about: {
    title: 'À propos',
    body:
      'Je suis administrateur système en Algérie. Mon travail quotidien couvre les déploiements, les sauvegardes, les services systemd et la maintenance des serveurs. Sur Frappe et ERPNext, je crée des applications sur mesure, des DocTypes, des flux de travail, des rapports et des droits d’accès.',
    kitTitle: 'Outils',
    kit: ['Python', 'Frappe / ERPNext', 'Frappe HR', 'JavaScript', 'Bash', 'systemd', 'Linux', 'Git'],
  },
  contact: {
    title: 'Contact',
    lead: 'Pour l’administration de serveurs, un développement Frappe ou ERPNext, ou pour découvrir Quest, ouvrez un ticket.',
    issueCta: 'Ouvrir un ticket',
    link: 'GitHub',
  },
  footer: {
    line: 'Administrateur système et développeur Frappe, Algérie.',
    contents: 'Sommaire',
    elsewhere: 'Liens',
    github: 'GitHub',
    source: 'Code du site',
    issue: 'Ouvrir un ticket',
    baseMotto: 'Aucun traceur ni cookie.',
    backToTop: 'Haut de page',
  },
};

const ar: Translation = {
  meta: {
    title: 'dekukoda41 | مسؤول أنظمة ومطوّر Frappe',
    description:
      'مسؤول أنظمة في الجزائر. خوادم Linux، وتطبيقات Frappe وERPNext لقطاعي البناء والأشغال العمومية.',
  },
  common: {
    skip: 'تخطَّ إلى المحتوى',
    homeAria: 'dekukoda41 — الصفحة الرئيسية',
    langAria: 'اللغة',
    menu: 'القائمة',
    close: 'إغلاق',
    themeLight: 'التبديل إلى المظهر الفاتح',
    themeDark: 'التبديل إلى المظهر الداكن',
  },
  nav: {
    primaryAria: 'التنقّل الرئيسي',
    items: [
      { key: 'work', label: 'الأعمال' },
      { key: 'laws', label: 'أسلوب العمل' },
      { key: 'about', label: 'نبذة' },
      { key: 'contact', label: 'التواصل' },
    ],
  },
  hero: {
    title: 'مسؤول أنظمة ومطوّر Frappe',
    lead: 'أدير خوادم Linux، وأطوّر تطبيقات Frappe وERPNext لمؤسسات جزائرية.',
    ctaPrimary: 'عرض أعمالي',
    ctaSecondary: 'تواصل معي',
  },
  work: {
    title: 'المشروع الحالي',
    quest: {
      status: 'قيد التطوير',
      meta: 'Frappe v16',
      deck: 'ERPNext وFrappe HR، مكيَّفان لقطاع البناء والأشغال العمومية في الجزائر.',
      text:
        'يضيف Quest ما تحتاج إليه مؤسسات القطاع فوق السجلات ومسارات العمل والصلاحيات القياسية، دون تعديل الشيفرة الأساسية. وكل تغيير محفوظ في Git.',
      modules: [
        {
          title: 'إعداد المؤسسة',
          text: 'البيانات القانونية الجزائرية في سجل Company القياسي.',
        },
        {
          title: 'المسمّيات الوظيفية',
          text: 'أكثر من 200 مسمّى وظيفي بالفرنسية، مضافة إلى قائمة Designation في Frappe HR.',
        },
        {
          title: 'إدارة الأسطول',
          text: 'المركبات والسائقون وخطط الصيانة والأعطال والفحوص، مع تقارير تراعي صلاحيات المستخدمين.',
        },
      ],
      calloutText: 'الشيفرة المصدرية غير منشورة بعد. يمكن طلب عرض توضيحي.',
      calloutCta: 'اطلب عرضًا توضيحيًا',
      issueTitle: 'طلب عرض توضيحي لمشروع Quest',
    },
    side: {
      title: 'هذا الموقع',
      body: 'موقع ثابت مبني باستخدام Astro، دون أدوات تتبّع أو ملفات تعريف ارتباط.',
      sourceCta: 'عرض الشيفرة المصدرية',
    },
  },
  laws: {
    title: 'أسلوب العمل',
    items: [
      'لا تُعتمد النسخة الاحتياطية قبل نجاح استعادتها.',
      'تُحفظ الإعدادات والتخصيصات في Git.',
      'تُقرأ ملاحظات الإصدار قبل كل تحديث.',
      'الأولوية للوظائف القياسية، وتبقى الشيفرة الأساسية دون تعديل.',
    ],
  },
  about: {
    title: 'نبذة',
    body:
      'أنا مسؤول أنظمة في الجزائر. يشمل عملي اليومي النشر، والنسخ الاحتياطي، وخدمات systemd، وصيانة الخوادم. وأنشئ على Frappe وERPNext تطبيقات مخصّصة، وأنواع مستندات (DocTypes)، ومسارات عمل، وتقارير، وصلاحيات.',
    kitTitle: 'الأدوات',
    kit: ['Python', 'Frappe / ERPNext', 'Frappe HR', 'JavaScript', 'Bash', 'systemd', 'Linux', 'Git'],
  },
  contact: {
    title: 'التواصل',
    lead: 'لإدارة الخوادم، أو أعمال Frappe وERPNext، أو للاطلاع على Quest، افتح تذكرة.',
    issueCta: 'افتح تذكرة',
    link: 'GitHub',
  },
  footer: {
    line: 'مسؤول أنظمة ومطوّر Frappe، الجزائر.',
    contents: 'أقسام الموقع',
    elsewhere: 'روابط',
    github: 'GitHub',
    source: 'شيفرة الموقع',
    issue: 'افتح تذكرة',
    baseMotto: 'دون أدوات تتبّع أو ملفات تعريف ارتباط.',
    backToTop: 'العودة إلى الأعلى',
  },
};

export const translations: Record<Locale, Translation> = { en, fr, ar };

export function getTranslations(locale: Locale): Translation {
  return translations[locale];
}
