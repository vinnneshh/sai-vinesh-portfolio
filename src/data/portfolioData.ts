import {
  KONSPYRE_CASE_STUDY,
  KONSPYRE_SLIDES,
  KonspyreCaseStudyData,
} from './konspyreCaseStudy';
import {
  SUKHA_CASE_STUDY,
  SUKHA_SLIDES,
  SukhaCaseStudyData,
} from './sukhaCaseStudy';
import {
  CAREMISSTRY_CASE_STUDY,
  CAREMISSTRY_SLIDES,
  CaremisstryCaseStudyData,
} from './caremisstryCaseStudy';
import {
  PROFESSIONAL_CHEF_CASE_STUDY,
  ProfessionalChefCaseStudyData,
} from './professionalChefCaseStudy';
import {
  INDEPENDENT_VENTURE_CASE_STUDY,
  IndependentVentureCaseStudyData,
} from './independentVentureCaseStudy';

export interface PersonalityTrait {
  leftLabel: string;
  rightLabel: string;
  positionPercent: number; // 0-100 placeholder position
}

export interface CaseStudySections {
  projectIntroduction: string;
  whyIChoseThisProject: string;
  researchAndMarketAnalysis: string;
  problemIdentification: string;
  targetAudience: string;
  brandPositioning: {
    statement: string;
    xAxisLow: string;
    xAxisHigh: string;
    yAxisLow: string;
    yAxisHigh: string;
    targetXPercent: number;
    targetYPercent: number;
  };
  visionMissionValues: {
    vision: string;
    mission: string;
    values: string[];
  };
  brandPersonality: {
    summary: string;
    traits: PersonalityTrait[];
  };
  brandArchitectureAndStrategy: {
    summary: string;
    modelType: string;
    tiers: { level: string; role: string }[];
  };
  uniqueSellingProposition: string;
  creativeDirection: string;
  logoAndVisualIdentity: {
    summary: string;
    palette: { label: string; hex: string }[];
    typographyNote: string;
  };
  packagingAndAdvertising: string;
  businessModelRecommendations: string;
  finalThoughtsAndLearnings: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  number: string;
  badgeShortTitle: string;
  badgeDiscipline: string;
  title: string;
  category: string;
  year: string;
  shortDescription: string;
  accentColor: string;
  accentSoftBg: string;
  badgeShape: 'scallop' | 'pebble' | 'starburst' | 'ticket' | 'orbit';
  coverImage: string;
  coverAlt: string;
  isIsolatedObject?: boolean;
  masonryLayout: 'wide' | 'tall' | 'landscape' | 'square' | 'feature';
  storytellingTone: string;
  presentationSlides?: string[];
  konspyreStudy?: KonspyreCaseStudyData;
  sukhaStudy?: SukhaCaseStudyData;
  caremisstryStudy?: CaremisstryCaseStudyData;
  professionalChefStudy?: ProfessionalChefCaseStudyData;
  independentVentureStudy?: IndependentVentureCaseStudyData;
  sections: CaseStudySections;
}

export const PROFILE_DATA = {
  brandWordmark: 'Strategist Studio',
  strategistName: 'Your Name',
  roleTitle: 'Brand Strategist & Creative Thinker',
  heroStatement: 'I LET THE BRANDS SPEAK',
  heroSubIntroduction:
    'Independent brand strategist exploring positioning, brand architecture, and storytelling.',
  email: 'hello@yourbrandportfolio.com',
  location: 'Available Globally · Remote & Studio Collaborations',
  availabilityNote: 'Open to brand strategy roles, creative collaborations, and advisory work.',
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com', handle: '/in/your-profile' },
    { label: 'Behance', href: 'https://www.behance.net', handle: '/your-portfolio' },
    { label: 'Instagram', href: 'https://www.instagram.com', handle: '@your.handle' },
  ],
  customResumeUrl: '', // Optional: add a path like '/your-resume.pdf' to override the built-in template PDF download
};

export const HERO_SCATTERED_TERMS: {
  label: string;
  area: 'top' | 'bottom';
  desktopPositionClass: string;
  weightClass: string;
  sizeClass: string;
  opacityClass: string;
  rotateDeg: number;
}[] = [
  {
    label: 'PROMOTIONAL STRATEGIES',
    area: 'top',
    desktopPositionClass: 'md:left-[26%] md:top-[10%]',
    weightClass: 'font-semibold',
    sizeClass: 'text-[9.5px] sm:text-[10px] md:text-[11px] tracking-[0.12em]',
    opacityClass: 'text-[#141413]/80',
    rotateDeg: -3,
  },
  {
    label: 'CREATIVE DIRECTIONS',
    area: 'top',
    desktopPositionClass: 'md:left-[56%] md:top-[15%]',
    weightClass: 'font-medium',
    sizeClass: 'text-[9.5px] sm:text-[10px] md:text-[10.5px] tracking-[0.1em]',
    opacityClass: 'text-[#141413]/65',
    rotateDeg: 2.5,
  },
  {
    label: 'ADVERTISING CAMPAIGN CONCEPTS',
    area: 'top',
    desktopPositionClass: 'md:left-[17%] md:top-[22%]',
    weightClass: 'font-normal',
    sizeClass: 'text-[9px] sm:text-[9.5px] md:text-[10px] tracking-[0.11em]',
    opacityClass: 'text-[#141413]/70',
    rotateDeg: 1.5,
  },
  {
    label: 'BRAND ARCHITECTURE',
    area: 'top',
    desktopPositionClass: 'md:left-[44%] md:top-[25%]',
    weightClass: 'font-semibold',
    sizeClass: 'text-[9.5px] sm:text-[10px] md:text-[11.5px] tracking-[0.09em]',
    opacityClass: 'text-[#141413]/85',
    rotateDeg: -2,
  },
  {
    label: 'DIFFERENTIATION',
    area: 'top',
    desktopPositionClass: 'md:left-[68%] md:top-[29%]',
    weightClass: 'font-medium',
    sizeClass: 'text-[9px] sm:text-[9.5px] md:text-[10.5px] tracking-[0.14em]',
    opacityClass: 'text-[#141413]/70',
    rotateDeg: 4,
  },
  {
    label: 'BRAND VALUES',
    area: 'top',
    desktopPositionClass: 'md:left-[13%] md:top-[35%]',
    weightClass: 'font-medium',
    sizeClass: 'text-[9.5px] sm:text-[10px] md:text-[10.5px] tracking-[0.09em]',
    opacityClass: 'text-[#141413]/75',
    rotateDeg: -4,
  },
  {
    label: 'BRAND COMMUNICATION',
    area: 'top',
    desktopPositionClass: 'md:left-[34%] md:top-[36%]',
    weightClass: 'font-normal',
    sizeClass: 'text-[9px] sm:text-[9.5px] md:text-[10px] tracking-[0.11em]',
    opacityClass: 'text-[#141413]/75',
    rotateDeg: 1,
  },
  {
    label: 'BRAND PURPOSE',
    area: 'top',
    desktopPositionClass: 'md:left-[60%] md:top-[37%]',
    weightClass: 'font-semibold',
    sizeClass: 'text-[9.5px] sm:text-[10px] md:text-[11px] tracking-[0.1em]',
    opacityClass: 'text-[#141413]/80',
    rotateDeg: -1.5,
  },
  {
    label: 'BRAND PERSONALITY',
    area: 'bottom',
    desktopPositionClass: 'md:left-[18%] md:top-[69%]',
    weightClass: 'font-medium',
    sizeClass: 'text-[9.5px] sm:text-[10px] md:text-[11px] tracking-[0.1em]',
    opacityClass: 'text-[#141413]/75',
    rotateDeg: 3,
  },
  {
    label: 'TARGET AUDIENCE',
    area: 'bottom',
    desktopPositionClass: 'md:left-[35%] md:top-[79%]',
    weightClass: 'font-normal',
    sizeClass: 'text-[9px] sm:text-[9.5px] md:text-[10.5px] tracking-[0.12em]',
    opacityClass: 'text-[#141413]/65',
    rotateDeg: -3.5,
  },
  {
    label: 'BRAND POSITIONING',
    area: 'bottom',
    desktopPositionClass: 'md:left-[51%] md:top-[70%]',
    weightClass: 'font-semibold',
    sizeClass: 'text-[9.5px] sm:text-[10px] md:text-[11.5px] tracking-[0.09em]',
    opacityClass: 'text-[#141413]/85',
    rotateDeg: 2,
  },
  {
    label: 'VISION AND MISSION',
    area: 'bottom',
    desktopPositionClass: 'md:left-[63%] md:top-[83%]',
    weightClass: 'font-medium',
    sizeClass: 'text-[9px] sm:text-[9.5px] md:text-[10.5px] tracking-[0.11em]',
    opacityClass: 'text-[#141413]/75',
    rotateDeg: -2,
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'project-01',
    slug: 'case-study-01',
    number: '01',
    badgeShortTitle: 'KONSPYRE_',
    badgeDiscipline: 'Brand Positioning',
    title: 'KONSPYRE_ — Stand Apart. Rise Above.',
    category: "Men's Mid-Luxury Fashion · Brand Strategy",
    year: '2026',
    shortDescription:
      'Complete brand positioning, consumer research, identity architecture, sensory packaging, and campaign scripting for a new men’s mid-luxury clothing brand.',
    accentColor: '#183630',
    accentSoftBg: '#EEF3F1',
    badgeShape: 'scallop',
    coverImage: '/assets/projects/konspyre-object.png',
    coverAlt: 'Project 01 — KONSPYRE isolated 3D kintsugi sculpture',
    isIsolatedObject: true,
    masonryLayout: 'wide',
    storytellingTone: 'Strategic Brand Development',
    presentationSlides: KONSPYRE_SLIDES,
    konspyreStudy: KONSPYRE_CASE_STUDY,
    sections: {
      projectIntroduction:
        'Placeholder for Project 01 Introduction. Introduce the brand, its industry context, the scope of your strategic engagement, and the overarching question this case study explores.',
      whyIChoseThisProject:
        'Placeholder for rationale. Explain what drew you to this brand or category—whether an untapped cultural tension, a fragmented market perception, or an opportunity to give a quiet product a sharper voice.',
      researchAndMarketAnalysis:
        'Placeholder for primary and secondary research findings. Summarize category audits, cultural signals, competitor mapping, and qualitative observations that shaped your strategic hypotheses.',
      problemIdentification:
        'Placeholder for the core strategic problem. Define the disconnect between what the brand currently communicates and how audiences perceive or experience it.',
      targetAudience:
        'Placeholder for audience definition. Detail the primary and secondary audience mindsets, behavioral motivations, cultural affinities, and decision triggers.',
      brandPositioning: {
        statement:
          'Placeholder for your positioning statement: For [Target Audience], [Brand Name] is the [Category Frame] that delivers [Distinctive Benefit] because [Reason to Believe].',
        xAxisLow: 'Conventional / Functional',
        xAxisHigh: 'Expressive / Cultural',
        yAxisLow: 'Mass Accessibility',
        yAxisHigh: 'Curated Specificity',
        targetXPercent: 74,
        targetYPercent: 78,
      },
      visionMissionValues: {
        vision: 'Placeholder for the long-term brand vision—the future state the brand helps create.',
        mission: 'Placeholder for the actionable mission—what the brand does daily to fulfill its vision.',
        values: [
          'Core Value 01 — Placeholder principle',
          'Core Value 02 — Placeholder principle',
          'Core Value 03 — Placeholder principle',
        ],
      },
      brandPersonality: {
        summary:
          'Placeholder for brand personality archetype, tone of voice rules, and behavioral guardrails.',
        traits: [
          { leftLabel: 'Restrained', rightLabel: 'Expressive', positionPercent: 32 },
          { leftLabel: 'Analytical', rightLabel: 'Intuitive', positionPercent: 58 },
          { leftLabel: 'Heritage', rightLabel: 'Contemporary', positionPercent: 76 },
        ],
      },
      brandArchitectureAndStrategy: {
        summary:
          'Placeholder for brand architecture rationale explaining how the masterbrand, sub-offerings, and narrative pillars connect.',
        modelType: 'Branded House / Placeholder Model',
        tiers: [
          { level: 'Masterbrand Layer', role: 'Placeholder for overarching brand promise and equity.' },
          { level: 'Core Offerings', role: 'Placeholder for primary product or service lines.' },
          { level: 'Signature Touchpoints', role: 'Placeholder for experiential and editorial extensions.' },
        ],
      },
      uniqueSellingProposition:
        'Placeholder for the single-minded USP—what makes this brand unmistakably different and defensible in its category.',
      creativeDirection:
        'Placeholder for creative direction pillars, mood territory, art direction notes, and narrative framing.',
      logoAndVisualIdentity: {
        summary:
          'Placeholder for mark construction, grid logic, visual motifs, and identity system applications.',
        palette: [
          { label: 'Primary Canvas', hex: '#F6F4EF' },
          { label: 'Deep Ink', hex: '#141413' },
          { label: 'Strategic Accent', hex: '#2563EB' },
        ],
        typographyNote: 'Placeholder for display and body typography rationale and hierarchy rules.',
      },
      packagingAndAdvertising:
        'Placeholder for tactile packaging directions, out-of-home headlines, or launch campaign executions.',
      businessModelRecommendations:
        'Placeholder for commercial strategy, pricing architecture, partnership channels, or retention levers.',
      finalThoughtsAndLearnings:
        'Placeholder for personal reflection: what this project taught you about brand building, strategic trade-offs, and creative clarity.',
    },
  },
  {
    id: 'project-02',
    slug: 'case-study-02',
    number: '02',
    badgeShortTitle: 'Sukha Sanctuary',
    badgeDiscipline: 'Hospitality & Wellness',
    title: 'SUKHA SANCTUARY — For Solace Seekers',
    category: 'Real Estate Hospitality & Wellness · Brand Strategy',
    year: '2026',
    shortDescription:
      'Complete brand strategy, experience architecture, Self-Reflection Garden spatial concept, and visual identity for a luxury forest wellness resort centered on deep solitude and mental restoration.',
    accentColor: '#6D3A2A',
    accentSoftBg: '#F6F1E6',
    badgeShape: 'pebble',
    coverImage: '/assets/projects/sukha-object.png',
    coverAlt: 'Project 02 — Sukha Sanctuary isolated 3D brain-tree emblem',
    isIsolatedObject: true,
    masonryLayout: 'tall',
    storytellingTone: 'Tranquillity & Solitude',
    presentationSlides: SUKHA_SLIDES,
    sukhaStudy: SUKHA_CASE_STUDY,
    sections: {
      projectIntroduction:
        'Placeholder for Project 02 Introduction. Outline the multi-product or multi-service ecosystem examined in this brand architecture study.',
      whyIChoseThisProject:
        'Placeholder for why you selected this structural challenge and what fascinated you about organizing complexity into clarity.',
      researchAndMarketAnalysis:
        'Placeholder for portfolio audit, customer navigation studies, and competitive architecture benchmarks.',
      problemIdentification:
        'Placeholder for naming overlap, brand dilution, or customer confusion identified during the audit.',
      targetAudience:
        'Placeholder for how distinct buyer personas navigate different tiers of the brand portfolio.',
      brandPositioning: {
        statement:
          'Placeholder for unified portfolio positioning statement linking parent equity with specialized offerings.',
        xAxisLow: 'Fragmented House',
        xAxisHigh: 'Unified Ecosystem',
        yAxisLow: 'Product-Led',
        yAxisHigh: 'Philosophy-Led',
        targetXPercent: 80,
        targetYPercent: 72,
      },
      visionMissionValues: {
        vision: 'Placeholder for overarching brand vision across the architecture.',
        mission: 'Placeholder for mission statement aligning all product tiers.',
        values: [
          'Clarity — Placeholder value definition',
          'Cohesion — Placeholder value definition',
          'Intentionality — Placeholder value definition',
        ],
      },
      brandPersonality: {
        summary:
          'Placeholder for shared tonal DNA and where individual sub-brands are permitted to flex their voice.',
        traits: [
          { leftLabel: 'Playful', rightLabel: 'Authoritative', positionPercent: 68 },
          { leftLabel: 'Minimal', rightLabel: 'Ornamental', positionPercent: 22 },
          { leftLabel: 'Accessible', rightLabel: 'Specialized', positionPercent: 64 },
        ],
      },
      brandArchitectureAndStrategy: {
        summary:
          'Placeholder for the core brand architecture framework—endorsed brands, sub-brands, or modular naming taxonomy.',
        modelType: 'Endorsed Architecture / Placeholder Model',
        tiers: [
          { level: 'Parent Endorser', role: 'Placeholder for trust, standards, and shared philosophy.' },
          { level: 'Category Pillars', role: 'Placeholder for distinct vertical offerings.' },
          { level: 'Nomenclature System', role: 'Placeholder for intuitive naming conventions.' },
        ],
      },
      uniqueSellingProposition:
        'Placeholder for the cohesive value proposition unlocked by the restructured brand architecture.',
      creativeDirection:
        'Placeholder for visual differentiation rules across tiers while preserving masterbrand recognition.',
      logoAndVisualIdentity: {
        summary:
          'Placeholder for lockup hierarchy, color-coding logic, and modular identity grid.',
        palette: [
          { label: 'Limestone Base', hex: '#EAE7E1' },
          { label: 'Monolith Charcoal', hex: '#1E1E1D' },
          { label: 'Vermilion Signal', hex: '#D9482B' },
        ],
        typographyNote: 'Placeholder for structural sans-serif hierarchy and numerical indexing.',
      },
      packagingAndAdvertising:
        'Placeholder for cross-portfolio packaging family consistency and launch communications.',
      businessModelRecommendations:
        'Placeholder for cross-sell pathways, tiered pricing perception, and portfolio expansion roadmap.',
      finalThoughtsAndLearnings:
        'Placeholder for key strategic takeaways on balancing brand flexibility with structural discipline.',
    },
  },
  {
    id: 'project-03',
    slug: 'case-study-03',
    number: '03',
    badgeShortTitle: 'CAREMISSTRY',
    badgeDiscipline: 'Circadian Skincare',
    title: 'CAREMISSTRY — Circadian Skincare Strategy',
    category: 'Circadian Skincare · Brand Strategy',
    year: '2026',
    shortDescription:
      'Circadian biology positioning, Fact.MR market sizing, competitor benchmarking, staged launch architecture, and scientific identity system for a 24-hour skin clock skincare brand.',
    accentColor: '#974B3E',
    accentSoftBg: '#FBF2F0',
    badgeShape: 'starburst',
    coverImage: '/assets/projects/caremisstry-object.png',
    coverAlt: 'Project 03 — CAREMISSTRY isolated 3D scientific wordmark',
    isIsolatedObject: true,
    masonryLayout: 'landscape',
    storytellingTone: 'Scientific Monograph',
    presentationSlides: CAREMISSTRY_SLIDES,
    caremisstryStudy: CAREMISSTRY_CASE_STUDY,
    sections: {
      projectIntroduction:
        'Placeholder for Project 03 Introduction. Present the campaign brief, cultural moment, and storytelling ambition.',
      whyIChoseThisProject:
        'Placeholder for your personal perspective on why this brand needed a sharper narrative or cultural point of view.',
      researchAndMarketAnalysis:
        'Placeholder for cultural tension research, audience media habits, and category advertising cliché analysis.',
      problemIdentification:
        'Placeholder for the communication gap—why existing messaging blended into category noise.',
      targetAudience:
        'Placeholder for audience mindset, emotional resonance points, and cultural touchpoints.',
      brandPositioning: {
        statement:
          'Placeholder for the campaign’s strategic territory and central human truth.',
        xAxisLow: 'Rational Feature Pitch',
        xAxisHigh: 'Cultural Storytelling',
        yAxisLow: 'Quiet Observation',
        yAxisHigh: 'Bold Provocation',
        targetXPercent: 82,
        targetYPercent: 66,
      },
      visionMissionValues: {
        vision: 'Placeholder for long-term cultural ambition.',
        mission: 'Placeholder for campaign communication objective.',
        values: [
          'Honesty — Placeholder value definition',
          'Warmth — Placeholder value definition',
          'Originality — Placeholder value definition',
        ],
      },
      brandPersonality: {
        summary:
          'Placeholder for narrative voice, editorial cadence, and emotional register across headlines and film.',
        traits: [
          { leftLabel: 'Literal', rightLabel: 'Poetic', positionPercent: 74 },
          { leftLabel: 'Formal', rightLabel: 'Conversational', positionPercent: 62 },
          { leftLabel: 'Urgent', rightLabel: 'Reflective', positionPercent: 70 },
        ],
      },
      brandArchitectureAndStrategy: {
        summary:
          'Placeholder for campaign rollout architecture: hero film/manifesto, mid-funnel storytelling, and community activation.',
        modelType: 'Integrated Campaign Funnel / Placeholder',
        tiers: [
          { level: 'Hero Manifesto', role: 'Placeholder for flagship emotional hook.' },
          { level: 'Editorial Print & OOH', role: 'Placeholder for high-craft visual statements.' },
          { level: 'Social & Experiential', role: 'Placeholder for participatory audience moments.' },
        ],
      },
      uniqueSellingProposition:
        'Placeholder for the core campaign proposition that reframes the product in consumers’ minds.',
      creativeDirection:
        'Placeholder for photography lighting, film pacing, copywriting rhythm, and art direction references.',
      logoAndVisualIdentity: {
        summary:
          'Placeholder for campaign typography lockups, graphic stamps, and visual framing guidelines.',
        palette: [
          { label: 'Raw Linen', hex: '#F3EFE6' },
          { label: 'Espresso Ink', hex: '#1F1D1A' },
          { label: 'Amber Ochre', hex: '#CA8A04' },
        ],
        typographyNote: 'Placeholder for campaign headline pairing and editorial serif callouts.',
      },
      packagingAndAdvertising:
        'Placeholder for out-of-home posters, print spreads, digital film storyboards, and limited edition collateral.',
      businessModelRecommendations:
        'Placeholder for media allocation logic, cultural partnership activations, and brand lift measurement ideas.',
      finalThoughtsAndLearnings:
        'Placeholder for learnings on crafting ideas that earn attention rather than interrupt.',
    },
  },
  {
    id: 'project-04',
    slug: 'case-study-04',
    number: '04',
    badgeShortTitle: 'Professional Chef',
    badgeDiscipline: 'Repositioning',
    title: 'PROFESSIONAL CHEF — From Failure to Repositioning',
    category: 'Strategic Repositioning · Meal-Kit Category',
    year: '2026',
    shortDescription:
      'Strategic repositioning study examining why Dinnr failed in the UK—and how transplanting its pre-measured meal-kit model into India solves real daily cooking friction for bachelors, students, and working professionals.',
    accentColor: '#481D33',
    accentSoftBg: '#F6EFF2',
    badgeShape: 'ticket',
    coverImage: '/assets/projects/profchef-object.png',
    coverAlt: 'Project 04 — Professional Chef isolated 3D burgundy emblem',
    isIsolatedObject: true,
    masonryLayout: 'square',
    storytellingTone: 'Strategic Repositioning',
    professionalChefStudy: PROFESSIONAL_CHEF_CASE_STUDY,
    sections: {
      projectIntroduction:
        'Placeholder for Project 04 Introduction. Describe the physical product category, shelf environment, and experiential scope.',
      whyIChoseThisProject:
        'Placeholder for why tactile brand expression and packaging strategy mattered here.',
      researchAndMarketAnalysis:
        'Placeholder for retail shelf audit, material sustainability benchmarks, and unboxing behavior insights.',
      problemIdentification:
        'Placeholder for shelf invisibility, excessive packaging waste, or disjointed physical-digital experience.',
      targetAudience:
        'Placeholder for sensory expectations, eco-consciousness, and gifting or daily-ritual buyer behaviors.',
      brandPositioning: {
        statement:
          'Placeholder for physical-first positioning statement anchored in craft and tactile distinction.',
        xAxisLow: 'Disposable Utility',
        xAxisHigh: 'Keepsake Ritual',
        yAxisLow: 'Clinical Minimalism',
        yAxisHigh: 'Earthbound Tactility',
        targetXPercent: 78,
        targetYPercent: 80,
      },
      visionMissionValues: {
        vision: 'Placeholder for regenerative or tactile product vision.',
        mission: 'Placeholder for elevating everyday physical touchpoints.',
        values: [
          'Material Honesty — Placeholder value',
          'Sensory Calm — Placeholder value',
          'Low-Impact Craft — Placeholder value',
        ],
      },
      brandPersonality: {
        summary:
          'Placeholder for how the brand feels in the hand—grounded, unhurried, and considered.',
        traits: [
          { leftLabel: 'Synthetic', rightLabel: 'Tactile', positionPercent: 88 },
          { leftLabel: 'Loud', rightLabel: 'Grounded', positionPercent: 78 },
          { leftLabel: 'Mass', rightLabel: 'Artisanal', positionPercent: 72 },
        ],
      },
      brandArchitectureAndStrategy: {
        summary:
          'Placeholder for SKU differentiation strategy across scents, editions, or product formats.',
        modelType: 'Modular SKU System / Placeholder',
        tiers: [
          { level: 'Signature Line', role: 'Placeholder for core hero SKUs.' },
          { level: 'Refill System', role: 'Placeholder for circularity and repeat engagement.' },
          { level: 'Gifting Editions', role: 'Placeholder for seasonal or limited-run packaging.' },
        ],
      },
      uniqueSellingProposition:
        'Placeholder for the distinct physical and experiential advantage on shelf and at home.',
      creativeDirection:
        'Placeholder for material palette, blind embossing, structural silhouettes, and photography direction.',
      logoAndVisualIdentity: {
        summary:
          'Placeholder for embossed seal design, label typography grid, and tactile production specs.',
        palette: [
          { label: 'Unbleached Kraft', hex: '#D9C7AE' },
          { label: 'Deep Forest', hex: '#059669' },
          { label: 'Stone Slate', hex: '#262928' },
        ],
        typographyNote: 'Placeholder for small-format label legibility and apothecary-inspired type pairing.',
      },
      packagingAndAdvertising:
        'Placeholder for structural dielines, unboxing sequence, retail display concepts, and tactile print ads.',
      businessModelRecommendations:
        'Placeholder for refill subscription economics, wholesale merchandising, and D2C unboxing retention.',
      finalThoughtsAndLearnings:
        'Placeholder for reflections on designing brands people want to hold onto.',
    },
  },
  {
    id: 'project-05',
    slug: 'case-study-05',
    number: '05',
    badgeShortTitle: 'Website Venture',
    badgeDiscipline: 'Client Acquisition & Web',
    title: 'INDEPENDENT WEBSITE VENTURE — Building Digital Presence for Local Businesses',
    category: 'Independent Venture · Local Business Websites',
    year: '2026',
    shortDescription:
      'Spotted local businesses lacking a digital presence, pitched tailored website demos, converted 4 clients with ₹0 initial investment, and built 3 live websites independently in under 36 hours each.',
    accentColor: '#141413',
    accentSoftBg: '#EAE8E2',
    badgeShape: 'orbit',
    coverImage: '/assets/projects/venture-object.png',
    coverAlt: 'Project 05 — Isolated 3D browser slate, brass chess knight, and compass sculpture for Independent Website Venture',
    isIsolatedObject: true,
    masonryLayout: 'feature',
    storytellingTone: 'Opportunity to Execution',
    independentVentureStudy: INDEPENDENT_VENTURE_CASE_STUDY,
    sections: {
      projectIntroduction:
        'Placeholder for Project 05 Introduction. Frame the legacy context, inflection point, and strategic transformation mandate.',
      whyIChoseThisProject:
        'Placeholder for why reimagining this brand’s purpose and identity was a compelling strategic puzzle.',
      researchAndMarketAnalysis:
        'Placeholder for stakeholder interviews, brand equity audit, and shifting cultural expectations.',
      problemIdentification:
        'Placeholder for legacy perception barriers—where past identity no longer matched future ambition.',
      targetAudience:
        'Placeholder for bridging loyal existing advocates with emerging next-generation audiences.',
      brandPositioning: {
        statement:
          'Placeholder for evolved positioning statement uniting heritage credibility with forward relevance.',
        xAxisLow: 'Legacy Convention',
        xAxisHigh: 'Future-Forward Clarity',
        yAxisLow: 'Internal Focus',
        yAxisHigh: 'Cultural Purpose',
        targetXPercent: 76,
        targetYPercent: 84,
      },
      visionMissionValues: {
        vision: 'Placeholder for renewed long-term brand horizon.',
        mission: 'Placeholder for modernized mission statement.',
        values: [
          'Progress — Placeholder value definition',
          'Integrity — Placeholder value definition',
          'Curiosity — Placeholder value definition',
        ],
      },
      brandPersonality: {
        summary:
          'Placeholder for the tonal shift—retaining earned authority while welcoming contemporary warmth.',
        traits: [
          { leftLabel: 'Nostalgic', rightLabel: 'Progressive', positionPercent: 76 },
          { leftLabel: 'Guarded', rightLabel: 'Transparent', positionPercent: 80 },
          { leftLabel: 'Conventional', rightLabel: 'Inventive', positionPercent: 72 },
        ],
      },
      brandArchitectureAndStrategy: {
        summary:
          'Placeholder for phased rebrand rollout strategy across internal culture, digital flagship, and external media.',
        modelType: 'Phased Transformation / Placeholder',
        tiers: [
          { level: 'Internal Alignment', role: 'Placeholder for team purpose workshops and brand book.' },
          { level: 'Digital & Editorial Flagship', role: 'Placeholder for owned storytelling channels.' },
          { level: 'Market Relaunch', role: 'Placeholder for external announcement and PR narrative.' },
        ],
      },
      uniqueSellingProposition:
        'Placeholder for the newly sharpened competitive edge created by the rebrand.',
      creativeDirection:
        'Placeholder for editorial layout systems, ink-and-paper contrast, and expressive brand guidelines.',
      logoAndVisualIdentity: {
        summary:
          'Placeholder for wordmark evolution, typographic discipline, and dynamic graphic language.',
        palette: [
          { label: 'Studio Paper', hex: '#F7F6F3' },
          { label: 'Charcoal Ink', hex: '#18181B' },
          { label: 'Plum Accent', hex: '#6D28D9' },
        ],
        typographyNote: 'Placeholder for Swiss-inspired grid typography paired with expressive serif commentary.',
      },
      packagingAndAdvertising:
        'Placeholder for relaunch editorial publications, keynote visuals, and brand awareness placements.',
      businessModelRecommendations:
        'Placeholder for new audience acquisition verticals, strategic partnerships, and long-term brand governance.',
      finalThoughtsAndLearnings:
        'Placeholder for final lessons on honoring brand heritage while designing for what comes next.',
    },
  },
  {
    id: 'project-06',
    slug: 'case-study-06',
    number: '06',
    badgeShortTitle: 'Project 06',
    badgeDiscipline: 'Cultural Strategy',
    title: 'Case Study 06 — Brand Experience & Cultural Strategy',
    category: 'Cultural Strategy & Direction',
    year: '2026',
    shortDescription:
      'Editable case study placeholder. Replace coverImage with your sixth supplied project image and add full strategic research and creative concepts here.',
    accentColor: '#0F766E',
    accentSoftBg: '#F0FDFA',
    badgeShape: 'scallop',
    coverImage: '/placeholders/project-06.svg',
    coverAlt: 'Minimalist sculptural placeholder visual for Project 06',
    masonryLayout: 'tall',
    storytellingTone: 'Experiential Monograph',
    sections: {
      projectIntroduction:
        'Placeholder for Project 06 Introduction. Introduce the brand context, strategic brief, and central creative thesis explored in this sixth case study.',
      whyIChoseThisProject:
        'Placeholder for rationale. Explain why you selected this brand or cultural space and what opportunity for differentiation stood out.',
      researchAndMarketAnalysis:
        'Placeholder for market research, audience interviews, category landscape analysis, and cultural insights.',
      problemIdentification:
        'Placeholder for the core strategic gap—what stopped the brand from resonating clearly with its intended audience.',
      targetAudience:
        'Placeholder for primary and secondary audience profiles, behavioral nuances, and cultural touchpoints.',
      brandPositioning: {
        statement:
          'Placeholder for positioning statement defining how this brand occupies a distinct space in the market.',
        xAxisLow: 'Expected Convention',
        xAxisHigh: 'Distinctive Point of View',
        yAxisLow: 'Transactional',
        yAxisHigh: 'Cultural & Experiential',
        targetXPercent: 79,
        targetYPercent: 81,
      },
      visionMissionValues: {
        vision: 'Placeholder for the long-term brand vision.',
        mission: 'Placeholder for the daily brand mission.',
        values: [
          'Resonance — Placeholder value definition',
          'Craft — Placeholder value definition',
          'Clarity — Placeholder value definition',
        ],
      },
      brandPersonality: {
        summary:
          'Placeholder for brand voice, tone characteristics, and experiential personality guidelines.',
        traits: [
          { leftLabel: 'Subtle', rightLabel: 'Expressive', positionPercent: 60 },
          { leftLabel: 'Traditional', rightLabel: 'Forward-Looking', positionPercent: 78 },
          { leftLabel: 'Structured', rightLabel: 'Fluid', positionPercent: 54 },
        ],
      },
      brandArchitectureAndStrategy: {
        summary:
          'Placeholder for strategic architecture linking brand story, physical or digital touchpoints, and community pillars.',
        modelType: 'Experiential Ecosystem / Placeholder',
        tiers: [
          { level: 'Core Narrative', role: 'Placeholder for foundational brand story.' },
          { level: 'Signature Experiences', role: 'Placeholder for flagship touchpoints.' },
          { level: 'Community Extensions', role: 'Placeholder for ongoing engagement.' },
        ],
      },
      uniqueSellingProposition:
        'Placeholder for the single-minded USP that makes this brand unmistakable.',
      creativeDirection:
        'Placeholder for creative direction, art direction references, and storytelling atmosphere.',
      logoAndVisualIdentity: {
        summary:
          'Placeholder for identity concepts, mark logic, and graphic system applications.',
        palette: [
          { label: 'Warm Stone', hex: '#EFEEEA' },
          { label: 'Charcoal Ink', hex: '#2A2A28' },
          { label: 'Deep Teal', hex: '#0F766E' },
        ],
        typographyNote: 'Placeholder for typographic pairing and layout rhythm.',
      },
      packagingAndAdvertising:
        'Placeholder for packaging, spatial activations, and advertising campaign concepts.',
      businessModelRecommendations:
        'Placeholder for commercial recommendations, partnership models, and strategic growth levers.',
      finalThoughtsAndLearnings:
        'Placeholder for final reflections and key strategic takeaways from Project 06.',
    },
  },
];

export const RESUME_DATA = {
  introduction:
    'Placeholder for your concise professional biography. Summarize your perspective as a brand strategist and creative thinker—how you bridge consumer psychology, cultural insight, and creative direction to build brands with unmistakable clarity.',
  education: [
    {
      period: 'Year – Year',
      degree: 'Degree / Program Placeholder (e.g., B.A. / M.A. in Brand Strategy or Communications)',
      institution: 'University or Institution Name Placeholder',
      note: 'Placeholder for academic focus, thesis topic, or honors.',
    },
    {
      period: 'Year',
      degree: 'Certification / Workshop Placeholder',
      institution: 'Program or School Placeholder',
      note: 'Placeholder for specialized training in research, positioning, or creative direction.',
    },
  ],
  skillsGrouped: [
    {
      group: 'Brand Strategy',
      items: [
        'Brand Positioning & Territory Mapping',
        'Brand Architecture & Portfolio Strategy',
        'Vision, Mission & Value Frameworks',
        'Competitive & Cultural Audits',
        'Unique Selling Proposition (USP)',
      ],
    },
    {
      group: 'Research & Psychology',
      items: [
        'Qualitative Audience Research',
        'Consumer Mindset & Motivation Mapping',
        'Category Semiotics & Trend Synthesis',
        'Problem Framing & Insight Distillation',
        'Brand Perception Analysis',
      ],
    },
    {
      group: 'Creative & Communication',
      items: [
        'Creative Direction & Art Direction Briefs',
        'Advertising Campaign Concepting',
        'Brand Voice & Narrative Systems',
        'Visual Identity Direction',
        'Packaging & Experiential Concepts',
      ],
    },
  ],
  experience: [
    {
      period: 'Year – Present',
      role: 'Role Title Placeholder (e.g., Independent Brand Strategist)',
      organization: 'Studio / Freelance / Agency Placeholder',
      description:
        'Placeholder for key responsibilities, strategic deliverables, and creative leadership contributions.',
    },
    {
      period: 'Year – Year',
      role: 'Previous Role / Internship Placeholder',
      organization: 'Organization Name Placeholder',
      description:
        'Placeholder for research support, campaign concepting, and cross-functional collaboration.',
    },
  ],
};

export interface FeedbackItem {
  id: string;
  name: string;
  designation: string;
  feedbackText: string;
  avatarUrl?: string;
  initials: string;
}

export const FEEDBACK_ITEMS: FeedbackItem[] = [
  {
    id: 'feedback-01',
    name: 'Reviewer Name 01',
    designation: 'Designation / Creative Director Placeholder',
    feedbackText:
      'Placeholder for genuine feedback or mentor observation. Replace this block with real commentary on your strategic thinking, project clarity, or creative direction.',
    initials: 'R1',
  },
  {
    id: 'feedback-02',
    name: 'Reviewer Name 02',
    designation: 'Designation / Brand Lead Placeholder',
    feedbackText:
      'Placeholder for collaborator or educator observation. Highlight how your research, positioning framework, or storytelling stood out during a project.',
    initials: 'R2',
  },
  {
    id: 'feedback-03',
    name: 'Reviewer Name 03',
    designation: 'Designation / Peer or Client Placeholder',
    feedbackText:
      'Placeholder for client or team reflection. Add specific notes about your problem-solving approach and brand communication perspective.',
    initials: 'R3',
  },
];
