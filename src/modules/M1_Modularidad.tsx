import React from 'react'
import CodeBlock from '../components/CodeBlock'
import Exercise from '../components/Exercise'
import HomeworkCard from '../components/HomeworkCard'
import { Package, Layers, ArrowRight, Lightbulb, AlertTriangle } from 'lucide-react'

export default function M1_Modularidad({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="space-y-10 stagger-children">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-pink-500/5 p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🧩</span>
            <div>
              <p className="text-purple-400 text-sm font-semibold">Módulo 1</p>
              <h1 className="text-3xl font-extrabold text-white">Modularidad Avanzada</h1>
            </div>
          </div>
          <p className="text-slate-300 text-lg max-w-2xl">
            Aprende a estructurar código escalable con ES Modules, el patrón barrel, dynamic imports y la separación de responsabilidades. Tu código nunca volverá a ser un monolito.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {['ES Modules', 'Barrel Pattern', 'Dynamic Imports', 'SRP', 'Tree Shaking'].map(t => (
              <span key={t} className="tag bg-purple-500/20 text-purple-300">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Sección 1: ¿Por qué módulos? */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
            <Layers size={16} className="text-purple-400" />
          </div>
          <h2 className="text-xl font-bold text-white">¿Por qué modularizar?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: '🔍', title: 'Legibilidad', desc: 'Archivos pequeños y enfocados son fáciles de leer y entender.' },
            { icon: '♻️', title: 'Reutilización', desc: 'Un módulo bien hecho puede usarse en múltiples proyectos.' },
            { icon: '🧪', title: 'Testabilidad', desc: 'Las funciones puras en módulos son triviales de testear.' },
          ].map(card => (
            <div key={card.title} className="glass rounded-2xl p-5">
              <span className="text-3xl">{card.icon}</span>
              <h3 className="font-bold text-white mt-2">{card.title}</h3>
              <p className="text-slate-400 text-sm mt-1">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
          <AlertTriangle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-300 font-semibold text-sm">El anti-patrón: el archivo de 1000 líneas</p>
            <p className="text-slate-400 text-sm mt-1">
              Un solo <code className="text-red-300 font-mono text-xs bg-red-500/10 px-1 rounded">app.js</code> con toda la lógica = infierno de mantenimiento. Lo hemos visto todos. No seas ese desarrollador.
            </p>
          </div>
        </div>
      </section>

      {/* Sección 2: ES Modules */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
            <Package size={16} className="text-purple-400" />
          </div>
          <h2 className="text-xl font-bold text-white">ES Modules — Exports & Imports</h2>
        </div>

        <p className="text-slate-300">Los ES Modules son el estándar nativo de JavaScript desde ES2015. Permiten dividir el código en archivos que se exportan e importan explícitamente.</p>

        <CodeBlock
          title="es-modules-demo"
          files={[
            {
              filename: 'math.js',
              language: 'javascript',
              code: `// Named exports — exporta múltiples cosas
export const PI = 3.14159

export function sumar(a, b) {
  return a + b
}

export function multiplicar(a, b) {
  return a * b
}

// Default export — una sola cosa "principal"
export default function calcularArea(radio) {
  return PI * radio ** 2
}`,
            },
            {
              filename: 'main.js',
              language: 'javascript',
              code: `// Named imports (los nombres deben coincidir)
import { PI, sumar, multiplicar } from './math.js'

// Default import (el nombre puede ser cualquiera)
import calcularArea from './math.js'

// También puedes combinarlos
import calcularArea, { PI, sumar } from './math.js'

// Alias para evitar colisiones de nombres
import { sumar as add } from './math.js'

console.log(sumar(2, 3))        // 5
console.log(calcularArea(5))    // 78.53...
console.log(add(10, 20))        // 30`,
            },
            {
              filename: 'all-import.js',
              language: 'javascript',
              code: `// Namespace import — importa todo bajo un objeto
import * as MathUtils from './math.js'

console.log(MathUtils.PI)            // 3.14159
console.log(MathUtils.sumar(1, 2))   // 3

// Útil cuando no sabes cuántas funciones tiene el módulo
// o quieres evitar conflictos de nombres globales`,
            },
          ]}
        />
      </section>

      {/* Sección 3: Barrel Pattern */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span>🛢️</span> El Patrón Barrel (index.js)
        </h2>
        <p className="text-slate-300">
          Un <em className="text-purple-300">barrel</em> es un archivo <code className="font-mono text-xs bg-purple-500/10 text-purple-300 px-1 rounded">index.js</code> que re-exporta todo lo de una carpeta, simplificando los imports.
        </p>

        <CodeBlock
          title="barrel-pattern"
          files={[
            {
              filename: 'sin-barrel.js',
              language: 'javascript',
              code: `// Sin barrel — imports verbosos y frágiles 😖
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'`,
            },
            {
              filename: 'con-barrel.js',
              language: 'javascript',
              code: `// Con barrel — limpio y elegante ✨
import { Button, Modal, Card, Input, Badge } from '../../components/ui'

// El archivo components/ui/index.js contiene:
// export { default as Button } from './Button'
// export { default as Modal } from './Modal'
// export { default as Card } from './Card'
// etc.`,
            },
            {
              filename: 'ui/index.js',
              language: 'javascript',
              code: `// components/ui/index.js (el barrel)
export { default as Button } from './Button'
export { default as Modal } from './Modal'
export { default as Card } from './Card'
export { default as Input } from './Input'
export { default as Badge } from './Badge'

// Tip: también puedes re-exportar tipos en TypeScript
// export type { ButtonProps } from './Button'`,
            },
          ]}
        />

        <div className="flex items-start gap-3 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
          <Lightbulb size={18} className="text-yellow-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-yellow-300 font-semibold text-sm">⚠️ Cuidado con el tree-shaking</p>
            <p className="text-slate-400 text-sm mt-1">
              Los barrels pueden romper el tree-shaking en algunos bundlers si se importa todo. Bundlers como Vite y webpack 5 lo manejan bien, pero siempre verifica el bundle final con <code className="text-yellow-300 font-mono text-xs">--analyze</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Sección 4: Dynamic Imports */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span>⚡</span> Dynamic Imports — Code Splitting
        </h2>
        <p className="text-slate-300">
          Los imports dinámicos permiten cargar módulos <em className="text-cyan-300">bajo demanda</em>, reduciendo el bundle inicial y mejorando el tiempo de carga.
        </p>

        <CodeBlock
          title="dynamic-imports"
          files={[
            {
              filename: 'lazy-load.js',
              language: 'javascript',
              code: `// Import dinámico — devuelve una Promise
async function cargarGrafico() {
  const { Chart } = await import('./Chart.js')
  const chart = new Chart(document.getElementById('canvas'))
  chart.render()
}

// Cargar módulo solo cuando el usuario hace click
document.getElementById('btn-grafico').addEventListener('click', cargarGrafico)

// Con manejo de errores
async function cargarModuloSeguro(ruta) {
  try {
    const modulo = await import(ruta)
    return modulo
  } catch (error) {
    console.error('No se pudo cargar el módulo:', error)
    return null
  }
}`,
            },
            {
              filename: 'react-lazy.jsx',
              language: 'jsx',
              code: `import React, { lazy, Suspense } from 'react'

// React.lazy usa dynamic import internamente
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Analytics = lazy(() => import('./pages/Analytics'))

function App() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <Dashboard />
    </Suspense>
  )
}

// Resultado: Dashboard.js se carga solo cuando se necesita
// El bundle inicial es mucho más pequeño 🚀`,
            },
          ]}
        />
      </section>

      {/* Ejercicio Práctico */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span>🎯</span> Ejercicio Práctico
        </h2>
        <Exercise
          id="m1-e1"
          color="purple"
          title="¿Cuál es la diferencia entre default y named export?"
          description="Dado el siguiente código, ¿qué import es correcto para obtener la función `calcular`?"
          type="multiple"
          options={[
            { id: 'a', text: 'import calcular from "./utils.js"' },
            { id: 'b', text: 'import { calcular } from "./utils.js"' },
            { id: 'c', text: 'import * as calcular from "./utils.js"' },
            { id: 'd', text: 'require("./utils.js").calcular' },
          ]}
          correct={['b']}
          hint="Los named exports se importan con llaves {}. El default export no lleva llaves."
          explanation="Los named exports (export function calcular) se importan con { calcular }. Solo el default export se importa sin llaves. La opción D es sintaxis CommonJS (Node), no ES Modules."
        />

        <Exercise
          id="m1-e2"
          color="purple"
          title="¿Cuándo usar dynamic import?"
          description="Selecciona TODOS los casos donde tiene sentido usar import() dinámico en lugar de import estático."
          type="checklist"
          options={[
            { id: 'a', text: 'Un módulo de traducción que solo carga si el usuario cambia el idioma' },
            { id: 'b', text: 'El archivo de configuración que se usa en toda la app' },
            { id: 'c', text: 'Un editor de código pesado que solo aparece en /admin' },
            { id: 'd', text: 'Una librería de gráficos que se muestra al hacer click en un botón' },
          ]}
          correct={['a', 'c', 'd']}
          hint="El import dinámico es ideal cuando el módulo NO es necesario en el primer render."
          explanation="Los casos A, C y D son ideales para lazy-loading: son funcionalidades opcionales o condicionales. El caso B (configuración global) debe importarse estáticamente porque se necesita desde el inicio."
        />
      </section>

      {/* Tarea para la casa */}
      <HomeworkCard
        moduleId={1}
        color="purple"
        title="Librería de Utilidades Modular"
        description="Crear una mini librería de utilidades organizando funciones en módulos separados con un barrel pattern. El objetivo es experimentar cómo los imports se simplifican."
        tasks={[
          { id: 't1', text: 'Crear carpeta src/utils/ con al menos 3 módulos temáticos', detail: 'Ej: string.js, array.js, date.js' },
          { id: 't2', text: 'Cada módulo debe tener al menos 3 funciones exportadas', detail: 'Usar named exports' },
          { id: 't3', text: 'Crear src/utils/index.js como barrel que re-exporte todo' },
          { id: 't4', text: 'En main.js, importar usando el barrel y mostrar el resultado en consola' },
          { id: 't5', text: 'Agregar UN dynamic import para un módulo "heavy" simulado', detail: 'Puede ser un módulo que tarde 1s con setTimeout' },
        ]}
        deliverable="Link al repo GitHub con el código. En el README explicar la estructura de carpetas."
        dueLabel="Próxima clase"
        resources={[
          { label: 'MDN: ES Modules', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules' },
          { label: 'JavaScript.info: Modules', url: 'https://javascript.info/modules' },
          { label: 'Vite: Code Splitting', url: 'https://vitejs.dev/guide/features.html#dynamic-import' },
        ]}
      />

      {/* Botón completar */}
      <div className="flex justify-end pt-4 border-t border-white/10">
        <button
          onClick={onComplete}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all duration-200 active:scale-95"
        >
          Marcar módulo como completado
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
