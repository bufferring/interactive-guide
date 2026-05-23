import React from 'react'
import { MODULES, COLOR_MAP } from '../data/modules'
import { CheckCircle2, Lock, ChevronRight, Star, Zap } from 'lucide-react'

interface SidebarProps {
  activeModule: number
  completed: number[]
  totalXP: number
  onSelect: (id: number) => void
}

export default function Sidebar({ activeModule, completed, totalXP, onSelect }: SidebarProps) {
  const maxXP = MODULES.reduce((s, m) => s + m.xp, 0)

  return (
    <aside className="w-72 flex-shrink-0 flex flex-col h-full border-r border-white/10 bg-dark-800/80 backdrop-blur-xl overflow-y-auto">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold">
            U3
          </div>
          <span className="font-bold text-white text-sm">Conceptos Avanzados</span>
        </div>
        <p className="text-xs text-slate-500 mt-1">Unidad 3 · Guía Interactiva</p>

        <div className="mt-4">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-400 flex items-center gap-1">
              <Star size={11} className="text-yellow-400" /> XP Total
            </span>
            <span className="text-yellow-400 font-bold">{totalXP} / {maxXP}</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${(totalXP / maxXP) * 100}%`,
                background: 'linear-gradient(90deg, #a855f7, #f472b6)',
              }}
            />
          </div>
          <div className="flex justify-between text-xs mt-1">
            <span className="text-slate-500">{completed.length}/{MODULES.length} módulos</span>
            <span className="text-slate-500">{Math.round((totalXP / maxXP) * 100)}%</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {MODULES.map(mod => {
          const isActive = activeModule === mod.id
          const isDone = completed.includes(mod.id)
          const c = COLOR_MAP[mod.color]

          return (
            <button
              key={mod.id}
              onClick={() => onSelect(mod.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-200 group sidebar-item ${
                isActive
                  ? `${c.bg} ${c.border} active`
                  : 'border-transparent hover:bg-white/5 hover:border-white/10'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 border ${
                  isActive ? `${c.border} ${c.bg}` : 'border-white/10 bg-white/5'
                }`}
              >
                {mod.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold ${isActive ? c.text : 'text-slate-500'}`}>
                    M{mod.id}
                  </span>
                  {isDone && <CheckCircle2 size={11} className="text-green-400" />}
                </div>
                <p className={`text-sm font-medium truncate ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>
                  {mod.title}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span className={`text-xs font-bold flex items-center gap-0.5 ${c.text}`}>
                  <Zap size={10} />{mod.xp}
                </span>
                {isActive && <ChevronRight size={13} className={c.text} />}
              </div>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="glass rounded-xl p-3 text-center">
          <p className="text-xs text-slate-400">Made with 💜 para devs 2026</p>
        </div>
      </div>
    </aside>
  )
}
