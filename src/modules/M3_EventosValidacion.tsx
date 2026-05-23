import React, { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import Exercise from '../components/Exercise'
import HomeworkCard from '../components/HomeworkCard'
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react'

interface FieldState {
  value: string
  touched: boolean
}

function ValidationDemo() {
  const [fields, setFields] = useState<Record<string, FieldState>>({
    nombre: { value: '', touched: false },
    email: { value: '', touched: false },
    password: { value: '', touched: false },
  })
  const [submitted, setSubmitted] = useState(false)

  const rules: Record<string, (v: string) => string | null> = {
    nombre: v => v.trim().length < 3 ? 'Mínimo 3 caracteres' : null,
    email: v => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Email inválido' : null,
    password: v => v.length < 8 ? 'Mínimo 8 caracteres' : null,
  }

  const getError = (name: string) => rules[name]?.(fields[name].value) ?? null
  const isValid = Object.keys(rules).every(k => !getError(k))

  const update = (name: string, value: string) =>
    setFields(prev => ({ ...prev, [name]: { value, touched: true } }))

  const fieldLabels: Record<string, string> = { nombre: 'Nombre', email: 'Email', password: 'Contraseña' }

  return (
    <div className="rounded-2xl border border-green-500/20 bg-green-500/5 p-5 space-y-4">
      <h3 className="font-bold text-white">🎬 Demo: Validación en tiempo real</h3>
      {Object.keys(fields).map(name => {
        const error = getError(name)
        const touched = fields[name].touched
        const showError = touched && error
        const showOk = touched && !error && fields[name].value
        return (
          <div key={name} className="space-y-1">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              {fieldLabels[name]}
              {showOk && <CheckCircle2 size={14} className="text-green-400" />}
              {showError && <XCircle size={14} className="text-red-400" />}
            </label>
            <input
              type={name === 'password' ? 'password' : 'text'}
              value={fields[name].value}
              onChange={e => update(name, e.target.value)}
              placeholder={name === 'email' ? 'tu@email.com' : name === 'password' ? '••••••••' : 'Tu nombre'}
              className={`w-full px-3 py-2 rounded-xl bg-dark-700 border text-white text-sm outline-none transition-all ${
                showError ? 'border-red-500/60 focus:border-red-400' :
                showOk ? 'border-green-500/60 focus:border-green-400' :
                'border-white/10 focus:border-purple-400/60'
              }`}
            />
            {showError && <p className="text-xs text-red-400">{error}</p>}
          </div>
        )
      })}
      {submitted && isValid && (
        <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-300 text-sm font-semibold">
          ✅ ¡Formulario válido! (en producción se haría el fetch aquí)
        </div>
      )}
      <button
        onClick={() => {
          setFields(prev => Object.fromEntries(Object.entries(prev).map(([k, v]) => [k, { ...v, touched: true }])))
          setSubmitted(true)
        }}
        className="w-full py-2 rounded-xl bg-green-500/20 border border-green-500/30 text-green-300 font-semibold text-sm hover:bg-green-500/30 transition-all"
      >
        Enviar formulario
      </button>
    </div>
  )
}

export default function M3_EventosValidacion({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="space-y-10 stagger-children">
      <div className="relative overflow-hidden rounded-3xl border border-green-500/20 bg-gradient-to-br from-green-500/10 to-emerald-500/5 p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🎯</span>
            <div>
              <p className="text-green-400 text-sm font-semibold">Módulo 3</p>
              <h1 className="text-3xl font-extrabold text-white">Eventos y Validación</h1>
            </div>
          </div>
          <p className="text-slate-300 text-lg max-w-2xl">
            Construye arquitecturas event-driven con CustomEvents, implementa el patrón pub/sub, y valida datos como lo hace Zod — sin instalar nada.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {['CustomEvent', 'EventEmitter', 'Pub/Sub', 'Schema Validation', 'Runtime Types'].map(t => (
              <span key={t} className="tag bg-green-500/20 text-green-300">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* CustomEvents */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">📢 CustomEvent API</h2>
        <p className="text-slate-300">Los CustomEvents permiten crear eventos propios y comunicar partes del DOM que no tienen relación directa — sin necesidad de frameworks.</p>

        <CodeBlock
          title="custom-events"
          files={[
            {
              filename: 'emitir.js',
              language: 'javascript',
              code: `// Emitir un evento personalizado con datos
function notificarProductoAgregado(producto) {
  const evento = new CustomEvent('producto:agregado', {
    detail: { producto, timestamp: Date.now() },
    bubbles: true,      // ← el evento sube por el DOM
    cancelable: false,
  })
  document.dispatchEvent(evento)
}

// Usarlo
notificarProductoAgregado({ id: 42, nombre: 'Laptop', precio: 1200 })`,
            },
            {
              filename: 'escuchar.js',
              language: 'javascript',
              code: `// Escuchar el evento desde cualquier parte del app
document.addEventListener('producto:agregado', (evento) => {
  const { producto, timestamp } = evento.detail

  console.log(\`Producto agregado: \${producto.nombre}\`)
  actualizarContadorCarrito()
  mostrarToast(\`\${producto.nombre} agregado al carrito!\`)
})

// Remover el listener cuando ya no es necesario
function limpiar() {
  document.removeEventListener('producto:agregado', handler)
}`,
            },
          ]}
        />
      </section>

      {/* Pub/Sub Pattern */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">📡 Patrón Pub/Sub (EventEmitter)</h2>
        <p className="text-slate-300">
          El patrón Publish/Subscribe desacopla emisores de receptores. Es la base de RxJS, Node.js EventEmitter, y frameworks como Vue.
        </p>

        <CodeBlock
          title="event-emitter"
          files={[
            {
              filename: 'EventEmitter.js',
              language: 'javascript',
              code: `// EventEmitter casero — el corazón del patrón pub/sub
class EventEmitter {
  #listeners = new Map()

  on(evento, callback) {
    if (!this.#listeners.has(evento)) {
      this.#listeners.set(evento, [])
    }
    this.#listeners.get(evento).push(callback)
    return this  // ← fluent API: emitter.on('x', fn).on('y', fn2)
  }

  off(evento, callback) {
    const lista = this.#listeners.get(evento) ?? []
    this.#listeners.set(evento, lista.filter(fn => fn !== callback))
    return this
  }

  emit(evento, ...args) {
    const lista = this.#listeners.get(evento) ?? []
    lista.forEach(fn => fn(...args))
    return this
  }

  once(evento, callback) {
    const wrapper = (...args) => {
      callback(...args)
      this.off(evento, wrapper)  // ← se auto-destruye
    }
    return this.on(evento, wrapper)
  }
}

export default new EventEmitter()  // singleton`,
            },
            {
              filename: 'uso.js',
              language: 'javascript',
              code: `import bus from './EventEmitter.js'

// carrito.js — publica eventos
bus.emit('carrito:actualizado', { items: 3, total: 150 })

// navbar.js — se suscribe
bus.on('carrito:actualizado', ({ items }) => {
  document.querySelector('#badge').textContent = items
})

// analytics.js — también se suscribe al mismo evento
bus.on('carrito:actualizado', ({ items, total }) => {
  gtag('event', 'cart_update', { item_count: items, value: total })
})

// Ambos módulos son independientes entre sí 💪`,
            },
          ]}
        />
      </section>

      {/* Validación */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🛡️ Validación de Datos — Schema Runtime</h2>
        <p className="text-slate-300">
          Validar datos en runtime es crítico en el borde frontend/backend. Aquí construimos un mini-validador estilo Zod sin dependencias.
        </p>

        <CodeBlock
          title="schema-validation"
          files={[
            {
              filename: 'validator.js',
              language: 'javascript',
              code: `// Mini validador de schemas — estilo Zod lite
function crearSchema(reglas) {
  return {
    validar(datos) {
      const errores = {}

      for (const [campo, regla] of Object.entries(reglas)) {
        const error = regla(datos[campo])
        if (error) errores[campo] = error
      }

      const esValido = Object.keys(errores).length === 0
      return { esValido, errores }
    },
    parseOThrow(datos) {
      const resultado = this.validar(datos)
      if (!resultado.esValido) {
        throw new Error(\`Validación falló: \${JSON.stringify(resultado.errores)}\`)
      }
      return datos
    }
  }
}

// Reglas reutilizables
const required = msg => v => !v ? msg : null
const minLen = (n, msg) => v => (v?.length ?? 0) < n ? msg : null
const isEmail = msg => v => !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v) ? msg : null
const isNumber = msg => v => isNaN(Number(v)) ? msg : null

// Schema de usuario
const userSchema = crearSchema({
  nombre: required('El nombre es obligatorio'),
  email: isEmail('Email inválido'),
  edad: isNumber('Debe ser un número'),
})`,
            },
            {
              filename: 'uso-schema.js',
              language: 'javascript',
              code: `// Validar antes de enviar al servidor
async function registrarUsuario(formData) {
  const resultado = userSchema.validar(formData)

  if (!resultado.esValido) {
    mostrarErrores(resultado.errores)
    return
  }

  // Los datos son válidos ✅
  const res = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })

  return res.json()
}

// Validar datos de API (nunca confíes en el backend 👀)
async function fetchUser(id) {
  const data = await fetch(\`/api/users/\${id}\`).then(r => r.json())
  return userSchema.parseOThrow(data)  // lanza si el backend nos manda basura
}`,
            },
          ]}
        />

        <ValidationDemo />
      </section>

      {/* Ejercicios */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">🎯 Ejercicios Prácticos</h2>
        <Exercise
          id="m3-e1"
          color="green"
          title="CustomEvent vs addEventListener nativo"
          description="¿Cuál es la ventaja principal de usar CustomEvent sobre eventos nativos del DOM como 'click' o 'change' para comunicar módulos?"
          type="multiple"
          options={[
            { id: 'a', text: 'Los CustomEvents son más rápidos en performance' },
            { id: 'b', text: 'Se pueden adjuntar datos personalizados en el objeto detail y crear contratos claros entre módulos' },
            { id: 'c', text: 'Los CustomEvents no necesitan removeEventListener' },
            { id: 'd', text: 'Solo los CustomEvents funcionan en todos los browsers' },
          ]}
          correct={['b']}
          hint="La clave está en el objeto 'detail' y el desacoplamiento."
          explanation="Los CustomEvents permiten pasar datos arbitrarios via 'detail' y crear eventos con nombres semánticos (ej: 'carrito:actualizado') que crean un contrato explícito entre módulos sin que se conozcan entre sí."
        />

        <Exercise
          id="m3-e2"
          color="green"
          title="¿Cuándo validar datos?"
          description="Selecciona TODOS los momentos donde es importante validar datos en una aplicación web."
          type="checklist"
          options={[
            { id: 'a', text: 'Antes de enviar un formulario al servidor' },
            { id: 'b', text: 'Al recibir respuestas de una API externa' },
            { id: 'c', text: 'Solo en el servidor, no en el cliente' },
            { id: 'd', text: 'Al leer datos de localStorage' },
          ]}
          correct={['a', 'b', 'd']}
          hint="La validación debe hacerse en múltiples capas — defense in depth."
          explanation="A, B y D son correctos. La validación debe ser multicapa: en el cliente (para UX), al recibir datos externos (para seguridad) y al leer storage (que puede estar corrupto). C es falso — nunca confíes solo en el servidor para la experiencia del usuario."
        />
      </section>

      {/* Tarea */}
      <HomeworkCard
        moduleId={3}
        color="green"
        title="EventEmitter para Carrito de Compras"
        description="Implementar un carrito de compras usando el patrón pub/sub. Múltiples partes del UI deben reaccionar a los cambios del carrito sin conocerse entre sí."
        tasks={[
          { id: 't1', text: 'Instanciar el EventEmitter y crear carrito.js con add/remove/clear' },
          { id: 't2', text: 'carrito.js emite eventos: carrito:add, carrito:remove, carrito:cleared' },
          { id: 't3', text: 'navbar.js se suscribe y actualiza el badge con el conteo' },
          { id: 't4', text: 'sidebar.js se suscribe y muestra el listado de ítems' },
          { id: 't5', text: 'Agregar schema de validación para el producto antes de agregarlo', detail: 'Validar: nombre (string), precio (number > 0), cantidad (entero > 0)' },
        ]}
        deliverable="Repo GitHub con el código. Demo en vivo en Vercel o GitHub Pages."
        dueLabel="Próxima clase"
        resources={[
          { label: 'MDN: CustomEvent', url: 'https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent' },
          { label: 'Node.js: EventEmitter', url: 'https://nodejs.org/api/events.html' },
          { label: 'Zod Docs', url: 'https://zod.dev' },
        ]}
      />

      <div className="flex justify-end pt-4 border-t border-white/10">
        <button
          onClick={onComplete}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 transition-all duration-200 active:scale-95"
        >
          Marcar módulo como completado <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
