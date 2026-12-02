export type AudienceId = 'students' | 'colleges' | 'brands' | 'communities';

export interface AudienceProfile {
  id: AudienceId;
  label: string;
  shortLabel: string;
  tagline: string;
  headline: string;
  description: string;
  accent: string;
  badgeText: string;
  ctaText: string;
  metrics: { label: string; value: string }[];
  pillars: { title: string; detail: string }[];
}

export interface ProgramItem {
  id: string;
  title: string;
  category: 'Hackathon' | 'Summit' | 'Leadership' | 'Case & Brand';
  audience: AudienceId[];
  prizeOrOutcome: string;
  mode: string;
  deadline: string;
  summary: string;
  highlights: string[];
  status: 'Live Now' | 'Applications Open' | 'Upcoming';
}

export const AUDIENCES: AudienceProfile[] = [
  {
    id: 'students',
    label: 'Students & Young Professionals',
    shortLabel: 'Students',
    tagline: 'Compete nationally. Build real proof-of-work. Unlock PPOs.',
    headline: 'Turn Campus Ambition Into National Impact & Career Acceleration',
    description:
      'Participate in national hackathons, case challenges, and international youth summits. Earn cash prizes, Founder’s Office internships, Pre-Placement Offers (PPOs), and mentorship from industry operators.',
    accent: 'from-indigo-500 to-cyan-400',
    badgeText: 'For Builders, Analysts & Leaders',
    ctaText: 'Explore Live Challenges',
    metrics: [
      { label: 'Active Youth Builders', value: '50,000+' },
      { label: 'PPO & Internship Tracks', value: '120+' },
      { label: 'Annual Prize Pool', value: '₹15L+' },
    ],
    pillars: [
      {
        title: 'National Hackathons & Case Arenas',
        detail: 'Solve real-world engineering, product, and strategy briefs judged by industry practitioners.',
      },
      {
        title: 'Founder’s Office & Core Committee',
        detail: 'Step into high-ownership NGO leadership roles with direct mentorship and PPO pathways.',
      },
      {
        title: 'Verified Proof-of-Work Portfolio',
        detail: 'Ship public prototypes, policy briefs, and deployed products that recruiters actually trust.',
      },
    ],
  },
  {
    id: 'colleges',
    label: 'Colleges & Educational Institutions',
    shortLabel: 'Colleges',
    tagline: 'Launch an InteractUp Campus Chapter & elevate student outcomes.',
    headline: 'Bridge Classroom Theory With National Competitions & Industry Exposure',
    description:
      'Partner with a registered national-level NGO to host co-branded hackathons, entrepreneurship bootcamps, and leadership summits on your campus—boosting placement readiness and national visibility.',
    accent: 'from-emerald-400 to-teal-500',
    badgeText: 'For Universities, Clubs & Cells',
    ctaText: 'Launch Campus Chapter',
    metrics: [
      { label: 'Partner Campuses', value: '180+' },
      { label: 'Co-Hosted Events', value: '65+' },
      { label: 'States Covered', value: '24' },
    ],
    pillars: [
      {
        title: 'Turnkey Campus Chapters',
        detail: 'Structured playbooks, national problem statements, and judging networks ready out of the box.',
      },
      {
        title: 'National Visibility & Rankings',
        detail: 'Feature top campus innovators on national leaderboards and inter-collegiate summits.',
      },
      {
        title: 'Placement & Startup Readiness',
        detail: 'Equip students with live corporate case studies, product sprints, and founder mentorship.',
      },
    ],
  },
  {
    id: 'brands',
    label: 'Companies, Brands & Partners',
    shortLabel: 'Brands & Partners',
    tagline: 'Co-create CSR impact, Gen-Z brand engagement & talent pipelines.',
    headline: 'Discover Top 1% Youth Talent Through Real-World Problem Solving',
    description:
      'Sponsor national innovation tracks, source high-agency interns via live challenges, and build authentic youth brand equity with measurable CSR & social-impact reporting.',
    accent: 'from-amber-400 to-orange-500',
    badgeText: 'For Enterprises, Startups & CSR',
    ctaText: 'Partner With InteractUp',
    metrics: [
      { label: 'Brand & Tech Partners', value: '45+' },
      { label: 'Pre-Vetted Talent Pool', value: '18K+' },
      { label: 'Avg. Challenge Reach', value: '250K+' },
    ],
    pillars: [
      {
        title: 'Signal-First Hiring Challenges',
        detail: 'Evaluate candidates on shipped prototypes and case execution instead of keyword resumes.',
      },
      {
        title: 'CSR & Youth Empowerment Impact',
        detail: 'Transparently fund scholarships, summit delegates, and grassroots skill-building programs.',
      },
      {
        title: 'Gen-Z Product & Brand Labs',
        detail: 'Crowdsource fresh GTM strategies, UX reimaginations, and campus adoption insights.',
      },
    ],
  },
  {
    id: 'communities',
    label: 'Communities & Aspiring Entrepreneurs',
    shortLabel: 'Communities',
    tagline: 'Co-build ecosystems, pitch ventures & join global youth delegations.',
    headline: 'Where Grassroots Communities & Early Founders Scale Together',
    description:
      'Connect with the International Development Society (IDS), co-host regional meetups, pitch early-stage ideas at international youth summits, and access peer-led founder circles.',
    accent: 'from-fuchsia-500 to-purple-500',
    badgeText: 'For Founders, Creators & Collectives',
    ctaText: 'Join the Ecosystem',
    metrics: [
      { label: 'Active Communities', value: '90+' },
      { label: 'IDS Delegate Nations', value: '12' },
      { label: 'Early Ventures Backed', value: '140+' },
    ],
    pillars: [
      {
        title: 'International Youth Summits (IDS)',
        detail: 'Represent youth delegations, pitch expansion strategies, and collaborate across borders.',
      },
      {
        title: 'Zero-to-One Founder Circles',
        detail: 'Weekly teardowns, MVP feedback loops, and warm introductions to operators and mentors.',
      },
      {
        title: 'Cross-Community Co-Creation',
        detail: 'Pool resources across tech, design, policy, and social-impact collectives nationwide.',
      },
    ],
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus National Hackathon',
    category: 'Hackathon',
    audience: ['students', 'colleges', 'brands'],
    prizeOrOutcome: '₹50,000 Cash + PPO + ₹50K Deployment Bonus',
    mode: '100% Online · National',
    deadline: '12 Dec 2026',
    summary:
      'Flagship national engineering & UX challenge inviting builders to reimagine youth digital infrastructure with immersive interfaces and functional deployments.',
    highlights: [
      'Top 5 winning teams receive ₹10,000 each',
      'Potential ₹50,000 exceptional deployment bonus',
      'Direct fast-track to InteractUp engineering & product roles',
    ],
    status: 'Live Now',
  },
  {
    id: 'ids-summit',
    title: 'International Youth Summit & IDS Delegation',
    category: 'Summit',
    audience: ['students', 'communities', 'colleges'],
    prizeOrOutcome: 'Global Delegate Seat + IDS Membership',
    mode: 'Hybrid · Global Cohort',
    deadline: '28 Dec 2026',
    summary:
      'Compete for country delegate positions, design expansion strategies for youth development, and join the International Development Society network.',
    highlights: [
      'Cross-border policy & entrepreneurship tracks',
      'Direct mentorship from international fellows',
      'Published youth whitepaper & summit credentials',
    ],
    status: 'Applications Open',
  },
  {
    id: 'founders-office',
    title: 'Core Committee & Founder’s Office Track',
    category: 'Leadership',
    audience: ['students', 'communities'],
    prizeOrOutcome: 'PPO + Executive Mentorship + National Cert',
    mode: 'Remote · 12 Weeks',
    deadline: '20 Dec 2026',
    summary:
      'High-ownership leadership cohort for students and young professionals driving operations, partnerships, growth, and tech across InteractUp.',
    highlights: [
      'Work directly with NGO leadership & corporate sponsors',
      'Lead national campaigns across 180+ colleges',
      'Pre-Placement Offer (PPO) pathway for top performers',
    ],
    status: 'Applications Open',
  },
  {
    id: 'brand-strategy-sprint',
    title: 'National Brand & Social Impact Case Sprint',
    category: 'Case & Brand',
    audience: ['students', 'brands', 'colleges'],
    prizeOrOutcome: '₹35,000 Pool + Partner Brand PPIs',
    mode: '100% Online · Teams of 1–3',
    deadline: '05 Jan 2027',
    summary:
      'Partner-sponsored strategy sprint where student teams solve real GTM, campus distribution, and sustainability challenges for Indian brands.',
    highlights: [
      'Live problem statements from industry partners',
      'Jury evaluation by brand & growth leaders',
      'Winning decks implemented in real campaigns',
    ],
    status: 'Upcoming',
  },
];

export const IMPACT_JOURNEY = [
  {
    step: '01',
    title: 'Campus Spark',
    subtitle: 'Students & Colleges',
    description:
      'Every journey starts in a college dorm or campus cell—discovering a national challenge, forming a squad, or launching an InteractUp Campus Chapter.',
  },
  {
    step: '02',
    title: 'National Arena',
    subtitle: 'Hackathons & Case Sprints',
    description:
      'Builders and strategists ship real prototypes, battle-test ideas under deadlines, and earn verified proof-of-work reviewed by industry operators.',
  },
  {
    step: '03',
    title: 'Global Delegation',
    subtitle: 'Summits & Communities',
    description:
      'Top contributors step into International Youth Summits and the International Development Society (IDS), turning local initiatives into cross-border impact.',
  },
  {
    step: '04',
    title: 'Real-World Deployment',
    subtitle: 'Brands & Careers',
    description:
      'Winning solutions get funded and deployed, while standout youth leaders convert their work into internships, PPOs, and funded ventures.',
  },
];
