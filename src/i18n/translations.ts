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

export interface HeroLine {
  text: string;
  kind?: 'serif' | 'mark';
}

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
    kicker: string;
    titleSr: string;
    lines: HeroLine[];
    leadHtml: string;
    ctaPrimary: string;
    ctaSecondary: string;
    meta: string[];
    panel: {
      top: [string, string, string];
      speech: [string, string];
      caption: [string, string];
    };
    imageAlt: string;
  };
  obi: string[];
  work: {
    index: string;
    label: string;
    titleBefore: string;
    titleEm: string;
    intro: string;
    quest: {
      status: string;
      meta: string;
      deck: string;
      textHtml: string;
      modules: { number: string; title: string; text: string }[];
      tags: string[];
      calloutTitle: string;
      calloutText: string;
      calloutCta: string;
      emailSubject: string;
    };
    questArt: {
      top: [string, string];
      kicker: string;
      sub: string;
      bottom: [string, string];
    };
    side: {
      index: string;
      title: string;
      tag: string;
      body: string;
      specs: { label: string; value: string }[];
      tags: string[];
      sourceCta: string;
    };
  };
  laws: {
    index: string;
    label: string;
    titleBefore: string;
    titleEm: string;
    intro: string;
    items: { quoteHtml: string; note: string }[];
  };
  about: {
    index: string;
    label: string;
    titleBefore: string;
    titleEm: string;
    intro: string;
    lede: string;
    bodyHtml: string;
    practices: { label: string; title: string; text: string }[];
    kitTitle: string;
    kit: string[];
    dossier: {
      top: [string, string];
      photoCaption: string;
      photoAlt: string;
      subject: string;
      fields: { label: string; value: string }[];
      note: string;
    };
  };
  contact: {
    index: string;
    label: string;
    titleBefore: string;
    titleEm: string;
    titleAfter: string;
    lead: string;
    emailCta: string;
    link: string;
    fine: string;
  };
  footer: {
    line: string;
    colophon: string;
    contents: string;
    elsewhere: string;
    github: string;
    source: string;
    email: string;
    baseMotto: string;
    backToTop: string;
  };
}

const en: Translation = {
  meta: {
    title: 'dekukoda41 — Sysadmin in Algeria. I make servers boring.',
    description:
      'Sysadmin in Algeria. I keep Linux servers boring and build Frappe / ERPNext tools for local businesses — including Quest, an ERPNext + Frappe HR toolkit.',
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
      { key: 'laws', label: 'Laws' },
      { key: 'about', label: 'About' },
      { key: 'contact', label: 'Contact' },
    ],
  },
  hero: {
    kicker: 'Vol. 41 · Sysadmin / Frappe developer · Algeria',
    titleSr: 'I make servers boring. Frappe apps behave.',
    lines: [
      { text: 'I make servers' },
      { text: 'boring.', kind: 'serif' },
      { text: 'Frappe apps' },
      { text: 'behave', kind: 'mark' },
    ],
    leadHtml:
      'I’m <strong>dekukoda41</strong>, a sysadmin in Algeria. I keep Linux servers quiet, build small ERPNext tools for local businesses, and think <code>bench update</code> builds character.',
    ctaPrimary: 'Open the case file',
    ctaSecondary: 'Say salam',
    meta: ['Algeria · UTC+1', 'Cat-supervised', 'Boring by design'],
    panel: {
      top: ['File 01', 'The management', 'p. 41'],
      speech: ['I’m not yelling.', 'I’m alerting.'],
      caption: ['Fig. 01 — Cat in management', 'Est. 2022'],
    },
    imageAlt:
      'Halftone manga-style portrait of a cat in round glasses and a red patterned bow tie, both paws on a keyboard, mid-meow.',
  },
  obi: ['Linux servers', 'Frappe / ERPNext', 'Python', 'Bash', 'systemd', 'Git', 'Boring by design'],
  work: {
    index: '01',
    label: 'Selected work',
    titleBefore: 'Built to ',
    titleEm: 'stay put.',
    intro: 'One private build, one public site. Both began as small, irritating problems.',
    quest: {
      status: 'Private beta',
      meta: 'Frappe v16 · MIT licensed',
      deck:
        'ERPNext and Frappe HR tools for Algerian businesses — built on standard records, workflows, and permissions.',
      textHtml:
        'A modular app for Algerian businesses, focused on BTPH and public works. It runs alongside ERPNext and Frappe HR, leaves core untouched, and keeps every customization under version control — the kind that survives <code>bench update</code>.',
      modules: [
        {
          number: '01',
          title: 'Algerian company setup',
          text: 'Legal company details on the standard Company record — no parallel spreadsheets, no second master.',
        },
        {
          number: '02',
          title: 'Public-works HR catalogue',
          text: 'A curated catalogue of 200+ French BTPH job titles, imported into Frappe HR’s standard Designation master.',
        },
        {
          number: '03',
          title: 'Quest Fleet',
          text: 'Vehicles, drivers, maintenance plans, breakdowns, inspections, and permission-aware reports for public-works fleets.',
        },
      ],
      tags: ['Python', 'Frappe', 'ERPNext', 'Frappe HR', 'JavaScript'],
      calloutTitle: 'The source is private for now.',
      calloutText: 'Quest is in private development. If you’d like a walkthrough, send a note.',
      calloutCta: 'Request a walkthrough',
      emailSubject: 'Quest walkthrough',
    },
    questArt: {
      top: ['Case 01', 'Private build'],
      kicker: 'ERPNext × Frappe HR',
      sub: 'Tools for businesses that build.',
      bottom: ['BTPH / Fleet / Setup', 'MIT'],
    },
    side: {
      index: 'Case 02 · Public',
      title: 'This site.',
      tag: 'A small cover story.',
      body:
        'You’re reading it. A one-page site built with Astro, hand-written CSS, and just enough JavaScript. No analytics, no cookie banner, no newsletter pop-up.',
      specs: [
        { label: 'Build', value: 'Astro, static HTML' },
        { label: 'Scripts', value: 'Theme toggle + mobile menu' },
        { label: 'Trackers', value: 'None. Enjoy the silence.' },
      ],
      tags: ['Astro', 'TypeScript', 'Hand-written CSS'],
      sourceCta: 'Read the source',
    },
  },
  laws: {
    index: '02',
    label: 'Field notes',
    titleBefore: 'Laws of my ',
    titleEm: 'sysadmin life.',
    intro: 'Four rules I keep within arm’s reach. None of them are optional.',
    items: [
      {
        quoteHtml: '“Backups are a love language.”',
        note: 'A backup you have never restored is just a rumour with a cron job.',
      },
      {
        quoteHtml: '“<code>bench update</code> is a personality test.”',
        note: 'Read the release notes. Then read them again.',
      },
      {
        quoteHtml: '“If it isn’t in Git, it’s a rumour.”',
        note: 'A clean history is a courtesy to future you.',
      },
      {
        quoteHtml: '“A boring production server is a well-done job.”',
        note: 'No alerts is the highest compliment.',
      },
    ],
  },
  about: {
    index: '03',
    label: 'About',
    titleBefore: 'The cat’s ',
    titleEm: 'human.',
    intro: 'Linux by day, Frappe after hours. The cat supervises both.',
    lede:
      'I’m a sysadmin in Algeria. My days run on Linux servers, Bash, systemd, backups, and the quiet satisfaction of a monitoring dashboard with nothing to report.',
    bodyHtml:
      'Off the clock, I build small Frappe and ERPNext customizations for local businesses — particularly public-works contractors with a Grade 8 classification. The work is concrete: real paperwork, specific workflows, careful permissions, reports that answer a real question. Everything stays version-controlled, reversible, and standing after <code>bench update</code>.',
    practices: [
      {
        label: 'Practice 01',
        title: 'ERPNext & Frappe.',
        text: 'Focused customizations: custom apps, DocTypes, workflows, reports, permissions, and the glue between them. Standard records first; patches to core last — ideally never.',
      },
      {
        label: 'Practice 02',
        title: 'Linux servers.',
        text: 'Setting up, running, and looking after Linux boxes: deployments, backups, systemd services, and routine maintenance. The goal is a server nobody has to think about.',
      },
    ],
    kitTitle: 'Daily kit',
    kit: ['Python', 'Frappe / ERPNext', 'Frappe HR', 'JavaScript', 'Bash', 'systemd', 'Linux', 'Git'],
    dossier: {
      top: ['Personnel file', 'No. 41'],
      photoCaption: 'The management',
      photoAlt: 'The cat: round glasses, a red patterned bow tie, and both paws on a laptop.',
      subject: 'Subject: dekukoda41',
      fields: [
        { label: 'Handle', value: 'dekukoda41' },
        { label: 'Role', value: 'Sysadmin / Frappe builder' },
        { label: 'Base', value: 'Algeria · UTC+1' },
        { label: 'Daytime', value: 'Linux · Bash · systemd' },
        { label: 'Side quest', value: 'Quest · v0.0.1' },
        { label: 'Belief', value: 'Boring = working' },
        { label: 'Management', value: 'The cat. Round glasses, red bow tie.' },
      ],
      note: 'Approves deploys by sitting on the keyboard.',
    },
  },
  contact: {
    index: '04',
    label: 'Contact',
    titleBefore: 'Let’s make your servers ',
    titleEm: 'boring',
    titleAfter: ' too',
    lead:
      'Need a Linux server tamed, a Frappe workflow that fits how your business actually runs, or a closer look at Quest? Tell me what’s breaking. I’ll reply as the cat permits.',
    emailCta: 'Email me',
    link: 'github.com/dekukoda41',
    fine: 'No forms. No calendars. Just email.',
  },
  footer: {
    line: 'Linux servers, Frappe apps, and one cat with strong opinions.',
    colophon:
      'Built with Astro. Set in Bricolage Grotesque, Instrument Serif, JetBrains Mono & IBM Plex Sans Arabic. Written in Algeria. Supervised by a cat.',
    contents: 'Contents',
    elsewhere: 'Elsewhere',
    github: 'GitHub',
    source: 'Site source',
    email: 'Email',
    baseMotto: 'No trackers. No cookies. No pop-ups.',
    backToTop: 'Back to top',
  },
};

const fr: Translation = {
  meta: {
    title: 'dekukoda41 — Administrateur système en Algérie. Je rends les serveurs ennuyeux.',
    description:
      'Administrateur système en Algérie. Je garde les serveurs Linux discrets et je développe des outils Frappe / ERPNext pour des entreprises locales — dont Quest.',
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
      { key: 'laws', label: 'Lois' },
      { key: 'about', label: 'À propos' },
      { key: 'contact', label: 'Contact' },
    ],
  },
  hero: {
    kicker: 'Vol. 41 · Administrateur système / Développeur Frappe · Algérie',
    titleSr: 'Je rends les serveurs ennuyeux. Les applis Frappe filent droit.',
    lines: [
      { text: 'Je rends les serveurs' },
      { text: 'ennuyeux.', kind: 'serif' },
      { text: 'Les applis Frappe' },
      { text: 'filent droit', kind: 'mark' },
    ],
    leadHtml:
      'Je suis <strong>dekukoda41</strong>, administrateur système en Algérie. Je garde les serveurs Linux discrets, je développe de petits outils ERPNext pour des entreprises locales, et je pense que <code>bench update</code> forge le caractère.',
    ctaPrimary: 'Ouvrir le dossier',
    ctaSecondary: 'Écrire un mot',
    meta: ['Algérie · UTC+1', 'Sous surveillance féline', 'Calme par conception'],
    panel: {
      top: ['Dossier 01', 'La direction', 'p. 41'],
      speech: ['Je ne crie pas.', 'Je signale.'],
      caption: ['Fig. 01 — Le chat dirige', 'Depuis 2022'],
    },
    imageAlt:
      'Portrait en demi-teintes, façon manga, d’un chat à lunettes rondes et nœud papillon rouge à motifs, les deux pattes sur un clavier, en train de miauler.',
  },
  obi: ['Serveurs Linux', 'Frappe / ERPNext', 'Python', 'Bash', 'systemd', 'Git', 'Calme par conception'],
  work: {
    index: '01',
    label: 'Projets sélectionnés',
    titleBefore: 'Conçu pour ',
    titleEm: 'durer.',
    intro: 'Un projet privé, un site public. Les deux sont nés de petits problèmes agaçants.',
    quest: {
      status: 'Bêta privée',
      meta: 'Frappe v16 · Licence MIT',
      deck:
        'Des outils ERPNext et Frappe HR pour les entreprises algériennes — fondés sur les enregistrements, workflows et permissions standard.',
      textHtml:
        'Une application modulaire pour les entreprises algériennes, centrée sur le BTPH et les travaux publics. Elle fonctionne aux côtés d’ERPNext et de Frappe HR, laisse le cœur intact et garde chaque personnalisation sous contrôle de version — de celles qui survivent à <code>bench update</code>.',
      modules: [
        {
          number: '01',
          title: 'Paramétrage des sociétés algériennes',
          text: 'Les mentions légales de l’entreprise sur la fiche Société standard — sans tableur parallèle ni second référentiel.',
        },
        {
          number: '02',
          title: 'Catalogue RH des travaux publics',
          text: 'Un catalogue de plus de 200 intitulés de postes BTPH en français, importé dans le référentiel Designation standard de Frappe HR.',
        },
        {
          number: '03',
          title: 'Quest Fleet',
          text: 'Véhicules, conducteurs, plans d’entretien, pannes, inspections et rapports respectant les permissions, pour les flottes des travaux publics.',
        },
      ],
      tags: ['Python', 'Frappe', 'ERPNext', 'Frappe HR', 'JavaScript'],
      calloutTitle: 'Le code reste privé pour l’instant.',
      calloutText: 'Quest n’est pas encore public. Pour une démonstration, écrivez-moi.',
      calloutCta: 'Demander une démo',
      emailSubject: 'Demande de démo Quest',
    },
    questArt: {
      top: ['Dossier 01', 'Projet privé'],
      kicker: 'ERPNext × Frappe HR',
      sub: 'Des outils pour les entreprises qui construisent.',
      bottom: ['BTPH / Flotte / Configuration', 'MIT'],
    },
    side: {
      index: 'Dossier 02 · Public',
      title: 'Ce site.',
      tag: 'Un petit sujet de couverture.',
      body:
        'Vous le lisez en ce moment. Un site d’une page construit avec Astro, du CSS écrit à la main et le strict nécessaire de JavaScript. Pas d’outil d’analyse, pas de bandeau cookies, pas de fenêtre newsletter.',
      specs: [
        { label: 'Construction', value: 'Astro, HTML statique' },
        { label: 'Scripts', value: 'Bascule de thème + menu mobile' },
        { label: 'Traceurs', value: 'Aucun. Profitez du silence.' },
      ],
      tags: ['Astro', 'TypeScript', 'CSS écrit à la main'],
      sourceCta: 'Lire le code source',
    },
  },
  laws: {
    index: '02',
    label: 'Notes de terrain',
    titleBefore: 'Les lois de ma ',
    titleEm: 'vie de sysadmin.',
    intro: 'Quatre règles que je garde à portée de main. Aucune n’est facultative.',
    items: [
      {
        quoteHtml: '« Les sauvegardes sont un langage d’amour. »',
        note: 'Une sauvegarde jamais restaurée reste une rumeur avec un cron.',
      },
      {
        quoteHtml: '« <code>bench update</code> est un test de personnalité. »',
        note: 'Lisez les notes de version. Puis relisez-les.',
      },
      {
        quoteHtml: '« Si ce n’est pas dans Git, c’est une rumeur. »',
        note: 'Un historique propre est une politesse envers le vous de demain.',
      },
      {
        quoteHtml: '« Un serveur de production ennuyeux est une mission bien menée. »',
        note: 'Aucune alerte : le plus beau compliment.',
      },
    ],
  },
  about: {
    index: '03',
    label: 'À propos',
    titleBefore: 'L’humain du ',
    titleEm: 'chat.',
    intro: 'Linux le jour, Frappe après les heures. Le chat supervise les deux.',
    lede:
      'Je suis administrateur système en Algérie. Mes journées tournent autour des serveurs Linux, de Bash, de systemd, des sauvegardes et de la satisfaction discrète d’un tableau de supervision qui n’a rien à signaler.',
    bodyHtml:
      'En dehors du travail, je développe de petites personnalisations Frappe et ERPNext pour des entreprises locales — souvent des entreprises de travaux publics classées Grade 8. Le travail est concret : de vrais documents, des flux précis, des permissions soignées, des rapports qui répondent à une vraie question. Tout reste versionné, réversible et debout après <code>bench update</code>.',
    practices: [
      {
        label: 'Pratique 01',
        title: 'ERPNext & Frappe.',
        text: 'Des personnalisations ciblées : applications dédiées, DocTypes, workflows, rapports, permissions et la colle entre tout cela. Les enregistrements standard d’abord ; les modifications du cœur en dernier — idéalement jamais.',
      },
      {
        label: 'Pratique 02',
        title: 'Serveurs Linux.',
        text: 'Installer, exploiter et entretenir des machines Linux : déploiements, sauvegardes, services systemd et maintenance courante. L’objectif : un serveur auquel personne n’a besoin de penser.',
      },
    ],
    kitTitle: 'Outils du quotidien',
    kit: ['Python', 'Frappe / ERPNext', 'Frappe HR', 'JavaScript', 'Bash', 'systemd', 'Linux', 'Git'],
    dossier: {
      top: ['Dossier personnel', 'N° 41'],
      photoCaption: 'La direction',
      photoAlt: 'Le chat : lunettes rondes, nœud papillon rouge à motifs et les deux pattes sur un ordinateur portable.',
      subject: 'Sujet : dekukoda41',
      fields: [
        { label: 'Identifiant', value: 'dekukoda41' },
        { label: 'Rôle', value: 'Administrateur système / Développeur Frappe' },
        { label: 'Base', value: 'Algérie · UTC+1' },
        { label: 'Le jour', value: 'Linux · Bash · systemd' },
        { label: 'À côté', value: 'Quest · v0.0.1' },
        { label: 'Crédo', value: 'Ennuyeux = opérationnel' },
        { label: 'Direction', value: 'Le chat. Lunettes rondes, nœud papillon rouge.' },
      ],
      note: 'Valide les déploiements en s’asseyant sur le clavier.',
    },
  },
  contact: {
    index: '04',
    label: 'Contact',
    titleBefore: 'Des serveurs ',
    titleEm: 'ennuyeux',
    titleAfter: ', pour vous aussi',
    lead:
      'Un serveur Linux à apprivoiser, un flux Frappe qui colle vraiment à votre activité, ou envie de découvrir Quest ? Dites-moi ce qui coince. Je réponds dès que le chat le permet.',
    emailCta: 'M’écrire',
    link: 'github.com/dekukoda41',
    fine: 'Pas de formulaire. Pas d’agenda. Juste un e-mail.',
  },
  footer: {
    line: 'Des serveurs Linux, des applis Frappe et un chat aux opinions bien arrêtées.',
    colophon:
      'Construit avec Astro. Composé en Bricolage Grotesque, Instrument Serif, JetBrains Mono et IBM Plex Sans Arabic. Écrit en Algérie. Supervisé par un chat.',
    contents: 'Sommaire',
    elsewhere: 'Ailleurs',
    github: 'GitHub',
    source: 'Code du site',
    email: 'E-mail',
    baseMotto: 'Aucun traceur. Aucun cookie. Aucune pop-up.',
    backToTop: 'Haut de page',
  },
};

const ar: Translation = {
  meta: {
    title: 'dekukoda41 — مدير أنظمة في الجزائر. أُبقي الخوادم مملّة.',
    description:
      'مدير أنظمة في الجزائر. أُبقي خوادم Linux هادئة وأبني أدوات Frappe / ERPNext للشركات المحلية، ومنها Quest.',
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
      { key: 'laws', label: 'القواعد' },
      { key: 'about', label: 'نبذة' },
      { key: 'contact', label: 'تواصل' },
    ],
  },
  hero: {
    kicker: 'المجلّد 41 · مدير أنظمة / مطوّر Frappe · الجزائر',
    titleSr: 'أُبقي الخوادم مملّة. وتطبيقات Frappe مهذّبة.',
    lines: [
      { text: 'أُبقي الخوادم' },
      { text: 'مملّة.', kind: 'serif' },
      { text: 'وتطبيقات Frappe' },
      { text: 'مهذّبة', kind: 'mark' },
    ],
    leadHtml:
      'أنا <strong>dekukoda41</strong>، مدير أنظمة في الجزائر. أُبقي خوادم Linux هادئة، وأبني أدوات ERPNext صغيرة للشركات المحلية، وأرى أن <code>bench update</code> يصقل الشخصية.',
    ctaPrimary: 'افتح الملف',
    ctaSecondary: 'أرسل سلامًا',
    meta: ['الجزائر · UTC+1', 'بإشراف قطّة', 'مملّة عن قصد'],
    panel: {
      top: ['الملف 01', 'الإدارة', 'ص 41'],
      speech: ['لا أصرخ.', 'أُنبّه فقط.'],
      caption: ['شكل 01 — القطّة تدير', 'منذ 2022'],
    },
    imageAlt:
      'صورة بطريقة الطباعة النصفية بأسلوب المانغا لقطّة ترتدي نظارة مستديرة وربطة عنق حمراء منقّطة، تضع كفّيها على لوحة مفاتيح وهي تموء.',
  },
  obi: ['خوادم Linux', 'Frappe / ERPNext', 'Python', 'Bash', 'systemd', 'Git', 'الهدوء مقصود'],
  work: {
    index: '01',
    label: 'أعمال مختارة',
    titleBefore: 'مبنيّ ',
    titleEm: 'ليبقى.',
    intro: 'مشروع خاص وموقع عام. كلاهما بدأ من مشكلة صغيرة ومزعجة.',
    quest: {
      status: 'نسخة تجريبية خاصة',
      meta: 'Frappe v16 · رخصة MIT',
      deck:
        'أدوات ERPNext وFrappe HR للشركات الجزائرية — مبنية على السجلات وسير العمل والصلاحيات القياسية.',
      textHtml:
        'تطبيق وحداتي للشركات الجزائرية، يركّز على قطاع BTPH والأشغال العامة. يعمل إلى جانب ERPNext وFrappe HR، ويترك النواة كما هي، ويُبقي كل تخصيص تحت إدارة الإصدارات — من النوع الذي يصمد بعد <code>bench update</code>.',
      modules: [
        {
          number: '01',
          title: 'إعداد الشركات الجزائرية',
          text: 'بيانات الشركة القانونية في سجل Company القياسي — بلا جداول موازية ولا سجل ثانٍ.',
        },
        {
          number: '02',
          title: 'دليل الموارد البشرية للأشغال العامة',
          text: 'دليل منتقى يضم أكثر من 200 مسمّى وظيفي بالفرنسية خاص بقطاع BTPH، مستورد إلى سجل Designation القياسي في Frappe HR.',
        },
        {
          number: '03',
          title: 'Quest Fleet',
          text: 'المركبات والسائقون وخطط الصيانة والأعطال والفحوصات وتقارير تراعي الصلاحيات لأساطيل الأشغال العامة.',
        },
      ],
      tags: ['Python', 'Frappe', 'ERPNext', 'Frappe HR', 'JavaScript'],
      calloutTitle: 'الشيفرة خاصة حاليًا.',
      calloutText: 'Quest قيد التطوير الخاص. إن رغبت في جولة تعريفية، راسلني.',
      calloutCta: 'اطلب جولة تعريفية',
      emailSubject: 'جولة تعريفية حول Quest',
    },
    questArt: {
      top: ['الملف 01', 'مشروع خاص'],
      kicker: 'ERPNext × Frappe HR',
      sub: 'أدوات للشركات التي تبني.',
      bottom: ['BTPH / الأسطول / الإعداد', 'MIT'],
    },
    side: {
      index: 'الملف 02 · عام',
      title: 'هذا الموقع.',
      tag: 'موضوع غلاف قصير.',
      body:
        'أنت تقرأه الآن. موقع من صفحة واحدة بُني بـ Astro، وCSS مكتوب يدويًا، وقدر ضئيل من JavaScript. بلا أدوات تحليلات، ولا لافتة كوكيز، ولا نوافذ اشتراك بريدي.',
      specs: [
        { label: 'البناء', value: 'Astro، HTML ثابت' },
        { label: 'السكربتات', value: 'تبديل المظهر + قائمة الهاتف' },
        { label: 'المتتبّعات', value: 'لا شيء. استمتع بالهدوء.' },
      ],
      tags: ['Astro', 'TypeScript', 'CSS مكتوب يدويًا'],
      sourceCta: 'اقرأ الشيفرة المصدرية',
    },
  },
  laws: {
    index: '02',
    label: 'ملاحظات ميدانية',
    titleBefore: 'قواعد ',
    titleEm: 'حياتي كمدير أنظمة.',
    intro: 'أربع قواعد أُبقيها في متناول يدي. لا شيء منها اختياري.',
    items: [
      {
        quoteHtml: '«النسخ الاحتياطي لغة حب.»',
        note: 'النسخة الاحتياطية التي لم تُستعَدْ يومًا ليست سوى شائعة تملك مهمة cron.',
      },
      {
        quoteHtml: '«<code>bench update</code> اختبار للشخصية.»',
        note: 'اقرأ ملاحظات الإصدار. ثم أعد قراءتها.',
      },
      {
        quoteHtml: '«إن لم يكن في Git، فهو مجرد إشاعة.»',
        note: 'التاريخ النظيف لطفٌ بنفسك في المستقبل.',
      },
      {
        quoteHtml: '«الخادم الإنتاجي المملّ عملٌ أُتقن.»',
        note: 'لا تنبيهات: هذا أعلى ثناء.',
      },
    ],
  },
  about: {
    index: '03',
    label: 'نبذة',
    titleBefore: 'إنسان ',
    titleEm: 'القطّة.',
    intro: 'Linux نهارًا، وFrappe بعد الدوام. والقطّة تُشرف على الاثنين.',
    lede:
      'أنا مدير أنظمة في الجزائر. تدور أيامي حول خوادم Linux وBash وsystemd والنسخ الاحتياطية، ورضا هادئ بلوحة مراقبة لا شيء يستدعي الانتباه فيها.',
    bodyHtml:
      'بعد الدوام، أبني تخصيصات صغيرة لـ Frappe وERPNext لشركات محلية — غالبًا مقاولات أشغال عامة مصنّفة Grade 8. العمل محدّد: مستندات حقيقية، وسير عمل خاص، وصلاحيات مدروسة، وتقارير تجيب عن سؤال فعلي. كل شيء تحت إدارة الإصدارات، قابل للتراجع، ويصمد بعد <code>bench update</code>.',
    practices: [
      {
        label: 'الممارسة 01',
        title: 'ERPNext وFrappe.',
        text: 'تخصيصات مركّزة: تطبيقات مخصّصة، وDocTypes، وسير عمل، وتقارير، وصلاحيات، والروابط بينها. السجلات القياسية أولًا، وتعديل النواة أخيرًا — والأفضل ألا يحدث أبدًا.',
      },
      {
        label: 'الممارسة 02',
        title: 'خوادم Linux.',
        text: 'إعداد خوادم Linux وتشغيلها والعناية بها: النشر، والنسخ الاحتياطية، وخدمات systemd، والصيانة الدورية. الهدف خادم لا يحتاج أحد إلى التفكير فيه.',
      },
    ],
    kitTitle: 'العدّة اليومية',
    kit: ['Python', 'Frappe / ERPNext', 'Frappe HR', 'JavaScript', 'Bash', 'systemd', 'Linux', 'Git'],
    dossier: {
      top: ['ملف شخصي', 'رقم 41'],
      photoCaption: 'الإدارة',
      photoAlt: 'القطّة: نظارة مستديرة، وربطة عنق حمراء منقّطة، وكفّان على حاسوب محمول.',
      subject: 'الشخص المعني: dekukoda41',
      fields: [
        { label: 'المعرّف', value: 'dekukoda41' },
        { label: 'الدور', value: 'مدير أنظمة / مطوّر Frappe' },
        { label: 'المقر', value: 'الجزائر · UTC+1' },
        { label: 'نهارًا', value: 'Linux · Bash · systemd' },
        { label: 'مشروع جانبي', value: 'Quest · v0.0.1' },
        { label: 'قناعة', value: 'مملّ = يعمل' },
        { label: 'الإدارة', value: 'القطّة. نظارة مستديرة وربطة عنق حمراء.' },
      ],
      note: 'توافق على النشر بالجلوس على لوحة المفاتيح.',
    },
  },
  contact: {
    index: '04',
    label: 'تواصل',
    titleBefore: 'لنجعل خوادمك ',
    titleEm: 'مملّة',
    titleAfter: ' أيضًا',
    lead:
      'تحتاج إلى خادم Linux هادئ، أو سير عمل Frappe يناسب طريقة عمل شركتك فعلًا، أو نظرة أقرب إلى Quest؟ أخبرني بما لا يعمل. سأجيب عندما تسمح القطّة.',
    emailCta: 'راسلني',
    link: 'github.com/dekukoda41',
    fine: 'بلا نماذج. بلا مواعيد. بريد فقط.',
  },
  footer: {
    line: 'خوادم Linux، وتطبيقات Frappe، وقطّة لها آراء لا تتزحزح.',
    colophon:
      'مبنيّ بـ Astro. حروف Bricolage Grotesque وInstrument Serif وJetBrains Mono وIBM Plex Sans Arabic. كُتب في الجزائر. بإشراف قطّة.',
    contents: 'المحتويات',
    elsewhere: 'روابط',
    github: 'GitHub',
    source: 'شيفرة الموقع',
    email: 'البريد',
    baseMotto: 'بلا متتبّعات. بلا كوكيز. بلا نوافذ منبثقة.',
    backToTop: 'إلى الأعلى',
  },
};

export const translations: Record<Locale, Translation> = { en, fr, ar };

export function getTranslations(locale: Locale): Translation {
  return translations[locale];
}
