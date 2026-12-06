export interface CaremisstryCaseStudyData {
  brandName: string;
  nameBreakdown: string;
  slides: string[];
  chapters: { id: string; num: string; title: string }[];
  ideaBehindBrand: {
    rationale: string;
    strategicDecision: string;
  };
  marketOpportunity: {
    circadianGap: string;
    antiAgingStats: {
      source: string;
      marketValue2025: string;
      projected2035: string;
      cagr: string;
      adoption: string;
      categoryShares: string[];
    };
  };
  circadianUnderstanding: {
    definition: string;
    phases: { title: string; detail: string }[];
    adStatement: string;
    plateImage: string;
    plateCaption: string;
  };
  alternativeDirection: {
    title: string;
    concept: string;
    focusAreas: string[];
    whyCircadianWon: string;
  };
  objectivesAndChallenges: {
    objectives: string[];
    challenges: string[];
  };
  marketResearch: {
    source: string;
    recentTopBrands: {
      brand: string;
      positioning: string;
      heroCategory: string;
      channel: string;
      priceTier: string;
      strategicEdge: string;
    }[];
    establishedLeader: {
      brand: string;
      positioning: string;
      heroCategory: string;
      channel: string;
      priceTier: string;
      strategicEdge: string;
    };
    directCompetitor: {
      brand: string;
      source: string;
      positioning: string;
      phases: { name: string; focus: string }[];
      targetAudience: string;
      vision: string;
      priceRange: string;
      heroCategory: string;
    };
    indirectCompetitor: {
      brand: string;
      note: string;
    };
  };
  consumerInsights: {
    painPoints: string[];
    identifiedGaps: string[];
  };
  targetAudience: {
    primary: { label: string; value: string }[];
    secondary: { label: string; value: string }[];
    purchasingBehavior: string;
  };
  brandStrategyAndEntry: {
    phasedApproach: {
      phase: string;
      statusLabel: string;
      detail: string;
    }[];
    audienceExpansionNote: string;
  };
  brandFoundation: {
    vision: string;
    mission: string;
    purpose: string;
    values: string[];
  };
  brandPositioning: {
    statement: string;
    valueProposition: string;
    favorableImage: string;
    desiredPersonality: string;
  };
  productStrategy: {
    proposedHeroConcepts: {
      name: string;
      status: string;
      detail: string;
    }[];
    currentEntryFeatures: string[];
  };
  personalityAndCommunication: {
    archetypes: string[];
    toneOfVoice: string[];
    attributes: string[];
  };
  storyBehindName: {
    formula: string;
    parts: { token: string; meaning: string }[];
  };
  logoDirection: {
    intro: string;
    symbols: { symbol: string; meaning: string }[];
    plateImage: string;
    plateCaption: string;
  };
  visualIdentity: {
    typography: string;
    colors: { name: string; hex: string; note: string }[];
    mascot: string;
    taglinePlaceholder: string;
  };
  advertisingAndCommunication: {
    adStatement: string;
    strategyPoints: string[];
  };
}

export const CAREMISSTRY_SLIDES = [
  '/slides/caremistry/slide-1.png',
  '/slides/caremistry/slide-2.png',
  '/slides/caremistry/slide-3.png',
  '/slides/caremistry/slide-4.png',
  '/slides/caremistry/slide-5.png',
];

export const CAREMISSTRY_CASE_STUDY: CaremisstryCaseStudyData = {
  brandName: 'CAREMISSTRY',
  nameBreakdown: 'Care + Miss + Chemistry (Care-Miss-Try)',
  slides: CAREMISSTRY_SLIDES,
  chapters: [
    { id: 'chapter-01', num: '01', title: 'The Idea Behind CAREMISSTRY' },
    { id: 'chapter-02', num: '02', title: 'Identifying the Market Opportunity' },
    { id: 'chapter-03', num: '03', title: 'Understanding Circadian Skincare' },
    { id: 'chapter-04', num: '04', title: 'Alternative Brand Direction' },
    { id: 'chapter-05', num: '05', title: 'Brand Objectives & Business Challenges' },
    { id: 'chapter-06', num: '06', title: 'Market Research & Competitive Landscape' },
    { id: 'chapter-07', num: '07', title: 'Consumer Insights & Market Gaps' },
    { id: 'chapter-08', num: '08', title: 'Target Audience & Market Segmentation' },
    { id: 'chapter-09', num: '09', title: 'Brand Strategy & Product Entry' },
    { id: 'chapter-10', num: '10', title: 'Brand Foundation' },
    { id: 'chapter-11', num: '11', title: 'Brand Positioning' },
    { id: 'chapter-12', num: '12', title: 'Product Strategy & Features' },
    { id: 'chapter-13', num: '13', title: 'Brand Personality & Communication' },
    { id: 'chapter-14', num: '14', title: 'The Story Behind the Name' },
    { id: 'chapter-15', num: '15', title: 'Idea to Identity – Logo Direction' },
    { id: 'chapter-16', num: '16', title: 'Visual Identity & Brand Elements' },
    { id: 'chapter-17', num: '17', title: 'Advertising & Brand Communication' },
  ],
  ideaBehindBrand: {
    rationale:
      'After researching the skincare landscape, launching another ordinary line with the exact same products and price range as existing competitors would be a strategic blunder. Every standard category is already saturated, meaning a conventional entrant would burn capital just fighting for visibility.',
    strategicDecision:
      'Instead of fearing competition, the strategy uncovers an emerging territory still early in formulation development: chronobiological / circadian skincare. By educating consumers on skin biology ahead of launch while selling aligned preventive essentials, the brand builds recognition before the hero range arrives.',
  },
  marketOpportunity: {
    circadianGap:
      'While Indian skincare brands market generic "day" and "night" creams, almost none are engineered around circadian rhythm bio-optimization—leaving clear white space for a brand built around the skin’s 24-hour biological clock.',
    antiAgingStats: {
      source: 'Fact.MR',
      marketValue2025: '$55.6B – $63.1B (2025/2026)',
      projected2035: '$107.6B – $112.6B by 2033–2035',
      cagr: '8.9% CAGR',
      adoption:
        '63.3% of women aged 30+ regularly purchase anti-aging skincare, while "prejuvenation" (preventive anti-aging starting in the early 20s) is accelerating across Gen Z and younger Millennials.',
      categoryShares: [
        'Moisturizers & creams command 39.4% of facial skincare share',
        'Concentrated anti-aging serums account for 18.0% share',
        'Anti-wrinkle specific treatments represent ~29.8% of anti-aging category revenue',
      ],
    },
  },
  circadianUnderstanding: {
    definition:
      'Circadian rhythm is the body’s natural 24-hour internal clock regulating biological processes across the day-and-night cycle. Skin follows this exact biological rhythm—shifting its barrier activity, hydration, sebum production, and repair processes between daylight and sleep.',
    phases: [
      {
        title: 'Daytime Defense Window',
        detail:
          'During peak daytime cortisol hours, skin faces UV radiation, heat, blue light, AQI/pollution, and oxidative stress. Protection and environmental shield receptors take priority.',
      },
      {
        title: 'Nighttime Repair Window',
        detail:
          'At night, biological activity shifts toward micro-circulation, barrier recovery, and cellular DNA repair processes during sleep.',
      },
      {
        title: 'Skin Synchronisation',
        detail:
          'Formulating bioactives to align with these natural daily shifts removes the need for overloaded routines while supporting skin performance around the clock.',
      },
    ],
    adStatement: 'Your skin has a clock. Does your skincare know it?',
    plateImage: '/slides/caremistry/slide-4.png',
    plateCaption: 'Original presentation slide — Circadian skin cycle & core campaign statement.',
  },
  alternativeDirection: {
    title: 'Explored Alternative: Holistic Egyptian-Inspired System with Indian Naturals',
    concept:
      'If circadian skincare were not pursued, the alternative direction explored was an ancient holistic Egyptian-inspired skincare system blended with Indian natural ingredients—standing out through cultural identity rather than identical ingredient claims.',
    focusAreas: ['Cleansing', 'Nourishing', 'Sun Protection', 'Hydration', 'Gentle Exfoliation'],
    whyCircadianWon:
      'Between the two directions, chronobiological circadian skincare demonstrated stronger long-term differentiation, scientific credibility, and category expansion potential—so circadian skincare was selected as the primary path.',
  },
  objectivesAndChallenges: {
    objectives: [
      'Establish a pioneering circadian positioning in India’s skincare market',
      'Build a distinct, recognisable scientific brand identity',
      'Develop a newly formulated product inspired by the skin’s natural biological rhythm',
      'Educate consumers on how skin naturally optimizes day and night cycles',
      'Build strong brand perception as an educational, science-grounded formula label',
      'Lay the foundation for long-term customer loyalty and repeat trust',
    ],
    challenges: [
      'Preventing consumer confusion between currently available entry products and the upcoming circadian line—protecting brand trust during pre-launch education',
      'Competing against heavy saturation in the existing anti-aging and daily skincare market',
      'Building wide, credible social media reach for educational storytelling',
      'Maintaining formulation quality in current products that matches the promise of the upcoming circadian launch',
      'Managing consumer impatience while the circadian formulation completes development',
      'Securing the substantial budget required for the full circadian product launch',
    ],
  },
  marketResearch: {
    source: 'clickpost.com & oteria.com',
    recentTopBrands: [
      {
        brand: 'Nykaa',
        positioning: 'Premium Omnichannel Giant',
        heroCategory: 'Barrier-Repair & K-Beauty',
        channel: 'Offline / App / Q-Comm',
        priceTier: 'Mid to Luxury',
        strategicEdge: 'Inventory-led model guaranteeing 100% authenticity.',
      },
      {
        brand: 'Minimalist',
        positioning: 'Science-Backed Transparency',
        heroCategory: 'Actives (Serums) & Sunscreen',
        channel: 'Marketplace / D2C / Offline',
        priceTier: 'Mid-Range',
        strategicEdge: 'Knowledge parity through radical ingredient disclosure.',
      },
      {
        brand: 'Deconstruct',
        positioning: 'Information-First Skincare Complex',
        heroCategory: 'Complex Active Serums',
        channel: 'Marketplace / D2C',
        priceTier: 'Mid-Range',
        strategicEdge: 'Action-per-active functional labeling.',
      },
      {
        brand: 'Dot & Key',
        positioning: 'Sensorial Clinicals',
        heroCategory: 'Hydrating Moisturizers',
        channel: 'Marketplace / Q-Comm',
        priceTier: 'Mid-Range',
        strategicEdge: 'High-aesthetic packaging paired with fruit-infused science.',
      },
      {
        brand: 'Plum',
        positioning: 'Ethical "Goodness"',
        heroCategory: 'Vitamin C & Green Tea',
        channel: 'Omnichannel / D2C',
        priceTier: 'Mid-Range',
        strategicEdge: '100% Vegan, PETA-certified clean beauty positioning.',
      },
    ],
    establishedLeader: {
      brand: 'Mamaearth',
      positioning: 'Toxin-Free Naturalism',
      heroCategory: 'Ubtan & Onion Ranges',
      channel: 'Offline-First / Marketplaces',
      priceTier: 'Affordable',
      strategicEdge: '"Goodness Inside" purpose-led brand narrative.',
    },
    directCompetitor: {
      brand: 'Oteria',
      source: 'oteria.com',
      positioning:
        'Positioned as India’s first Circadian Rhythm–driven skincare brand—organising formulas around time rather than skin type alone.',
      phases: [
        { name: 'Rise', focus: 'Morning shield against UV, blue light, and pollution' },
        { name: 'Shine', focus: 'Midday rebalance and oil control' },
        { name: 'Chill', focus: 'Evening de-stress and soothe' },
        { name: 'Yawn', focus: 'Night cellular repair and deep moisture' },
      ],
      targetAudience:
        'Urban Gen Z, Millennials, and high-net-worth professionals navigating travel, late nights, screen stress, and urban pollution who prefer simple time-based routines over 10-step stacking.',
      vision: '"Science with a Soul" / Skincare Built on Rhythm.',
      priceRange: '₹400 – ₹1,200 (Mid-tier)',
      heroCategory: '24-hour circadian creams & routine kits',
    },
    indirectCompetitor: {
      brand: 'Dr Irena Eris',
      note: 'Scientific luxury skincare brand of Polish origin (indirect benchmark in scientific credibility).',
    },
  },
  consumerInsights: {
    painPoints: [
      'Routine overload and skin irritation from stacking incompatible actives',
      'Misleading marketing claims without clear formulation clarity',
      'Product incompatibility across multi-brand routines',
      'Overpriced formulas, allergic reactions, and skin purging',
      'Heavy white cast, greasy finish, and eye stinging',
    ],
    identifiedGaps: [
      'Chronobiological / circadian skincare designed around auto-optimizing day-and-night biology',
      'A transparent, science-trusted anti-aging and preventive ("prejuvenation") brand anchored in formulation honesty',
    ],
  },
  targetAudience: {
    primary: [
      { label: 'Age Group', value: '28 – 40 years (often mothers and career-focused women)' },
      { label: 'Gender', value: 'Female (with gender-neutral openness)' },
      { label: 'Income & Lifestyle', value: 'Under ₹50k / Middle-class and above' },
      { label: 'Interests', value: 'Skin health, beauty concern, fashion, scientific trust, technology-influenced living' },
      { label: 'Personality & Aspirations', value: 'Educated, research-oriented, science-trusting; seeking prejuvenation, value, and long-term skin health' },
    ],
    secondary: [
      { label: 'Age Group (Expansion Phase)', value: '16 – 28 years' },
      { label: 'Behaviour', value: 'Skincare-responsible yet prefers low-effort, streamlined routines' },
      { label: 'Expansion Bridge', value: 'Reached after initial trust is established with ages 28–40, leveraging mother-recommended scientific confidence to welcome younger consumers' },
    ],
    purchasingBehavior:
      'Loyal, research-driven buyers who investigate ingredients before committing to a daily skincare routine.',
  },
  brandStrategyAndEntry: {
    phasedApproach: [
      {
        phase: 'Stage 01 · Available Entry & Education',
        statusLabel: 'Current Market Entry',
        detail:
          'While the hero circadian range completes development over several months, CAREMISSTRY enters the market with anti-aging and preventive ("prejuvenation") products targeting women aged 28–40—paired with intensive scientific education explaining how circadian skin rhythm works. Upcoming circadian kits are transparently listed as "the upcoming skincare evolution" so buyers clearly distinguish current offerings from the forthcoming launch.',
      },
      {
        phase: 'Stage 02 · Proposed Circadian Flagship Launch',
        statusLabel: 'In Formulation / Proposed',
        detail:
          'Once research-backed demand and credibility are built among the 28–40 core audience, CAREMISSTRY rolls out its hero circadian creams and dual-chamber nocturnal repair serum—unlocking youth expansion (ages 16–28) through trusted family and scientific advocacy.',
      },
    ],
    audienceExpansionNote:
      'Build initial trust among women aged 28–40 first before extending reach to younger skincare consumers.',
  },
  brandFoundation: {
    vision:
      'To grow through science-grounded skincare—and eventually extend into haircare—becoming a trusted "formula-nude" brand (with transparent formulas displayed directly on packaging) for research-driven consumers.',
    mission:
      'To provide genuine, science-oriented skincare for every age group in India, stay aligned with emerging skin-science discoveries, and educate people openly about skin health.',
    purpose:
      'To introduce research-oriented formulations tailored to individual skin needs while educating people clearly on their skin conditions.',
    values: [
      'Never miss what the brand promises',
      'Eco-friendly standards',
      'No synthetics added',
      'Plastic-free commitment',
    ],
  },
  brandPositioning: {
    statement:
      'Enlightening the core of dermatology for science-trusted peers through transparent formulations and modern skincare technology.',
    valueProposition: 'Built for scientific peers and research-minded buyers seeking clarity.',
    favorableImage: 'Science.',
    desiredPersonality: 'Earning lasting trust through transparency and evidence.',
  },
  productStrategy: {
    proposedHeroConcepts: [
      {
        name: 'Chrono-Active Nocturnal Repair Matrix Serum',
        status: 'Proposed Hero Concept · In Formulation',
        detail:
          'Proposed dual-chamber bio-clock serum concept designed to synchronize active release—defending against daytime stress receptors and supporting nighttime cellular DNA repair during sleep.',
      },
      {
        name: 'Circadian Rhythm Self-Optimizing Cream',
        status: 'Proposed Hero Concept · In Formulation',
        detail:
          'Designed as one intelligent cream aligning with day-and-night biological shifts to eliminate multi-step routine overload, crafted under an eco-friendly, synthetic-free philosophy.',
      },
    ],
    currentEntryFeatures: [
      'Anti-aging and preventive prejuvenation focus designed to help protect against visible wrinkles',
      'Supports gentle removal of dead skin cells to refresh skin vitality',
      'Smooth, breathable texture engineered for a zero-white-cast finish',
      'Eco-friendly, plastic-free, and synthetic-free product principles',
    ],
  },
  personalityAndCommunication: {
    archetypes: ['Sage', 'Caretaker'],
    toneOfVoice: [
      'Scientific',
      'Educative',
      'Reassuring',
      'Transparent',
      'Authoritative',
      'Approachable',
    ],
    attributes: ['Trustworthy', 'Knowledgeable', 'Purity', 'Innovative'],
  },
  storyBehindName: {
    formula: 'Care + Miss + Chemistry = CAREMISSTRY (Care-Miss-Try)',
    parts: [
      {
        token: 'CARE',
        meaning: 'Represents skincare, self-care, and the daily habit of looking after one’s skin.',
      },
      {
        token: 'MISS',
        meaning: 'Represents women—the primary audience and feminine heart of the brand.',
      },
      {
        token: 'CHEMISTRY',
        meaning: 'Represents scientific rigor, biological research, and the formulations behind healthy skin.',
      },
    ],
  },
  logoDirection: {
    intro:
      'Because CAREMISSTRY centers on educating consumers about skincare and formulation science, the logo explorations combine scientific discovery with the skin’s natural day-and-night clock.',
    symbols: [
      { symbol: 'Microscope', meaning: 'Scientific exploration, laboratory research, and examining skin at a deeper level.' },
      { symbol: 'Open Book', meaning: 'Education, clarity, and making skincare science understandable for everyday consumers.' },
      { symbol: 'DNA Structure', meaning: 'Biological science, cellular understanding, and formulation depth.' },
      { symbol: 'Sun', meaning: 'Daytime skincare defense and the skin’s interaction with environmental stressors.' },
      { symbol: 'Moon', meaning: 'Nighttime restorative processes and sleep-window recovery.' },
      { symbol: 'Formula Bubbles', meaning: 'Active cosmetic chemistry and clean formulation craft.' },
    ],
    plateImage: '/slides/caremistry/slide-3.png',
    plateCaption: 'Original presentation slide — Scientific symbol explorations & logo lockups.',
  },
  visualIdentity: {
    typography: 'Cinzel (by Ndiscover)',
    colors: [
      { name: 'Muted Terracotta', hex: '#974B3E', note: 'Primary editorial brand color from presentation system' },
      { name: 'Pure White', hex: '#FFFFFF', note: 'Clinical clarity, transparency & contrast ground' },
      { name: 'Deep Black', hex: '#000000', note: 'Authoritative scientific typography & structural contrast' },
    ],
    mascot:
      'Minimalist feminine facial silhouette where the hair along the right profile subtly forms a dark letter "S" (visible in Slide 3).',
    taglinePlaceholder: 'Tagline — Editable slot reserved for future brand tagline.',
  },
  advertisingAndCommunication: {
    adStatement: '“Your skin has a clock. Does your skincare know it?”',
    strategyPoints: [
      'Lead pre-launch communication with educational circadian biology content—helping audiences connect daytime protection and nighttime repair before the hero range launches.',
      'Highlight transparent ingredient and formulation literacy ("formula-nude" packaging philosophy) to build credibility with research-oriented buyers.',
      'Scale into mother-recommended scientific storytelling once the full circadian line launches to bridge trust with younger audiences (ages 16–28).',
    ],
  },
};
