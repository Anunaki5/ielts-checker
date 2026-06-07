import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import BlogList from '../components/blog/BlogList'
import BlogPost from '../components/blog/BlogPost'

export function BlogListPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <BlogList />
      </main>
      <Footer />
    </>
  )
}

export function BlogPostPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <BlogPost />
      </main>
      <Footer />
    </>
  )
}
