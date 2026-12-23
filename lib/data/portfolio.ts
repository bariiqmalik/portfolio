import type {
  CertificationItem,
  PhotoAsset,
  ProjectItem,
  SkillCategory,
  TimelineEntry,
} from '@/types/portfolio';

export const PROFILE = {
  fullName: 'Bariq Ishtiaq Malik',
  displayName: 'Bariq Malik',
  themeName: 'The Digital Journey',
  themeSubtitle: 'An Engineer in Progress.',
  tagline: 'Computer Science & Engineering Student · Full-Stack Developer · Aspiring Software Engineer',
  heroHeadlineLine1: 'I’m Bariq.',
  heroHeadlineLine2: 'I build things that turn',
  heroHeadlineAccent: 'ideas into experiences.',
  centralStatement:
    'I am not just learning to write code. I am learning to turn ideas into things that work, matter, and create value.',
  closingHeadline: 'I’m still building. Still learning.',
  closingSubheadline: 'And the most interesting things are still ahead.',
  location: 'India',
  university: 'Chandigarh University',
  degree: 'Bachelor of Engineering in Computer Science and Engineering',
  duration: 'July 2025 – July 2029',
  careerStage: 'Student / Early Career',
  academicAreas: [
    'Software Architecture',
    'Data Structures',
    'Web Technologies',
    'Advanced Programming',
  ],
  links: {
    github: 'https://github.com/bariiqmalik',
    linkedin: 'https://www.linkedin.com/in/bariqmaliik',
    instagram: 'https://www.instagram.com/12.26bm',
  },
  opportunities: [
    'Software Engineering Internships',
    'Full-Stack Development Internships',
    'Frontend Development Opportunities',
    'Backend Development Learning Opportunities',
    'Part-Time Web Development Opportunities',
    'Collaborative Software Projects',
  ],
  traits: [
    'Curious & experimental',
    'Technically minded',
    'Creative problem-solver',
    'Independent & project-oriented',
    'Continuous learner',
    'Engineering & design focused',
  ],
  bioParagraphs: [
    'I am a Computer Science and Engineering student at Chandigarh University, pursuing a Bachelor of Engineering from July 2025 to July 2029.',
    'My path began with programming fundamentals and frontend development. Over time, curiosity pushed me beneath the user interface—into full-stack web applications, databases, data structures, algorithms, systems programming, and Python automation.',
    'I believe in learning by building. Rather than stopping at academic coursework, I develop independent projects to turn concepts from lectures into working tools addressing education, network optimization, fashion technology, agriculture, civic infrastructure, and automation.',
  ],
  approachPillars: [
    {
      index: '01',
      title: 'Understand Beneath the Surface',
      description:
        'A responsive UI matters, yet the real clarity comes from understanding the data structures, state transitions, database rules, and algorithmic trade-offs running underneath it.',
    },
    {
      index: '02',
      title: 'Learn Through Working Software',
      description:
        'Every concept becomes concrete once it ships. Building UniGrade Pro, NetOpt, Kisan Mandi Connect, and CityFix turned theory—heaps, MSTs, dynamic programming, and SQL—into practical engineering decisions.',
    },
    {
      index: '03',
      title: 'Disciplined AI-Assisted Workflow',
      description:
        'I explore modern AI-assisted development tools openly to speed up prototyping and iteration while keeping architectural understanding, testing, and code ownership firmly grounded in computer science fundamentals.',
    },
    {
      index: '04',
      title: 'Steady Growth in Core Languages',
      description:
        'I am actively strengthening my Java foundations alongside C++20, TypeScript, and Python—building reliable object-oriented software and practicing structured problem solving with every project.',
    },
  ],
} as const;

export const PHOTOS: Record<string, PhotoAsset> = {
  heroCorridor: {
    src: '/images/portrait-corridor.jpg',
    alt: 'Bariq Ishtiaq Malik standing in an architectural corridor lit by daylight through a geometric lattice gate',
    caption: 'Frame 01 · Daylight & geometry',
    locationLabel: 'Chandigarh, India',
    aspect: 'portrait',
    width: 963,
    height: 1280,
    objectPosition: '50% 34%',
  },
  campusLawn: {
    src: '/images/portrait-campus.jpg',
    alt: 'Bariq Ishtiaq Malik seated outdoors on the university campus lawn with brick academic buildings behind him',
    caption: 'Frame 02 · Between lectures',
    locationLabel: 'Chandigarh University',
    aspect: 'portrait',
    width: 960,
    height: 1280,
    objectPosition: '50% 28%',
  },
  valleyProfile: {
    src: '/images/portrait-profile-valley.jpg',
    alt: 'Side profile of Bariq Ishtiaq Malik wearing glasses with mountain slopes and a river bridge in the background',
    caption: 'Frame 03 · Perspective & focus',
    locationLabel: 'Mountains, India',
    aspect: 'landscape',
    width: 1280,
    height: 720,
    objectPosition: '48% 35%',
  },
  mountainRiver: {
    src: '/images/human-river.jpg',
    alt: 'Bariq Ishtiaq Malik standing on a boulder beside a flowing mountain river bordered by pine hills',
    caption: 'Unplugged · Mountain river',
    locationLabel: 'Outdoors',
    aspect: 'portrait',
    width: 960,
    height: 1280,
    objectPosition: '50% 42%',
  },
  quietLake: {
    src: '/images/human-lake.jpg',
    alt: 'Bariq Ishtiaq Malik looking across a calm lake toward distant mountain ridges',
    caption: 'Still water · Distance',
    locationLabel: 'Outdoors',
    aspect: 'portrait',
    width: 960,
    height: 1280,
    objectPosition: '50% 38%',
  },
};

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'foundations',
    phase: 'Chapter I',
    period: 'Foundations',
    title: 'First Interfaces & Programming Basics',
    description:
      'Started with core programming fundamentals—C, C++, HTML, CSS, and JavaScript—discovering how structured logic translates into interactive visual experiences.',
    tags: ['C / C++', 'HTML5 & CSS3', 'JavaScript', 'Problem Solving'],
  },
  {
    id: 'cu',
    phase: 'Chapter II',
    period: 'July 2025 – July 2029',
    title: 'B.E. in Computer Science & Engineering',
    institution: 'Chandigarh University, India',
    description:
      'Building formal grounding in Software Architecture, Data Structures, Web Technologies, and Advanced Programming while applying every concept through independent engineering projects.',
    tags: ['Software Architecture', 'Data Structures', 'Web Technologies', 'Advanced Programming'],
  },
  {
    id: 'fullstack',
    phase: 'Chapter III',
    period: '2025 – 2026',
    title: 'Full-Stack Products & Real-World Systems',
    description:
      'Expanded from frontend layouts into React 19, Next.js 15, TypeScript, Supabase, PostgreSQL, Row-Level Security, and REST APIs—building applications like UniGrade Pro and Fitting Room AI.',
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase / SQL'],
  },
  {
    id: 'algorithms-java',
    phase: 'Chapter IV',
    period: 'Ongoing · 2026',
    title: 'Algorithms, C++20 Systems & Deepening Java',
    description:
      'Actively strengthening Java fundamentals and algorithmic engineering—implementing MST algorithms, Indexed 4-ary Min-Heaps, Dijkstra, 0/1 Knapsack, and Binary Max-Heaps across NetOpt, Kisan Mandi Connect, and CityFix.',
    tags: ['Java 17 (Actively Growing)', 'C++20', 'Graph Theory', 'Automation'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    subtitle: 'From systems-level control to modern web applications',
    statusNote: 'Actively strengthening Java & C++20 depth',
    items: [
      { name: 'C' },
      { name: 'C++' },
      { name: 'C++20', note: 'Systems & MST' },
      { name: 'Java', note: 'Actively learning' },
      { name: 'Java 17', note: 'OOP & JUnit 5' },
      { name: 'Python', note: 'Automation' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Architecture',
    subtitle: 'Responsive interfaces, interaction design & component systems',
    statusNote: 'Primary development focus',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Responsive Web Design' },
      { name: 'React' },
      { name: 'React 19' },
      { name: 'Next.js 15' },
      { name: 'Tailwind CSS' },
      { name: 'Vite' },
      { name: 'Framer Motion' },
      { name: 'Radix UI' },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend & Databases',
    subtitle: 'Persistence, authentication, security rules & API integration',
    statusNote: 'Full-stack foundation',
    items: [
      { name: 'Supabase' },
      { name: 'PostgreSQL' },
      { name: 'SQL' },
      { name: 'Supabase Authentication' },
      { name: 'Row-Level Security' },
      { name: 'Supabase Storage' },
      { name: 'REST API concepts' },
      { name: 'Gmail API integration' },
    ],
  },
  {
    id: 'dsa',
    index: '04',
    title: 'Data Structures & Algorithms',
    subtitle: 'Implemented directly inside NetOpt, Kisan Mandi Connect & CityFix',
    statusNote: 'Hands-on algorithmic practice',
    items: [
      { name: "Dijkstra's Algorithm" },
      { name: "Prim's Algorithm" },
      { name: "Kruskal's Algorithm" },
      { name: 'Minimum Spanning Trees' },
      { name: 'Dynamic Programming' },
      { name: '0/1 Knapsack' },
      { name: 'Binary Max-Heap' },
      { name: 'Indexed 4-ary Min-Heap' },
      { name: 'Disjoint Set Union' },
      { name: 'Compressed Sparse Row' },
      { name: 'Merge Sort' },
      { name: 'Quick Sort' },
      { name: 'Binary Search Trees' },
    ],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Developer Tools & Workflow',
    subtitle: 'Build pipelines, version control, testing & automation',
    statusNote: 'Daily engineering toolkit',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'CMake' },
      { name: 'Maven' },
      { name: 'JUnit 5' },
      { name: 'Vercel' },
      { name: 'Selenium' },
      { name: 'AI-assisted development tools' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'unigrade-pro',
    index: '01',
    title: 'UniGrade Pro',
    shortTitle: 'UniGrade Pro',
    category: 'Academic Technology',
    discipline: 'Full-Stack Web Application',
    summary:
      'A web-based academic performance tracking platform helping university students calculate, monitor, and plan SGPA, CGPA, attendance, and exam targets.',
    editorialLead: 'Turning scattered semester spreadsheets into one calm academic command view.',
    problemContext:
      'University students often juggle separate grade formulas, minimum attendance rules, and exam weightages across tabs. UniGrade Pro unifies calculations, forecasting, and clean PDF reporting into one responsive web experience.',
    engineeringFocus: [
      'Modular React 19 & Next.js 15 App Router dashboard architecture',
      'Interactive analytics and forecasting charts with Recharts',
      'Accessible Radix UI primitives with dark/light theme support',
      'Client-side PDF academic report generation',
    ],
    features: [
      'SGPA and GPA calculator',
      'CGPA tracking and planning',
      'Attendance tracker and attendance prediction',
      'Examination marks predictor',
      'PDF academic report generation',
      'Interactive analytics and visualizations',
      'Dark and light themes',
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Radix UI', 'Framer Motion'],
    accent: 'blue',
    accentHex: '#6285FF',
    githubUrl: 'https://github.com/bariiqmalik/unigrade-pro',
    liveUrl: 'https://unigrade-pro.vercel.app',
    liveLabel: 'Live Application',
    screenshot: '/images/projects/unigrade-pro.png',
    visualType: 'unigrade',
    codeSnippet: {
      filename: 'attendance-forecast.ts',
      language: 'TypeScript',
      caption: 'Illustrative prediction pattern modeled after UniGrade Pro’s attendance planning flow',
      code: `export function classesNeededForTarget(
  attended: number,
  total: number,
  targetRatio = 0.75
): number {
  if (total === 0 || attended / total >= targetRatio) return 0;
  return Math.ceil((targetRatio * total - attended) / (1 - targetRatio));
}`,
    },
  },
  {
    id: 'netopt',
    index: '02',
    title: 'NetOpt',
    shortTitle: 'NetOpt',
    category: 'Systems Programming',
    discipline: 'Algorithm Engineering · C++20',
    summary:
      'A high-performance C++20 engine for network cabling optimization using graph theory, custom heaps, sparse graph storage, and Minimum Spanning Tree algorithms.',
    editorialLead: 'Mapping optimal fiber routes where every vertex, heap index, and edge weight matters.',
    problemContext:
      'Designing minimum-cost cable networks requires evaluating sparse topologies fast while reasoning about single-link failures. NetOpt pairs classic MST algorithms with custom memory-friendly structures and interactive replay.',
    engineeringFocus: [
      'Compressed Sparse Row (CSR) representation for cache-conscious traversal',
      'Custom Indexed 4-ary Min-Heap paired with Prim’s algorithm',
      'Disjoint Set Union (DSU) powering Kruskal’s MST construction',
      'Failure-resilience analysis, replay visualization & validation utilities',
    ],
    features: [
      "Kruskal's algorithm",
      "Prim's algorithm",
      'Indexed 4-ary Min-Heap',
      'Disjoint Set Union',
      'Compressed Sparse Row graph representation',
      'Algorithm replay visualization',
      'Failure-resilience analysis',
      'Benchmarking and algorithm validation',
    ],
    stack: ['C++20', 'Graph Theory', 'CMake', 'Data Structures & Algorithms', 'Python utilities'],
    accent: 'mint',
    accentHex: '#82D8C5',
    githubUrl: 'https://github.com/bariiqmalik/netopt',
    liveUrl: 'https://bariiqmalik.github.io/netopt/',
    liveLabel: 'Live Demo',
    screenshot: '/images/projects/netopt.png',
    visualType: 'netopt',
    codeSnippet: {
      filename: 'csr_mst_outline.cpp',
      language: 'C++20',
      caption: 'Conceptual CSR adjacency slice used for compact graph iteration in MST engines',
      code: `struct CSRGraph {
  std::vector<int> row_offset; // size: num_nodes + 1
  std::vector<int> col_index;  // neighbor vertex IDs
  std::vector<double> weight;  // cable cost per edge
};

// Iterate edges out of node u contiguously in memory:
for (int e = g.row_offset[u]; e < g.row_offset[u + 1]; ++e) {
  int v = g.col_index[e];
  double w = g.weight[e];
}`,
    },
  },
  {
    id: 'fitting-room-ai',
    index: '03',
    title: 'Fitting Room AI',
    shortTitle: 'Fitting Room AI',
    category: 'Fashion Technology',
    discipline: 'Personalized Web Application',
    summary:
      'A digital wardrobe and outfit recommendation platform that matches clothing items using user calibration, color preferences, occasions, and weather rules.',
    editorialLead: 'Editorial wardrobe curation backed by transparent rule-based styling logic and Supabase.',
    problemContext:
      'Deciding what to wear involves balancing personal fit, undertone palette, occasion formality, and daily weather. Fitting Room AI organizes garments in Supabase Storage and recommends outfits with clear, rule-based styling explanations—never pretending to be a black-box trained ML model.',
    engineeringFocus: [
      'Supabase Authentication with Google OAuth and Row-Level Security',
      'Digital wardrobe categorization with PostgreSQL & Storage buckets',
      'Calibration profiles for body shape, face shape, and undertones',
      'Transparent rule-based occasion & weather outfit matching',
    ],
    features: [
      'User authentication & Google OAuth',
      'Digital wardrobe management',
      'Body-shape and face-shape calibration',
      'Color and undertone preferences',
      'Occasion-based outfit recommendations',
      'Weather-aware styling',
      'Saved outfits and personalized styling explanations',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Auth & Storage'],
    accent: 'lavender',
    accentHex: '#B8A0FF',
    githubUrl: 'https://github.com/bariiqmalik/fitcheck',
    contextNote:
      'Uses a documented rule-based recommendation engine with transparent styling explanations rather than a trained machine-learning model.',
    visualType: 'fitting-room',
  },
  {
    id: 'kisan-mandi-connect',
    index: '04',
    title: 'Kisan Mandi Connect',
    shortTitle: 'Kisan Mandi Connect',
    category: 'Agritech',
    discipline: 'Algorithmic Decision Support · Java 17',
    summary:
      'An agricultural decision-support system helping Indian farmers compare wholesale markets, transportation expenses, and net profit estimates.',
    editorialLead: 'Connecting field harvest decisions to shortest-path logistics and clear market math.',
    problemContext:
      'Selling at the highest quoted mandi price does not always yield the best return once travel distance and transport costs are counted. This application applies classic Java algorithms to evaluate routes, optimize cargo allocation, and surface top profitable options.',
    engineeringFocus: [
      'Dijkstra’s shortest-path routing for transport expense modeling',
      '0/1 Knapsack optimization for constrained load planning',
      'Custom Top-K Heap with structured sorting and searching',
      'Object-oriented Core Java 17 architecture tested with JUnit 5',
    ],
    features: [
      'Wholesale market price comparison',
      'Transportation cost calculation',
      'Net profit estimation',
      "Dijkstra's shortest-path algorithm",
      '0/1 Knapsack optimization',
      'Custom Top-K Heap',
      'Sorting and searching algorithms',
      'Java OOP architecture & JUnit 5 unit testing',
    ],
    stack: ['Core Java 17', 'Data Structures & Algorithms', 'Maven', 'JUnit 5'],
    accent: 'amber',
    accentHex: '#D9A66F',
    githubUrl: 'https://github.com/bariiqmalik/kisan-mandi-connect',
    liveUrl: 'https://kisan-mandi-connect.vercel.app',
    liveLabel: 'Live Application',
    screenshot: '/images/projects/kisan-mandi-connect.png',
    visualType: 'kisan-mandi',
  },
  {
    id: 'cityfix',
    index: '05',
    title: 'CityFix',
    shortTitle: 'CityFix',
    category: 'Civic Technology',
    discipline: 'Backend Engineering · Spring Boot & SQL',
    summary:
      'A municipal infrastructure management system organizing citizen-reported issues and dispatching repairs via a dynamic Binary Max-Heap priority engine.',
    editorialLead: 'Prioritizing civic repairs by urgency instead of whichever ticket arrived first.',
    problemContext:
      'Municipal teams face heterogeneous reports ranging from minor wear to urgent hazards. CityFix combines SQL-backed incident records, REST endpoints, and a custom Binary Max-Heap driven by dynamic urgency scoring so critical repairs move to the front of the queue.',
    engineeringFocus: [
      'Spring Boot REST API layer integrated with SQL via JDBC',
      'Custom Binary Max-Heap maintaining dynamic urgency order',
      'Relational incident tracking for citizen-reported issues',
      'Priority-based repair dispatch workflow',
    ],
    features: [
      'Citizen issue reporting',
      'SQL-based incident management',
      'REST API and JDBC integration',
      'Custom Binary Max-Heap',
      'Dynamic urgency scoring',
      'Priority-based repair dispatch',
    ],
    stack: ['Java', 'Spring Boot', 'SQL', 'Data Structures & Algorithms'],
    accent: 'blue',
    accentHex: '#6285FF',
    githubUrl: 'https://github.com/bariiqmalik/cityfix-infrastructure-prioritizer',
    visualType: 'cityfix',
    codeSnippet: {
      filename: 'RepairMaxHeap.java',
      language: 'Java',
      caption: 'Core Binary Max-Heap sift-up invariant concept for urgency dispatch',
      code: `private void siftUp(int idx) {
  while (idx > 0) {
    int parent = (idx - 1) / 2;
    if (heap.get(idx).urgencyScore() <= heap.get(parent).urgencyScore()) {
      break;
    }
    swap(idx, parent);
    idx = parent;
  }
}`,
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'tata-dv',
    title: 'Data Visualisation Job Simulation',
    issuer: 'Tata',
    platform: 'Forage',
    date: 'March 2026',
  },
  {
    id: 'deloitte-da',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia',
    platform: 'Forage',
    date: 'March 2026',
  },
];

export const CURIOSITY_NODES = [
  { id: 'frontend', label: 'Frontend', x: 50, y: 18, group: 'core', detail: 'React 19, Next.js 15, TypeScript, Motion' },
  { id: 'fullstack', label: 'Full-Stack', x: 50, y: 48, group: 'hub', detail: 'End-to-end product architecture & APIs' },
  { id: 'backend', label: 'Backend & SQL', x: 18, y: 46, group: 'branch', detail: 'Supabase, PostgreSQL, RLS, REST, Spring Boot' },
  { id: 'algorithms', label: 'Algorithms & DSA', x: 82, y: 46, group: 'branch', detail: 'MST, Dijkstra, Heaps, DSU, Dynamic Programming' },
  { id: 'systems', label: 'Systems (C++20)', x: 74, y: 78, group: 'edge', detail: 'CSR graphs, memory-conscious structures, CMake' },
  { id: 'automation', label: 'Automation', x: 26, y: 78, group: 'edge', detail: 'Python, Selenium, Gmail API, OAuth workflows' },
  { id: 'ai-tools', label: 'AI-Assisted Dev', x: 50, y: 86, group: 'edge', detail: 'Modern workflows & rapid prototyping with rigor' },
] as const;

export const CURIOSITY_EDGES = [
  ['frontend', 'fullstack'],
  ['fullstack', 'backend'],
  ['fullstack', 'algorithms'],
  ['backend', 'automation'],
  ['algorithms', 'systems'],
  ['fullstack', 'ai-tools'],
  ['systems', 'ai-tools'],
  ['automation', 'ai-tools'],
] as const;
