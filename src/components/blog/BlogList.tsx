import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Clock, Eye, ChevronRight, BookOpen } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { format } from 'date-fns'
import { BLOG_POSTS, BLOG_CATEGORIES } from './blogData'
import { AdPlaceholder } from '../ads/AdComponents'

function getCategoryEmoji(cat: string) {
  const map: Record<string, string> = { 'IELTS Writing Tips': '✍️', 'IELTS Grammar': '📝', 'Vocabulary Building': '📚', 'Sample Essays': '📄', 'IELTS Strategies': '🎯' }
  return map[cat] || '📖'
}

export default function BlogList() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = BLOG_POSTS.filter(post => {
    const matchCat = activeCategory === 'All' || post.category === activeCategory
    const matchSearch = !search || post.title.toLowerCase().includes(search.toLowerCase()) || post.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch && post.published
  })

  const featured = filtered[0]
  const rest = filtered.slice(1)

  return (
    <>
      <Helmet>
        <title>IELTS Writing Blog — Tips, Strategies & Sample Essays | IELTSAce</title>
        <meta name="description" content="Free IELTS writing tips, grammar guides, vocabulary resources, sample essays, and band score strategies from IELTS experts." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24">
            <div className="text-center mb-8">
              <div className="badge-primary badge mb-3"><BookOpen className="w-3 h-3 mr-1" /> IELTS Blog</div>
              <h1 className="section-title mb-3">IELTS Writing <span className="gradient-text">Tips & Resources</span></h1>
              <p className="section-subtitle mx-auto">Expert strategies, grammar guides, and sample essays to help you achieve your target band score.</p>
            </div>
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search articles..." className="input-field pl-11 text-sm" />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <AdPlaceholder label="Advertisement" size="banner" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex gap-2 overflow-x-auto pb-2 mb-8">
            {BLOG_CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-primary-600 text-white shadow-glow-sm' : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300'}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              {filtered.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p className="font-semibold text-gray-500">No articles found</p>
                </div>
              ) : (
                <>
                  {featured && (
                    <Link to={`/blog/${featured.slug}`} className="block card group mb-6 overflow-hidden">
                      <div className="h-48 bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 flex items-center justify-center relative">
                        <span className="text-6xl">{getCategoryEmoji(featured.category)}</span>
                        <div className="absolute top-4 left-4"><span className="badge bg-white/20 backdrop-blur text-white text-xs">{featured.category}</span></div>
                      </div>
                      <div className="p-6">
                        <h2 className="font-display font-bold text-xl text-gray-900 group-hover:text-primary-700 transition-colors mb-2">{featured.title}</h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{featured.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-gray-400">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featured.read_time} min</span>
                            <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{featured.views.toLocaleString()}</span>
                            <span>{format(new Date(featured.created_at), 'MMM d, yyyy')}</span>
                          </div>
                          <span className="text-primary-600 text-sm font-semibold flex items-center gap-1">Read more <ChevronRight className="w-4 h-4" /></span>
                        </div>
                      </div>
                    </Link>
                  )}
                  <div className="grid sm:grid-cols-2 gap-5">
                    {rest.map(post => (
                      <Link key={post.id} to={`/blog/${post.slug}`} className="card group overflow-hidden">
                        <div className="h-28 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-4xl relative">
                          {getCategoryEmoji(post.category)}
                          <div className="absolute top-2 left-2"><span className="badge-primary badge text-xs">{post.category}</span></div>
                        </div>
                        <div className="p-5">
                          <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors mb-2 line-clamp-2 text-sm">{post.title}</h3>
                          <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{post.excerpt}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.read_time} min</span>
                            <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.views.toLocaleString()}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-8"><AdPlaceholder label="Sponsored Content" size="inline" /></div>
                </>
              )}
            </div>

            <div className="space-y-6">
              <div className="card p-5">
                <h3 className="font-semibold text-gray-800 text-sm mb-3">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {['Task 2', 'Band 7', 'Vocabulary', 'Grammar', 'Task 1', 'Sample Essay', 'Coherence', 'Band 8'].map(tag => (
                    <button key={tag} onClick={() => setSearch(tag)} className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs hover:bg-primary-100 hover:text-primary-700 transition-colors">{tag}</button>
                  ))}
                </div>
              </div>
              <div className="card p-5 bg-gradient-to-br from-primary-50 to-accent-50 border-primary-100">
                <h3 className="font-semibold text-primary-800 text-sm mb-2">📬 IELTS Weekly Tips</h3>
                <p className="text-xs text-gray-600 mb-3">Free IELTS writing tips delivered every week.</p>
                <input type="email" placeholder="Your email" className="input-field text-xs mb-2 py-2" />
                <button className="w-full py-2 bg-primary-600 text-white text-xs rounded-lg font-semibold hover:bg-primary-700 transition-colors">Subscribe Free</button>
              </div>
              <AdPlaceholder label="Advertisement" size="sidebar" />
              <div className="card p-5">
                <h3 className="font-semibold text-gray-800 text-sm mb-3">Most Read</h3>
                <div className="space-y-3">
                  {BLOG_POSTS.sort((a, b) => b.views - a.views).slice(0, 4).map((post, i) => (
                    <Link key={post.id} to={`/blog/${post.slug}`} className="flex items-start gap-3 group">
                      <span className="font-display font-bold text-lg text-gray-200 leading-none w-5 shrink-0">{i + 1}</span>
                      <div>
                        <p className="text-xs text-gray-700 group-hover:text-primary-600 transition-colors font-medium line-clamp-2">{post.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{post.views.toLocaleString()} views</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
