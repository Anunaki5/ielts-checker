import { Link } from 'react-router-dom'
import { PenLine, Twitter, Linkedin, Youtube, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <PenLine className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                IELTS<span className="text-primary-400">Ace</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500 mb-6 max-w-xs">
              Free AI-powered IELTS writing evaluation tool. Get instant grammar corrections, 
              vocabulary analysis, and band score estimates for Task 1 & Task 2.
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-200">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              <a href="mailto:hello@ieltsace.com" className="w-9 h-9 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-200">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: 'Product',
              links: [
                { label: 'Essay Checker', href: '/checker' },
                { label: 'Task 1 Practice', href: '/checker?task=1' },
                { label: 'Task 2 Practice', href: '/checker?task=2' },
                { label: 'Dashboard', href: '/dashboard' },
                { label: 'Pricing', href: '/#pricing' },
              ],
            },
            {
              title: 'Resources',
              links: [
                { label: 'IELTS Writing Tips', href: '/blog?cat=tips' },
                { label: 'Grammar Guide', href: '/blog?cat=grammar' },
                { label: 'Sample Essays', href: '/blog?cat=samples' },
                { label: 'Band Descriptors', href: '/blog/ielts-band-descriptors' },
                { label: 'FAQ', href: '/#faq' },
              ],
            },
            {
              title: 'Company',
              links: [
                { label: 'About Us', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'Contact', href: '/contact' },
              ],
            },
          ].map(col => (
            <div key={col.title}>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map(l => (
                  <li key={l.label}>
                    <Link to={l.href} className="text-sm text-gray-500 hover:text-primary-400 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © {currentYear} IELTSAce. All rights reserved. Not affiliated with British Council or IDP.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <Link to="/privacy" className="hover:text-gray-400 transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-gray-400 transition-colors">Terms</Link>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
