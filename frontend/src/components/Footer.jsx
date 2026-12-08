import { Code2 } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#080d1a]/80 px-6 py-5 text-center sm:text-left">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
        <div className="flex items-center gap-2 text-slate-300">
          <Code2 className="h-4 w-4 text-blue-400" />
          <h3 className="text-sm font-semibold">
            CodeQuest - Smart Coding Practice
          </h3>
        </div>

        <p className="text-xs text-slate-500">
          © 2026 CodeQuest. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
