export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = {
  github: 'https://github.com/romeirranjan',
  linkedin: 'https://www.linkedin.com/in/romeir-ranjan/',
  email: 'mailto:romeirranjan@gmail.com',
}

export const resume = { available: true, href: `${import.meta.env.BASE_URL}Romeir_Resume.pdf` }

export const achievements = [
  { value: '92%', label: 'lower reranking latency', context: 'Best result across six RAG benchmark configurations' },
  { value: '20+', label: 'REST API operations', context: 'Document, agent, suggestion, chat, and import workflows' },
  { value: '64', label: 'concurrent users', context: 'Supported by the multithreaded MyCord chat server' },
  { value: '3.72', label: 'GPA / 4.00', context: 'Computer Science and Mathematics at Penn State' },
]

export const technicalExperience = [
  {
    role: 'Undergraduate Research Assistant',
    organization: 'Penn State College of Engineering',
    location: 'University Park, PA',
    period: 'Sep 2026 — Present',
    summary: 'Building and evaluating multimodal retrieval for educational AI systems.',
    contributions: [
      'Implemented a ColQwen2.5 visual retrieval module for a multimodal RAG pipeline integrating BGE-M3 and LightRAG, enabling hybrid retrieval across university course materials.',
      'Designed systematic evaluation methods for concept-level evidence completeness, retrieval accuracy, and educational relevance beyond conventional LLM-based evaluation.',
    ],
  },
  {
    role: 'AI Engineering Intern',
    organization: 'Solytics Partners LLC',
    location: 'Edison, NJ',
    period: 'Jun 2026 — Aug 2026',
    summary: 'Developed retrieval and agentic systems for document intelligence workflows.',
    contributions: [
      'Reduced RAG reranking latency by up to 92% by benchmarking two embedding models, two rerankers, and three chunking strategies across six configurations.',
      'Enabled document Q&A, generation, and editing through an agentic platform with 14 AI tools and 20+ REST APIs, integrating LLMs with human-in-the-loop review.',
      'Delivered 10+ RAG and agentic workflows across three LLM platforms, covering retrieval, reranking, validation, and gap analysis.',
    ],
  },
]

export const leadershipExperience = [
  {
    role: 'Resident Assistant',
    organization: 'Penn State Residence Life',
    period: 'Aug 2026 — Present',
    detail: 'Coordinate operations and crisis response across a 600-resident, two-building community within a 12-member team; completed 13 on-call shifts and mentor 50 residents.',
  },
  {
    role: 'Mathematics Tutor',
    organization: 'Penn State Learning',
    period: 'Aug 2025 — Present',
    detail: 'Tutor approximately 50 undergraduates weekly in Calculus I/II and core mathematics; developed 200+ practice problems for assignments and exams.',
  },
  {
    role: 'LEAP Mentor',
    organization: 'Penn State',
    period: 'Apr 2026 — Aug 2026',
    detail: 'Supported 120 incoming first-year students through academic success sessions, individual check-ins, and community programs.',
  },
  {
    role: 'Finance Administration Coordinator',
    organization: 'HackPSU',
    period: 'Jan 2025 — Present',
    detail: 'Coordinate hackathon operations for 1,500+ participants and evaluated 500+ submissions across four hackathons for technical merit and innovation.',
  },
  {
    role: 'Mathematics Learning Assistant',
    organization: 'Penn State',
    period: 'Jan 2025 — Dec 2025',
    detail: 'Mentored 40+ MATH 140 students weekly and used performance tracking to identify learning gaps.',
  },
  {
    role: 'Academic Proctor',
    organization: 'Penn State Mathematics & IST',
    period: 'Mar 2025 — Present',
    detail: 'Support faculty with secure exam preparation and administration across mathematics and IST courses.',
  },
]

export const projects = [
  {
    title: 'AI-Powered Document Editor',
    category: 'Applied AI · Full-stack engineering',
    overview: 'A full-stack document workspace that brings AI assistance into an editable, human-reviewed workflow.',
    problem: 'Document tools often separate generation from the editing, review, and persistence workflows people actually need.',
    contribution: 'Designed 14 MCP-style AI tools and built the application and API layer for rewriting, summarization, generation, document Q&A, suggestions, chat history, chart analysis, and file import/export.',
    capabilities: ['14 AI tools', '20+ REST operations', 'DOCX/TXT import & export', 'Human-in-the-loop review'],
    stack: ['Python', 'Streamlit', 'Django', 'MCP', 'SQLite', 'LangChain', 'LLM APIs'],
    link: null,
  },
  {
    title: 'MyCord Terminal Chat System',
    category: 'Systems programming · Networking',
    overview: 'A dependency-free terminal chat application built around a custom TCP client-server protocol.',
    problem: 'Reliable real-time group messaging requires careful concurrency, state synchronization, protocol design, and responsive I/O.',
    contribution: 'Built the multithreaded server, mutex-protected shared state, eight message types, interactive terminal client, and asynchronous background reception.',
    capabilities: ['64 concurrent users', '8 message types', '1,000-message history', '1,024-character messages', '5 slash commands'],
    stack: ['C', 'TCP/IP', 'POSIX sockets', 'pthreads', 'Docker'],
    link: 'https://github.com/romeirranjan/MyCord-TUI-Command-Line-Agent',
  },
]

export const skillGroups = [
  { label: 'Programming', values: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'SQL', 'HTML/CSS'] },
  { label: 'AI & Machine Learning', values: ['RAG', 'Multimodal retrieval', 'ColQwen2.5', 'BGE-M3', 'LightRAG', 'FAISS', 'LLM applications', 'LangChain'] },
  { label: 'Frameworks', values: ['Django REST Framework', 'React', 'Streamlit', 'NumPy', 'Pandas'] },
  { label: 'Tools', values: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman', 'MySQL', 'Jupyter Notebook', 'Ollama'] },
]

export const coursework = [
  'Data Structures and Algorithms',
  'Probability Theory',
  'Mathematical Statistics',
  'Numerical Analysis',
  'Discrete Mathematics',
  'Systems Programming',
  'Digital Design',
]
