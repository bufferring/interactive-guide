import React, { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import { MODULES } from './data/modules'
import M1_Modularidad from './modules/M1_Modularidad'
import M2_Asincronia from './modules/M2_Asincronia'
import M3_EventosValidacion from './modules/M3_EventosValidacion'
import M4_FullStack from './modules/M4_FullStack'
import M5_Actions from './modules/M5_Actions'
import M6_IA from './modules/M6_IA'
import { Menu, X, Trophy, Zap, Star, RotateCcw } from 'lucide-react'

const STORAGE_KEY = 'u3-completed-modules'
const XP_KEY = 'u3-total-xp'

const pageVariants = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

const pageTransition = { duration: 0.3, ease: 'easeOut' }

function AllCompleteScreen({ totalXp, onReset }: { totalXp: number; onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 py-16"
    >
      <div className="text-7xl mb-6 animate-bounce">🎓</div>
      <h1 className="text-4xl font-extrabold text-white mb-3">
        ¡Unidad 3{' '}
        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
          completada!
        </span>
      </h1>
      <p className="text-slate-400 text-lg mb-8 max-w-md">
        Completaste los 6 módulos. Modularidad, asincronía, eventos, full stack, CI/CD e IA. Eso es legit.
      </p>
      <div className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 mb-10">
        <Star size={24} className="text-yellow-400" fill="currentColor" />
        <div className="text-left">
          <p className="text-xs text-yellow-400 font-semibold uppercase tracking-wider">XP Total obtenido</p>
          <p className="text-3xl font-extrabold text-white">{totalXp} XP</p>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10">
        {MODULES.map(mod => (
          <div key={mod.id} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-3xl">{mod.icon}</span>
            <p className="text-xs text-slate-400 text-center leading-tight">{mod.title}</p>
            <span className="text-xs font-bold text-green-400">+{mod.xp} XP ✓</span>
          </div>
        ))}
      </div>
      <button
        onClick={onReset}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-slate-300 text-sm font-semibold hover:bg-white/20 transition-all"
      >
        <RotateCcw size={15} /> Resetear progreso
      </button>
    </motion.div>
  )
}

function CompletionToast({ module: mod, onClose }: { module: typeof MODULES[0]; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-up">
      <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-dark-800 border border-green-500/30 shadow-2xl shadow-green-500/10 max-w-sm">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-2xl flex-shrink-0">
          {mod.icon}
        </div>
        <div>
          <p className="text-xs text-green-400 font-semibold uppercase tracking-wider">Módulo completado</p>
          <p className="text-white font-bold">{mod.title}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <Zap size={12} className="text-yellow-400" />
            <span className="text-yellow-400 text-xs font-bold">+{mod.xp} XP</span>
          </div>
        </div>
        <button onClick={onClose} className="text-slate-500 hover:text-slate-300 transition-colors ml-2">
          <X size={16} />
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [activeModule, setActiveModule] = useState(1)
  const [completed, setCompleted] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  })
  const [totalXp, setTotalXp] = useState<number>(() => {
    return parseInt(localStorage.getItem(XP_KEY) || '0', 10)
  })
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toast, setToast] = useState<typeof MODULES[0] | null>(null)
  const [showComplete, setShowComplete] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleComplete = (moduleId: number) => {
    if (completed.includes(moduleId)) return
    const mod = MODULES.find(m => m.id === moduleId)!
    const next = [...completed, moduleId]
    const xpGained = mod.xp
    setCompleted(next)
    setTotalXp(prev => {
      const newXp = prev + xpGained
      localStorage.setItem(XP_KEY, String(newXp))
      return newXp
    })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setToast(mod)
    if (moduleId < MODULES.length) {
      setTimeout(() => setActiveModule(moduleId + 1), 800)
    } else {
      setTimeout(() => setShowComplete(true), 1200)
    }
  }

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(XP_KEY)
    setCompleted([])
    setTotalXp(0)
    setShowComplete(false)
    setActiveModule(1)
  }

  const handleSelectModule = (id: number) => {
    setActiveModule(id)
    setSidebarOpen(false)
    setShowComplete(false)
    setTimeout(() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' }), 50)
  }

  const currentMod = MODULES.find(m => m.id === activeModule)!
  const progressPct = Math.round((completed.length / MODULES.length) * 100)
  const totalPossibleXp = MODULES.reduce((sum, m) => sum + m.xp, 0)

  const moduleComponents: Record<number, React.ReactNode> = {
    1: <M1_Modularidad onComplete={() => handleComplete(1)} />,
    2: <M2_Asincronia onComplete={() => handleComplete(2)} />,
    3: <M3_EventosValidacion onComplete={() => handleComplete(3)} />,
    4: <M4_FullStack onComplete={() => handleComplete(4)} />,
    5: <M5_Actions onComplete={() => handleComplete(5)} />,
    6: <M6_IA onComplete={() => handleComplete(6)} />,
  }

  return (
    <div className="min-h-screen bg-dark-900 text-white flex">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full z-30 w-72 transition-transform duration-300
        lg:relative lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <Sidebar
          activeModule={activeModule}
          completed={completed}
          totalXP={totalXp}
          onSelect={handleSelectModule}
        />
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-10 flex items-center gap-3 px-4 py-3 bg-dark-900/90 backdrop-blur border-b border-white/5">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl hover:bg-white/10 transition-colors"
          >
            <Menu size={20} />
          </button>

          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="text-2xl">{currentMod.icon}</span>
            <div className="min-w-0">
              <p className="text-xs text-slate-500 font-mono">Módulo {currentMod.id}</p>
              <h1 className="text-base font-bold text-white truncate">{currentMod.title}</h1>
            </div>
            {completed.includes(activeModule) && (
              <span className="flex-shrink-0 text-xs font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full">
                ✓ completado
              </span>
            )}
          </div>

          {/* Progress mini */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Trophy size={14} className="text-yellow-400" />
              <span className="font-bold text-yellow-400">{totalXp}</span>
              <span>/ {totalPossibleXp} XP</span>
            </div>
            <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full transition-all duration-700"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-xs text-slate-400 font-mono">{progressPct}%</span>
          </div>
        </header>

        {/* Module content */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <AnimatePresence mode="wait">
              {showComplete ? (
                <AllCompleteScreen key="complete" totalXp={totalXp} onReset={handleReset} />
              ) : (
                <motion.div key={activeModule} variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                  {moduleComponents[activeModule]}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Completion toast */}
      {toast && (
        <CompletionToast module={toast} onClose={() => setToast(null)} />
      )}
    </div>
  )
}
