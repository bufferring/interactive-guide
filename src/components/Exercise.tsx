import React, { useState } from 'react'
import { CheckCircle2, XCircle, Lightbulb, ChevronDown, ChevronUp, Zap } from 'lucide-react'

interface Option {
  id: string
  text: string
}

interface ExerciseProps {
  id: string
  title: string
  description: string
  type: 'multiple' | 'checklist' | 'order'
  options: Option[]
  correct: string[]
  explanation: string
  hint?: string
  color?: string
}

export default function Exercise({
  id,
  title,
  description,
  type,
  options,
  correct,
  explanation,
  hint,
  color = 'purple',
}: ExerciseProps) {
  const [selected, setSelected] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const storageKey = `exercise-${id}`

  const colorMap: Record<string, string> = {
    purple: 'border-purple-500/40 bg-purple-500/5',
    cyan: 'border-cyan-500/40 bg-cyan-500/5',
    green: 'border-green-500/40 bg-green-500/5',
    pink: 'border-pink-500/40 bg-pink-500/5',
    yellow: 'border-yellow-500/40 bg-yellow-500/5',
    orange: 'border-orange-500/40 bg-orange-500/5',
  }
  const accentMap: Record<string, string> = {
    purple: 'text-purple-400',
    cyan: 'text-cyan-400',
    green: 'text-green-400',
    pink: 'text-pink-400',
    yellow: 'text-yellow-400',
    orange: 'text-orange-400',
  }
  const selectedMap: Record<string, string> = {
    purple: 'border-purple-400/60 bg-purple-500/15 text-purple-200',
    cyan: 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200',
    green: 'border-green-400/60 bg-green-500/15 text-green-200',
    pink: 'border-pink-400/60 bg-pink-500/15 text-pink-200',
    yellow: 'border-yellow-400/60 bg-yellow-500/15 text-yellow-200',
    orange: 'border-orange-400/60 bg-orange-500/15 text-orange-200',
  }
  const dotMap: Record<string, string> = {
    purple: 'border-purple-400 bg-purple-400',
    cyan: 'border-cyan-400 bg-cyan-400',
    green: 'border-green-400 bg-green-400',
    pink: 'border-pink-400 bg-pink-400',
    yellow: 'border-yellow-400 bg-yellow-400',
    orange: 'border-orange-400 bg-orange-400',
  }

  React.useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      const { selected: s, submitted: sub } = JSON.parse(saved)
      setSelected(s)
      setSubmitted(sub)
    }
  }, [storageKey])

  const toggle = (optId: string) => {
    if (submitted) return
    if (type === 'multiple') {
      setSelected([optId])
    } else {
      setSelected((prev: string[]) =>
        prev.includes(optId) ? prev.filter((x: string) => x !== optId) : [...prev, optId]
      )
    }
  }

  const isCorrect = () => {
    if (selected.length !== correct.length) return false
    return correct.every(c => selected.includes(c))
  }

  const handleSubmit = () => {
    if (!selected.length) return
    setSubmitted(true)
    setShowExplanation(true)
    localStorage.setItem(storageKey, JSON.stringify({ selected, submitted: true }))
  }

  const handleReset = () => {
    setSelected([])
    setSubmitted(false)
    setShowExplanation(false)
    localStorage.removeItem(storageKey)
  }

  const correct_ = submitted && isCorrect()
  const wrong = submitted && !isCorrect()

  return (
    <div className={`rounded-2xl border p-5 ${colorMap[color] || colorMap.purple} animate-fade-up`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-1 ${accentMap[color] || accentMap.purple}`}>
            <Zap size={12} />
            Ejercicio Práctico
          </div>
          <h3 className="font-bold text-white text-base">{title}</h3>
        </div>
        {submitted && (
          <div className={`flex items-center gap-1.5 text-sm font-semibold ${correct_ ? 'text-green-400' : 'text-red-400'}`}>
            {correct_ ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            {correct_ ? '¡Correcto!' : 'Casi...'}
          </div>
        )}
      </div>

      <p className="text-slate-300 text-sm mb-4 leading-relaxed">{description}</p>

      <div className="space-y-2">
        {options.map(opt => {
          const isSelected = selected.includes(opt.id)
          const isRight = correct.includes(opt.id)
          let optClass =
            'flex items-center gap-3 p-3 rounded-xl border text-sm cursor-pointer transition-all '
          if (submitted) {
            if (isRight) optClass += 'border-green-500/60 bg-green-500/10 text-green-300'
            else if (isSelected && !isRight)
              optClass += 'border-red-500/60 bg-red-500/10 text-red-300'
            else optClass += 'border-white/5 text-slate-500'
          } else {
            optClass += isSelected
              ? (selectedMap[color] || selectedMap.purple)
              : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10'
          }

          return (
            <div key={opt.id} className={optClass} onClick={() => toggle(opt.id)}>
              <div
                className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                  submitted
                    ? isRight
                      ? 'border-green-400'
                      : isSelected
                      ? 'border-red-400'
                      : 'border-slate-600'
                    : isSelected
                    ? (dotMap[color] || dotMap.purple)
                    : 'border-slate-500'
                }`}
              >
                {isSelected && !submitted && (
                  <div className="w-2 h-2 rounded-full bg-dark-900" />
                )}
                {submitted && isRight && <CheckCircle2 size={10} className="text-green-400" />}
              </div>
              <span>{opt.text}</span>
            </div>
          )
        })}
      </div>

      {hint && (
        <button
          onClick={() => setShowHint(!showHint)}
          className="mt-4 flex items-center gap-1.5 text-xs text-yellow-400 hover:text-yellow-300 transition-colors"
        >
          <Lightbulb size={13} />
          {showHint ? 'Ocultar pista' : 'Ver pista'}
          {showHint ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
      )}
      {showHint && hint && (
        <div className="mt-2 p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-200 text-sm">
          💡 {hint}
        </div>
      )}

      {showExplanation && (
        <div
          className={`mt-4 p-3 rounded-xl text-sm ${
            correct_ ? 'bg-green-500/10 border border-green-500/20 text-green-200' : 'bg-slate-800/60 border border-white/10 text-slate-300'
          }`}
        >
          <span className="font-semibold block mb-1">
            {correct_ ? '✅ ¡Perfecto!' : '📖 Explicación:'}
          </span>
          {explanation}
        </div>
      )}

      <div className="flex gap-2 mt-4">
        {!submitted && (
          <button
            onClick={handleSubmit}
            disabled={!selected.length}
            className="btn-primary bg-gradient-to-r from-purple-600 to-pink-600 text-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Verificar respuesta
          </button>
        )}
        {submitted && (
          <button
            onClick={handleReset}
            className="btn-primary bg-white/10 text-slate-300 hover:bg-white/20"
          >
            Reintentar
          </button>
        )}
      </div>
    </div>
  )
}
