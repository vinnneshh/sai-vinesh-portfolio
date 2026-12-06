export interface ProfessionalChefCaseStudyData {
  brandName: string;
  originalBrandName: string;
  section1Heading: string;
  centralQuestion: string;
  editorialIntro: string[];
  strategicPremiseNote: string;
  section2Heading: string;
  chapters: { id: string; num: string; title: string }[];
  originalConceptDinnr: {
    launchTimeline: { label: string; detail: string }[];
    summary: string;
    businessModel: string;
    intendedExperience: string[];
  };
  whyDinnrFailed: {
    summary: string;
    failurePillars: { title: string; analysis: string }[];
    distinctionComparison: {
      dimension: string;
      originalDinnr: string;
      repositionedConcept: string;
    }[];
  };
  newMarketOpportunity: {
    summary: string;
    whyIndiaMatters: string;
    targetSegments: {
      segment: string;
      friction: string;
      repositionedValue: string;
    }[];
    strategicShiftSummary: string;
  };
  brandIdentityAndPackaging: {
    summary: string;
    logoImage: string;
    logoCaption: string;
    packagingImage: string;
    packagingCaption: string;
    palette: { name: string; hex: string; role: string }[];
  };
  // Section 05 – Problems Professional Chef Is Designed to Solve
  problemsDesignedToSolve: {
    id: string;
    num: string;
    title: string;
    details: string[];
    bullets?: string[];
  }[];
  // Section 06 – How Professional Chef Actually Works
  howItWorks: {
    dualRole: string[];
    summary: string;
    components: {
      title: string;
      description: string;
    }[];
  };
  // Section 07 – The Customer Experience: Chicken Biryani Example
  chickenBiryaniJourney: {
    intro: string;
    steps: {
      step: string;
      title: string;
      description: string;
      highlight?: string;
    }[];
  };
  // Section 08 – Recipe Ingredient Breakdown
  recipeIngredientBreakdown: {
    caption: string;
    rows: {
      ingredient: string;
      quantity: string;
      originalPriceInfo: string;
    }[];
  };
  // Section 09 – Cost Comparison & Customer Savings
  costComparison: {
    summary: string;
    blocks: {
      label: string;
      amount: string;
      note: string;
      emphasis?: boolean;
    }[];
    originalCalculation: string;
    dataIntegrityNote: string;
  };
  // Section 10 – Initial Delivery & Advertising Strategy
  deliveryAndAdvertisingStrategy: {
    initialApproachTitle: string;
    initialApproachSummary: string;
    initialPoints: string[];
    longTermAmbitionTitle: string;
    longTermAmbitionDetail: string;
  };
  // Section 11 – Repositioning Objectives
  repositioningObjectives: string[];
  // Section 12 – Business Challenges
  businessChallenges: {
    title: string;
    detail: string;
  }[];
  // Section 13 – Customer Pain Points
  customerPainPoints: {
    num: string;
    point: string;
  }[];
  // Section 14 – Complete Market Segmentation
  marketSegmentation: {
    primaryAudience: string[];
    secondaryAudience: string[];
    behaviour: string[];
    income: string;
    gender: string;
    interests: string[];
    personality: string;
    initialHypothesisTitle: string;
    initialHypothesis: string[];
  };
  // Section 15 – Brand Foundation
  brandFoundation: {
    purpose: {
      originalIntention: string;
      statement: string;
    };
    vision: {
      originalIdea: string;
      statement: string;
    };
    mission: {
      originalIdeas: string[];
      statement: string;
    };
    values: string[];
  };
  // Section 16 – Brand Positioning & Hero Products
  positioningAndHeroProducts: {
    positioningStatement: string;
    heroProductsNote: string;
    productBenefits: string[];
  };
  // Section 17 – Brand Personality & Advertising
  personalityAndAdvertising: {
    archetypes: string[];
    attributes: string[];
    toneOfVoice: string[];
    advertisingStatement: string;
    advertisingConceptTitle: string;
    advertisingConceptDescription: string;
  };
  // Section 18 – Future Brand Extensions
  futureBrandExtensions: {
    statusNote: string;
    conceptSummary: string;
    pillars: string[];
  };
  // Section 19 – Complete Brand Identity Specifications
  brandIdentitySpecifications: {
    brandName: string;
    originalLogoConcept: string;
    logoReferenceImage: string;
    paletteSpecs: {
      label: string;
      value: string;
      hex: string;
      usage: string;
    }[];
    typography: string;
    packaging: string;
    packagingReferenceImage: string;
  };
}

export const PROFESSIONAL_CHEF_CASE_STUDY: ProfessionalChefCaseStudyData = {
  brandName: 'PROFESSIONAL CHEF',
  originalBrandName: 'Dinnr (UK · 2012–2014)',
  section1Heading: 'FROM FAILURE TO REPOSITIONING',
  centralQuestion:
    'What if a product that failed in one market could solve a genuine problem in another?',
  editorialIntro: [
    'Most strategic case studies celebrate brands built from scratch. This study begins at a shutdown notice. In 2012, London-based startup Dinnr launched with a seemingly intuitive promise: deliver pre-measured raw ingredients and chef-tested recipe cards straight to busy urbanites so they could cook restaurant-quality dinners without waste or grocery planning.',
    'Within two years, Dinnr closed. Not because the operational execution was broken—but because it was solving a low-urgency problem inside a UK retail ecosystem already overflowing with convenient supermarkets, chilled ready meals, and neighborhood grocery access.',
    'Rather than discarding the product mechanism, this repositioning study asks a deeper strategic question: what happens when you relocate the exact same pre-portioned meal-kit architecture into urban India—a market shaped by rising solo living, bachelor households, hostel students, and young working professionals caught between expensive daily takeout and the friction of cooking from scratch?',
  ],
  strategicPremiseNote:
    'Product failure is rarely proof that an idea is worthless; more often, it signals a mismatch between the solution, the geography, and the cultural urgency of the customer.',
  section2Heading: 'BEHIND THE REPOSITIONING',
  chapters: [
    { id: 'pc-01', num: '01', title: 'The Original Concept – Dinnr' },
    { id: 'pc-02', num: '02', title: 'Understanding Why Dinnr Failed' },
    { id: 'pc-03', num: '03', title: 'Identifying a New Market Opportunity' },
    { id: 'pc-04', num: '04', title: 'Repositioned Identity & Meal Kit System' },
    { id: 'pc-05', num: '05', title: 'Problems Designed to Solve' },
    { id: 'pc-06', num: '06', title: 'How Professional Chef Works' },
    { id: 'pc-07', num: '07', title: 'Customer Experience: Chicken Biryani' },
    { id: 'pc-08', num: '08', title: 'Recipe Ingredient Breakdown' },
    { id: 'pc-09', num: '09', title: 'Cost Comparison & Savings' },
    { id: 'pc-10', num: '10', title: 'Initial Delivery & Advertising' },
    { id: 'pc-11', num: '11', title: 'Repositioning Objectives' },
    { id: 'pc-12', num: '12', title: 'Business Challenges' },
    { id: 'pc-13', num: '13', title: 'Customer Pain Points' },
    { id: 'pc-14', num: '14', title: 'Complete Market Segmentation' },
    { id: 'pc-15', num: '15', title: 'Brand Foundation' },
    { id: 'pc-16', num: '16', title: 'Brand Positioning & Hero Products' },
    { id: 'pc-17', num: '17', title: 'Brand Personality & Advertising' },
    { id: 'pc-18', num: '18', title: 'Future Brand Extensions' },
    { id: 'pc-19', num: '19', title: 'Brand Identity Specifications' },
  ],
  originalConceptDinnr: {
    launchTimeline: [
      { label: 'Origin & Market', detail: 'London, United Kingdom — Founded by Michal Bohanes' },
      { label: 'Launch Window', detail: 'Launched in 2012; ceased operations in early 2014' },
      { label: 'Category', detail: 'On-demand pre-measured recipe ingredient & meal-kit delivery' },
    ],
    summary:
      'Dinnr was built to take the planning and waste out of home cooking. Customers browsed curated dinner recipes online, selected dishes for the evening, and received a box containing the exact measured quantities of raw ingredients—down to single cloves, herbs, spices, and sauces—paired with step-by-step preparation instructions.',
    businessModel:
      'Direct-to-consumer e-commerce model operating on curated weekly or on-demand recipe selections, sourcing fresh perishable produce and specialty pantry items, portioning them centrally, and fulfilling home deliveries across London.',
    intendedExperience: [
      'Eliminate grocery list planning and post-work supermarket queues for London professionals.',
      'Prevent leftover specialty ingredients—such as buying an entire jar of paste or bunch of herbs for a single recipe.',
      'Empower everyday home cooks to prepare ambitious, flavorful evening meals with predictable results.',
    ],
  },
  whyDinnrFailed: {
    summary:
      'Dinnr’s post-mortem revealed a classic product-market mismatch: customers liked the idea conceptually, yet did not experience a painful enough problem in daily London life to sustain repeat purchasing at viable unit economics.',
    failurePillars: [
      {
        title: 'Lack of Genuine Market Demand',
        analysis:
          'Dinnr mistook polite consumer compliments for urgent demand. Cooking an elaborate multi-step recipe on a weekday evening remained a discretionary lifestyle choice rather than a pressing necessity, resulting in low repeat frequency.',
      },
      {
        title: 'Mismatch With Actual Customer Needs',
        analysis:
          'When UK professionals were genuinely tired after work, they did not want a 30-to-45-minute cooking project—they wanted immediate heat-and-eat convenience or effortless takeout. Those who enjoyed cooking preferred browsing ingredients themselves.',
      },
      {
        title: 'Relentless Supermarket Competition',
        analysis:
          'High-density UK supermarkets (Tesco, Sainsbury’s, Waitrose, M&S) already placed fresh produce, pre-chopped stir-fry packs, and gourmet dine-in meal deals on virtually every corner at lower prices and instant pickup.',
      },
      {
        title: 'Unrealistic Business & Scaling Targets',
        analysis:
          'Operating perishable cold-chain inventory and hand-portioning small batches demanded high order volume and predictable subscriptions to cover logistics—targets that proved unsustainable when organic demand plateaued.',
      },
    ],
    distinctionComparison: [
      {
        dimension: 'Primary Geography & Retail Context',
        originalDinnr:
          'United Kingdom (London), where dense neighborhood supermarkets already offered pre-washed packs and ready-to-cook convenience.',
        repositionedConcept:
          'Urban India (Tier-1 & university/tech hubs), where single-serve raw ingredient buying is fragmented and full grocery packs cause constant waste.',
      },
      {
        dimension: 'Core Customer Motivation',
        originalDinnr:
          'Aspirational weekend-style gourmet cooking pitched to time-pressed professionals who defaulted to ready meals instead.',
        repositionedConcept:
          'Everyday self-reliance, nutrition control, and zero-waste cooking confidence for people living away from family kitchens.',
      },
      {
        dimension: 'Target Audience Focus',
        originalDinnr:
          'Broad urban dinner cooks without a sharp, underserved behavioral niche.',
        repositionedConcept:
          'Focused on bachelors, outstation students, and young working professionals managing tight budgets, small kitchens, and busy schedules.',
      },
      {
        dimension: 'Competitive Alternative',
        originalDinnr:
          'Fought directly against Waitrose/M&S convenience shelves on price and speed.',
        repositionedConcept:
          'Replaces expensive daily restaurant delivery, repetitive tiffin fatigue, and the guesswork of buying 15 separate spices for one meal.',
      },
    ],
  },
  newMarketOpportunity: {
    summary:
      'When transplanted from London’s supermarket-saturated streets to India’s fast-urbanizing metro and educational hubs, the underlying pre-portioned meal-kit mechanism addresses an entirely different structural reality.',
    whyIndiaMatters:
      'Millions of young Indians relocate to metro cities and college towns for higher education and early careers. Living in rented flats, PGs, or shared apartments, they want hygienic home-cooked food—but Indian retail largely sells whole spices, full condiment bottles, and family-sized vegetable bundles ill-suited to cooking for one or two people.',
    targetSegments: [
      {
        segment: 'Bachelors Living Independently',
        friction:
          'Buying full masala packets, oil, and produce for occasional cooking leads to spoiled groceries and cluttered kitchens, pushing them back toward unhealthy delivery.',
        repositionedValue:
          'Exact single- or twin-portion kits remove upfront pantry investment and deliver fresh home-cooked meals with zero leftover spoilage.',
      },
      {
        segment: 'Outstation & Hostel Students',
        friction:
          'Limited kitchen equipment, tight monthly allowances, and monotonous mess or canteen food create cravings for real homemade comfort dishes.',
        repositionedValue:
          'Guided, pre-measured kits turn minimal-utensil cooking into a predictable, affordable skill rather than an intimidating chore.',
      },
      {
        segment: 'Working Professionals & Young Earners',
        friction:
          'Long workdays and commute exhaustion leave no bandwidth for grocery runs, chopping, or ingredient measurement—while daily cloud-kitchen ordering hurts health and savings.',
        repositionedValue:
          'Prep-ready measured ingredients compress cooking time so professionals retain control over oil, spice, and hygiene without the mental load.',
      },
    ],
    strategicShiftSummary:
      'Repositioning shifts the brand from “a nice-to-have recipe box in a supermarket-rich city” to “an effortless daily kitchen companion for India’s solo and shared-living generation.”',
  },
  brandIdentityAndPackaging: {
    summary:
      'Renamed Professional Chef to replace Dinnr’s casual shorthand with a promise of confidence—signaling that anyone opening the box can execute a chef-calibrated dish cleanly, regardless of prior kitchen experience.',
    logoImage: '/assets/aistudio/professionalchef_logo_28649cf7.png',
    logoCaption:
      'Professional Chef brand emblem — combining the toque, whisk, flame, and steaming bowl in warm ivory linework on deep burgundy.',
    packagingImage: '/assets/aistudio/Screenshot_2026-11-30_181514_16ba1cce.png',
    packagingCaption:
      'Meal Kit Box packaging concept — carry-handle structural box in matte plum burgundy with metallic gold cloche line art.',
    palette: [
      {
        name: 'Aubergine Burgundy',
        hex: '#481D33',
        role: 'Primary brand & Meal Kit Box ground — rich culinary warmth and distinction',
      },
      {
        name: 'Warm Ivory Cream',
        hex: '#F4EFE6',
        role: 'Emblem linework & clean editorial contrast',
      },
      {
        name: 'Champagne Gold',
        hex: '#C7A56B',
        role: 'Foil packaging accents elevating everyday self-cooking into a craft ritual',
      },
    ],
  },
  problemsDesignedToSolve: [
    {
      id: 'prob-01',
      num: '01',
      title: 'Unnecessary Ingredient Purchases',
      details: [
        "Indian households don't frequently prepare certain foods, such as pasta and other unfamiliar recipes.",
        'When they want to prepare these dishes, they often need to purchase entire bottles of ketchup, mayonnaise and other ingredients, even when only three or four spoons are required.',
        'The remaining ingredients often remain unused and eventually expire.',
        'Professional Chef addresses this by providing complete recipe ingredients in the exact quantities required for one cooking session, reducing unnecessary spending and food wastage.',
      ],
    },
    {
      id: 'prob-02',
      num: '02',
      title: 'Cooking Difficulties Among Bachelors',
      details: ['Students and working bachelors often experience specific day-to-day barriers:'],
      bullets: [
        'Limited budgets.',
        'Limited cooking knowledge.',
        'Less motivation or time to cook.',
      ],
    },
    {
      id: 'prob-03',
      num: '03',
      title: 'Working Professionals',
      details: ['Full-time schedules and compact urban apartments create distinct friction points:'],
      bullets: [
        'Insufficient time.',
        'Limited storage space for excess groceries.',
        'Limited cooking knowledge.',
        'Tiredness from grocery shopping.',
      ],
    },
    {
      id: 'prob-04',
      num: '04',
      title: 'Low-Budget Month Ends',
      details: [
        'Purchasing entire grocery packs can be difficult during financially constrained periods.',
        'The proposed service provides an alternative through smaller, recipe-specific ingredient quantities.',
      ],
    },
    {
      id: 'prob-05',
      num: '05',
      title: 'Food Expense Tracking',
      details: [
        'Help customers understand and manage their cooking expenses.',
      ],
    },
    {
      id: 'prob-06',
      num: '06',
      title: 'Limited Household Groceries',
      details: [
        'Provide a solution when customers have almost no groceries available at home, apart from basic necessities such as cooking gas.',
      ],
    },
  ],
  howItWorks: {
    dualRole: [
      'An educational cooking platform.',
      'A recipe-specific measured-ingredient delivery service.',
    ],
    summary:
      'Every touchpoint connects ingredient supply directly with real-time guidance so customers never feel abandoned halfway through a dish.',
    components: [
      {
        title: 'Professionally Measured Ingredients',
        description:
          'The platform determines the quantities of ingredients required to prepare a particular recipe. The purpose is to provide the correct quantities for a successful cooking experience without forcing customers to purchase entire grocery packets or bottles.',
      },
      {
        title: 'AI Video Assistant',
        description:
          "Customers who don't know how to cook can follow visual cooking instructions through the AI assistant.",
      },
      {
        title: 'AI Voice Assistant',
        description: 'Provides voice-based guidance throughout the cooking process.',
      },
      {
        title: 'Interactive Cooking Checklist',
        description:
          'Even customers who understand cooking procedures can follow a structured list of steps and tick off each completed stage.',
      },
    ],
  },
  chickenBiryaniJourney: {
    intro:
      'To demonstrate how measured ingredient delivery and AI assistance work together in practice, the original case study maps a complete customer journey around preparing chicken biryani.',
    steps: [
      {
        step: 'Step 01',
        title: 'Select a Recipe',
        description:
          'A customer opens the application and sees a Professional Chef chicken biryani recipe for 500g of chicken, with a proposed ingredient-kit price of ₹79.',
        highlight: '500g chicken recipe · ₹79 kit',
      },
      {
        step: 'Step 02',
        title: 'Customise Ingredients',
        description:
          'The customer can edit or add additional ingredients according to personal preference. The ingredient quantities are adjusted according to the amount of chicken available.',
        highlight: 'Quantity-scaled to chicken',
      },
      {
        step: 'Step 03',
        title: 'Add Rice',
        description:
          'Rice is not included in the original ingredient kit. The customer can separately add 200g of rice for ₹12.',
        highlight: '+ 200g rice for ₹12',
      },
      {
        step: 'Step 04',
        title: 'Receive Ingredients',
        description: 'The selected ingredients are delivered to the customer.',
        highlight: 'Measured kit delivered',
      },
      {
        step: 'Step 05',
        title: 'Start Cooking With AI',
        description:
          'The customer opens the application and activates the AI assistant using the camera. The assistant guides the customer throughout the cooking process, making cooking accessible even to someone with very little cooking knowledge.',
        highlight: 'Camera-assisted guidance',
      },
    ],
  },
  recipeIngredientBreakdown: {
    caption:
      'Complete chicken recipe ingredient specification from the original working notes, preserving every listed quantity and price detail as recorded.',
    rows: [
      { ingredient: 'Chicken', quantity: '500 g', originalPriceInfo: '₹150' },
      { ingredient: 'Onions', quantity: '2 medium (150 g)', originalPriceInfo: '₹50/kg' },
      { ingredient: 'Tomatoes', quantity: '2 medium (150 g)', originalPriceInfo: '₹30/kg' },
      { ingredient: 'Green chillies', quantity: '3', originalPriceInfo: '₹61/kg' },
      {
        ingredient: 'Ginger-garlic paste',
        quantity: '2 tbsp',
        originalPriceInfo: '₹138/kg or ₹10/packet',
      },
      { ingredient: 'Turmeric powder', quantity: '½ tsp', originalPriceInfo: '₹10/packet' },
      { ingredient: 'Red chilli powder', quantity: '2 tsp', originalPriceInfo: '₹10/packet' },
      { ingredient: 'Coriander powder', quantity: '2 tsp', originalPriceInfo: '₹10/packet' },
      { ingredient: 'Garam masala', quantity: '½ tsp', originalPriceInfo: '₹10/packet' },
      { ingredient: 'Cumin seeds', quantity: '½ tsp', originalPriceInfo: '₹10/packet' },
      { ingredient: 'Cinnamon', quantity: '1 small piece', originalPriceInfo: '₹10/packet' },
      { ingredient: 'Cloves', quantity: '3', originalPriceInfo: 'Not specified' },
      { ingredient: 'Bay leaf', quantity: '1', originalPriceInfo: 'Not specified' },
      { ingredient: 'Curry leaves', quantity: '2 sprigs', originalPriceInfo: 'Not specified' },
      { ingredient: 'Coriander leaves', quantity: '¼ cup', originalPriceInfo: '₹10/packet' },
      { ingredient: 'Oil', quantity: '4 tbsp', originalPriceInfo: '₹180/litre' },
      {
        ingredient: 'Salt',
        quantity: '1–1¼ tsp, adjustable to taste',
        originalPriceInfo: '₹20/packet',
      },
      { ingredient: 'Water', quantity: '200–250 ml', originalPriceInfo: 'Not specified' },
    ],
  },
  costComparison: {
    summary:
      'Comparing the upfront out-of-pocket spend required to buy full retail packets versus purchasing professionally measured recipe quantities for a single chicken dish.',
    blocks: [
      {
        label: 'Full Grocery Purchase (Without Chicken)',
        amount: '₹520–₹600',
        note: 'Average cost of purchasing full packets and bottles of ingredients without chicken.',
      },
      {
        label: 'Full Grocery Purchase (With Chicken)',
        amount: '~₹750',
        note: 'Approximate combined retail cost when purchasing chicken alongside full ingredient packs.',
      },
      {
        label: 'One Chicken Recipe (With Chicken)',
        amount: '₹229',
        note: 'Cost required for preparing one chicken recipe including chicken via measured quantities.',
        emphasis: true,
      },
      {
        label: 'Measured Kit Cost (Without Chicken)',
        amount: '₹79',
        note: 'Ingredient-kit cost excluding chicken, enabling low-commitment single-meal preparation.',
        emphasis: true,
      },
    ],
    originalCalculation: '₹229 − ₹150 = ₹79',
    dataIntegrityNote:
      'Working-Document Note: The figures above represent the original approximate estimates from the source notes and do not fully reconcile line-by-line; they are preserved as originally estimated without silent recalculation.',
  },
  deliveryAndAdvertisingStrategy: {
    initialApproachTitle: 'Initial Operating Approach',
    initialApproachSummary:
      'At the beginning, Professional Chef does not intend to establish its own delivery service immediately.',
    initialPoints: [
      'Use existing quick-commerce delivery services initially.',
      'Focus on independent advertising and building brand awareness.',
    ],
    longTermAmbitionTitle: 'Long-Term Operational Ambition',
    longTermAmbitionDetail:
      'Develop an independent door-delivery service as a long-term objective once brand demand and order density are established.',
  },
  repositioningObjectives: [
    'Develop a platform for educating customers about recipes and supplying quantity-measured ingredients.',
    'Provide an AI-featured professional cooking chef experience.',
    'Develop an independent door-delivery service as a long-term goal.',
    'Eliminate unnecessary food wastage, excessive ingredient purchases and concerns about storing unused groceries.',
  ],
  businessChallenges: [
    {
      title: 'High Estimated Investment Requirements',
      detail: 'Significant capital requirement anticipated for platform buildout, sourcing, portioning, and technology.',
    },
    {
      title: 'Limited Suitability for Larger Families',
      detail: 'Customers cooking for larger families may prefer purchasing ingredients in bulk from supermarkets rather than single-recipe kits.',
    },
    {
      title: 'Inventory Management & AI Training',
      detail: 'Maintaining accurate perishable stock levels alongside training AI cooking guidance systems across diverse scenarios.',
    },
    {
      title: 'Maintaining Proper Recipe Taste & Quality',
      detail: 'Ensuring pre-measured ingredients consistently produce dependable flavour across orders.',
    },
    {
      title: 'Delivery Infrastructure & Budget Limitations',
      detail: 'Operational constraints around reliable last-mile logistics within lean early-stage budgets.',
    },
    {
      title: 'Varying Taste Preferences & Cooking Styles',
      detail: 'Different customers prefer different ingredient quantities and personal cooking styles.',
    },
    {
      title: 'Small Ingredient Packaging',
      detail: 'The challenge of developing practical, hygienic packaging for micro-measured spice, condiment, and produce quantities.',
    },
  ],
  customerPainPoints: [
    { num: '01', point: 'Insufficient ingredients according to individual taste preferences.' },
    {
      num: '02',
      point:
        'Shortage of utensils and difficulties using available utensils according to AI cooking guidance.',
    },
    { num: '03', point: 'Delayed or improper delivery services.' },
    { num: '04', point: 'Delivery charges.' },
  ],
  marketSegmentation: {
    primaryAudience: [
      'Bachelors',
      'Students and working professionals',
      'Non-cooks',
      'Households with fewer than three members',
    ],
    secondaryAudience: [
      'People who do not frequently experiment with different recipes',
    ],
    behaviour: [
      'Price-conscious',
      'Convenience-seeking',
      'Concerned about ingredient wastage',
      'Interested in experimenting with food',
      'Interested in learning cooking',
      'Prefer home-cooked food over ordering restaurant meals',
    ],
    income: '₹10,000–₹50,000',
    gender: 'All genders',
    interests: ['Self-cooking', 'Exploring different recipes'],
    personality: 'People interested in cooking',
    initialHypothesisTitle: 'Initial Audience Hypothesis',
    initialHypothesis: [
      'Students aged 16–21, male and female.',
      'Working professionals aged 21–28, male and female.',
      'People facing low-budget emergencies.',
      'People with limited cooking knowledge.',
    ],
  },
  brandFoundation: {
    purpose: {
      originalIntention:
        'Being a helping hand for amateurs and people unfamiliar with cooking new recipes, by providing the required ingredients in one convenient delivery.',
      statement:
        'Making professional cooking accessible to everyone by eliminating the complexity, cost and uncertainty of preparing unfamiliar recipes.',
    },
    vision: {
      originalIdea:
        'Becoming an online marketplace where people can order recipe-specific ingredients instead of purchasing large quantities of groceries unnecessarily.',
      statement:
        "To become India's most accessible cooking companion, empowering people to prepare diverse, quality meals at home without unnecessary expenses or ingredient wastage.",
    },
    mission: {
      originalIdeas: [
        'Instant deliveries.',
        'Ingredients supplied according to recipe requirements.',
        'Reducing ingredient wastage and unnecessary spending.',
        'AI training based on the utensils available to customers.',
      ],
      statement:
        'To simplify home cooking through professionally measured ingredients, affordable recipe kits and intelligent cooking assistance that makes every recipe easier to prepare.',
    },
    values: [
      'Continuous Improvement',
      'Customer Friendly',
      'Quality Delivering',
    ],
  },
  positioningAndHeroProducts: {
    positioningStatement:
      'A professional chef recipe with measured and customizable ingredients at your door along with user-friendly AI guidance for flavourful cooking without buying more than you need.',
    heroProductsNote:
      'Focused on recipes and cooking items that people do not prepare frequently, such as sushi and other unfamiliar dishes.',
    productBenefits: [
      'Avoid unnecessary ingredient expenses.',
      'Reduce food wastage.',
      'Make unfamiliar cooking easier through guided assistance.',
    ],
  },
  personalityAndAdvertising: {
    archetypes: ['Caregiver', 'Sage'],
    attributes: ['Friendly', 'Innovative', 'Trustworthy', 'Supportive', 'Professional'],
    toneOfVoice: ['Educational', 'Friendly'],
    advertisingStatement: 'Cook anything but only with what you need.',
    advertisingConceptTitle: 'Advertising Concept — The Home Date',
    advertisingConceptDescription:
      'A couple enjoying a home date, ordering ingredients through Professional Chef and having fun while cooking together.',
  },
  futureBrandExtensions: {
    statusNote: 'Future Brand Extension Concept · Not an Existing Operation',
    conceptSummary:
      'Professional Chef could extend into physical, on-the-spot kitchen restaurants designed around the same core philosophy.',
    pillars: [
      'Ready-measured ingredients prepared for immediate cooking.',
      'AI cooking guidance integrated right at the station.',
      'Customers preparing food with step-by-step assistance.',
      'The same simplified cooking experience brought inside a physical restaurant space.',
    ],
  },
  brandIdentitySpecifications: {
    brandName: 'Professional Chef',
    originalLogoConcept:
      "A chef's hat integrated with a spoon-like element and a bowl underneath, with a flame suggesting that the chef is cooking the meal.",
    logoReferenceImage: '/assets/aistudio/professionalchef_logo_28649cf7.png',
    paletteSpecs: [
      {
        label: 'Logo Colour (Pantone)',
        value: 'Pantone #301728',
        hex: '#301728',
        usage: 'Primary brand & logo color specification',
      },
      {
        label: 'Light Ground / Contrast',
        value: 'White',
        hex: '#FFFFFF',
        usage: 'Clean surface contrast and reverse emblem clarity',
      },
      {
        label: 'Text Colour',
        value: 'Black',
        hex: '#000000',
        usage: 'Primary text legibility across communications',
      },
    ],
    typography: 'Poppins Bold',
    packaging: 'Lunch-carriage-inspired packaging',
    packagingReferenceImage: '/assets/aistudio/Screenshot_2026-11-30_181514_16ba1cce.png',
  },
};
