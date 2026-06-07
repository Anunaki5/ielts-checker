import { CheckCircle2, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for occasional IELTS practice',
    cta: 'Get Started Free',
    href: '/auth/register',
    featured: false,
    features: [
      'Unlimited essay submissions',
      'Grammar & spelling checker',
      'Band score estimation',
      'Vocabulary analysis',
      'Readability score',
      'Task 1 & Task 2 support',
      'Save up to 10 essays',
      'Google Ads supported',
    ],
    missing: ['Ad-free experience', 'Unlimited essay storage', 'PDF report download', 'Priority support'],
  },
  {
    name: 'Premium',
    price: '$7',
    period: 'per month',
    description: 'For serious IELTS test-takers',
    cta: 'Start 7-Day Free Trial',
    href: '/auth/register?plan=premium',
    featured: true,
    features: [
      'Everything in Free',
      'Ad-free experience',
      'Unlimited essay storage',
      'PDF report download',
      'Detailed improvement tips',
      'Priority grammar checking',
      'Progress analytics dashboard',
      'Email support',
      'IELTS Writing eBook ($19 value)',
    ],
    missing: [],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="badge-primary badge mb-4">
            <Zap className="w-3 h-3 mr-1" />
            Simple Pricing
          </div>
          <h2 className="section-title mb-4">
            Start Free,{' '}
            <span className="gradient-text">Upgrade Anytime</span>
          </h2>
          <p className="section-subtitle mx-auto">
            No hidden fees. No credit card required for free plan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {PLANS.map(plan => (
            <div
              key={plan.name}
              className={`rounded-3xl overflow-hidden ${
                plan.featured
                  ? 'bg-gradient-to-br from-primary-600 to-accent-600 text-white shadow-2xl scale-105'
                  : 'bg-white border border-gray-200 shadow-card'
              }`}
            >
              {plan.featured && (
                <div className="text-center py-2 text-xs font-bold uppercase tracking-widest text-white/80 border-b border-white/20">
                  ✦ Most Popular
                </div>
              )}
              <div className="p-8">
                <div className={`text-sm font-semibold uppercase tracking-wider mb-2 ${plan.featured ? 'text-white/70' : 'text-gray-500'}`}>
                  {plan.name}
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="font-display font-bold text-5xl">{plan.price}</span>
                  <span className={`text-sm ${plan.featured ? 'text-white/70' : 'text-gray-500'}`}>/{plan.period}</span>
                </div>
                <p className={`text-sm mb-8 ${plan.featured ? 'text-white/80' : 'text-gray-500'}`}>
                  {plan.description}
                </p>

                <Link
                  to={plan.href}
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                    plan.featured
                      ? 'bg-white text-primary-700 hover:bg-gray-100'
                      : 'bg-primary-600 text-white hover:bg-primary-700 shadow-glow-sm hover:shadow-glow'
                  }`}
                >
                  {plan.cta}
                </Link>

                <ul className="mt-8 space-y-3">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${plan.featured ? 'text-white' : 'text-emerald-500'}`} />
                      <span className={plan.featured ? 'text-white/90' : 'text-gray-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          All plans include our core IELTS evaluation features. 
          <a href="/contact" className="text-primary-600 hover:underline ml-1">Contact us</a> for institutional pricing.
        </p>
      </div>
    </section>
  )
}
