import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PenLine, TrendingUp, Clock, Award, ChevronRight, BarChart3, Target } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../hooks/useAuth'
import { bandToColor, bandToLabel } from '../../utils/ieltsAnalysis'
import type { Essay } from '../../types'
import { AdPlaceholder } from '../ads/AdComponents'
import { format } from 'date-fns'

export default function Dashboard() {
  const { user } = useAuth()
  const [essays, setEssays] = useState<Essay[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    fetchEssays()
  }, [user])

  async function fetchEssays() {
    const { data, error } = await supabase
      .from('essays')
      .select('*')
      .eq('user_id', user!.id)
      .order('created_at', { ascending: false })
      .limit(20)

    if (!error && data) setEssays(data as Essay[])
    setLoading(false)
  }

  const analyzedEssays = essays.filter(e => e.status === 'analyzed' && e.band_score)
  const avgBand = analyzedEssays.length
    ? analyzedEssays.reduce((a, e) => a + (e.band_score || 0), 0) / analyzedEssays.length
    : 0

  const chartData = [...analyzedEssays]
    .reverse()
    .slice(-10)
    .map((e, i) => ({
      name: `Essay ${i + 1}`,
      band: e.band_score,
      date: format(new Date(e.created_at), 'MMM d'),
    }))

  const stats = [
    { icon: PenLine, label: 'Total Essays', value: essays.length, color: 'text-primary-600 bg-primary-100' },
    { icon: BarChart3, label: 'Avg. Band Score', value: avgBand ? avgBand.toFixed(1) : '—', color: 'text-emerald-600 bg-emerald-100' },
    { icon: TrendingUp, label: 'Best Score', value: analyzedEssays.length ? Math.max(...analyzedEssays.map(e => e.band_score || 0)) : '—', color: 'text-accent-600 bg-accent-100' },
    { icon: Target, label: 'Target Band', value: user?.target_band || 7, color: 'text-amber-600 bg-amber-100' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-gray-900">
            Welcome back, {user?.full_name?.split(' ')[0] || 'Student'}! 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">Track your IELTS writing progress</p>
        </div>
        <Link to="/checker" className="btn-primary text-sm py-2.5 shrink-0">
          <PenLine className="w-4 h-4" />
          Write New Essay
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(s => (
          <div key={s.label} className="card p-5">
            <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div className="font-display font-bold text-2xl text-gray-900">{s.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {chartData.length > 1 && (
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-primary-600" />
                <h2 className="font-semibold text-gray-800">Band Score Progress</h2>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                  <YAxis domain={[4, 9]} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                  <Tooltip formatter={(val) => [`Band ${val}`, 'Score']} contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb', fontSize: 12 }} />
                  <Line type="monotone" dataKey="band" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="card">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-500" />
                <h2 className="font-semibold text-gray-800">Recent Essays</h2>
              </div>
              <span className="text-xs text-gray-400">{essays.length} total</span>
            </div>

            {loading ? (
              <div className="p-8 text-center text-gray-400">
                <div className="w-6 h-6 border-2 border-primary-300 border-t-primary-600 rounded-full animate-spin mx-auto mb-2" />
                Loading essays...
              </div>
            ) : essays.length === 0 ? (
              <div className="p-12 text-center">
                <PenLine className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="font-semibold text-gray-500">No essays yet</p>
                <p className="text-sm text-gray-400 mt-1 mb-4">Start writing to track your progress</p>
                <Link to="/checker" className="btn-primary text-sm py-2 inline-flex">Write First Essay</Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {essays.slice(0, 8).map(essay => {
                  const color = essay.band_score ? bandToColor(essay.band_score) : '#9ca3af'
                  return (
                    <div key={essay.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors group">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-lg shrink-0"
                        style={{ backgroundColor: `${color}15`, color }}>
                        {essay.band_score || '—'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 text-sm truncate">{essay.title}</div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className={`badge text-xs ${essay.task_type === 'task1' ? 'badge-primary' : 'bg-accent-100 text-accent-700'}`}>
                            {essay.task_type === 'task1' ? 'Task 1' : 'Task 2'}
                          </span>
                          <span className="text-xs text-gray-400">{essay.word_count} words</span>
                          <span className="text-xs text-gray-400">{format(new Date(essay.created_at), 'MMM d, yyyy')}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {essay.band_score && (
                          <span className="text-xs font-semibold" style={{ color }}>{bandToLabel(essay.band_score)}</span>
                        )}
                        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-amber-500" />
              <h3 className="font-semibold text-gray-800 text-sm">Achievements</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { emoji: '✍️', label: 'First Essay', unlocked: essays.length >= 1 },
                { emoji: '📚', label: '5 Essays', unlocked: essays.length >= 5 },
                { emoji: '🏆', label: '10 Essays', unlocked: essays.length >= 10 },
                { emoji: '⭐', label: 'Band 6+', unlocked: avgBand >= 6 },
                { emoji: '🌟', label: 'Band 7+', unlocked: avgBand >= 7 },
                { emoji: '🎯', label: 'Target Met', unlocked: avgBand >= (user?.target_band || 7) },
              ].map(a => (
                <div key={a.label} className={`rounded-xl p-2.5 text-center transition-all ${a.unlocked ? 'bg-amber-50 border border-amber-100' : 'bg-gray-50 opacity-40'}`}>
                  <div className="text-2xl mb-1">{a.emoji}</div>
                  <div className="text-xs text-gray-600 leading-tight">{a.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5 bg-gradient-to-br from-primary-600 to-accent-600 text-white">
            <h3 className="font-semibold text-sm mb-3">💡 Today's Tip</h3>
            <p className="text-sm text-white/90 leading-relaxed">
              In Task 2, always begin your conclusion with "In conclusion" and restate your main argument in different words. This signals Band 7+ coherence to examiners.
            </p>
            <Link to="/blog" className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white mt-3 font-medium">
              Read more tips <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          <AdPlaceholder label="Advertisement" size="sidebar" />
        </div>
      </div>
    </div>
  )
}
