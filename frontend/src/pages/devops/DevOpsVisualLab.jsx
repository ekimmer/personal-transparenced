import { FlaskConical, Sparkles } from 'lucide-react'

export default function DevOpsVisualLab() {
  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-6 rounded-2xl border border-slate-200 bg-gradient-to-r from-indigo-900 to-slate-800 p-6 text-white">
        <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wide">
          <FlaskConical className="h-3.5 w-3.5" />
          DevOps Lab
        </p>
        <h1 className="text-3xl font-bold">Visual Lab</h1>
        <p className="mt-2 text-sm text-slate-200">
        DevOps-owned space for local visual experiments and safe UI toggles.
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-800">
          <Sparkles className="h-4 w-4 text-indigo-500" />
          Coming next in this space
        </p>
        <p className="text-sm text-slate-700">
          Theme toggles, UX variant flags, and safe local-only experiments will live here so your
          team can iterate on look-and-feel without impacting non-DevOps users.
        </p>
      </div>
    </div>
  )
}
