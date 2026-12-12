(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.VictorMooreLogic = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PROJECTS = [
    {
      id: 'rezmo',
      title: 'REZMO',
      domain: 'rezmo.online',
      liveUrl: 'https://rezmo.online',
      category: 'ai-cloud',
      categoryLabel: 'AI & Cloud',
      tags: ['AI Memory Layer', 'Cloudflare MCP', 'Full-Stack SaaS'],
      poster: 'images/project-rezmo.png',
      video: 'videos/rezmo-demo.mp4',
      featured: true,
      metric: '5 ms DB round-trip · 2,480+ tests',
      summary:
        'Eliminates the productivity drain of repeating business context across disconnected AI tools by storing portable memory inside a user’s own Google Drive and serving it to Claude and Grok over a Cloudflare MCP server. Teams and founders get instant continuity, hardened data ownership, and sub-10 ms backend responsiveness without vendor lock-in.',
      highlights: [
        'Consent-gated MCP server deployed on Cloudflare Workers, DNS & WAF',
        'Colocated PostgreSQL 17 & Redis architecture reducing DB latency from 112 ms to 5 ms',
        'Live Paystack billing, custom SEO setup, and non-technical onboarding guides',
      ],
    },
    {
      id: 'veloce-motors',
      title: 'Veloce Motors',
      domain: 'Luxury Automotive Showroom',
      liveUrl: '',
      category: 'commerce-luxury',
      categoryLabel: 'Commerce & Luxury',
      tags: ['Interactive Showroom', 'Financing Engine', 'Concierge Booking'],
      poster: 'images/showcase-veloce.jpg',
      video: '/assets/aistudio/WhatsApp_Video_2026-12-01_at_22.37.54_cb5be6af.mp4',
      featured: false,
      metric: 'Interactive illumination · Live APR estimator',
      summary:
        'Transforms high-ticket exotic and EV browsing into an interactive digital showroom with touch-awakened vehicle illumination, trim inspection, and a live monthly ownership calculator. Converts qualified buyers straight into showroom appointments or home concierge test drives with zero friction.',
      highlights: [
        'Touch-activated headlight illumination across flagship Mercedes-AMG, Lamborghini & Porsche models',
        'Real-time payment calculator with down payment, trade-in, term & credit tier controls',
        'Dual-mode showroom visit and home concierge test-drive scheduler',
      ],
    },
    {
      id: 'glace',
      title: 'Glacé Atelier',
      domain: 'Ceremonial Matcha & Café',
      liveUrl: '',
      category: 'hospitality-food',
      categoryLabel: 'Hospitality & Food',
      tags: ['Digital Flagship', 'Artisanal Menu', 'Express Pickup'],
      poster: 'images/showcase-glace.jpg',
      video: '/assets/aistudio/WhatsApp_Video_2026-12-01_at_22.37.22_48e86059.mp4',
      featured: false,
      metric: 'Mood-shifting UI · Timed pickup bar',
      summary:
        'Replaces static café menus with a moody, flavor-responsive digital flagship where guests explore ceremonial matcha and botanical drinks with instant customization. Increases average order size and speeds up counter throughput through built-in express pickup time-slot booking.',
      highlights: [
        'Dynamic atmospheric color transitions synced to each signature drink',
        'Interactive split-panel artisanal menu with quick-add and customization controls',
        'Express pickup bar allowing guests to reserve exact preparation windows',
      ],
    },
    {
      id: 'greece-islands',
      title: 'Greece Islands',
      domain: 'Aegean Travel & Concierge',
      liveUrl: '',
      category: 'travel-wellness',
      categoryLabel: 'Travel & Wellness',
      tags: ['Destination Explorer', 'Interactive Card Deck', 'Concierge Funnel'],
      poster: 'images/showcase-greece.jpg',
      video: '/assets/aistudio/WhatsApp_Video_2026-12-01_at_22.40.03_c90e91d4.mp4',
      featured: false,
      metric: '5 island guides · Private route builder',
      summary:
        'Removes multi-island trip planning overwhelm by letting travelers visually compare Santorini, Milos, Mykonos, Zakynthos, and Crete inside one fluid interactive explorer. Guides high-intent luxury travelers straight into a tailored private island-hopping inquiry desk for higher booking conversion.',
      highlights: [
        'Interactive 3D fanned destination deck with live coordinates and landmark previews',
        'Deep-dive island explorer drawer with must-see coves, beaches, and daily rates',
        'Structured private concierge itinerary inquiry flow built for 24-hour desk turnaround',
      ],
    },
    {
      id: 'kova',
      title: 'KOVA Apparel',
      domain: 'Technical Outerwear Commerce',
      liveUrl: '',
      category: 'commerce-luxury',
      categoryLabel: 'Commerce & Luxury',
      tags: ['E-Commerce Storefront', 'Material Atelier', 'Quick-View Cart'],
      poster: 'images/showcase-kova.jpg',
      video: '/assets/aistudio/WhatsApp_Video_2026-12-01_at_22.40.16_f9ee9559.mp4',
      featured: false,
      metric: 'Dynamic garment stage · Spec-backed trust',
      summary:
        'Justifies premium outerwear pricing by pairing cinematic, color-reactive garment switching with an interactive material atelier proving waterproof performance and fabric specs before checkout. Cuts shopper hesitation and returns with rapid sizing selection and frictionless quick-view purchasing.',
      highlights: [
        'Full-bleed colorway stage adapting instantly to each technical outerwear piece',
        'Quick-view modal with size matrix, garment specs, and one-tap bag updates',
        'Interactive fabric engineering dossier showcasing 3-layer storm ripstop data',
      ],
    },
    {
      id: 'maren',
      title: 'Maren Thermal House',
      domain: 'Architectural Spa & Sanctuary',
      liveUrl: '',
      category: 'travel-wellness',
      categoryLabel: 'Travel & Wellness',
      tags: ['Direct Reservations', 'Interactive Facility Map', 'Live Pricing'],
      poster: 'images/showcase-maren.jpg',
      video: '/assets/aistudio/WhatsApp_Video_2026-12-01_at_22.40.23_c22abbcc.mp4',
      featured: false,
      metric: 'Hotspot tour · Instant session total',
      summary:
        'Eliminates booking drop-off for boutique hospitality by combining an interactive thermal pool hotspot tour with a guided three-stage contrast hydrotherapy walkthrough. Guests move smoothly from exploring treatments and enhancements to confirming paid reservations with transparent live totals.',
      highlights: [
        'Interactive architectural pool diagram with numbered sensory hotspots and live temperature readout',
        'Filterable bodywork, facial, and half-day ritual selection synced directly into booking',
        'Real-time reservation calculator combining treatment, guest count, and optional enhancements',
      ],
    },
    {
      id: 'salad',
      title: 'Salad Kitchen',
      domain: 'Gourmet Bowl Ordering & Catering',
      liveUrl: '',
      category: 'hospitality-food',
      categoryLabel: 'Hospitality & Food',
      tags: ['Custom Bowl Builder', 'Recipe Transparency', 'Catering Lead Gen'],
      poster: 'images/showcase-salad.jpg',
      video: '/assets/aistudio/WhatsApp_Video_2026-12-01_at_22.37.25_7126a394.mp4',
      featured: false,
      metric: 'Live bowl customizer · B2B catering funnel',
      summary:
        'Removes ordering friction for health-conscious diners by letting customers inspect macros, customize bowl portions and add-ons live, and check out in seconds. Captures higher-value corporate revenue through a dedicated office lunch and event catering request flow.',
      highlights: [
        'Split-screen interactive bowl customizer with instant portion and topping price recalculation',
        'Scratch-kitchen recipe transparency and verified 4.8-star guest review grid',
        'Dedicated corporate catering and weekly office meal inquiry form',
      ],
    },
    {
      id: 'creamy',
      title: 'Creamy Creamery',
      domain: 'Artisanal Swedish Ice Cream D2C',
      liveUrl: '',
      category: 'hospitality-food',
      categoryLabel: 'Hospitality & Food',
      tags: ['D2C E-Commerce', 'Flavor Switcher', 'Event Gift Boxes'],
      poster: 'images/showcase-creamy.jpg',
      video: '/assets/aistudio/WhatsApp_Video_2026-12-01_at_22.40.08_bbfbfdcd.mp4',
      featured: false,
      metric: '5 signature flavors · Custom pint boxes',
      summary:
        'Turns impulse dessert discovery into direct-to-consumer revenue with a lively flavor-shifting storefront, instant nutrition breakdowns, and size-selectable pint checkout. Expands customer lifetime value with seasonal batch waitlists and multi-pint gathering box orders.',
      highlights: [
        'Color-synced flavor carousel showcasing Mint Chip, Berry Swirl, Salted Caramel, Vanilla & Cookies',
        'Quick-inspect pint modal with 250g/500g/800g pricing and one-click add-to-bag',
        'Custom holiday gift box and office social pack order configurator',
      ],
    },
  ];

  var CATEGORIES = [
    { id: 'all', label: 'All Systems' },
    { id: 'ai-cloud', label: 'AI & Cloud' },
    { id: 'commerce-luxury', label: 'Commerce & Luxury' },
    { id: 'hospitality-food', label: 'Hospitality & Food' },
    { id: 'travel-wellness', label: 'Travel & Wellness' },
  ];

  function filterProjects(projects, category) {
    if (!Array.isArray(projects)) return [];
    if (!category || category === 'all') return projects.slice();
    return projects.filter(function (item) {
      return item.category === category;
    });
  }

  function getCategoryCounts(projects) {
    var counts = { all: 0 };
    if (!Array.isArray(projects)) return counts;
    counts.all = projects.length;
    projects.forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }

  function validateInquiry(input) {
    var data = input || {};
    var name = typeof data.name === 'string' ? data.name.trim() : '';
    var email = typeof data.email === 'string' ? data.email.trim() : '';
    var focus = typeof data.focus === 'string' ? data.focus.trim() : 'Full Growth Stack';
    var goal = typeof data.goal === 'string' ? data.goal.trim() : '';

    var errors = {};
    if (name.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid business email address.';
    }
    if (goal.length < 10) {
      errors.goal = 'Share a quick note on what you want to build or automate (10+ characters).';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
      sanitized: {
        name: name,
        email: email,
        focus: focus || 'Full Growth Stack',
        goal: goal,
      },
    };
  }

  function clamp01(value) {
    if (typeof value !== 'number' || Number.isNaN(value)) return 0;
    if (value < 0) return 0;
    if (value > 1) return 1;
    return value;
  }

  function computeTrackProgress(rectTop, scrollableDistance) {
    if (!scrollableDistance || scrollableDistance <= 0) return 0;
    return clamp01(-rectTop / scrollableDistance);
  }

  var HERO_SLIDES = [
    {
      id: 'scale-smarter',
      line1: 'Scale Smarter',
      line2: 'Automate Faster',
      sub: 'I architect complete AI systems, slash monthly API token bills, automate video and social engines, and ship search-ready web platforms for ambitious founders.',
    },
    {
      id: 'autonomous-ops',
      line1: 'Autonomous Ops',
      line2: 'Running 24/7',
      sub: 'I design, secure, and ship production AI products, hardened databases, and Cloudflare MCP agents so your business runs continuously without a bloated dev team.',
    },
    {
      id: 'cut-api-spend',
      line1: 'Cut API Spend',
      line2: 'Grow On Autopilot',
      sub: 'I compress prompts and session context to lower monthly token bills while deploying Hugging Face and Vertex AI video and social engines that publish nonstop.',
    },
    {
      id: 'rank-higher',
      line1: 'Rank Higher',
      line2: 'Convert Faster',
      sub: 'I build, host, and lock down high-performing websites like rezmo.online, complete with technical SEO, Google Search Console, and Google Business Profile dominance.',
    },
  ];

  function getNextSlideIndex(currentIndex, totalSlides, step) {
    if (!totalSlides || totalSlides <= 0) return 0;
    var delta = typeof step === 'number' && !Number.isNaN(step) ? step : 1;
    var base = typeof currentIndex === 'number' && !Number.isNaN(currentIndex) ? currentIndex : 0;
    return (((base + delta) % totalSlides) + totalSlides) % totalSlides;
  }

  function computeWordRevealCount(progress, totalWords) {
    if (!totalWords || totalWords <= 0) return 0;
    var p = clamp01(progress);
    return Math.min(totalWords, Math.max(1, Math.round(p * totalWords)));
  }

  return {
    PROJECTS: PROJECTS,
    CATEGORIES: CATEGORIES,
    HERO_SLIDES: HERO_SLIDES,
    filterProjects: filterProjects,
    getCategoryCounts: getCategoryCounts,
    validateInquiry: validateInquiry,
    clamp01: clamp01,
    computeTrackProgress: computeTrackProgress,
    computeWordRevealCount: computeWordRevealCount,
    getNextSlideIndex: getNextSlideIndex,
  };
});
