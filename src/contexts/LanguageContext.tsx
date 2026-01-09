'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const translations = {
    en: {
      // Navbar
      home: 'Home',
      forAgents: 'For Agents',
      training: 'Training',
      getStarted: 'Get Started',
      
      // Hero
      heroTitle: 'Transform Your Real Estate Business with MARE Virtual Solutions',
      heroSubtitle: 'Connect with skilled global talent, streamline operations, and scale your business. Our comprehensive solutions empower realtors to focus on what matters most - closing deals.',
      getStartedBtn: 'Get Started',
      learnMoreBtn: 'Learn More',
      
      // Benefits
      benefitsTitle: 'Why Choose MARE Virtual Solutions?',
      benefitsSubtitle: 'We provide comprehensive solutions that address the real challenges faced by real estate professionals.',
      globalTalent: 'Global Talent Pool',
      globalTalentDesc: 'Access to skilled professionals from around the world, ready to support your business needs.',
      scalableSolutions: 'Scalable Solutions',
      scalableSolutionsDesc: 'Flexible services that grow with your business, from startup to enterprise level.',
      dedicatedSupport: 'Dedicated Support',
      dedicatedSupportDesc: 'Assistance and personalized service to ensure your success.',
      
      // Metrics
      metricsTitle: 'Transform Your Real Estate Business',
      metricsSubtitle: 'See how MARE Virtual Solutions is helping realtors scale their operations and increase revenue:',
      efficiencyIncrease: 'Increase in Efficiency',
      efficiencyDesc: 'Average time savings for realtors',
      moreDeals: 'More Deals Closed',
      dealsDesc: 'Capacity to handle multiple clients',
      costReduction: 'Cost Reduction',
      costDesc: 'Operational expenses savings',
      
      // Unlock Potential
      unlockTitle: 'Unlock Your Business Potential',
      unlockSubtitle: 'Focus on what you do best while we handle the operational details. Our comprehensive support allows you to scale your business without the overhead.',
      streamlinedOps: 'Streamlined operations and increased efficiency',
      globalTalentAccess: 'Access to global talent pool',
      support247: 'Support and monitoring',
      scalableGrowth: 'Scalable solutions for growth',
      
      // How It Works
      howItWorksTitle: 'How MARE Virtual Solutions Works for You',
      howItWorksSubtitle: 'A simple, transparent process to connect you with the perfect agent for your needs.',
      consultation: 'Consultation',
      consultationDesc: 'We discuss your specific needs and business goals to understand your requirements.',
      agentMatching: 'Agent Matching',
      agentMatchingDesc: 'We connect you with a selection of agents who have the skills and experience you\'re looking for.',
      onboardingSupport: 'Onboarding & Support',
      onboardingSupportDesc: 'We facilitate a smooth onboarding process and provide ongoing support to ensure success.',
      
      // Success Stories
      successStoriesTitle: 'Success Stories from Our Partners',
      successStoriesSubtitle: 'Discover how MARE Virtual Solutions has transformed the businesses of realtors across the country.',
      sarahName: 'Sarah Johnson',
      sarahRole: 'Top Producer, Miami',
      sarahQuote: 'My MARE Virtual Solutions agent is a game-changer. I\'ve been able to double my listings because I can focus on clients while my agent handles all the backend work. The seamless integration was incredible.',
      sarahCaseTitle: 'Case Summary:',
      sarahCaseDesc: 'MARE Virtual Solutions provided a dedicated agent who managed Sarah\'s CRM, scheduled appointments, and prepared listing presentations, freeing up 20+ hours per week for her.',
      
      michaelName: 'Michael Chen',
      michaelRole: 'Boutique Brokerage Owner, Austin',
      michaelQuote: 'As a small brokerage, we couldn\'t afford a full-time operations manager. MARE Virtual Solutions gave us access to top talent at a fraction of the cost. Our efficiency has skyrocketed.',
      michaelCaseTitle: 'Case Summary:',
      michaelCaseDesc: 'A MARE Virtual Solutions agent streamlined the brokerage\'s transaction coordination and digital marketing efforts, leading to a 40% increase in lead conversion within the first six months.',
      
      jessicaName: 'Jessica Rodriguez',
      jessicaRole: 'Luxury Market Specialist, LA',
      jessicaQuote: 'The level of professionalism and real estate knowledge my MARE Virtual Solutions agent possesses is outstanding. They are a true partner in my business, not just an assistant.',
      jessicaCaseTitle: 'Case Summary:',
      jessicaCaseDesc: 'Jessica\'s agent handled complex scheduling and client communication for her high-net-worth clientele, improving client satisfaction and generating more referral business.',
      
      // CTA
      ctaTitle: 'Ready to Transform Your Real Estate Business?',
      ctaSubtitle: 'Join MARE Virtual Solutions today and experience the difference of having a dedicated support team.',
      getStartedNow: 'Get Started Now',
      
             // Footer
       footerDescription: 'Connecting global talent with US real estate professionals to streamline operations and drive success.',
       quickLinks: 'Quick Links',
       solutions: 'Solutions',
       company: 'Company',
       support: 'Support',
       legal: 'Legal',
       privacy: 'Privacy Policy',
       terms: 'Terms of Service',
       copyright: '© 2025 MARE Virtual Solutions. All rights reserved.',
       
       // Additional translations
       forRealtors: 'For Realtors',
       trainingPrograms: 'Training Programs',
       aboutUs: 'About Us',
       careers: 'Careers',
       blog: 'Blog',
       contactUs: 'Contact Us',
       faq: 'FAQ',
       helpCenter: 'Help Center',
       
       // For Agents Page
       forAgentsHeroTitle: 'Launch Your Career as a Real Estate Agent',
       forAgentsHeroSubtitle: 'Join a dynamic team, receive world-class training, and support top US realtors. Your journey to a successful real estate career starts here.',
       forAgentsWhyBuildTitle: 'Why Build Your Career with MARE Virtual Solutions?',
       forAgentsWhyBuildSubtitle: 'We invest in our agents\' success with comprehensive training, competitive benefits, and a supportive environment.',
       comprehensiveTraining: 'Comprehensive Training',
       comprehensiveTrainingDesc: 'Our in-depth training program equips you with the skills to excel, from client communication to transaction coordination.',
       careerGrowth: 'Career Growth',
       careerGrowthDesc: 'We provide clear paths for advancement, empowering you to grow your career and take on new challenges.',
       globalOpportunities: 'Global Opportunities',
       globalOpportunitiesDesc: 'Work with US-based realtors and gain international experience while building your professional network.',
       agentsTrained: 'Agents Trained',
       realtorPartnerships: 'Realtor Partnerships',
       successfulTransactions: 'Successful Transactions',
       
       // For Training Page
       forTrainingHeroTitle: 'Elevate Your Real Estate Career with MARE Virtual Solutions Training',
       forTrainingHeroSubtitle: 'Our comprehensive training program equips you with the skills and knowledge to excel as a real estate support professional. Learn from industry experts and gain a competitive edge in the market.',
       enrollNow: 'Enroll Now',
       trainingModulesTitle: 'Comprehensive Training Modules',
       trainingModulesSubtitle: 'Our structured curriculum covers all aspects of real estate support, from fundamentals to advanced techniques.',
       whatYouLearnTitle: 'What You\'ll Learn',
       whatYouLearnSubtitle: 'Master the essential skills needed to succeed as a real estate support professional.',
       readyToStart: 'Ready to Start Your Training Journey?',
       readyToStartSubtitle: 'Join thousands of professionals who have transformed their careers with our comprehensive training program.',
       
       // Training Modules
       marketAnalysis: 'Market Analysis and Research',
       marketAnalysisDesc: 'Understand market trends, analyze data, and identify opportunities.',
       clientCommunication: 'Client Communication & Management',
       clientCommunicationDesc: 'Master effective communication, build rapport, and manage client expectations.',
       administrativeTasks: 'Administrative and Operational Tasks',
       administrativeTasksDesc: 'Streamline administrative processes, manage schedules, and ensure smooth operations.',
       marketingLeadGen: 'Marketing and Lead Generation',
       marketingLeadGenDesc: 'Develop marketing campaigns, generate leads, and promote properties effectively.',
       financialManagement: 'Financial Management for Real Estate',
       financialManagementDesc: 'Manage finances, track expenses, and ensure financial compliance in real estate transactions.',
       negotiationClosing: 'Negotiation and Closing Strategies',
       negotiationClosingDesc: 'Hone negotiation skills, handle objections, and successfully close deals.',
       
       // What You'll Learn
       whatYouLearnSubtitle2: 'Our training program covers a wide range of essential topics, ensuring you\'re well-prepared for your role as a real estate support professional. You\'ll gain practical skills and knowledge in areas such as:',
       marketDynamics: 'Real estate market dynamics and trends',
       effectiveCommunication: 'Effective communication and client interaction',
       adminTasks: 'Administrative tasks and operational efficiency',
       marketingStrategies: 'Marketing strategies and lead generation techniques',
       financialManagementLearn: 'Financial management in real estate transactions',
       negotiationTactics: 'Negotiation and closing tactics',
       
       // Training Benefits
       trainingBenefitsTitle: 'Benefits of Our Training',
       industryCertification: 'Industry-Recognized Certification',
       industryCertificationDesc: 'Earn a certification that validates your skills and enhances your credibility.',
       expertInstructors: 'Expert Instructors and Mentors',
       expertInstructorsDesc: 'Learn from experienced professionals who provide valuable insights and guidance.',
       flexibleLearning: 'Flexible and Self-Paced Learning',
       flexibleLearningDesc: 'Study at your own pace with our flexible online platform, fitting training into your schedule.',
       careerAdvancement: 'Career Advancement Opportunities',
       careerAdvancementDesc: 'Gain the knowledge and skills needed to advance your career and take on new challenges.',
       
       // Careers Page
       careersTitle: 'Join Our Team',
       careersSubtitle: 'Build your career with MARE Virtual Solutions and work with top US clients from Cochabamba, Bolivia.',
       digitalMarketingTitle: 'Digital Marketing Specialists for U.S. Clients',
       digitalMarketingDesc: 'Are you passionate about digital marketing and looking to expand your career with international clients? Join MARE Virtual Solutions and collaborate with top real estate and business professionals in the United States—all from Cochabamba!',
       virtualAssistantTitle: 'Virtual Assistants for U.S. Real Estate Clients',
       virtualAssistantDesc: 'Do you have experience supporting real estate operations and want to grow your career internationally? Join MARE Virtual Solutions and work with top U.S. real estate professionals from Cochabamba!',
       weAreSeeking: 'We\'re Seeking:',
       whatWeOffer: 'What We Offer:',
       requirements: 'Requirements:',
       location: 'Location:',
       applyNow: 'Apply Now!',
       applyInstructions: 'Send your CV in English and EF Test Results (www.efset.org) to: marevirtualsolutions@gmail.com',
       digitalMarketingCTA: 'Don\'t miss the chance to boost your Digital Marketing career with U.S. clients!',
       virtualAssistantCTA: 'Take your career as a Real Estate Virtual Assistant to the next level working with U.S. clients!',
       
       // Digital Marketing Requirements
       socialMediaExp: 'Experience managing social media (Facebook, Instagram, LinkedIn, TikTok)',
       seoSemKnowledge: 'Knowledge of SEO/SEM and online advertising (Google Ads, Meta Ads)',
       emailMarketingSkills: 'Skills with email marketing and CRM tools',
       contentCreation: 'Content creation and copywriting abilities',
       englishCommunication: 'Strong English communication skills (written and spoken)',
       professionalTraits: 'Proactive, organized, and results-driven professionals',
       
       // Virtual Assistant Requirements
       vaExperience: 'Experience as a Virtual Assistant, preferably in real estate',
       crmSkills: 'Strong skills in CRM platforms (KVCore, Follow Up Boss, Salesforce, Zoho, etc.)',
       mlsKnowledge: 'Familiarity with MLS listings, property research, and transaction coordination',
       communicationManagement: 'Ability to manage emails, calendars, and client communications',
       socialMediaManagement: 'Knowledge of social media management for real estate',
       detailOriented: 'Proactive, organized, and detail-oriented professionals',
       
       // What We Offer
       internationalClients: 'Work with international U.S. clients',
       competitiveSalary: 'Competitive salary',
       professionalGrowth: 'Opportunities for professional growth and training',
       flexibleWork: 'Flexible work environment',
       globalTeam: 'Be part of a growing global team',
       
       // Technical Requirements
       laptopRequirements: 'Laptop with a minimum Intel i3 processor, 8 GB RAM, and a 1080p webcam',
       headsetRequirements: 'USB headset with built-in microphone suitable for professional communication',
       englishCertificate: 'Valid PDF English proficiency certificate (serves as formal proof of language competency for this position)',
       efsetTest: 'https://www.efset.org/ (50min test)',
       fullTimeAvailability: 'Full-time availability: 8 working hours per day',
       cochabambaLocation: 'Cochabamba, Bolivia (On Site)',
       
       // Contact Us Page
       contactUsTitle: 'Contact Us',
       contactUsSubtitle: 'Get in touch with our team. We\'re here to help you transform your real estate business.',
       getInTouch: 'Get in Touch',
       contactDescription: 'Ready to transform your real estate business? Have questions about our services? We\'d love to hear from you.',
       emailUs: 'Email Us',
       emailAddress: 'marevirtualsolutions@gmail.com',
       emailDescription: 'Send us an email and we\'ll get back to you within 24 hours.',
       businessHours: 'Business Hours',
       businessHoursDesc: 'Monday - Friday: 9:00 AM - 6:00 PM (CST)',
       responseTime: 'Response Time',
       responseTimeDesc: 'We typically respond within 24 hours',
       contactLocation: 'Location',
       contactLocationDesc: 'Cochabamba, Bolivia',
       contactReadyToStart: 'Ready to Get Started?',
       contactReadyToStartDesc: 'Don\'t wait to transform your real estate business. Contact us today and let\'s discuss how we can help you succeed.',
       sendEmail: 'Send Email',
      contactInfo: 'Contact Information',
      
      // Legal Page
      legalTitle: 'Legal Terms',
      legalSubtitle: 'Terms of Service and Privacy Policy',
      legalOwnership: 'Ownership',
      legalOwnershipText: 'This website is owned and operated by MARE VIRTUAL SOLUTIONS, a company providing professional Virtual Assistant services for clients. By accessing or using our website, you agree to comply with the terms set out below.',
      legalUseOfInformation: 'Use of Information',
      legalUseOfInformationText: 'All content on this website (text, images, graphics, logos, and materials) is the property of MARE VIRTUAL SOLUTIONS and may not be copied, distributed, or used without prior written consent.',
      legalPrivacy: 'Privacy',
      legalPrivacyRespect: 'We respect your privacy and are committed to protecting your personal data.',
      legalPrivacyCollection: 'When you contact us or apply for a position, we may collect basic information such as your name, email, phone number, and CV.',
      legalPrivacyUsage: 'Your data will only be used to provide services, respond to inquiries, or process job applications.',
      legalPrivacySharing: 'We do not sell, rent, or share your information with third parties, except when required by law.',
      legalCookies: 'Cookies',
      legalCookiesText: 'Our website may use cookies to improve user experience and analyze website traffic. You can disable cookies in your browser settings if you prefer.',
      legalSecurity: 'Security',
      legalSecurityText: 'We take reasonable measures to protect your personal information from unauthorized access, disclosure, or misuse. However, no method of transmission online is 100% secure.',
      legalExternalLinks: 'External Links',
      legalExternalLinksText: 'Our website may include links to third-party websites. We are not responsible for the privacy practices or content of those external sites.',
      
      // Terms and Conditions Page
      termsTitle: 'Terms and Conditions',
      termsSubtitle: 'Please read these terms carefully before using our services',
      termsAcceptance: 'Acceptance of Terms',
      termsAcceptanceText: 'By accessing and using this website and our services, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our website or services.',
      termsConfidentiality: 'Confidentiality',
      termsConfidentialityText: 'We maintain strict confidentiality regarding all client information and business activities. Clients are also expected to respect our confidentiality and any agreements signed (Non-Disclosure, Non-Compete, etc.).',
      termsPayments: 'Payments & Refunds',
      termsPaymentsText: 'Payment terms will be agreed upon before the start of services. Refunds are not guaranteed and may be considered only under exceptional circumstances, at the company\'s discretion.',
      termsLiability: 'Limitation of Liability',
      termsLiabilityText: 'While we strive to provide professional and high-quality services, MARE VIRTUAL SOLUTIONS is not liable for any indirect, incidental, or consequential damages arising from the use of our services or website.',
      termsModifications: 'Modifications',
      termsModificationsText: 'We reserve the right to update or modify these Terms & Conditions at any time. Updates will be posted on this page, and continued use of our services indicates acceptance of the changes.',
      
      // Navigation
      backToHome: 'Back to Home'
    },
    es: {
      // Navbar
      home: 'Inicio',
      forAgents: 'Para Agentes',
      training: 'Entrenamiento',
      getStarted: 'Comenzar',
      
      // Hero
      heroTitle: 'Transforma tu Negocio Inmobiliario con MARE Virtual Solutions',
      heroSubtitle: 'Conecta con talento global calificado, optimiza operaciones y escala tu negocio. Nuestras soluciones integrales empoderan a los agentes inmobiliarios para enfocarse en lo más importante: cerrar tratos.',
      getStartedBtn: 'Comenzar',
      learnMoreBtn: 'Saber Más',
      
      // Benefits
      benefitsTitle: '¿Por qué Elegir MARE Virtual Solutions?',
      benefitsSubtitle: 'Proporcionamos soluciones integrales que abordan los verdaderos desafíos que enfrentan los profesionales inmobiliarios.',
      globalTalent: 'Pool de Talento Global',
      globalTalentDesc: 'Acceso a profesionales calificados de todo el mundo, listos para apoyar las necesidades de tu negocio.',
      scalableSolutions: 'Soluciones Escalables',
      scalableSolutionsDesc: 'Servicios flexibles que crecen con tu negocio, desde nivel inicial hasta empresarial.',
      dedicatedSupport: 'Soporte Dedicado',
      dedicatedSupportDesc: 'Asistencia y servicio personalizado para asegurar tu éxito.',
      
      // Metrics
      metricsTitle: 'Transforma tu Negocio Inmobiliario',
      metricsSubtitle: 'Mira cómo MARE Virtual Solutions está ayudando a los agentes inmobiliarios a escalar sus operaciones e incrementar ingresos:',
      efficiencyIncrease: 'Incremento en Eficiencia',
      efficiencyDesc: 'Ahorro promedio de tiempo para agentes',
      moreDeals: 'Más Tratos Cerrados',
      dealsDesc: 'Capacidad para manejar múltiples clientes',
      costReduction: 'Reducción de Costos',
      costDesc: 'Ahorros en gastos operativos',
      
      // Unlock Potential
      unlockTitle: 'Desbloquea el Potencial de tu Negocio',
      unlockSubtitle: 'Enfócate en lo que haces mejor mientras nosotros manejamos los detalles operativos. Nuestro soporte integral te permite escalar tu negocio sin sobrecarga.',
      streamlinedOps: 'Operaciones optimizadas y mayor eficiencia',
      globalTalentAccess: 'Acceso al pool de talento global',
      support247: 'Soporte y monitoreo',
      scalableGrowth: 'Soluciones escalables para el crecimiento',
      
      // How It Works
      howItWorksTitle: 'Cómo Funciona MARE Virtual Solutions para Ti',
      howItWorksSubtitle: 'Un proceso simple y transparente para conectarte con el agente perfecto para tus necesidades.',
      consultation: 'Consulta',
      consultationDesc: 'Discutimos tus necesidades específicas y objetivos de negocio para entender tus requerimientos.',
      agentMatching: 'Emparejamiento de Agentes',
      agentMatchingDesc: 'Te conectamos con una selección de agentes que tienen las habilidades y experiencia que buscas.',
      onboardingSupport: 'Integración y Soporte',
      onboardingSupportDesc: 'Facilitamos un proceso de integración fluido y proporcionamos soporte continuo para asegurar el éxito.',
      
      // Success Stories
      successStoriesTitle: 'Historias de Éxito de Nuestros Socios',
      successStoriesSubtitle: 'Descubre cómo MARE Virtual Solutions ha transformado los negocios de agentes inmobiliarios en todo el país.',
      sarahName: 'Sarah Johnson',
      sarahRole: 'Productora Principal, Miami',
      sarahQuote: 'Mi agente de MARE Virtual Solutions es un cambio de juego. He podido duplicar mis listados porque puedo enfocarme en los clientes mientras mi agente maneja todo el trabajo de respaldo. La integración perfecta fue increíble.',
      sarahCaseTitle: 'Resumen del Caso:',
      sarahCaseDesc: 'MARE Virtual Solutions proporcionó un agente dedicado que gestionó el CRM de Sarah, programó citas y preparó presentaciones de listados, liberando más de 20 horas por semana para ella.',
      
      michaelName: 'Michael Chen',
      michaelRole: 'Propietario de Correduría Boutique, Austin',
      michaelQuote: 'Como una correduría pequeña, no podíamos permitirnos un gerente de operaciones de tiempo completo. MARE Virtual Solutions nos dio acceso a talento de primer nivel a una fracción del costo. Nuestra eficiencia se ha disparado.',
      michaelCaseTitle: 'Resumen del Caso:',
      michaelCaseDesc: 'Un agente de MARE Virtual Solutions optimizó la coordinación de transacciones y los esfuerzos de marketing digital de la correduría, lo que llevó a un aumento del 40% en la conversión de leads en los primeros seis meses.',
      
      jessicaName: 'Jessica Rodriguez',
      jessicaRole: 'Especialista en Mercado de Lujo, LA',
      jessicaQuote: 'El nivel de profesionalismo y conocimiento inmobiliario que posee mi agente de MARE Virtual Solutions es excepcional. Son un verdadero socio en mi negocio, no solo un asistente.',
      jessicaCaseTitle: 'Resumen del Caso:',
      jessicaCaseDesc: 'El agente de Jessica manejó la programación compleja y la comunicación con clientes para su clientela de alto patrimonio neto, mejorando la satisfacción del cliente y generando más negocios de referencias.',
      
      // CTA
      ctaTitle: '¿Listo para Transformar tu Negocio Inmobiliario?',
      ctaSubtitle: 'Únete a MARE Virtual Solutions hoy y experimenta la diferencia de tener un equipo de soporte dedicado.',
      getStartedNow: 'Comenzar Ahora',
      
             // Footer
       footerDescription: 'Conectando talento global con profesionales inmobiliarios de EE.UU. para optimizar operaciones e impulsar el éxito.',
       quickLinks: 'Enlaces Rápidos',
       solutions: 'Soluciones',
       company: 'Empresa',
       support: 'Soporte',
       legal: 'Legal',
       privacy: 'Política de Privacidad',
       terms: 'Términos de Servicio',
       copyright: '© 2025 MARE Virtual Solutions. Todos los derechos reservados.',
       
       // Additional translations
       forRealtors: 'Para Agentes Inmobiliarios',
       trainingPrograms: 'Programas de Entrenamiento',
       aboutUs: 'Acerca de Nosotros',
       careers: 'Carreras',
       blog: 'Blog',
       contactUs: 'Contáctanos',
       faq: 'Preguntas Frecuentes',
       helpCenter: 'Centro de Ayuda',
       
       // For Agents Page
       forAgentsHeroTitle: 'Lanza tu Carrera como Agente Inmobiliario',
       forAgentsHeroSubtitle: 'Únete a un equipo dinámico, recibe entrenamiento de clase mundial y apoya a los mejores agentes inmobiliarios de EE.UU. Tu viaje hacia una carrera exitosa en bienes raíces comienza aquí.',
       forAgentsWhyBuildTitle: '¿Por qué Construir tu Carrera con MARE Virtual Solutions?',
       forAgentsWhyBuildSubtitle: 'Invertimos en el éxito de nuestros agentes con entrenamiento integral, beneficios competitivos y un ambiente de apoyo.',
       comprehensiveTraining: 'Entrenamiento Integral',
       comprehensiveTrainingDesc: 'Nuestro programa de entrenamiento profundo te equipa con las habilidades para sobresalir, desde comunicación con clientes hasta coordinación de transacciones.',
       careerGrowth: 'Crecimiento Profesional',
       careerGrowthDesc: 'Proporcionamos caminos claros para el avance, empoderándote para hacer crecer tu carrera y asumir nuevos desafíos.',
       globalOpportunities: 'Oportunidades Globales',
       globalOpportunitiesDesc: 'Trabaja con agentes inmobiliarios de EE.UU. y gana experiencia internacional mientras construyes tu red profesional.',
       agentsTrained: 'Agentes Entrenados',
       realtorPartnerships: 'Asociaciones con Agentes',
       successfulTransactions: 'Transacciones Exitosas',
       
       // For Training Page
       forTrainingHeroTitle: 'Eleva tu Carrera Inmobiliaria con el Entrenamiento de MARE Virtual Solutions',
       forTrainingHeroSubtitle: 'Nuestro programa de entrenamiento integral te equipa con las habilidades y conocimientos para sobresalir como profesional de soporte inmobiliario. Aprende de expertos de la industria y gana una ventaja competitiva en el mercado.',
       enrollNow: 'Inscribirse Ahora',
       trainingModulesTitle: 'Módulos de Entrenamiento Integral',
       trainingModulesSubtitle: 'Nuestro currículo estructurado cubre todos los aspectos del soporte inmobiliario, desde fundamentos hasta técnicas avanzadas.',
       whatYouLearnTitle: 'Lo que Aprenderás',
       whatYouLearnSubtitle: 'Domina las habilidades esenciales necesarias para tener éxito como profesional de soporte inmobiliario.',
       readyToStart: '¿Listo para Comenzar tu Viaje de Entrenamiento?',
       readyToStartSubtitle: 'Únete a miles de profesionales que han transformado sus carreras con nuestro programa de entrenamiento integral.',
       
       // Training Modules
       marketAnalysis: 'Análisis de Mercado e Investigación',
       marketAnalysisDesc: 'Comprende las tendencias del mercado, analiza datos e identifica oportunidades.',
       clientCommunication: 'Comunicación y Gestión de Clientes',
       clientCommunicationDesc: 'Domina la comunicación efectiva, construye relaciones y gestiona las expectativas de los clientes.',
       administrativeTasks: 'Tareas Administrativas y Operativas',
       administrativeTasksDesc: 'Optimiza los procesos administrativos, gestiona horarios y asegura operaciones fluidas.',
       marketingLeadGen: 'Marketing y Generación de Leads',
       marketingLeadGenDesc: 'Desarrolla campañas de marketing, genera leads y promociona propiedades efectivamente.',
       financialManagement: 'Gestión Financiera para Bienes Raíces',
       financialManagementDesc: 'Gestiona finanzas, rastrea gastos y asegura el cumplimiento financiero en transacciones inmobiliarias.',
       negotiationClosing: 'Estrategias de Negociación y Cierre',
       negotiationClosingDesc: 'Perfecciona habilidades de negociación, maneja objeciones y cierra tratos exitosamente.',
       
       // What You'll Learn
       whatYouLearnSubtitle2: 'Nuestro programa de entrenamiento cubre una amplia gama de temas esenciales, asegurando que estés bien preparado para tu rol como profesional de soporte inmobiliario. Obtendrás habilidades prácticas y conocimientos en áreas como:',
       marketDynamics: 'Dinámicas y tendencias del mercado inmobiliario',
       effectiveCommunication: 'Comunicación efectiva e interacción con clientes',
       adminTasks: 'Tareas administrativas y eficiencia operativa',
       marketingStrategies: 'Estrategias de marketing y técnicas de generación de leads',
       financialManagementLearn: 'Gestión financiera en transacciones inmobiliarias',
       negotiationTactics: 'Tácticas de negociación y cierre',
       
       // Training Benefits
       trainingBenefitsTitle: 'Beneficios de Nuestro Entrenamiento',
       industryCertification: 'Certificación Reconocida por la Industria',
       industryCertificationDesc: 'Obtén una certificación que valide tus habilidades y mejore tu credibilidad.',
       expertInstructors: 'Instructores y Mentores Expertos',
       expertInstructorsDesc: 'Aprende de profesionales experimentados que proporcionan perspectivas valiosas y orientación.',
       flexibleLearning: 'Aprendizaje Flexible y a tu Propio Ritmo',
       flexibleLearningDesc: 'Estudia a tu propio ritmo con nuestra plataforma en línea flexible, adaptando el entrenamiento a tu horario.',
       careerAdvancement: 'Oportunidades de Avance Profesional',
       careerAdvancementDesc: 'Obtén el conocimiento y las habilidades necesarias para avanzar en tu carrera y asumir nuevos desafíos.',
       
       // Careers Page
       careersTitle: 'Únete a Nuestro Equipo',
       careersSubtitle: 'Construye tu carrera con MARE Virtual Solutions y trabaja con los mejores clientes de EE.UU. desde Cochabamba, Bolivia.',
       digitalMarketingTitle: 'Especialistas en Marketing Digital para Clientes de EE.UU.',
       digitalMarketingDesc: '¿Eres apasionado del marketing digital y buscas expandir tu carrera con clientes internacionales? Únete a MARE Virtual Solutions y colabora con los mejores profesionales inmobiliarios y de negocios de Estados Unidos—¡todo desde Cochabamba!',
       virtualAssistantTitle: 'Asistentes Virtuales para Clientes Inmobiliarios de EE.UU.',
       virtualAssistantDesc: '¿Tienes experiencia apoyando operaciones inmobiliarias y quieres hacer crecer tu carrera internacionalmente? Únete a MARE Virtual Solutions y trabaja con los mejores profesionales inmobiliarios de EE.UU. desde Cochabamba!',
       weAreSeeking: 'Estamos Buscando:',
       whatWeOffer: 'Lo que Ofrecemos:',
       requirements: 'Requisitos:',
       location: 'Ubicación:',
       applyNow: '¡Aplica Ahora!',
       applyInstructions: 'Envía tu CV en inglés y Resultados del Test EF (www.efset.org) a: marevirtualsolutions@gmail.com',
       digitalMarketingCTA: '¡No te pierdas la oportunidad de impulsar tu carrera en Marketing Digital con clientes de EE.UU.!',
       virtualAssistantCTA: '¡Lleva tu carrera como Asistente Virtual Inmobiliario al siguiente nivel trabajando con clientes de EE.UU.!',
       
       // Digital Marketing Requirements
       socialMediaExp: 'Experiencia gestionando redes sociales (Facebook, Instagram, LinkedIn, TikTok)',
       seoSemKnowledge: 'Conocimiento de SEO/SEM y publicidad online (Google Ads, Meta Ads)',
       emailMarketingSkills: 'Habilidades con email marketing y herramientas CRM',
       contentCreation: 'Habilidades de creación de contenido y copywriting',
       englishCommunication: 'Fuertes habilidades de comunicación en inglés (escrito y hablado)',
       professionalTraits: 'Profesionales proactivos, organizados y orientados a resultados',
       
       // Virtual Assistant Requirements
       vaExperience: 'Experiencia como Asistente Virtual, preferiblemente en bienes raíces',
       crmSkills: 'Fuertes habilidades en plataformas CRM (KVCore, Follow Up Boss, Salesforce, Zoho, etc.)',
       mlsKnowledge: 'Familiaridad con listados MLS, investigación de propiedades y coordinación de transacciones',
       communicationManagement: 'Habilidad para gestionar emails, calendarios y comunicaciones con clientes',
       socialMediaManagement: 'Conocimiento de gestión de redes sociales para bienes raíces',
       detailOriented: 'Profesionales proactivos, organizados y orientados al detalle',
       
       // What We Offer
       internationalClients: 'Trabajar con clientes internacionales de EE.UU.',
       competitiveSalary: 'Salario competitivo',
       professionalGrowth: 'Oportunidades de crecimiento profesional y entrenamiento',
       flexibleWork: 'Ambiente de trabajo flexible',
       globalTeam: 'Ser parte de un equipo global en crecimiento',
       
       // Technical Requirements
       laptopRequirements: 'Laptop con procesador Intel i3 mínimo, 8 GB RAM y webcam 1080p',
       headsetRequirements: 'Audífonos USB con micrófono incorporado adecuado para comunicación profesional',
       englishCertificate: 'Certificado válido de competencia en inglés en PDF (sirve como prueba formal de competencia lingüística para esta posición)',
       efsetTest: 'https://www.efset.org/ (prueba de 50min)',
       fullTimeAvailability: 'Disponibilidad de tiempo completo: 8 horas de trabajo por día',
       cochabambaLocation: 'Cochabamba, Bolivia (En Sitio)',
       
       // Contact Us Page
       contactUsTitle: 'Contáctanos',
       contactUsSubtitle: 'Ponte en contacto con nuestro equipo. Estamos aquí para ayudarte a transformar tu negocio inmobiliario.',
       getInTouch: 'Ponte en Contacto',
       contactDescription: '¿Listo para transformar tu negocio inmobiliario? ¿Tienes preguntas sobre nuestros servicios? Nos encantaría saber de ti.',
       emailUs: 'Envíanos un Email',
       emailAddress: 'marevirtualsolutions@gmail.com',
       emailDescription: 'Envíanos un email y te responderemos dentro de 24 horas.',
       businessHours: 'Horario de Atención',
       businessHoursDesc: 'Lunes - Viernes: 9:00 AM - 6:00 PM (CST)',
       responseTime: 'Tiempo de Respuesta',
       responseTimeDesc: 'Típicamente respondemos dentro de 24 horas',
       contactLocation: 'Ubicación',
       contactLocationDesc: 'Cochabamba, Bolivia',
       contactReadyToStart: '¿Listo para Comenzar?',
       contactReadyToStartDesc: 'No esperes para transformar tu negocio inmobiliario. Contáctanos hoy y discutamos cómo podemos ayudarte a tener éxito.',
       sendEmail: 'Enviar Email',
      contactInfo: 'Información de Contacto',
      
      // Legal Page
      legalTitle: 'Términos Legales',
      legalSubtitle: 'Términos de Servicio y Política de Privacidad',
      legalOwnership: 'Propiedad',
      legalOwnershipText: 'Este sitio web es propiedad y está operado por MARE VIRTUAL SOLUTIONS, una empresa que proporciona servicios profesionales de Asistente Virtual para clientes. Al acceder o usar nuestro sitio web, aceptas cumplir con los términos establecidos a continuación.',
      legalUseOfInformation: 'Uso de la Información',
      legalUseOfInformationText: 'Todo el contenido de este sitio web (texto, imágenes, gráficos, logotipos y materiales) es propiedad de MARE VIRTUAL SOLUTIONS y no puede ser copiado, distribuido o usado sin consentimiento previo por escrito.',
      legalPrivacy: 'Privacidad',
      legalPrivacyRespect: 'Respetamos tu privacidad y estamos comprometidos a proteger tus datos personales.',
      legalPrivacyCollection: 'Cuando nos contactas o aplicas para una posición, podemos recopilar información básica como tu nombre, email, número de teléfono y CV.',
      legalPrivacyUsage: 'Tus datos solo se utilizarán para proporcionar servicios, responder consultas o procesar aplicaciones de trabajo.',
      legalPrivacySharing: 'No vendemos, alquilamos o compartimos tu información con terceros, excepto cuando sea requerido por ley.',
      legalCookies: 'Cookies',
      legalCookiesText: 'Nuestro sitio web puede usar cookies para mejorar la experiencia del usuario y analizar el tráfico del sitio web. Puedes deshabilitar las cookies en la configuración de tu navegador si lo prefieres.',
      legalSecurity: 'Seguridad',
      legalSecurityText: 'Tomamos medidas razonables para proteger tu información personal del acceso no autorizado, divulgación o mal uso. Sin embargo, ningún método de transmisión en línea es 100% seguro.',
      legalExternalLinks: 'Enlaces Externos',
      legalExternalLinksText: 'Nuestro sitio web puede incluir enlaces a sitios web de terceros. No somos responsables de las prácticas de privacidad o contenido de esos sitios externos.',
      
      // Terms and Conditions Page
      termsTitle: 'Términos y Condiciones',
      termsSubtitle: 'Por favor lee estos términos cuidadosamente antes de usar nuestros servicios',
      termsAcceptance: 'Aceptación de Términos',
      termsAcceptanceText: 'Al acceder y usar este sitio web y nuestros servicios, aceptas estar sujeto a estos Términos y Condiciones. Si no estás de acuerdo, por favor no uses nuestro sitio web o servicios.',
      termsConfidentiality: 'Confidencialidad',
      termsConfidentialityText: 'Mantenemos estricta confidencialidad respecto a toda la información del cliente y actividades comerciales. Los clientes también deben respetar nuestra confidencialidad y cualquier acuerdo firmado (No Divulgación, No Competencia, etc.).',
      termsPayments: 'Pagos y Reembolsos',
      termsPaymentsText: 'Los términos de pago se acordarán antes del inicio de los servicios. Los reembolsos no están garantizados y solo pueden considerarse bajo circunstancias excepcionales, a discreción de la empresa.',
      termsLiability: 'Limitación de Responsabilidad',
      termsLiabilityText: 'Aunque nos esforzamos por proporcionar servicios profesionales y de alta calidad, MARE VIRTUAL SOLUTIONS no es responsable por daños indirectos, incidentales o consecuentes que surjan del uso de nuestros servicios o sitio web.',
      termsModifications: 'Modificaciones',
      termsModificationsText: 'Nos reservamos el derecho de actualizar o modificar estos Términos y Condiciones en cualquier momento. Las actualizaciones se publicarán en esta página, y el uso continuo de nuestros servicios indica la aceptación de los cambios.',
      
      // Navigation
      backToHome: 'Volver al Inicio'
    }
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
