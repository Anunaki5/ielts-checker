import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function NotFoundPage() {
  return (
    <>
      <Helmet><title>404 — Page Not Found | IELTSAce</title></Helmet>
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="font-display font-bold text-8xl gradient-text mb-4">404</div>
          <h1 className="font-display font-bold text-2xl text-gray-900 mb-3">Page Not Found</h1>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">The page you are looking for does not exist or has been moved.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="btn-primary">Go Home</Link>
            <Link to="/checker" className="btn-secondary">Try Essay Checker</Link>
          </div>
        </div>
      </div>
    </>
  )
}
