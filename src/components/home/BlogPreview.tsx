import { Link } from 'react-router-dom'
import { Clock, ArrowRight } from 'lucide-react'
import { BLOG_POSTS } from '../blog/blogData'

export default function BlogPreview() {
  const posts = BLOG_POSTS.slice(0, 3)

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="section-title mb-3">
              IELTS Writing{' '}
              <span className="gradient-text">Tips & Guides</span>
            </h2>
            <p className="text-gray-500 max-w-xl">Expert advice to help you understand what examiners look for and how to maximize your band score.</p>
          </div>
          <Link to="/blog" className="hidden sm:flex items-center gap-1 text-primary-600 font-semibold text-sm hover:text-primary-700 transition-colors shrink-0">
            View all articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map(post => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="card group overflow-hidden">
              <div className="h-44 bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center text-5xl relative overflow-hidden">
                {post.category === 'IELTS Writing Tips' ? '✍️' :
                 post.category === 'Vocabulary Building' ? '📚' :
                 post.category === 'Sample Essays' ? '📄' :
                 post.category === 'IELTS Grammar' ? '📝' : '🎯'}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>
              <div className="p-5">
                <span className="badge-primary badge text-xs mb-3 inline-block">{post.category}</span>
                <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="w-3 h-3" /> {post.read_time} min read
                  </span>
                  <span className="text-primary-600 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link to="/blog" className="btn-secondary text-sm">View All Articles</Link>
        </div>
      </div>
    </section>
  )
}
