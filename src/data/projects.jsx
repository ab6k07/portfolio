export const PROJECT_ORDER = [
  'cloudlens',
  'cloudfit',
  'collegecompass',
  'civicresolve',
  'personalai',
];

export const PROJECT_CASE_STUDIES = {
  cloudlens: {
    id: 'cloudlens',
    name: 'CloudLens',
    status: 'Published',
    link: 'https://github.com/ab6k07/Multi-cloud-resource',
    role: 'Sole developer',
    oneLiner:
      'A multi-cloud resource management and cost optimization framework for AWS, Azure and Google Cloud.',
    problem:
      'Organizations running workloads across several clouds have no single view of what they own and what it costs. Every provider has its own console, billing format and pricing model, so idle instances, unattached disks and oversized machines go unnoticed while money leaks away.',
    approach:
      'I built CloudLens as a framework rather than a single script: provider adapters fetch and normalize resources/costs into a common schema, a rules engine detects waste and estimates savings, and a budget engine tracks month-to-date spend. Both the CLI and the Streamlit dashboard are thin consumers of the same public API — neither contains business logic. It runs offline in demo mode (sample data, no credentials) and can connect to a real AWS account in strictly read-only mode.',
    result:
      'Multi-cloud cost and resource visibility in a single framework, with waste detection and savings estimates.',
    tech: ['Python', 'Streamlit', 'REST APIs', 'SQLAlchemy', 'Microsoft Azure', 'AWS', 'Docker', 'Git', 'GitHub'],
    challenges: [
      'Normalizing each provider’s native resource-type/state strings into one common vocabulary.',
      'Azure and GCP billing are CSV-driven with column names that vary by export format, so mapping had to be explicit and configurable.',
      "Storage resources sourced from CSV default to $0/hour until a size column is parsed, so savings estimates needed clear caveats.",
    ],
    diagram: (
      <svg
        className="w-full h-auto"
        viewBox="0 0 700 300"
        role="img"
        aria-label="CloudLens architecture"
      >
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
          </marker>
        </defs>
        {/* Nodes */}
        <g className="text-foreground/90">
          <rect x="20" y="40" width="260" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="150" y="72" textAnchor="middle" fontSize="13" fontWeight="600">Provider Adapters</text>
          <text x="150" y="88" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">AWS · Azure · GCP · Demo</text>

          <rect x="380" y="40" width="150" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="455" y="72" textAnchor="middle" fontSize="13" fontWeight="600">Normalizer</text>
          <text x="455" y="88" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Common schema</text>

          <rect x="550" y="40" width="130" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="615" y="72" textAnchor="middle" fontSize="13" fontWeight="600">Storage</text>
          <text x="615" y="88" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">SQLite via SQLAlchemy</text>

          <rect x="20" y="160" width="260" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="150" y="192" textAnchor="middle" fontSize="13" fontWeight="600">Rules Engine</text>
          <text x="150" y="208" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Recommendations · savings · alerts</text>

          <rect x="300" y="160" width="200" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="400" y="192" textAnchor="middle" fontSize="13" fontWeight="600">Budget Engine</text>
          <text x="400" y="208" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">MTD spend · alerts · forecast</text>

          <rect x="520" y="160" width="160" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="600" y="192" textAnchor="middle" fontSize="13" fontWeight="600">CLI & Dashboard</text>
          <text x="600" y="208" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Consumers of CloudLens API</text>
        </g>
        {/* Arrows */}
        <line x1="280" y1="70" x2="380" y2="70" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="530" y1="70" x2="550" y2="70" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="150" y1="100" x2="150" y2="160" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="400" y1="100" x2="400" y2="160" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="400" y1="220" x2="520" y2="220" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
      </svg>
    ),
  },
  cloudfit: {
    id: 'cloudfit',
    name: 'CloudFit',
    status: 'Published',
    link: 'https://github.com/ab6k07/cloudfit',
    role: 'Sole developer',
    oneLiner:
      'An enterprise full-stack AI cloud service recommender comparing AWS, Azure and GCP.',
    problem:
      'Enterprises need to compare AWS, Azure and GCP services for a workload while weighing cost, scalability, deployment risk and compliance — parsing unstructured requirements into a comparable recommendation is slow and error-prone.',
    approach:
      'I built a full-stack platform pairing a deterministic multi-dimensional cost/scoring engine with an AI Solutions Architect (Google Gemini with a heuristic fallback for zero-config use). It parses unstructured requirements via natural language, generates a 7-layer architecture blueprint, and supports real-time advisor Q&A. React + Vite frontend, Express backend, with SQLite (local) or PostgreSQL (production) for persistent analysis history.',
    result:
      'Deterministic cost/scoring engine with AI-generated architecture recommendations and real-time advisor Q&A.',
    tech: ['React', 'Node.js', 'Express', 'REST APIs', 'SQLite', 'Git', 'GitHub'],
    challenges: [
      'Making the scoring engine deterministic and mathematically grounded across compute, databases, storage, load balancing and compliance multipliers.',
      'Providing a reliable heuristic architect fallback so the app works 100% without an API key.',
      'Keeping real-time weight sliders and KPI score cards responsive while recalculating scores.',
    ],
    diagram: (
      <svg
        className="w-full h-auto"
        viewBox="0 0 700 300"
        role="img"
        aria-label="CloudFit architecture"
      >
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
          </marker>
        </defs>
        <g className="text-foreground/90">
          <rect x="20" y="40" width="260" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="150" y="72" textAnchor="middle" fontSize="13" fontWeight="600">React + Vite Frontend</text>
          <text x="150" y="88" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Requirements form · sliders · diagrams</text>

          <rect x="380" y="40" width="150" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="455" y="72" textAnchor="middle" fontSize="13" fontWeight="600">Express API</text>
          <text x="455" y="88" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">REST endpoints /api/*</text>

          <rect x="550" y="40" width="130" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="615" y="72" textAnchor="middle" fontSize="13" fontWeight="600">Scoring Engine</text>
          <text x="615" y="88" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Cost / risk / scalability</text>

          <rect x="20" y="160" width="260" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="150" y="192" textAnchor="middle" fontSize="13" fontWeight="600">AI Solutions Architect</text>
          <text x="150" y="208" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Gemini · heuristic fallback</text>

          <rect x="300" y="160" width="200" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="400" y="192" textAnchor="middle" fontSize="13" fontWeight="600">Database</text>
          <text x="400" y="208" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">SQLite · PostgreSQL</text>

          <rect x="520" y="160" width="160" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="600" y="192" textAnchor="middle" fontSize="13" fontWeight="600">History Drawer</text>
          <text x="600" y="208" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Reload · delete analyses</text>
        </g>
        <line x1="280" y1="70" x2="380" y2="70" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="530" y1="70" x2="550" y2="70" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="150" y1="100" x2="150" y2="160" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="400" y1="100" x2="400" y2="160" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="400" y1="220" x2="520" y2="220" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
      </svg>
    ),
  },
  collegecompass: {
    id: 'collegecompass',
    name: 'CollegeCompass',
    status: 'Published (team of three)',
    link: 'https://github.com/Shreyas4722/college-compass-v2',
    role: 'Co-developed in a team of three',
    oneLiner:
      'Campus map, walking directions, schools and faculty directory for Alliance University’s Central Campus.',
    problem:
      "Students and visitors at Alliance University’s Central Campus needed a single place to find buildings, get walking directions, look up faculty and schools, and explore a 360° campus tour — with offline support for key data.",
    approach:
      'I was part of a team of three and personally built all the features: a campus map drawn from OpenStreetMap, walking directions using Dijkstra’s algorithm over a graph of 333 nodes and 349 edges, a searchable directory of 489 faculty members and 19 schools, a 360° campus tour with 100 scenes linked to the map, offline support for place/school/faculty data, and a map editor for pinning places by click or GPS.',
    result:
      'Campus map with walking directions (Dijkstra over 333 nodes / 349 edges), faculty and school directory, and 360° tour — built offline-first.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Leaflet', 'Git', 'GitHub'],
    challenges: [
      'Triangulating building positions from 360° tour aerial panoramas — good to about 25 m, labelled as approximate.',
      'Computing shortest walking routes along mapped paths with turn-by-turn steps.',
      'Keeping the place list, campus outline, schools and faculty list usable offline after the first visit.',
    ],
    diagram: (
      <svg
        className="w-full h-auto"
        viewBox="0 0 700 300"
        role="img"
        aria-label="CollegeCompass architecture"
      >
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
          </marker>
        </defs>
        <g className="text-foreground/90">
          <rect x="20" y="40" width="260" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="150" y="72" textAnchor="middle" fontSize="13" fontWeight="600">React Client</text>
          <text x="150" y="88" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Map · directions · tour · directories</text>

          <rect x="380" y="40" width="150" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="455" y="72" textAnchor="middle" fontSize="13" fontWeight="600">Node + Express API</text>
          <text x="455" y="88" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">REST endpoints /api/*</text>

          <rect x="550" y="40" width="130" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="615" y="72" textAnchor="middle" fontSize="13" fontWeight="600">MongoDB</text>
          <text x="615" y="88" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Places · faculty · schools</text>

          <rect x="20" y="160" width="260" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="150" y="192" textAnchor="middle" fontSize="13" fontWeight="600">OpenStreetMap</text>
          <text x="150" y="208" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Campus outline · paths · GeoJSON</text>

          <rect x="300" y="160" width="200" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="400" y="192" textAnchor="middle" fontSize="13" fontWeight="600">Routing Engine</text>
          <text x="400" y="208" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">Dijkstra over 333 nodes / 349 edges</text>

          <rect x="520" y="160" width="160" height="60" rx="8" fill="transparent" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
          <text x="600" y="192" textAnchor="middle" fontSize="13" fontWeight="600">360° Tour</text>
          <text x="600" y="208" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.9">100 scenes linked to map</text>
        </g>
        <line x1="280" y1="70" x2="380" y2="70" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="530" y1="70" x2="550" y2="70" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="150" y1="100" x2="150" y2="160" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="400" y1="100" x2="400" y2="160" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="400" y1="220" x2="520" y2="220" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" markerEnd="url(#arrow)" />
      </svg>
    ),
  },
  civicresolve: {
    id: 'civicresolve',
    name: 'CivicResolve',
    status: 'In progress (capstone)',
    link: null,
    role: 'Sole developer',
    oneLiner:
      'An AI civic issue reporting platform that categorises, prioritises, routes and tracks citizen reports.',
    problem:
      'Citizen civic issue reports need to be categorised, prioritised, routed to the right department and tracked from Pending to Resolved — today that triage is slow and manual.',
    approach:
      'I am developing a platform that categorises and prioritises citizen reports, routes them to departments and tracks status from Pending to Resolved. I am designing a distributed, cloud-based architecture with an AI assistant that helps citizens file reports. This is my final-year capstone (2026 – Present).',
    result:
      'Capstone in progress — architecture and AI filing assistant under development.',
    tech: ['Generative AI', 'LLM API Integration'],
    challenges: [
      'Designing a distributed, cloud-based architecture that scales across departments.',
      'Building an AI assistant that guides citizens through filing accurate reports.',
      'Ensuring reliable status transitions from Pending to Resolved with audit trails.',
    ],
    diagram: null,
  },
  personalai: {
    id: 'personalai',
    name: 'Personal AI Assistant',
    status: 'Local build',
    link: null,
    role: 'Sole developer',
    oneLiner:
      'A local LLM assistant on macOS, built with OpenJarvis and Ollama.',
    problem:
      'Running a capable AI assistant locally on a MacBook, without sending data to a cloud provider, and extending it with personal integrations.',
    approach:
      'I set up a local LLM assistant on a MacBook using OpenJarvis and Ollama, and am extending it with Gmail and Calendar integration, voice control and a daily digest. This runs entirely on-device.',
    result:
      'Local LLM assistant running entirely on-device, with Gmail/Calendar and voice-control extensions in progress.',
    tech: ['Python', 'Generative AI', 'LLM API Integration', 'Ollama'],
    challenges: [
      'Running LLMs locally with acceptable latency on consumer hardware.',
      'Integrating Gmail and Calendar securely with local credentials.',
      'Adding reliable voice control and a daily digest workflow.',
    ],
    diagram: null,
  },
};
