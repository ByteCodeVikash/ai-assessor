import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Translation data
const translations = {
  en: {
    // Navigation
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    pricing: 'Pricing',
    community: 'Community',
    contact: 'Contact',
    
    // Hero Section
    heroTitle: "Canada's First Real Estate Community Driven Valuation Platform",
    heroSubtitle: 'Leveraging AI and community intelligence to provide accurate property and crop valuations across Canada',
    getValuation: 'Get AI Valuation',
    ourServices: 'Explore AI Services',
    viewPricing: 'View Pricing',
    
    // Property Valuation Tool
    instantValuation: 'Get Instant AI Property Valuation',
    propertyType: 'Property Type',
    location: 'Location',
    locationPlaceholder: 'Enter address or postal code',
    residential: 'Residential',
    commercial: 'Commercial',
    agricultural: 'Agricultural',
    industrial: 'Industrial',
    calculating: 'AI Calculating...',
    
    // Results
    valuationComplete: 'AI Valuation Complete',
    confidence: 'Confidence',
    marketTrend: 'Market Trend',
    updated: 'Updated',
    detailedReport: 'Get Detailed Report',
    
    // Market Data
    livePrices: 'Live Agricultural Prices (CAD/bushel)',
    marketStats: 'Market Statistics',
    propertiesValued: 'Properties Valued',
    acresAssessed: 'Acres Assessed',
    activeUsers: 'Active Users',
    accuracyRate: 'Accuracy Rate',
    
    // Community
    communityNetwork: 'Community Network',
    activeContributors: 'Active Contributors',
    dataPointsShared: 'Data Points Shared',
    earnRewards: 'Earn rewards by contributing market data',
    
    // Features
    whyChoose: 'Why Choose AI Assessor',
    featuresSubtitle: 'Our platform combines cutting-edge AI technology with community insights to deliver the most accurate valuations',
    aiPowered: 'AI-Powered Valuations',
    aiDescription: 'Our advanced ML models analyze thousands of data points to provide accurate property and crop valuations with 95% accuracy.',
    communityDriven: 'Community Driven',
    communityDescription: 'Benefit from the collective intelligence of farmers, real estate experts, and local community members across Canada.',
    realTimeData: 'Real-Time Data',
    realTimeDescription: 'Get access to real-time market data, price fluctuations, and trends for informed decision making.',
    
    // Footer
    stayUpdated: 'Stay Updated with Market Insights',
    newsletterDescription: 'Get the latest agricultural market data, real estate trends, and AI-powered insights delivered to your inbox.',
    emailPlaceholder: 'Enter your email address',
    subscribe: 'Subscribe',
    subscriptionSuccess: 'Successfully subscribed! Welcome to our community.',
    followJourney: 'Follow Our Journey',
    
    // Contact
    headOffice: 'Head Office',
    phoneSupport: 'Phone Support',
    emailUs: 'Email Us',
    
    // AI Indicators
    aiEngineActive: 'AI Engine Active',
    realTimeDataIndicator: 'Real-time Data',
    accuracyIndicator: '95%+ Accuracy',
    
    // Additional Translations
    signIn: 'Sign In',
    getStarted: 'Get Started',
    searchPlaceholder: 'Search properties, crops, or ask AI...',
    popularSearches: 'Popular Searches',
    
    // Services Page
    ourAiServices: 'Our AI-Powered Services',
    comprehensiveServices: 'Comprehensive valuation solutions powered by artificial intelligence and community intelligence',
    
    // About Page
    ourMission: 'Our Mission',
    ourVision: 'Our Vision',
    ourValues: 'Our Values',
    missionText: 'To revolutionize property and agricultural valuations through AI technology and community intelligence, making accurate assessments accessible to everyone across Canada.',
    visionText: 'To become the most trusted and comprehensive valuation platform in North America, setting new standards for accuracy and transparency in real estate and agricultural assessments.',
    valuesText: 'Transparency, accuracy, community collaboration, and innovation drive everything we do. We believe in empowering users with data-driven insights.',
    
    // Contact Page
    contactExpertTeam: 'Contact Our Expert Team',
    contactDescription: 'Get in touch with our valuation specialists and technical support team',
    speakExperts: 'Speak directly with our valuation experts',
    emailQuestions: 'Send us your questions and we\'ll respond within 24 hours',
    visitHeadquarters: 'Visit our headquarters in Toronto'
  },
  fr: {
    // Navigation
    home: 'Accueil',
    about: 'À propos',
    services: 'Services',
    pricing: 'Tarification',
    community: 'Communauté',
    contact: 'Contact',
    
    // Hero Section
    heroTitle: "Première plateforme d'évaluation immobilière communautaire du Canada",
    heroSubtitle: "Exploiter l'IA et l'intelligence communautaire pour fournir des évaluations précises de propriétés et de cultures à travers le Canada",
    getValuation: 'Obtenir une évaluation IA',
    ourServices: 'Explorer les services IA',
    viewPricing: 'Voir les tarifs',
    
    // Property Valuation Tool
    instantValuation: 'Obtenir une évaluation instantanée par IA',
    propertyType: 'Type de propriété',
    location: 'Emplacement',
    locationPlaceholder: 'Entrez une adresse ou un code postal',
    residential: 'Résidentiel',
    commercial: 'Commercial',
    agricultural: 'Agricole',
    industrial: 'Industriel',
    calculating: 'IA en calcul...',
    
    // Results
    valuationComplete: 'Évaluation IA terminée',
    confidence: 'Confiance',
    marketTrend: 'Tendance du marché',
    updated: 'Mis à jour',
    detailedReport: 'Obtenir un rapport détaillé',
    
    // Market Data
    livePrices: 'Prix agricoles en temps réel (CAD/boisseau)',
    marketStats: 'Statistiques du marché',
    propertiesValued: 'Propriétés évaluées',
    acresAssessed: 'Acres évaluées',
    activeUsers: 'Utilisateurs actifs',
    accuracyRate: 'Taux de précision',
    
    // Community
    communityNetwork: 'Réseau communautaire',
    activeContributors: 'Contributeurs actifs',
    dataPointsShared: 'Points de données partagés',
    earnRewards: 'Gagnez des récompenses en contribuant aux données du marché',
    
    // Features
    whyChoose: 'Pourquoi choisir AI Assessor',
    featuresSubtitle: 'Notre plateforme combine une technologie IA de pointe avec des informations communautaires pour offrir les évaluations les plus précises',
    aiPowered: 'Évaluations alimentées par IA',
    aiDescription: 'Nos modèles ML avancés analysent des milliers de points de données pour fournir des évaluations précises de propriétés et de cultures avec 95% de précision.',
    communityDriven: 'Axé sur la communauté',
    communityDescription: "Bénéficiez de l'intelligence collective des agriculteurs, experts immobiliers et membres de la communauté locale à travers le Canada.",
    realTimeData: 'Données en temps réel',
    realTimeDescription: 'Accédez aux données de marché en temps réel, fluctuations de prix et tendances pour une prise de décision éclairée.',
    
    // Footer
    stayUpdated: 'Restez informé des perspectives du marché',
    newsletterDescription: "Recevez les dernières données du marché agricole, tendances immobilières et informations alimentées par l'IA dans votre boîte de réception.",
    emailPlaceholder: 'Entrez votre adresse e-mail',
    subscribe: "S'abonner",
    subscriptionSuccess: 'Abonnement réussi! Bienvenue dans notre communauté.',
    followJourney: 'Suivez notre parcours',
    
    // Contact
    headOffice: 'Siège social',
    phoneSupport: 'Support téléphonique',
    emailUs: 'Envoyez-nous un e-mail',
    
    // AI Indicators
    aiEngineActive: 'Moteur IA actif',
    realTimeDataIndicator: 'Données en temps réel',
    accuracyIndicator: '95%+ de précision',
    
    // Additional Translations
    signIn: 'Se connecter',
    getStarted: 'Commencer',
    searchPlaceholder: 'Rechercher des propriétés, cultures ou demander à l\'IA...',
    popularSearches: 'Recherches populaires',
    
    // Services Page
    ourAiServices: 'Nos services alimentés par IA',
    comprehensiveServices: 'Solutions d\'évaluation complètes alimentées par l\'intelligence artificielle et l\'intelligence communautaire',
    
    // About Page
    ourMission: 'Notre mission',
    ourVision: 'Notre vision',
    ourValues: 'Nos valeurs',
    missionText: 'Révolutionner les évaluations de propriétés et agricoles grâce à la technologie IA et à l\'intelligence communautaire, rendant les évaluations précises accessibles à tous au Canada.',
    visionText: 'Devenir la plateforme d\'évaluation la plus fiable et complète en Amérique du Nord, établissant de nouvelles normes de précision et de transparence dans les évaluations immobilières et agricoles.',
    valuesText: 'La transparence, la précision, la collaboration communautaire et l\'innovation guident tout ce que nous faisons. Nous croyons en l\'autonomisation des utilisateurs avec des informations basées sur les données.',
    
    // Contact Page
    contactExpertTeam: 'Contactez notre équipe d\'experts',
    contactDescription: 'Contactez nos spécialistes en évaluation et notre équipe de support technique',
    speakExperts: 'Parlez directement avec nos experts en évaluation',
    emailQuestions: 'Envoyez-nous vos questions et nous répondrons dans les 24 heures',
    visitHeadquarters: 'Visitez notre siège social à Toronto'
  }
};

const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  
  const toggleLanguage = () => {
    setCurrentLanguage(currentLanguage === 'en' ? 'fr' : 'en');
  };
  
  const t = (key) => {
    return translations[currentLanguage][key] || key;
  };
  
  return (
    <LanguageContext.Provider value={{ 
      currentLanguage, 
      toggleLanguage, 
      t,
      languages: {
        en: 'English',
        fr: 'Français'
      }
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageProvider;