import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Star, Sparkles, BarChart3, BookOpen } from 'lucide-react'

const STATS = [
  { value: '50K+', label: 'Essays Analyzed' },
  { value: '98%', label: 'Accuracy Rate' },
  { value: '4.9★', label: 'User Rating' },
  { value: 'Free', label: 'Always Free' },
]

const FEATURES = [
  'Instant Grammar Correction',
  'IELTS Band Score Estimate',
  'Vocabulary Enhancement',
  'Coherence Analysis',
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden hero-mesh">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-[10%] w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 left-[5%] w-96 h-96 bg-accent-500/8 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-400/5 rounded-full blur-3xl" />
      </div>

      {/* Floating badges */}
      <div className="absolute top-[22%] right-[8%] hidden xl:block animate-float">
        <div className="glass-card px-4 py-3 shadow-card flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <div className="text-xs text-gray-500">Band Score</div>
            <div className="font-display font-bold text-gray-900">7.5</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[28%] left-[6%] hidden xl:block animate-float" style={{ animationDelay: '2s' }}>
        <div className="glass-card px-4 py-3 shadow-card flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-600" />
          </div>
          <div>
            <div className="text-xs text-gray-500">Grammar Score</div>
            <div className="font-display font-bold text-gray-900">94%</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-100 rounded-full text-sm font-semibold text-primary-700 mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              Free IELTS Writing Checker — No Sign-Up Required
            </div>

            <h1 className="section-title mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Ace Your IELTS{' '}
              <span className="gradient-text">Writing</span>{' '}
              with AI Feedback
            </h1>

            <p className="section-subtitle mb-8 mx-auto lg:mx-0 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Get instant, detailed feedback on your IELTS essays. Grammar corrections, band score estimates, 
              vocabulary enhancement, and expert writing tips — completely free.
            </p>

            {/* Features checklist */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-10 text-left animate-slide-up" style={{ animationDelay: '0.3s' }}>
              {FEATURES.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/checker" className="btn-primary text-base py-3.5 px-8 shadow-glow hover:shadow-glow-lg">
                Check My Essay Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/auth/register" className="btn-secondary text-base py-3.5 px-8">
                <BookOpen className="w-5 h-5" />
                Create Free Account
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3 mt-8 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="flex -space-x-2">
                {['#6366f1', '#d946ef', '#10b981', '#f59e0b', '#f43f5e'].map((color, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: color }}>
                    {['A', 'B', 'S', 'M', 'R'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
                </div>
                <span className="text-xs text-gray-500">Trusted by 50,000+ IELTS candidates</span>
              </div>
            </div>
          </div>

          {/* Right — Mock UI */}
          <div className="relative animate-slide-in-right" style={{ animationDelay: '0.3s' }}>
            <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Mock toolbar */}
              <div className="bg-gray-50 border-b border-gray-100 px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  </div>
                  <span className="text-xs text-gray-500 ml-2 font-mono">IELTS Task 2 — Essay Analysis</span>
                </div>
                <div className="badge-primary badge text-xs">Analyzing...</div>
              </div>

              {/* Mock content */}
              <div className="p-5 space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Your Essay</div>
                  <div className="text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <span className="text-gray-800">In recent years, </span>
                    <span className="correction-error" title="Consider: 'has become'">have became</span>
                    <span className="text-gray-800"> increasingly common for </span>
                    <span className="correction-suggestion" title="More precise: 'individuals'">people</span>
                    <span className="text-gray-800"> to work remotely. This essay will </span>
                    <span className="correction-warning" title="More academic: 'examine'">discuss</span>
                    <span className="text-gray-800"> the advantages and disadvantages of this trend...</span>
                  </div>
                </div>

                {/* Band scores */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Task Achievement', score: 7.0, color: 'text-primary-600 bg-primary-50' },
                    { label: 'Coherence', score: 6.5, color: 'text-amber-600 bg-amber-50' },
                    { label: 'Lexical Resource', score: 7.0, color: 'text-primary-600 bg-primary-50' },
                    { label: 'Grammar', score: 6.5, color: 'text-amber-600 bg-amber-50' },
                  ].map(c => (
                    <div key={c.label} className={`rounded-xl px-3 py-2.5 ${c.color}`}>
                      <div className="text-xs text-gray-500 truncate">{c.label}</div>
                      <div className="font-display font-bold text-xl">{c.score}</div>
                    </div>
                  ))}
                </div>

                {/* Overall band */}
                <div className="bg-gradient-to-r from-primary-600 to-accent-500 rounded-xl p-4 text-white flex items-center justify-between">
                  <div>
                    <div className="text-xs text-white/70 uppercase tracking-wider">Overall Band</div>
                    <div className="font-display font-bold text-4xl">6.5</div>
                    <div className="text-xs text-white/80 mt-0.5">Good — Competent User</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-white/70">Word Count</div>
                    <div className="font-semibold text-xl">287</div>
                    <div className="text-xs text-emerald-300">✓ Above minimum</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in" style={{ animationDelay: '0.7s' }}>
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-bold text-3xl lg:text-4xl gradient-text">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
