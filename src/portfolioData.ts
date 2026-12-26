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

export const resumeUrl = `${import.meta.env.BASE_URL}Romeir_Resume.pdf`
export const gpa = '3.72/4.00'

export const achievements = [
  { value: 'Up to 92%', label: 'lower RAG reranking latency', context: 'Solytics Partners · six benchmark configurations' },
  { value: 'Visual', label: 'Course-page retrieval', context: 'Penn State research · ColQwen2.5' },
  { value: 'RRF', label: 'Text and visual ranking fusion', context: 'Penn State research · Reciprocal Rank Fusion' },
  { value: gpa, label: 'Penn State GPA', context: 'Computer Science and Mathematics' },
]

export const technicalExperience = [
  {
    role: 'Undergraduate Research Assistant',
    organization: 'Penn State College of Engineering',
    location: 'University Park, PA',
    period: 'Sep 2026 — Present',
    contributions: [
      'Built and integrated a ColQwen2.5 visual retrieval module for university course materials. The team’s framework combines its visual rankings with BGE-M3 text rankings using Reciprocal Rank Fusion.',
      'Designed systematic evaluation methods for concept-level evidence completeness, retrieval accuracy, and educational relevance beyond conventional LLM-based evaluation.',
    ],
  },
  {
    role: 'AI Engineering Intern',
    organization: 'Solytics Partners LLC',
    location: 'Edison, NJ',
    period: 'Jun 2026 — Aug 2026',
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
    detail: 'Coordinate operations and crisis response for 600 residents across two buildings as part of a 12-member team. Completed 13 on-call shifts and lead individual mentorship and community engagement for 50 residents.',
  },
  {
    role: 'Mathematics Tutor',
    organization: 'Penn State Learning',
    period: 'Aug 2025 — Present',
    detail: 'Tutor approximately 50 undergraduates each week in Calculus I/II and core mathematics. Developed 200+ practice problems for assignments and exams.',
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
    role: 'Mathematics Exam Review Leader',
    organization: 'Penn State',
    period: 'Aug 2026 — Present',
    detail: 'Lead review sessions covering core concepts, structured problem solving, and exam preparation.',
  },
  {
    role: 'Academic Proctor',
    organization: 'Penn State Mathematics & IST',
    period: 'Mathematics · Mar 2025 — Present | IST · Aug 2025 — Present',
    detail: 'Prepare and administer undergraduate mathematics and IST exams alongside faculty.',
  },
]

export const projects = [
  {
    slug: 'ai-document-editor',
    title: 'AI-Powered Document Editor',
    category: 'Applied AI · Full-stack engineering',
    overview: 'A full-stack editor for rewriting, summarizing, generating, and asking questions about documents. Users review AI suggestions before accepting or rejecting changes.',
    capabilities: ['14 MCP-style tools', '20+ REST API operations', 'DOCX and TXT import and export'],
    stack: ['Python', 'Streamlit', 'Django', 'MCP', 'SQLite', 'LangChain', 'LLM APIs'],
    link: null,
    sections: [
      { title: 'Problem', body: 'An AI response is only one part of an editing task. The workspace keeps the source document, AI suggestions, review decisions, and chat history together.' },
      { title: 'Architecture', body: 'The Streamlit interface presents documents and review actions. A Django REST API handles document and section operations, with SQLite backing persistent data. LangChain and LLM APIs support the editor’s AI workflows.' },
      { title: 'Editing and review', body: 'Users import or create a document, then request rewriting, summarization, new content, or document Q&A. The editor saves proposed edits as suggestions for accept-or-reject review and supports exporting documents as DOCX or TXT.' },
      { title: 'My implementation', body: 'Designed 14 MCP-style tools and developed 20+ REST API operations for document and section CRUD, AI agents, persistent suggestions, chat history, chart analysis, and file import and export.' },
    ],
  },
  {
    slug: 'mycord',
    title: 'MyCord Terminal Chat System',
    category: 'Systems programming · Networking',
    overview: 'A multithreaded TCP chat server with a custom protocol and a dependency-free terminal client that receives messages in the background.',
    capabilities: ['64 concurrent users', '8 message types', '1,000-message history', '1,024-character messages', '5 slash commands'],
    stack: ['C', 'TCP/IP', 'POSIX sockets', 'pthreads', 'Docker'],
    link: 'https://github.com/romeirranjan/MyCord-TUI-Command-Line-Agent',
    sections: [
      { title: 'Client-server architecture', body: 'The C client connects over a POSIX TCP socket. The server handles concurrent connections with pthreads, and client and server share protocol definitions covering eight message types.' },
      { title: 'Concurrency and state', body: 'Mutexes protect shared server state as client threads process requests. The system supports up to 64 concurrent connections, a capacity limit for the server.' },
      { title: 'Terminal interface', body: 'The interface supports keyboard scrolling, five slash commands, and a history of up to 1,000 messages. Incoming messages are handled in the background so users can keep typing. The message length limit is 1,024 characters.' },
      { title: 'Build and deployment', body: 'The repository includes a Makefile and Dockerfile. The terminal client uses the system’s C and POSIX interfaces without a third-party TUI library.' },
    ],
  },
]

export type Project = (typeof projects)[number]

export function projectUrl(slug: string) {
  return `${import.meta.env.BASE_URL}projects/${slug}/`
}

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
