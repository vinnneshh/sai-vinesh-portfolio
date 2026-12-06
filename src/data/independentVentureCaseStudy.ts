export interface VentureStatItem {
  value: string;
  label: string;
  emphasis?: boolean;
}

export interface DeliveredWebsiteItem {
  code: string;
  name: string;
  industry: string;
  url: string;
  purpose: string;
  highlights: string[];
  desktopScreenshot?: string;
  mobileScreenshot?: string;
  embedRestricted?: boolean;
  verifiedClinicPreview?: {
    tagline: string;
    location: string;
    hours: string;
    services: string[];
  };
}

export interface IndependentVentureCaseStudyData {
  title: string;
  subtitle: string;
  introSummary: string;
  opportunity: {
    heading: string;
    paragraphs: string[];
  };
  approach: {
    heading: string;
    steps: {
      num: string;
      text: string;
    }[];
  };
  commercialResults: {
    heading: string;
    stats: VentureStatItem[];
    pricingClarification: string;
  };
  selectedWork: {
    heading: string;
    intro: string;
    websites: DeliveredWebsiteItem[];
  };
  execution: {
    heading: string;
    summary: string;
    tools: {
      name: string;
      role: string;
    }[];
    turnaroundNote: string;
  };
  whatILearned: {
    heading: string;
    paragraphs: string[];
  };
}

export const INDEPENDENT_VENTURE_CASE_STUDY: IndependentVentureCaseStudyData = {
  title: 'INDEPENDENT WEBSITE VENTURE',
  subtitle: 'Building Digital Presence for Local Businesses',
  introSummary:
    'Beyond strategy decks, I wanted to test whether I could spot a real gap in my own local market, pitch business owners directly, win paying clients, and build working websites on my own from start to finish.',
  opportunity: {
    heading: '01. The Opportunity',
    paragraphs: [
      'While looking up nearby local businesses, I noticed a clear pattern: many of them either had no website at all or relied on an incomplete listing that gave customers very little to go on.',
      'I saw an opportunity to give these businesses a proper online home—somewhere potential customers could clearly check their services, see their work, find their location, and reach out without friction.',
    ],
  },
  approach: {
    heading: '02. My Approach',
    steps: [
      {
        num: '01',
        text: 'Identified potential businesses through Google Business Profiles.',
      },
      {
        num: '02',
        text: 'Examined their existing online presence.',
      },
      {
        num: '03',
        text: 'Identified opportunities to improve their digital presentation.',
      },
      {
        num: '04',
        text: 'Created personalised website demonstrations for potential clients.',
      },
      {
        num: '05',
        text: 'Approached businesses and presented the demonstrations.',
      },
      {
        num: '06',
        text: 'Converted interested prospects into website projects.',
      },
    ],
  },
  commercialResults: {
    heading: '03. Commercial Results',
    stats: [
      { value: '₹0', label: 'Initial investment' },
      { value: '10', label: 'Businesses approached' },
      { value: '4', label: 'Converted clients' },
      { value: '3', label: 'Websites delivered' },
      { value: '₹9,000', label: 'Revenue from completed websites', emphasis: true },
      { value: '<36 Hours', label: 'Development time per website' },
    ],
    pricingClarification:
      'Each completed website was priced at ₹3,000. Out of 4 converted clients, 3 websites have been delivered and billed (₹9,000 total revenue).',
  },
  selectedWork: {
    heading: '04. Selected Work',
    intro:
      'Three completed client websites across hospitality, beauty care, and healthcare—each structured around what that specific business needed its visitors to see and do.',
    websites: [
      {
        code: 'A',
        name: 'GANGA FARMS',
        industry: 'Hospitality & Events',
        url: 'https://ganga-farms.vercel.app/',
        purpose:
          'Built for a local farm and events venue so prospective hosts could browse event spaces, view photos of the property, check location details, and reach the venue directly for bookings.',
        highlights: [
          'Clear showcase of the farm setting and event facilities',
          'Direct venue location and enquiry access for event bookings',
          'Mobile-friendly layout for families comparing venues on their phones',
        ],
      },
      {
        code: 'B',
        name: 'SWAG UNISEX SALON',
        industry: 'Beauty & Personal Care',
        url: 'https://swag-unisex-saloon.vercel.app/',
        purpose:
          'Built for a unisex hair and grooming salon to organize its service offerings, reflect the studio style online, and make it easy for local walk-ins and regulars to connect.',
        highlights: [
          'Structured hair, beauty, and grooming service presentation',
          'Visual styling tailored to a modern unisex salon identity',
          'Quick location access and appointment contact flow',
        ],
      },
      {
        code: 'C',
        name: 'SIRI COSMETIC DENTAL CARE',
        industry: 'Healthcare',
        url: 'https://siri-dental-care.vercel.app/',
        purpose:
          'Built for a dental clinic to give patients clear trust signals, transparent treatment information, clinic hours, and a straightforward way to enquire or schedule a visit.',
        highlights: [
          'Organized overview of dental and cosmetic treatments',
          'Clean, calm layout focused on patient clarity and clinic credibility',
          'Accessible clinic timings, address, and appointment contact',
        ],
        embedRestricted: true,
        verifiedClinicPreview: {
          tagline: 'Cosmetic & Comprehensive Dental Solutions',
          location: 'First Floor, 2-62/12, Suraram Village Road, Hyderabad',
          hours: 'Mon – Sun · 10:00 AM – 8:00 PM',
          services: [
            'Routine Checkups & Scaling',
            'Root Canal Treatments',
            'Dental Implants',
            'Orthodontics & Aligners',
            'Smile Corrections',
            'Wisdom Tooth Surgery',
            'Crowns & Bridges',
            'Pediatric Dental Care',
          ],
        },
      },
    ],
  },
  execution: {
    heading: '05. Execution',
    summary:
      'I handled every part of these three builds independently—making the design decisions, structuring each business’s content, developing the interfaces, and deploying the live sites within 36 hours per project.',
    tools: [
      {
        name: 'Chat GPT',
        role: 'Content structuring & early planning',
      },
      {
        name: 'AI Studios',
        role: 'Rapid interface prototyping & front-end build',
      },
      {
        name: 'Vercel',
        role: 'Production hosting & live deployment',
      },
    ],
    turnaroundNote: 'Completed end-to-end in under 36 hours per website.',
  },
  whatILearned: {
    heading: '06. What I Learned',
    paragraphs: [
      'Spotting an opportunity starts with paying attention to ordinary gaps. Looking closely at Google Business Profiles showed me how many capable local businesses were losing credibility simply because customers could not see their services or reach them easily online.',
      'Approaching business owners cold taught me that showing beats telling. Walking in with a personalised website demo turned an abstract pitch into something concrete they could react to right away, which made converting prospects much more natural.',
      'Working across three completely different industries—an event venue, a salon, and a dental clinic—pushed me to listen to what each business actually needed and turn those requirements into clean, working websites on a tight 36-hour turnaround.',
    ],
  },
};
