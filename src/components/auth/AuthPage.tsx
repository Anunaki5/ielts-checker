import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff, PenLine, Mail, Lock, User, ArrowRight } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import toast from 'react-hot-toast'
import { Helmet } from 'react-helmet-async'

interface Props {
  mode: 'login' | 'register'
}

export default function AuthPage({ mode }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const plan = searchParams.get('plan')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)

    if (mode === 'login') {
      const { error } = await signIn(email, password)
      if (error) {
        toast.error(error.message || 'Invalid email or password')
      } else {
        toast.success('Welcome back!')
        navigate('/dashboard')
      }
    } else {
      if (password.length < 8) {
        toast.error('Password must be at least 8 characters')
        setLoading(false)
        return
      }
      const { error } = await signUp(email, password, fullName)
      if (error) {
        toast.error(error.message || 'Registration failed')
      } else {
        toast.success('Account created! Check your email to verify.')
        navigate('/dashboard')
      }
    }
    setLoading(false)
  }

  return (
    <>
      <Helmet>
        <title>{mode === 'login' ? 'Sign In' : 'Create Free Account'} — IELTSAce</title>
      </Helmet>

      <div className="min-h-screen flex">
        {/* Left panel */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700 relative overflow-hidden flex-col items-center justify-center p-16 text-white">
          <div className="absolute inset-0 opacity-10">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="absolute rounded-full border border-white/30"
                style={{
                  width: `${Math.random() * 200 + 50}px`,
                  height: `${Math.random() * 200 + 50}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            ))}
          </div>

          <div className="relative z-10 max-w-md text-center">
            <Link to="/" className="inline-flex items-center gap-2 mb-10">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <PenLine className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-2xl">IELTSAce</span>
            </Link>

            <h2 className="font-display font-bold text-4xl mb-4 leading-tight">
              {mode === 'login' ? 'Welcome back, champion!' : 'Start Your IELTS Journey'}
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-10">
              {mode === 'login'
                ? 'Continue improving your IELTS writing skills with personalized feedback.'
                : 'Join 50,000+ students using IELTSAce to achieve their target band scores.'}
            </p>

            {/* Features list */}
            <div className="space-y-3 text-left">
              {[
                '✓ Unlimited essay submissions',
                '✓ IELTS band score estimation',
                '✓ Grammar & vocabulary analysis',
                '✓ Progress tracking dashboard',
                '✓ 100% free forever',
              ].map(f => (
                <div key={f} className="flex items-center gap-2 text-white/90 text-sm">
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
          <div className="w-full max-w-md">
            {/* Mobile logo */}
            <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <PenLine className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-gray-900">IELTSAce</span>
            </Link>

            <div className="bg-white rounded-3xl shadow-card p-8 border border-gray-100">
              <h1 className="font-display font-bold text-2xl text-gray-900 mb-1">
                {mode === 'login' ? 'Sign in to your account' : 'Create your free account'}
              </h1>
              <p className="text-gray-500 text-sm mb-6">
                {mode === 'login' ? (
                  <>Don't have an account?{' '}
                    <Link to="/auth/register" className="text-primary-600 font-semibold hover:underline">
                      Sign up free
                    </Link>
                  </>
                ) : (
                  <>Already have an account?{' '}
                    <Link to="/auth/login" className="text-primary-600 font-semibold hover:underline">
                      Sign in
                    </Link>
                  </>
                )}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        placeholder="Your full name"
                        required
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-sm font-medium text-gray-700">Password</label>
                    {mode === 'login' && (
                      <Link to="/auth/forgot" className="text-xs text-primary-600 hover:underline">
                        Forgot password?
                      </Link>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder={mode === 'register' ? 'At least 8 characters' : 'Your password'}
                      required
                      className="input-field pl-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {mode === 'register' && (
                    <p className="text-xs text-gray-400 mt-1">Minimum 8 characters</p>
                  )}
                </div>

                {mode === 'register' && (
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input type="checkbox" required className="mt-1 rounded border-gray-300 text-primary-600" />
                    <span className="text-xs text-gray-500">
                      I agree to the{' '}
                      <Link to="/terms" className="text-primary-600 hover:underline">Terms of Service</Link>
                      {' '}and{' '}
                      <Link to="/privacy" className="text-primary-600 hover:underline">Privacy Policy</Link>
                    </span>
                  </label>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center py-3.5 mt-2 disabled:opacity-60"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      {mode === 'login' ? 'Sign In' : 'Create Free Account'}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {mode === 'register' && (
                <p className="text-center text-xs text-gray-400 mt-4">
                  🔒 Your data is secure. We never share your essays.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
