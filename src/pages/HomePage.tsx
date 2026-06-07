import { Helmet } from 'react-helmet-async'
import Hero from '../components/home/Hero'
import Features from '../components/home/Features'
import Testimonials from '../components/home/Testimonials'
import FAQ from '../components/home/FAQ'
import Pricing from '../components/home/Pricing'
import BlogPreview from '../components/home/BlogPreview'
import DemoSection from '../components/home/DemoSection'
import { BannerAd, AdPlaceholder } from '../components/ads/AdComponents'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>IELTS Writing Checker — Free Essay Evaluation & Band Score Estimator</title>
        <meta name="description" content="Free AI-powered IELTS writing checker. Get instant grammar corrections, vocabulary analysis, and estimated band scores for Task 1 and Task 2 essays." />
      </Helmet>
      <main>
        <Hero />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <BannerAd />
        </div>
        <Features />
        <DemoSection />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <BannerAd />
        </div>
        <Testimonials />
        <Pricing />
        <BlogPreview />
        <FAQ />
        <CTASection />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <BannerAd />
        </div>
      </main>
    </>
  )
}

function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 leading-tight">
          Start Improving Your IELTS Score Today
        </h2>
        <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
          Join 50,000+ IELTS candidates who have already used IELTSAce to improve their writing band scores. Completely free.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/checker" className="px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-lg text-base">
            Check My Essay Free →
          </Link>
          <Link to="/auth/register" className="px-8 py-4 bg-white/10 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors text-base">
            Create Free Account
          </Link>
        </div>
        <p className="text-white/50 text-sm mt-6">No sign-up required. Free forever.</p>
      </div>
    </section>
  )
}
