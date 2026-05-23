import React, { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import Exercise from '../components/Exercise'
import HomeworkCard from '../components/HomeworkCard'
import { ArrowRight, GitBranch, CheckCircle2, Circle, Loader2 } from 'lucide-react'

const PIPELINE_STEPS = [
  { id: 'checkout', label: 'Checkout código', icon: '📥', duration: 600 },
  { id: 'install', label: 'npm install', icon: '📦', duration: 1200 },
  { id: 'lint', label: 'ESLint check', icon: '🔍', duration: 800 },
  { id: 'test', label: 'Tests (Vitest)', icon: '🧪', duration: 1000 },
  { id: 'build', label: 'Vite build', icon: '🔨', duration: 900 },
  { id: 'deploy', label: 'Deploy a Vercel', icon: '🚀', duration: 1100 },
]

type StepStatus = 'idle' | 'running' | 'done' | 'failed'

function PipelineDemo() {
  const [statuses, setStatuses] = useState<Record<string, StepStatus>>({})
  const [running, setRunning] = useState(false)

  const runPipeline = async (failAt?: string) => {
    setRunning(true)
    setStatuses({})

    for (const step of PIPELINE_STEPS) {
      setStatuses(prev => ({ ...prev, [step.id]: 'running' }))
      await new Promise(r => setTimeout(r, step.duration))
      if (step.id === failAt) {
        setStatuses(prev => ({ ...prev, [step.id]: 'failed' }))
        setRunning(false)
        return
      }
      setStatuses(prev => ({ ...prev, [step.id]: 'done' }))
    }
    setRunning(false)
  }

  return (
    <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5 space-y-4">
      <h3 className="font-bold text-white flex items-center gap-2">
        <GitBranch size={16} className="text-yellow-400" /> Demo: Pipeline CI/CD
      </h3>
      <div className="space-y-2">
        {PIPELINE_STEPS.map((step, i) => {
          const status = statuses[step.id] ?? 'idle'
          return (
            <div key={step.id} className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                {status === 'running' && <Loader2 size={16} className="text-yellow-400 animate-spin" />}
                {status === 'done' && <CheckCircle2 size={16} className="text-green-400" />}
                {status === 'failed' && <span className="text-red-400 text-sm font-bold">✗</span>}
                {status === 'idle' && <Circle size={16} className="text-slate-600" />}
              </div>
              <span className="text-sm">{step.icon}</span>
              <span className={`text-sm flex-1 ${
                status === 'running' ? 'text-yellow-300' :
                status === 'done' ? 'text-green-300' :
                status === 'failed' ? 'text-red-300' : 'text-slate-500'
              }`}>{step.label}</span>
              {i < PIPELINE_STEPS.length - 1 && status === 'done' && (
                <span className="text-xs text-slate-600">✓</span>
              )}
            </div>
          )
        })}
      </div>
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => runPipeline()}
          disabled={running}
          className="px-3 py-1.5 rounded-lg bg-green-500/20 border border-green-500/30 text-green-300 text-xs font-semibold hover:bg-green-500/30 transition-all disabled:opacity-50"
        >
          ▶ Pipeline exitoso
        </button>
        <button
          onClick={() => runPipeline('test')}
          disabled={running}
          className="px-3 py-1.5 rounded-lg bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-semibold hover:bg-red-500/30 transition-all disabled:opacity-50"
        >
          ✗ Falla en tests
        </button>
        <button
          onClick={() => runPipeline('lint')}
          disabled={running}
          className="px-3 py-1.5 rounded-lg bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-semibold hover:bg-red-500/30 transition-all disabled:opacity-50"
        >
          ✗ Falla en lint
        </button>
      </div>
    </div>
  )
}

export default function M5_Actions({ onComplete }: { onComplete: () => void }) {
  const [activeYaml, setActiveYaml] = useState<'basic' | 'matrix' | 'vercel'>('basic')

  return (
    <div className="space-y-10 stagger-children">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-yellow-500/10 to-orange-500/5 p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🚀</span>
            <div>
              <p className="text-yellow-400 text-sm font-semibold">Módulo 5</p>
              <h1 className="text-3xl font-extrabold text-white">GitHub Actions & CI/CD</h1>
            </div>
          </div>
          <p className="text-slate-300 text-lg max-w-2xl">
            Automatiza lint, tests y deploy a Vercel con cada push. El código que no pasa CI no llega a producción.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {['Workflows YAML', 'Triggers', 'Jobs & Steps', 'Secrets', 'Matrix builds', 'Deploy a Vercel'].map(t => (
              <span key={t} className="tag bg-yellow-500/20 text-yellow-300">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Conceptos clave */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🗺️ Anatomía de un Workflow</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { name: 'Workflow', desc: 'El archivo YAML completo. Vive en .github/workflows/', icon: '📄' },
            { name: 'Trigger (on:)', desc: 'Qué evento activa el workflow: push, PR, schedule, manual...', icon: '⚡' },
            { name: 'Job', desc: 'Un conjunto de steps que corren en la misma máquina virtual', icon: '🖥️' },
            { name: 'Step', desc: 'Un comando individual o Action reutilizable', icon: '👣' },
          ].map(c => (
            <div key={c.name} className="glass rounded-xl p-4">
              <span className="text-2xl">{c.icon}</span>
              <h3 className="font-bold text-yellow-400 text-sm mt-2">{c.name}</h3>
              <p className="text-slate-400 text-xs mt-1">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo Pipeline */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🎬 Demo: Pipeline interactivo</h2>
        <PipelineDemo />
      </section>

      {/* Workflows YAML */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">📝 Workflows en YAML</h2>
        <div className="flex gap-2 flex-wrap">
          {[
            { id: 'basic', label: 'CI básico' },
            { id: 'matrix', label: 'Matrix build' },
            { id: 'vercel', label: 'Deploy Vercel' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveYaml(tab.id as typeof activeYaml)}
              className={`px-4 py-1.5 rounded-xl text-sm font-semibold transition-all ${
                activeYaml === tab.id
                  ? 'bg-yellow-500/20 border border-yellow-500/40 text-yellow-300'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeYaml === 'basic' && (
          <CodeBlock
            title=".github/workflows/ci.yml"
            files={[{
              filename: 'ci.yml',
              language: 'yaml',
              code: `name: CI — Lint, Test & Build

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  ci:
    name: Verificar calidad del código
    runs-on: ubuntu-latest

    steps:
      - name: 📥 Checkout código
        uses: actions/checkout@v4

      - name: 🟢 Setup Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'          # ← cachea node_modules para velocidad

      - name: 📦 Instalar dependencias
        run: npm ci               # ci es más estricto que npm install

      - name: 🔍 Lint (ESLint)
        run: npm run lint

      - name: 🧪 Tests
        run: npm run test -- --reporter=verbose

      - name: 🔨 Build de producción
        run: npm run build

      - name: 📊 Subir reporte de cobertura
        uses: codecov/codecov-action@v4
        if: always()              # ← corre incluso si tests fallan`,
            }]}
          />
        )}

        {activeYaml === 'matrix' && (
          <CodeBlock
            title=".github/workflows/matrix.yml"
            files={[{
              filename: 'matrix.yml',
              language: 'yaml',
              code: `name: Cross-platform Tests

on: [push]

jobs:
  test:
    name: Test en Node \${{ matrix.node }} / \${{ matrix.os }}
    runs-on: \${{ matrix.os }}

    strategy:
      matrix:
        node: ['18', '20', '22']
        os: [ubuntu-latest, windows-latest, macos-latest]
      fail-fast: false    # ← no cancela otros jobs si uno falla

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node \${{ matrix.node }}
        uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node }}

      - run: npm ci
      - run: npm test

# Esto genera 9 combinaciones (3 nodes × 3 OS) en paralelo
# Ideal para librerías que deben funcionar en múltiples entornos`,
            }]}
          />
        )}

        {activeYaml === 'vercel' && (
          <CodeBlock
            title=".github/workflows/deploy.yml"
            files={[{
              filename: 'deploy.yml',
              language: 'yaml',
              code: `name: Deploy a Vercel

on:
  push:
    branches: [main]      # Solo deploy en main
  workflow_dispatch:       # ← permite trigger manual desde GitHub UI

jobs:
  deploy:
    name: 🚀 Deploy Production
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - run: npm ci

      - name: 🔍 Lint & Tests (gate de calidad)
        run: npm run lint && npm run test

      - name: 🔨 Build
        run: npm run build
        env:
          VITE_API_URL: \${{ secrets.VITE_API_URL }}   # ← variable de entorno

      - name: 🚀 Deploy a Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: \${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: \${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
          working-directory: ./

# Para configurar los secrets:
# GitHub repo → Settings → Secrets and variables → Actions → New secret`,
            }]}
          />
        )}
      </section>

      {/* Secrets */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🔐 Secrets — Variables seguras</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold text-white mb-3">✅ Cómo usar secrets</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex gap-2"><span className="text-green-400">1.</span>GitHub repo → Settings → Secrets</li>
              <li className="flex gap-2"><span className="text-green-400">2.</span>New repository secret → nombre + valor</li>
              <li className="flex gap-2"><span className="text-green-400">3.</span>En el workflow: <code className="text-yellow-300 font-mono text-xs">{'${{ secrets.MI_SECRET }}'}</code></li>
              <li className="flex gap-2"><span className="text-green-400">4.</span>¡Nunca aparecen en logs!</li>
            </ul>
          </div>
          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold text-red-400 mb-3">❌ Anti-patrones</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex gap-2"><span className="text-red-400">✗</span>Hardcodear API keys en el código</li>
              <li className="flex gap-2"><span className="text-red-400">✗</span>Commitear archivos <code className="font-mono text-xs">.env</code></li>
              <li className="flex gap-2"><span className="text-red-400">✗</span>Imprimir secrets en console.log</li>
              <li className="flex gap-2"><span className="text-red-400">✗</span>Usar secrets del repo en PRs de forks</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Ejercicios */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🎯 Ejercicios Prácticos</h2>
        <Exercise
          id="m5-e1"
          color="yellow"
          title="¿Qué trigger usar?"
          description="Querés que el workflow de CI corra tanto en pushes a main COMO en pull requests hacia main. ¿Cómo configurás el trigger?"
          type="multiple"
          options={[
            { id: 'a', text: 'on: push' },
            { id: 'b', text: 'on:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]' },
            { id: 'c', text: 'on: [push, pull_request]' },
            { id: 'd', text: 'on: main' },
          ]}
          correct={['b']}
          hint="Es necesario especificar ambos eventos con sus branches objetivo."
          explanation="La opción B es la más explícita y correcta. La C también funciona pero corre en TODOS los branches. La A solo corre en push. La D no es sintaxis válida."
        />

        <Exercise
          id="m5-e2"
          color="yellow"
          title="Secrets en el workflow"
          description="¿Cuál es la forma CORRECTA de referenciar un secret llamado 'API_KEY' en un workflow?"
          type="multiple"
          options={[
            { id: 'a', text: '$API_KEY' },
            { id: 'b', text: 'process.env.API_KEY' },
            { id: 'c', text: '${{ secrets.API_KEY }}' },
            { id: 'd', text: 'env.API_KEY' },
          ]}
          correct={['c']}
          hint="La sintaxis de GitHub Actions usa doble llaves y el namespace 'secrets'."
          explanation="${{ secrets.API_KEY }} es la sintaxis correcta de GitHub Actions para acceder a secrets. Las otras opciones son sintaxis de shell o JavaScript, no de workflows YAML."
        />
      </section>

      {/* Tarea */}
      <HomeworkCard
        moduleId={5}
        color="yellow"
        title="Pipeline completo para tu proyecto Vercel"
        description="Implementar un workflow que asegure calidad antes de desplegar. Ningún código defectuoso llega a producción."
        tasks={[
          { id: 't1', text: 'Crear .github/workflows/ci.yml con lint + test + build', detail: 'Usar npm ci para instalar dependencias' },
          { id: 't2', text: 'Agregar caché de node_modules para acelerar el workflow' },
          { id: 't3', text: 'Crear .github/workflows/deploy.yml que corre SOLO en push a main' },
          { id: 't4', text: 'Configurar los 3 secrets de Vercel en tu repo de GitHub', detail: 'VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID' },
          { id: 't5', text: 'Hacer un PR con un error de lint intencional y verificar que el workflow falla' },
          { id: 't6', text: 'Corregir el error, mergear y verificar que el deploy automático funciona' },
        ]}
        deliverable="Link al repo con los workflows + screenshot del pipeline verde en GitHub Actions."
        dueLabel="Próxima clase"
        resources={[
          { label: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions' },
          { label: 'Vercel Action', url: 'https://github.com/amondnet/vercel-action' },
          { label: 'actions/setup-node', url: 'https://github.com/actions/setup-node' },
        ]}
      />

      <div className="flex justify-end pt-4 border-t border-white/10">
        <button
          onClick={onComplete}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 transition-all duration-200 active:scale-95"
        >
          Marcar módulo como completado <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
