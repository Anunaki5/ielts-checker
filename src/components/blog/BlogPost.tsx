import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Clock, Eye, Tag, ArrowLeft, ChevronRight } from 'lucide-react'
import { format } from 'date-fns'
import { BLOG_POSTS } from './blogData'
import { AdPlaceholder } from '../ads/AdComponents'

function getCategoryEmoji(cat: string) {
  const map: Record<string, string> = {
    'IELTS Writing Tips': '✍️',
    'IELTS Grammar': '📝',
    'Vocabulary Building': '📚',
    'Sample Essays': '📄',
    'IELTS Strategies': '🎯',
  }
  return map[cat] || '📖'
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = BLOG_POSTS.find(p => p.slug === slug)
  if (!post) return <Navigate to="/blog" replace />

  const related = BLOG_POSTS
    .filter(p => p.id !== post.id && (p.category === post.category || p.tags.some(t => post.tags.includes(t))))
    .slice(0, 3)

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('## ')) return <h2 key={i} className="font-display font-bold text-2xl text-gray-900 mt-8 mb-4">{line.slice(3)}</h2>
      if (line.startsWith('### ')) return <h3 key={i} className="font-semibold text-xl text-gray-800 mt-6 mb-3">{line.slice(4)}</h3>
      if (line.startsWith('- ')) return <li key={i} className="text-gray-700 ml-6 mb-1 list-disc">{line.slice(2)}</li>
      if (line.startsWith('*') && !line.startsWith('**')) return <p key={i} className="italic text-gray-600 bg-gray-50 rounded-xl px-4 py-3 my-3 border-l-4 border-primary-300">{line.slice(1, -1)}</p>
      if (line === '---') return <hr key={i} className="border-gray-200 my-6" />
      if (line.trim() === '') return <br key={i} />
      const boldParts = line.split(/\*\*(.*?)\*\*/)
      const rendered = boldParts.map((part, j) => j % 2 === 1 ? <strong key={j} className="font-semibold text-gray-900">{part}</strong> : part)
      return <p key={i} className="text-gray-700 leading-relaxed mb-3">{rendered}</p>
    })
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | IELTSAce Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 pt-24 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge bg-white/20 text-white text-xs">{post.category}</span>
            </div>
            <h1 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight mb-4">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-white/70 text-sm">
              <span>By {post.author}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{post.read_time} min read</span>
              <span className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" />{post.views.toLocaleString()} views</span>
              <span>{format(new Date(post.created_at), 'MMMM d, yyyy')}</span>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <AdPlaceholder label="Advertisement" size="banner" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid lg:grid-cols-4 gap-8">
            <article className="lg:col-span-3">
              <div className="card p-8">
                <p className="text-lg text-gray-600 leading-relaxed mb-8 pb-6 border-b border-gray-100 font-medium">{post.excerpt}</p>
                <div>{renderContent(post.content)}</div>
                <div className="mt-10 pt-6 border-t border-gray-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag className="w-4 h-4 text-gray-400" />
                    {post.tags.map(tag => (
                      <Link key={tag} to={`/blog?search=${tag}`} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs hover:bg-primary-100 hover:text-primary-700 transition-colors">{tag}</Link>
                    ))}
                  </div>
                </div>
                <div className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl border border-primary-100">
                  <h3 className="font-semibold text-gray-800 mb-2">Ready to practice?</h3>
                  <p className="text-sm text-gray-600 mb-4">Apply what you have learned — check your IELTS essay for free with instant feedback.</p>
                  <Link to="/checker" className="btn-primary text-sm py-2.5 inline-flex">Check My Essay Free <ChevronRight className="w-4 h-4" /></Link>
                </div>
              </div>
              <div className="mt-6"><AdPlaceholder label="Sponsored" size="inline" /></div>
              {related.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-display font-bold text-xl text-gray-900 mb-4">Related Articles</h2>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {related.map(p => (
                      <Link key={p.id} to={`/blog/${p.slug}`} className="card group p-4">
                        <div className="text-2xl mb-2">{getCategoryEmoji(p.category)}</div>
                        <p className="text-sm font-semibold text-gray-800 group-hover:text-primary-700 transition-colors line-clamp-2 mb-2">{p.title}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {p.read_time} min</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </article>

            <aside className="space-y-6">
              <AdPlaceholder label="Advertisement" size="sidebar" />
              <div className="card p-5">
                <h3 className="font-semibold text-gray-800 text-sm mb-3">🎯 Free Essay Checker</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-3">Get instant IELTS band scores, grammar corrections, and vocabulary feedback.</p>
                <Link to="/checker" className="block text-center py-2.5 bg-primary-600 text-white text-xs font-semibold rounded-xl hover:bg-primary-700 transition-colors">Try Free Now →</Link>
              </div>
              <div className="card p-5">
                <h3 className="font-semibold text-gray-800 text-sm mb-3">More Articles</h3>
                <div className="space-y-3">
                  {BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 5).map(p => (
                    <Link key={p.id} to={`/blog/${p.slug}`} className="flex gap-2 group">
                      <span className="text-lg shrink-0">{getCategoryEmoji(p.category)}</span>
                      <p className="text-xs text-gray-700 group-hover:text-primary-600 transition-colors line-clamp-2">{p.title}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  )
}
