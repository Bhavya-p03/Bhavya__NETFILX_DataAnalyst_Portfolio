export type ProfileId = 'bhavya' | 'recruiter' | 'hiring_manager' | 'story';

export type SectionId =
  | 'full-story'
  | 'certifications'
  | 'skills'
  | 'projects'
  | 'about'
  | 'journey'
  | 'top-picks';

export interface ProfileOption {
  id: ProfileId;
  name: string;
  subtitle: string;
  badgeText: string;
  focusDescription: string;
  sectionOrder: SectionId[];
}

export interface EpisodeCardItem {
  episode: string;
  title: string;
  subtitle: string;
  targetId: SectionId;
  progress: number;
  gradient: string;
  durationTag: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  highlight: string;
  badge: string;
  gradient: string;
  borderGlow: string;
}

export interface AwardItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metricTag: string;
}

export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillGenre {
  id: string;
  name: string;
  code: string;
  description: string;
  skills: SkillItem[];
}

export interface ProjectOriginal {
  id: string;
  episode: string;
  title: string;
  subtitle: string;
  stack: string[];
  summary: string;
  impact: string;
  gradient: string;
  accentColor: string;
  githubUrl: string;
  bullets: string[];
  keyDeliverables: string[];
}

export interface JourneyEpisode {
  epCode: string;
  title: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface JourneySeason {
  id: string;
  seasonCode: string;
  title: string;
  years: string;
  theme: string;
  summary: string;
  episodes: JourneyEpisode[];
}

export interface TopPickItem {
  rank: number;
  title: string;
  subtitle: string;
  category: string;
  detail: string;
  targetId: SectionId;
  gradient: string;
}

export const PORTRAIT_SRC = '/assets/aistudio/pic_30a8618f.png';

export const CONTACT_INFO = {
  name: 'Bhavya Polisetty',
  roles: 'Data Analyst · BI Analyst · Power BI Developer',
  roleLineUpper: 'DATA ANALYST • BI ANALYST • POWER BI • SQL SERVER • PYTHON',
  introTagline: 'DATA ANALYST • POWER BI • SQL • PYTHON',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  email: 'bhavyapolisetty123@gmail.com',
  emailHref: 'mailto:bhavyapolisetty123@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/bhavya-polisetty-a9a5a427b/',
  githubUrl: 'https://github.com/Bhavya-p03',
  cgpa: '7.8',
  degree: 'B.Tech – Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
  degreeShort: 'B.Tech CSE (AI & ML)',
  college: "Vignan's Institute of Engineering for Women",
  collegeYears: '2022 – 2026',
  currentRole: 'Software Associate',
  currentCompany: 'Xchange Techs',
  experiencePeriod: 'October 2024 – Present',
  experienceShort: 'Oct 2024 – Present',
  heroSummary:
    'Computer Science (AI & ML) graduate and Software Associate at Xchange Techs with hands-on experience in Power BI reporting, DAX analytical measures, SQL Server data validation, and UiPath workflow automation—focused on turning structured data into accurate, decision-ready business insights.',
  aboutPullQuote:
    'A B.Tech AI & ML graduate (CGPA 7.8) and Software Associate at Xchange Techs turning raw datasets into executive Power BI dashboards, validated SQL pipelines, and reliable automation workflows.',
};

export const PROFILES: ProfileOption[] = [
  {
    id: 'bhavya',
    name: 'Bhavya',
    subtitle: 'The full series, in order',
    badgeText: 'Canonical Order',
    focusDescription: 'Playing all 7 episodes in original screenplay sequence',
    sectionOrder: [
      'full-story',
      'certifications',
      'skills',
      'projects',
      'about',
      'journey',
      'top-picks',
    ],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    subtitle: 'Resume, certifications & skills first',
    badgeText: 'Recruiter Priority',
    focusDescription: 'Prioritizing Resume (CGPA 7.8 & Xchange Techs), 8 Certifications, and Core Skills right after the Hero',
    sectionOrder: [
      'full-story',
      'certifications',
      'skills',
      'top-picks',
      'projects',
      'about',
      'journey',
    ],
  },
  {
    id: 'hiring_manager',
    name: 'Hiring Manager',
    subtitle: 'Projects, Power BI & SQL first',
    badgeText: 'Technical Priority',
    focusDescription: 'Prioritizing 3 B Originals Projects, Power BI / SQL / Python Skill Universe, and Industry Experience first',
    sectionOrder: [
      'projects',
      'skills',
      'full-story',
      'certifications',
      'top-picks',
      'about',
      'journey',
    ],
  },
  {
    id: 'story',
    name: 'Story',
    subtitle: 'About me, journey & leadership first',
    badgeText: 'Narrative Priority',
    focusDescription: 'Prioritizing About Me Spotlight, 4 Seasons of Growth, and Top Leadership Moments first',
    sectionOrder: [
      'about',
      'journey',
      'certifications',
      'projects',
      'full-story',
      'skills',
      'top-picks',
    ],
  },
];

export const EPISODE_CAROUSEL: EpisodeCardItem[] = [
  {
    episode: 'EPISODE 01',
    title: 'THE FULL STORY',
    subtitle: 'Resume & Experience',
    targetId: 'full-story',
    progress: 92,
    gradient: 'from-[#2A080C] via-[#17171C] to-[#121216]',
    durationTag: 'CGPA 7.8 · Xchange Techs',
  },
  {
    episode: 'EPISODE 02',
    title: 'CERTIFICATIONS & HONORS',
    subtitle: '8 Credentials • 3 Awards',
    targetId: 'certifications',
    progress: 88,
    gradient: 'from-[#1F1435] via-[#17171C] to-[#121216]',
    durationTag: 'NPTEL Top 5% · Microsoft',
  },
  {
    episode: 'EPISODE 03',
    title: 'MY SKILL UNIVERSE',
    subtitle: 'BI, SQL, Python, UiPath',
    targetId: 'skills',
    progress: 85,
    gradient: 'from-[#0C262E] via-[#17171C] to-[#121216]',
    durationTag: '6 Genres · 32 Skills',
  },
  {
    episode: 'EPISODE 04',
    title: 'MY PROJECTS',
    subtitle: '3 Data & Automation Originals',
    targetId: 'projects',
    progress: 95,
    gradient: 'from-[#310A12] via-[#17171C] to-[#121216]',
    durationTag: 'Power BI · SQL · UiPath · Python',
  },
  {
    episode: 'EPISODE 05',
    title: 'ABOUT ME',
    subtitle: 'The Analyst Behind the Data',
    targetId: 'about',
    progress: 80,
    gradient: 'from-[#291C0E] via-[#17171C] to-[#121216]',
    durationTag: 'Visakhapatnam · CGPA 7.8',
  },
  {
    episode: 'EPISODE 06',
    title: 'MY JOURNEY',
    subtitle: '4 Seasons of Growth',
    targetId: 'journey',
    progress: 90,
    gradient: 'from-[#10261E] via-[#17171C] to-[#121216]',
    durationTag: '2022 – 2026 Timeline',
  },
  {
    episode: 'EPISODE 07',
    title: 'TOP PICKS',
    subtitle: 'Recruiter Highlights',
    targetId: 'top-picks',
    progress: 100,
    gradient: 'from-[#2E0B16] via-[#17171C] to-[#121216]',
    durationTag: 'Top 5 Must-Watch Proof Points',
  },
];

export const EXPERIENCE_BULLETS: string[] = [
  'Support the maintenance and continuous improvement of Power BI dashboards, resolving report presentation issues, refining KPI visualizations, and reviewing dashboard outputs for accuracy and consistency to aid business reporting and data-driven decision-making.',
  'Write and modify SQL queries using joins, filtering, and aggregate functions to retrieve and compare information across relational databases, supporting data validation and identifying inconsistencies across datasets.',
  'Build and test workflow automation using UiPath Studio and REFramework to automate repetitive data-handling and transaction-processing activities, implementing business-rule validation for incomplete, duplicate, and invalid records.',
  'Review execution logs, exception reports, and processing summaries to test workflow execution, support troubleshooting, and maintain reliable day-to-day automation operations.',
  'Organize structured datasets, review records, and validate reporting inputs in Microsoft Excel to maintain data quality and support accurate, consistent business reporting.',
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-dbms',
    title: 'NPTEL — Data Mining & DBMS',
    issuer: 'NPTEL (IIT / Ministry of Education)',
    highlight: 'Elite · Top 5% of 10,000+ learners',
    badge: 'TOP 5% ELITE',
    gradient: 'from-[#2E1065] via-[#1E1B4B] to-[#141418]',
    borderGlow: 'hover:border-violet-400/60 hover:shadow-[0_12px_35px_-10px_rgba(139,92,246,0.45)]',
  },
  {
    id: 'ms-linkedin-ba',
    title: 'Business Analysis',
    issuer: 'Microsoft & LinkedIn Learning',
    highlight: 'Enterprise requirements, KPI framing & stakeholder reporting',
    badge: 'MICROSOFT & LINKEDIN',
    gradient: 'from-[#451A03] via-[#27170A] to-[#141418]',
    borderGlow: 'hover:border-amber-400/60 hover:shadow-[0_12px_35px_-10px_rgba(245,158,11,0.4)]',
  },
  {
    id: 'gdg-aiml',
    title: 'GDG — AI/ML Applications',
    issuer: 'Google Developer Groups (GDG)',
    highlight: 'State-level recognition among 200+ participants; project work adopted in two hackathon prototypes',
    badge: 'STATE-LEVEL RECOGNITION',
    gradient: 'from-[#0F3338] via-[#112229] to-[#141418]',
    borderGlow: 'hover:border-teal-400/60 hover:shadow-[0_12px_35px_-10px_rgba(45,212,191,0.4)]',
  },
  {
    id: 'talentio-fullstack',
    title: 'Full-Stack System Design',
    issuer: 'Talentio Tech Training',
    highlight: '95% completion score across architecture & data workflows',
    badge: '95% SCORE',
    gradient: 'from-[#4C0519] via-[#2B0914] to-[#141418]',
    borderGlow: 'hover:border-rose-400/60 hover:shadow-[0_12px_35px_-10px_rgba(244,63,94,0.45)]',
  },
  {
    id: 'aws-forage',
    title: 'AWS Solutions Architecture',
    issuer: 'Forage Job Simulation',
    highlight: 'Scalable cloud architecture & infrastructure design simulation',
    badge: 'AWS FORAGE',
    gradient: 'from-[#063B2B] via-[#0A241E] to-[#141418]',
    borderGlow: 'hover:border-emerald-400/60 hover:shadow-[0_12px_35px_-10px_rgba(16,185,129,0.4)]',
  },
  {
    id: 'genai-study-jams',
    title: 'Gen AI Study Jams',
    issuer: 'GDG on Campus',
    highlight: 'Applied generative AI workflows, cloud labs & model fundamentals',
    badge: 'GDG ON CAMPUS',
    gradient: 'from-[#172554] via-[#111A3A] to-[#141418]',
    borderGlow: 'hover:border-blue-400/60 hover:shadow-[0_12px_35px_-10px_rgba(59,130,246,0.45)]',
  },
  {
    id: 'flipkart-gwc',
    title: 'Girls Wanna Code 6.0',
    issuer: 'Flipkart Challenge',
    highlight: 'National problem-solving, data structures & algorithmic challenge',
    badge: 'FLIPKART 6.0',
    gradient: 'from-[#3B0764] via-[#270A33] to-[#141418]',
    borderGlow: 'hover:border-fuchsia-400/60 hover:shadow-[0_12px_35px_-10px_rgba(217,70,239,0.4)]',
  },
  {
    id: 'sawit-ai',
    title: 'SAWIT.AI Learnathon',
    issuer: 'GUVI · AICTE · HCLTech',
    highlight: 'South Asia Women in Tech AI foundations & applied learning track',
    badge: 'GUVI · AICTE · HCLTECH',
    gradient: 'from-[#3B0D2C] via-[#112438] to-[#141418]',
    borderGlow: 'hover:border-sky-400/60 hover:shadow-[0_12px_35px_-10px_rgba(56,189,248,0.4)]',
  },
];

export const AWARDS_AND_LEADERSHIP: AwardItem[] = [
  {
    id: 'business-implementation-award',
    title: 'Business Implementation Award',
    subtitle: '#1 Revenue Student Venture',
    description:
      'Managed a college student venture reported to have generated the highest revenue among 50+ student businesses over two years.',
    metricTag: 'TOP 1 OF 50+ VENTURES',
  },
  {
    id: 'hackathon-finalist',
    title: 'Hackathon Finalist',
    subtitle: '2x Top-Five Team Finishes',
    description:
      'Participated in 5+ coding hackathons, achieving two top-five finishes in team-based events.',
    metricTag: '5+ HACKATHONS · 2 TOP-5',
  },
  {
    id: 'gdg-member',
    title: 'GDG Member',
    subtitle: 'Technical Workshops & AI/ML Case Studies',
    description:
      'Contributed to 4+ technical workshops and hackathons, applying AI/ML methods to real-world case studies.',
    metricTag: '4+ WORKSHOPS & CASE STUDIES',
  },
];

export const SKILL_GENRES: SkillGenre[] = [
  {
    id: 'bi-reporting',
    name: 'BI & Reporting',
    code: 'GENRE 01',
    description:
      'Designing interactive business intelligence dashboards, analytical DAX measures, and executive KPI visualizations.',
    skills: [
      {
        name: 'Power BI',
        context: 'Dashboard maintenance, presentation refinement, multi-region retail & operational views',
      },
      {
        name: 'DAX',
        context: 'Analytical measures, YoY/MoM sales trends, margin calculations, and dynamic KPI metrics',
      },
      {
        name: 'Interactive Dashboards',
        context: 'Drill-through layouts, slicers, category comparisons, and regional performance views',
      },
      {
        name: 'Data Visualization',
        context: 'Converting complex multi-table datasets into clear visual narratives for decision-makers',
      },
      {
        name: 'KPI Reporting',
        context: 'Refining executive KPI cards and validating metric consistency across reporting outputs',
      },
      {
        name: 'Business Reporting',
        context: 'Replacing manual spreadsheet tracking with consolidated, decision-ready reporting suites',
      },
    ],
  },
  {
    id: 'databases-sql',
    name: 'Databases & SQL',
    code: 'GENRE 02',
    description:
      'Querying relational databases, cross-dataset validation, and reconciling reporting inputs with SQL Server.',
    skills: [
      {
        name: 'SQL Server',
        context: 'Relational querying, reporting input validation, and structured data reconciliation',
      },
      {
        name: 'SQL Queries (Joins, Filtering, Aggregations)',
        context: 'Writing and modifying multi-table joins, WHERE/HAVING filters, and aggregate comparisons',
      },
      {
        name: 'Relational Databases',
        context: 'Schema navigation, cross-table integrity checks, and structured record management',
      },
      {
        name: 'Data Validation',
        context: 'Identifying inconsistencies, duplicates, and missing values across relational datasets',
      },
      {
        name: 'DBMS Concepts',
        context: 'NPTEL Elite Top 5% credential in Data Mining & Database Management Systems',
      },
    ],
  },
  {
    id: 'data-analysis-python',
    name: 'Data Analysis & Python',
    code: 'GENRE 03',
    description:
      'Programmatic data preparation, exploratory data analysis, trend discovery, and statistical hypothesis testing.',
    skills: [
      {
        name: 'Python',
        context: 'Data cleaning scripts, statistical A/B testing pipelines, and analytical data workflows',
      },
      {
        name: 'Pandas',
        context: 'Multi-region dataset wrangling, transformation, missing-value handling, and aggregation',
      },
      {
        name: 'Data Cleaning',
        context: 'Standardizing raw records, removing anomalies, and preparing validated reporting tables',
      },
      {
        name: 'Exploratory Data Analysis (EDA)',
        context: 'Uncovering profitability drivers, category distribution shifts, and conversion patterns',
      },
      {
        name: 'Trend Analysis',
        context: 'Evaluating longitudinal revenue performance, margin shifts, and discounting effects',
      },
    ],
  },
  {
    id: 'workflow-automation',
    name: 'Workflow Automation',
    code: 'GENRE 04',
    description:
      'Building resilient RPA transaction pipelines with automated business-rule validation and audit traceability.',
    skills: [
      {
        name: 'UiPath Studio',
        context: 'Developing end-to-end automated workflows for repetitive data-handling operations',
      },
      {
        name: 'REFramework',
        context: 'State-machine transaction processing with robust retry, logging, and exception architecture',
      },
      {
        name: 'Workflow Automation',
        context: 'Streamlining high-volume record ingestion, verification, and operational reporting',
      },
      {
        name: 'Transaction Processing',
        context: 'Queue-based and tabular record processing with structured execution summaries',
      },
      {
        name: 'Business-Rule Validation',
        context: 'Automated early detection of incomplete, duplicate, and invalid transaction records',
      },
      {
        name: 'Exception Handling',
        context: 'Reviewing execution logs and exception reports for reliable day-to-day operations',
      },
    ],
  },
  {
    id: 'programming-web',
    name: 'Programming & Web',
    code: 'GENRE 05',
    description:
      'Core programming languages for automation expressions, algorithmic logic, and clean web markup.',
    skills: [
      {
        name: 'VB.NET',
        context: 'Custom expressions, data manipulation, and rule evaluation inside UiPath workflows',
      },
      {
        name: 'C',
        context: 'Foundational procedural programming, memory concepts, and structured problem solving',
      },
      {
        name: 'HTML5',
        context: 'Semantic document structure and web interface fundamentals',
      },
      {
        name: 'CSS',
        context: 'Responsive layout styling and presentation layer design',
      },
    ],
  },
  {
    id: 'tools-core-cs',
    name: 'Tools & Core CS',
    code: 'GENRE 06',
    description:
      'Daily analytics tooling paired with B.Tech Computer Science (AI & ML) engineering foundations.',
    skills: [
      {
        name: 'Microsoft Excel',
        context: 'Organizing structured datasets, reviewing records, and validating reporting inputs',
      },
      {
        name: 'VS Code',
        context: 'Primary development environment for Python analysis scripts and SQL query authoring',
      },
      {
        name: 'Git (Basic)',
        context: 'Version control, repository management, and project publishing on GitHub',
      },
      {
        name: 'Data Structures & Algorithms',
        context: 'Algorithmic problem solving applied across 5+ hackathons and Flipkart GWC 6.0',
      },
      {
        name: 'Object-Oriented Programming',
        context: 'Modular software design principles and reusable component architecture',
      },
      {
        name: 'Software Engineering & AI/ML Concepts',
        context: 'B.Tech CSE (AI & ML) curriculum (CGPA 7.8) and GDG state-recognized AI/ML case studies',
      },
    ],
  },
];

export const ORIGINALS_PROJECTS: ProjectOriginal[] = [
  {
    id: 'retail-revenue-intelligence',
    episode: 'EP 01',
    title: 'Retail Revenue Intelligence & Profitability Analysis',
    subtitle: 'End-to-End Python, SQL Server & Power BI Decision Suite',
    stack: ['Python', 'Pandas', 'SQL Server', 'Power BI', 'DAX', 'Excel'],
    summary:
      'Cleaned multi-region retail datasets in Python/Pandas, wrote SQL Server join, filtering, and aggregation queries to validate reporting inputs, and built interactive Power BI dashboards with DAX analytical measures, KPI cards, sales trends, profitability metrics, category comparisons, and regional performance views.',
    impact:
      'Replaces manual spreadsheet tracking with one consolidated dashboard for sales, margin shifts, discounting, pricing, and inventory planning decisions.',
    gradient: 'from-[#450A0A] via-[#1C1215] to-[#141418]',
    accentColor: '#E50914',
    githubUrl: 'https://github.com/Bhavya-p03',
    bullets: [
      'Cleaned and standardized multi-region retail datasets using Python and Pandas to resolve missing fields, format discrepancies, and duplicate records prior to reporting.',
      'Wrote SQL Server queries utilizing multi-table joins, filtering predicates, and aggregate functions to cross-check and validate reporting inputs against source records.',
      'Engineered interactive Power BI dashboards featuring custom DAX analytical measures, executive KPI cards, longitudinal sales trends, profitability metrics, category comparisons, and regional performance views.',
      'Replaced fragmented manual Excel tracking with a single consolidated BI view supporting pricing, discounting, margin analysis, and inventory planning decisions.',
    ],
    keyDeliverables: [
      'Python / Pandas Data Cleaning Pipeline',
      'SQL Server Reconciliation & Validation Queries',
      'DAX Profitability & Margin Measures',
      'Multi-Region Executive Power BI Dashboard',
    ],
  },
  {
    id: 'sales-transaction-automation',
    episode: 'EP 02',
    title: 'Sales Transaction Processing & Exception Handling Automation',
    subtitle: 'Resilient UiPath Studio & REFramework Validation Pipeline',
    stack: ['UiPath Studio', 'REFramework', 'Excel', 'SQL', 'VB.NET'],
    summary:
      'Developed and tested structured transaction-processing workflows enforcing automated business-rule validation to flag incomplete, duplicate, and invalid records early, complete with exception handling, execution logs, and processing summaries.',
    impact:
      'Reduces repetitive manual validation, minimizes human error, and delivers full audit traceability for operations teams.',
    gradient: 'from-[#0F2942] via-[#131924] to-[#141418]',
    accentColor: '#38BDF8',
    githubUrl: 'https://github.com/Bhavya-p03',
    bullets: [
      'Architected and tested structured transaction-processing workflows in UiPath Studio built on the Robotic Enterprise Framework (REFramework).',
      'Implemented automated business-rule validation using VB.NET expressions, Excel, and SQL checks to flag incomplete, duplicate, and invalid sales records before downstream processing.',
      'Configured structured Business and System Exception handling pathways with detailed execution logs, exception reports, and run-level processing summaries.',
      'Reduced repetitive manual data checking, minimized human entry errors, and established end-to-end audit traceability for operations teams.',
    ],
    keyDeliverables: [
      'UiPath REFramework State-Machine Workflow',
      'Automated Duplicate & Incomplete Record Gate',
      'Structured Exception Reports & Execution Logs',
      'End-to-End Audit Summary Output',
    ],
  },
  {
    id: 'ab-testing-framework',
    episode: 'EP 03',
    title: 'A/B Testing Framework',
    subtitle: 'Statistical Hypothesis Testing & Conversion Optimization in Python',
    stack: ['Statistical Testing', 'Python'],
    summary:
      'Designed and analyzed a structured A/B test in Python using statistical hypothesis testing to evaluate and optimize website conversions.',
    impact:
      'Delivers data-backed variant comparison for confident conversion optimization.',
    gradient: 'from-[#06382C] via-[#111F1C] to-[#141418]',
    accentColor: '#34D399',
    githubUrl: 'https://github.com/Bhavya-p03',
    bullets: [
      'Designed a structured A/B testing workflow in Python to evaluate control versus treatment website variants and measure conversion lift.',
      'Applied formal statistical hypothesis testing to assess significance, confidence intervals, and p-value thresholds across experiment cohorts.',
      'Validated sample distributions and guardrails to prevent false-positive rollout decisions on conversion rate changes.',
      'Delivered clear, data-backed variant comparisons enabling confident conversion optimization recommendations.',
    ],
    keyDeliverables: [
      'Experiment Cohort & Variant Analysis Script',
      'Statistical Significance & Hypothesis Evaluator',
      'Conversion Rate Lift & Confidence Breakdown',
    ],
  },
];

export const JOURNEY_SEASONS: JourneySeason[] = [
  {
    id: 'season-01',
    seasonCode: 'Season 01',
    title: 'The Foundation',
    years: '2022–2023',
    theme: 'Computer Science & AI/ML Fundamentals',
    summary:
      "Starting B.Tech in CSE (AI & ML) at Vignan's Institute of Engineering for Women; mastering C, Python, OOP, DBMS, and DSA fundamentals.",
    episodes: [
      {
        epCode: 'S01 · EP 01',
        title: 'Entering B.Tech CSE (AI & ML)',
        period: '2022',
        description:
          "Enrolled at Vignan's Institute of Engineering for Women in Computer Science & Engineering (Artificial Intelligence & Machine Learning), building a disciplined academic foundation.",
        highlights: ['B.Tech CSE (AI & ML)', 'Core Mathematics & Logic', 'Structured Programming in C'],
      },
      {
        epCode: 'S01 · EP 02',
        title: 'Mastering Python, DBMS & DSA',
        period: '2022–2023',
        description:
          'Developed hands-on proficiency in Python programming, Object-Oriented Programming (OOP), Relational Database Management Systems (DBMS), and Data Structures & Algorithms (DSA).',
        highlights: ['Python & OOP', 'Relational DBMS', 'Data Structures & Algorithms'],
      },
    ],
  },
  {
    id: 'season-02',
    seasonCode: 'Season 02',
    title: 'Building & Leading',
    years: '2023–2024',
    theme: 'Student Venture Leadership, Hackathons & GDG Impact',
    summary:
      'Managing a college student venture to the Business Implementation Award (highest revenue among 50+ student businesses); competing in 5+ hackathons (two top-five finishes) and contributing to 4+ GDG workshops.',
    episodes: [
      {
        epCode: 'S02 · EP 01',
        title: 'Business Implementation Award (#1 of 50+ Ventures)',
        period: '2023–2024',
        description:
          'Managed a college student venture reported to have generated the highest revenue among 50+ student businesses over two years, tracking operations, pricing, and revenue performance.',
        highlights: ['#1 Revenue Among 50+ Student Businesses', '2-Year Venture Operations', 'Business Implementation Award'],
      },
      {
        epCode: 'S02 · EP 02',
        title: 'Hackathon Finalist & GDG Technical Contributor',
        period: '2023–2024',
        description:
          'Competed in 5+ coding hackathons achieving two top-five finishes in team-based events, while contributing to 4+ GDG workshops and earning state-level recognition among 200+ participants in AI/ML Applications.',
        highlights: ['2x Top-Five Hackathon Finishes', '4+ GDG Workshops', 'State-Level AI/ML Recognition (200+ Participants)'],
      },
    ],
  },
  {
    id: 'season-03',
    seasonCode: 'Season 03',
    title: 'Going Pro',
    years: '2024–2025',
    theme: 'Xchange Techs Role, Elite Credentials & Enterprise Automation',
    summary:
      'Joining Xchange Techs as a Software Associate (Oct 2024); earning NPTEL Elite Top 5% in Data Mining & DBMS and Talentio Full-Stack System Design (95%); building UiPath REFramework automation and SQL validation workflows.',
    episodes: [
      {
        epCode: 'S03 · EP 01',
        title: 'Joining Xchange Techs as Software Associate',
        period: 'October 2024',
        description:
          'Began industry role at Xchange Techs supporting Power BI dashboard maintenance, writing SQL Server validation queries (joins, filtering, aggregations), and validating structured reporting inputs in Excel.',
        highlights: ['Xchange Techs (Oct 2024 – Present)', 'Power BI & KPI Refinement', 'SQL Server Data Validation'],
      },
      {
        epCode: 'S03 · EP 02',
        title: 'UiPath REFramework Automation & Elite Credentials',
        period: '2024–2025',
        description:
          'Built and tested UiPath Studio and REFramework workflows enforcing business-rule validation and log troubleshooting, while earning NPTEL Elite Top 5% (of 10,000+ learners) in Data Mining & DBMS and 95% in Talentio Full-Stack System Design.',
        highlights: ['NPTEL Elite Top 5% (10,000+ Learners)', 'Talentio 95% Score', 'UiPath REFramework & Log Troubleshooting'],
      },
    ],
  },
  {
    id: 'season-04',
    seasonCode: 'Season 04',
    title: 'Analytics & BI Impact',
    years: '2025–2026',
    theme: 'Flagship BI Originals, Executive DAX & Graduation',
    summary:
      'Scaling Power BI & DAX executive dashboards, delivering the Retail Revenue Intelligence and A/B Testing originals, completing Microsoft & LinkedIn Business Analysis and AWS Forage simulations, and graduating in 2026 ready for full-time Data Analyst & Power BI roles.',
    episodes: [
      {
        epCode: 'S04 · EP 01',
        title: 'Delivering Flagship BI & Statistical Originals',
        period: '2025–2026',
        description:
          'Shipped the Retail Revenue Intelligence & Profitability Analysis suite (Python, Pandas, SQL Server, Power BI, DAX), the Sales Transaction Processing Automation pipeline, and the Python A/B Testing Framework.',
        highlights: ['Retail Revenue Intelligence Original', 'DAX Analytical Measures', 'Python Statistical A/B Testing'],
      },
      {
        epCode: 'S04 · EP 02',
        title: '2026 Graduation & Full-Time BI Readiness',
        period: '2026',
        description:
          'Completed Microsoft & LinkedIn Business Analysis and AWS Solutions Architecture Forage simulations, graduating with a 7.8 CGPA in B.Tech CSE (AI & ML) ready to drive immediate impact in Data Analyst, BI Analyst, and Power BI Developer roles.',
        highlights: ['B.Tech CSE (AI & ML) · CGPA 7.8', 'Microsoft & LinkedIn Business Analysis', 'Ready for Data Analyst & Power BI Roles'],
      },
    ],
  },
];

export const TOP_FIVE_PICKS: TopPickItem[] = [
  {
    rank: 1,
    title: 'Power BI & DAX',
    subtitle: 'Primary Analytics Stack',
    category: 'BI & REPORTING',
    detail: 'Interactive executive dashboards, KPI visualizations, and analytical DAX measures.',
    targetId: 'skills',
    gradient: 'from-[#450A0A] via-[#1C1417] to-[#141418]',
  },
  {
    rank: 2,
    title: 'Retail Revenue Intelligence',
    subtitle: 'Flagship BI Original',
    category: 'B ORIGINAL · EP 01',
    detail: 'Python/Pandas cleaning, SQL Server validation, and consolidated Power BI margin views.',
    targetId: 'projects',
    gradient: 'from-[#3B0764] via-[#1B1426] to-[#141418]',
  },
  {
    rank: 3,
    title: 'NPTEL Top 5% Elite',
    subtitle: 'Data Mining & DBMS',
    category: 'VERIFIED CREDENTIAL',
    detail: 'Ranked in the top 5% among 10,000+ learners nationwide in Data Mining & DBMS.',
    targetId: 'certifications',
    gradient: 'from-[#0F3338] via-[#131E22] to-[#141418]',
  },
  {
    rank: 4,
    title: 'Xchange Techs',
    subtitle: 'Software Associate (Oct 2024–Present)',
    category: 'INDUSTRY EXPERIENCE',
    detail: 'Hands-on Power BI reporting, SQL Server data validation, and UiPath REFramework automation.',
    targetId: 'full-story',
    gradient: 'from-[#172554] via-[#131829] to-[#141418]',
  },
  {
    rank: 5,
    title: 'Business Implementation Award',
    subtitle: '#1 Revenue Among 50+ Ventures',
    category: 'LEADERSHIP HONOR',
    detail: 'Managed a college student venture achieving the highest revenue among 50+ student businesses over two years.',
    targetId: 'certifications',
    gradient: 'from-[#451A03] via-[#211710] to-[#141418]',
  },
];
