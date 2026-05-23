import React, { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import HomeworkCard from '../components/HomeworkCard'
import { Bot, Send, Loader2, Key, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react'

function GroqDemo() {
  const [apiKey, setApiKey] = useState('')
  const [prompt, setPrompt] = useState('Genera un GitHub Actions workflow para deployar una app React a Vercel con lint y tests')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [keyOk, setKeyOk] = useState(false)

  const callGroq = async () => {
    if (!apiKey.trim()) { setError('Ingresa tu Groq API key primero'); return }
    setLoading(true)
    setError('')
    setResponse('')

    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: 'Eres un experto en DevOps y GitHub Actions. Responde siempre en español con código YAML bien comentado y explicaciones concisas.',
            },
            { role: 'user', content: prompt },
          ],
          temperature: 0.7,
          max_tokens: 1024,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error?.message || `HTTP ${res.status}`)
      }

      const data = await res.json()
      setResponse(data.choices[0].message.content)
      setKeyOk(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-orange-500/20 bg-orange-500/5 p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
          <Bot size={20} className="text-white" />
        </div>
        <div>
          <h3 className="font-bold text-white">Demo en vivo: Groq + LLaMA 3.3</h3>
          <p className="text-xs text-slate-400">Genera GitHub Actions workflows con IA — gratis con Groq</p>
        </div>
        {keyOk && <CheckCircle2 size={18} className="text-green-400 ml-auto" />}
      </div>

      <div className="space-y-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-400 flex items-center gap-1">
            <Key size={12} /> API Key de Groq
            <a
              href="https://console.groq.com/keys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 underline ml-1"
            >
              (obtener gratis aquí)
            </a>
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
            placeholder="gsk_..."
            className="w-full px-3 py-2 rounded-xl bg-dark-700 border border-white/10 text-white text-sm outline-none focus:border-orange-400/60 transition-all font-mono"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-400">Prompt</label>
          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 rounded-xl bg-dark-700 border border-white/10 text-white text-sm outline-none focus:border-orange-400/60 transition-all resize-none"
          />
        </div>

        <button
          onClick={callGroq}
          disabled={loading || !apiKey}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold text-sm hover:from-orange-500 hover:to-red-500 transition-all active:scale-95 disabled:opacity-50"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          {loading ? 'Generando...' : 'Generar con IA'}
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm">
          ❌ {error}
        </div>
      )}

      {response && (
        <div className="rounded-xl bg-dark-700 border border-white/10 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/10">
            <Sparkles size={14} className="text-orange-400" />
            <span className="text-xs text-slate-400 font-semibold">Respuesta del modelo</span>
          </div>
          <pre className="p-4 text-sm text-slate-300 overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed max-h-[500px] overflow-y-auto">
            {response}
          </pre>
        </div>
      )}
    </div>
  )
}

export default function M6_IA({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="space-y-10 stagger-children">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 via-red-500/5 to-purple-500/5 p-8">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🤖</span>
            <div>
              <p className="text-orange-400 text-sm font-semibold">Módulo 6 · Final Boss</p>
              <h1 className="text-3xl font-extrabold text-white">IA + Automatización</h1>
            </div>
          </div>
          <p className="text-slate-300 text-lg max-w-2xl">
            Integra modelos de lenguaje en tu flujo de trabajo. Hermes 3 corriendo localmente con Ollama, y Groq para demos en el browser. El futuro del DevOps ya está aquí.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {['Ollama', 'Hermes 3', 'LLaMA 3.3', 'Groq API', 'LLM Agents', 'AI-driven CI/CD'].map(t => (
              <span key={t} className="tag bg-orange-500/20 text-orange-300">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Ollama local */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🦙 Ollama — LLMs 100% locales</h2>
        <p className="text-slate-300">
          Ollama permite correr modelos de lenguaje en tu propia máquina, sin enviar datos a la nube. Ideal para automatización de scripts, análisis de código y agentes locales.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { icon: '🔒', title: 'Privacidad total', desc: 'Los datos nunca salen de tu máquina.' },
            { icon: '💸', title: 'Sin costos de API', desc: 'Corre gratis, sin límites de requests.' },
            { icon: '🔌', title: 'API compatible', desc: 'Compatible con la API de OpenAI.' },
          ].map(c => (
            <div key={c.title} className="glass rounded-xl p-4">
              <span className="text-2xl">{c.icon}</span>
              <h3 className="font-bold text-orange-400 text-sm mt-2">{c.title}</h3>
              <p className="text-slate-400 text-xs mt-1">{c.desc}</p>
            </div>
          ))}
        </div>

        <CodeBlock
          title="ollama-setup"
          files={[
            {
              filename: 'instalacion.sh',
              language: 'bash',
              code: `# 1. Instalar Ollama (macOS/Linux)
curl -fsSL https://ollama.com/install.sh | sh

# 2. Descargar Hermes 3 (modelo especializado en seguir instrucciones)
ollama pull hermes3

# 3. También puedes usar LLaMA 3.2 (más liviano)
ollama pull llama3.2

# 4. Verificar que está corriendo
ollama list
# NAME              ID              SIZE    MODIFIED
# hermes3:latest    xxx             4.7 GB  ...

# 5. Probar en terminal
ollama run hermes3 "¿Cómo hago un git rebase interactivo?"`,
            },
            {
              filename: 'agente.js',
              language: 'javascript',
              code: `// Agente local con Ollama — API compatible con OpenAI
import fetch from 'node-fetch'

const OLLAMA_URL = 'http://localhost:11434/api/chat'

async function consultarIA(pregunta, contexto = '') {
  const res = await fetch(OLLAMA_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'hermes3',
      messages: [
        {
          role: 'system',
          content: 'Eres un experto en DevOps. Respondes con scripts ejecutables y explicaciones concisas.'
        },
        ...(contexto ? [{ role: 'user', content: contexto }] : []),
        { role: 'user', content: pregunta }
      ],
      stream: false,
    }),
  })

  const data = await res.json()
  return data.message.content
}

// Uso del agente
const respuesta = await consultarIA(
  'Genera un script bash que haga deploy de una app Node.js y notifique por Slack'
)
console.log(respuesta)`,
            },
          ]}
        />
      </section>

      {/* Agente de Deploy */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🤖 Agente de Deploy con IA</h2>
        <p className="text-slate-300">
          Un agente de deploy usa un LLM para analizar errores, decidir acciones y ejecutar comandos. Aquí un ejemplo funcional con Ollama.
        </p>

        <CodeBlock
          title="deploy-agent"
          files={[
            {
              filename: 'deployAgent.js',
              language: 'javascript',
              code: `#!/usr/bin/env node
// Agente de deploy inteligente con Ollama/Hermes 3
import { execSync } from 'child_process'

const TOOLS = {
  ejecutarComando: (cmd) => {
    try {
      return { ok: true, output: execSync(cmd, { encoding: 'utf8' }) }
    } catch (e) {
      return { ok: false, output: e.stderr || e.message }
    }
  },
  leerArchivo: (path) => {
    try {
      return { ok: true, output: fs.readFileSync(path, 'utf8') }
    } catch (e) {
      return { ok: false, output: e.message }
    }
  }
}

async function agenteDeploy() {
  console.log('🤖 Agente iniciado...')

  // Paso 1: Analizar el estado del repo
  const gitStatus = TOOLS.ejecutarComando('git status --short')
  const buildResult = TOOLS.ejecutarComando('npm run build 2>&1')

  if (buildResult.ok) {
    console.log('✅ Build exitoso. Iniciando deploy...')
    const deployResult = TOOLS.ejecutarComando('vercel --prod --yes')
    console.log(deployResult.output)
    return
  }

  // Paso 2: Si falla, consultar al LLM
  console.log('❌ Build falló. Consultando IA...')
  const analisis = await consultarIA(
    \`El build falló con este error:\\n\${buildResult.output}\\n\\nSugiere el fix más probable en un solo comando.\`
  )
  console.log('💡 Sugerencia de la IA:', analisis)

  // Paso 3: Ejecutar el fix sugerido (con confirmación humana)
  console.log('\\n¿Ejecutar el fix sugerido? (Ctrl+C para cancelar)')
  await new Promise(r => setTimeout(r, 3000))  // 3s para revisar
  // En producción, aquí pondrías readline para confirmar
}

agenteDeploy().catch(console.error)`,
            },
            {
              filename: 'action-ai.yml',
              language: 'yaml',
              code: `# GitHub Action que usa IA para analizar errores de build
name: AI-Assisted Deploy

on:
  push:
    branches: [main]

jobs:
  smart-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - run: npm ci

      - name: Build con análisis de errores
        id: build
        run: npm run build 2>&1 | tee build-output.txt
        continue-on-error: true

      - name: Analizar error con IA (si falló)
        if: steps.build.outcome == 'failure'
        env:
          GROQ_API_KEY: \${{ secrets.GROQ_API_KEY }}
        run: |
          BUILD_OUTPUT=$(cat build-output.txt)
          node -e "
            const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
              method: 'POST',
              headers: {
                'Authorization': 'Bearer $GROQ_API_KEY',
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [{
                  role: 'user',
                  content: 'Analiza este error de build y sugiere el fix: ' + process.env.BUILD_OUTPUT
                }]
              })
            })
            const data = await res.json()
            console.log('::error::AI Analysis:', data.choices[0].message.content)
          "

      - name: Deploy a Vercel (si build OK)
        if: steps.build.outcome == 'success'
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: \${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: \${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'`,
            },
          ]}
        />
      </section>

      {/* Demo Groq en browser */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles size={20} className="text-orange-400" />
          Demo en vivo: Generador de Workflows con IA
        </h2>
        <p className="text-slate-300">
          Usa Groq (inferencia ultrarrápida, gratis) para generar GitHub Actions workflows directamente en el browser. Obtené tu API key en{' '}
          <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:text-orange-300 underline">
            console.groq.com
          </a>{' '}
          (no requiere tarjeta de crédito).
        </p>
        <GroqDemo />
      </section>

      {/* Comparación modelos */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">📊 ¿Qué modelo usar?</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-2 px-3 text-slate-400">Modelo</th>
                <th className="text-left py-2 px-3 text-slate-400">Dónde corre</th>
                <th className="text-left py-2 px-3 text-slate-400">Velocidad</th>
                <th className="text-left py-2 px-3 text-slate-400">Costo</th>
                <th className="text-left py-2 px-3 text-slate-400">Ideal para</th>
              </tr>
            </thead>
            <tbody>
              {[
                { model: 'Hermes 3 (Ollama)', where: 'Local', speed: '⚡ Rápido', cost: '💚 Gratis', use: 'Scripts locales, privacidad' },
                { model: 'LLaMA 3.2 (Ollama)', where: 'Local', speed: '⚡⚡ Muy rápido', cost: '💚 Gratis', use: 'Tareas rápidas, hardware limitado' },
                { model: 'LLaMA 3.3 70B (Groq)', where: 'Cloud API', speed: '🚀 Ultra rápido', cost: '💛 Gratis tier', use: 'Demos en browser, producción' },
                { model: 'GPT-4o (OpenAI)', where: 'Cloud API', speed: '⚡ Rápido', cost: '💸 Pago', use: 'Tareas complejas, multimodal' },
              ].map(r => (
                <tr key={r.model} className="border-b border-white/5 hover:bg-white/3">
                  <td className="py-2 px-3 font-semibold text-orange-300 text-xs">{r.model}</td>
                  <td className="py-2 px-3 text-slate-400 text-xs">{r.where}</td>
                  <td className="py-2 px-3 text-slate-400 text-xs">{r.speed}</td>
                  <td className="py-2 px-3 text-slate-400 text-xs">{r.cost}</td>
                  <td className="py-2 px-3 text-slate-400 text-xs">{r.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tarea */}
      <HomeworkCard
        moduleId={6}
        color="orange"
        title="Agente local de análisis de código"
        description="Construí un script Node.js que use Ollama/Hermes 3 para analizar tu código y sugerir mejoras. El agente debe leer archivos de tu repo y dar feedback."
        tasks={[
          { id: 't1', text: 'Instalar Ollama y descargar hermes3 o llama3.2' },
          { id: 't2', text: 'Crear reviewAgent.js que lea archivos JS/TS del repo', detail: 'Usar fs.readFileSync para leer código' },
          { id: 't3', text: 'El agente debe pedir al LLM una code review del archivo', detail: 'Identificar bugs, mejoras de performance y style issues' },
          { id: 't4', text: 'Guardar el reporte en REVIEW.md con las sugerencias' },
          { id: 't5', text: 'Opcional: Agregar un GitHub Action que llame a Groq en cada PR', detail: 'Requiere GROQ_API_KEY en secrets del repo' },
        ]}
        deliverable="Script reviewAgent.js + ejemplo de REVIEW.md generado + (bonus) GitHub Action funcionando."
        dueLabel="Entrega final del módulo"
        resources={[
          { label: 'Ollama Docs', url: 'https://ollama.com/docs' },
          { label: 'Hermes 3 en Ollama', url: 'https://ollama.com/library/hermes3' },
          { label: 'Groq Console', url: 'https://console.groq.com' },
          { label: 'Groq API Docs', url: 'https://console.groq.com/docs/openai' },
        ]}
      />

      {/* Completar */}
      <div className="relative overflow-hidden rounded-3xl border border-orange-500/30 bg-gradient-to-br from-orange-500/15 to-purple-500/10 p-8 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-purple-500/5" />
        <div className="relative">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-extrabold text-white mb-2">¡Completaste la Unidad 3!</h2>
          <p className="text-slate-300 mb-6 max-w-md mx-auto">
            Modularidad, asincronía, eventos, validación, full stack, CI/CD y IA. Eso es mucho. Ahora a construir cosas reales.
          </p>
          <button
            onClick={onComplete}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-orange-600 via-red-600 to-purple-600 hover:from-orange-500 hover:via-red-500 hover:to-purple-500 transition-all duration-300 active:scale-95 mx-auto text-lg"
          >
            <Sparkles size={20} /> Marcar como completado
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
