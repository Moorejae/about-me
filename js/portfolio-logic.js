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
      liveLabel: 'Visit rezmo.online ↗',
      buildType: 'live-product',
      buildTypeLabel: 'Live Product',
      category: 'ai-cloud',
      categoryLabel: 'AI & Cloud',
      tags: ['AI Memory Layer', 'Cloudflare MCP', 'Full-Stack SaaS'],
      poster: 'images/project-rezmo.png',
      video: 'videos/hd/rezmo-demo-hd.mp4',
      featured: true,
      metric: '5 ms DB round-trip · 2,480+ tests',
      summary:
        'Eliminates the productivity drain of repeating business context across disconnected AI tools by storing portable memory inside a user’s own Google Drive and serving it to Claude and Grok over a Cloudflare MCP server.',
      aboutSite:
        'REZMO (rezmo.online) is a full-stack SaaS platform that gives founders, teams, and power users one portable AI memory vault stored directly in their own Google Drive. It connects seamlessly to Claude, Grok, and MCP-compatible workflows through a consent-gated Cloudflare Workers server backed by colocated PostgreSQL 17 and Redis.',
      howItDrivesSales:
        'It converts skeptical SaaS buyers by solving privacy and vendor lock-in upfront with transparent Google Drive ownership, live interactive proof of 5 ms speed, and non-technical onboarding guides. Frictionless Paystack billing and search-optimized landing architecture turn organic AI traffic directly into recurring paid subscriptions.',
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
      liveUrl: 'https://ai.studio/apps/7b528ad6-437a-492b-8634-231eab5cb7a3',
      liveLabel: 'Open Concept App ↗',
      buildType: 'concept-demo',
      buildTypeLabel: 'Concept Demo',
      category: 'commerce-luxury',
      categoryLabel: 'Commerce & Luxury',
      tags: ['Interactive Showroom', 'Financing Engine', 'Concierge Booking'],
      poster: 'images/showcase-veloce.jpg',
      video: 'videos/hd/veloce-motors-hd.mp4',
      featured: false,
      metric: 'Interactive illumination · Live APR estimator',
      summary:
        'Transforms high-ticket exotic and EV browsing into an interactive digital showroom with touch-awakened vehicle illumination, trim inspection, and a live monthly ownership calculator.',
      aboutSite:
        'Veloce Motors is a luxury automotive flagship website built for exotic and performance EV dealerships showcasing flagship Mercedes-AMG, Lamborghini, and Porsche inventory. Visitors inspect trims, illuminate headlights interactively, and explore performance specifications in a high-contrast digital gallery.',
      howItDrivesSales:
        'High-ticket buyers hesitate when pricing feels opaque, so the live financing calculator lets prospects adjust down payment, trade-in value, and credit tier to see real monthly ownership numbers in seconds. Once emotionally engaged with a specific model, a one-step showroom visit or home concierge test-drive scheduler captures qualified buyer leads immediately.',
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
      liveUrl: 'https://ai.studio/apps/4729943b-e904-440e-b583-591539b34dbf',
      liveLabel: 'Open Concept App ↗',
      buildType: 'concept-demo',
      buildTypeLabel: 'Concept Demo',
      category: 'hospitality-food',
      categoryLabel: 'Hospitality & Food',
      tags: ['Digital Flagship', 'Artisanal Menu', 'Express Pickup'],
      poster: 'images/showcase-glace.jpg',
      video: 'videos/hd/glace-atelier-hd.mp4',
      featured: false,
      metric: 'Mood-shifting UI · Timed pickup bar',
      summary:
        'Replaces static café menus with a moody, flavor-responsive digital flagship where guests explore ceremonial matcha and botanical drinks with instant customization.',
      aboutSite:
        'Glacé Atelier is an atmospheric digital flagship for a specialty ceremonial matcha and botanical beverage house. Each drink shifts the site lighting and palette in real time while presenting tasting notes, milk options, and handcrafted preparation details inside an intuitive split-panel menu.',
      howItDrivesSales:
        'Visual flavor storytelling makes signature upgrades and seasonal add-ons feel irresistible, lifting average ticket size per guest. Built-in express pickup time-slot booking removes morning queue friction so busy customers prepay online and collect right on schedule.',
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
      liveUrl: 'https://ai.studio/apps/af8d0c9c-7dcf-4dc9-8f63-c6a936e1b1f7',
      liveLabel: 'Open Concept App ↗',
      buildType: 'concept-demo',
      buildTypeLabel: 'Concept Demo',
      category: 'travel-wellness',
      categoryLabel: 'Travel & Wellness',
      tags: ['Destination Explorer', 'Interactive Card Deck', 'Concierge Funnel'],
      poster: 'images/showcase-greece.jpg',
      video: 'videos/hd/greece-islands-hd.mp4',
      featured: false,
      metric: '5 island guides · Private route builder',
      summary:
        'Removes multi-island trip planning overwhelm by letting travelers visually compare Santorini, Milos, Mykonos, Zakynthos, and Crete inside one fluid interactive explorer.',
      aboutSite:
        'Greece Islands is a luxury Mediterranean travel discovery and concierge website designed for boutique tour operators and private yacht planners. Travelers flip through an interactive fanned destination deck with real coordinates, hidden coves, and curated daily rates across five iconic Aegean islands.',
      howItDrivesSales:
        'Instead of losing travelers to scattered research tabs, the site keeps high-intent guests immersed inside a guided exploration journey that highlights curated itineraries and transparent price bands. Every destination drawer funnels directly into a structured private concierge inquiry form built for fast 24-hour booking conversion.',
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
      liveUrl: 'https://ai.studio/apps/d2f27ac2-7aa7-4034-9e24-f4adea8ea08e?fullscreenApplet=true',
      liveLabel: 'Open Concept App ↗',
      buildType: 'concept-demo',
      buildTypeLabel: 'Concept Demo',
      category: 'commerce-luxury',
      categoryLabel: 'Commerce & Luxury',
      tags: ['E-Commerce Storefront', 'Material Atelier', 'Quick-View Cart'],
      poster: 'images/showcase-kova.jpg',
      video: 'videos/hd/kova-apparel-hd.mp4',
      featured: false,
      metric: 'Dynamic garment stage · Spec-backed trust',
      summary:
        'Justifies premium outerwear pricing by pairing cinematic, color-reactive garment switching with an interactive material atelier proving waterproof performance before checkout.',
      aboutSite:
        'KOVA Apparel is a direct-to-consumer e-commerce storefront for high-performance technical outerwear engineered for harsh climates. Shoppers switch colorways on a full-bleed garment stage and inspect 3-layer storm ripstop specs inside an interactive material engineering dossier.',
      howItDrivesSales:
        'Premium apparel sells when buyers trust the engineering behind the price tag, so surfacing waterproof ratings, seam construction, and fit matrices right beside the garment removes purchase hesitation and lowers return rates. Quick-view sizing and a one-tap slide-out bag turn browsing momentum directly into completed checkouts.',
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
      liveUrl: 'https://ai.studio/apps/8ea7a7ff-b7e4-41de-97ce-760aa103204f?fullscreenApplet=true',
      liveLabel: 'Open Concept App ↗',
      buildType: 'concept-demo',
      buildTypeLabel: 'Concept Demo',
      category: 'travel-wellness',
      categoryLabel: 'Travel & Wellness',
      tags: ['Direct Reservations', 'Interactive Facility Map', 'Live Pricing'],
      poster: 'images/showcase-maren.jpg',
      video: 'videos/hd/maren-thermal-hd.mp4',
      featured: false,
      metric: 'Hotspot tour · Instant session total',
      summary:
        'Eliminates booking drop-off for boutique hospitality by combining an interactive thermal pool hotspot tour with a guided three-stage contrast hydrotherapy walkthrough.',
      aboutSite:
        'Maren Thermal House is a serene hospitality and direct-reservation website for an architectural bathhouse and wellness sanctuary. Guests tour the facility through numbered sensory hotspots with live water temperatures and explore filterable bodywork, facials, and half-day rituals.',
      howItDrivesSales:
        'By letting visitors virtually walk through the contrast hydrotherapy experience before booking, the site builds immediate desire for higher-margin multi-hour rituals and enhancements. A live session calculator shows exact pricing by treatment, guest count, and add-ons so guests confirm direct reservations without phone back-and-forth or third-party booking commissions.',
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
      liveUrl: 'https://ai.studio/apps/67e8bb56-76a7-4a0c-8714-4da914771b2a?fullscreenApplet=true',
      liveLabel: 'Open Concept App ↗',
      buildType: 'concept-demo',
      buildTypeLabel: 'Concept Demo',
      category: 'hospitality-food',
      categoryLabel: 'Hospitality & Food',
      tags: ['Custom Bowl Builder', 'Recipe Transparency', 'Catering Lead Gen'],
      poster: 'images/showcase-salad.jpg',
      video: 'videos/hd/salad-kitchen-hd.mp4',
      featured: false,
      metric: 'Live bowl customizer · B2B catering funnel',
      summary:
        'Removes ordering friction for health-conscious diners by letting customers inspect macros, customize bowl portions and add-ons live, and check out in seconds.',
      aboutSite:
        'Salad Kitchen is a fast-casual digital ordering and corporate catering website built for a scratch-kitchen gourmet bowl brand. Diners explore macro breakdowns, ingredient sourcing, and verified guest ratings while customizing portions and toppings inside a split-screen bowl builder.',
      howItDrivesSales:
        'Real-time price and topping updates encourage effortless protein and dressing upgrades on every single consumer order, boosting average order value immediately. Alongside individual ordering, a dedicated office lunch and event catering request flow captures recurring high-ticket B2B contracts.',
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
      liveUrl: 'https://ai.studio/apps/24628244-470e-4597-9647-fd278afd50c6?fullscreenApplet=true',
      liveLabel: 'Open Concept App ↗',
      buildType: 'concept-demo',
      buildTypeLabel: 'Concept Demo',
      category: 'hospitality-food',
      categoryLabel: 'Hospitality & Food',
      tags: ['D2C E-Commerce', 'Flavor Switcher', 'Event Gift Boxes'],
      poster: 'images/showcase-creamy.jpg',
      video: 'videos/hd/creamy-creamery-hd.mp4',
      featured: false,
      metric: '5 signature flavors · Custom pint boxes',
      summary:
        'Turns impulse dessert discovery into direct-to-consumer revenue with a lively flavor-shifting storefront, instant nutrition breakdowns, and size-selectable pint checkout.',
      aboutSite:
        'Creamy Creamery is a playful direct-to-consumer e-commerce site for an artisanal Swedish ice cream maker. Shoppers explore five signature flavors through a color-synced carousel with instant nutrition facts, size options (250g, 500g, 800g), and seasonal batch previews.',
      howItDrivesSales:
        'Tactile flavor switching triggers immediate impulse appeal while transparent sizing and one-click add-to-bag remove checkout friction on mobile and desktop. Multi-pint gathering boxes, holiday gift configurators, and seasonal batch waitlists turn one-time pint buyers into repeat high-value customers.',
      highlights: [
        'Color-synced flavor carousel showcasing Mint Chip, Berry Swirl, Salted Caramel, Vanilla & Cookies',
        'Quick-inspect pint modal with 250g/500g/800g pricing and one-click add-to-bag',
        'Custom holiday gift box and office social pack order configurator',
      ],
    },
  ];

  var IMPACT_METRICS = [
    {
      id: 'token-savings',
      value: 60,
      suffix: '%',
      label: 'Lower Monthly AI API Spend',
      detail: 'Achieved through prompt compression, cross-session memory, and smart multi-model routing.',
    },
    {
      id: 'weekly-content',
      value: 14,
      suffix: '+ / wk',
      label: 'Automated Videos & Posts Published',
      detail: 'Hands-free YouTube and social content lines running nonstop via Vertex AI and Hugging Face.',
    },
    {
      id: 'seo-keywords',
      value: 35,
      suffix: '+',
      label: 'Commercial Keywords Ranked',
      detail: 'High-intent search terms indexed and climbing via technical SEO and Google Search Console.',
    },
    {
      id: 'db-latency',
      value: 5,
      suffix: ' ms',
      label: 'Colocated Database Response',
      detail: 'Engineered down from 112 ms on PostgreSQL 17 and Redis behind Cloudflare Edge.',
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

  var CLIENT_ENGAGEMENTS = [
    {
      id: 'client-yt-lines',
      client: 'Jephter & Emmanuel',
      badge: 'Client Work',
      metricHeadline: '14+ / wk',
      metricSub: 'Automated videos shipped',
      title: 'Automated YouTube Production Lines',
      deliverable: 'End-to-end Vertex AI & Hugging Face video generation, spreadsheet queues, and scheduled publishing.',
      outcome: 'Zero manual uploads required',
      reviewAnchor: '#client-reviews',
    },
    {
      id: 'client-webapp',
      client: 'Victor',
      badge: 'Client Work',
      metricHeadline: '100%',
      metricSub: 'On-schedule full-stack launch',
      title: 'Full-Stack Custom Web Application',
      deliverable: 'Complete product UX, hardened backend APIs, and production deployment engineered from concept to launch.',
      outcome: 'Zero handoff gaps, production ready',
      reviewAnchor: '#client-reviews',
    },
    {
      id: 'client-websites',
      client: 'Kesta, Stephen & Jennifer',
      badge: 'Client Work',
      metricHeadline: '3 Live',
      metricSub: 'Commercial brand sites',
      title: 'High-Converting Brand & Business Sites',
      deliverable: 'Mobile-first beauty and commercial storefronts tuned for speed, technical SEO, and direct buyer inquiries.',
      outcome: 'Day-one customer inquiries & speed',
      reviewAnchor: '#client-reviews',
    },
    {
      id: 'client-ops',
      client: 'Michael',
      badge: 'Client Work',
      metricHeadline: '24/7',
      metricSub: 'Automated cloud workflows',
      title: 'Digital Platform & Workflow Automation',
      deliverable: 'Operational bottleneck elimination, automated workflows, and resilient cloud systems built for daily load.',
      outcome: 'Partner-grade reliability on schedule',
      reviewAnchor: '#client-reviews',
    },
  ];

  var PROOF_SUMMARY = [
    { value: '5.0 / 5', label: 'Client Rating', sub: 'Across all 7 named deliveries' },
    { value: '7+', label: 'Client Systems Shipped', sub: 'YouTube lines, web apps & sites' },
    { value: '14+ / wk', label: 'Live Content Output', sub: 'Automated client media pipelines' },
    { value: '100%', label: 'On-Schedule Delivery', sub: 'Full code & cloud ownership' },
  ];

  function getCategoryCounts(projects) {
    var counts = { all: 0 };
    if (!Array.isArray(projects)) return counts;
    counts.all = projects.length;
    projects.forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }

  function getBuildTypeCounts(projects) {
    var counts = { 'live-product': 0, 'concept-demo': 0, 'client-work': CLIENT_ENGAGEMENTS.length };
    if (!Array.isArray(projects)) return counts;
    projects.forEach(function (item) {
      if (item.buildType) {
        counts[item.buildType] = (counts[item.buildType] || 0) + 1;
      }
    });
    return counts;
  }

  function getProgressiveSlice(items, isExpanded, mobileLimit, isMobile) {
    if (!Array.isArray(items)) {
      return { visible: [], hiddenCount: 0, hasMore: false };
    }
    var limit = typeof mobileLimit === 'number' && mobileLimit > 0 ? mobileLimit : items.length;
    if (!isMobile || isExpanded || items.length <= limit) {
      return { visible: items.slice(), hiddenCount: 0, hasMore: false };
    }
    return {
      visible: items.slice(0, limit),
      hiddenCount: items.length - limit,
      hasMore: true,
    };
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

  var SERVICES = [
    {
      id: 'ai-systems',
      num: '01',
      kicker: 'Cloudflare · MCP · Databases',
      title: 'AI Systems & Autonomous Agents',
      summary:
        'Full-stack AI products, custom agents, and Cloudflare MCP tool servers wired into hardened PostgreSQL and Redis backends so core operations run 24/7.',
      deliverable: 'Production AI workflows without hiring a bloated dev team',
      inquiryFocus: 'End-to-End AI Systems & Agents',
    },
    {
      id: 'token-optimization',
      num: '02',
      kicker: 'Multi-Model · Context Control',
      title: 'AI Cost & Prompt Optimization',
      summary:
        'Structured prompt engineering, cross-session memory management, and smart model routing across Gemini, Claude, OpenAI, DeepSeek, Kimi, and Grok.',
      deliverable: 'Higher accuracy paired with noticeably lower monthly API bills',
      inquiryFocus: 'Lower AI Operating & Token Costs',
    },
    {
      id: 'youtube-social',
      num: '03',
      kicker: 'YouTube · Vertex AI · Hugging Face',
      title: 'YouTube & Social Automation Engines',
      summary:
        'End-to-end automated video production lines, fresh AI image generation per post, campaign organization in spreadsheets, and bots that schedule and publish nonstop.',
      deliverable: 'A consistent media and channel engine running on autopilot',
      inquiryFocus: 'Automated Video & Social Media Engine',
    },
    {
      id: 'websites-webapps',
      num: '04',
      kicker: 'Websites · SaaS · Full-Stack Apps',
      title: 'Websites & Custom Web Applications',
      summary:
        'High-converting brand storefronts, booking platforms, and custom web applications designed, built, hosted, and secured from concept to live launch.',
      deliverable: 'Fast, responsive digital products built to convert buyers',
      inquiryFocus: 'High-Converting Website, Hosting & SEO',
    },
    {
      id: 'seo-search',
      num: '05',
      kicker: 'Search Console · Google Profile',
      title: 'Technical SEO & Online Dominance',
      summary:
        'Site speed tuning, clean semantic architecture, Google Search Console indexing, and Google Business Profile optimization so buyers find you first.',
      deliverable: 'Higher search rankings and steady inbound customer leads',
      inquiryFocus: 'High-Converting Website, Hosting & SEO',
    },
    {
      id: 'cloud-security',
      num: '06',
      kicker: 'GCP · Azure · Cloudflare WAF',
      title: 'Cloud Architecture & Security Hardening',
      summary:
        'Zero-trust API boundaries, cloud deployments on Google Cloud, Microsoft Azure, and Cloudflare Edge, plus automated monitoring and database tuning.',
      deliverable: 'Sub-10 ms responsiveness and rock-solid production uptime',
      inquiryFocus: 'Full AI + Web Growth Stack',
    },
  ];

  var TOOL_CATEGORIES = [
    { id: 'all', label: 'All Tools' },
    { id: 'ai', label: 'AI & Models' },
    { id: 'cloud', label: 'Cloud & Data' },
    { id: 'dev', label: 'Code & IDEs' },
    { id: 'ops', label: 'Ops & Growth' },
  ];

  var TOOLS = [
    { id: 'google-ai-studio', name: 'Google AI Studio', category: 'ai', icon: 'images/tools/google-ai-studio.svg', role: 'Rapid multimodal AI prototyping & prompt tuning', accent: '#4285F4', rot: -7, dx: -6, dy: -4 },
    { id: 'google-vertex-ai', name: 'Google Vertex AI', category: 'ai', icon: 'images/tools/google-vertex-ai.svg', role: 'Production AI video & enterprise ML pipelines', accent: '#1A73E8', rot: 6, dx: 8, dy: 5 },
    { id: 'gemini', name: 'Gemini', category: 'ai', icon: 'images/tools/gemini.svg', role: 'Multimodal reasoning, vision & agent orchestration', accent: '#4E82EE', rot: -4, dx: 2, dy: -8 },
    { id: 'claude', name: 'Claude', category: 'ai', icon: 'images/tools/claude.svg', role: 'High-precision reasoning, writing & MCP workflows', accent: '#D97757', rot: 8, dx: -5, dy: 6 },
    { id: 'openai', name: 'OpenAI', category: 'ai', icon: 'images/tools/openai.svg', role: 'GPT model pipelines, structured outputs & audio', accent: '#10A37F', rot: -9, dx: 6, dy: -3 },
    { id: 'deepseek', name: 'DeepSeek', category: 'ai', icon: 'images/tools/deepseek.svg', role: 'High-efficiency low-cost reasoning & API routing', accent: '#4D6BFE', rot: 5, dx: -8, dy: 4 },
    { id: 'kimi', name: 'Kimi', category: 'ai', icon: 'images/tools/kimi.svg', role: 'Long-context document analysis & research agents', accent: '#1F2937', rot: -6, dx: 5, dy: -6 },
    { id: 'grok', name: 'Grok', category: 'ai', icon: 'images/tools/grok.svg', role: 'Real-time signal synthesis & MCP memory clients', accent: '#111827', rot: 7, dx: -3, dy: 8 },
    { id: 'huggingface', name: 'Hugging Face', category: 'ai', icon: 'images/tools/huggingface.svg', role: 'Open-source video, image & inference model pipelines', accent: '#FF9D00', rot: -5, dx: 7, dy: -5 },
    { id: 'google-cloud', name: 'Google Cloud (GCP)', category: 'cloud', icon: 'images/tools/google-cloud.svg', role: 'Scalable cloud compute, storage & managed APIs', accent: '#4285F4', rot: 9, dx: -6, dy: 3 },
    { id: 'microsoft-azure', name: 'Microsoft Azure', category: 'cloud', icon: 'images/tools/microsoft-azure.svg', role: 'Enterprise cloud hosting, identity & AI services', accent: '#0078D4', rot: -8, dx: 4, dy: -7 },
    { id: 'cloudflare', name: 'Cloudflare & MCP', category: 'cloud', icon: 'images/tools/cloudflare.svg', role: 'Global Workers, DNS, WAF security & MCP servers', accent: '#F38020', rot: 4, dx: -7, dy: 6 },
    { id: 'postgresql', name: 'PostgreSQL', category: 'cloud', icon: 'images/tools/postgresql.svg', role: 'High-speed colocated relational database design', accent: '#4169E1', rot: -7, dx: 8, dy: -2 },
    { id: 'redis', name: 'Redis', category: 'cloud', icon: 'images/tools/redis.svg', role: 'Sub-10 ms caching, queues & session state', accent: '#DC382D', rot: 6, dx: -4, dy: 7 },
    { id: 'docker', name: 'Docker', category: 'cloud', icon: 'images/tools/docker.svg', role: 'Reproducible containerized deployments & pipelines', accent: '#2496ED', rot: -3, dx: 6, dy: -6 },
    { id: 'cursor', name: 'Cursor', category: 'dev', icon: 'images/tools/cursor.svg', role: 'AI-accelerated full-stack architecture & shipping', accent: '#141414', rot: 8, dx: -5, dy: 4 },
    { id: 'claude-code', name: 'Claude Code', category: 'dev', icon: 'images/tools/claude-code.svg', role: 'Autonomous terminal engineering & codebase automation', accent: '#D97757', rot: -9, dx: 7, dy: -4 },
    { id: 'antigravity', name: 'Antigravity', category: 'dev', icon: 'images/tools/antigravity.svg', role: 'Agentic development workspace & rapid iteration', accent: '#4285F4', rot: 5, dx: -6, dy: 8 },
    { id: 'vscode', name: 'VS Code', category: 'dev', icon: 'images/tools/vscode.svg', role: 'Precision code editing, debugging & extensions', accent: '#007ACC', rot: -6, dx: 4, dy: -5 },
    { id: 'github', name: 'GitHub', category: 'dev', icon: 'images/tools/github.svg', role: 'Version control, CI/CD pipelines & release safety', accent: '#181717', rot: 7, dx: -8, dy: 3 },
    { id: 'youtube', name: 'YouTube', category: 'ops', icon: 'images/tools/youtube.svg', role: 'Automated video publishing & channel growth lines', accent: '#FF0000', rot: -8, dx: 5, dy: -7 },
    { id: 'google-sheets', name: 'Google Sheets', category: 'ops', icon: 'images/tools/google-sheets.svg', role: 'Campaign trackers, content queues & live ops data', accent: '#0F9D58', rot: 6, dx: -4, dy: 5 },
    { id: 'slack', name: 'Slack', category: 'ops', icon: 'images/tools/slack.svg', role: 'Real-time client sync, alerts & automated bot feeds', accent: '#E01E5A', rot: -4, dx: 6, dy: -3 },
    { id: 'jira', name: 'Jira', category: 'ops', icon: 'images/tools/jira.svg', role: 'Milestone tracking, sprint clarity & delivery QA', accent: '#0052CC', rot: 8, dx: -6, dy: 6 },
    { id: 'google-search-console', name: 'Search Console', category: 'ops', icon: 'images/tools/google-search-console.svg', role: 'Technical SEO indexing, queries & organic growth', accent: '#458CF5', rot: -6, dx: 5, dy: -4 },
  ];

  var WHY_WORK_WITH_ME = [
    {
      num: '01',
      label: 'Single Point of Ownership',
      title: 'One partner instead of four disconnected freelancers',
      copy: 'Most founders lose weeks translating between an AI script writer, a web designer, an SEO person, and a cloud engineer. I architect and ship the entire chain myself so every layer works together from day one.',
    },
    {
      num: '02',
      label: 'Built Around ROI',
      title: 'Every line of code maps to time saved or revenue won',
      copy: 'I do not build flashy demos that break in week two. Whether it is a YouTube automation pipeline, a token-lean AI workflow, or a customer-facing storefront, the architecture is built for daily production load.',
    },
    {
      num: '03',
      label: 'Zero Lock-In',
      title: 'You own your cloud, your databases, and your code',
      copy: 'Everything deploys cleanly onto your own Cloudflare, Google Cloud, Azure, or GitHub accounts with clear handoff documentation, automated tests, and zero dependency on inflated monthly retainers.',
    },
    {
      num: '04',
      label: 'Speed & Clarity',
      title: 'Fast shipping with straight, no-jargon communication',
      copy: 'You get direct partner access, plain-English architecture updates, and rapid delivery cycles so you see working software and live automations in weeks rather than quarters.',
    },
  ];

  var CLIENT_REVIEWS = [
    {
      id: 'jephter',
      name: 'Jephter',
      initials: 'JP',
      projectType: 'YouTube Automation Pipeline',
      category: 'automation',
      outcome: 'Hands-free video production & publishing line',
      quote:
        'Agu Chiedozie Victor built our entire YouTube automation line from scratch and turned a slow manual workflow into a reliable system that runs like clockwork. Every step from asset generation to publishing works cleanly, and I could not be happier with the result.',
    },
    {
      id: 'emmanuel',
      name: 'Emmanuel',
      initials: 'EM',
      projectType: 'YouTube Automation Engine',
      category: 'automation',
      outcome: 'Consistent automated content pipeline',
      quote:
        'Working with Victor on my YouTube automation system was one of the best investments I have made. He understood the exact workflow I needed, shipped it faster than expected, and delivered a setup that I genuinely love using every single week.',
    },
    {
      id: 'victor',
      name: 'Victor',
      initials: 'VC',
      projectType: 'Custom Web Application',
      category: 'web',
      outcome: 'Production-ready full-stack web application',
      quote:
        'Victor helped me take my web application from concept to a fast, rock-solid product. He handled both the user experience and the backend architecture with real discipline, catching edge cases early and delivering an app that feels effortless to use.',
    },
    {
      id: 'kesta',
      name: 'Kesta',
      initials: 'KS',
      projectType: 'Beauty Brand Website',
      category: 'web',
      outcome: 'High-converting beauty storefront & launch',
      quote:
        'My beauty website came out even better than I pictured. He gave the brand a clean, luxurious look that loads fast on phones and makes it simple for customers to browse and reach out. Clients started complimenting the site on day one.',
    },
    {
      id: 'stephen',
      name: 'Stephen',
      initials: 'ST',
      projectType: 'Business Website',
      category: 'web',
      outcome: 'Fast, search-ready digital storefront',
      quote:
        'Agu Chiedozie Victor designed and built my website with serious attention to detail. Everything looks sharp, loads quickly, and communicates what my business does clearly. Communication was smooth from start to launch, and I am thrilled with the final site.',
    },
    {
      id: 'jennifer',
      name: 'Jennifer',
      initials: 'JN',
      projectType: 'Custom Brand Website',
      category: 'web',
      outcome: 'Modern responsive website built to convert',
      quote:
        'Victor turned my ideas into a polished, modern website without any of the usual back-and-forth headaches. He listened carefully, made smart layout recommendations, and delivered a site that looks professional on both desktop and mobile.',
    },
    {
      id: 'michael',
      name: 'Michael',
      initials: 'MC',
      projectType: 'Digital Platform & Automation',
      category: 'automation',
      outcome: 'Streamlined operations & reliable delivery',
      quote:
        'What sets Victor apart is how reliably he executes. He thinks like a business partner, spots bottlenecks before they become problems, and ships clean systems on schedule. I would gladly work with him again on future builds.',
    },
  ];

  function filterTools(tools, category) {
    if (!Array.isArray(tools)) return [];
    if (!category || category === 'all') return tools.slice();
    return tools.filter(function (tool) {
      return tool.category === category;
    });
  }

  function filterReviews(reviews, category) {
    if (!Array.isArray(reviews)) return [];
    if (!category || category === 'all') return reviews.slice();
    return reviews.filter(function (rev) {
      return rev.category === category;
    });
  }

  function generateScatterTransforms(tools, seed) {
    if (!Array.isArray(tools)) return [];
    var s = typeof seed === 'number' && !Number.isNaN(seed) ? seed : 1;
    return tools.map(function (tool, idx) {
      var hash = Math.sin((idx + 1) * 12.9898 + s * 78.233) * 43758.5453;
      var frac1 = hash - Math.floor(hash);
      var hash2 = Math.sin((idx + 1) * 39.346 + s * 11.135) * 24634.6345;
      var frac2 = hash2 - Math.floor(hash2);
      var hash3 = Math.sin((idx + 1) * 73.156 + s * 51.721) * 19283.7465;
      var frac3 = hash3 - Math.floor(hash3);
      return {
        id: tool.id,
        rot: Math.round((frac1 * 20 - 10) * 10) / 10,
        dx: Math.round(frac2 * 18 - 9),
        dy: Math.round(frac3 * 16 - 8),
      };
    });
  }

  function computeWordRevealCount(progress, totalWords) {
    if (!totalWords || totalWords <= 0) return 0;
    var p = clamp01(progress);
    return Math.min(totalWords, Math.max(1, Math.round(p * totalWords)));
  }

  return {
    PROJECTS: PROJECTS,
    IMPACT_METRICS: IMPACT_METRICS,
    CLIENT_ENGAGEMENTS: CLIENT_ENGAGEMENTS,
    PROOF_SUMMARY: PROOF_SUMMARY,
    CATEGORIES: CATEGORIES,
    HERO_SLIDES: HERO_SLIDES,
    SERVICES: SERVICES,
    TOOL_CATEGORIES: TOOL_CATEGORIES,
    TOOLS: TOOLS,
    WHY_WORK_WITH_ME: WHY_WORK_WITH_ME,
    CLIENT_REVIEWS: CLIENT_REVIEWS,
    filterProjects: filterProjects,
    getCategoryCounts: getCategoryCounts,
    getBuildTypeCounts: getBuildTypeCounts,
    getProgressiveSlice: getProgressiveSlice,
    filterTools: filterTools,
    filterReviews: filterReviews,
    generateScatterTransforms: generateScatterTransforms,
    validateInquiry: validateInquiry,
    clamp01: clamp01,
    computeTrackProgress: computeTrackProgress,
    computeWordRevealCount: computeWordRevealCount,
    getNextSlideIndex: getNextSlideIndex,
  };
});
