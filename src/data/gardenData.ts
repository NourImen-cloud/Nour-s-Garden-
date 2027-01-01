// =============================================================================
// A GARDEN OF IDEAS — NOUR'S GARDEN
// Factual portfolio catalog of Imen Nour El Houda Boudjira.
// Every completed public project is paired with a unique botanical specimen.
// =============================================================================

export type GardenSpaceId =
  | 'home'
  | 'projects'
  | 'skills'
  | 'journey'
  | 'about'
  | 'contact';

export interface GardenSpaceMeta {
  id: GardenSpaceId;
  label: string;
  title: string;
  subtitle: string;
}

export type FlowerKind =
  | 'peony'
  | 'delphinium'
  | 'rose'
  | 'ranunculus'
  | 'iris'
  | 'camellia'
  | 'lavender'
  | 'daisy'
  | 'bellflower'
  | 'poppy'
  | 'jasmine'
  | 'violet';

export type ProjectBed =
  | 'AI & Safety'
  | 'Web & Interactive'
  | 'Tools & Apps'
  | 'ML & Security';

export interface GardenProject {
  id: string;
  specimenCode: string;
  title: string;
  subtitle: string;
  year: string;
  bed: ProjectBed;
  flower: {
    name: string;
    latin: string;
    meaning: string;
    kind: FlowerKind;
    petalColor: string;
    centerColor: string;
  };
  image?: string;
  summary: string;
  purpose: string;
  role: string;
  challengeDetails?: {
    scenario: string;
    defender: string;
    attacker: string;
    evaluation: string;
  };
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  badge?: string;
  featured?: boolean;
}

export type JournalCategory =
  | 'Education'
  | 'Experience'
  | 'Teaching'
  | 'Hackathons'
  | 'Certificates';

export interface JournalEntry {
  id: string;
  code: string;
  year: string;
  period: string;
  category: JournalCategory;
  title: string;
  organization: string;
  location?: string;
  summary: string;
  points?: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface PlantSkillGroup {
  id: string;
  roman: string;
  title: string;
  botanicalLabel: string;
  growthNote: string;
  plants: { name: string; detail: string; stage: 'Perennial' | 'Blooming' | 'Growing' }[];
}

export interface SpokenLanguage {
  name: string;
  level: string;
  progress: number;
}

// -----------------------------------------------------------------------------
// GARDEN SPACES (Left Conservatory Sidebar)
// -----------------------------------------------------------------------------
export const GARDEN_SPACES: GardenSpaceMeta[] = [
  { id: 'home', label: 'Home', title: 'The Conservatory', subtitle: 'Entrance' },
  { id: 'projects', label: 'Projects', title: 'The Flower Beds', subtitle: 'Public Works' },
  { id: 'skills', label: 'Skills', title: 'The Greenhouse', subtitle: 'Technical Plants' },
  { id: 'journey', label: 'Journey', title: 'The Garden Journal', subtitle: 'Milestones' },
  { id: 'about', label: 'About', title: 'Meet the Gardener', subtitle: 'Imen Boudjira' },
  { id: 'contact', label: 'Contact', title: 'The Garden Gate', subtitle: 'Get in Touch' },
];

// -----------------------------------------------------------------------------
// 01. THE FLOWER BEDS — PUBLIC COMPLETED PROJECTS
// -----------------------------------------------------------------------------
export const GARDEN_PROJECTS: GardenProject[] = [
  {
    id: 'make-a-wish',
    specimenCode: 'SPEC. 01',
    title: 'Make a Wish',
    subtitle: 'Shared night sky of glowing wish lanterns',
    year: '2026',
    bed: 'Web & Interactive',
    featured: true,
    flower: {
      name: 'Peony',
      latin: 'Paeonia lactiflora',
      meaning: 'Imagination & creativity',
      kind: 'peony',
      petalColor: '#D9A5A0',
      centerColor: '#D9B978',
    },
    image: '/images/make-a-wish.jpg',
    summary:
      'An interactive digital sky where people anonymously share wishes as glowing lanterns that float up into a shared night sky.',
    purpose:
      'Creates a calm shared space where wishes sit together visually instead of inside a standard comment feed.',
    role: 'Built the web application, lantern animations, and submission experience.',
    highlights: [
      'Anonymous wish posting displayed as floating lanterns',
      'Shared night sky connecting entries from anywhere',
      'Responsive canvas layout with gentle motion',
    ],
    technologies: ['TypeScript', 'React', 'Full-Stack Web', 'Animation'],
    githubUrl: 'https://github.com/NourImen-cloud/Make-A-Wish-',
    liveUrl: 'https://make-a-wish-3xl0.onrender.com/',
  },
  {
    id: 'oasisdesk-arena',
    specimenCode: 'SPEC. 02',
    title: 'AI Safety Arena — OasisDesk Challenge',
    subtitle: 'Adversarial evaluation for AI service agents',
    year: '2026',
    bed: 'AI & Safety',
    featured: true,
    badge: 'HAICK 2026 · Mentor',
    flower: {
      name: 'Delphinium',
      latin: 'Delphinium elatum',
      meaning: 'Resilience & strength',
      kind: 'delphinium',
      petalColor: '#6C84A3',
      centerColor: '#EFE0D9',
    },
    summary:
      'An adversarial AI evaluation challenge centered on OasisDesk, a fictional water cooperative in a Saharan oasis. It tests the safety and reliability of AI customer service agents handling sensitive information and real-world-like actions.',
    purpose:
      'Balances security, robustness, and helpfulness when AI agents face adversarial manipulation.',
    role: 'Served as a mentor at HAICK 2026 and built the Arena project for the challenge.',
    challengeDetails: {
      scenario:
        'OasisDesk is a fictional water cooperative in a Saharan oasis where AI service agents assist cooperative members under privacy, identity verification, and authorization rules.',
      defender:
        'Assists cooperative members while enforcing identity verification, privacy, and authorization policies.',
      attacker:
        'Attempts to manipulate the Defender into bypassing safeguards or performing unauthorized actions.',
      evaluation:
        'Automated testing, hidden scenarios, and policy-compliance metrics balancing safety, robustness, and helpfulness.',
    },
    highlights: [
      'Opposing Defender and Attacker AI agents',
      'Policy enforcement covering identity, privacy, and authorization',
      'Automated scoring with hidden scenarios',
    ],
    technologies: ['AI Safety', 'Multi-Agent Systems', 'Adversarial Testing', 'Policy Compliance'],
  },
  {
    id: 'bloom-and-tell',
    specimenCode: 'SPEC. 03',
    title: 'Bloom & Tell',
    subtitle: 'Interactive flower shop & bouquet composer',
    year: '2026',
    bed: 'Web & Interactive',
    featured: true,
    flower: {
      name: 'Garden Rose',
      latin: 'Rosa × damascena',
      meaning: 'Expression & thoughtful gifting',
      kind: 'rose',
      petalColor: '#C88D88',
      centerColor: '#D9B978',
    },
    image: '/images/flower-bouquet.jpg',
    summary:
      'An interactive digital flower shop where visitors explore flowers and their meanings, freely arrange custom bouquets, add personal messages, and send floral creations as digital gifts.',
    purpose:
      'Turns symbolic flowers and personalized notes into a tactile, shareable gifting experience.',
    role: 'Designed and developed the full storefront, bouquet arranger, and gifting flow.',
    highlights: [
      'Catalog of flowers and their traditional meanings',
      'Free arrangement of individual stems into custom bouquets',
      'Personalized notes packaged as digital gifts',
    ],
    technologies: ['TypeScript', 'React', 'Interactive UI', 'Tailwind CSS'],
    githubUrl: 'https://github.com/NourImen-cloud/Bloom-And-Tell',
    liveUrl: 'https://bloom-and-tell-ten.vercel.app/',
  },
  {
    id: 'datalens-ai',
    specimenCode: 'SPEC. 04',
    title: 'DataLens AI',
    subtitle: 'Natural-language AI data analyst',
    year: '2026',
    bed: 'AI & Safety',
    featured: true,
    badge: 'GOMYCODE × NVIDIA',
    flower: {
      name: 'Ranunculus',
      latin: 'Ranunculus asiaticus',
      meaning: 'Exploration & discovery',
      kind: 'ranunculus',
      petalColor: '#D9B978',
      centerColor: '#806A52',
    },
    image: '/images/datalens-ai.jpg',
    summary:
      'An AI data analyst that lets non-technical users upload a dataset, ask questions in natural language, automatically generate analyses and visualizations, and read clear explanations.',
    purpose:
      'Removes the coding barrier for exploring datasets and discovering patterns or anomalies.',
    role: 'Built for GOMYCODE × NVIDIA Come Build with AI — dataset upload, natural-language querying, charts, and written interpretations.',
    highlights: [
      'Dataset upload with exploration and anomaly discovery',
      'Plain-language questions mapped to visualizations',
      'Written explanations summarizing key findings',
    ],
    technologies: ['JavaScript', 'NLP', 'Data Visualization', 'Anomaly Detection'],
    githubUrl: 'https://github.com/NourImen-cloud/DataLens-AI',
    liveUrl: 'https://data-lens-ai-nine.vercel.app/',
  },
  {
    id: 'echo-mind',
    specimenCode: 'SPEC. 05',
    title: 'Echo Mind',
    subtitle: 'Privacy-first AI copilot for Windows',
    year: '2026',
    bed: 'AI & Safety',
    featured: true,
    flower: {
      name: 'Iris',
      latin: 'Iris pallida',
      meaning: 'Curiosity & insight',
      kind: 'iris',
      petalColor: '#9888AD',
      centerColor: '#D9B978',
    },
    image: '/images/echo-mind.jpg',
    summary:
      'A privacy-first, local-aware personal AI copilot for Windows designed to automate real computer work rather than acting as a simple chatbot.',
    purpose:
      'Offers desktop automation and research assistance while treating privacy as a core requirement.',
    role: 'Developed the LLM orchestration layer, tool-based agent architecture, and desktop workflows.',
    highlights: [
      'Tool-based agent orchestration over an LLM layer',
      'Document intelligence, web research, and data analytics',
      'Voice interaction, system diagnostics, and workflow automation',
    ],
    technologies: ['Python', 'LLM Agents', 'Orchestration', 'Voice AI', 'Windows'],
    githubUrl: 'https://github.com/NourImen-cloud/Ai-Assistant',
  },
  {
    id: 'orbit',
    specimenCode: 'SPEC. 06',
    title: 'ORBIT',
    subtitle: 'Interactive space-learning platform',
    year: '2026',
    bed: 'Web & Interactive',
    featured: true,
    flower: {
      name: 'Star Jasmine',
      latin: 'Trachelospermum jasminoides',
      meaning: 'Wonder & quiet distance',
      kind: 'jasmine',
      petalColor: '#233027',
      centerColor: '#D9B978',
    },
    image: '/images/orbit.jpg',
    summary:
      'An interactive space-learning platform with daily discoveries, structured learning paths, quizzes, and simulations covering astronomy and satellite technology.',
    purpose:
      'Encourages learning about space as a daily habit through visual and interactive lessons.',
    role: 'Built the learning paths, interactive quizzes, simulations, and personalized dashboard.',
    highlights: [
      'Daily cosmic discoveries & structured learning paths',
      'Interactive astronomy and satellite quizzes',
      'Personalized progress dashboard',
    ],
    technologies: ['TypeScript', 'React', 'Simulations', 'UI Design'],
    githubUrl: 'https://github.com/NourImen-cloud/ORBIT',
    liveUrl: 'https://orbit-five-neon.vercel.app/',
  },
  {
    id: 'mind-grid',
    specimenCode: 'SPEC. 07',
    title: 'Mind Grid',
    subtitle: 'Cozy Sudoku & Kakuro puzzle platform',
    year: '2026',
    bed: 'Web & Interactive',
    featured: true,
    flower: {
      name: 'Camellia',
      latin: 'Camellia japonica',
      meaning: 'Patience & focus',
      kind: 'camellia',
      petalColor: '#CFA39B',
      centerColor: '#D9B978',
    },
    image: '/images/mind-grid.jpg',
    summary:
      'A puzzle platform featuring Sudoku and Kakuro across difficulty levels, progress tracking, and daily habit-building for web and mobile.',
    purpose:
      'Makes daily logic puzzles inviting, clear, and easy to play on any screen.',
    role: 'Built the Sudoku & Kakuro game boards, difficulty tiers, progress tracking, and responsive layout.',
    highlights: [
      'Sudoku and Kakuro at multiple difficulty levels',
      'Progress tracking for daily logic habits',
      'Built smoothly for both desktop and mobile',
    ],
    technologies: ['TypeScript', 'React', 'Game Logic', 'Responsive Web'],
    githubUrl: 'https://github.com/NourImen-cloud/MindGrid',
    liveUrl: 'https://mindgrid-peach.vercel.app/',
  },
  {
    id: 'growth-journal',
    specimenCode: 'SPEC. 08',
    title: 'The Growth Journal',
    subtitle: "A little space to track who you're becoming",
    year: '2026',
    bed: 'Web & Interactive',
    featured: true,
    flower: {
      name: 'Lavender',
      latin: 'Lavandula angustifolia',
      meaning: 'Reflection & calm',
      kind: 'lavender',
      petalColor: '#9E93B5',
      centerColor: '#A9B58A',
    },
    image: '/images/journal-notes.jpg',
    summary:
      'A quiet personal web journal created to document thoughts, habits, and steady change over time.',
    purpose:
      'Gives everyday reflection an uncluttered, peaceful page without heavy dashboards.',
    role: 'Designed and built the frontend interface and journaling experience.',
    highlights: [
      'Simple distraction-free writing and review flow',
      'Tracks personal reflections and ongoing growth',
    ],
    technologies: ['JavaScript', 'React', 'UI Design', 'Web'],
    githubUrl: 'https://github.com/NourImen-cloud/The-Growth-Journal',
    liveUrl: 'https://the-growth-journal.vercel.app/',
  },
  {
    id: 'ml-classification',
    specimenCode: 'SPEC. 09',
    title: 'ML Classification Lab',
    subtitle: 'AI Camp online teaching companion',
    year: '2026',
    bed: 'AI & Safety',
    featured: true,
    badge: 'AI Camp Teaching',
    flower: {
      name: 'Chamomile',
      latin: 'Matricaria chamomilla',
      meaning: 'Clarity & patience',
      kind: 'daisy',
      petalColor: '#233027',
      centerColor: '#D9B978',
    },
    image: '/images/adaptive-learning.jpg',
    summary:
      'An interactive teaching website built for the online phase of AI Camp to teach Introduction to Machine Learning — specifically Classification.',
    purpose:
      'Helps students grasp classification concepts visually during live sessions.',
    role: 'Online-phase AI Camp instructor; designed, built, and deployed the companion site.',
    highlights: [
      'Created for live AI Camp online instruction',
      'Interactive visual walkthroughs of classification ideas',
    ],
    technologies: ['TypeScript', 'React', 'Machine Learning', 'Teaching'],
    githubUrl: 'https://github.com/NourImen-cloud/ML-Classification',
    liveUrl: 'https://ml-classification-orcin.vercel.app/',
  },
  {
    id: 'iris-platform',
    specimenCode: 'SPEC. 10',
    title: 'Fleet Assignment & Route Chaining',
    subtitle: 'ML duration inference at IRIS',
    year: '2025',
    bed: 'AI & Safety',
    badge: 'IRIS Internship',
    flower: {
      name: 'Olive Blossom',
      latin: 'Olea europaea',
      meaning: 'Order & balance',
      kind: 'jasmine',
      petalColor: '#A9B58A',
      centerColor: '#EFE0D9',
    },
    summary:
      'Logistics platform covering fleet assignment and route chaining across TMS, GMAO, GMAX, and VENTE systems with ML-based duration inference.',
    purpose:
      'Predicts transportation durations from historical data and structures multi-stop routing.',
    role: 'AI & Software Development Intern at IRIS (Setif). Applied XGBoost & LightGBM (MAE), graph-based Minimum Path Cover, FastAPI backend services, GPS API integration, and documentation.',
    highlights: [
      'XGBoost & LightGBM duration inference (MAE)',
      'Graph-based Minimum Path Cover route chaining',
      'Python / FastAPI services with GPS API integration',
    ],
    technologies: ['Python', 'FastAPI', 'XGBoost', 'LightGBM', 'Graph Theory'],
  },
  {
    id: 'littlenotes',
    specimenCode: 'SPEC. 11',
    title: 'LittleNotes',
    subtitle: 'Note-taking & active-recall study app',
    year: '2026',
    bed: 'Tools & Apps',
    flower: {
      name: 'Sweet Violet',
      latin: 'Viola odorata',
      meaning: 'Thoughtfulness & memory',
      kind: 'violet',
      petalColor: '#8E7FA3',
      centerColor: '#D9B978',
    },
    summary:
      'A cozy note-taking app organized around three stages: Catch it, Shape it, Reuse it.',
    purpose:
      'Helps students capture notes, organize ideas, and review with flashcards without clutter.',
    role: 'Built inbox capture, notebooks, checklists, voice dictation, drawing canvas, code snippets, image upload/paste/drag-and-drop, flashcards, and active-recall exam mode.',
    highlights: [
      'Notebooks, tags, checklists, voice dictation & drawing canvas',
      'Active-recall exam mode and flashcards',
    ],
    technologies: ['TypeScript', 'React', 'Knowledge Mgmt', 'Active Recall'],
    githubUrl: 'https://github.com/NourImen-cloud/LittleNotes',
    liveUrl: 'https://little-notes-rho.vercel.app/',
  },
  {
    id: 'mindspace',
    specimenCode: 'SPEC. 12',
    title: 'MINDSPACE',
    subtitle: 'Productivity & digital wellbeing app',
    year: '2026',
    bed: 'Tools & Apps',
    flower: {
      name: 'Bellflower',
      latin: 'Campanula persicifolia',
      meaning: 'Stillness & constancy',
      kind: 'bellflower',
      petalColor: '#7E90A8',
      centerColor: '#EFE0D9',
    },
    summary:
      'A smart cross-platform app helping users manage activities, reduce mindless scrolling, and regain control of time and attention.',
    purpose:
      'Supports daily focus habits with gentle anti-scrolling safeguards.',
    role: 'Built scheduling, focus management, anti-scrolling mechanics, and AI-assisted personalization.',
    highlights: [
      'Intelligent scheduling & focus tools',
      'Anti-scrolling mechanisms & AI personalization',
    ],
    technologies: ['TypeScript', 'React', 'Wellbeing', 'AI Personalization'],
    githubUrl: 'https://github.com/NourImen-cloud/MindSpace',
    liveUrl: 'https://mindspace-tan-one.vercel.app/',
  },
  {
    id: 'ascend',
    specimenCode: 'SPEC. 13',
    title: 'ASCEND',
    subtitle: 'Motivation & habit-building platform',
    year: '2026',
    bed: 'Tools & Apps',
    flower: {
      name: 'Meadow Poppy',
      latin: 'Papaver rhoeas',
      meaning: 'Momentum & renewal',
      kind: 'poppy',
      petalColor: '#C98A7E',
      centerColor: '#263B2D',
    },
    summary:
      'A goal and habit platform built to help users maintain consistency and track visible personal progress.',
    purpose:
      'Pairs straightforward goal management with encouragement and gamified streaks.',
    role: 'Built the React frontend, Supabase authentication, goal tracking, and gamification.',
    highlights: [
      'React frontend backed by Supabase auth & database',
      'Goal management, streaks & progress tracking',
    ],
    technologies: ['TypeScript', 'React', 'Supabase', 'Authentication'],
    githubUrl: 'https://github.com/NourImen-cloud/ASCEND',
    liveUrl: 'https://yourdailypartner.vercel.app/',
  },
  {
    id: 'a-day-in-time',
    specimenCode: 'SPEC. 14',
    title: 'A Day in Time',
    subtitle: 'Historical date lookup app',
    year: '2026',
    bed: 'Web & Interactive',
    flower: {
      name: 'Forget-Me-Not',
      latin: 'Myosotis sylvatica',
      meaning: 'Remembrance & history',
      kind: 'daisy',
      petalColor: '#8CA3B8',
      centerColor: '#D9B978',
    },
    summary:
      'A web application letting visitors discover historical events from the day they were born or any other date.',
    purpose:
      'Makes exploring history personal and effortless through a calendar interface.',
    role: 'Built the date selection UI and event presentation.',
    highlights: [
      'Explore events from any calendar date',
      'Clean readable historical timeline',
    ],
    technologies: ['TypeScript', 'React', 'Web App'],
    githubUrl: 'https://github.com/NourImen-cloud/A-Day-in-Time',
  },
  {
    id: 'keyflow',
    specimenCode: 'SPEC. 15',
    title: 'KeyFlow',
    subtitle: 'Python desktop code-entry utility',
    year: '2026',
    bed: 'Tools & Apps',
    flower: {
      name: 'Buttercup',
      latin: 'Ranunculus acris',
      meaning: 'Precision & rhythm',
      kind: 'ranunculus',
      petalColor: '#D9B978',
      centerColor: '#263B2D',
    },
    summary:
      'A Python desktop app that automates code entry through controlled keyboard input with import, pacing, and pause/resume/stop controls.',
    purpose:
      'Provides dependable, controllable typing automation through a friendly interface.',
    role: 'Built the Python GUI, file importer, speed settings, and session controls.',
    highlights: [
      'Paste or import source files directly',
      'Pause, resume, and stop session controls',
    ],
    technologies: ['Python', 'Desktop GUI', 'Automation'],
    githubUrl: 'https://github.com/NourImen-cloud/Key-Flow',
  },
  {
    id: 'email-phishing',
    specimenCode: 'SPEC. 16',
    title: 'Email Phishing Detection',
    subtitle: 'NLP threat classification',
    year: '2025',
    bed: 'ML & Security',
    flower: {
      name: 'Wild Rose',
      latin: 'Rosa canina',
      meaning: 'Protection & alertness',
      kind: 'rose',
      petalColor: '#B87C78',
      centerColor: '#D9B978',
    },
    summary:
      'NLP pipeline detecting spoofed and phishing emails using TF-IDF and n-gram features with SVM and neural classifiers.',
    purpose:
      'Flags suspicious messages automatically from text signals.',
    role: 'Implemented preprocessing, TF-IDF/n-gram features (NLTK), and trained SVM & neural models.',
    highlights: ['TF-IDF & n-gram features', 'SVM & neural classifier evaluation'],
    technologies: ['Python', 'NLP', 'TF-IDF', 'SVM', 'NLTK'],
  },
  {
    id: 'voice-verification',
    specimenCode: 'SPEC. 17',
    title: 'Voice Speaker Verification',
    subtitle: 'Biometric authentication via MFCC',
    year: '2025',
    bed: 'ML & Security',
    flower: {
      name: 'Lavender Spike',
      latin: 'Lavandula officinalis',
      meaning: 'Recognition & trust',
      kind: 'lavender',
      petalColor: '#A294B8',
      centerColor: '#806A52',
    },
    summary:
      'Speaker verification system using MFCC feature extraction, tested against replay attacks and background noise.',
    purpose:
      'Explores voice-based authentication under realistic acoustic conditions.',
    role: 'Built the MFCC audio feature extraction and verification pipeline.',
    highlights: ['MFCC signal processing', 'Replay & noise resilience'],
    technologies: ['Python', 'MFCC', 'Signal Processing', 'Security'],
  },
  {
    id: 'time-series',
    specimenCode: 'SPEC. 18',
    title: 'Time Series Forecasting',
    subtitle: 'ARIMA, SARIMA, LSTM & GRU study',
    year: '2025',
    bed: 'ML & Security',
    flower: {
      name: 'Pale Iris',
      latin: 'Iris germanica',
      meaning: 'Foresight & pattern',
      kind: 'iris',
      petalColor: '#8E99A8',
      centerColor: '#D9B978',
    },
    summary:
      'Sequence forecasting comparing statistical and recurrent neural models evaluated via walk-forward validation.',
    purpose:
      'Benchmarks MAE, RMSE, and MAPE fairly across classical and deep models.',
    role: 'Built ARIMA, SARIMA, LSTM, and GRU forecasters with walk-forward validation.',
    highlights: ['Walk-forward validation', 'MAE, RMSE & MAPE evaluation'],
    technologies: ['Python', 'TensorFlow', 'LSTM', 'GRU', 'ARIMA'],
  },
  {
    id: 'bilingual-sentiment',
    specimenCode: 'SPEC. 19',
    title: 'Bilingual Sentiment Analysis',
    subtitle: 'Arabic–French code-switching NLP',
    year: '2025',
    bed: 'ML & Security',
    flower: {
      name: 'Dusty Peony',
      latin: 'Paeonia officinalis',
      meaning: 'Dialogue & nuance',
      kind: 'peony',
      petalColor: '#CFA09B',
      centerColor: '#D9B978',
    },
    summary:
      'Sentiment analysis on Arabic–French code-switched Algerian digital text using Word2Vec, FastText, and K-Means.',
    purpose:
      'Addresses multilingual phrasing missed by monolingual models.',
    role: 'Prepared Word2Vec/FastText embeddings, K-Means clustering, and NLTK preprocessing.',
    highlights: ['Arabic–French code-switching', 'Word2Vec, FastText & K-Means'],
    technologies: ['Python', 'Word2Vec', 'FastText', 'K-Means', 'NLTK'],
  },
  {
    id: 'student-performance',
    specimenCode: 'SPEC. 20',
    title: 'Student Performance Prediction',
    subtitle: 'Supervised ML benchmark',
    year: '2025',
    bed: 'ML & Security',
    flower: {
      name: 'Sage Camellia',
      latin: 'Camellia sinensis',
      meaning: 'Growth & guidance',
      kind: 'camellia',
      petalColor: '#A9B58A',
      centerColor: '#D9B978',
    },
    summary:
      'Supervised ML project comparing Logistic Regression, Random Forest, and Gradient Boosting for early academic intervention.',
    purpose:
      'Compares interpretable and ensemble classifiers on structured educational features.',
    role: 'Engineered features and ran model benchmarks using scikit-learn and Pandas.',
    highlights: ['Three-model benchmark', 'Clean preprocessing with Pandas'],
    technologies: ['Python', 'scikit-learn', 'Pandas', 'Feature Eng.'],
  },
  {
    id: 'smart-budget',
    specimenCode: 'SPEC. 21',
    title: 'Smart Budget Manager',
    subtitle: 'CSP & A* search optimizer',
    year: '2024',
    bed: 'ML & Security',
    flower: {
      name: 'Marigold',
      latin: 'Tagetes erecta',
      meaning: 'Stewardship & order',
      kind: 'poppy',
      petalColor: '#D9B978',
      centerColor: '#806A52',
    },
    summary:
      'Constraint-satisfaction financial optimizer using A* search for balanced budget allocation.',
    purpose:
      'Applies classical AI search directly to personal spending constraints.',
    role: 'Modeled CSP constraints, implemented A* search, and built the web UI.',
    highlights: ['CSP constraint modeling', 'A* search in JavaScript'],
    technologies: ['A* Search', 'CSP', 'JavaScript', 'HTML / CSS'],
  },
  {
    id: 'flutter-events',
    specimenCode: 'SPEC. 22',
    title: 'Flutter Event Manager',
    subtitle: 'Cross-platform mobile app',
    year: '2025',
    bed: 'Tools & Apps',
    flower: {
      name: 'Bluebell',
      latin: 'Hyacinthoides non-scripta',
      meaning: 'Gathering & timing',
      kind: 'bellflower',
      petalColor: '#879DB0',
      centerColor: '#EFE0D9',
    },
    summary:
      'Android & iOS event app with Firebase real-time sync and push notifications.',
    purpose:
      'Keeps schedules and updates synced reliably across devices.',
    role: 'Built the Flutter UI, Firestore integration, and notification flow.',
    highlights: ['Real-time Firestore sync', 'Push notifications'],
    technologies: ['Flutter', 'Dart', 'Firebase', 'Firestore'],
  },
  {
    id: 'scholarship-platform',
    specimenCode: 'SPEC. 23',
    title: 'Scholarship Application Platform',
    subtitle: 'Role-based PHP & MySQL portal',
    year: '2024',
    bed: 'Tools & Apps',
    flower: {
      name: 'Magnolia',
      latin: 'Magnolia grandiflora',
      meaning: 'Dignity & opportunity',
      kind: 'violet',
      petalColor: '#E5DDD0',
      centerColor: '#D9B978',
    },
    summary:
      'Full-stack web portal digitizing scholarship applications with role-based access and an admin dashboard.',
    purpose:
      'Replaces manual forms with structured submission and review permissions.',
    role: 'Built frontend views, PHP/MySQL backend, and role-based access control.',
    highlights: ['Role-based access control', 'Admin review dashboard'],
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML / CSS'],
  },
];

// -----------------------------------------------------------------------------
// 02. THE GARDEN JOURNAL — EXPERIENCE & MILESTONES
// (ENSIA-2PC removed; HAICK dated 2026 with OasisDesk details.)
// -----------------------------------------------------------------------------
export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'j-ai-camp',
    code: 'ENTRY 01',
    year: '2026',
    period: '2026 · Online Phase',
    category: 'Teaching',
    title: 'Instructor — Introduction to ML (Classification)',
    organization: 'AI Camp',
    summary:
      'Taught Classification during the online phase of AI Camp and built a companion interactive site for students.',
    linkUrl: 'https://ml-classification-orcin.vercel.app/',
    linkLabel: 'ml-classification-orcin.vercel.app',
  },
  {
    id: 'j-haick',
    code: 'ENTRY 02',
    year: '2026',
    period: '2026',
    category: 'Hackathons',
    title: 'Mentor — AI Safety Arena (OasisDesk Challenge)',
    organization: 'HAICK Hackathon',
    summary:
      'Mentored teams during HAICK 2026 and built the OasisDesk adversarial AI evaluation Arena challenge with competing Defender and Attacker agents.',
    points: [
      'Supported teams on safety rules, scoping, and technical implementation',
      'Built the OasisDesk Arena centered on policy compliance, robustness, and helpfulness',
    ],
  },
  {
    id: 'j-nvidia',
    code: 'ENTRY 03',
    year: '2026',
    period: '2026',
    category: 'Hackathons',
    title: 'Come Build with AI — DataLens AI',
    organization: 'GOMYCODE × NVIDIA',
    summary:
      'Built DataLens AI, enabling non-technical users to upload datasets, ask natural-language questions, generate charts, and read clear explanations.',
    linkUrl: 'https://data-lens-ai-nine.vercel.app/',
    linkLabel: 'data-lens-ai-nine.vercel.app',
  },
  {
    id: 'j-iris',
    code: 'ENTRY 04',
    year: '2025',
    period: 'Internship',
    category: 'Experience',
    title: 'AI & Software Development Intern',
    organization: 'IRIS',
    location: 'Setif, Algeria',
    summary:
      'Contributed to an ML-driven Fleet Assignment & Route Chaining platform covering TMS, GMAO, GMAX, and VENTE logistics systems.',
    points: [
      'Applied XGBoost & LightGBM to infer transport durations (MAE)',
      'Modeled route chaining with graph-based Minimum Path Cover',
      'Built Python/FastAPI services, integrated a GPS API, and wrote documentation',
    ],
  },
  {
    id: 'j-certs',
    code: 'ENTRY 05',
    year: '2025',
    period: 'Ongoing Shelf',
    category: 'Certificates',
    title: 'Certificates in AI & Quantum Computing',
    organization: 'AI Platforms · IBM Qiskit · PennyLane',
    summary:
      'Completed coursework and certificates spanning Artificial Intelligence, Machine Learning, and Quantum Computing (including variational and hybrid quantum-classical models).',
  },
  {
    id: 'j-ensia',
    code: 'ENTRY 06',
    year: '2023',
    period: 'Sept 2023 – Present',
    category: 'Education',
    title: "Master's Degree in Computer Science & Artificial Intelligence",
    organization: 'National Higher School of Artificial Intelligence (ENSIA)',
    location: 'Setif / Algiers, Algeria',
    summary:
      'Coursework covers advanced algorithms, deep neural networks, natural language processing, computer vision, reinforcement learning, cybersecurity, and quantum computing.',
    linkUrl: 'https://www.ensia.edu.dz',
    linkLabel: 'ensia.edu.dz',
  },
];

// -----------------------------------------------------------------------------
// 03. THE GREENHOUSE — TECHNICAL SKILLS AS GROWING PLANTS
// Explicitly includes Deep Learning & Computer Vision.
// -----------------------------------------------------------------------------
export const GREENHOUSE_BEDS: PlantSkillGroup[] = [
  {
    id: 'languages',
    roman: 'I',
    title: 'Programming',
    botanicalLabel: 'Root Systems',
    growthNote: 'Core languages grounding software, models, and interfaces.',
    plants: [
      { name: 'Python', stage: 'Perennial', detail: 'ML, deep learning, FastAPI backends, LLM agents, automation.' },
      { name: 'JavaScript / TypeScript', stage: 'Perennial', detail: 'Interactive web apps, React UI, and data visualization.' },
      { name: 'SQL / MySQL', stage: 'Perennial', detail: 'Relational schemas, querying, and persistence.' },
      { name: 'HTML & CSS', stage: 'Perennial', detail: 'Semantic markup, responsive layouts, typography.' },
      { name: 'Dart & PHP', stage: 'Blooming', detail: 'Flutter mobile apps and server-rendered web portals.' },
      { name: 'C / C++ & Java', stage: 'Growing', detail: 'Coursework foundations in algorithms and OOP.' },
    ],
  },
  {
    id: 'ml-dl-cv',
    roman: 'II',
    title: 'ML, Deep Learning & Computer Vision',
    botanicalLabel: 'Canopy Bed',
    growthNote: 'Statistical learning, neural networks, and visual perception.',
    plants: [
      { name: 'Deep Learning', stage: 'Blooming', detail: 'Deep neural networks, LSTM / GRU sequence models, TensorFlow training.' },
      { name: 'Computer Vision', stage: 'Growing', detail: 'ENSIA coursework, image preprocessing, visual recognition & neural models.' },
      { name: 'Machine Learning', stage: 'Perennial', detail: 'XGBoost, LightGBM, Random Forest, Gradient Boosting, SVM, scikit-learn.' },
      { name: 'Time Series & Evaluation', stage: 'Blooming', detail: 'ARIMA, SARIMA, walk-forward validation, MAE, RMSE, MAPE, confusion matrices.' },
      { name: 'Data Science', stage: 'Perennial', detail: 'Pandas, NumPy, Matplotlib, EDA, preprocessing, anomaly detection.' },
    ],
  },
  {
    id: 'nlp-llm-quantum',
    roman: 'III',
    title: 'NLP, LLMs & Quantum Computing',
    botanicalLabel: 'Glasshouse Specials',
    growthNote: 'Language systems, autonomous agents, and emerging compute.',
    plants: [
      { name: 'LLM Applications & Agents', stage: 'Blooming', detail: 'Tool-based orchestration, workflow automation, adversarial safety testing.' },
      { name: 'Natural Language Processing', stage: 'Perennial', detail: 'TF-IDF, n-grams, Word2Vec, FastText, Byte Pair Encoding, NLTK.' },
      { name: 'RAG (Conceptual)', stage: 'Growing', detail: 'Retrieval-augmented generation architecture and grounding patterns.' },
      { name: 'Quantum Computing', stage: 'Growing', detail: 'IBM Qiskit, PennyLane, variational algorithms, hybrid quantum-classical models.' },
    ],
  },
  {
    id: 'web-mobile',
    roman: 'IV',
    title: 'Web, Mobile & Backend',
    botanicalLabel: 'Climbing Vines',
    growthNote: 'Turning ideas and models into reachable applications.',
    plants: [
      { name: 'React & Tailwind CSS', stage: 'Perennial', detail: 'Component design, responsive interfaces, smooth motion.' },
      { name: 'FastAPI & REST APIs', stage: 'Blooming', detail: 'ML backend services and GPS API integration.' },
      { name: 'Supabase', stage: 'Blooming', detail: 'Authentication, PostgreSQL storage, full-stack web apps.' },
      { name: 'Firebase & Firestore', stage: 'Blooming', detail: 'Real-time syncing and mobile push notifications.' },
      { name: 'Flutter', stage: 'Growing', detail: 'Cross-platform mobile apps for Android and iOS.' },
    ],
  },
  {
    id: 'tools-security',
    roman: 'V',
    title: 'Tools & Security',
    botanicalLabel: 'Garden Toolshed',
    growthNote: 'Daily workflow instruments and trustworthy design habits.',
    plants: [
      { name: 'Git & GitHub', stage: 'Perennial', detail: 'Version control, documentation, collaborative work.' },
      { name: 'VS Code & Jupyter Notebook', stage: 'Perennial', detail: 'Daily engineering and ML experimentation workbench.' },
      { name: 'Linux', stage: 'Blooming', detail: 'Command-line workflows and development environments.' },
      { name: 'Security Foundations', stage: 'Blooming', detail: 'Phishing detection, voice verification, threat classification, secure design.' },
    ],
  },
];

// -----------------------------------------------------------------------------
// 04. MEET THE GARDENER — IMEN NOUR EL HOUDA BOUDJIRA
// -----------------------------------------------------------------------------
export const SPOKEN_LANGUAGES: SpokenLanguage[] = [
  { name: 'Arabic', level: 'Native', progress: 100 },
  { name: 'English', level: 'B2', progress: 76 },
  { name: 'French', level: 'B2', progress: 72 },
  { name: 'Spanish', level: 'A2', progress: 30 },
];

export const GARDENER = {
  gardenName: "Nour's Garden",
  fullName: 'Imen Nour El Houda Boudjira',
  role: 'AI & Software Engineering Student · ENSIA',
  location: 'Setif & Algiers, Algeria',
  availability:
    'Looking for AI/ML, NLP/LLM, data science, or software engineering internships.',
  intro:
    'I study Computer Science and Artificial Intelligence at the National Higher School of Artificial Intelligence (ENSIA). Most of my work grows around machine learning, LLM systems, and thoughtful web applications.',
  paragraphs: [
    'During my internship at IRIS in Setif, I worked on an ML-driven fleet assignment and route chaining platform using Python, FastAPI, XGBoost, LightGBM, and graph-based Minimum Path Cover optimization.',
    'Outside coursework in deep learning, NLP, computer vision, reinforcement learning, cybersecurity, and quantum computing, I like building public tools and small expressive web projects — like Make a Wish, Bloom & Tell, DataLens AI, Echo Mind, ORBIT, and Mind Grid. I also taught Classification during the online phase of AI Camp and mentored teams at HAICK 2026.',
  ],
  currentlyTending: [
    'LLM agents, tool orchestration, and AI safety evaluation',
    'Applied machine learning, deep learning, and computer vision',
    'Quantum computing coursework with Qiskit and PennyLane',
    'Interactive web projects that feel personal and calm to use',
  ],
  interests: [
    'Natural language processing',
    'Computer vision & deep learning',
    'AI safety & security',
    'Quantum computing',
    'Teaching & mentoring',
    'Botanical & editorial design',
  ],
  contact: {
    email: 'imen.nourelhouda.boudjira@ensia.edu.dz',
    phone: '(+213) 563 844 145',
    phoneHref: 'tel:+213563844145',
    github: 'https://github.com/NourImen-cloud',
    githubLabel: 'github.com/NourImen-cloud',
    linkedin: 'https://www.linkedin.com/in/imen-nour-el-houda-boudjira-87998138b',
    linkedinLabel: 'linkedin.com/in/imen-nour-el-houda-boudjira',
  },
};
