import React, { useState } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { Copy, Check, Terminal } from 'lucide-react'

interface CodeFile {
  filename: string
  language: string
  code: string
}

interface CodeBlockProps {
  files: CodeFile[]
  title?: string
}

const customTheme = {
  ...oneDark,
  'pre[class*="language-"]': {
    ...oneDark['pre[class*="language-"]'],
    background: 'transparent',
    margin: 0,
    padding: '1rem',
    fontSize: '0.8125rem',
    lineHeight: '1.6',
  },
  'code[class*="language-"]': {
    ...oneDark['code[class*="language-"]'],
    background: 'transparent',
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
  },
}

export default function CodeBlock({ files, title }: CodeBlockProps) {
  const [activeTab, setActiveTab] = useState(0)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(files[activeTab].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0d1117]">
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          {title && (
            <span className="text-xs text-slate-400 font-mono ml-2 flex items-center gap-1">
              <Terminal size={12} /> {title}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {files.map((f, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`text-xs px-3 py-1 rounded-md font-mono transition-all ${
                activeTab === i
                  ? 'bg-purple-500/30 text-purple-300 border border-purple-500/40'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {f.filename}
            </button>
          ))}
          <button
            onClick={handleCopy}
            className="ml-2 p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/10 transition-all"
            title="Copiar código"
          >
            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          </button>
        </div>
      </div>
      <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
        <SyntaxHighlighter
          language={files[activeTab].language}
          style={customTheme}
          showLineNumbers
          lineNumberStyle={{ color: '#374151', fontSize: '0.75rem', minWidth: '2.5rem' }}
          wrapLines
        >
          {files[activeTab].code}
        </SyntaxHighlighter>
      </div>
    </div>
  )
}
