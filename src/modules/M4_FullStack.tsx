import React, { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import Exercise from '../components/Exercise'
import HomeworkCard from '../components/HomeworkCard'
import { ArrowRight, Globe, RefreshCw } from 'lucide-react'

interface Post {
  id: number
  title: string
  body: string
  userId: number
}

function LiveApiDemo() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)

  const fetchPosts = async (p: number) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${p}&_limit=3`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data: Post[] = await res.json()
      setPosts(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-pink-500/20 bg-pink-500/5 p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-white flex items-center gap-2">
          <Globe size={16} className="text-pink-400" />
          Demo en vivo: JSONPlaceholder API
        </h3>
        <button
          onClick={() => fetchPosts(page)}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-pink-500/20 border border-pink-500/30 text-pink-300 text-xs font-semibold hover:bg-pink-500/30 transition-all disabled:opacity-50"
        >
          {loading ? <RefreshCw size={12} className="animate-spin" /> : '▶'}
          {loading ? 'Cargando...' : posts.length ? 'Recargar' : 'Cargar posts'}
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm">
          ❌ {error}
        </div>
      )}

      {posts.length > 0 && (
        <>
          <div className="space-y-2">
            {posts.map(post => (
              <div key={post.id} className="p-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-xs text-pink-400 font-mono mb-1">POST #{post.id}</p>
                <p className="text-sm font-semibold text-white capitalize">{post.title}</p>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{post.body}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => { const p = Math.max(1, page - 1); setPage(p); fetchPosts(p) }}
              disabled={page === 1}
              className="px-3 py-1.5 rounded-lg bg-white/10 text-slate-300 text-xs font-semibold hover:bg-white/20 transition-all disabled:opacity-40"
            >
              ← Anterior
            </button>
            <span className="px-3 py-1.5 text-xs text-slate-400">Página {page}</span>
            <button
              onClick={() => { const p = page + 1; setPage(p); fetchPosts(p) }}
              className="px-3 py-1.5 rounded-lg bg-white/10 text-slate-300 text-xs font-semibold hover:bg-white/20 transition-all"
            >
              Siguiente →
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default function M4_FullStack({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="space-y-10 stagger-children">
      <div className="relative overflow-hidden rounded-3xl border border-pink-500/20 bg-gradient-to-br from-pink-500/10 to-rose-500/5 p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🔗</span>
            <div>
              <p className="text-pink-400 text-sm font-semibold">Módulo 4</p>
              <h1 className="text-3xl font-extrabold text-white">Integración Full Stack</h1>
            </div>
          </div>
          <p className="text-slate-300 text-lg max-w-2xl">
            Conecta tu frontend con un backend real. REST API design, fetch avanzado, manejo de errores HTTP, CORS y patrones de Express que ya usan en producción.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {['REST Design', 'Fetch avanzado', 'CORS', 'Express.js', 'Middleware', 'Error Handling'].map(t => (
              <span key={t} className="tag bg-pink-500/20 text-pink-300">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* REST API Design */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">📐 Diseño de REST API</h2>
        <p className="text-slate-300">Un REST API bien diseñado tiene URLs semánticas, verbos HTTP correctos y respuestas consistentes.</p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-2 px-3 text-slate-400 font-semibold">Método</th>
                <th className="text-left py-2 px-3 text-slate-400 font-semibold">URL</th>
                <th className="text-left py-2 px-3 text-slate-400 font-semibold">Acción</th>
                <th className="text-left py-2 px-3 text-slate-400 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { method: 'GET', url: '/api/posts', action: 'Listar todos los posts', status: '200', color: 'cyan' },
                { method: 'GET', url: '/api/posts/:id', action: 'Obtener un post', status: '200 / 404', color: 'cyan' },
                { method: 'POST', url: '/api/posts', action: 'Crear un post', status: '201', color: 'green' },
                { method: 'PUT', url: '/api/posts/:id', action: 'Reemplazar un post', status: '200 / 404', color: 'yellow' },
                { method: 'PATCH', url: '/api/posts/:id', action: 'Actualizar parcialmente', status: '200 / 404', color: 'orange' },
                { method: 'DELETE', url: '/api/posts/:id', action: 'Eliminar un post', status: '204 / 404', color: 'red' },
              ].map(row => (
                <tr key={row.url} className="border-b border-white/5 hover:bg-white/3">
                  <td className="py-2 px-3">
                    <span className={`font-mono font-bold text-xs text-${row.color}-400`}>{row.method}</span>
                  </td>
                  <td className="py-2 px-3 font-mono text-slate-300 text-xs">{row.url}</td>
                  <td className="py-2 px-3 text-slate-400">{row.action}</td>
                  <td className="py-2 px-3 font-mono text-slate-500 text-xs">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <CodeBlock
          title="express-api"
          files={[
            {
              filename: 'server.js',
              language: 'javascript',
              code: `import express from 'express'
import cors from 'cors'

const app = express()

// Middlewares globales
app.use(express.json())
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }))

// Middleware de logging
app.use((req, res, next) => {
  console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.url}\`)
  next()
})

// Base de datos simulada
const posts = [
  { id: 1, title: 'Hola mundo', body: 'Mi primer post', userId: 1 },
]
let nextId = 2

// GET /api/posts — con paginación
app.get('/api/posts', (req, res) => {
  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10
  const start = (page - 1) * limit
  const data = posts.slice(start, start + limit)
  res.json({ data, page, total: posts.length })
})

// GET /api/posts/:id
app.get('/api/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id))
  if (!post) return res.status(404).json({ error: 'Post no encontrado' })
  res.json(post)
})

// POST /api/posts
app.post('/api/posts', (req, res) => {
  const { title, body, userId } = req.body
  if (!title || !body) {
    return res.status(400).json({ error: 'title y body son obligatorios' })
  }
  const nuevo = { id: nextId++, title, body, userId: userId || 1 }
  posts.push(nuevo)
  res.status(201).json(nuevo)
})

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Error interno del servidor' })
})

app.listen(3000, () => console.log('API en http://localhost:3000'))`,
            },
          ]}
        />
      </section>

      {/* CORS */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🌐 CORS — Cross-Origin Resource Sharing</h2>
        <p className="text-slate-300">
          CORS es lo que bloquea tu frontend de hacer requests a un backend diferente. El servidor debe dar permiso explícito.
        </p>

        <CodeBlock
          title="cors-config"
          files={[
            {
              filename: 'cors.js',
              language: 'javascript',
              code: `// Configuración de CORS para producción
import cors from 'cors'

const corsOptions = {
  origin: (origin, callback) => {
    const permitidos = [
      'https://mi-app.vercel.app',
      'https://mi-app-staging.vercel.app',
      process.env.NODE_ENV === 'development' ? 'http://localhost:5173' : null,
    ].filter(Boolean)

    if (!origin || permitidos.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error(\`CORS: origen \${origin} no permitido\`))
    }
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,   // ← necesario si usas cookies/JWT
}

app.use(cors(corsOptions))`,
            },
          ]}
        />
      </section>

      {/* Fetch avanzado */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🎣 Fetch Avanzado — Cliente robusto</h2>

        <CodeBlock
          title="api-client"
          files={[
            {
              filename: 'apiClient.js',
              language: 'javascript',
              code: `// Cliente HTTP reutilizable para todo el proyecto
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

class ApiError extends Error {
  constructor(status, message, data) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

async function request(endpoint, options = {}) {
  const url = \`\${BASE_URL}\${endpoint}\`
  const token = localStorage.getItem('token')

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: \`Bearer \${token}\` }),
      ...options.headers,
    },
    ...options,
  }

  const res = await fetch(url, config)

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new ApiError(res.status, errorData.error || 'Error del servidor', errorData)
  }

  // 204 No Content no tiene body
  if (res.status === 204) return null
  return res.json()
}

// API semántica
export const api = {
  get: (url, opts) => request(url, { method: 'GET', ...opts }),
  post: (url, body, opts) => request(url, { method: 'POST', body: JSON.stringify(body), ...opts }),
  put: (url, body, opts) => request(url, { method: 'PUT', body: JSON.stringify(body), ...opts }),
  patch: (url, body, opts) => request(url, { method: 'PATCH', body: JSON.stringify(body), ...opts }),
  delete: (url, opts) => request(url, { method: 'DELETE', ...opts }),
}

// Uso
const posts = await api.get('/api/posts?page=1')
const nuevo = await api.post('/api/posts', { title: 'Hola', body: 'Mundo' })
await api.delete(\`/api/posts/\${id}\`)`,
            },
          ]}
        />
      </section>

      {/* Demo en vivo */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🎬 Demo: Fetch a API real</h2>
        <LiveApiDemo />
      </section>

      {/* Ejercicios */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🎯 Ejercicios Prácticos</h2>
        <Exercise
          id="m4-e1"
          color="pink"
          title="¿Qué status HTTP usar?"
          description="Creaste un usuario exitosamente con POST /api/users. ¿Qué status code debería retornar el servidor?"
          type="multiple"
          options={[
            { id: 'a', text: '200 OK' },
            { id: 'b', text: '201 Created' },
            { id: 'c', text: '204 No Content' },
            { id: 'd', text: '202 Accepted' },
          ]}
          correct={['b']}
          hint="Hay un status específico para cuando se crea un recurso nuevo."
          explanation="201 Created es el status correcto para POST exitoso que crea un recurso. 200 es para GET/PUT/PATCH exitosos. 204 es para DELETE exitoso sin body. 202 es para operaciones asíncronas."
        />

        <Exercise
          id="m4-e2"
          color="pink"
          title="¿Dónde poner la lógica de negocio?"
          description="En una arquitectura Express bien estructurada, ¿dónde va la lógica de negocio (ej: calcular descuentos, validar reglas de negocio)?"
          type="multiple"
          options={[
            { id: 'a', text: 'Directamente en el route handler (app.post)' },
            { id: 'b', text: 'En los middlewares de CORS' },
            { id: 'c', text: 'En servicios/modules separados, llamados desde el controller' },
            { id: 'd', text: 'En el frontend, para reducir carga del servidor' },
          ]}
          correct={['c']}
          hint="Pensá en separación de responsabilidades: routes → controllers → services."
          explanation="La lógica de negocio va en Services (módulos separados). Los routes definen endpoints, los controllers orquestan la respuesta. Poner todo en app.post lleva al 'fat controller' anti-pattern. La lógica sensible nunca va en el frontend."
        />
      </section>

      {/* Tarea */}
      <HomeworkCard
        moduleId={4}
        color="pink"
        title="Conectar tu web Vercel a una API"
        description="Toma tu web ya desplegada en Vercel y conéctala a una API real. Usa la estructura del cliente HTTP aprendida para crear un CRUD completo."
        tasks={[
          { id: 't1', text: 'Crear un Express API con al menos 4 endpoints CRUD', detail: 'Podés usar json-server como mock backend' },
          { id: 't2', text: 'Implementar el apiClient.js con manejo de errores y headers' },
          { id: 't3', text: 'Configurar CORS correctamente para tu dominio de Vercel' },
          { id: 't4', text: 'Mostrar estados de loading y error en la UI' },
          { id: 't5', text: 'Deployar el backend en Railway o Render (gratis)', detail: 'El frontend en Vercel, backend en otro proveedor' },
        ]}
        deliverable="URL del frontend en Vercel + URL del backend deployado. Repo con ambos proyectos."
        dueLabel="Próxima clase"
        resources={[
          { label: 'Express.js Docs', url: 'https://expressjs.com' },
          { label: 'json-server', url: 'https://github.com/typicode/json-server' },
          { label: 'Railway (free tier)', url: 'https://railway.app' },
          { label: 'Render (free tier)', url: 'https://render.com' },
        ]}
      />

      <div className="flex justify-end pt-4 border-t border-white/10">
        <button
          onClick={onComplete}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 transition-all duration-200 active:scale-95"
        >
          Marcar módulo como completado <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
