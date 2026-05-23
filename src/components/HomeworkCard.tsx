import React, { useState, useEffect } from 'react'
import { BookOpen, CheckSquare, Square, Trophy, ExternalLink } from 'lucide-react'

interface Task {
  id: string
  text: string
  detail?: string
}

interface HomeworkCardProps {
  moduleId: number
  title: string
  description: string
  tasks: Task[]
  deliverable: string
  dueLabel?: string
  color?: string
  resources?: { label: string; url: string }[]
}

export default function HomeworkCard({
  moduleId,
  title,
  description,
  tasks,
  deliverable,
  dueLabel,
  color = 'purple',
  resources,
}: HomeworkCardProps) {
  const storageKey = `homework-m${moduleId}`
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const colorMap: Record<string, { border: string; bg: string; text: string; accent: string }> = {
    purple: { border: 'border-purple-500/30', bg: 'bg-purple-500/5', text: 'text-purple-400', accent: 'bg-purple-500' },
    cyan: { border: 'border-cyan-500/30', bg: 'bg-cyan-500/5', text: 'text-cyan-400', accent: 'bg-cyan-500' },
    green: { border: 'border-green-500/30', bg: 'bg-green-500/5', text: 'text-green-400', accent: 'bg-green-500' },
    pink: { border: 'border-pink-500/30', bg: 'bg-pink-500/5', text: 'text-pink-400', accent: 'bg-pink-500' },
    yellow: { border: 'border-yellow-500/30', bg: 'bg-yellow-500/5', text: 'text-yellow-400', accent: 'bg-yellow-500' },
    orange: { border: 'border-orange-500/30', bg: 'bg-orange-500/5', text: 'text-orange-400', accent: 'bg-orange-500' },
  }
  const c = colorMap[color] || colorMap.purple

  useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    if (saved) setChecked(JSON.parse(saved))
  }, [storageKey])

  const toggle = (id: string) => {
    const next = { ...checked, [id]: !checked[id] }
    setChecked(next)
    localStorage.setItem(storageKey, JSON.stringify(next))
  }

  const done = tasks.filter(t => checked[t.id]).length
  const progress = Math.round((done / tasks.length) * 100)

  return (
    <div className={`rounded-2xl border ${c.border} ${c.bg} p-6 space-y-4`}>
      <div className="flex items-start justify-between">
        <div>
          <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-1 ${c.text}`}>
            <BookOpen size={12} />
            Tarea para la casa
          </div>
          <h3 className="font-bold text-white text-lg">{title}</h3>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1.5">
            <Trophy size={14} className={c.text} />
            <span className={`text-sm font-bold ${c.text}`}>{done}/{tasks.length}</span>
          </div>
          {dueLabel && (
            <span className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded-full">{dueLabel}</span>
          )}
        </div>
      </div>

      <p className="text-slate-300 text-sm leading-relaxed">{description}</p>

      <div className="relative">
        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
          <span>Progreso</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full ${c.accent} rounded-full transition-all duration-500`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-2">
        {tasks.map(task => (
          <div
            key={task.id}
            className="flex items-start gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-all group"
            onClick={() => toggle(task.id)}
          >
            <div className="mt-0.5 flex-shrink-0">
              {checked[task.id] ? (
                <CheckSquare size={16} className={c.text} />
              ) : (
                <Square size={16} className="text-slate-500 group-hover:text-slate-300 transition-colors" />
              )}
            </div>
            <div>
              <span className={`text-sm ${checked[task.id] ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                {task.text}
              </span>
              {task.detail && (
                <p className="text-xs text-slate-500 mt-0.5">{task.detail}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-white/5 border border-white/10">
        <span className="text-xs font-semibold text-slate-400 block mb-1">📦 Entregable:</span>
        <span className="text-sm text-slate-300">{deliverable}</span>
      </div>

      {resources && resources.length > 0 && (
        <div>
          <span className="text-xs font-semibold text-slate-400 block mb-2">📚 Recursos útiles:</span>
          <div className="flex flex-wrap gap-2">
            {resources.map((r, i) => (
              <a
                key={i}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-all"
              >
                <ExternalLink size={11} />
                {r.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
