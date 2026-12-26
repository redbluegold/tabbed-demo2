export interface NavLinkItem {
  label: string;
  href: string;
}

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

export type ResearchCategory = "Journals" | "Conferences" | "Patents";

export interface ResearchEntry {
  id: string;
  category: ResearchCategory;
  year: number;
  title: string;
  authors: string;
  venue: string;
  identifier: string;
  summary: string;
  citation: string;
}

export interface CVEducationItem {
  degree: string;
  field: string;
  institution: string;
  year: string;
  detail: string;
}

export interface CVRoleItem {
  period: string;
  title: string;
  organization: string;
  highlights: string[];
}

export interface CVGrantItem {
  year: string;
  agency: string;
  title: string;
  amount: string;
  role: string;
}

export interface CVHonorItem {
  year: string;
  title: string;
  issuer: string;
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
  mentorshipLab:
    "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1600&q=85",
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

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "OVERVIEW", href: "/" },
  { label: "JOURNEY", href: "/journey" },
  { label: "INITIATIVES", href: "/initiatives" },
  { label: "RESEARCH", href: "/research" },
  { label: "CV", href: "/cv" },
] as const;

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    id: "aicte-grant",
    tag: "Research Grant",
    date: "AUG 2026",
    title:
      "₹4.2 Cr AICTE Center of Excellence Grant Awarded for Cyber-Physical Manufacturing.",
    href: "/initiatives",
  },
  {
    id: "naac",
    tag: "Accreditation",
    date: "OCT 2026",
    title:
      "NAAC A+ Accreditation Renewed with a 3.48 CGPA Across All Seven Criteria.",
    href: "/cv",
  },
  {
    id: "conclave",
    tag: "National Forum",
    date: "NOV 2026",
    title:
      "Chaired the 14th National Engineering Conclave on Outcome-Based Autonomy in Pune.",
    href: "/research",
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
    href: "/research",
  },
  {
    id: "global-mou",
    eyebrow: "Strategic Alliances",
    title: "Global Industry-Academia MoU Network",
    summary:
      "Co-designed laboratories, visiting chairs, and joint capstone tracks with 34 engineering enterprises and partner universities.",
    image: MEDIA.initiativeGlobal,
    alt: "Contemporary architectural executive forum for industry-academia partnerships",
    href: "/journey",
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

export const HOME_IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "leadership",
    value: "26+",
    label: "Years Academic Service",
    context:
      "Continuous teaching, laboratory stewardship, and institutional leadership culminating as Principal of an autonomous engineering institute in Pune.",
    icon: "award",
  },
  {
    id: "grants",
    value: "₹18.4 Cr",
    label: "Sponsored Research Grants",
    context:
      "Cumulative research, lab modernization, and incubation grants awarded by AICTE, DST, DRDO, and industry CSR partners.",
    icon: "landmark",
  },
  {
    id: "scholarship",
    value: "68+ / 9",
    label: "Papers & Patents",
    context:
      "Peer-reviewed journal and conference papers indexed in IEEE/Scopus alongside nine published and granted Indian utility patents.",
    icon: "fileText",
  },
  {
    id: "placement",
    value: "94.6%",
    label: "Graduate Outcomes",
    context:
      "Three-year rolling placement average across core manufacturing, embedded systems, mobility, and enterprise software employers, under NAAC A+ (3.48) accreditation.",
    icon: "briefcase",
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

export const RESEARCH_ARCHIVE: ResearchEntry[] = [
  {
    id: "j-2026-1",
    category: "Journals",
    year: 2026,
    title:
      "Designing Autonomous Curricula for Decarbonized Manufacturing Systems",
    authors: "R. Deshmukh, S. Gokhale, A. Kulkarni",
    venue: "Journal of Engineering Education Policy, Vol. 18(3), pp. 42–61",
    identifier: "DOI: 10.1080/jeep.2026.183042",
    summary:
      "Empirical framework for integrating lifecycle carbon accounting and systems simulation across undergraduate mechanical engineering sequences.",
    citation:
      "Deshmukh, R., Gokhale, S., & Kulkarni, A. (2026). Designing Autonomous Curricula for Decarbonized Manufacturing Systems. Journal of Engineering Education Policy, 18(3), 42–61. https://doi.org/10.1080/jeep.2026.183042",
  },
  {
    id: "j-2026-2",
    category: "Journals",
    year: 2026,
    title:
      "Edge-Assisted Thermal Diagnostics in High-Speed Spindle Assemblies",
    authors: "R. Deshmukh, P. Joshi, N. Patil",
    venue: "IEEE Transactions on Industrial Systems, Vol. 22(2), pp. 214–227",
    identifier: "DOI: 10.1109/TIS.2026.901244",
    summary:
      "Lightweight physics-informed neural estimator running on embedded ARM nodes to predict bearing thermal drift 18 minutes before failure thresholds.",
    citation:
      "Deshmukh, R., Joshi, P., & Patil, N. (2026). Edge-Assisted Thermal Diagnostics in High-Speed Spindle Assemblies. IEEE Transactions on Industrial Systems, 22(2), 214–227.",
  },
  {
    id: "j-2025-1",
    category: "Journals",
    year: 2025,
    title:
      "Transient Conjugate Heat Transfer in Micro-Channel Cold Plates for EV Inverters",
    authors: "M. Kulkarni, R. Deshmukh",
    venue: "Applied Thermal Engineering, Vol. 241, Article 122198",
    identifier: "DOI: 10.1016/j.applthermaleng.2025.122198",
    summary:
      "Experimental and CFD study demonstrating a 19% reduction in peak junction temperature under stepped drive-cycle power spikes.",
    citation:
      "Kulkarni, M., & Deshmukh, R. (2025). Transient Conjugate Heat Transfer in Micro-Channel Cold Plates for EV Inverters. Applied Thermal Engineering, 241, 122198.",
  },
  {
    id: "j-2024-1",
    category: "Journals",
    year: 2024,
    title:
      "Multi-Objective Scheduling of Additive-Subtractive Hybrid Machining Cells",
    authors: "R. Deshmukh, V. Sawant, R. Nair",
    venue: "International Journal of Advanced Manufacturing Technology, Vol. 131, pp. 3087–3102",
    identifier: "DOI: 10.1007/s00170-024-13108",
    summary:
      "Constraint-aware scheduling heuristic lowering combined energy consumption and part warpage across mid-volume titanium tooling runs.",
    citation:
      "Deshmukh, R., Sawant, V., & Nair, R. (2024). Multi-Objective Scheduling of Additive-Subtractive Hybrid Machining Cells. International Journal of Advanced Manufacturing Technology, 131, 3087–3102.",
  },
  {
    id: "c-2026-1",
    category: "Conferences",
    year: 2026,
    title:
      "Institutional Resilience: Aligning Outcome-Based Autonomy with Industry Reality",
    authors: "R. Deshmukh",
    venue: "Keynote Address, 14th National Engineering Conclave, Pune",
    identifier: "ISBN: 978-93-89412-66-4",
    summary:
      "Plenary monograph detailing six years of autonomous curriculum governance, industry advisory boards, and continuous accreditation audits.",
    citation:
      "Deshmukh, R. (2026). Institutional Resilience: Aligning Outcome-Based Autonomy with Industry Reality. Keynote Proceedings of the 14th National Engineering Conclave, Pune, India.",
  },
  {
    id: "c-2025-1",
    category: "Conferences",
    year: 2025,
    title:
      "Low-Cost Acoustic Emission Array for Tool-Wear Classification in SME Machine Shops",
    authors: "S. Bhosale, R. Deshmukh",
    venue: "IEEE International Conference on Automation & Manufacturing (ICAM), Bengaluru",
    identifier: "DOI: 10.1109/ICAM.2025.00412",
    summary:
      "Retrofit piezoelectric sensing pipeline achieving 93.2% flank-wear state accuracy on legacy CNC lathes without spindle disassembly.",
    citation:
      "Bhosale, S., & Deshmukh, R. (2025). Low-Cost Acoustic Emission Array for Tool-Wear Classification in SME Machine Shops. Proc. IEEE ICAM, Bengaluru, pp. 118–124.",
  },
  {
    id: "c-2024-1",
    category: "Conferences",
    year: 2024,
    title:
      "Phase-Change Buffering for Modular Solar Process-Heat Storage in Dairy Cooperatives",
    authors: "A. Chitale, R. Deshmukh, K. More",
    venue: "ASME Power & Energy Conference, Washington, D.C.",
    identifier: "ASME Paper No. POWER2024-131482",
    summary:
      "Field-instrumented paraffin-graphite composite tank preserving 78°C delivery stability across intermittent cloud cover cycles.",
    citation:
      "Chitale, A., Deshmukh, R., & More, K. (2024). Phase-Change Buffering for Modular Solar Process-Heat Storage in Dairy Cooperatives. ASME Power & Energy Conference, POWER2024-131482.",
  },
  {
    id: "c-2023-1",
    category: "Conferences",
    year: 2023,
    title:
      "Studio-Based Capstone Supervision: Lessons from 110+ Master's Theses",
    authors: "R. Deshmukh, D. Patwardhan",
    venue: "ASEE Global Colloquium on Engineering Education, Mumbai",
    identifier: "Paper ID: GCEE-2023-209",
    summary:
      "Longitudinal review of milestone-gated thesis studios connecting postgraduate researchers with regional industrial problem statements.",
    citation:
      "Deshmukh, R., & Patwardhan, D. (2023). Studio-Based Capstone Supervision: Lessons from 110+ Master's Theses. ASEE Global Colloquium on Engineering Education, Mumbai.",
  },
  {
    id: "p-2025-1",
    category: "Patents",
    year: 2025,
    title:
      "Adaptive Liquid-Cooling Manifold with Passive Micro-Valve Flow Balancing",
    authors: "R. Deshmukh, M. Kulkarni, P. Joshi",
    venue: "Indian Patent Office · Granted Utility Patent",
    identifier: "Patent No. IN-498214",
    summary:
      "Self-regulating bimetallic manifold that directs coolant dynamically toward localized thermal hotspots inside high-density battery packs.",
    citation:
      "Deshmukh, R., Kulkarni, M., & Joshi, P. (2025). Adaptive Liquid-Cooling Manifold with Passive Micro-Valve Flow Balancing. Indian Patent No. IN-498214.",
  },
  {
    id: "p-2024-1",
    category: "Patents",
    year: 2024,
    title:
      "Non-Contact Optical Alignment Fixture for Multi-Axis Robotic End-Effectors",
    authors: "R. Deshmukh, S. Bhosale",
    venue: "Indian Patent Office · Granted Utility Patent",
    identifier: "Patent No. IN-461092",
    summary:
      "Portable dual-laser target fixture cutting shop-floor tool-center-point recalibration time by 64% on six-axis industrial arms.",
    citation:
      "Deshmukh, R., & Bhosale, S. (2024). Non-Contact Optical Alignment Fixture for Multi-Axis Robotic End-Effectors. Indian Patent No. IN-461092.",
  },
  {
    id: "p-2023-1",
    category: "Patents",
    year: 2023,
    title:
      "Regenerative Waste-Heat Recuperator for Small-Scale Foundry Cupolas",
    authors: "R. Deshmukh, A. Chitale, K. More",
    venue: "Indian Patent Office · Granted Utility Patent",
    identifier: "Patent No. IN-427855",
    summary:
      "Modular ceramic-lined recuperator capturing exhaust enthalpy to preheat combustion air for regional cast-iron foundries.",
    citation:
      "Deshmukh, R., Chitale, A., & More, K. (2023). Regenerative Waste-Heat Recuperator for Small-Scale Foundry Cupolas. Indian Patent No. IN-427855.",
  },
  {
    id: "p-2022-1",
    category: "Patents",
    year: 2022,
    title:
      "Vibration-Damped Modular Workholding Jig for Thin-Walled Aerospace Brackets",
    authors: "R. Deshmukh, V. Sawant",
    venue: "Indian Patent Office · Published Application",
    identifier: "App. No. 202221048917 A",
    summary:
      "Elastomer-tuned clamp assembly suppressing chatter amplitude during high-speed pocket milling of 7075-T6 aluminum ribs.",
    citation:
      "Deshmukh, R., & Sawant, V. (2022). Vibration-Damped Modular Workholding Jig for Thin-Walled Aerospace Brackets. Indian Patent App. No. 202221048917 A.",
  },
];

export const CV_DATA = {
  profile:
    "Mechanical and systems engineer with 26+ years of academic leadership across curriculum reform, thermal-systems research, and autonomous institutional governance. Currently serving as Principal of a 3,800-student autonomous engineering institute in Pune, stewarding NAAC A+ accreditation, sponsored research laboratories, and active industry partnerships.",
  researchInterests: [
    "Precision Thermal Systems & EV Cooling",
    "Cyber-Physical Manufacturing & Edge Diagnostics",
    "Additive-Subtractive Hybrid Machining",
    "Outcome-Based Engineering Pedagogy",
    "Industry-Academia Innovation Ecosystems",
  ],
  education: [
    {
      degree: "Ph.D.",
      field: "Mechanical & Systems Engineering",
      institution: "Savitribai Phule Pune University (SPPU), Pune",
      year: "2003",
      detail:
        "Thesis: Experimental Investigation of Transient Conjugate Heat Transfer in Precision Spindle Assemblies.",
    },
    {
      degree: "M.Tech.",
      field: "Thermal & Fluid Engineering",
      institution: "Indian Institute of Technology Bombay, Mumbai",
      year: "1998",
      detail: "First Class with Distinction · Institute Teaching Assistantship.",
    },
    {
      degree: "B.E.",
      field: "Mechanical Engineering",
      institution: "College of Engineering Pune (COEP), Pune",
      year: "1996",
      detail: "University Merit Rank 4 · Gold Medalist in Heat Transfer.",
    },
  ] as CVEducationItem[],
  tenure: [
    {
      period: "2018 – Present",
      title: "Principal & Professor of Mechanical Engineering",
      organization: "Shivajinagar Technical Campus (Autonomous), Pune",
      highlights: [
        "Led institutional NAAC A+ (3.48 CGPA) renewal and Tier-I NBA accreditation across core engineering programs.",
        "Secured ₹4.2 Cr AICTE Centre of Excellence grant for Cyber-Physical Manufacturing and Sustainable Systems.",
        "Expanded active industry-academia MoU network to 34 enterprises with sustained 94.6% three-year placement outcomes.",
        "Rolled out NEP-aligned interdisciplinary honors degrees in EV Systems, Robotics, and Sustainable Manufacturing.",
      ],
    },
    {
      period: "2009 – 2017",
      title: "Professor & Head of Department (Mechanical Engineering)",
      organization: "Shivajinagar Technical Campus, Pune",
      highlights: [
        "Attracted ₹7.6 Cr in competitive sponsored research and MODROBS funding from DST, AICTE, and DRDO.",
        "Established the Intellectual Property Rights (IPR) facilitation cell, filing six utility patents in thermal and machining systems.",
        "Mentored four undergraduate programs through first-cycle Outcome-Based Education (OBE) NBA accreditation.",
      ],
    },
    {
      period: "2004 – 2008",
      title: "Associate Professor",
      organization: "Department of Mechanical Engineering, Pune",
      highlights: [
        "Developed Thermal Systems & Instrumentation Postgraduate Lab and introduced CAD/CAE design-build studios.",
        "Supervised 35+ M.Tech dissertations in conjugate heat transfer and energy recovery.",
      ],
    },
    {
      period: "1999 – 2004",
      title: "Assistant Professor",
      organization: "Department of Mechanical Engineering, Pune",
      highlights: [
        "Rebuilt eight foundational undergraduate engineering laboratories and led 19 faculty development workshops.",
        "Advised the institute's inaugural collegiate mobility and design competition teams.",
      ],
    },
  ] as CVRoleItem[],
  grants: [
    {
      year: "2026",
      agency: "AICTE",
      title: "Centre of Excellence in Cyber-Physical Manufacturing",
      amount: "₹4.20 Cr",
      role: "Principal Investigator",
    },
    {
      year: "2023",
      agency: "DST (SERB)",
      title: "Micro-Channel Cold Plate Architectures for EV Power Electronics",
      amount: "₹1.85 Cr",
      role: "Lead Investigator",
    },
    {
      year: "2020",
      agency: "DRDO",
      title: "Thermal Diagnostics & Chatter Suppression in Aerospace Machining",
      amount: "₹2.40 Cr",
      role: "Co-Principal Investigator",
    },
    {
      year: "2016",
      agency: "AICTE MODROBS",
      title: "Modernization of Precision Instrumentation & Robotics Lab",
      amount: "₹0.95 Cr",
      role: "Coordinator",
    },
  ] as CVGrantItem[],
  honors: [
    {
      year: "2025",
      title: "Fellow of the Institution of Engineers (FIE)",
      issuer: "Institution of Engineers (India)",
    },
    {
      year: "2023",
      title: "State Best Engineering Educator & Academic Administrator Award",
      issuer: "ISTE Maharashtra–Goa Section",
    },
    {
      year: "2021",
      title: "Distinguished Alumni Citation for Institutional Leadership",
      issuer: "COEP Technological University Alumni Association",
    },
    {
      year: "2018",
      title: "Senior Member Elevation (SMIEEE)",
      issuer: "Institute of Electrical & Electronics Engineers",
    },
    {
      year: "2014",
      title: "National Teaching Excellence Citation in Mechanical Sciences",
      issuer: "CII Western Region Higher Education Forum",
    },
  ] as CVHonorItem[],
};

export const FOOTER_COLUMNS = [
  {
    heading: "PORTFOLIO",
    links: [
      { label: "Overview", href: "/" },
      { label: "Academic Journey", href: "/journey" },
      { label: "Strategic Initiatives", href: "/initiatives" },
      { label: "Office Contact", href: "/contact" },
    ],
  },
  {
    heading: "LEADERSHIP",
    links: [
      { label: "Academic Vision", href: "/journey" },
      { label: "Phase Trajectory", href: "/journey" },
      { label: "Mentorship & Culture", href: "/initiatives" },
      { label: "Boards & Councils", href: "/journey" },
    ],
  },
  {
    heading: "SCHOLARSHIP",
    links: [
      { label: "Publications", href: "/research" },
      { label: "Patents & Grants", href: "/research" },
      { label: "Keynote Archive", href: "/research" },
      { label: "Curriculum Vitae", href: "/cv" },
    ],
  },
  {
    heading: "GOVERNANCE",
    links: [
      { label: "Academic Profile", href: "/cv" },
      { label: "Accreditation Record", href: "/cv" },
      { label: "Industry MoUs", href: "/initiatives" },
      { label: "Direct Inquiry", href: "/contact" },
    ],
  },
] as const;
