export type Language = "en" | "fr" | "es";

export type ExperienceCategory = "all" | "sales" | "growth";

export interface ExperienceItem {
  id: "onoff" | "matera" | "mve" | "sneakers";
  category: "sales" | "growth";
  company: string;
  role: Record<Language, string>;
  type: Record<Language, string>;
  location: string;
  period: Record<Language, string>;
  headlineMetric: string;
  headlineMetricLabel: Record<Language, string>;
  bullets: Record<Language, string[]>;
  jarvisPrompt: Record<Language, string>;
}

export interface EducationItem {
  id: "esce" | "omnes";
  institution: string;
  degree: Record<Language, string>;
  location: string;
  period: Record<Language, string>;
  summary: Record<Language, string>;
}

export const CV_PDF_PATH = "/assets/aistudio/ARTHUR_LAMBEAU_-_CV_b6af3c8a.pdf";

export const CONTACT_INFO = {
  name: "Arthur Lambeau",
  city: "Paris, France",
  phone: "+33 6 28 90 17 59",
  phoneHref: "tel:+33628901759",
  email: "arthur.lambeau.pro@gmail.com",
  emailHref: "mailto:arthur.lambeau.pro@gmail.com",
  linkedinSearchUrl: "https://www.linkedin.com/search/results/all/?keywords=Arthur%20Lambeau",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "onoff",
    category: "sales",
    company: "Onoff Business",
    role: {
      en: "Business Development Representative · Outbound B2B SaaS",
      fr: "Business Development Representative · Outbound B2B SaaS",
      es: "Business Development Representative · Outbound B2B SaaS",
    },
    type: {
      en: "Outbound B2B SaaS",
      fr: "Outbound B2B SaaS",
      es: "Outbound B2B SaaS",
    },
    location: "Paris",
    period: {
      en: "Sep 2025 – Present",
      fr: "Sep 2025 – Présent",
      es: "Sep 2025 – Actualidad",
    },
    headlineMetric: "Top 2 / 6",
    headlineMetricLabel: {
      en: "BDR Ranking · 1.5 SQL/day (150% of goal)",
      fr: "Classement BDR · 1,5 SQL/jour (objectif : 1/j)",
      es: "Ranking BDR · 1,5 SQL/día (objetivo: 1/día)",
    },
    bullets: {
      en: [
        "Multi-channel prospecting (cold calls, LinkedIn, email, Lemlist) across SMB & Mid-Market.",
        "Targeting C-level executives, Head of Sales, RevOps leaders, and structured account mapping.",
        "Paired Account-Based Prospecting (ABP) sessions alongside an Account Executive on strategic accounts.",
        "Sustained pace of 80 outbound calls per day generating 1.5 SQLs per day on average.",
      ],
      fr: [
        "Prospection multi-canal (cold call, LinkedIn, email, Lemlist) sur les segments SMB & Mid-Market.",
        "Ciblage C-level, Head of Sales, RevOps et account mapping méthodique.",
        "Sessions en binôme avec 1 Account Executive sur un portefeuille de comptes stratégiques (ABP).",
        "Moyenne de 80 appels par jour et génération de 1,5 SQL/jour (objectif : 1/jour) — Top 2 BDR sur 6.",
      ],
      es: [
        "Prospección multicanal (cold call, LinkedIn, email, Lemlist) en segmentos SMB y Mid-Market.",
        "Enfoque en C-level, Head of Sales, RevOps y account mapping estratégico.",
        "Sesiones en tándem con un Account Executive sobre una cartera de cuentas estratégicas (ABP).",
        "Promedio de 80 llamadas al día generando 1,5 SQL diarios (objetivo: 1/día) — Top 2 BDR de 6.",
      ],
    },
    jarvisPrompt: {
      en: "Tell me about Arthur's current outbound B2B SaaS results at Onoff Business.",
      fr: "Parle-moi des résultats actuels d'Arthur en Outbound B2B SaaS chez Onoff Business.",
      es: "Cuéntame sobre los resultados actuales de Arthur en Outbound B2B SaaS en Onoff Business.",
    },
  },
  {
    id: "matera",
    category: "sales",
    company: "Matera",
    role: {
      en: "Sales Development Representative · Inbound B2C SaaS",
      fr: "Sales Development Representative · Inbound B2C SaaS",
      es: "Sales Development Representative · Inbound B2C SaaS",
    },
    type: {
      en: "Inbound B2C SaaS",
      fr: "Inbound B2C SaaS",
      es: "Inbound B2C SaaS",
    },
    location: "Paris",
    period: {
      en: "Jun 2024 – Dec 2024",
      fr: "Juin 2024 – Déc 2024",
      es: "Jun 2024 – Dic 2024",
    },
    headlineMetric: "150%",
    headlineMetricLabel: {
      en: "Quarterly Target · #1 of 9 SDRs · €87k Revenue",
      fr: "Objectif trimestriel · 1er sur 9 SDR · 87 k€ CA",
      es: "Objetivo trimestral · 1.º de 9 SDR · 87 mil €",
    },
    bullets: {
      en: [
        "Inbound lead qualification via BANT methodology and disciplined CRM pipeline management.",
        "60+ qualified leads per week and an average of 10 qualified meetings booked per day.",
        "Top Performer Q4 (1st out of 9 inbound SDRs) — 230 qualified meetings in October (~95% show rate).",
        "Generated €87,000 in direct revenue over a 6-month tenure.",
      ],
      fr: [
        "Qualification de leads entrants (méthodologie BANT) et gestion rigoureuse du CRM.",
        "60+ leads qualifiés par semaine et moyenne de 10 rendez-vous qualifiés par jour.",
        "Top Performer Q4 (1er sur 9 SDR inbound) — 230 rendez-vous qualifiés en octobre (~95 % de show rate).",
        "87 k€ de chiffre d'affaires généré en 6 mois.",
      ],
      es: [
        "Cualificación de leads entrantes (metodología BANT) y gestión rigurosa del CRM.",
        "Más de 60 leads cualificados por semana y una media de 10 reuniones diarias.",
        "Top Performer Q4 (1.º de 9 SDR inbound) — 230 reuniones cualificadas en octubre (~95 % de asistencia).",
        "87.000 € de facturación generados en 6 meses.",
      ],
    },
    jarvisPrompt: {
      en: "How did Arthur achieve #1 SDR and €87k revenue at Matera?",
      fr: "Comment Arthur est-il devenu numéro 1 des SDR avec 87 k€ générés chez Matera ?",
      es: "¿Cómo logró Arthur ser el SDR número 1 y generar 87.000 € en Matera?",
    },
  },
  {
    id: "mve",
    category: "growth",
    company: "MVE",
    role: {
      en: "Marketing & Communication Manager",
      fr: "Responsable Marketing & Communication",
      es: "Responsable de Marketing y Comunicación",
    },
    type: {
      en: "Digital Growth",
      fr: "Marketing Digital",
      es: "Crecimiento Digital",
    },
    location: "Monaco",
    period: {
      en: "Jun 2023 – Aug 2023",
      fr: "Juin 2023 – Août 2023",
      es: "Jun 2023 – Ago 2023",
    },
    headlineMetric: "+30%",
    headlineMetricLabel: {
      en: "Social & Website Traffic Growth",
      fr: "Hausse du trafic réseaux sociaux & web",
      es: "Aumento de tráfico social y web",
    },
    bullets: {
      en: [
        "Full ownership of social media channels: content creation, editorial planning, and analytics.",
        "Executed digital marketing campaigns with systematic KPI monitoring.",
        "Strengthened community engagement and contributed to a 30% surge in web and social traffic.",
      ],
      fr: [
        "Gestion des réseaux sociaux : création de contenus, planification et analyse des performances.",
        "Participation aux campagnes de marketing digital et suivi des KPI.",
        "Amélioration de l'engagement et contribution à une hausse de 30 % du trafic social et web.",
      ],
      es: [
        "Gestión integral de redes sociales: creación de contenidos, planificación y analítica.",
        "Participación en campañas digitales y seguimiento de KPIs.",
        "Impulso del engagement y aumento del 30 % en el tráfico de redes sociales y web.",
      ],
    },
    jarvisPrompt: {
      en: "What did Arthur accomplish in marketing and growth at MVE in Monaco?",
      fr: "Qu'a accompli Arthur en marketing et communication chez MVE à Monaco ?",
      es: "¿Qué logró Arthur en marketing y comunicación en MVE en Mónaco?",
    },
  },
  {
    id: "sneakers",
    category: "growth",
    company: "Sneaker Sourcing & Resale",
    role: {
      en: "Founder · B2B & B2C Commerce",
      fr: "Expérience Entrepreneuriale · Achat / Revente",
      es: "Experiencia Emprendedora · Compra y Reventa",
    },
    type: {
      en: "Entrepreneurship",
      fr: "Entrepreneuriat",
      es: "Emprendimiento",
    },
    location: "France",
    period: {
      en: "Sep 2021 – Sep 2022",
      fr: "Sep 2021 – Sep 2022",
      es: "Sep 2021 – Sep 2022",
    },
    headlineMetric: "€37,000",
    headlineMetricLabel: {
      en: "Revenue Generated Over 12 Months",
      fr: "Chiffre d'affaires réalisé sur 12 mois",
      es: "Facturación generada en 12 meses",
    },
    bullets: {
      en: [
        "Sourced high-demand releases and scaled distribution across B2B and B2C channels.",
        "Managed trend-driven inventory allocation, fulfillment logistics, and end-to-end client relations.",
        "Delivered €37,000 in annual revenue through disciplined margin and velocity tracking.",
      ],
      fr: [
        "Identification de produits à forte demande et revente via des canaux B2B & B2C.",
        "Gestion des stocks basée sur l'analyse des tendances, logistique et relation clients.",
        "Réalisation d'un chiffre d'affaires de 37 000 € sur 12 mois.",
      ],
      es: [
        "Identificación de productos de alta demanda y reventa mediante canales B2B y B2C.",
        "Gestión de inventario basada en análisis de tendencias, logística y relación con clientes.",
        "Facturación de 37.000 € en 12 meses.",
      ],
    },
    jarvisPrompt: {
      en: "Tell me about Arthur's entrepreneurial venture generating €37,000 in revenue.",
      fr: "Parle-moi de l'aventure entrepreneuriale d'Arthur à 37 000 € de chiffre d'affaires.",
      es: "Cuéntame sobre el emprendimiento de Arthur con 37.000 € de facturación.",
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "esce",
    institution: "ESCE International Business School",
    degree: {
      en: "Master in Business Engineering (Ingénierie d'Affaires)",
      fr: "Master Ingénierie d'Affaires",
      es: "Máster en Ingeniería de Negocios",
    },
    location: "Paris",
    period: {
      en: "Sep 2022 – Present",
      fr: "Sep 2022 – Présent",
      es: "Sep 2022 – Actualidad",
    },
    summary: {
      en: "B2B growth strategy execution, complex enterprise sales negotiation, and financial performance analysis (ROI / P&L).",
      fr: "Pilotage de stratégies de croissance B2B, négociation de ventes complexes et analyse de performance (ROI/P&L).",
      es: "Dirección de estrategias de crecimiento B2B, negociación de ventas complejas y análisis de rendimiento (ROI/P&L).",
    },
  },
  {
    id: "omnes",
    institution: "Campus OMNES · London",
    degree: {
      en: "Erasmus Exchange · International Sales Management",
      fr: "Semestre Erasmus · International Sales Management",
      es: "Intercambio Erasmus · Dirección Comercial Internacional",
    },
    location: "London",
    period: {
      en: "Jan 2024 – May 2024",
      fr: "Jan 2024 – Mai 2024",
      es: "Ene 2024 – May 2024",
    },
    summary: {
      en: "100% English-taught academic semester focused on international sales management and cross-cultural negotiation.",
      fr: "Semestre académique 100 % anglophone axé sur le Sales Management international et la négociation en contexte multiculturel.",
      es: "Semestre académico 100 % en inglés centrado en gestión comercial internacional y negociación multicultural.",
    },
  },
];

export const SKILLS_LIST = [
  "HubSpot",
  "Lemlist",
  "LinkedIn Sales Navigator",
  "Lusha",
  "Zoho",
  "Claude Cowork",
  "Excel",
  "PowerPoint",
  "Canva",
];

export interface UiCopy {
  nav: {
    overview: string;
    experience: string;
    education: string;
    contact: string;
    cta: string;
  };
  hero: {
    kicker: string;
    headline: string;
    lead: string;
    talkBtn: string;
    downloadCv: string;
    viewCv: string;
  };
  kpis: Array<{ value: string; label: string }>;
  jarvis: {
    title: string;
    subtitle: string;
    connect: string;
    disconnect: string;
    mute: string;
    unmute: string;
    statusIdle: string;
    statusConnecting: string;
    statusListening: string;
    statusSpeaking: string;
    statusMuted: string;
    inputPlaceholder: string;
    send: string;
    quickPrompts: Array<{ label: string; prompt: string }>;
    greetingNote: string;
  };
  sections: {
    experienceTitle: string;
    experienceLead: string;
    filters: { all: string; sales: string; growth: string };
    askJarvisRole: string;
    educationTitle: string;
    educationLead: string;
    capabilitiesTitle: string;
    stackHeading: string;
    languagesHeading: string;
    languagesDetail: string[];
    activitiesHeading: string;
    activitiesDetail: string[];
    contactTitle: string;
    contactLead: string;
    contactAvailability: string;
    linkedinCta: string;
    cvModalTitle: string;
    close: string;
  };
}

export const UI_COPY: Record<Language, UiCopy> = {
  en: {
    nav: {
      overview: "Overview",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
      cta: "Speak with Jarvis",
    },
    hero: {
      kicker: "Paris, France · Available September 2026 · 12-Month Apprenticeship",
      headline: "Precision B2B & B2C SaaS Sales Execution.",
      lead: "With a dual track record across Inbound and Outbound SaaS, Arthur Lambeau pairs high-volume prospecting discipline with top-ranked conversion performance—ready to accelerate an ambitious commercial team from September 2026.",
      talkBtn: "Start Voice Briefing",
      downloadCv: "Download CV",
      viewCv: "Preview PDF",
    },
    kpis: [
      { value: "150%", label: "Quarterly Target at Matera (#1 of 9 SDRs)" },
      { value: "€87,000", label: "Revenue Generated in 6 Months" },
      { value: "80 / day", label: "Cold Calls at Onoff · 1.5 SQL/day (Top 2/6)" },
      { value: "€37,000", label: "Entrepreneurial Revenue in 12 Months" },
    ],
    jarvis: {
      title: "Jarvis",
      subtitle: "Arthur's Trilingual Voice Advocate · English, Français, Español",
      connect: "Speak with Jarvis",
      disconnect: "End Session",
      mute: "Mute Mic",
      unmute: "Unmute Mic",
      statusIdle: "Ready · Tap to begin live audio",
      statusConnecting: "Connecting live audio...",
      statusListening: "Listening · Speak in EN, FR, or ES",
      statusSpeaking: "Jarvis is speaking",
      statusMuted: "Microphone muted",
      inputPlaceholder: "Or ask Jarvis in writing (EN / FR / ES)...",
      send: "Ask",
      greetingNote: "Real-time voice conversation powered by Gemini 4 Live.",
      quickPrompts: [
        {
          label: "Why hire Arthur?",
          prompt: "In 30 seconds, why should a Sales Director hire Arthur Lambeau for September 2026?",
        },
        {
          label: "Matera #1 SDR",
          prompt: "Walk me through Arthur's #1 SDR performance and €87k revenue at Matera.",
        },
        {
          label: "Présenter en français",
          prompt: "Présente-moi le parcours et les résultats d'Arthur Lambeau en français.",
        },
        {
          label: "Resumen en español",
          prompt: "Preséntame el perfil comercial de Arthur Lambeau en español.",
        },
      ],
    },
    sections: {
      experienceTitle: "Track Record & Commercial Impact",
      experienceLead:
        "Verified quota attainment across outbound B2B SaaS, high-velocity inbound B2C SaaS, digital growth, and independent commerce.",
      filters: { all: "All Roles", sales: "Sales & BDR/SDR", growth: "Marketing & Venture" },
      askJarvisRole: "Ask Jarvis about this role",
      educationTitle: "Academic Foundation",
      educationLead:
        "Combining rigorous French business engineering with an English-taught international sales semester in London.",
      capabilitiesTitle: "Stack, Languages & Discipline",
      stackHeading: "Commercial & AI Stack",
      languagesHeading: "Working Languages",
      languagesDetail: [
        "French — Native fluency",
        "English — B2 Professional (London Erasmus)",
        "Jarvis Assistant — Speaks EN, FR & ES",
      ],
      activitiesHeading: "Competitive Mindset",
      activitiesDetail: [
        "Football — 10 years of competitive team play",
        "Padel — Strategy & court agility",
        "Poker — Risk calibration & composure",
      ],
      contactTitle: "Ready for September 2026",
      contactLead:
        "Arthur is interviewing for 12-month Business Development, Account Executive, or Sales Engineering apprenticeships starting September 2026 in Paris.",
      contactAvailability: "Paris · +33 6 28 90 17 59 · arthur.lambeau.pro@gmail.com",
      linkedinCta: "Find on LinkedIn",
      cvModalTitle: "Arthur Lambeau — Curriculum Vitae",
      close: "Close",
    },
  },
  fr: {
    nav: {
      overview: "Profil",
      experience: "Expériences",
      education: "Formation",
      contact: "Contact",
      cta: "Parler à Jarvis",
    },
    hero: {
      kicker: "Paris, France · Disponible Septembre 2026 · Alternance 12 Mois",
      headline: "Rigueur Commerciale & Performance SaaS B2B / B2C.",
      lead: "Fort d'une double expérience en Inbound et Outbound SaaS, Arthur Lambeau allie volume de prospection maîtrisé et excellence de conversion pour accélérer une équipe commerciale ambitieuse dès septembre 2026.",
      talkBtn: "Lancer l'entretien vocal",
      downloadCv: "Télécharger le CV",
      viewCv: "Aperçu PDF",
    },
    kpis: [
      { value: "150 %", label: "Objectif trimestriel chez Matera (1er / 9 SDR)" },
      { value: "87 000 €", label: "Chiffre d'affaires généré en 6 mois" },
      { value: "80 / jour", label: "Appels Outbound · 1,5 SQL/j (Top 2 / 6)" },
      { value: "37 000 €", label: "CA entrepreneurial réalisé en 12 mois" },
    ],
    jarvis: {
      title: "Jarvis",
      subtitle: "Représentant vocal trilingue d'Arthur · Français, English, Español",
      connect: "Parler à Jarvis",
      disconnect: "Terminer",
      mute: "Couper micro",
      unmute: "Activer micro",
      statusIdle: "Prêt · Cliquez pour démarrer l'audio",
      statusConnecting: "Connexion audio en cours...",
      statusListening: "À l'écoute · Parlez en FR, EN ou ES",
      statusSpeaking: "Jarvis vous répond",
      statusMuted: "Microphone coupé",
      inputPlaceholder: "Ou posez une question par écrit (FR / EN / ES)...",
      send: "Envoyer",
      greetingNote: "Conversation vocale en temps réel propulsée par Gemini 4 Live.",
      quickPrompts: [
        {
          label: "Pourquoi recruter Arthur ?",
          prompt: "En 30 secondes, pourquoi un Directeur Commercial devrait-il recruter Arthur Lambeau en alternance en septembre 2026 ?",
        },
        {
          label: "Top 1 chez Matera",
          prompt: "Détaille les résultats d'Arthur en tant que Top Performer Q4 chez Matera.",
        },
        {
          label: "Outbound chez Onoff",
          prompt: "Explique la méthode d'Arthur chez Onoff Business et ses 80 appels par jour.",
        },
        {
          label: "Pitch in English",
          prompt: "Summarize Arthur Lambeau's SaaS sales achievements in English.",
        },
      ],
    },
    sections: {
      experienceTitle: "Parcours & Impact Commercial",
      experienceLead:
        "Résultats mesurés en prospection Outbound B2B SaaS, qualification Inbound B2C SaaS, marketing digital et entrepreneuriat.",
      filters: { all: "Tout voir", sales: "Vente & BDR/SDR", growth: "Marketing & Projet" },
      askJarvisRole: "Interroger Jarvis sur ce poste",
      educationTitle: "Formation Académique",
      educationLead:
        "Double compétence en ingénierie d'affaires à Paris et management commercial international à Londres.",
      capabilitiesTitle: "Outils, Langues & État d'esprit",
      stackHeading: "Outils Sales & IA",
      languagesHeading: "Langues",
      languagesDetail: [
        "Français — Langue maternelle",
        "Anglais — Niveau B2 (Semestre Erasmus à Londres)",
        "Assistant Jarvis — Parle Français, Anglais et Espagnol",
      ],
      activitiesHeading: "Disciplines & Esprit de Compétition",
      activitiesDetail: [
        "Football — 10 ans de pratique en club",
        "Padel — Stratégie et réactivité",
        "Poker — Analyse de risque et sang-froid",
      ],
      contactTitle: "Disponible dès Septembre 2026",
      contactLead:
        "Arthur recherche une alternance de 12 mois en Business Development, Account Executive ou Ingénierie d'Affaires à partir de septembre 2026.",
      contactAvailability: "Paris · +33 6 28 90 17 59 · arthur.lambeau.pro@gmail.com",
      linkedinCta: "Profil LinkedIn",
      cvModalTitle: "Arthur Lambeau — Curriculum Vitae",
      close: "Fermer",
    },
  },
  es: {
    nav: {
      overview: "Perfil",
      experience: "Experiencia",
      education: "Formación",
      contact: "Contacto",
      cta: "Hablar con Jarvis",
    },
    hero: {
      kicker: "París, Francia · Disponible Septiembre 2026 · Alternancia 12 Meses",
      headline: "Precisión Comercial y Resultados SaaS B2B / B2C.",
      lead: "Con doble experiencia en Inbound y Outbound SaaS, Arthur Lambeau combina disciplina de prospección de alto volumen con liderazgo en conversión, listo para impulsar un equipo comercial desde septiembre de 2026.",
      talkBtn: "Iniciar Briefing de Voz",
      downloadCv: "Descargar CV",
      viewCv: "Ver PDF",
    },
    kpis: [
      { value: "150 %", label: "Objetivo trimestral en Matera (1.º de 9 SDR)" },
      { value: "87.000 €", label: "Facturación generada en 6 meses" },
      { value: "80 / día", label: "Llamadas Outbound · 1,5 SQL/día (Top 2/6)" },
      { value: "37.000 €", label: "Ingresos emprendedores en 12 meses" },
    ],
    jarvis: {
      title: "Jarvis",
      subtitle: "Asistente de voz trilingüe de Arthur · Español, English, Français",
      connect: "Hablar con Jarvis",
      disconnect: "Finalizar",
      mute: "Silenciar",
      unmute: "Activar micro",
      statusIdle: "Listo · Pulsa para iniciar audio en vivo",
      statusConnecting: "Conectando audio en directo...",
      statusListening: "Escuchando · Habla en ES, EN o FR",
      statusSpeaking: "Jarvis está hablando",
      statusMuted: "Micrófono silenciado",
      inputPlaceholder: "O pregunta a Jarvis por escrito (ES / EN / FR)...",
      send: "Enviar",
      greetingNote: "Conversación de voz en tiempo real impulsada por Gemini 4 Live.",
      quickPrompts: [
        {
          label: "¿Por qué contratar a Arthur?",
          prompt: "En 30 segundos, ¿por qué un director comercial debería contratar a Arthur Lambeau para septiembre de 2026?",
        },
        {
          label: "Número 1 en Matera",
          prompt: "Cuéntame cómo Arthur alcanzó el puesto número 1 de SDR y 87.000 € en Matera.",
        },
        {
          label: "Outbound en Onoff",
          prompt: "Explica el desempeño de Arthur en Onoff Business con 80 llamadas al día.",
        },
        {
          label: "Switch to English",
          prompt: "Give me an executive summary of Arthur Lambeau's career in English.",
        },
      ],
    },
    sections: {
      experienceTitle: "Trayectoria e Impacto Comercial",
      experienceLead:
        "Resultados verificados en prospección Outbound B2B SaaS, cualificación Inbound B2C SaaS, marketing digital y emprendimiento.",
      filters: { all: "Todos", sales: "Ventas y BDR/SDR", growth: "Marketing y Proyecto" },
      askJarvisRole: "Preguntar a Jarvis sobre este puesto",
      educationTitle: "Formación Académica",
      educationLead:
        "Sólida ingeniería de negocios en París complementada con un semestre internacional 100 % en inglés en Londres.",
      capabilitiesTitle: "Herramientas, Idiomas y Disciplina",
      stackHeading: "Stack Comercial e IA",
      languagesHeading: "Idiomas de Trabajo",
      languagesDetail: [
        "Francés — Nativo",
        "Inglés — Nivel B2 (Erasmus en Londres)",
        "Asistente Jarvis — Habla Español, Inglés y Francés",
      ],
      activitiesHeading: "Mentalidad Competitiva",
      activitiesDetail: [
        "Fútbol — 10 años de práctica competitiva",
        "Pádel — Estrategia y agilidad",
        "Póker — Gestión del riesgo y temple",
      ],
      contactTitle: "Disponible para Septiembre 2026",
      contactLead:
        "Arthur está evaluando oportunidades de alternancia de 12 meses en Business Development o Ventas B2B a partir de septiembre de 2026 en París.",
      contactAvailability: "París · +33 6 28 90 17 59 · arthur.lambeau.pro@gmail.com",
      linkedinCta: "Ver en LinkedIn",
      cvModalTitle: "Arthur Lambeau — Curriculum Vitae",
      close: "Cerrar",
    },
  },
};
