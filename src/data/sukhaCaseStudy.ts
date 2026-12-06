export interface SukhaCaseStudyData {
  brandName: string;
  subtitle: string;
  sanskritMeaning: string;
  slides: string[];
  chapters: { id: string; num: string; title: string }[];
  ideaBehindSukha: {
    coreInsight: string;
    whyThisProject: { title: string; detail: string }[];
  };
  marketOpportunityAndVision: {
    wellbeingContext: string;
    futureExpansion: string;
  };
  businessModelAndPackages: {
    packages: {
      phase: string;
      duration: string;
      audienceFocus: string;
      description: string;
    }[];
    corporateStrategy: string;
  };
  infrastructureAndHospitality: {
    pillars: { title: string; detail: string }[];
  };
  businessChallenges: {
    source: string;
    items: { challenge: string; detail: string }[];
  };
  customerPainPoints: {
    source: string;
    items: string[];
  };
  targetAudience: {
    demographics: { label: string; value: string }[];
    psychographics: { label: string; value: string }[];
  };
  brandFoundation: {
    purpose: string;
    vision: string;
    mission: string;
    values: string[];
  };
  brandPositioning: {
    positioningStatement: string;
    valueProposition: string;
  };
  selfReflectionGarden: {
    headline: string;
    pillars: { title: string; detail: string }[];
    guidedProcessNote: string;
    plateImage: string;
    plateCaption: string;
  };
  wellnessFeatures: string[];
  personalityAndCommunication: {
    archetypes: string[];
    attributes: string[];
    toneOfVoice: string[];
  };
  logoStory: {
    intro: string;
    points: { title: string; detail: string }[];
    plateImage: string;
    plateCaption: string;
  };
  visualIdentity: {
    typography: string;
    typographyNote: string;
    colors: { name: string; hex: string; role: string }[];
  };
}

export const SUKHA_SLIDES = [
  '/slides/sukha/slide-1.png',
  '/slides/sukha/slide-2.png',
  '/slides/sukha/slide-3.png',
  '/slides/sukha/slide-4.png',
  '/slides/sukha/slide-5.png',
];

export const SUKHA_CASE_STUDY: SukhaCaseStudyData = {
  brandName: 'SUKHA SANCTUARY',
  subtitle: 'For Solace Seekers',
  sanskritMeaning: 'Sukha (Sanskrit for ease, bliss, and untroubled happiness)',
  slides: SUKHA_SLIDES,
  chapters: [
    { id: 'chapter-01', num: '01', title: 'The Idea Behind Sukha' },
    { id: 'chapter-02', num: '02', title: 'Market Opportunity & Future Vision' },
    { id: 'chapter-03', num: '03', title: 'Business Model & Experience Packages' },
    { id: 'chapter-04', num: '04', title: 'Infrastructure & Hospitality Experience' },
    { id: 'chapter-05', num: '05', title: 'Business Challenges' },
    { id: 'chapter-06', num: '06', title: 'Understanding Customer Pain Points' },
    { id: 'chapter-07', num: '07', title: 'Target Audience' },
    { id: 'chapter-08', num: '08', title: 'Brand Foundation' },
    { id: 'chapter-09', num: '09', title: 'Brand Positioning' },
    { id: 'chapter-10', num: '10', title: 'Hero Experience – The Self-Reflection Garden' },
    { id: 'chapter-11', num: '11', title: 'Wellness Features & Experiences' },
    { id: 'chapter-12', num: '12', title: 'Brand Personality & Communication' },
    { id: 'chapter-13', num: '13', title: 'The Story Behind the Logo' },
    { id: 'chapter-14', num: '14', title: 'Visual Identity' },
  ],
  ideaBehindSukha: {
    coreInsight:
      'Genuine peace and calm have become rare to find in modern daily life. Sukha Sanctuary was conceived as a dedicated destination where people can step away from everyday pressures and spend unhurried time with themselves.',
    whyThisProject: [
      {
        title: 'Beyond Traditional Business Models',
        detail:
          'I initially wanted to explore a venture outside conventional manufacturing and retail product sales, which led directly toward real estate and experience-based hospitality infrastructure.',
      },
      {
        title: 'Identifying an Emerging Human Need',
        detail:
          'While developing the concept, I saw a growing need for spaces built specifically to help people disconnect from daily stress, anxiety, and overwhelming routines.',
      },
      {
        title: 'Bringing Nature & Mental Wellness Together',
        detail:
          'This inspired a nature-oriented retreat where guests can unwind, reconnect with themselves, support their mental well-being, and regain clarity through intentionally designed environments.',
      },
      {
        title: 'Building a Purpose-Driven Destination',
        detail:
          'The vision evolved into an infrastructure-led wellness sanctuary where people invest in themselves—leaving daily demands behind and returning feeling refreshed, reconnected, and balanced.',
      },
    ],
  },
  marketOpportunityAndVision: {
    wellbeingContext:
      'As more individuals prioritise mental health alongside physical health, people navigating stress, anxiety, and emotional burnout are actively looking for credible environments that support mental fitness and calm.',
    futureExpansion:
      'Sukha Sanctuary is designed to begin as an immersive hospitality and wellness destination for stepping back from reality, with a long-term brand roadmap to extend into dedicated mental wellness products and potential stress-management formulations.',
  },
  businessModelAndPackages: {
    packages: [
      {
        phase: 'Escape',
        duration: '2 Days / 3 Nights',
        audienceFocus: 'High-pressure professionals & weekend solace seekers',
        description:
          'A short, intentional break designed to pull guests out of competitive urban routines and noisy daily environments.',
      },
      {
        phase: 'Restore & Reset (Reconnect)',
        duration: '7 Days',
        audienceFocus: 'Guests navigating prolonged stress, anxiety, or emotional fatigue',
        description:
          'A deeper seven-day restorative stay created for individuals who feel disconnected from themselves due to ongoing pressures—supporting them through Escape, Restore, and Reset.',
      },
    ],
    corporateStrategy:
      'From Friday through Sunday, the sanctuary also accommodates corporate groups alongside individual stays. Guests and access schedules are thoughtfully divided according to experience features and facility capacity so solace seekers never face waiting times or crowding.',
  },
  infrastructureAndHospitality: {
    pillars: [
      {
        title: 'Luxury Huts Integrated with Modern Technology',
        detail:
          'Private luxury huts designed to blend seamlessly into natural surroundings while quietly incorporating modern comfort and thoughtful technology.',
      },
      {
        title: 'Capacity-Paced Sanctuary Flow',
        detail:
          'Experiences and guest itineraries are structured around facility availability to preserve stillness, privacy, and unhurried access across the grounds.',
      },
    ],
  },
  businessChallenges: {
    source: 'iamhotelschool.com',
    items: [
      {
        challenge: 'High Capital Investment',
        detail:
          'Significant budget required for land acquisition, nature-integrated infrastructure, construction, and long-term property maintenance.',
      },
      {
        challenge: 'Site Selection',
        detail:
          'Finding the right natural location that offers genuine quiet, accessibility, and ecological harmony.',
      },
      {
        challenge: 'Specialized Staffing',
        detail:
          'Recruiting and training attentive hospitality staff alongside qualified wellness practitioners and therapists.',
      },
    ],
  },
  customerPainPoints: {
    source: 'expedia.co.in',
    items: [
      'Delayed check-in experiences that create immediate friction upon arrival',
      'Ambient noise and overcrowding that undermine peace and privacy',
      'Staff communication gaps and unresolved guest follow-ups',
      'Inconsistent dining execution and slow meal service',
    ],
  },
  targetAudience: {
    demographics: [
      { label: 'Core Segments', value: 'Working professionals, health-conscious individuals, and high-stress urbanites' },
      { label: 'Age Group', value: '22 – 60 years (couples and solo guests)' },
      { label: 'Gender', value: 'Male and Female' },
      { label: 'Income & Lifestyle', value: '₹1L+ monthly · Luxury-oriented lifestyle' },
    ],
    psychographics: [
      { label: 'Interests', value: 'Nature, inner peace, meditation, yoga, positivity, and self-awareness' },
      { label: 'Mindset & Personality', value: 'Peace-oriented individuals seeking inner calm, emotional regulation, and relief from burnout' },
      { label: 'Aspirations', value: 'Thriving inner peace, mental stillness, and deeper self-awareness' },
      { label: 'Behaviour', value: 'Calm, reflective, and positivity-driven' },
    ],
  },
  brandFoundation: {
    purpose: 'To bless people with a dedicated location for calm, peace, positivity, and mental fitness.',
    vision:
      'To offer a restorative sanctuary away from everyday pressure—supporting stressed individuals and standing as a trusted brand for stress relief and lasting peace.',
    mission:
      'To serve as a practical sanctuary for mental fitness, helping people disconnect from noise, restore balance, and reconnect with themselves and their life situations.',
    values: [
      'Tranquility',
      'Well-being',
      'Mindfulness',
      'Authenticity',
      'Personalisation',
      'Sustainability',
    ],
  },
  brandPositioning: {
    positioningStatement:
      'A sanctuary developed to replenish people who feel overwhelmed by pressure, weary from constant demands, burnt out by workload, overburdened by responsibilities, restless, and emotionally exhausted—offering nature-connected infrastructure built for environmental peace and mindfulness, guided by professional practitioners and therapists.',
    valueProposition:
      'A sanctuary for solace seekers—where nature, privacy, mindful experiences, and personalised wellness come together to create meaningful time away from everyday pressures, helping people pause, restore, and reconnect with themselves.',
  },
  selfReflectionGarden: {
    headline: 'A thoughtfully designed natural space that encourages solitude, self-discovery, and mental well-being.',
    pillars: [
      {
        title: 'Personal Space in Nature (~50m Tree Spacing)',
        detail:
          'A spacious landscaped garden featuring large, naturally spaced trees set approximately 50 metres apart across well-maintained grass, giving each guest an undisturbed private area under the morning sunshine.',
      },
      {
        title: 'Guided Self-Reflection Questions',
        detail:
          'Guests receive thoughtfully crafted self-reflection prompts to explore and answer privately beneath the trees—helping them examine their thoughts, understand emotions, and identify the root sources of their stress.',
      },
      {
        title: 'Practitioner Guidance When Clarity Is Needed',
        detail:
          'If a guest completes their reflection and still struggles to untangle what they are feeling, practitioners review their reflections with them to offer grounded guidance and personalised wellness direction.',
      },
      {
        title: 'Mindful Nature Experience',
        detail:
          'Quiet space reserved for unhurried contemplation, breathing exercises, and peaceful connection with nature away from everyday distractions.',
      },
    ],
    guidedProcessNote: 'Spend time alone under morning sunshine · Reflect with guided prompts · Receive thoughtful human guidance if needed.',
    plateImage: '/slides/sukha/slide-4.png',
    plateCaption: 'Original presentation slide — Infrastructure & The Self-Reflection Garden.',
  },
  wellnessFeatures: [
    'Nature-connected infrastructure',
    'Sound therapy',
    'Therapeutic massage',
    'Swimming pool',
    'Self-Reflection Garden area',
    'Meditation, Yoga & Gym',
    'Hydrotherapy',
    'Pottery studio',
    'Personalised diet plan',
  ],
  personalityAndCommunication: {
    archetypes: ['Caregiver', 'Explorer', 'Sage'],
    attributes: ['Restorative', 'Peaceful', 'Mindful', 'Rejuvenating'],
    toneOfVoice: ['Reassuring', 'Calming', 'Guiding'],
  },
  logoStory: {
    intro:
      'The emblem visualizes the connection between the human mind and the natural world—transforming an anatomical brain silhouette into a rooted living tree.',
    points: [
      {
        title: 'Brain-to-Tree Transformation',
        detail:
          'Symbolises the dialogue between human mental balance and nature, illustrating a calm progression from emotional strain toward grounded equilibrium.',
      },
      {
        title: 'Science Meets Restoration',
        detail:
          'Color-coded cortical regions reference key areas linked to stress and emotional regulation (Prefrontal Cortex, Amygdala, Hippocampus, and Anterior Cingulate Cortex) reimagined in gentle restorative tones.',
      },
      {
        title: 'Designed for Future Expansion',
        detail:
          'A cohesive identity engineered to extend naturally beyond hospitality retreats into future mental wellness products and stress-management formulations.',
      },
    ],
    plateImage: '/slides/sukha/slide-3.png',
    plateCaption: 'Original presentation slide — Brain-to-Tree emblem concept and color-coded neural balance.',
  },
  visualIdentity: {
    typography: 'Forum',
    typographyNote: 'Selected for its serene, classical proportions that convey warmth, stillness, and refined hospitality.',
    colors: [
      { name: 'Earth Brown', hex: '#6D3A2A', role: 'Primary grounding canvas & architectural warmth' },
      { name: 'Ivory / Cream', hex: '#DEC898', role: 'Primary display typography & serene contrast' },
      { name: 'Olive Green', hex: '#6B7340', role: 'Botanical life, balance & natural sanctuary tone' },
      { name: 'Sage & Terracotta Accents', hex: '#94A187', role: 'Supporting natural landscape & clay highlights' },
    ],
  },
};
