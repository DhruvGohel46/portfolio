import {
  IoBriefcaseOutline,
  IoFlashOutline,
  IoHardwareChipOutline,
  IoTrophyOutline,
  IoChatbubblesOutline,
  IoMedalOutline,
  IoPeopleOutline,
  IoShieldCheckmarkOutline
} from 'react-icons/io5';

export const projects = [
  {
    id: 'project-shrink',
    specimenCode: 'SP-01',
    title: 'Project Shrink',
    category: 'OS SECURITY',
    filterGroup: 'security',
    desc: 'Deep research into silent privilege escalation and persistence mechanisms on Windows 10/11 environments. Educational research only.',
    architectureThesis:
      'Investigates low-noise kernel and user-mode privilege boundaries on modern Windows builds, tracing process token behavior, persistence vectors, and defensive detection surfaces.',
    highlights: [
      'Low-level Windows 10 and Windows 11 environment testing',
      'Disassembly and dynamic debugging workflow with x64dbg',
      'Native C++, PowerShell, and assembly instrumentation',
      'Documented PoC video walkthroughs for defensive study'
    ],
    tech: ['C++', 'PowerShell', 'x64dbg', 'ASM'],
    relatedSkills: ['OS Security', 'Kernel Exploitation', 'Binary Analysis', 'PowerShell', 'GDB / OllyDbg'],
    image: '/projects/Shrink.png',
    link: '#',
    github: 'https://github.com/DhruvGohel46/Shrink',
    youtubeWin10: 'https://youtu.be/zPHhtJglhHI?si=5Uj8lGkE7dGCK4Bf',
    youtubeWin11: 'https://youtu.be/ztY4NmsZrxs?si=vpc0xnnylyn6l-6z'
  },
  {
    id: 'sardet',
    specimenCode: 'SP-02',
    title: 'SARDET',
    category: 'AI / COMPUTER VISION',
    filterGroup: 'ai',
    desc: 'End-to-end satellite intelligence pipeline for ship and aircraft detection, fine-grained classification, and cross-date geospatial tracking. 4 production deep learning models (YOLO11-OBB detectors + ConvNeXt classifiers) in a 13-stage pipeline from STAC search to tracked output. 93.05% mAP@50 optical, 79.28% SAR, 98.73% aircraft accuracy.',
    architectureThesis:
      'Unifies multi-modal optical and Synthetic Aperture Radar imagery into a deterministic 13-stage geospatial pipeline from STAC catalog ingestion to oriented bounding box detection and cross-date vessel tracking.',
    highlights: [
      '93.05% mAP@50 on optical maritime and aerial imagery',
      '79.28% detection accuracy on high-noise SAR radar scans',
      '98.73% fine-grained aircraft classification via ConvNeXt',
      '4 coordinated production models served through FastAPI & GeoPandas'
    ],
    tech: ['PyTorch', 'YOLO11-OBB', 'ConvNeXt', 'FastAPI', 'Rasterio', 'GeoPandas'],
    relatedSkills: ['Python / Django', 'API Architecture'],
    image: '/projects/SARDET.png',
    link: '#',
    github: 'https://github.com/DhruvGohel46/SARDET'
  },
  {
    id: 'infoos-pos',
    specimenCode: 'SP-03',
    title: 'InfoOS POS',
    category: 'SYS ARCHITECTURE',
    filterGroup: 'systems',
    desc: 'Zero-latency, 100% offline-first POS and retail operations suite. Live order drag-to-merge/settlement, real-time analytics, staff payroll, and an autonomous multi-agent AI system (7 domain agents, state-graph orchestration, human-in-the-loop approval) with 0-token fast-path routing and full audit trail.',
    architectureThesis:
      'Combines an offline-resilient Electron + SQLite execution core with a 7-agent state-graph orchestrator that routes deterministic retail tasks through zero-token fast paths while reserving LLM reasoning for ambiguous workflows.',
    highlights: [
      '100% offline-first architecture with SQLite local persistence',
      '7 specialized domain agents coordinated via state-graph orchestration',
      '0-token fast-path routing for deterministic POS operations',
      'Human-in-the-loop approval gates and full audit logging'
    ],
    tech: ['React', 'Electron', 'Flask', 'SQLite', 'AgentGraph', 'Multi-LLM', 'ONNX'],
    relatedSkills: ['React / Next.js', 'Python / Django', 'API Architecture', 'OS Security'],
    image: '/projects/InfoOS.png',
    link: '#',
    github: 'https://github.com/DhruvGohel46/infoOS'
  },
  {
    id: 'railqr-logistics',
    specimenCode: 'SP-04',
    title: 'RailQR Logistics',
    category: 'AI / EMBEDDED',
    filterGroup: 'ai',
    desc: 'Smart India Hackathon project for railway asset tracking utilizing local Ollama AI for fault data normalization and structuring.',
    architectureThesis:
      'Transforms noisy field-scanned railway QR inspection telemetry into structured, queryable maintenance records completely offline via local Ollama inference.',
    highlights: [
      'Offline-ready local Ollama inference for trackside field reliability',
      'Automated fault normalization and QR telemetry structuring',
      'Built for Smart India Hackathon 2025 as GTU Representative'
    ],
    tech: ['Python', 'Ollama', 'QR Metrics', 'React'],
    relatedSkills: ['Python / Django', 'React / Next.js', 'API Architecture'],
    image: '/projects/RailQR.png',
    link: '#',
    github: '#',
    experienceMatch: 'sih'
  },
  {
    id: 'wofo-assistant',
    specimenCode: 'SP-05',
    title: 'WOFO Enterprise Assistant',
    category: 'AI / RAG',
    filterGroup: 'ai',
    desc: 'Axios Hackathon project. A powerful offline-capable RAG-based enterprise knowledge assistant designed to securely query internal documentation using Gemini and Qdrant DB.',
    architectureThesis:
      'Bridges private internal knowledge bases and grounded retrieval via Qdrant vector indexing so engineering teams query sensitive documentation without hallucination.',
    highlights: [
      'Hybrid retrieval grounded in Qdrant vector database collections',
      'Context-aware query orchestration powered by Gemini 3 Flash',
      'Authenticated React + Node.js enterprise interface'
    ],
    tech: ['Gemini 3 Flash', 'Qdrant DB', 'React', 'Node.js'],
    relatedSkills: ['React / Next.js', 'Node.js', 'API Architecture'],
    image: '/projects/wofo.png',
    link: 'https://dune-perfume-42d.notion.site/WOFO-RAG-Based-Enterprise-Knowledge-Assistant-2d95191e15438004b3c2c9bd8ca441f2?source=copy_link',
    github: 'https://github.com/varun-ai69/Axios-hackathon',
    experienceMatch: 'wofo'
  },
  {
    id: 'coso-platform',
    specimenCode: 'SP-06',
    title: 'COSO Platform',
    category: 'FULLSTACK ENG',
    filterGroup: 'systems',
    desc: 'Campus wide social infrastructure with Role-Based Access Control and multi-layered data encryption mechanisms natively.',
    architectureThesis:
      'Constructs a multi-role campus communications backbone in Django REST Framework & PostgreSQL with layered data encryption and granular permission boundaries.',
    highlights: [
      'Role-Based Access Control across student organizations and admins',
      'Native multi-layered data encryption mechanisms',
      'PostgreSQL relational schema backed by Django REST Framework'
    ],
    tech: ['Django', 'PostgreSQL', 'Tailwind', 'DRF'],
    relatedSkills: ['Python / Django', 'PostgreSQL', 'API Architecture', 'Penetration Testing'],
    image: '/projects/COSO.png',
    link: '#',
    github: '#'
  }
];

export const experiences = [
  {
    type: 'INTERNSHIP',
    id: 'oaisis',
    title: 'AICTE Oasis Infobyte',
    role: 'Python Engineering Intern',
    period: '2024 - PRESENT',
    desc: 'Translating tactical logic into secure, production-ready system tools. Focused on GUI development (PyQt6) and thread-safe API architectures.',
    details: ['Secure Voice Command System', 'Tactical Password Engine', 'API Audit Integration'],
    icon: IoBriefcaseOutline
  },
  {
    type: 'HACKATHON',
    id: 'sahaay',
    title: 'GDG Autonomous Hacks 26 (Offline)',
    role: 'Top 10 Finalist — SaHaay Emergency Grid',
    period: 'JAN 2026',
    desc: 'Cloud-native, offline-first autonomous ambulance dispatch system designed to replace human guesswork with intelligent orchestration. Engineered custom GSM/SMS transport layer ("Clockless" state machine), Ripple Search Algorithm for progressive driver discovery, and Self-Healing Failover for race conditions. Integrated API for traffic signal pre-emption (Green Corridor).',
    details: ['<200ms Dispatch Latency', 'Node.js/Express', 'MongoDB', 'Ripple Search', 'GSM Failover'],
    github: 'https://github.com/DhruvGohel46/emergency-dispatch-system',
    icon: IoFlashOutline
  },
  {
    type: 'HACKATHON',
    id: 'agentic-quiz',
    title: 'GDG Autonomous Hacks 26 (Online)',
    role: 'Participant — Autonomous Knowledge Extractor',
    period: 'JAN 2026',
    desc: 'Developed an Agentic AI solution to transform educational content. Built an AI Agent that extracts key concepts automatically, organizes data hierarchically, generates unique quiz questions, and validates difficulty logic through self-checking mechanisms. Spearheaded the Frontend Architecture for intuitive knowledge visualization.',
    details: ['Agentic AI', 'React', 'Self-Checking Logic', 'Knowledge Visualization'],
    github: 'https://github.com/varun-ai69/Agentic---AI-',
    icon: IoHardwareChipOutline
  },
  {
    type: 'HACKATHON',
    id: 'railvision',
    title: 'Hack Innovate 2026',
    role: 'Top 6 Finalist — RailVision AI',
    period: 'FEB 2026',
    desc: 'Engineered a pipeline that ensures high visual fidelity while optimizing for computational efficiency for "Motion Blur Mitigation for High-Speed Wagon Monitoring". Utilized NAFNet (deblurring) and Real-ESRGAN (super-resolution). Optimized extraction logic to trigger OCR on every 5th frame.',
    details: ['52 FPS on RTX 2050', '96.2% OCR Accuracy', 'NAFNet & Real-ESRGAN', 'Strategic OCR Sampling'],
    github: 'https://github.com/DhruvGohel46/hack-innovate-2026',
    icon: IoTrophyOutline
  },
  {
    type: 'HACKATHON',
    id: 'wofo',
    title: 'Axios Hackathon',
    role: 'Participant — WOFO Enterprise Assistant',
    period: 'DEC 2025',
    desc: 'Built WOFO, a powerful RAG-based enterprise knowledge assistant. An offline-capable AI assistant designed to streamline enterprise knowledge management. Allows employees to instantly query internal documents and get accurate, context-aware answers without hallucination. Led the Frontend development and integrated secure Authentication.',
    details: ['RAG', 'Gemini 3 Flash', 'Qdrant Vector DB', 'React', 'Node.js'],
    github: 'https://github.com/varun-ai69/Axios-hackathon',
    blog: 'https://medium.com/@kushwahavarun988/wofo-rag-based-enterprise-knowledge-offline-assistant-302dc887933a',
    docs: 'https://dune-perfume-42d.notion.site/WOFO-RAG-Based-Enterprise-Knowledge-Assistant-2d95191e15438004b3c2c9bd8ca441f2?source=copy_link',
    youtube: 'https://youtu.be/T9rLANULhrg?si=7Q0lAvDePAo_sbBG',
    projectMatch: 'wofo-assistant',
    icon: IoChatbubblesOutline
  },
  {
    type: 'HACKATHON',
    id: 'sih',
    title: 'Smart India Hackathon',
    role: 'Participant (GTU Representative)',
    period: '2025',
    desc: 'Railway asset tracking and fault prediction system. Developed RailQR, a smart logistics platform using local AI models to scan QR codes on tracks and automatically parse, clean, and map asset telemetry database queries in offline scenarios.',
    details: ['RailQR Logistics', 'Python/Ollama', 'QR Metrics', 'React', 'Local AI Models'],
    projectMatch: 'railqr-logistics',
    icon: IoMedalOutline
  },
  {
    type: 'INTERNSHIP',
    id: 'happieloop',
    title: 'Happieloop Technologies',
    role: 'Cybersecurity Intern',
    period: 'MAY - JUN 2026',
    desc: 'Completed a one-month Cybersecurity Internship at Happieloop Technologies (18 May 2026 to 17 June 2026), certified by the company.',
    details: ['Cybersecurity', 'Certified Internship', '18 May - 17 Jun 2026'],
    icon: IoShieldCheckmarkOutline
  },
  {
    type: 'LEADERSHIP',
    id: 'fusion-fest',
    title: 'GTU-SET',
    role: 'Event Coordinator — Fusion Fest 2025',
    period: '2025',
    desc: 'Led Fusion Fest 2025, coordinating technical and cultural events and managing logistics and team scheduling for the university festival.',
    details: ['Event Management', 'Team Coordination', 'Logistics'],
    icon: IoPeopleOutline
  }
];

export const internships = experiences.filter(
  (e) => e.type === 'INTERNSHIP' || e.type === 'LEADERSHIP'
);

// Newest first
const hackathonOrder = ['railvision', 'sahaay', 'agentic-quiz', 'wofo', 'sih'];
export const hackathons = experiences
  .filter((e) => e.type === 'HACKATHON')
  .sort((a, b) => hackathonOrder.indexOf(a.id) - hackathonOrder.indexOf(b.id));

export const skills = [
  {
    id: 'sec',
    title: 'Security Research',
    skills: ['OS Security', 'Kernel Exploitation', 'Penetration Testing', 'Digital Forensics', 'Binary Analysis'],
  },
  {
    id: 'web',
    title: 'Systems & Web',
    skills: ['React / Next.js', 'Python / Django', 'PostgreSQL', 'Node.js', 'API Architecture'],
  },
  {
    id: 'tools',
    title: 'Tactical Tooling',
    skills: ['Metasploit', 'Wireshark', 'Burp Suite', 'GDB / OllyDbg', 'PowerShell'],
  }
];

export const achievements = [
  {
    id: 'nptel-python',
    title: 'NPTEL Python — Top 5%',
    institution: 'IIT Madras',
    score: '94% ELITE',
    image: '/Achivments/Joy of python.png',
    iconName: 'star'
  },
  {
    id: 'oracle-data',
    title: 'Oracle Data Platform',
    institution: 'ORACLE CERTIFIED',
    score: 'ASSOCIATE',
    image: '/Achivments/Oracle Foundation Associate.png',
    iconName: 'ribbon'
  },
  {
    id: 'nptel-cloud',
    title: 'NPTEL Cloud Computing',
    institution: 'IIT KHARAGPUR',
    score: '87% ELITE + SILVER',
    image: '/Achivments/NPTEL Cloud Computing.png',
    iconName: 'cloud'
  },
  {
    id: 'nptel-java',
    title: 'NPTEL Java',
    institution: 'IIT KHARAGPUR',
    score: '85% ELITE',
    image: '/Achivments/nptel_Java.png',
    iconName: 'code'
  },
  {
    id: 'happieloop-internship',
    title: 'Cybersecurity Internship',
    institution: 'HAPPIELOOP TECHNOLOGIES',
    score: 'COMPLETED',
    image: '/Achivments/happieloop-internship.png',
    iconName: 'ribbon'
  },
  {
    id: 'udemy-agentic-ai',
    title: 'Full Stack GenAI & Agentic AI',
    institution: 'UDEMY — HITESH CHOUDHARY, PIYUSH GARG',
    score: '32.5 HRS COMPLETED',
    image: '/Achivments/udemy-agentic-ai.png',
    iconName: 'sparkles'
  },
  {
    id: 'cisco-networking',
    title: 'Networking Basics',
    institution: 'CISCO NETWORKING ACADEMY',
    score: 'CERTIFIED',
    image: '/Achivments/cisco-networking-basics.png',
    iconName: 'globe'
  },
  {
    id: 'langsmith-fleet',
    title: 'Quickstart: LangSmith Fleet',
    institution: 'LANGCHAIN',
    score: 'CERTIFIED',
    image: '/Achivments/langsmith-fleet.png',
    iconName: 'code'
  }
];
