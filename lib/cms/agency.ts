import { AgencyStat, TeamMember } from './types';

export const agencyConfig = {
  name: 'Vanguard Collective',
  shortName: 'Vanguard',
  tagline: 'Visual Storytelling. Precision Craft. Measurable Growth.',
  email: 'hello@vanguardcollective.agency',
  phone: '+1 (415) 890-4820',
  address: {
    studio: 'Studio 404, 180 Montgomery St',
    city: 'San Francisco',
    state: 'CA',
    zip: '94104',
    country: 'United States'
  },
  secondaryLocations: [
    { city: 'London', address: '14 Berwick St, Soho, London W1F 0PP' },
    { city: 'Tokyo', address: '5-7-2 Minami-Aoyama, Minato-ku, Tokyo 107-0062' }
  ],
  socials: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    vimeo: 'https://vimeo.com'
  }
};

export const agencyStats: AgencyStat[] = [
  {
    label: 'Media Assets Delivered',
    value: '14,800+',
    description: 'Post-produced commercial frames, video cuts, and campaigns delivered with zero compromise.'
  },
  {
    label: 'Average Hook Retention',
    value: '76.4%',
    description: 'High-performing 3-second short-form social video retention across client rosters.'
  },
  {
    label: 'Client Partnership Duration',
    value: '2.8 Yrs',
    description: 'Average ongoing multi-year creative production and growth partnership tenure.'
  },
  {
    label: 'Global Timezones Covered',
    value: '24/7',
    description: 'Round-the-clock post-production darkroom and live campaign monitoring cells.'
  }
];

export const creativePrinciples = [
  {
    number: '01',
    title: 'Craft Is Not A Feature; It Is The Strategy',
    description: 'In a world saturated with synthetic noise and generic templates, obsessive human craft—nuanced color science, intentional typography, frame-accurate audio rhythm—is what creates indelible emotional imprint and brand prestige.'
  },
  {
    number: '02',
    title: 'Artistry Without Growth Is Merely Vanity',
    description: 'We reject the dichotomy between high art and hard commercial performance. Beautiful creative must move numbers: retention velocity, inbound qualified pipeline, customer acquisition efficiency, and market share dominance.'
  },
  {
    number: '03',
    title: 'Color As Narrative Architecture',
    description: 'Color is not decoration; it is emotional syntax. From the brooding contrast of Deep Forest to the warm optimism of Wheat Field and the kinetic charge of Cherry Grove, we use chromatic systems to guide subconscious human perception.'
  },
  {
    number: '04',
    title: 'Pacing Dictates Attention',
    description: 'Attention is the currency of the digital century. We architect pacing at the micro-second scale—whether engineering a 3-second hook for TikTok or building a slow-burn 90-second luxury commercial reveal.'
  }
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Julian Vance',
    role: 'Co-Founder & Executive Creative Director',
    specialty: 'Cinematography, DaVinci Color Science, Commercial Narrative',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    bio: 'Former documentary filmmaker and colorist with over 12 years directing commercial spots for luxury and automotive leaders.'
  },
  {
    name: 'Soren Lindqvist',
    role: 'Head of Post-Production & Retouching',
    specialty: 'High-End Beauty Retouching, Compositing, Print Color Management',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    bio: 'Master retoucher with a background in fine-art darkroom photography and high-fashion editorial post-production.'
  },
  {
    name: 'Aria Chen',
    role: 'Partner & VP of Growth Engineering',
    specialty: 'Technical SEO Architecture, Algorithmic Media Buying, Attribution',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    bio: 'Former lead growth architect who has scaled multiple direct-to-consumer and enterprise SaaS brands from seed to market leaders.'
  },
  {
    name: 'Mateo Morales',
    role: 'Lead Motion & Audio Director',
    specialty: 'Kinetic Typography, Foley Soundscapes, 3D Vector Simulation',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    bio: 'Audio engineer and motion designer dedicated to creating tactile, visceral audio-visual rhythm across multi-format campaigns.'
  }
];
