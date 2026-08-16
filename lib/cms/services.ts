import { ServiceDetail } from './types';

export const servicesData: ServiceDetail[] = [
  {
    slug: 'video-editing',
    number: '01',
    title: 'Video Editing & Motion Design',
    shortTitle: 'Video Editing',
    tagline: 'Cinematic rhythm, compelling pacing, and high-retention post-production.',
    summary: 'We transform raw production assets into unforgettable visual narratives. From hyper-engaging short-form reels to cinematic commercial films, we orchestrate cuts, audio design, and motion that command total viewer attention.',
    description: 'Video is the highest-leverage medium in modern brand storytelling. Our editing suite merges editorial intuition with algorithmic retention mechanics. Whether polishing high-budget commercial spots or batch-crafting viral short-form assets, every frame is graded, sound-sculpted, and timed for maximum emotional and commercial impact.',
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=80',
      alt: 'Professional timeline video editing suite with color grading monitors',
      caption: 'Cinema-grade editing workflow featuring 4K HDR timeline editing'
    },
    theme: 'cherry',
    capabilities: [
      {
        title: 'Short-Form & Social Reels',
        description: 'Hook-optimized 9:16 cuts engineered for TikTok, Instagram Reels, and YouTube Shorts with dynamic typography and fast pacing.',
        tags: ['TikTok & Reels', 'Hook Architecture', 'Dynamic Typography', 'Audio Syncing']
      },
      {
        title: 'High-Converting Performance Ads',
        description: 'Direct-response video creative built to stop the scroll, sustain viewer retention, and drive decisive user action across Meta and Google.',
        tags: ['UGC Polishing', 'A/B Hook Variations', 'CTR Optimization', 'CTA Overlays']
      },
      {
        title: 'YouTube & Long-Form Production',
        description: 'Pacing-driven episodic editing, documentary formats, and brand story pieces with seamless narrative flow.',
        tags: ['Episodic Editing', 'B-Roll Integration', 'Narrative Structuring', 'Retention Pacing']
      },
      {
        title: 'Motion Graphics & Title Sequences',
        description: 'Custom 2D/3D animated typography, kinetic graphic packages, lower thirds, and UI simulations that elevate production value.',
        tags: ['Kinetic Type', 'UI Simulation', '2D Vector Animation', 'Logo Reveals']
      },
      {
        title: 'Sound Design & Audio Mastering',
        description: 'Layered Foley soundscapes, dialogue cleaning, spectral noise reduction, and custom musical stems synchronization.',
        tags: ['Foley Layering', 'Dialogue Clarity', 'Spatial SFX', 'Commercial Mixing']
      },
      {
        title: 'Cinematic Color Grading',
        description: 'Color science pipelines in DaVinci Resolve utilizing custom LUT creation, film stock emulation, and scene-to-scene chromatic balancing.',
        tags: ['DaVinci Resolve', 'ACES Workflow', 'Film Emulation', 'Skin-Tone Isolation']
      }
    ],
    processSteps: [
      { step: '01', title: 'Asset Ingestion & Culling', desc: 'Secure cloud ingestion, proxy generation, and intelligent narrative selecting.' },
      { step: '02', title: 'Assembly & Rough Cut', desc: 'Narrative spine assembly focusing on emotional beat progression and hook velocity.' },
      { step: '03', title: 'Pacing & Micro-Edits', desc: 'Frame-by-frame rhythm refinement, transitions, and viewer retention tuning.' },
      { step: '04', title: 'Color Grade & Audio Sculpt', desc: 'HDR color grading, dialogue clean-up, and atmospheric SFX layering.' },
      { step: '05', title: 'Multi-Format Mastering', desc: '4K ProRes exports formatted natively for 16:9, 9:16, 1:1, and 4:5 platforms.' }
    ],
    keyOutcomes: [
      'Average 4.2x increase in short-form video 3-second hook retention rates',
      'Cinema-grade color consistency across varying camera sensor sources',
      'Rapid turnaround schedules with structured asynchronous review rounds'
    ],
    faq: [
      {
        question: 'What footage formats and resolutions do you support?',
        answer: 'We support all major cinema and prosumer camera codecs, including RED RAW (R3D), ARRI RAW, ProRes 4444 XQ, Sony S-Log3, Canon Cinema RAW Light, Blackmagic BRAW, and standard H.264/H.265 files up to 8K resolution.'
      },
      {
        question: 'How do review cycles and feedback loops work?',
        answer: 'We utilize Frame.io and secure private review links allowing frame-accurate timecoded annotations, collaborative revision tracking, and fast turnarounds.'
      },
      {
        question: 'Can you handle high-volume monthly video retainers?',
        answer: 'Yes. We run dedicated editing cells providing predictable monthly throughput of 15 to 60+ social videos or weekly long-form productions with dedicated leads.'
      }
    ]
  },
  {
    slug: 'image-editing',
    number: '02',
    title: 'Commercial Image Editing & Retouching',
    shortTitle: 'Image Editing',
    tagline: 'High-end beauty retouching, commercial product perfection, and precision compositing.',
    summary: 'We deliver meticulous pixel-level post-production for luxury brands, e-commerce catalog operations, and advertising agencies. From natural skin texture preservation to hyper-realistic multi-plate compositing, we realize flawless visual fidelity.',
    description: 'Flawless imagery separates aspirational brands from the ordinary. Our post-production team operates with surgical attention to micro-textures, specular highlights, and chromatic balance. We honor natural realism while elevating commercial appeal across high-resolution print, lookbooks, and high-converting digital storefronts.',
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1600&q=80',
      alt: 'High precision commercial image editing and skin frequency separation retouching',
      caption: 'Pixel-level editorial retouching with non-destructive frequency separation'
    },
    theme: 'forest',
    capabilities: [
      {
        title: 'High-End Beauty & Skin Retouching',
        description: 'Advanced non-destructive frequency separation, dodge and burn, skin tone harmonization, and hair cleanup preserving natural pores.',
        tags: ['Frequency Separation', 'Dodge & Burn', 'Pore Preservation', 'Micro-Cleanup']
      },
      {
        title: 'Commercial Product Perfection',
        description: 'Dust and scratch elimination, shape correction, reflection clean-up, metal polishing, and label enhancement for luxury goods.',
        tags: ['Luxury Goods', 'Reflection Cleanup', 'Surface Polishing', 'Symmetry Alignment']
      },
      {
        title: 'Complex Multi-Plate Compositing',
        description: 'Seamless blending of multiple exposures, background replacement, atmospheric depth generation, and realistic shadow synthesis.',
        tags: ['Multipass Blending', 'Depth of Field', 'Realistic Shadows', 'Perspective Matching']
      },
      {
        title: 'Color Correction & Packshot Matching',
        description: 'Pantone-accurate color matching, batch catalog consistency, swatch reproduction, and studio lighting balancing.',
        tags: ['Pantone Calibration', 'Batch Uniformity', 'Gamut Mapping', 'Lighting Balance']
      },
      {
        title: 'Ghost Mannequin & E-Commerce Batching',
        description: 'High-volume neck-joint / ghost mannequin assembly, clipping path clipping, and automated sizing workflows.',
        tags: ['Ghost Mannequin', 'Vector Clipping Paths', 'Drop Shadows', 'Automated QA']
      },
      {
        title: 'Creative Art Manipulation',
        description: 'Conceptual digital art, surrealism, matte painting, and campaign key art that pushes photographic boundaries.',
        tags: ['Matte Painting', 'Surreal Composites', 'Key Art Post', 'Lighting Direction']
      }
    ],
    processSteps: [
      { step: '01', title: 'RAW Color Pipeline', desc: '16-bit ProPhoto RGB conversion and baseline exposure balance.' },
      { step: '02', title: 'Cleaning & Geometry', desc: 'Blemish removal, dust cleanup, alignment, and distortion correction.' },
      { step: '03', title: 'Tonal Sculpting', desc: 'Micro and macro dodge & burn sculpting dimensional depth.' },
      { step: '04', title: 'Color Grading & Match', desc: 'Chromatic palette balancing against brand reference guidelines.' },
      { step: '05', title: 'Mastering & Export', desc: 'High-resolution CMYK print TIFFs and optimized WebP/AVIF outputs.' }
    ],
    keyOutcomes: [
      'True-to-life color accuracy reducing product return rates by up to 34%',
      'Batch turnaround capacity exceeding 500+ commercial assets weekly',
      'Ultra-clean non-destructive PSD deliverables with organized layer hierarchies'
    ],
    faq: [
      {
        question: 'Do you deliver layered Photoshop files or flat exports?',
        answer: 'We provide both. You receive master 16-bit layered PSD files with organized, labeled non-destructive layers, alongside web-ready and print-ready TIFF, JPEG, and WebP exports.'
      },
      {
        question: 'How do you preserve realistic skin texture during beauty retouching?',
        answer: 'We avoid destructive blurring tools completely. We use proprietary frequency separation techniques combined with manual 100% zoom Dodge & Burn to sculpt light without altering natural pore structure.'
      },
      {
        question: 'Can you guarantee exact color matching for apparel and products?',
        answer: 'Yes. Using calibrated color workflows (EIZO ColorEdge monitors) and provided physical color codes or Pantone swatches, we guarantee strict chromatic fidelity.'
      }
    ]
  },
  {
    slug: 'wedding-photo-editing',
    number: '03',
    title: 'Editorial Wedding Photo Editing',
    shortTitle: 'Wedding Photo Editing',
    tagline: 'Timeless chromatic elegance, emotional skin tones, and consistent batch mastery.',
    summary: 'A dedicated boutique post-production service for luxury wedding photographers worldwide. We replicate your signature aesthetic flawlessly across complete wedding galleries, delivering breathtaking emotional consistency.',
    description: 'Wedding photography captures once-in-a-lifetime emotion across volatile lighting environments—from harsh midday ceremonies to low-light candlelit receptions. We act as your private studio darkroom, matching your signature aesthetic across thousands of RAW exposures with timeless color science, delicate skin tones, and meticulous eye for emotional storytelling.',
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
      alt: 'Atmospheric editorial wedding couple in golden sunset lighting',
      caption: 'Warm cinematic film-inspired grading with natural golden hour tones'
    },
    theme: 'cream',
    capabilities: [
      {
        title: 'Signature Style Replication',
        description: 'Comprehensive 1-on-1 aesthetic onboarding where we analyze and replicate your exact Lightroom presets, tone curves, and grain profiles.',
        tags: ['Preset Matching', 'Tone Curves', 'Custom Profiles', 'Aesthetic Calibration']
      },
      {
        title: 'Full Gallery Batch Color Grading',
        description: 'Consistent exposure, color temperature, and highlight/shadow balancing across all lighting situations (church, outdoors, golden hour, reception).',
        tags: ['Lighting Harmonization', 'Batch Balance', 'Tungsten Correction', 'HDR Recovery']
      },
      {
        title: 'Natural Skin Tone & Beauty Polishing',
        description: 'Subtle correction of flushed skin, spray-tan discrepancies, blemishes, and stray hairs on key portrait moments without looking over-processed.',
        tags: ['Skin Harmonization', 'Blemish Removal', 'Flushed Skin Balance', 'Delicate Softening']
      },
      {
        title: 'Intelligent High-Volume Culling',
        description: 'Curating multi-thousand RAW wedding archives down to the definitive storytelling collection—eliminating blinks, duplicates, and missed focus.',
        tags: ['Narrative Flow', 'Blink Detection', 'Focus Precision', 'Archive Curation']
      },
      {
        title: 'Fine Art Album Design & Preparation',
        description: 'Editorial spreads, panoramic alignment, color calibration for fine-art cotton rag paper, and printer-ready layout exports.',
        tags: ['Editorial Spreads', 'Fine Art Calibrated', 'Print Soft-Proofing', 'Cover Layouts']
      },
      {
        title: 'Emergency Rush Turnarounds',
        description: 'Dedicated express pipelines during peak wedding season to deliver sneak peeks within 24 hours and full galleries in 5-7 business days.',
        tags: ['24-Hour Sneak Peeks', '5-Day Full Galleries', 'Peak Season Retainers', 'Zero Backlog']
      }
    ],
    processSteps: [
      { step: '01', title: 'Catalog Ingestion', desc: 'Secure Lightroom Catalog / Smart Previews transfer without transferring massive RAW files.' },
      { step: '02', title: 'Culling & Story Arc', desc: 'Optional editorial culling organizing the narrative progression of the wedding day.' },
      { step: '03', title: 'Master Color Grading', desc: 'Applying your signature style with precise temperature and tint adjustment per scene.' },
      { step: '04', title: 'Hero Retouching', desc: 'Dedicated portrait retouching on key emotional moments, bridal portraits, and couple frames.' },
      { step: '05', title: 'Smart Sync Delivery', desc: 'Returning lightweight .lrcat files ready for your instant 1-click export.' }
    ],
    keyOutcomes: [
      'Over 25+ hours saved per wedding gallery, eliminating peak season burnout',
      'Flawless aesthetic continuity across varying camera bodies (Sony, Canon, Leica, Nikon)',
      '100% private and confidential white-label post-production workflow'
    ],
    faq: [
      {
        question: 'How do you learn and replicate my personal editing style?',
        answer: 'We conduct a comprehensive onboarding process. You send 30-50 before/after pairs and your core Lightroom presets. We perform test runs until our output matches your signature look with 100% accuracy before touching full galleries.'
      },
      {
        question: 'Do I have to upload hundreds of gigabytes of RAW files?',
        answer: 'No! We use Lightroom Smart Previews. A 3,000-photo wedding gallery compresses into a lightweight 2-3 GB smart preview file, which uploads in minutes.'
      },
      {
        question: 'Is your work confidential?',
        answer: 'Strictly white-label. We operate as your invisible in-house darkroom. Your clients will only ever know the brilliant work as yours.'
      }
    ]
  },
  {
    slug: 'content-creation',
    number: '04',
    title: 'Creative Content Strategy & Production',
    shortTitle: 'Content Creation',
    tagline: 'High-frequency cultural storytelling, narrative architectures, and multi-format assets.',
    summary: 'We build content engines that keep brands culturally relevant and commercially top-of-mind. From viral concept development to episodic video series and scroll-stopping carousels, we produce assets that spark engagement.',
    description: 'In an attention-scarce landscape, generic content is invisible. We develop end-to-end creative architectures that turn passive observers into devoted brand advocates. Combining cultural insight with agile production sprints, our team creates multi-platform campaigns that marry high artistic craft with algorithmic distribution velocity.',
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=1600&q=80',
      alt: 'Modern creative content studio with vibrant lighting and production gear',
      caption: 'Multi-camera content production set with agile storytelling sprint setup'
    },
    theme: 'wheat',
    capabilities: [
      {
        title: 'Full-Funnel Content Architecture',
        description: 'Structured editorial calendars balancing brand awareness hooks, authoritative thought leadership, and high-intent conversion assets.',
        tags: ['Content Pillars', 'Editorial Calendars', 'Platform Customization', 'Format Matrix']
      },
      {
        title: 'Scriptwriting & Narrative Engineering',
        description: 'Compelling 3-second visual hooks, storytelling arcs, and conversion-focused scripts crafted specifically for creator and brand-led video.',
        tags: ['Hook Engineering', 'Voice & Tone Guides', 'Script Frameworks', 'Teleprompter Assets']
      },
      {
        title: 'Episodic Video Series & Formats',
        description: 'Repeatable, bingeable original video concepts that establish topical dominance and cultivate loyal recurring viewership.',
        tags: ['Show Formats', 'Episodic Arcs', 'Host Direction', 'Packaging Design']
      },
      {
        title: 'High-Design Carousels & Infographics',
        description: 'Multi-slide educational and narrative LinkedIn/Instagram carousels designed to drive high save and share rates.',
        tags: ['Carousel Systems', 'Information Architecture', 'Editorial Typography', 'Saves Optimization']
      },
      {
        title: 'Creative Sprint Production Days',
        description: 'High-yield studio shooting days where we batch-produce 30 to 90 days worth of multi-channel video and photographic assets in a single session.',
        tags: ['Batch Shoot Direction', 'Lighting Setups', 'Multi-Angle Filming', 'Prop Styling']
      },
      {
        title: 'Trend Hijacking & Reactive Creative',
        description: 'Agile 24-hour turnaround for emerging audio trends, cultural moments, and meme mechanics that inject brand personality.',
        tags: ['Audio Trends', 'Agile Turnarounds', 'Meme Translation', 'Cultural Resonance']
      }
    ],
    processSteps: [
      { step: '01', title: 'Cultural & Audience Audit', desc: 'Analyzing audience behavior, competitors, and algorithmic format trends.' },
      { step: '02', title: 'Creative Concepts & Pillars', desc: 'Designing repeatable show formats and editorial pillars tailored to brand voice.' },
      { step: '03', title: 'Batch Scripting & Pre-Pro', desc: 'Writing hook-driven scripts, visual shot lists, and styling guides.' },
      { step: '04', title: 'Production Sprint', desc: 'Executing high-efficiency multi-camera filming and photography captures.' },
      { step: '05', title: 'Post-Production & Packaging', desc: 'Editing, kinetic typography, thumbnail packaging, and platform scheduling.' }
    ],
    keyOutcomes: [
      'Over 3.8x average organic reach expansion across Instagram and LinkedIn',
      '60+ unique multi-format creative assets produced per single production sprint',
      'Consistent brand tone of voice across all organic social touchpoints'
    ],
    faq: [
      {
        question: 'Do you provide the on-camera talent or work with our internal team?',
        answer: 'Both. We frequently direct and coach internal founders and executives to be natural on camera, and we also maintain a vetted roster of professional presenters, actors, and creators.'
      },
      {
        question: 'How many pieces of content do you deliver per month?',
        answer: 'Our standard content engine packages range from 16 to 40+ polished multi-format assets per month, complete with custom captions, hashtags, and optimized thumbnails.'
      },
      {
        question: 'Who owns the raw footage and intellectual property?',
        answer: 'You own 100% of all intellectual property, raw footage, masters, and design files upon project completion.'
      }
    ]
  },
  {
    slug: 'seo',
    number: '05',
    title: 'Technical & Strategic Search Engine Optimization',
    shortTitle: 'Search Engine Optimization',
    tagline: 'Algorithmic authority, technical excellence, and high-intent organic revenue capture.',
    summary: 'We build durable search engines for your business. Moving far beyond basic keyword stuffing, we architect search dominance through technical speed, semantic entity modeling, and authoritative content clusters that capture buyers.',
    description: 'SEO in the modern AI and semantic era demands engineering rigor. We treat organic search as a compounding product engine. By aligning crawl budget optimization, Next.js / Core Web Vitals performance, semantic graph architecture, and high-intent topical authority, we turn search into your most predictable, cost-efficient customer acquisition channel.',
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80',
      alt: 'Strategic analytics dashboard with organic traffic growth curves',
      caption: 'Semantic search architecture and organic traffic acquisition analytics'
    },
    theme: 'deepForest',
    capabilities: [
      {
        title: 'Deep Technical SEO & Core Web Vitals',
        description: 'Server-side rendering optimization, crawl budget management, structured JSON-LD data graphs, and Sub-second LCP execution.',
        tags: ['Core Web Vitals', 'Schema.org JSON-LD', 'Crawl Budget', 'SSR Optimization']
      },
      {
        title: 'Topical Authority & Semantic Clusters',
        description: 'Mapping comprehensive topic hierarchies and entity nodes that signal undisputed industry authority to Google and LLM search systems.',
        tags: ['Entity Modeling', 'Content Clustering', 'Internal Link Architecture', 'Knowledge Graphs']
      },
      {
        title: 'High-Intent Commercial Keyword Strategy',
        description: 'Targeting bottom-of-funnel decision queries that drive actual pipeline, qualified leads, and high-ticket customer conversion.',
        tags: ['BOFU Keyword Research', 'Competitor Gap Analysis', 'Search Intent Mapping', 'SERP Feature Capture']
      },
      {
        title: 'Programmatic SEO Architecture',
        description: 'Scalable dynamic page generation systems for multi-location, category-driven, or catalog databases with unique programmatic value.',
        tags: ['Next.js Dynamic Routing', 'Database-Driven SEO', 'Scalable Templates', 'Indexation Rules']
      },
      {
        title: 'Digital PR & Authority Link Building',
        description: 'Securing top-tier editorial placements, high-domain authority mentions, and industry citations through original data studies.',
        tags: ['Editorial Outreach', 'Data-Driven Studies', 'Brand Mentions', 'Contextual Backlinks']
      },
      {
        title: 'AI Search Optimization (GEO & SGE)',
        description: 'Structuring content for prominent citation in Google Search Generative Experience (SGE), Perplexity AI, and ChatGPT search citations.',
        tags: ['LLM Search Optimization', 'Direct Answer Blocks', 'Information Gain Metrics', 'Entity Citations']
      }
    ],
    processSteps: [
      { step: '01', title: 'Comprehensive Technical Audit', desc: 'Evaluating server logs, indexation status, rendering performance, and architecture.' },
      { step: '02', title: 'Competitor & Entity Mapping', desc: 'Deconstructing top-ranking competitors and defining the semantic topic universe.' },
      { step: '03', title: 'Technical Remediation', desc: 'Deploying code-level fixes, schema engineering, and internal linking optimizations.' },
      { step: '04', title: 'Content Cluster Sprint', desc: 'Publishing authoritative, high-gain content assets with rich structured data.' },
      { step: '05', title: 'Continuous Rank & Revenue Tracking', desc: 'Monitoring position shifts, organic pipeline revenue, and algorithm adjustments.' }
    ],
    keyOutcomes: [
      'Measurable organic pipeline growth with clear multi-touch revenue attribution',
      'Perfect 100/100 Google Lighthouse Core Web Vitals performance scores',
      'Dominance across high-intent commercial keywords that drive direct inquiries'
    ],
    faq: [
      {
        question: 'How long does it take to see tangible organic traffic results?',
        answer: 'While technical fixes and quick-win keyword optimizations often show initial gains within 45 to 60 days, compounded organic momentum and competitive keyword dominance typically mature over 4 to 9 months.'
      },
      {
        question: 'Do you work directly with our engineering team to implement code fixes?',
        answer: 'Yes. Our technical SEO architects write clean code recommendations, pull requests, and structured data modules directly compatible with Next.js, headless CMSs, and modern web stacks.'
      },
      {
        question: 'How do you track and report ROI?',
        answer: 'We connect Google Search Console and GA4 with custom BigQuery and Looker Studio dashboards that track organic assisted pipeline, demo requests, and direct sales.'
      }
    ]
  },
  {
    slug: 'digital-marketing',
    number: '06',
    title: 'Performance Digital Marketing & Growth Systems',
    shortTitle: 'Digital Marketing',
    tagline: 'Predictable customer acquisition funnels, paid media scale, and conversion rate mastery.',
    summary: 'We build high-velocity growth systems that turn ad spend into profitable enterprise scale. Combining data-driven paid advertising across Meta, Google, TikTok, and LinkedIn with full-funnel CRO, we maximize customer lifetime value.',
    description: 'Growth is not a game of guesswork; it is an engineered science. We combine creative firepower with rigorous financial modeling. By uniting direct-response creative, machine-learning bid strategies, omnichannel retargeting architectures, and conversion rate optimization (CRO), we build scalable customer acquisition machines.',
    heroMedia: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
      alt: 'Financial growth performance dashboard showing high-scale conversion analytics',
      caption: 'Full-funnel paid media performance architecture and real-time ROAS tracking'
    },
    theme: 'wheat',
    capabilities: [
      {
        title: 'Paid Meta & Social Advertising (IG / FB / TikTok)',
        description: 'Advanced media buying utilizing broad targeting, creative-led segmentation, dynamic product ads, and rapid creative testing frameworks.',
        tags: ['Meta Ads Manager', 'TikTok for Business', 'Creative Testing Loops', 'Ascend Algorithm']
      },
      {
        title: 'Google & YouTube Search / Performance Max',
        description: 'High-intent search capture, shopping feed optimization, YouTube in-stream action campaigns, and Performance Max scale.',
        tags: ['Google Ads', 'Performance Max', 'YouTube In-Stream', 'Keyword Negative Lists']
      },
      {
        title: 'LinkedIn B2B Account-Based Marketing',
        description: 'Hyper-targeted account-based marketing (ABM) campaigns reaching C-suite decision-makers, buying committees, and enterprise accounts.',
        tags: ['LinkedIn Campaign Manager', 'Matched Audiences', 'ABM Strategy', 'Lead Gen Forms']
      },
      {
        title: 'Conversion Rate Optimization (CRO)',
        description: 'Landing page A/B split testing, frictionless checkout optimizations, scroll map analysis, and user session replay investigations.',
        tags: ['A/B Split Testing', 'Heatmap Diagnostics', 'Landing Page Sprints', 'Cart Optimization']
      },
      {
        title: 'Omnichannel Retargeting & Lifecycle Funnels',
        description: 'Dynamic multi-touch retargeting sequences tailored to visitor dwell time, cart abandonment stages, and content consumption.',
        tags: ['Sequential Ads', 'Email Automation Integration', 'Dwell Time Retargeting', 'LTV Expansion']
      },
      {
        title: 'Server-Side Tracking & Multi-Touch Attribution',
        description: 'First-party conversion API (CAPI) implementation, cookieless tracking setups, and MMM (Marketing Mix Modeling) attribution.',
        tags: ['Meta CAPI', 'Google Tag Manager Server-Side', 'Attribution Modeling', 'GA4 Measurement']
      }
    ],
    processSteps: [
      { step: '01', title: 'Funnel & Unit Economics Audit', desc: 'Evaluating CAC, LTV, historical ad accounts, and conversion friction points.' },
      { step: '02', title: 'Creative & Audience Blueprint', desc: 'Architecting dynamic creative angles, value propositions, and targeting tiers.' },
      { step: '03', title: 'Tracking Infrastructure Setup', desc: 'Deploying server-side CAPI, GA4 event pipelines, and attribution dashboards.' },
      { step: '04', title: 'Rapid Creative Testing Loop', desc: 'Testing 10-20 hook and visual variations weekly to identify winning assets.' },
      { step: '05', title: 'Aggressive Budget Scaling', desc: 'Scaling budget into proven winning creatives while managing marginal CPA.' }
    ],
    keyOutcomes: [
      'Efficient blended ROAS improvements across competitive high-ticket categories',
      'Continuous weekly pipeline of fresh high-converting creative ad variations',
      'Full visibility into customer acquisition cost (CAC) and payback periods'
    ],
    faq: [
      {
        question: 'What minimum ad spend budget do you require for management?',
        answer: 'We typically partner with brands spending a minimum of $5,000 to $100,000+ monthly in media spend to ensure sufficient statistical data for rapid creative testing and algorithmic learning.'
      },
      {
        question: 'Do you create the ad creative, copy, and landing pages in-house?',
        answer: 'Yes! That is our core advantage. Because we have in-house video editing, image retouching, and motion design teams, we produce fresh high-converting ad creative and landing pages without third-party bottlenecks.'
      },
      {
        question: 'How do you handle iOS privacy updates and signal loss?',
        answer: 'We deploy robust server-side tracking (Meta CAPI, Google Server-Side Tagging) and rely on creative-led targeting frameworks that thrive in algorithmic, privacy-first environments.'
      }
    ]
  }
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return servicesData.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return servicesData.map((s) => s.slug);
}
