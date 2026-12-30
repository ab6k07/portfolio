export const SKILL_GROUPS = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frontend & Backend',
    skills: ['React', 'Vite', 'Node.js', 'Express', 'FastAPI', 'REST APIs', 'Leaflet'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['Microsoft Azure', 'AWS', 'Docker', 'Kubernetes', 'Git', 'GitHub', 'Vercel', 'Render'],
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'SQLite', 'MongoDB'],
  },
  {
    title: 'AI & LLMs',
    skills: ['Generative AI', 'LLM API Integration', 'Prompt Engineering', 'Ollama'],
  },
]

// Truthful skill→project mapping drawn from the resume and the source repos.
// Only skills that appear in SKILL_GROUPS are referenced here.
export const PROJECT_SKILLS = {
  cloudlens: [
    'Python',
    'FastAPI',
    'REST APIs',
    'SQLite',
    'Microsoft Azure',
    'AWS',
    'Docker',
    'Git',
    'GitHub',
  ],
  cloudfit: ['React', 'Node.js', 'Express', 'REST APIs', 'SQLite', 'Git', 'GitHub'],
  collegecompass: [
    'React',
    'Node.js',
    'Express',
    'MongoDB',
    'Leaflet',
    'Git',
    'GitHub',
  ],
  civicresolve: ['Generative AI', 'LLM API Integration'],
  personalai: ['Python', 'Generative AI', 'LLM API Integration', 'Ollama'],
}

export const PROJECTS = [
  {
    id: 'cloudlens',
    name: 'CloudLens',
    status: 'Published',
    link: 'https://github.com/ab6k07/Multi-cloud-resource',
  },
  {
    id: 'cloudfit',
    name: 'CloudFit',
    status: 'Published',
    link: 'https://github.com/ab6k07/cloudfit',
  },
  {
    id: 'collegecompass',
    name: 'CollegeCompass',
    status: 'Published (team of three)',
    link: 'https://github.com/Shreyas4722/college-compass-v2',
  },
  { id: 'civicresolve', name: 'CivicResolve', status: 'In progress (capstone)', link: null },
  { id: 'personalai', name: 'Personal AI Assistant', status: 'Local build', link: null },
]

// Reverse index: skill -> project ids that use it.
export function buildSkillToProjects() {
  const map = {}
  for (const [pid, skills] of Object.entries(PROJECT_SKILLS)) {
    for (const skill of skills) {
      if (!map[skill]) map[skill] = []
      map[skill].push(pid)
    }
  }
  return map
}

export const SKILL_TO_PROJECTS = buildSkillToProjects()
