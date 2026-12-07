export interface StandardPillar {
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ServiceItem {
  id: string;
  code: string;
  category: "Flagship Compliance" | "Management Systems" | "Supply Chain & EHS" | "Training & Capacity";
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  href: string;
}

export interface TrainingProgram {
  code: string;
  level: "Lead Auditor" | "Internal Auditor" | "Technical Safety" | "Executive & ESG";
  duration: string;
  title: string;
  focus: string;
  outcomes: string[];
}

export interface ScopeProfile {
  id: string;
  label: string;
  badge: string;
  timelineWeeks: string;
  focusSummary: string;
  phases: string[];
  deliverables: string[];
  recommendedRoute: string;
}

export const SITE_CONFIG = {
  name: "SBS Globals",
  legalName: "SBS Globals Management Systems & Compliance Advisory",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://sbsglobals.vercel.app",
  tagline: "Management Systems, International Accord & Social/ESG Compliance Consultancy",
  description:
    "Independent technical consultancy, compliance advisory, capacity building, and supply-chain monitoring firm helping industrial facilities across Pakistan and Saudi Arabia meet International Accord, HRDD/ESG, and ISO management system standards.",
  emails: {
    primary: "info@sbsglobals.com",
    advisory: "ahmad@sbsglobals.com",
  },
  phones: {
    pakistanPrimary: "+92-346-6008829",
    pakistanSecondary: "+92-301-6008829",
    ksa: "+966-558004287",
  },
  offices: [
    {
      id: "pk",
      region: "Pakistan — Head Office",
      city: "Faisalabad",
      country: "Pakistan",
      address: "Office # 02, 2nd Floor, NBP Plaza, Millat Chowk, Faisalabad, Pakistan",
      phone: "+92-346-6008829",
      altPhone: "+92-301-6008829",
      email: "info@sbsglobals.com",
      hours: "Mon – Sat, 09:00 – 18:00 PKT",
      focus: "Textile & Garment Export Corridor, Pakistan Accord & Social/ESG Engineering Desk",
    },
    {
      id: "ksa",
      region: "Kingdom of Saudi Arabia — Regional Office",
      city: "Riyadh",
      country: "Saudi Arabia",
      address: "Riverwalk, Hussain Ibn Ali Road, Taawun, Riyadh, Kingdom of Saudi Arabia",
      phone: "+966-558004287",
      altPhone: "",
      email: "ahmad@sbsglobals.com",
      hours: "Sun – Thu, 09:00 – 17:30 AST",
      focus: "GCC Enterprise Advisory, ISO Management Systems, Energy & ESG Governance",
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: "International Accord", href: "/international-accord/" },
  { label: "Social & ESG", href: "/social-esg/" },
  { label: "Services", href: "/services/" },
  { label: "Training", href: "/training/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const ACCORD_DATA = {
  badge: "FLAGSHIP CONSULTANCY PRACTICE · 01",
  title: "International Accord & Pakistan Accord Consultancy",
  subtitle:
    "End-to-end engineering readiness, Corrective Action Plan (CAP) remediation, and workplace safety committee consultancy for garment and textile factories covered under the International Accord.",
  contextStats: [
    { value: "145+", label: "Global Brands in Pakistan Accord" },
    { value: "457+", label: "Covered Factories in Pakistan" },
    { value: "522K+", label: "Protected Textile Workers" },
    { value: "4 Pillars", label: "Fire · Electrical · Structural · Boiler" },
  ],
  overview:
    "The International Accord for Health and Safety in the Garment and Textile Industry — implemented locally in Pakistan through the legally binding Pakistan Accord between 145+ global garment brands and global trade unions (IndustriALL and UNI Global Union) — mandates rigorous independent fire, electrical, structural, and boiler safety inspections alongside timebound remediation. SBS Globals provides independent technical consultancy to guide factory owners, compliance managers, and engineering teams from initial gap discovery to full CAP closure.",
  engineeringPillars: [
    {
      code: "ACC-01",
      title: "Fire Safety Engineering Readiness",
      summary:
        "Comprehensive pre-inspection assessment and remediation engineering covering fire prevention, containment, early warning detection, suppression, and safe worker egress.",
      deliverables: [
        "Safe egress route mapping, exit width verification, and unobstructed stair enclosures",
        "Certified fire door specification, fire-rated separation walls, and compartmentation planning",
        "Fire alarm detection, hydrant/sprinkler suppression testing, and commissioning documentation",
        "Emergency evacuation drills, signage compliance, and fire-fighting brigade readiness",
      ],
    },
    {
      code: "ACC-02",
      title: "Electrical Safety & SLD Architecture",
      summary:
        "Eliminating electrical ignition sources, thermal hotspots, and lint/dust accumulation hazards across spinning, weaving, dyeing, stitching, and utility zones.",
      deliverables: [
        "Complete as-built Single Line Diagrams (SLDs) depicting the full factory electrical scheme",
        "Thermographic hotspot inspection, load balancing, earthing, and rewiring remediation plans",
        "Dust and lint housekeeping controls around distribution boards, cable trays, and motors",
        "Electrical technician competency training, lockout/tagout (LOTO), and certified PPE protocols",
      ],
    },
    {
      code: "ACC-03",
      title: "Structural Integrity & Load Management",
      summary:
        "Verifying structural adequacy against the Pakistan Accord Building Standard and aligning actual industrial floor loads with certified engineering limits.",
      deliverables: [
        "Pre-audit reconciliation of as-built structural drawings against actual factory construction",
        "Coordination of Detailed Engineering Assessments (DEAs) and non-destructive testing",
        "Floor-by-floor Load Management Plans (LMPs) with visible load-marking signage",
        "Vertical and horizontal load-bearing retrofitting supervision and CAP evidence compilation",
      ],
    },
    {
      code: "ACC-04",
      title: "Boiler Safety & Pressure Vessel Compliance",
      summary:
        "Safeguarding steam generation and thermal oil facilities against pressure, instrumentation, and operational failure hazards.",
      deliverables: [
        "Boiler condition, installation configuration, and statutory certification review",
        "Pressure monitoring instrumentation, safety relief valves, and interlock calibration",
        "Water treatment, calcium scale build-up remediation, and electrical control panel wiring fixes",
        "Complete Boiler Technical Data Sheets, operator logbooks, and maintenance SOPs",
      ],
    },
  ] as StandardPillar[],
  workplacePrograms: [
    {
      code: "WKP-01",
      title: "Corrective Action Plan (CAP) Closure Management",
      description:
        "Translating Initial Inspection Reports into prioritized, budget-conscious engineering remediation schedules, tracking contractor execution, and compiling photographic & technical verification dossiers for Accord follow-up inspections.",
    },
    {
      code: "WKP-02",
      title: "Joint Safety Committee & 8-Module Training Readiness",
      description:
        "Preparing joint labour-management Safety Committees to execute quarterly factory walk-throughs, hazard reporting, freedom-of-association safety rights, accident root-cause reviews, and All Employee Meetings (AEMs) across all shifts.",
    },
    {
      code: "WKP-03",
      title: "Worker Complaints Mechanism & Heat Stress Preparedness",
      description:
        "Structuring confidential internal OSH grievance channels aligned with UN Effectiveness Criteria (legitimate, accessible, predictable, equitable, transparent, rights-compatible) alongside emerging thermal/heat-stress risk controls.",
    },
  ],
  independenceNote:
    "Independence Notice: SBS Globals is an independent technical consultancy and capacity-building firm. We prepare facilities, engineer remediation plans, and train internal teams to comply with International Accord and Pakistan Accord standards. Official inspections, CAP designations, and factory status publications remain the sole authority of the International Accord / Health and Safety Accord Pvt. Ltd.",
} as const;

export const ESG_ADVISORY_DATA = {
  badge: "FLAGSHIP CONSULTANCY PRACTICE · 02",
  title: "Social Compliance, HRDD & ESG Advisory",
  subtitle:
    "Structured pre-audit readiness, Human Rights Due Diligence (HRDD), ESG/GRI sustainability strategy, and Fire, Electrical & Building Safety (FEBS) consultancy aligned with global buyer benchmarks.",
  contextStats: [
    { value: "5 Domains", label: "HRDD · ESG · FEBS · Training · Sourcing" },
    { value: "APSCA", label: "CSCA Audit-Ready Documentation" },
    { value: "GRI", label: "Sustainability & ESG Alignment" },
    { value: "Regional", label: "Pakistan · South Asia · Middle East" },
  ],
  overview:
    "Global apparel, home-textile, and industrial buyers enforce rigorous ethical, human rights, environmental, and life-safety compliance expectations across their supply chains, verified through APSCA-registered Certified Social Compliance Auditors (CSCA) and life-safety engineers. SBS Globals delivers dedicated independent consultancy to help exporters, mills, and corporate value chains close compliance gaps across all five social, ESG, and life-safety pillars before third-party verification.",
  pillars: [
    {
      code: "ESG-01",
      title: "Human Rights Due Diligence (HRDD) Consultancy",
      summary:
        "Establishing verifiable social compliance management systems that safeguard worker rights, fair compensation, and ethical recruitment across tier-1 and upstream suppliers.",
      deliverables: [
        "Labor rights & working conditions gap assessments mapped to ILO conventions and national law",
        "Working hours, overtime transparency, wage/payroll reconciliation, and social security audits",
        "Zero child labor, forced labor, and harassment prevention policies with confidential grievance tracks",
        "Mock APSCA CSCA pre-audit interviews and management system readiness dossiers",
      ],
    },
    {
      code: "ESG-02",
      title: "Sustainability & GRI ESG Solutions",
      summary:
        "Building measurable environmental governance, carbon reduction pathways, and investor/buyer-ready ESG disclosures aligned with Global Reporting Initiative (GRI) standards.",
      deliverables: [
        "Baseline environmental impact evaluation covering water, effluent, energy, waste, and emissions",
        "Carbon footprint accounting (Scope 1 & 2) and practical decarbonization roadmaps",
        "GRI-aligned sustainability reporting structures and Sustainable Development Goals (SDG) mapping",
        "Chemical management, ZDHC readiness, and resource-efficiency KPI dashboards",
      ],
    },
    {
      code: "ESG-03",
      title: "Fire, Electrical & Building Safety (FEBS)",
      summary:
        "Comprehensive life-safety infrastructure consultancy aligned with international codes including Accord, Alliance, LABS, and global brand structural safety protocols.",
      deliverables: [
        "Pre-assessment audits of structural stability, fire compartmentation, and electrical distribution",
        "Emergency evacuation route design, assembly point verification, and firefighting equipment audits",
        "Code-compliance mapping against local building regulations and international life-safety standards",
        "Engineering remediation oversight and pre-verification sign-off checklists",
      ],
    },
    {
      code: "ESG-04",
      title: "Training & Remediation Capacity Building",
      summary:
        "Moving beyond one-off audit checklists by equipping plant directors, HR teams, EHS officers, and supervisors with root-cause remediation capabilities.",
      deliverables: [
        "Structured Corrective Action Plan (CAP) root-cause analysis and preventive control design",
        "Customized in-plant workshops on Building, Fire & Electrical Safety and Social Compliance",
        "Supervisor and middle-management leadership coaching for sustainable compliance culture",
        "Post-remediation verification audits prior to official third-party follow-up visits",
      ],
    },
    {
      code: "ESG-05",
      title: "Ethical Product Development & Responsible Sourcing",
      summary:
        "Aligning textile and apparel sourcing networks with ethical manufacturing, material traceability, and global certification criteria across five core textile verticals.",
      deliverables: [
        "Supplier compliance vetting across Fashion & Apparel, Home Textiles, Technical Textiles, and Sportswear",
        "Readiness consulting for GOTS, OEKO-TEX, BCI, and recycled/low-impact material chains",
        "End-to-end supply chain bottleneck diagnostics, lead-time discipline, and QA controls",
        "Responsible vendor scorecards integrating quality, cost efficiency, and ESG accountability",
      ],
    },
  ] as StandardPillar[],
  independenceNote:
    "Independence Notice: SBS Globals operates as an independent advisory, training, and remediation consultancy preparing organizations for global buyer, GRI, and APSCA-aligned assessments. Accredited third-party verification audits are conducted independently by external audit bodies.",
} as const;

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "international-accord",
    code: "STD-01",
    category: "Flagship Compliance",
    title: "International Accord & Pakistan Accord Consultancy",
    tagline: "Fire, electrical, structural, and boiler safety readiness + CAP closure.",
    description:
      "Technical pre-inspection audits, Single Line Diagrams, structural load plans, boiler compliance documentation, and 8-module Safety Committee readiness for garment and textile facilities.",
    deliverables: [
      "Pre-inspection 4-pillar engineering gap audit",
      "CAP remediation engineering & contractor oversight",
      "Safety Committee & AEM readiness facilitation",
    ],
    href: "/international-accord/",
  },
  {
    id: "social-esg",
    code: "STD-02",
    category: "Flagship Compliance",
    title: "Social Compliance, HRDD & ESG Advisory",
    tagline: "HRDD, GRI Sustainability, FEBS, Training & Ethical Sourcing readiness.",
    description:
      "End-to-end consultancy preparing factories and exporters for global buyer social, environmental, and life-safety audits across Human Rights Due Diligence, GRI ESG reporting, and APSCA expectations.",
    deliverables: [
      "HRDD & APSCA CSCA mock social compliance audits",
      "GRI sustainability & carbon roadmap consulting",
      "FEBS infrastructure & ethical sourcing alignment",
    ],
    href: "/social-esg/",
  },
  {
    id: "iso-qehs",
    code: "ISO-01",
    category: "Management Systems",
    title: "ISO 9001, 14001 & 45001 Integrated Systems",
    tagline: "Quality, Environmental & Occupational Health and Safety management.",
    description:
      "Full lifecycle design, documentation, implementation, and internal auditing of Integrated Management Systems (IMS) tailored to manufacturing, textile, chemical, and service enterprises.",
    deliverables: [
      "Gap analysis & customized IMS documentation",
      "Process mapping, risk registers & legal compliance tracking",
      "Internal audit execution & certification audit accompaniment",
    ],
    href: "/services/#iso-systems",
  },
  {
    id: "iso-specialized",
    code: "ISO-02",
    category: "Management Systems",
    title: "ISO 50001, 27001, 22301, 13485 & Food Safety",
    tagline: "Energy, Information Security, Business Continuity, Medical & GFSI/ISO 22000.",
    description:
      "Specialized sectoral consultancy covering Energy Management (ISO 50001), Information Security (ISO 27001), Business Continuity (ISO 22301), Medical Devices (ISO 13485), Food Safety (ISO 22000 / HACCP / GFSI), and FSC Chain of Custody.",
    deliverables: [
      "Sector-specific technical controls & SOP architecture",
      "Energy baseline / ISMS Statement of Applicability / HACCP plans",
      "Pre-certification readiness review & management review support",
    ],
    href: "/services/#specialized-standards",
  },
  {
    id: "supply-chain-monitoring",
    code: "MON-01",
    category: "Supply Chain & EHS",
    title: "Supply Chain Monitoring & Ethical Auditing",
    tagline: "Second-party vendor evaluations for global brands and regional buyers.",
    description:
      "Independent monitoring and auditing division evaluating supplier networks for ethical conduct, social accountability, chemical/EHS controls, and environmental stewardship across Pakistan and KSA.",
    deliverables: [
      "On-site second-party social & environmental supplier audits",
      "Chemical, Energy & EHS operational risk assessments",
      "Vendor compliance scorecards & corrective follow-up",
    ],
    href: "/services/#monitoring-auditing",
  },
  {
    id: "training-capacity",
    code: "TRN-01",
    category: "Training & Capacity",
    title: "Training & Capacity Building Academy",
    tagline: "Lead Auditor, Internal Auditor, EHS & dialogue-based action learning.",
    description:
      "Structured corporate training programs spanning ISO Lead & Internal Auditor preparation, fire/electrical safety, GRI sustainability, and dialogue-based workplace productivity workshops.",
    deliverables: [
      "Lead Auditor & Internal Auditor competency tracks",
      "Accord Safety Committee & EHS technical workshops",
      "Customized on-site action learning for factory floor teams",
    ],
    href: "/training/",
  },
];

export const ISO_MATRIX = [
  {
    code: "ISO 9001:2015",
    name: "Quality Management Systems",
    sector: "Manufacturing, Textiles, Services",
    scope: "Process discipline, defect reduction, customer satisfaction, continual improvement.",
  },
  {
    code: "ISO 14001:2015",
    name: "Environmental Management Systems",
    sector: "Industrial, Chemical, Textile Wet Processing",
    scope: "Effluent control, waste minimization, legal environmental compliance, lifecycle thinking.",
  },
  {
    code: "ISO 45001:2018",
    name: "Occupational Health & Safety",
    sector: "Factories, Construction, Logistics",
    scope: "Hazard identification, HIRA frameworks, worker consultation, zero-incident safety systems.",
  },
  {
    code: "ISO 50001:2018",
    name: "Energy Management Systems",
    sector: "Spinning, Weaving, Heavy Industry, GCC Facilities",
    scope: "Energy baselines, EnPIs, boiler/compressor optimization, carbon & utility cost reduction.",
  },
  {
    code: "ISO/IEC 27001:2022",
    name: "Information Security Management",
    sector: "Enterprise, FinTech, BPO, KSA Corporate",
    scope: "Annex A controls, risk treatment, data governance, cyber-resilience readiness.",
  },
  {
    code: "ISO 22301:2019",
    name: "Business Continuity Management",
    sector: "Export Supply Chains, Critical Infrastructure",
    scope: "Business Impact Analysis (BIA), disaster recovery drills, operational resilience.",
  },
  {
    code: "ISO 22000 / GFSI",
    name: "Food Safety Management & HACCP",
    sector: "Food Processing, Packaging, Agro-Exports",
    scope: "Prerequisite programs, CCP monitoring, traceability, BRCGS/FSSC readiness.",
  },
  {
    code: "ISO 13485 & FSC",
    name: "Medical Devices & Forest Stewardship",
    sector: "Surgical Instruments (Sialkot/Punjab), Paper & Packaging",
    scope: "Regulatory technical files, cleanroom controls, FSC Chain-of-Custody traceability.",
  },
] as const;

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    code: "TR-ACC-01",
    level: "Technical Safety",
    duration: "2–4 Days (Modular)",
    title: "International Accord & Pakistan Accord Safety Committee Program",
    focus: "Structured around the Accord's 8-module workplace safety curriculum and All Employee Meeting (AEM) methodology.",
    outcomes: [
      "Conduct structured factory floor hazard walk-throughs across fire, electrical, and machine zones",
      "Operate joint management-worker Safety Committees and quarterly review logs",
      "Facilitate All Employee Meetings (AEMs) and manage confidential OSH safety complaints",
    ],
  },
  {
    code: "TR-ESG-02",
    level: "Executive & ESG",
    duration: "2 Days",
    title: "Social Compliance Readiness: HRDD, APSCA & GRI Sustainability Workshop",
    focus: "Equips compliance leads, HR directors, and sustainability managers for global buyer social and ESG audits.",
    outcomes: [
      "Design Human Rights Due Diligence risk registers and payroll/working-hour transparency controls",
      "Prepare GRI-aligned ESG data collection sheets and Scope 1 & 2 carbon inventories",
      "Close recurring social compliance non-conformities through systemic root-cause remediation",
    ],
  },
  {
    code: "TR-ENG-03",
    level: "Technical Safety",
    duration: "2 Days",
    title: "Fire, Electrical, Structural & Boiler Safety (FEBS) Engineering Clinic",
    focus: "Hands-on technical capacity building for plant maintenance engineers, electricians, and EHS officers.",
    outcomes: [
      "Interpret and maintain Single Line Diagrams (SLDs), thermography logs, and LOTO isolation",
      "Inspect fire doors, hydrant pressure, alarm panels, and emergency egress compliance",
      "Maintain structural Load Management Plans (LMPs) and boiler pressure instrumentation records",
    ],
  },
  {
    code: "TR-ISO-04",
    level: "Lead Auditor",
    duration: "5 Days",
    title: "ISO 9001, 14001 & 45001 Lead Auditor Preparation",
    focus: "Intensive competency development for auditing Quality, Environmental, and OH&S management systems.",
    outcomes: [
      "Plan, execute, and report first-, second-, and third-party audits per ISO 19011 guidelines",
      "Draft objective non-conformity statements and evaluate corrective action effectiveness",
      "Lead audit teams through opening, evidence verification, and closing meetings",
    ],
  },
  {
    code: "TR-ISO-05",
    level: "Internal Auditor",
    duration: "2 Days",
    title: "Integrated Management Systems (IMS) Internal Auditor",
    focus: "Practical internal auditing for cross-functional plant teams operating multiple ISO standards simultaneously.",
    outcomes: [
      "Build risk-based annual internal audit schedules covering QMS, EMS, and OHSMS clauses",
      "Conduct process-based floor interviews and document control verifications",
      "Drive management review inputs that translate audit findings into measurable plant improvements",
    ],
  },
  {
    code: "TR-DAL-06",
    level: "Executive & ESG",
    duration: "1–2 Days",
    title: "Dialogue-Based Action Learning for Productivity & Business Continuity",
    focus: "SBS Globals' signature participative workshop uniting supervisors and workers on quality and continuity.",
    outcomes: [
      "Bridge communication gaps between factory management and production floor teams",
      "Reduce rework, safety near-misses, and absenteeism through structured shop-floor dialogue",
      "Embed continuous improvement habits that sustain compliance long after external audits",
    ],
  },
];

export const SCOPE_PROFILES: ScopeProfile[] = [
  {
    id: "accord",
    label: "International Accord / Pakistan Accord",
    badge: "TEXTILE & GARMENT SAFETY",
    timelineWeeks: "8 – 16 Weeks",
    focusSummary:
      "Full 4-pillar technical gap assessment (Fire, Electrical, Structural, Boiler), CAP remediation engineering, SLD & Load Management Plans, plus Safety Committee & AEM readiness.",
    phases: [
      "Week 1–2: On-site 4-pillar pre-inspection diagnostic & CAP priority matrix",
      "Week 3–8: SLD drafting, electrical hotspot closure, egress/fire door & boiler remediation",
      "Week 9–12: Structural DEA/LMP verification & Safety Committee 8-module training prep",
      "Week 13–16: Mock inspection, evidence dossier sign-off & Accord follow-up readiness",
    ],
    deliverables: [
      "4-Pillar Engineering Gap Report",
      "Single Line Diagram (SLD) & Load Management Plan",
      "CAP Remediation Tracker & Photo Verification Pack",
      "Safety Committee & Complaints Mechanism SOPs",
    ],
    recommendedRoute: "/international-accord/",
  },
  {
    id: "social-esg",
    label: "Social Compliance, HRDD & GRI ESG",
    badge: "HRDD · ESG · FEBS",
    timelineWeeks: "6 – 12 Weeks",
    focusSummary:
      "Comprehensive pre-audit consultancy covering Human Rights Due Diligence (HRDD), GRI Sustainability, Fire/Electrical/Building Safety (FEBS), and APSCA social compliance verification.",
    phases: [
      "Week 1–2: HRDD, payroll/hours, and FEBS baseline gap assessment",
      "Week 3–6: Policy alignment, grievance mechanism setup & GRI ESG baseline metrics",
      "Week 7–9: FEBS life-safety hazard closure & management/HR remediation training",
      "Week 10–12: Full APSCA-aligned mock audit & closure verification report",
    ],
    deliverables: [
      "HRDD & Labor Rights Compliance Dossier",
      "GRI Sustainability & Carbon Baseline Framework",
      "FEBS Safety Closure Report",
      "APSCA CSCA Mock Audit Findings & Remediation Pack",
    ],
    recommendedRoute: "/social-esg/",
  },
  {
    id: "combined",
    label: "Export Readiness Pack (Accord + Social & ESG)",
    badge: "DUAL-STANDARD INTEGRATED",
    timelineWeeks: "12 – 20 Weeks",
    focusSummary:
      "Unified consultancy program synchronizing International Accord engineering safety with HRDD & GRI ESG requirements — eliminating duplicate contractor spend and audit fatigue.",
    phases: [
      "Week 1–3: Unified Fire/Electrical/Structural/Boiler + HRDD/ESG master baseline",
      "Week 4–10: Integrated life-safety engineering remediation & chemical/environmental controls",
      "Week 11–15: Joint Safety Committee, HRDD governance & ethical sourcing documentation",
      "Week 16–20: Dual mock audits (Accord Engineering + APSCA Social/ESG) & sign-off",
    ],
    deliverables: [
      "Unified CAP & Compliance Roadmap",
      "Accord 4-Pillar Technical Engineering Dossier",
      "HRDD & GRI ESG Readiness Pack",
      "Executive Buyer Compliance Presentation Kit",
    ],
    recommendedRoute: "/contact/",
  },
  {
    id: "iso",
    label: "ISO Management Systems (9001 / 14001 / 45001 / 50001)",
    badge: "MANAGEMENT SYSTEMS",
    timelineWeeks: "8 – 14 Weeks",
    focusSummary:
      "Tailored design, documentation, staff training, and internal auditing of single or Integrated Management Systems for industrial and enterprise operations in Pakistan and KSA.",
    phases: [
      "Week 1–2: Organizational context, process mapping & clause-by-clause gap audit",
      "Week 3–6: Lean SOPs, risk/aspect registers & legal compliance matrix development",
      "Week 7–10: Implementation rollout, Internal Auditor training & operational records",
      "Week 11–14: Full Internal Audit, Management Review & Stage 1/2 certification readiness",
    ],
    deliverables: [
      "Customized IMS / ISO Manual & Lean SOP Suite",
      "Legal Register & Risk/Opportunity Matrix",
      "Internal Audit & Management Review Reports",
      "Certification Audit Readiness Sign-Off",
    ],
    recommendedRoute: "/services/",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Does SBS Globals provide International Accord and Pakistan Accord consultancy services?",
    answer:
      "Yes. SBS Globals provides dedicated, independent consultancy services for garment and textile facilities seeking compliance with the International Accord and Pakistan Accord. Our engineers conduct pre-inspection assessments across Fire, Electrical, Structural, and Boiler safety, manage Corrective Action Plan (CAP) remediation, prepare Single Line Diagrams and Load Management Plans, and train Safety Committees ahead of official Accord inspections.",
  },
  {
    question: "What does SBS Globals cover under Social Compliance, HRDD & ESG advisory?",
    answer:
      "Our Social & ESG practice spans five core compliance domains: Human Rights Due Diligence (HRDD), Sustainability & GRI ESG Solutions, Fire, Electrical & Building Safety (FEBS), Training & Remediation, and Ethical Product Development & Responsible Sourcing. We prepare your documentation, plant infrastructure, and management teams to pass APSCA-registered social and safety assessments smoothly.",
  },
  {
    question: "Is SBS Globals affiliated with the International Accord or third-party certification bodies?",
    answer:
      "No — and that independence is deliberate and essential. SBS Globals operates strictly as an independent technical consultancy, training, and advisory firm. Official inspections, CAP designations, and accredited third-party certification audits are performed solely by the International Accord / Health and Safety Accord Pvt. Ltd. and external certification bodies respectively. Our role is to represent and prepare your facility to meet their standards with zero conflict of interest.",
  },
  {
    question: "Which regions does SBS Globals operate in?",
    answer:
      "SBS Globals serves clients from our Head Office in Faisalabad, Pakistan (supporting textile, garment, chemical, surgical, and industrial hubs across Faisalabad, Lahore, Sialkot, Multan, and Karachi) and our Regional Office in Riyadh, Kingdom of Saudi Arabia (serving enterprise, energy, industrial, and GCC compliance clients).",
  },
  {
    question: "Can SBS Globals combine International Accord, HRDD/ESG, and ISO 45001/14001 into one roadmap?",
    answer:
      "Yes. Many global buyers simultaneously require Pakistan Accord engineering remediation, HRDD/ESG social compliance readiness, and ISO 14001/45001 certification. We map overlapping requirements into a single consolidated Corrective Action Plan so your facility resolves hazards once rather than repeating fragmented remediation work.",
  },
] as const;
