import React, { useState, useRef } from 'react'
import CodeBlock from '../components/CodeBlock'
import Exercise from '../components/Exercise'
import HomeworkCard from '../components/HomeworkCard'
import { ArrowRight, Play, StopCircle, RefreshCw } from 'lucide-react'

function EventLoopDemo() {
  const [log, setLog] = useState<string[]>([])
  const [running, setRunning] = useState(false)

  const runDemo = async () => {
    setRunning(true)
    setLog([])
    const push = (msg: string) => setLog(prev => [...prev, msg])

    push('🟢 Script inicia (Call Stack)')
    await new Promise(r => setTimeout(r, 400))
    push('📌 console.log("1") → ejecuta AHORA')
    await new Promise(r => setTimeout(r, 400))
    push('⏰ setTimeout(fn, 0) → va a Web APIs')
    await new Promise(r => setTimeout(r, 400))
    push('📌 console.log("2") → ejecuta AHORA')
    await new Promise(r => setTimeout(r, 400))
    push('⚡ Promise.resolve() → va a Microtask Queue')
    await new Promise(r => setTimeout(r, 400))
    push('✅ Call Stack vacío → Event Loop revisa')
    await new Promise(r => setTimeout(r, 400))
    push('🔥 Microtask (.then) ejecuta PRIMERO')
    await new Promise(r => setTimeout(r, 400))
    push('🔄 Luego ejecuta setTimeout callback')
    await new Promise(r => setTimeout(r, 400))
    push('─────────────────────────────')
    push('📋 Orden final: 1 → 2 → Promise → Timeout')
    setRunning(false)
  }

  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-white">🎬 Demo Interactivo: Event Loop</h3>
        <button
          onClick={runDemo}
          disabled={running}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-sm font-semibold hover:bg-cyan-500/30 transition-all disabled:opacity-50"
        >
          {running ? <RefreshCw size={14} className="animate-spin" /> : <Play size={14} />}
          {running ? 'Ejecutando...' : 'Ejecutar demo'}
        </button>
      </div>
      <div className="font-mono text-sm space-y-1 min-h-[120px]">
        {log.length === 0 && (
          <p className="text-slate-500 italic">Presiona el botón para visualizar el Event Loop...</p>
        )}
        {log.map((line, i) => (
          <div
            key={i}
            className="text-slate-300 animate-fade-up"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  )
}

function FetchRaceDemo() {
  const [result, setResult] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  const fetchWithTimeout = async () => {
    setLoading(true)
    setResult('⏳ Fetching...')
    abortRef.current = new AbortController()
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
        signal: abortRef.current.signal,
      })
      const data = await res.json()
      setResult(`✅ Recibido: "${data.title.slice(0, 50)}..."`)
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        setResult('🛑 Request cancelada con AbortController')
      } else {
        setResult('❌ Error de red')
      }
    } finally {
      setLoading(false)
    }
  }

  const abort = () => {
    abortRef.current?.abort()
  }

  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">
      <h3 className="font-bold text-white mb-3">🎬 Demo: AbortController en acción</h3>
      <div className="flex gap-2 mb-3">
        <button
          onClick={fetchWithTimeout}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-sm font-semibold hover:bg-cyan-500/30 transition-all disabled:opacity-50"
        >
          <Play size={14} /> Iniciar fetch
        </button>
        <button
          onClick={abort}
          disabled={!loading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-sm font-semibold hover:bg-red-500/30 transition-all disabled:opacity-50"
        >
          <StopCircle size={14} /> Cancelar
        </button>
      </div>
      {result && <p className="font-mono text-sm text-slate-300">{result}</p>}
    </div>
  )
}

export default function M2_Asincronia({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="space-y-10 stagger-children">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/5 p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">⚡</span>
            <div>
              <p className="text-cyan-400 text-sm font-semibold">Módulo 2</p>
              <h1 className="text-3xl font-extrabold text-white">Asincronía Profunda</h1>
            </div>
          </div>
          <p className="text-slate-300 text-lg max-w-2xl">
            Domina el Event Loop, Promises, async/await, AbortController y los patrones de concurrencia que separan a los juniors de los seniors.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {['Event Loop', 'Microtask Queue', 'Promise Chaining', 'async/await', 'AbortController', 'Promise.all'].map(t => (
              <span key={t} className="tag bg-cyan-500/20 text-cyan-300">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Event Loop */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">🔄 El Event Loop</h2>
        <p className="text-slate-300">
          JavaScript es <strong className="text-cyan-300">single-threaded</strong> pero maneja asincronía gracias al Event Loop. Entender esto es clave para predecir el orden de ejecución.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { name: 'Call Stack', color: 'cyan', desc: 'Ejecuta funciones en orden LIFO. Solo una a la vez.' },
            { name: 'Microtask Queue', color: 'purple', desc: 'Promises (.then), queueMicrotask. SIEMPRE antes que macrotasks.' },
            { name: 'Macrotask Queue', color: 'yellow', desc: 'setTimeout, setInterval, I/O. Ejecutan después de microtasks.' },
          ].map(q => (
            <div key={q.name} className={`glass rounded-xl p-4 border border-${q.color}-500/20`}>
              <span className={`text-xs font-bold text-${q.color}-400 uppercase tracking-wider`}>{q.name}</span>
              <p className="text-slate-400 text-sm mt-1">{q.desc}</p>
            </div>
          ))}
        </div>

        <EventLoopDemo />

        <CodeBlock
          title="event-loop-order"
          files={[{
            filename: 'order.js',
            language: 'javascript',
            code: `console.log('1')  // ← sync, ejecuta primero

setTimeout(() => console.log('Timeout'), 0)  // ← macrotask

Promise.resolve().then(() => console.log('Promise'))  // ← microtask

console.log('2')  // ← sync, ejecuta segundo

// OUTPUT: 1 → 2 → Promise → Timeout
// Las microtasks (Promise) SIEMPRE van antes que macrotasks (setTimeout)`,
          }]}
        />
      </section>

      {/* Promises */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🤝 Promises — Chaining y Combinadores</h2>
        <p className="text-slate-300">
          Las Promises representan un valor que estará disponible en el futuro. Domina sus combinadores para manejar concurrencia.
        </p>

        <CodeBlock
          title="promise-patterns"
          files={[
            {
              filename: 'chaining.js',
              language: 'javascript',
              code: `// Promise chaining — cada .then devuelve una nueva Promise
fetch('/api/user/1')
  .then(res => {
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
    return res.json()                    // ← devuelve la siguiente Promise
  })
  .then(user => fetch(\`/api/posts?userId=\${user.id}\`))
  .then(res => res.json())
  .then(posts => console.log(posts))
  .catch(err => console.error('Error:', err))   // ← captura TODO
  .finally(() => console.log('Done'))            // ← siempre ejecuta`,
            },
            {
              filename: 'combiners.js',
              language: 'javascript',
              code: `// Promise.all — todas en paralelo, falla si una falla
const [users, products, orders] = await Promise.all([
  fetch('/api/users').then(r => r.json()),
  fetch('/api/products').then(r => r.json()),
  fetch('/api/orders').then(r => r.json()),
])
// 3x más rápido que hacerlas en serie!

// Promise.allSettled — todas en paralelo, no falla nunca
const results = await Promise.allSettled([
  fetch('/api/critico'),
  fetch('/api/opcional'),  // puede fallar, no importa
])
results.forEach(r => {
  if (r.status === 'fulfilled') console.log('OK:', r.value)
  else console.log('Falló:', r.reason)
})

// Promise.race — la primera que resuelva gana
const timeout = new Promise((_, reject) =>
  setTimeout(() => reject(new Error('Timeout!')), 5000)
)
const data = await Promise.race([fetch('/api/lento'), timeout])`,
            },
          ]}
        />
      </section>

      {/* Async/Await */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">✨ async/await — El azúcar sintáctico</h2>

        <CodeBlock
          title="async-await"
          files={[
            {
              filename: 'async-patterns.js',
              language: 'javascript',
              code: `// async/await hace el código asíncrono parecer síncrono
async function obtenerPerfil(userId) {
  try {
    const userRes = await fetch(\`/api/users/\${userId}\`)
    if (!userRes.ok) throw new Error('Usuario no encontrado')
    const user = await userRes.json()

    // Paralelo dentro de async/await
    const [posts, followers] = await Promise.all([
      fetch(\`/api/posts?user=\${userId}\`).then(r => r.json()),
      fetch(\`/api/followers/\${userId}\`).then(r => r.json()),
    ])

    return { user, posts, followers }
  } catch (error) {
    console.error('Error al obtener perfil:', error)
    throw error  // re-lanza el error para que el llamador lo maneje
  }
}

// Uso
const perfil = await obtenerPerfil(42)
console.log(perfil.user.name)`,
            },
            {
              filename: 'retry.js',
              language: 'javascript',
              code: `// Patrón avanzado: retry con backoff exponencial
async function fetchConRetry(url, maxIntentos = 3) {
  for (let intento = 1; intento <= maxIntentos; intento++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
      return await res.json()
    } catch (err) {
      if (intento === maxIntentos) throw err

      const espera = 2 ** intento * 100  // 200ms, 400ms, 800ms...
      console.log(\`Intento \${intento} falló. Reintentando en \${espera}ms\`)
      await new Promise(r => setTimeout(r, espera))
    }
  }
}

const data = await fetchConRetry('/api/inestable')`,
            },
          ]}
        />
      </section>

      {/* AbortController */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🛑 AbortController — Cancelar requests</h2>
        <p className="text-slate-300">
          Imprescindible en React para evitar el famoso error "Can't update state on unmounted component".
        </p>
        <FetchRaceDemo />
        <CodeBlock
          title="abort-controller"
          files={[{
            filename: 'useAbortFetch.js',
            language: 'javascript',
            code: `// Hook pattern con cleanup en useEffect
function useUserData(userId) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()  // ← crear controller

    async function fetchData() {
      try {
        const res = await fetch(\`/api/users/\${userId}\`, {
          signal: controller.signal,  // ← pasar la signal
        })
        const json = await res.json()
        setData(json)
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error(err)
        }
        // Si es AbortError, el componente se desmontó → silencio
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    return () => controller.abort()  // ← cleanup: cancelar al desmontar
  }, [userId])

  return { data, loading }
}`,
          }]}
        />
      </section>

      {/* Ejercicios */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🎯 Ejercicios Prácticos</h2>
        <Exercise
          id="m2-e1"
          color="cyan"
          title="Orden del Event Loop"
          description="¿En qué orden se imprimen los console.log? Código: console.log('A'); setTimeout(()=>console.log('B'), 0); Promise.resolve().then(()=>console.log('C')); console.log('D')"
          type="multiple"
          options={[
            { id: 'a', text: 'A → B → C → D' },
            { id: 'b', text: 'A → D → C → B' },
            { id: 'c', text: 'A → D → B → C' },
            { id: 'd', text: 'D → A → C → B' },
          ]}
          correct={['b']}
          hint="Los síncronos primero, luego microtasks (Promise), luego macrotasks (setTimeout)."
          explanation="A y D son síncronos (ejecutan en orden). C es una microtask (Promise.then) y va antes que B que es una macrotask (setTimeout). Por eso: A → D → C → B."
        />

        <Exercise
          id="m2-e2"
          color="cyan"
          title="¿Cuál es el combinador correcto?"
          description="Necesitas hacer 3 llamadas a API en paralelo y necesitas TODOS los resultados para continuar. Si alguna falla, quieres lanzar un error. ¿Qué usas?"
          type="multiple"
          options={[
            { id: 'a', text: 'Promise.allSettled()' },
            { id: 'b', text: 'Promise.all()' },
            { id: 'c', text: 'Promise.race()' },
            { id: 'd', text: 'Tres await en serie' },
          ]}
          correct={['b']}
          hint="Ten en cuenta: necesitas TODOS y quieres fallar rápido si alguna falla."
          explanation="Promise.all() espera todas las promises en paralelo y falla si cualquiera falla. allSettled no falla. race toma solo la primera. Tres await en serie son 3x más lentos."
        />
      </section>

      {/* Tarea */}
      <HomeworkCard
        moduleId={2}
        color="cyan"
        title="Sistema de Caché con Retry"
        description="Construir un módulo que envuelva fetch con caché en memoria y retry automático. El objetivo es usar los patrones de asincronía en un caso real."
        tasks={[
          { id: 't1', text: 'Crear fetchCache(url, options) que cachea resultados en un Map por 30s' },
          { id: 't2', text: 'Agregar retry automático con backoff exponencial (máx 3 intentos)' },
          { id: 't3', text: 'Implementar timeout usando Promise.race + AbortController' },
          { id: 't4', text: 'Exportar función invalidateCache(url) para limpiar entradas específicas' },
          { id: 't5', text: 'Probarlo con la API de JSONPlaceholder en una página HTML', detail: 'https://jsonplaceholder.typicode.com' },
        ]}
        deliverable="Módulo fetchCache.js + HTML de demo subido a GitHub."
        dueLabel="Próxima clase"
        resources={[
          { label: 'MDN: Promise', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise' },
          { label: 'MDN: AbortController', url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController' },
          { label: 'JavaScript.info: Async/Await', url: 'https://javascript.info/async-await' },
        ]}
      />

      <div className="flex justify-end pt-4 border-t border-white/10">
        <button
          onClick={onComplete}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition-all duration-200 active:scale-95"
        >
          Marcar módulo como completado <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
