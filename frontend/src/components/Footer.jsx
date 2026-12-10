import { Code2 } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#0d0f13] px-6 py-4 text-center sm:text-left">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
        <div className="flex items-center gap-2 text-zinc-300">
          <Code2 className="h-4 w-4 text-emerald-400" />
          <h3 className="text-xs font-medium">
            CodeQuest - Smart Coding Practice
          </h3>
        </div>

        <p className="text-xs text-zinc-500">
          © 2026 CodeQuest. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
