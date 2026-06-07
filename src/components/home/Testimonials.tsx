import { Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Aisha Rahman',
    country: '🇦🇪 UAE',
    band: 'Band 8.0',
    avatar: 'AR',
    color: '#6366f1',
    text: 'IELTSAce helped me identify my weak areas in coherence and grammar. After 3 weeks of practice with instant feedback, I improved from Band 6.5 to 8.0. The vocabulary suggestions were incredibly useful!',
  },
  {
    name: 'Nguyen Minh Duc',
    country: '🇻🇳 Vietnam',
    band: 'Band 7.5',
    avatar: 'ND',
    color: '#d946ef',
    text: 'The band score estimator is remarkably accurate. It predicted 7.5 for me and I got exactly 7.5 in my actual IELTS test. The Task Achievement feedback helped me understand what examiners look for.',
  },
  {
    name: 'Priya Sharma',
    country: '🇮🇳 India',
    band: 'Band 7.0',
    avatar: 'PS',
    color: '#10b981',
    text: 'As a free tool, this is absolutely incredible. The grammar checking caught errors I never noticed, and the academic vocabulary suggestions completely transformed my writing style.',
  },
  {
    name: 'Carlos Mendez',
    country: '🇲🇽 Mexico',
    band: 'Band 6.5',
    avatar: 'CM',
    color: '#f59e0b',
    text: 'I was struggling with Task 2 coherence. The detailed feedback on cohesive devices and paragraph structure made a huge difference. Went from Band 5.5 to 6.5 in just one month!',
  },
  {
    name: 'Li Wei',
    country: '🇨🇳 China',
    band: 'Band 7.0',
    avatar: 'LW',
    color: '#f43f5e',
    text: 'The readability analysis helped me understand that my sentences were too long and complex. Now I write clearer sentences and my coherence score improved significantly.',
  },
  {
    name: 'Fatima Al-Zahrawi',
    country: '🇸🇦 Saudi Arabia',
    band: 'Band 7.5',
    avatar: 'FA',
    color: '#8b5cf6',
    text: 'Excellent tool for IELTS preparation. The vocabulary diversity score motivated me to expand my lexical range. The progress tracking feature showed me exactly how much I was improving.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="badge-success badge mb-4">
            <Star className="w-3 h-3 mr-1 fill-current" />
            Student Success Stories
          </div>
          <h2 className="section-title mb-4">
            Real Results from{' '}
            <span className="gradient-text">Real Students</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Join thousands of IELTS candidates who have improved their band scores using IELTSAce.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card p-6 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.country}</div>
                  </div>
                </div>
                <div className="badge-primary badge text-xs font-bold">{t.band}</div>
              </div>

              <div className="flex mb-3">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <Quote className="w-6 h-6 text-primary-200 mb-2 flex-shrink-0" />
              <p className="text-gray-600 text-sm leading-relaxed flex-1">{t.text}</p>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-gray-400">
          {['4.9/5 App Rating', '50,000+ Essays Checked', '98% Accuracy', 'Free Forever'].map(badge => (
            <div key={badge} className="flex items-center gap-2 text-sm">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-medium text-gray-600">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
