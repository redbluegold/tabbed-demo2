export interface HeroHighlight {
  id: string;
  tag: string;
  date: string;
  title: string;
  href: string;
}

export interface InitiativeCard {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  href: string;
}

export interface LeadershipPhase {
  id: string;
  tabLabel: string;
  period: string;
  headline: string;
  description: string;
  metrics: { label: string; value: string }[];
  activeNodes: number[];
  arcStartDeg: number;
  arcEndDeg: number;
}

export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  context: string;
  icon: "award" | "briefcase" | "landmark" | "fileText" | "shieldCheck";
}

export interface AffiliationItem {
  id: string;
  acronym: string;
  fullName: string;
  role: string;
  tenure: string;
  sublabel?: string;
}

export interface ScholarshipItem {
  id: string;
  date: string;
  type: string;
  title: string;
  venue: string;
  image: string;
  alt: string;
}

export const MEDIA = {
  heroCampus:
    "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=85",
  initiativeAI:
    "https://images.unsplash.com/photo-1532186773960-85649e5cb70b?auto=format&fit=crop&w=1600&q=85",
  initiativeGlobal:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85",
  deskCampus:
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1800&q=85",
  mentorPortrait:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=85",
  mosaic1:
    "https://images.unsplash.com/photo-1717434297575-14851e57ecd2?auto=format&fit=crop&w=1600&q=85",
  mosaic2:
    "https://images.unsplash.com/photo-1581093577421-f561a654a353?auto=format&fit=crop&w=1600&q=85",
  mosaic3:
    "https://images.unsplash.com/photo-1581094284541-0a41371083aa?auto=format&fit=crop&w=1600&q=85",
  mosaic4:
    "https://images.unsplash.com/photo-1569653402334-2e98fbaa80ee?auto=format&fit=crop&w=1600&q=85",
  mosaic5:
    "https://images.unsplash.com/photo-1767862703840-dacbb657ac5c?auto=format&fit=crop&w=1600&q=85",
  mosaic6:
    "https://images.unsplash.com/photo-1741707596390-2f0c75580ca5?auto=format&fit=crop&w=1600&q=85",
  pub1:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85",
  pub2:
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=85",
  pub3:
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=85",
} as const;

export const NAV_LINKS = [
  { label: "VISION", href: "#vision" },
  { label: "INITIATIVES", href: "#initiatives" },
  { label: "JOURNEY", href: "#journey" },
  { label: "IMPACT", href: "#impact" },
  { label: "RESEARCH", href: "#research" },
] as const;

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    id: "naac",
    tag: "Accreditation",
    date: "OCT 2026",
    title:
      "NAAC A+ Accreditation Renewed with a 3.48 CGPA Across All Seven Criteria.",
    href: "#impact",
  },
  {
    id: "aicte-grant",
    tag: "Research Grant",
    date: "AUG 2026",
    title:
      "₹4.2 Cr AICTE Center of Excellence Grant Awarded for Cyber-Physical Manufacturing.",
    href: "#initiatives",
  },
  {
    id: "conclave",
    tag: "National Forum",
    date: "NOV 2026",
    title:
      "Chaired the 14th National Engineering Conclave on Outcome-Based Autonomy in Pune.",
    href: "#research",
  },
];

export const MANIFESTO_PHRASES = [
  "autonomous engineering campus",
  "applied research ecosystem",
  "industry-ready academic community",
] as const;

export const INITIATIVES: InitiativeCard[] = [
  {
    id: "coe-ai",
    eyebrow: "Applied Research",
    title: "Centre of Excellence in AI & Sustainable Systems",
    summary:
      "Interdisciplinary testbeds integrating industrial robotics, edge diagnostics, and low-carbon manufacturing curricula.",
    image: MEDIA.initiativeAI,
    alt: "Robotic arm and precision electronics inside an engineering research laboratory",
    href: "#journey",
  },
  {
    id: "global-mou",
    eyebrow: "Strategic Alliances",
    title: "Global Industry-Academia MoU Network",
    summary:
      "Co-designed laboratories, visiting chairs, and joint capstone tracks with 34 engineering enterprises and partner universities.",
    image: MEDIA.initiativeGlobal,
    alt: "Contemporary architectural executive forum for industry-academia partnerships",
    href: "#affiliations",
  },
];

export const ECOSYSTEM_NODES = [
  { id: 0, label: "Curriculum", angleDeg: -90 },
  { id: 1, label: "Research Labs", angleDeg: -30 },
  { id: 2, label: "Patents", angleDeg: 30 },
  { id: 3, label: "Industry MoUs", angleDeg: 90 },
  { id: 4, label: "Faculty Mentorship", angleDeg: 150 },
  { id: 5, label: "Alumni Impact", angleDeg: 210 },
] as const;

export const LEADERSHIP_PHASES: LeadershipPhase[] = [
  {
    id: "phase-1",
    tabLabel: "PHASE ONE: 1999–2008",
    period: "1999–2008",
    headline: "Foundational Rigor in Design, Pedagogy & Laboratory Practice.",
    description:
      "Joined the Department of Mechanical Engineering as Assistant Professor after completing doctoral research in precision thermal systems. Rebuilt core undergraduate laboratories, introduced structured design-build studios, and mentored the earliest cohorts of national competition teams and faculty fellows.",
    metrics: [
      { label: "Labs Modernized", value: "08" },
      { label: "Doctoral Thesis Completed", value: "2003" },
      { label: "Faculty Development Workshops", value: "19" },
    ],
    activeNodes: [0, 1, 4],
    arcStartDeg: -90,
    arcEndDeg: 30,
  },
  {
    id: "phase-2",
    tabLabel: "PHASE TWO: 2009–2017",
    period: "2009–2017",
    headline: "Scaling Research Centers, Sponsored Grants & Patent Filing.",
    description:
      "Elevated to Professor and Head of Department, steering the transition toward outcome-based accreditation. Established multi-year sponsored research tracks with DST and AICTE, instituted a dedicated IPR facilitation cell, and authored foundational curricula adopted across affiliated engineering colleges.",
    metrics: [
      { label: "Competitive Grants Won", value: "₹7.6 Cr" },
      { label: "Utility Patents Filed", value: "06" },
      { label: "NBA Accredited Programs", value: "04" },
    ],
    activeNodes: [1, 2, 3, 4],
    arcStartDeg: -30,
    arcEndDeg: 150,
  },
  {
    id: "phase-3",
    tabLabel: "PHASE THREE: 2018–PRESENT",
    period: "2018–PRESENT",
    headline: "Institutional Autonomy, Global Partnerships & Ethical Leadership.",
    description:
      "Appointed Principal to steward a 3,800-student autonomous engineering institute. Championed NEP-aligned interdisciplinary honors degrees, anchored the ₹4.2 Cr Centre of Excellence, strengthened alumni endowments, and sustained industry placement excellence above ninety-four percent across successive cycles.",
    metrics: [
      { label: "Active Industry MoUs", value: "34" },
      { label: "NAAC Accreditation Grade", value: "A+ (3.48)" },
      { label: "Placement Record", value: "94.6%" },
    ],
    activeNodes: [0, 1, 2, 3, 4, 5],
    arcStartDeg: -90,
    arcEndDeg: 270,
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "leadership",
    value: "26+",
    label: "Years Leadership",
    context:
      "Continuous academic service progressing from laboratory faculty to Principal of an autonomous engineering institution in Pune.",
    icon: "award",
  },
  {
    id: "placement",
    value: "94.6%",
    label: "Placement Record",
    context:
      "Three-year rolling placement average across core manufacturing, embedded systems, mobility, and enterprise software recruiters.",
    icon: "briefcase",
  },
  {
    id: "grants",
    value: "₹18.4 Cr",
    label: "Funded Grants",
    context:
      "Cumulative external research, modernization, and incubation funding secured from AICTE, DST, DRDO, and corporate CSR partners.",
    icon: "landmark",
  },
  {
    id: "scholarship",
    value: "68+",
    label: "Papers & 9 Patents",
    context:
      "Peer-reviewed journal and conference publications indexed in Scopus/IEEE, accompanied by nine published and granted Indian patents.",
    icon: "fileText",
  },
  {
    id: "accreditation",
    value: "NAAC A+",
    label: "NBA Accredited",
    context:
      "Institutional quality benchmarked under outcome-based education standards with Tier-I program accreditation renewals.",
    icon: "shieldCheck",
  },
];

export const AFFILIATIONS: AffiliationItem[] = [
  {
    id: "ieee",
    acronym: "IEEE",
    sublabel: "Senior Member",
    fullName: "Institute of Electrical & Electronics Engineers",
    role: "Senior Member & Regional Student Branch Advisor",
    tenure: "2011 – Present",
  },
  {
    id: "aicte",
    acronym: "AICTE",
    sublabel: "New Delhi",
    fullName: "All India Council for Technical Education",
    role: "Expert Evaluator, MODROBS & Autonomy Committee",
    tenure: "2016 – Present",
  },
  {
    id: "sppu",
    acronym: "SPPU",
    sublabel: "Pune",
    fullName: "Savitribai Phule Pune University",
    role: "Board of Studies Member & Research Recognition Chair",
    tenure: "2014 – Present",
  },
  {
    id: "iitb",
    acronym: "IIT Bombay",
    sublabel: "QIP Network",
    fullName: "Indian Institute of Technology Bombay",
    role: "Visiting Faculty Mentor & Spoken Tutorial Nodal Lead",
    tenure: "2015 – Present",
  },
  {
    id: "nba",
    acronym: "NBA",
    sublabel: "Accreditation",
    fullName: "National Board of Accreditation",
    role: "Institutional Program Evaluator — Engineering & Tech",
    tenure: "2018 – Present",
  },
  {
    id: "iste",
    acronym: "ISTE",
    sublabel: "Life Member",
    fullName: "Indian Society for Technical Education",
    role: "Executive Committee Member, Maharashtra–Goa Section",
    tenure: "2010 – Present",
  },
  {
    id: "nasscom",
    acronym: "NASSCOM",
    sublabel: "FutureSkills",
    fullName: "NASSCOM FutureSkills Prime",
    role: "Curriculum Advisory Lead, Emerging Tech Tracks",
    tenure: "2020 – Present",
  },
  {
    id: "cii",
    acronym: "CII",
    sublabel: "Western Region",
    fullName: "Confederation of Indian Industry",
    role: "Higher Education & Industry-Academia Taskforce Member",
    tenure: "2019 – Present",
  },
  {
    id: "sae",
    acronym: "SAE India",
    sublabel: "Mobility",
    fullName: "Society of Automotive Engineers India",
    role: "Faculty Patron & Collegiate Design Judge",
    tenure: "2012 – Present",
  },
];

export const SCHOLARSHIP_ITEMS: ScholarshipItem[] = [
  {
    id: "pub-1",
    date: "SEP 2026",
    type: "Journal Monograph",
    title:
      "Designing Autonomous Curricula for Decarbonized Manufacturing Systems",
    venue: "Journal of Engineering Education Policy",
    image: MEDIA.pub1,
    alt: "Modern concrete and glass university architecture symbolizing autonomous academic governance",
  },
  {
    id: "pub-2",
    date: "MAY 2026",
    type: "IEEE Transactions",
    title:
      "Edge-Assisted Thermal Diagnostics in High-Speed Spindle Assemblies",
    venue: "IEEE Transactions on Industrial Systems",
    image: MEDIA.pub2,
    alt: "Precision engineering research apparatus in a clean industrial laboratory",
  },
  {
    id: "pub-3",
    date: "FEB 2026",
    type: "Keynote Address",
    title:
      "Institutional Resilience: Aligning Outcome-Based Autonomy with Industry Reality",
    venue: "14th National Engineering Conclave, Pune",
    image: MEDIA.pub3,
    alt: "Auditorium keynote presentation to university leaders and researchers",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "PORTFOLIO",
    links: [
      { label: "Vision", href: "#vision" },
      { label: "Initiatives", href: "#initiatives" },
      { label: "Principal's Desk", href: "#desk" },
      { label: "Campus Mosaic", href: "#mentorship" },
    ],
  },
  {
    heading: "LEADERSHIP",
    links: [
      { label: "Academic Journey", href: "#journey" },
      { label: "Institutional Impact", href: "#impact" },
      { label: "Doctoral Mentorship", href: "#mentorship" },
      { label: "Boards & Councils", href: "#affiliations" },
    ],
  },
  {
    heading: "SCHOLARSHIP",
    links: [
      { label: "Publications", href: "#research" },
      { label: "Patents & Grants", href: "#impact" },
      { label: "Keynote Archive", href: "#research" },
      { label: "Curriculum Vitae", href: "#contact" },
    ],
  },
  {
    heading: "GOVERNANCE",
    links: [
      { label: "NAAC Self-Study", href: "#impact" },
      { label: "NBA Disclosures", href: "#impact" },
      { label: "Industry MoUs", href: "#affiliations" },
      { label: "Contact Office", href: "#contact" },
    ],
  },
] as const;
