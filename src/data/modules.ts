export interface ModuleInfo {
  id: number
  slug: string
  title: string
  subtitle: string
  icon: string
  color: 'purple' | 'cyan' | 'green' | 'pink' | 'yellow' | 'orange'
  xp: number
  topics: string[]
  duration: string
}

export const MODULES: ModuleInfo[] = [
  {
    id: 1,
    slug: 'modularidad',
    title: 'Modularidad Avanzada',
    subtitle: 'ES Modules, barrel pattern, dynamic imports',
    icon: '🧩',
    color: 'purple',
    xp: 100,
    topics: ['ES Modules', 'Barrel Pattern', 'Dynamic Imports', 'Separación de responsabilidades'],
    duration: '45 min',
  },
  {
    id: 2,
    slug: 'asincronia',
    title: 'Asincronía Profunda',
    subtitle: 'Event loop, Promises, async/await, AbortController',
    icon: '⚡',
    color: 'cyan',
    xp: 120,
    topics: ['Event Loop', 'Promise Chaining', 'async/await', 'AbortController', 'Race Conditions'],
    duration: '60 min',
  },
  {
    id: 3,
    slug: 'eventos-validacion',
    title: 'Eventos y Validación',
    subtitle: 'CustomEvents, pub/sub, validación schema runtime',
    icon: '🎯',
    color: 'green',
    xp: 110,
    topics: ['CustomEvent API', 'Pub/Sub Pattern', 'Schema Validation', 'Error Handling'],
    duration: '50 min',
  },
  {
    id: 4,
    slug: 'fullstack',
    title: 'Integración Full Stack',
    subtitle: 'REST API, fetch patterns, CORS, Express',
    icon: '🔗',
    color: 'pink',
    xp: 130,
    topics: ['REST Design', 'Fetch avanzado', 'CORS', 'Express.js', 'Middleware'],
    duration: '75 min',
  },
  {
    id: 5,
    slug: 'actions',
    title: 'GitHub Actions & CI/CD',
    subtitle: 'Workflows, secrets, deploy automático a Vercel',
    icon: '🚀',
    color: 'yellow',
    xp: 140,
    topics: ['Workflows YAML', 'Triggers & Events', 'Secrets', 'Deploy a Vercel', 'Matrix builds'],
    duration: '65 min',
  },
  {
    id: 6,
    slug: 'ia-automatizacion',
    title: 'IA + Automatización',
    subtitle: 'Ollama/Hermes 3 local + demo Groq en browser',
    icon: '🤖',
    color: 'orange',
    xp: 200,
    topics: ['Ollama local', 'Hermes 3', 'Groq API', 'Agentes de deploy', 'LLM-driven CI/CD'],
    duration: '90 min',
  },
]

export const COLOR_MAP = {
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
    glow: 'neon-border-purple',
    gradient: 'from-purple-500 to-pink-500',
    tag: 'bg-purple-500/20 text-purple-300',
    badge: 'bg-purple-500',
  },
  cyan: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
    glow: 'neon-border-cyan',
    gradient: 'from-cyan-500 to-blue-500',
    tag: 'bg-cyan-500/20 text-cyan-300',
    badge: 'bg-cyan-500',
  },
  green: {
    bg: 'bg-green-500/10',
    border: 'border-green-500/30',
    text: 'text-green-400',
    glow: 'neon-border-green',
    gradient: 'from-green-500 to-emerald-500',
    tag: 'bg-green-500/20 text-green-300',
    badge: 'bg-green-500',
  },
  pink: {
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/30',
    text: 'text-pink-400',
    glow: '',
    gradient: 'from-pink-500 to-rose-500',
    tag: 'bg-pink-500/20 text-pink-300',
    badge: 'bg-pink-500',
  },
  yellow: {
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    text: 'text-yellow-400',
    glow: '',
    gradient: 'from-yellow-500 to-orange-500',
    tag: 'bg-yellow-500/20 text-yellow-300',
    badge: 'bg-yellow-500',
  },
  orange: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    text: 'text-orange-400',
    glow: '',
    gradient: 'from-orange-500 to-red-500',
    tag: 'bg-orange-500/20 text-orange-300',
    badge: 'bg-orange-500',
  },
}
