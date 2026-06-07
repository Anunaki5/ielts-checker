import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export default function DemoSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="badge-primary badge mb-4">Live Demo</div>
            <h2 className="section-title mb-4">
              See Your Essay{' '}
              <span className="gradient-text">Analyzed in Seconds</span>
            </h2>
            <p className="section-subtitle mb-8">
              Paste your IELTS essay and receive immediate, detailed feedback across all four IELTS marking criteria.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Grammar and spelling errors highlighted',
                'Band scores for each IELTS criterion',
                'Vocabulary diversity and academic word usage',
                'Sentence complexity and readability',
                'Specific improvement suggestions',
              ].map(item => (
                <li key={item} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/checker" className="btn-primary text-base py-3.5">
              Try It Now — Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Demo mockup */}
          <div className="relative">
            <div className="card p-0 overflow-hidden shadow-2xl">
              <div className="bg-gradient-to-r from-primary-600 to-accent-600 px-5 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-white/30" />
                  <div className="w-3 h-3 rounded-full bg-white/30" />
                  <div className="w-3 h-3 rounded-full bg-white/30" />
                </div>
                <span className="text-white/80 text-xs font-mono ml-2">IELTSAce — Essay Analysis</span>
              </div>
              <div className="p-6 space-y-4">
                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">IELTS Task 2 — Opinion Essay</div>
                
                {/* Fake essay with highlights */}
                <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 leading-7 border border-gray-100">
                  <span>Many people believe that </span>
                  <span className="correction-error">goverments</span>
                  <span> should invest more in public transportation rather than building new roads. </span>
                  <span className="correction-suggestion">This essay will discuss</span>
                  <span> this issue and </span>
                  <span className="correction-warning">give my opinion</span>
                  <span>. In my view, investing in public transport is </span>
                  <span className="correction-suggestion">more better</span>
                  <span> for society as a whole...</span>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap gap-3 text-xs">
                  <span className="flex items-center gap-1"><span className="w-3 h-1 bg-rose-400 rounded inline-block"></span> Grammar error</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-1 bg-amber-400 rounded inline-block"></span> Style warning</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-1 bg-blue-400 rounded inline-block"></span> Suggestion</span>
                </div>

                {/* Band scores */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Task Achievement', score: 6.0, pct: 67, color: '#f59e0b' },
                    { label: 'Coherence', score: 6.5, pct: 72, color: '#6366f1' },
                    { label: 'Lexical Resource', score: 6.0, pct: 67, color: '#f59e0b' },
                    { label: 'Grammar', score: 5.5, pct: 61, color: '#f43f5e' },
                  ].map(c => (
                    <div key={c.label} className="bg-white rounded-xl p-3 border border-gray-100">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-500 truncate pr-1">{c.label}</span>
                        <span className="font-bold" style={{ color: c.color }}>{c.score}</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full">
                        <div className="h-full rounded-full" style={{ width: `${c.pct}%`, backgroundColor: c.color }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl p-4">
                  <div>
                    <div className="text-xs text-white/70">Overall Band Score</div>
                    <div className="font-display font-bold text-4xl">6.0</div>
                  </div>
                  <div className="text-right text-sm">
                    <div className="font-semibold">Competent User</div>
                    <div className="text-white/70 text-xs mt-0.5">247 words written</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
