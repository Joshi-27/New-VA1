import { Project, ProjectCategory } from './types';

export const projectsData: Project[] = [
  {
    slug: 'aurora-cinematic-reel',
    title: 'Aurora Electric Supercar — Global Reveal Film',
    client: '[GLOBAL AUTOMOTIVE BRAND]',
    category: 'VIDEO',
    serviceSlug: 'video-editing',
    year: '2025',
    tagline: 'High-octane sound design, hyper-kinetic cuts, and cinema color grading.',
    description: 'A global digital campaign film introducing an electric hypercar. We orchestrated raw 8K RED RAW track footage into a pulse-pounding, 90-second cinematic master piece alongside 12 tailored short-form cuts for social distribution.',
    challenge: 'Transform over 14 hours of multi-camera racetrack footage shot under wildly fluctuating cloud cover into a unified, high-tension brand film that communicates raw electric power and sleek luxury.',
    strategy: 'Build an escalating rhythmic cut anchored by custom Foley sound design, sub-bass engine frequency synthesis, and seamless speed ramps syncing vehicle acceleration with audio crescendos.',
    creativeDirection: 'Neo-noir high-contrast grading, moody emerald and deep graphite undertones, sharp metallic specular reflections, and minimalist editorial typography.',
    execution: 'Edited natively in DaVinci Resolve Studio with ACES color pipeline. Mixed in 5.1 surround sound with custom sound design elements, followed by 12 multi-aspect ratio social derivatives with dynamic on-screen kinetic titles.',
    deliverables: [
      '90-Second Global 4K Master Brand Film',
      '30-Second Commercial Television Cut',
      '12 Short-Form Hook Variations (9:16 vertical)',
      'Custom 2D/3D Kinetic Title Graphics Package',
      'Full Dolby Atmos Commercial Audio Mix'
    ],
    thumbnail: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80',
      alt: 'Sleek luxury sports car moving at high speed on track with dramatic cinematic lighting'
    },
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1800&q=80',
      alt: 'Cinematic wide frame of high performance vehicle with illuminated taillights in smoke'
    },
    beforeAfter: {
      before: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
        alt: 'Raw flat S-Log3 racetrack footage without color grade or motion effects'
      },
      after: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80',
        alt: 'Final cinema graded frame with deep contrast, atmospheric mist, and sharpened highlights'
      },
      labelBefore: 'Raw S-Log3 Sensor Cut',
      labelAfter: 'Final Master Grade',
      caption: 'Interactive comparison between raw flat sensor capture and final ACES cinematic color grade.'
    },
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80',
        alt: 'Editorial cockpit interior shot with dashboard glow and reflections'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
        alt: 'Low angle wheel blur detail capturing speed and motion'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
        alt: 'Aerial tracking camera perspective of high performance vehicle on open mountain pass'
      }
    ],
    results: [
      { label: 'Video Completion Rate', value: '[DEMO METRIC: +48% vs Industry Benchmark]' },
      { label: 'Organic Social Impressions', value: '[DEMO METRIC: 4.2M+ Reach Across Channels]' },
      { label: 'Hook Retention Velocity', value: '[DEMO METRIC: 74% 3-Second Retention]' }
    ],
    testimonial: {
      quote: 'Vanguard delivered an edit that stopped our executive team in their tracks. The rhythm, sound design, and color consistency across all 12 social formats gave our launch unmatched velocity.',
      name: '[CLIENT REPRESENTATIVE]',
      role: 'Global Creative Director',
      company: '[GLOBAL AUTOMOTIVE BRAND]'
    },
    theme: 'cherry',
    featured: true,
    order: 1
  },
  {
    slug: 'lumina-luxury-retouch',
    title: 'Lumina Haute Horlogerie — Editorial Retouching',
    client: '[SWISS LUXURY TIMEPIECE MAKER]',
    category: 'IMAGE',
    serviceSlug: 'image-editing',
    year: '2025',
    tagline: 'Micro-texture preservation, sapphire crystal reflection cleanup, and brushed gold mastery.',
    description: 'High-end commercial post-production for a Swiss luxury watch campaign spanning international billboards, flagship boutique displays, and ultra-high-resolution print catalog double-page spreads.',
    challenge: 'Eliminate microscopic micro-scratches, dust particles, and polarizing reflections from intricate skeleton dial movements while preserving the authentic micro-brushed texture of 18k rose gold.',
    strategy: 'Execute 100% zoom non-destructive frequency separation and manual Dodge & Burn, recreating natural specular highlights and calibrating dial luminance for museum-grade visual perfection.',
    creativeDirection: 'Timeless luxury editorial aesthetics with velvety deep blacks, warm champagne gold sheen, and crisp sapphire crystal transparency.',
    execution: 'Processed 24 master 16-bit medium-format Hasselblad captures. Meticulous vector masking of 40+ individual internal gear components per watch plate to enable precise modular color grading.',
    deliverables: [
      '24 Ultra-Resolution Master Layered PSD Files (16-bit CMYK & RGB)',
      'Billboard & Large-Format Print Masters (300 DPI)',
      'E-Commerce 360-Degree Dial Detail Assets',
      'Pantone-Calibrated Material Swatches'
    ],
    thumbnail: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
      alt: 'Luxury Swiss watch macro photograph showing exquisite rose gold finishing and crystal detail'
    },
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1800&q=80',
      alt: 'High resolution macro photograph of luxury mechanical chronograph'
    },
    beforeAfter: {
      before: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80',
        alt: 'Raw studio capture with studio light reflections, dust specks, and uneven metallic contrast'
      },
      after: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
        alt: 'Cleaned master retouch with crystal transparency, polished bevels, and crisp dial markers'
      },
      labelBefore: 'Raw Studio Capture',
      labelAfter: 'Master Retouch',
      caption: 'Drag to inspect precision scratch elimination, crystal reflection clearing, and hand-sculpted gold bevels.'
    },
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1547996160-71dfabb1c430?auto=format&fit=crop&w=1200&q=80',
        alt: 'Leather strap stitching and deployant clasp detail'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
        alt: 'Minimalist editorial composition on dark marble stone'
      }
    ],
    results: [
      { label: 'E-Commerce Detail Engagement', value: '[DEMO METRIC: +62% Zoom & Inspect Time]' },
      { label: 'Print Asset Delivery Speed', value: '[DEMO METRIC: 100% On-Schedule Pre-Basel]' },
      { label: 'Color Calibration Accuracy', value: '[DEMO METRIC: 99.8% Pantone Match Delta-E < 1]' }
    ],
    testimonial: {
      quote: 'The level of craftsmanship Vanguard applied to our skeleton movement was astonishing. They respected the horological mechanics while creating pure visual poetry.',
      name: '[CLIENT REPRESENTATIVE]',
      role: 'Head of Marketing',
      company: '[SWISS LUXURY TIMEPIECE MAKER]'
    },
    theme: 'forest',
    featured: true,
    order: 2
  },
  {
    slug: 'solstice-estate-wedding',
    title: 'Villa Solstice — Editorial Destination Wedding',
    client: '[DESTINATION WEDDING PHOTOGRAPHER]',
    category: 'WEDDING',
    serviceSlug: 'wedding-photo-editing',
    year: '2025',
    tagline: 'Warm Tuscan golden hour tones, delicate skin luminosity, and cohesive full-gallery grading.',
    description: 'Post-production and full-gallery color grading for a 3-day luxury destination wedding at Lake Como. We processed 4,200 RAW files down to a curated 950-image editorial heirloom gallery.',
    challenge: 'Maintain chromatic unity across wildly differing venues—from sun-drenched outdoor lakeside ceremonies with intense water reflections to ambient, low-light candlelit courtyard receptions.',
    strategy: 'Develop a custom film-emulation Lightroom profile with balanced green foliage desaturation, warm golden skin tones, and gentle highlight roll-off mimicking medium-format Kodak Portra 400 film.',
    creativeDirection: 'Romantic, timeless, editorial, and effortless. Warm creamy highlights, gentle shadow recovery, and natural, glowing skin tones.',
    execution: 'Conducted smart preview culling, scene-by-scene custom color balancing, selective local adjustments on bridal portraits, and high-resolution fine art album spread formatting.',
    deliverables: [
      'Curated & Color-Graded 950-Photo Master Gallery',
      '48-Hour 50-Image Express Sneak Peek Delivery',
      'Custom 40-Spread Fine Art Album Layout',
      'Proprietary Lightroom Preset Profile (.xmp)'
    ],
    thumbnail: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      alt: 'Bride and groom embracing in sunset golden hour in luxury estate garden'
    },
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=80',
      alt: 'Atmospheric bridal portrait with veil in soft natural backlight'
    },
    beforeAfter: {
      before: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
        alt: 'Raw camera capture with harsh midday highlights, oversaturated neon greens, and dark facial shadows'
      },
      after: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
        alt: 'Graded editorial wedding frame with soft creamy highlights, subdued organic greens, and glowing skin'
      },
      labelBefore: 'Raw RAW File (Direct from Sensor)',
      labelAfter: 'Vanguard Editorial Grade',
      caption: 'Notice the refined handling of harsh foliage greens, rescued bridal veil highlight details, and radiant skin tones.'
    },
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
        alt: 'Candlelit dinner reception table with floral design and glassware'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80',
        alt: 'Intimate candid moment between wedding couple walking down stone steps'
      }
    ],
    results: [
      { label: 'Photographer Editing Time Saved', value: '[DEMO METRIC: 38 Hours Saved]' },
      { label: 'Gallery Delivery Turnaround', value: '[DEMO METRIC: 6 Business Days]' },
      { label: 'Client Gallery Rating', value: '[DEMO METRIC: 5.0 / 5.0 Exceptional]' }
    ],
    testimonial: {
      quote: 'Handing over my galleries to Vanguard felt like unlocking superpowers. They matched my exact aesthetic tone, freed up my weekends during peak season, and my couples are ecstatic.',
      name: '[CLIENT REPRESENTATIVE]',
      role: 'Principal Wedding Photographer',
      company: '[LUXURY DESTINATION PHOTOGRAPHY]'
    },
    theme: 'cream',
    featured: true,
    order: 3
  },
  {
    slug: 'vortex-beverage-campaign',
    title: 'Vortex Hydration — Viral Social Content Engine',
    client: '[INNOVATIVE BEVERAGE BRAND]',
    category: 'CONTENT',
    serviceSlug: 'content-creation',
    year: '2025',
    tagline: 'Hook-driven 9:16 short-form video systems, creative scriptwriting, and multi-asset sprints.',
    description: 'An agile 90-day social content engine that catapulted a new functional hydration beverage into viral cultural awareness across TikTok and Instagram Reels.',
    challenge: 'Break through intense direct-to-consumer beverage clutter on TikTok without relying exclusively on expensive celebrity influencers or generic product packshots.',
    strategy: 'Develop three distinct organic content franchises: Myth-busting hydration science, street micro-interviews with blind taste tests, and aesthetic ASMR recipe builds.',
    creativeDirection: 'Vibrant pop-editorial color palettes, hyper-crisp audio Foley for can snaps and liquid splashes, and punchy kinetic typography.',
    execution: 'Conducted two high-velocity studio production sprints producing 45 unique video concepts, complemented by weekly reactive trend shoots and daily community packaging.',
    deliverables: [
      '45 Custom-Scripted & Edited 9:16 Video Assets',
      '30 High-Design Multi-Slide Educational Carousels',
      'Creator Onboarding & Hook Strategy Framework',
      'Sound & Kinetic Typography Brand Guidelines'
    ],
    thumbnail: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80',
      alt: 'Vibrant chilled beverage with condensation, splash effects, and radiant lighting'
    },
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1800&q=80',
      alt: 'Dynamic product studio shot with floating citrus and ice splashes'
    },
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=1200&q=80',
        alt: 'Behind the scenes studio shooting with high speed camera and macro lens'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80',
        alt: 'Collection of colorful beverage cans displayed in modern graphic grid'
      }
    ],
    results: [
      { label: 'Organic Video Views', value: '[DEMO METRIC: 8.4M+ Combined Views]' },
      { label: 'Social Engagement Growth', value: '[DEMO METRIC: +340% Follower Surge]' },
      { label: 'Cost Per Content Asset', value: '[DEMO METRIC: 60% Lower Than Traditional Agency]' }
    ],
    testimonial: {
      quote: 'Vanguard did not just create videos; they built a complete media engine for us. Our brand voice went from invisible to everywhere in our category in under 90 days.',
      name: '[CLIENT REPRESENTATIVE]',
      role: 'VP of Brand & Growth',
      company: '[INNOVATIVE BEVERAGE BRAND]'
    },
    theme: 'wheat',
    featured: true,
    order: 4
  },
  {
    slug: 'apex-fintech-seo-scale',
    title: 'Apex Treasury — B2B Organic Search Dominance',
    client: '[ENTERPRISE FINTECH PLATFORM]',
    category: 'SEO',
    serviceSlug: 'seo',
    year: '2025',
    tagline: 'Technical Next.js SSR architecture, semantic entity clustering, and high-intent organic pipeline.',
    description: 'A full-scale technical SEO transformation and topical authority architecture that scaled enterprise organic demo requests and captured high-ticket corporate treasury search intent.',
    challenge: 'A slow legacy CMS with poor Core Web Vitals, duplicate faceted URLs, and zero presence for high-value transactional enterprise finance search queries.',
    strategy: 'Migrate to a headless Next.js architecture, engineer schema.org financial entity graphs, and build 8 comprehensive semantic topic clusters targeting bottom-of-funnel treasury workflows.',
    creativeDirection: 'Clean data visualizations, scannable editorial formatting, interactive calculation widgets, and high-contrast typography.',
    execution: 'Audited and restructured 6,000+ indexed URLs, implemented structured data for software applications, and authored 40 authoritative data-backed guide hubs.',
    deliverables: [
      'Headless Next.js Technical SEO Architecture',
      '8 Comprehensive Semantic Topic Cluster Frameworks',
      'Interactive ROI Calculator Component',
      'Automated GA4 & Search Console Revenue Attribution Dashboard'
    ],
    thumbnail: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      alt: 'Financial analytics software interface showing steady upwards growth curve'
    },
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=80',
      alt: 'Modern financial technology dashboard with real time metrics'
    },
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        alt: 'Search ranking trajectory chart showing steady ascent to position 1-3'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
        alt: 'Editorial web layout with clean schema structured content blocks'
      }
    ],
    results: [
      { label: 'Organic Inbound Qualified Leads', value: '[DEMO METRIC: +240% YoY Inbound Demos]' },
      { label: 'Page 1 Commercial Keyword Rankings', value: '[DEMO METRIC: 310+ Top 3 Terms]' },
      { label: 'Lighthouse Core Web Vitals Score', value: '[DEMO METRIC: 99/100 LCP < 0.9s]' }
    ],
    testimonial: {
      quote: 'Vanguard treats SEO like software engineering rather than alchemy. Their technical architecture and content models drove our single largest enterprise customer inbound.',
      name: '[CLIENT REPRESENTATIVE]',
      role: 'Chief Commercial Officer',
      company: '[ENTERPRISE FINTECH PLATFORM]'
    },
    theme: 'deepForest',
    featured: true,
    order: 5
  },
  {
    slug: 'veloce-automotive-growth',
    title: 'Veloce Mobility — Full-Funnel Performance Scale',
    client: '[ELECTRIC VEHICLE CHARGING NETWORK]',
    category: 'MARKETING',
    serviceSlug: 'digital-marketing',
    year: '2025',
    tagline: 'Paid media acquisition, server-side attribution, and high-velocity creative ad testing.',
    description: 'An integrated omnichannel paid advertising and conversion optimization program that scaled app installs and commercial fleet subscriptions across 14 European metropolitan markets.',
    challenge: 'Rising customer acquisition costs (CAC) due to post-iOS signal degradation and creative fatigue across legacy static banner ads.',
    strategy: 'Deploy server-side Meta CAPI tracking combined with a relentless weekly creative iteration framework testing 15+ dynamic video and carousel variations weekly.',
    creativeDirection: 'Bold high-contrast motion ads, thumb-stopping problem-solution hooks, localized city-specific B-roll, and high-clarity offer framing.',
    execution: 'Managed $250,000+ monthly multi-platform ad spend across Meta Ads, Google Performance Max, and LinkedIn B2B ABM campaigns with custom real-time Looker Studio reporting.',
    deliverables: [
      'Omnichannel Paid Media Architecture (Meta, Google, LinkedIn)',
      '120+ Iterative Video Ad Creative Variations',
      'High-Converting B2B Fleet Inbound Landing Pages',
      'Server-Side Conversion API & GA4 Attribution Setup'
    ],
    thumbnail: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1558441719-2345b85ab814?auto=format&fit=crop&w=1200&q=80',
      alt: 'Futuristic electric vehicle charging station illuminated at dusk'
    },
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1558441719-2345b85ab814?auto=format&fit=crop&w=1800&q=80',
      alt: 'Clean modern commercial fleet vehicle plugged into high power charging hub'
    },
    gallery: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
        alt: 'Ad creative variants performance matrix and heat map'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
        alt: 'High converting landing page user interaction screen flow'
      }
    ],
    results: [
      { label: 'Blended Customer Acquisition Cost', value: '[DEMO METRIC: -41% CAC Reduction]' },
      { label: 'Active Monthly Paid Subscriptions', value: '[DEMO METRIC: +320% Fleet Inbound]' },
      { label: 'Paid Return on Ad Spend (ROAS)', value: '[DEMO METRIC: 4.8x Blended ROAS]' }
    ],
    testimonial: {
      quote: 'Vanguard gave us the holy grail in digital marketing: predictable unit economics at serious scale. Their creative team churns out winners faster than we can spend the budget.',
      name: '[CLIENT REPRESENTATIVE]',
      role: 'VP of Growth',
      company: '[ELECTRIC VEHICLE CHARGING NETWORK]'
    },
    theme: 'wheat',
    featured: true,
    order: 6
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  if (category === 'ALL') return projectsData;
  return projectsData.filter((p) => p.category === category);
}

export function getFeaturedProjects(): Project[] {
  return projectsData.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export function getNextProject(currentSlug: string): Project {
  const currentIndex = projectsData.findIndex((p) => p.slug === currentSlug);
  const nextIndex = (currentIndex + 1) % projectsData.length;
  return projectsData[nextIndex];
}
