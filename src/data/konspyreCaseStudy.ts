export interface KonspyreCaseStudyData {
  brandName: string;
  tagline: string;
  segment: string;
  slides: string[];
  chapters: {
    id: string;
    num: string;
    title: string;
  }[];
  strategicApproach: {
    philosophy: string;
    intro: string;
    workflowPillars: string[];
    entryStrategyIntro: string;
    productRange: {
      priority: string;
      category: string;
      priceRange: string;
      role: string;
    }[];
    seasonalNote: string;
  };
  brandNameThinking: {
    wordmark: string;
    etymology: { part: string; root: string; meaning: string }[];
    narrative: string;
  };
  marketResearch: {
    intro: string;
    purchaseFrequency: { category: string; context: string; count: string; share: string }[];
    frustrations: { title: string; share: string; detail: string }[];
    wishlist: { title: string; detail: string }[];
    overpricedItems: { item: string; fairValue: string; marketPrice: string; perception: string; reason: string }[];
    returnTriggers: { reason: string; share: string; rootCause: string }[];
    preferenceDrivers: { driver: string; share: string; detail: string }[];
    hardToFindProducts: string[];
    switchingDrivers: { driver: string; share: string; detail: string }[];
    willingnessToPay: { feature: string; premiumRange: string; valueProposition: string }[];
  };
  competitiveLandscape: {
    tiers: { tier: string; brands: string }[];
    directCompetitors: string;
    indirectCompetitors: string;
    competitorGaps: {
      brand: string;
      source: string;
      gaps: string[];
    }[];
    strategicGuardrails: string[];
  };
  targetAudience: {
    demographics: { label: string; value: string }[];
    psychographics: { label: string; value: string }[];
    purchasingBehavior: string;
  };
  brandPositioning: {
    statement: string;
    valueProposition: string;
    favorableImage: string;
    coreMessage: string;
    distinctiveness: string;
    pillars: { label: string; detail: string }[];
  };
  brandFoundation: {
    vision: string;
    tone: string;
    voice: string;
    personality: string;
    communicationRule: string;
  };
  logoStory: {
    intro: string;
    symbolismParagraph: string;
    elements: { title: string; description: string }[];
    plateImage: string;
    plateCaption: string;
  };
  identityAndPackaging: {
    typography: string;
    colors: { name: string; hex: string; role: string }[];
    packagingMaterial: string;
    unboxingSteps: { title: string; description: string }[];
    plateImage: string;
    plateCaption: string;
  };
  exclusivityAndCommunity: {
    intro: string;
    pillars: { title: string; description: string }[];
  };
  uniqueBrandExperience: {
    olfactoryTitle: string;
    olfactoryDescription: string;
    collarRevealNote: string;
  };
  advertisingConcept: {
    mediaStrategy: string;
    creativeDirectionIntro: string;
    environmentDetails: string[];
    scriptScenes: { scene: string; setting: string; action: string }[];
    closeupShots: string[];
  };
  brandConsistency: {
    summary: string;
    commitments: string[];
  };
}

export const KONSPYRE_SLIDES = [
  '/slides/konspyre/slide-1.png',
  '/slides/konspyre/slide-2.png',
  '/slides/konspyre/slide-3.png',
  '/slides/konspyre/slide-4.png',
  '/slides/konspyre/slide-5.png',
];

export const KONSPYRE_CASE_STUDY: KonspyreCaseStudyData = {
  brandName: 'KONSPYRE_',
  tagline: 'Stand Apart. Rise Above.',
  segment: "Men's Mid-Luxury Fashion Brand",
  slides: KONSPYRE_SLIDES,
  chapters: [
    { id: 'chapter-01', num: '01', title: 'The Strategic Approach' },
    { id: 'chapter-02', num: '02', title: 'Thinking Behind the Brand Name' },
    { id: 'chapter-03', num: '03', title: 'Market Research & Consumer Insights' },
    { id: 'chapter-04', num: '04', title: 'Competitive Landscape' },
    { id: 'chapter-05', num: '05', title: 'Understanding the Target Audience' },
    { id: 'chapter-06', num: '06', title: 'Brand Positioning' },
    { id: 'chapter-07', num: '07', title: 'Brand Foundation' },
    { id: 'chapter-08', num: '08', title: 'The Story Behind the Logo' },
    { id: 'chapter-09', num: '09', title: 'Brand Identity & Packaging' },
    { id: 'chapter-10', num: '10', title: 'Exclusivity Strategy & Community' },
    { id: 'chapter-11', num: '11', title: 'Unique Brand Experience' },
    { id: 'chapter-12', num: '12', title: 'Advertising Concept & Creative Direction' },
    { id: 'chapter-13', num: '13', title: 'Brand Consistency' },
  ],
  strategicApproach: {
    philosophy:
      'Never give people what they love—make them fall in love with what you want to give.',
    intro:
      'This practical case study documents the positioning and brand development of KONSPYRE_, a new men’s mid-luxury clothing brand. Rather than chasing fleeting trends, the strategic process moves through four connected phases: grounding decisions in consumer research, carving out a sharp positioning territory, crafting a memorable visual and sensory identity, and scripting high-impact brand storytelling.',
    workflowPillars: [
      'Market Research Insights & Analysis',
      'Brand Positioning',
      'Brand Identity',
      'Ad Scripting & Concepting',
    ],
    entryStrategyIntro:
      'To enter the market with focus rather than overextending across categories, production concentrates on three foundational wardrobe pillars—workwear shirts, chinos, and structured T-shirts—supported by a small batch of high-tier exclusives to anchor the brand’s luxury stature.',
    productRange: [
      {
        priority: '01',
        category: 'Workwear Shirts',
        priceRange: '₹4,000 – ₹7,000',
        role: 'Core mid-range entry focus engineered around signature collar architecture.',
      },
      {
        priority: '02',
        category: 'Chinos',
        priceRange: '₹4,500 – ₹8,000',
        role: 'Core mid-range smart-casual and executive trouser offering.',
      },
      {
        priority: '03',
        category: '240 GSM Structured T-Shirts',
        priceRange: '₹2,999 – ₹4,999',
        role: 'Heavyweight, shape-retaining tees designed for elevated everyday confidence.',
      },
      {
        priority: '04',
        category: 'Exclusives (Business Attire)',
        priceRange: '₹9,000 – ₹11,000',
        role: 'Limited high-range runs produced selectively to set and uphold brand standards.',
      },
      {
        priority: '05',
        category: 'Standard T-Shirts',
        priceRange: '₹2,999 – ₹4,999',
        role: 'Accessible entry silhouettes carrying the brand’s signature collar detailing.',
      },
    ],
    seasonalNote:
      'Every season introduces dedicated seasonal wear crafted in distinctive, limited-run premium designs.',
  },
  brandNameThinking: {
    wordmark: 'KONSPYRE_',
    etymology: [
      {
        part: 'KON',
        root: 'Con — Confidence',
        meaning:
          'Empowering individuals to own their identity and carry themselves with quiet, unshakable self-assurance.',
      },
      {
        part: 'SPYRE',
        root: 'Spire — Aspire (Aspirational)',
        meaning:
          'Inspiring individuals to pursue ambitious goals and continuously evolve toward their ideal selves.',
      },
    ],
    narrative:
      '“KONSPYRE” fuses confidence and aspiration into a single identity—representing a brand built for men who believe in themselves and steadily strive for greater heights.',
  },
  marketResearch: {
    intro:
      'Primary consumer research was conducted to uncover how men actually shop, what triggers frustration or returns, where competitors fall short on quality, and which garment innovations justify a premium price.',
    purchaseFrequency: [
      {
        category: 'Casual T-Shirts & Polos',
        context: 'Daily home and outdoor wear with a high replacement rate',
        count: '21',
        share: '42.0%',
      },
      {
        category: 'Workwear Shirts & Chinos',
        context: 'Office dress codes and smart-casual flexibility',
        count: '14',
        share: '28.0%',
      },
      {
        category: 'Jeans & Denim Trousers',
        context: 'Durability and multi-outfit pairing',
        count: '8',
        share: '16.0%',
      },
      {
        category: 'Activewear & Athleisure',
        context: 'Gym, sports, and casual weekend errands',
        count: '4',
        share: '8.0%',
      },
      {
        category: 'Ethnic & Festive Kurta Sets',
        context: 'Seasonal weddings, festivals, and religious occasions',
        count: '3',
        share: '6.0%',
      },
    ],
    frustrations: [
      {
        title: 'Inconsistent Sizing Across Brands',
        share: '36%',
        detail:
          'A Medium in one label fits like a Small in another, making online ordering unpredictable.',
      },
      {
        title: 'Color Fading & Fabric Shrinkage',
        share: '28%',
        detail:
          'Noticeable fabric stiffness, color dulling, or collar distortion after just 3 to 5 home wash cycles.',
      },
    ],
    wishlist: [
      {
        title: 'True-to-Size Regional Fit Profiles',
        detail:
          'Athletic cuts with roomier thighs, tapered calves, and broader shoulder room tailored to Indian male proportions.',
      },
      {
        title: 'Breathable Climate-Resistant Fabrics',
        detail:
          'Pure long-staple cotton, bamboo-cotton blends, and 100% linen at mid-tier pricing rather than steep luxury markups.',
      },
      {
        title: 'Smart Stretch & Wrinkle-Free Workwear',
        detail:
          'Trousers with discrete flexible waistbands and non-iron shirts built for effortless daily routines.',
      },
      {
        title: 'Custom Hemming & Inseam Options',
        detail:
          'Standardized “Short”, “Regular”, and “Tall” trouser lengths to remove third-party alteration costs.',
      },
    ],
    overpricedItems: [
      {
        item: 'Basic Printed T-Shirts',
        fairValue: '₹400 – ₹700',
        marketPrice: '₹1,200 – ₹2,500',
        perception: 'Very High (84%)',
        reason: 'Steep markups charged solely for small logo prints on ordinary cotton.',
      },
      {
        item: 'Synthetic Blend Blazers / Suits',
        fairValue: '₹2,500 – ₹4,000',
        marketPrice: '₹7,000 – ₹15,000',
        perception: 'High (76%)',
        reason: 'Heavy polyester blends that trap heat, cause sweating, and feel stiff.',
      },
    ],
    returnTriggers: [
      {
        reason: 'Sizing Discrepancies & Poor Fit',
        share: '44.0%',
        rootCause: 'Garments run tighter across the chest or thighs than brand size charts suggest.',
      },
      {
        reason: 'Color Discrepancy (Online vs. Real)',
        share: '22.0%',
        rootCause: 'Studio lighting exaggerates vibrancy; the delivered piece looks muted or dull.',
      },
      {
        reason: 'Harsh or Scratchy Fabric Texture',
        share: '18.0%',
        rootCause: 'High synthetic blends or stiff chemical finishes straight out of the package.',
      },
      {
        reason: 'Defective Stitching or Zipper Faults',
        share: '10.0%',
        rootCause: 'Loose threads, uneven hemlines, or sticking zipper hardware.',
      },
      {
        reason: 'Unflattering Real-Life Silhouette',
        share: '6.0%',
        rootCause: 'Cuts that look sharp on studio models but fail on standard body types.',
      },
    ],
    preferenceDrivers: [
      {
        driver: 'Fit Consistency & Sizing Predictability',
        share: '34%',
        detail:
          'Once a buyer knows their exact size with brands like Louis Philippe, Raymond, or Rare Rabbit, online reorders feel risk-free.',
      },
      {
        driver: 'Fabric Durability & Construction Quality',
        share: '26%',
        detail:
          'Labels such as Linen Club, Zodiac, and Park Avenue earn loyalty through collar structure and weave longevity after washing.',
      },
      {
        driver: 'Value for Money & Accessibility',
        share: '22%',
        detail:
          'Brands like Netplay, Snitch, and Peter England deliver contemporary silhouettes under ₹1,200.',
      },
      {
        driver: 'Design Distinctiveness & Status',
        share: '18%',
        detail:
          'Premium labels like Rare Rabbit appeal through subtle branding, considered detailing, and modern palettes.',
      },
    ],
    hardToFindProducts: [
      'Flexible-waist tailored dress trousers offering hidden side-stretch without looking casual',
      'Athletic-fit tapered chinos with room for muscular thighs and a clean ankle taper',
      'Pure 100% linen shirts priced under ₹2,000 for high-heat summer comfort',
      'Modern slim-fit kurta sets equipped with deep functional pockets for phones and wallets',
      'Heavyweight anti-pill cotton T-shirts (220+ GSM) that retain opacity and structure over time',
    ],
    switchingDrivers: [
      {
        driver: 'Instant Fit Perfection',
        share: '38%',
        detail: 'Garments that fit properly right off the rack with zero tailoring needed.',
      },
      {
        driver: 'Superior Price-to-Quality Ratio',
        share: '30%',
        detail: 'Long-staple cotton or linen priced ~25% sharper than legacy mall outlets.',
      },
      {
        driver: 'Hassle-Free Doorstep Exchanges',
        share: '18%',
        detail: 'Seamless 30-day trial and replacement with zero return shipping cost.',
      },
      {
        driver: 'Ethical & Sustainable Transparency',
        share: '14%',
        detail: 'Certified organic, chemical-free production with transparent supply chains.',
      },
    ],
    willingnessToPay: [
      {
        feature: 'True Non-Iron 100% Long-Staple Cotton Shirts',
        premiumRange: '₹2,500 – ₹4,000 (vs. ₹1,500 standard)',
        valueProposition: 'Eliminates daily ironing while keeping a crisp executive appearance.',
      },
      {
        feature: 'Soft-Washed Pure Linen Shirts',
        premiumRange: '₹3,000 – ₹5,000 (vs. ₹2,000 blend)',
        valueProposition: 'Pre-softened 100% linen engineered for extreme heat and humidity.',
      },
      {
        feature: 'Heavyweight (240 GSM) Structured T-Shirts',
        premiumRange: '₹1,200 – ₹1,800 (vs. ₹600 basic tee)',
        valueProposition: 'Complete opacity, anti-shrinkage, and durability across 50+ washes.',
      },
      {
        feature: 'Expandable-Waist Tech Chinos',
        premiumRange: '₹2,800 – ₹4,200 (vs. ₹2,000 standard)',
        valueProposition: 'All-day desk comfort paired with a crisp formal silhouette.',
      },
    ],
  },
  competitiveLandscape: {
    tiers: [
      {
        tier: 'Mass & Value Brands',
        brands: 'Netplay (Reliance Retail), Peter England (ABFRL), Max Fashion, Snitch, Cantabil, Dennis Lingo',
      },
      {
        tier: 'Mid-Premium Workwear & Smart Casuals',
        brands: 'Allen Solly, Louis Philippe, Zodiac, Blackberrys, Indian Terrain, Park Avenue (Raymond), Van Heusen',
      },
      {
        tier: 'Premium & Lifestyle Labels',
        brands: 'Rare Rabbit, Linen Club, Arrow, Flying Machine, Mufti, Celio India',
      },
      {
        tier: 'Ethnic & Heritage Celebration Wear',
        brands: 'Manyavar, Fabindia, Tasva (ABFRL), JadeBlue',
      },
    ],
    directCompetitors:
      'Rare Rabbit, Bombay Shirt Company, Louis Philippe, Van Heusen, and Linen Club (operating in overlapping pricing and men’s fashion territories).',
    indirectCompetitors:
      'Tasva, Shantnu & Nikhil (S&N), JadeBlue, and House of Pataudi (similar price tier within ethnic or occasionwear).',
    competitorGaps: [
      {
        brand: 'Rare Rabbit',
        source: 'rarerabbit.com / customer reviews',
        gaps: [
          'Price inflation perception: basic graphic tees priced at ₹1,500+ increasingly draw criticism compared to Uniqlo or Zudio.',
          'Post-wash garment shrinkage tightening armholes and shortening torso lengths after standard cold washes.',
          'Partial shipment disputes where missing items in multi-piece orders are denied based on internal dispatch logs.',
          'Graphic print cracking and color bleeding onto lighter adjacent fabrics over time.',
        ],
      },
      {
        brand: 'Louis Philippe',
        source: 'louisphilippe.com / customer reviews',
        gaps: [
          'High price points for everyday basics (₹1,290+ solid tees, ₹500+ trunks) viewed as steep without discount coupons.',
          'Inconsistent outerwear quality showing linting and pilling after 4–5 washes.',
          'Sizing variations across product lines—trunks fit true to size while certain polos and joggers run unexpectedly tight.',
          'Promotional dispatch delays coupled with communication gaps in order tracking.',
        ],
      },
      {
        brand: 'Van Heusen',
        source: 'vanheusen.com / customer reviews',
        gaps: [
          'Tight slim-fit cuts across the shoulders and chest forcing customers to size up.',
          'Color fading and rougher cotton hand-feel after 2–3 machine washes on entry lines.',
          'Workmanship and finishing defects including loose threads, uneven button stitching, and collar curling.',
          'Direct D2C customer support lags and delayed refunds compared to marketplace orders.',
        ],
      },
      {
        brand: 'Bombay Shirt Company',
        source: 'Minus One Journal / customer feedback',
        gaps: [
          'Reverse-logistics breakdowns leaving customers asked to self-ship returns at their own expense.',
          'Order data leaks and phishing calls quoting exact order numbers, items, and addresses to demand fake re-payments.',
          'Zipper track jams and runner failures on travel joggers after limited wear.',
          'Noticeable dullness or texture discrepancy between promotional studio shots and delivered garments.',
        ],
      },
    ],
    strategicGuardrails: [
      'Showcasing an aspirational, elevated lifestyle rather than generic catalog photography',
      'Predictable sizing and true regional fit profiles',
      'Non-shrinkable fabric engineering and fade-resistant dye quality',
      'Accurate online-to-real color fidelity',
      'Frictionless doorstep returns and exchanges',
      'Strict customer order data protection against leaks',
      'Zero tolerance for stitching, collar, or hardware finishing defects',
    ],
  },
  targetAudience: {
    demographics: [
      { label: 'Age Group', value: '25–35 (core professionals) and 18–25 (student aspirants)' },
      { label: 'Gender', value: 'Male' },
      { label: 'Income Bracket', value: '₹1.5L – ₹2L monthly' },
      {
        label: 'Occupation',
        value: 'Working professionals, businessmen, and ambitious student aspirants (tees)',
      },
      {
        label: 'Key Context & Location',
        value: 'Hyderabad—private meetings, executive events, parties (shirts), and festivals',
      },
    ],
    psychographics: [
      { label: 'Lifestyle', value: 'Mid-luxury / affluent aspirant' },
      { label: 'Interests', value: 'Fitness, sharp fashion, designer clothing, and automobiles' },
      { label: 'Attitude', value: 'Commanding (“bossy”), self-assured, and effortlessly nonchalant' },
      { label: 'Core Values', value: 'Confidence, mutual support, and a resilient mindset' },
      { label: 'Aspirations', value: 'Being respected, successful, physically fit, and entrepreneurial' },
      { label: 'Personality', value: 'Naturally stands out in social gatherings through composed presence' },
    ],
    purchasingBehavior:
      'Loyal repeat buyers who purchase purposefully for birthdays, weddings, parties, and decisive meetings—every occasion where presence and confidence matter.',
  },
  brandPositioning: {
    statement:
      'Bringing confidence through premium-quality fabrics and distinctive collar designs, empowering aspirants to stand out and conquer.',
    valueProposition: 'Tailored for ambitious people who want craftsmanship that speaks before they do.',
    favorableImage: 'An elevated, modern luxury lifestyle.',
    coreMessage: 'A luxury-caliber brand anchored by unmistakable fabric and collar quality.',
    distinctiveness:
      'KONSPYRE’s signature lies in collar-engineered polo tees and shirts—structured to hold their silhouette—paired with mid-luxury pricing, original design signatures, and deliberate color proportions.',
    pillars: [
      {
        label: 'Functional Benefit',
        detail: 'Signature collar construction, reliable fit, clean stitching, enduring fabrics, and curated colors.',
      },
      {
        label: 'Emotional Benefit',
        detail: 'Quiet, commanding confidence in every room.',
      },
      {
        label: 'Tone of Communication',
        detail: 'Nonchalant, self-assured masculine composure.',
      },
      {
        label: 'Reason to Believe',
        detail: 'Built directly to solve the quality, shrinkage, and fit compromises buyers face elsewhere.',
      },
    ],
  },
  brandFoundation: {
    vision:
      'To be recognized for distinctive collar architecture and premium lifestyle designs as a defining mid-luxury brand.',
    tone: 'Confident masculine',
    voice: 'Aspirational',
    personality: 'Confident, composed, and unbothered',
    communicationRule:
      'Every touchpoint—from fabric tension to spoken dialogue—reinforces self-belief without ever feeling loud or desperate for attention.',
  },
  logoStory: {
    intro:
      'The KONSPYRE emblem was conceived around a single visual tension: multiple distinct faces sharing one unmistakable expression of confidence.',
    symbolismParagraph:
      'Together, the sculpted faces and golden tonal variations symbolize diversity of identity and perspective united by self-belief—mirroring KONSPYRE’s colour-driven design philosophy while anchoring a consistent, confident brand identity.',
    elements: [
      {
        title: 'Multiple Faces',
        description: 'Represents diverse identities, individual perspectives, and personal ambition.',
      },
      {
        title: 'Single Confident Expression',
        description: 'Unites every wearer under one shared brand personality built on composure.',
      },
      {
        title: 'Distinctive Collar Silhouettes',
        description:
          'Each profile wears a unique collar design—different collars for different occasions, paired with the same confident expression and aspirational mindset.',
      },
    ],
    plateImage: '/slides/konspyre/slide-3.png',
    plateCaption: 'Original presentation slide — Human-led AI sculptural emblem and KONSPYRE wordmark lockup.',
  },
  identityAndPackaging: {
    typography: 'Atlante Display — selected for sculptural serif authority and editorial poise.',
    colors: [
      { name: 'Deep Forest Green', hex: '#183630', role: 'Primary brand canvas & rigid outer packaging' },
      { name: 'Burnished Gold', hex: '#B7934E', role: 'Embossed emblem, typography & signature trim' },
      { name: 'Cream White', hex: '#F5F2EB', role: 'Garment contrast, tissue wrap & editorial relief' },
    ],
    packagingMaterial: 'Rigid zero-plastic box architecture—completely plastic-free.',
    unboxingSteps: [
      {
        title: '01. Premium Outer Packaging',
        description:
          'Deep forest green rigid boxes finished with gold-embossed branding establish luxury positioning the moment the box arrives.',
      },
      {
        title: '02. Collar-First Unboxing Reveal',
        description:
          'Each shirt or polo is folded so the signature collar is the very first element visible upon opening—putting the brand’s core differentiation front and center before the garment is even lifted out.',
      },
    ],
    plateImage: '/slides/konspyre/slide-4.png',
    plateCaption: 'Original presentation slide — Deep green gold-embossed box, wax-sealed wrap, and collar-first reveal.',
  },
  exclusivityAndCommunity: {
    intro:
      'Rather than discounting aggressively to chase volume, KONSPYRE builds long-term equity through belonging, curated access, and cultural leadership.',
    pillars: [
      {
        title: 'Member-Only Products & Early Access',
        description:
          'Loyal customers receive access to members-only releases, second-purchase rewards, festive gifts, and first invitations to upcoming launches and private events.',
      },
      {
        title: 'Exclusive Fashion Showcases',
        description:
          'Private fashion walks showcasing experimental, non-retail designer concepts created strictly to elevate creative standards and reinforce luxury stature.',
      },
      {
        title: 'Aspirational Connection Programs',
        description:
          'Curated events featuring motivational talks and founder networking—building real relationships among ambitious individuals who embody the KONSPYRE mindset.',
      },
    ],
  },
  uniqueBrandExperience: {
    olfactoryTitle: 'Signature Olfactory Branding',
    olfactoryDescription:
      'Before sealing each delivery box, packaging is lightly infused with a carefully chosen floral fragrance—rare enough to feel distinctive, yet subtle and recognizable in upscale environments. Whenever a customer encounters a similar scent out in the world, it triggers an immediate subconscious recall of KONSPYRE.',
    collarRevealNote:
      'Paired with the collar-first folding architecture inside a plastic-free box, unboxing engages touch, sight, and scent in one cohesive signature ritual.',
  },
  advertisingConcept: {
    mediaStrategy:
      'Prioritize focused, high-impact awareness over repetitive ad spamming—investing in fewer, higher-craft film concepts with meaningful production budgets.',
    creativeDirectionIntro:
      'Instead of another generic model standing in a tee, the campaign sells a complete executive lifestyle built around architectural luxury, dominance, and quiet composure.',
    environmentDetails: [
      'Luxury villas, private executive chambers, upscale party venues, and architectural minimalism',
      'Signature props: horses, sports cars, classic monochrome office contrast, and private outdoor meetings',
      'Refined sound design and crisp VFX supporting visual poise without clutter',
    ],
    scriptScenes: [
      {
        scene: 'Scene 01 · The Morning Ritual',
        setting: 'Luxury residence walk-in closet with a glass display wall of curated polos',
        action:
          'Back-angle shot of a tall, fit model unboxing a fresh KONSPYRE polo from its luxury package and putting it on, framed against a glass-encased collection wall.',
      },
      {
        scene: 'Scene 02 · Command & Deal Closure',
        setting: 'Luxury villa driveway, sports car, and monochrome corporate office',
        action:
          'Long-lens shot walking out holding a sleek file, stepping into his sports car. Inside the office, every employee is dressed in black and white while he wears crisp white—standing out effortlessly before shaking hands in his chamber to close the deal.',
      },
      {
        scene: 'Scene 03 · The Nonchalant Call',
        setting: 'Quiet moment of relaxation',
        action:
          'His phone rings. He answers in a calm, assured masculine tone with just two words: “Yes. Coming, on my way.”',
      },
      {
        scene: 'Scene 04 · Evening Presence',
        setting: 'Upscale evening party',
        action:
          'He enters wearing a black-and-red cheetah-patterned full-sleeve shirt. Every eye in the room turns; he holds a composed beat, smiles warmly, greets his friends, and moves effortlessly with the music.',
      },
    ],
    closeupShots: [
      'Signature collar silhouette',
      'Internal collar construction & stitch density',
      'Natural fabric texture under raking light',
      'Tailored chest and shoulder fit',
      'Unique hardware & trim details',
      'Collar structural retention in movement',
    ],
  },
  brandConsistency: {
    summary:
      'Luxury positioning collapses the moment product quality or post-purchase service breaks its promise. Brand consistency is treated as an active operational discipline.',
    commitments: [
      'Never compromise on any promise communicated in branding or advertising',
      'Monitor sales performance and customer feedback continuously to resolve friction early',
      'Deliver 24/7 responsive customer support and effortless doorstep exchanges',
      'Maintain strict order data security and online-to-real color fidelity across every release',
    ],
  },
};
