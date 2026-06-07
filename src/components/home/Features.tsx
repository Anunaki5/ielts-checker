import { 
  SpellCheck, BarChart3, BookOpen, Zap, TrendingUp, FileText,
  Brain, Target, Award, Clock
} from 'lucide-react'

const FEATURES = [
  {
    icon: SpellCheck,
    color: 'bg-rose-100 text-rose-600',
    title: 'Grammar & Spelling Checker',
    description: 'Powered by LanguageTool API — detects grammar errors, spelling mistakes, and punctuation issues with suggested corrections.',
  },
  {
    icon: BarChart3,
    color: 'bg-primary-100 text-primary-600',
    title: 'IELTS Band Score Estimator',
    description: 'Get estimated band scores for all 4 criteria: Task Achievement, Coherence & Cohesion, Lexical Resource, and Grammatical Range.',
  },
  {
    icon: BookOpen,
    color: 'bg-accent-100 text-accent-600',
    title: 'Vocabulary Analysis',
    description: 'Analyze vocabulary diversity, academic word usage, and get suggestions to replace basic words with advanced alternatives.',
  },
  {
    icon: Brain,
    color: 'bg-emerald-100 text-emerald-600',
    title: 'Coherence & Cohesion Check',
    description: 'Evaluate logical flow, paragraph organization, and cohesive device usage to improve essay structure.',
  },
  {
    icon: Target,
    color: 'bg-amber-100 text-amber-600',
    title: 'Task Achievement Analysis',
    description: 'Check if your essay fully addresses the task, covers all bullet points, and presents a clear position.',
  },
  {
    icon: TrendingUp,
    color: 'bg-blue-100 text-blue-600',
    title: 'Readability Score',
    description: 'Measure sentence complexity, reading level, and clarity score to ensure your writing is clear and academic.',
  },
  {
    icon: FileText,
    color: 'bg-violet-100 text-violet-600',
    title: 'Task 1 & Task 2 Support',
    description: 'Specialized feedback for Academic Writing Task 1 (graphs, charts) and Task 2 (argumentative essays).',
  },
  {
    icon: Clock,
    color: 'bg-cyan-100 text-cyan-600',
    title: 'Progress Tracking',
    description: 'Track your improvement over time with detailed analytics, performance charts, and essay history.',
  },
  {
    icon: Award,
    color: 'bg-orange-100 text-orange-600',
    title: 'Personalized Tips',
    description: 'Receive specific, actionable tips tailored to your essay weaknesses based on IELTS examiner criteria.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="badge-primary badge mb-4">
            <Zap className="w-3 h-3 mr-1" />
            Powerful Features
          </div>
          <h2 className="section-title mb-4">
            Everything You Need to{' '}
            <span className="gradient-text">Score Higher</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Our comprehensive IELTS writing evaluation tool covers all aspects 
            of the official IELTS marking criteria.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.title}
              className="card p-6 group"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className={`w-12 h-12 rounded-2xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2 text-lg">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4">Ready to improve your IELTS score?</p>
          <a href="/checker" className="btn-primary inline-flex">
            Start Analyzing Your Essay
          </a>
        </div>
      </div>
    </section>
  )
}
