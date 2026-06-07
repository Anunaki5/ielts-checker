import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'Is IELTSAce completely free to use?',
    a: 'Yes! The core features including grammar checking, band score estimation, and vocabulary analysis are completely free. We offer a premium plan for ad-free experience and additional features.',
  },
  {
    q: 'How accurate is the band score estimator?',
    a: 'Our band score algorithm is based on official IELTS band descriptors and has been calibrated using thousands of sample essays. Most users find it within 0.5 bands of their actual score, though it\'s an estimate and should not replace official IELTS preparation.',
  },
  {
    q: 'Does it support both Task 1 and Task 2?',
    a: 'Absolutely. IELTSAce provides specialized feedback for IELTS Academic Writing Task 1 (describing graphs, charts, maps, and processes) and Task 2 (argumentative and discursive essays).',
  },
  {
    q: 'How does the grammar checking work?',
    a: 'We use the LanguageTool API, a powerful open-source grammar checker that detects over 7,000 types of errors including grammar, spelling, punctuation, and style issues in English.',
  },
  {
    q: 'Can I save my essays and track progress?',
    a: 'Yes! Create a free account to save unlimited essays, access your feedback history, track your band score progress over time, and download detailed reports as PDF.',
  },
  {
    q: 'What is the minimum word count required?',
    a: 'IELTS guidelines require minimum 150 words for Task 1 and 250 words for Task 2. Our tool will flag essays below these thresholds as they may receive penalties in actual tests.',
  },
  {
    q: 'How is vocabulary diversity calculated?',
    a: 'Vocabulary diversity (Type-Token Ratio) measures the ratio of unique words to total words. A higher ratio indicates a richer vocabulary. We also analyze academic word list (AWL) usage and suggest advanced alternatives for common words.',
  },
  {
    q: 'Is my essay data private?',
    a: 'We take privacy seriously. Your essays are stored securely in Supabase with row-level security. We do not share your essays with third parties. See our Privacy Policy for full details.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Everything you need to know about IELTSAce.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-gray-600 leading-relaxed text-sm animate-slide-up">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
