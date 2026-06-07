import { useState } from 'react'
import { Download, ChevronDown, AlertCircle, CheckCircle2, Info, BarChart3 } from 'lucide-react'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts'
import { bandToColor, bandToLabel } from '../../utils/ieltsAnalysis'
import type { EssayFeedback, TaskType } from '../../types'
import { AdPlaceholder } from '../ads/AdComponents'

interface Props {
  feedback: EssayFeedback
  essay: string
  taskType: TaskType
}

const CRITERIA = [
  { key: 'task_achievement', label: 'Task Achievement', short: 'TA' },
  { key: 'coherence_cohesion', label: 'Coherence & Cohesion', short: 'CC' },
  { key: 'lexical_resource', label: 'Lexical Resource', short: 'LR' },
  { key: 'grammatical_range', label: 'Grammatical Range', short: 'GR' },
] as const

export default function EssayResults({ feedback, essay, taskType }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'grammar' | 'vocabulary' | 'readability'>('overview')
  const [expandedError, setExpandedError] = useState<number | null>(null)

  const overallColor = bandToColor(feedback.overall_band)

  const radarData = CRITERIA.map(c => ({
    criterion: c.short,
    score: feedback[c.key] as number,
    fullMark: 9,
  }))

  const feedbackMap: Record<(typeof CRITERIA)[number]['key'], string> = {
    task_achievement: feedback.ta_feedback,
    coherence_cohesion: feedback.cc_feedback,
    lexical_resource: feedback.lr_feedback,
    grammatical_range: feedback.gr_feedback,
  }

  // Highlight grammar errors in essay text
  const highlightedEssay = () => {
    if (!feedback.grammar_errors.length) return essay

    let result = essay
    const sortedErrors = [...feedback.grammar_errors].sort((a, b) => b.offset - a.offset)

    sortedErrors.forEach(err => {
      const before = result.slice(0, err.offset)
      const errText = result.slice(err.offset, err.offset + err.length)
      const after = result.slice(err.offset + err.length)
      const cls = err.severity === 'error' ? 'correction-error' : err.severity === 'warning' ? 'correction-warning' : 'correction-suggestion'
      result = `${before}<span class="${cls}" title="${err.message}">${errText}</span>${after}`
    })
    return result
  }

  return (
    <div id="essay-results">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-bold text-2xl text-gray-900">Analysis Results</h2>
        <button
          onClick={() => window.print()}
          className="btn-secondary text-sm py-2 no-print"
        >
          <Download className="w-4 h-4" />
          Download Report
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Main results */}
        <div className="lg:col-span-3 space-y-6">
          {/* Overall band score */}
          <div className="rounded-3xl overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${overallColor}15 0%, ${overallColor}08 100%)`, border: `2px solid ${overallColor}30` }}>
            <div className="p-6">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                {/* Big band score */}
                <div className="flex-shrink-0 text-center">
                  <div className="font-display font-bold text-8xl leading-none" style={{ color: overallColor }}>
                    {feedback.overall_band}
                  </div>
                  <div className="text-sm font-semibold text-gray-500 mt-1 uppercase tracking-wider">
                    Overall Band
                  </div>
                  <div className="badge mt-2 text-xs font-bold" style={{ backgroundColor: `${overallColor}20`, color: overallColor }}>
                    {bandToLabel(feedback.overall_band)}
                  </div>
                </div>

                {/* Criteria scores */}
                <div className="flex-1 grid grid-cols-2 gap-3 w-full">
                  {CRITERIA.map(c => {
                    const score = feedback[c.key] as number
                    const color = bandToColor(score)
                    const pct = (score / 9) * 100
                    return (
                      <div key={c.key} className="bg-white rounded-2xl p-4 shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500 font-medium">{c.label}</span>
                          <span className="font-display font-bold text-lg" style={{ color }}>{score}</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${pct}%`, backgroundColor: color }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="card overflow-visible">
            <div className="border-b border-gray-100 px-6">
              <div className="flex gap-1 -mb-px overflow-x-auto">
                {[
                  { key: 'overview', label: 'Overview' },
                  { key: 'grammar', label: `Grammar (${feedback.grammar_errors.length})` },
                  { key: 'vocabulary', label: 'Vocabulary' },
                  { key: 'readability', label: 'Readability' },
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as typeof activeTab)}
                    className={`px-4 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                      activeTab === tab.key
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-800 text-sm uppercase tracking-wider">Detailed Feedback by Criterion</h3>
                  {CRITERIA.map(c => {
                    const score = feedback[c.key] as number
                    const color = bandToColor(score)
                    return (
                      <div key={c.key} className="border border-gray-100 rounded-2xl overflow-hidden">
                        <button
                          onClick={() => setExpandedError(expandedError === c.key.length ? null : c.key.length)}
                          className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-lg"
                              style={{ backgroundColor: `${color}20`, color }}>
                              {score}
                            </div>
                            <span className="font-semibold text-gray-800 text-sm">{c.label}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="badge text-xs font-semibold" style={{ backgroundColor: `${color}15`, color }}>
                              Band {score}
                            </span>
                          </div>
                        </button>
                        <div className="px-4 pb-4">
                          <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-3">
                            {feedbackMap[c.key]}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* Grammar Tab */}
              {activeTab === 'grammar' && (
                <div className="space-y-4">
                  {feedback.grammar_errors.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                      <p className="font-semibold text-gray-700">No grammar errors detected!</p>
                      <p className="text-sm mt-1">Excellent grammatical accuracy.</p>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        {[
                          { label: 'Errors', count: feedback.grammar_errors.filter(e => e.severity === 'error').length, color: 'text-rose-600 bg-rose-50' },
                          { label: 'Warnings', count: feedback.grammar_errors.filter(e => e.severity === 'warning').length, color: 'text-amber-600 bg-amber-50' },
                          { label: 'Suggestions', count: feedback.grammar_errors.filter(e => e.severity === 'suggestion').length, color: 'text-blue-600 bg-blue-50' },
                        ].map(s => (
                          <div key={s.label} className={`rounded-xl p-3 text-center ${s.color}`}>
                            <div className="font-display font-bold text-2xl">{s.count}</div>
                            <div className="text-xs mt-0.5">{s.label}</div>
                          </div>
                        ))}
                      </div>

                      <h4 className="font-semibold text-sm text-gray-700 mb-2">Your Essay with Highlights</h4>
                      <div
                        className="text-sm leading-8 bg-gray-50 rounded-xl p-4 border border-gray-100 text-gray-800"
                        dangerouslySetInnerHTML={{ __html: highlightedEssay() }}
                      />

                      <h4 className="font-semibold text-sm text-gray-700 mt-6 mb-3">Error Details</h4>
                      <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                        {feedback.grammar_errors.map((err, i) => (
                          <div key={i} className={`rounded-xl border overflow-hidden ${
                            err.severity === 'error' ? 'border-rose-200' :
                            err.severity === 'warning' ? 'border-amber-200' : 'border-blue-200'
                          }`}>
                            <button
                              onClick={() => setExpandedError(expandedError === i ? null : i)}
                              className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50"
                            >
                              <AlertCircle className={`w-4 h-4 flex-shrink-0 ${
                                err.severity === 'error' ? 'text-rose-500' :
                                err.severity === 'warning' ? 'text-amber-500' : 'text-blue-500'
                              }`} />
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium text-gray-800 truncate">{err.message}</p>
                                <p className="text-xs text-gray-400 mt-0.5 font-mono truncate">…{err.context}…</p>
                              </div>
                              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expandedError === i ? 'rotate-180' : ''}`} />
                            </button>
                            {expandedError === i && err.replacements.length > 0 && (
                              <div className="px-4 pb-3 bg-gray-50 border-t border-gray-100">
                                <p className="text-xs text-gray-500 mb-2">Suggested corrections:</p>
                                <div className="flex flex-wrap gap-2">
                                  {err.replacements.map((r, j) => (
                                    <span key={j} className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-mono font-semibold">
                                      {r}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Vocabulary Tab */}
              {activeTab === 'vocabulary' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: 'Total Words', value: feedback.vocabulary_analysis.total_words },
                      { label: 'Unique Words', value: feedback.vocabulary_analysis.unique_words },
                      { label: 'Diversity Score', value: `${feedback.vocabulary_analysis.diversity_score}%` },
                      { label: 'Academic Words %', value: `${feedback.vocabulary_analysis.academic_percentage}%` },
                    ].map(s => (
                      <div key={s.label} className="bg-primary-50 rounded-xl p-3 text-center">
                        <div className="font-display font-bold text-2xl text-primary-700">{s.value}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {feedback.vocabulary_analysis.repeated_words.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-sm text-gray-700 mb-2 flex items-center gap-1">
                        <Info className="w-4 h-4 text-amber-500" />
                        Overused Words (Reduce Repetition)
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {feedback.vocabulary_analysis.repeated_words.map(w => (
                          <span key={w.word} className="badge-warning badge">
                            "{w.word}" ×{w.count}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {feedback.vocabulary_analysis.academic_words.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-sm text-gray-700 mb-2 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        Academic Words Used (Good!)
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {feedback.vocabulary_analysis.academic_words.map(w => (
                          <span key={w} className="badge-success badge">{w}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {feedback.vocabulary_analysis.advanced_suggestions.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-sm text-gray-700 mb-2">Word Upgrade Suggestions</h4>
                      <div className="space-y-2">
                        {feedback.vocabulary_analysis.advanced_suggestions.map(s => (
                          <div key={s.word} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                            <span className="text-sm font-semibold text-rose-600 line-through">{s.word}</span>
                            <span className="text-gray-400">→</span>
                            <div className="flex flex-wrap gap-1.5">
                              {s.alternatives.map(a => (
                                <span key={a} className="px-2 py-0.5 bg-white border border-blue-200 text-blue-700 rounded-lg text-xs font-semibold">{a}</span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Readability Tab */}
              {activeTab === 'readability' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { label: 'Reading Level', value: feedback.readability_data.reading_level },
                      { label: 'Clarity Score', value: `${feedback.readability_data.clarity_score}/100` },
                      { label: 'Complexity', value: feedback.readability_data.complexity_level },
                      { label: 'Sentences', value: feedback.readability_data.sentence_count },
                      { label: 'Avg. Sentence Length', value: `${feedback.readability_data.avg_sentence_length} words` },
                      { label: 'Avg. Word Length', value: `${feedback.readability_data.avg_word_length} chars` },
                    ].map(s => (
                      <div key={s.label} className="bg-gray-50 rounded-xl p-3">
                        <div className="text-xs text-gray-500">{s.label}</div>
                        <div className="font-semibold text-gray-900 mt-0.5">{s.value}</div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Flesch Readability Score</span>
                      <span className="text-sm font-bold text-primary-700">{feedback.readability_data.flesch_score}/100</span>
                    </div>
                    <div className="progress-bar h-3 rounded-full">
                      <div
                        className="progress-fill rounded-full"
                        style={{
                          width: `${feedback.readability_data.flesch_score}%`,
                          background: `linear-gradient(90deg, #6366f1, #d946ef)`,
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>Very Difficult</span><span>Easy</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Radar chart */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="w-4 h-4 text-primary-600" />
              <span className="font-semibold text-sm text-gray-800">Score Radar</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="criterion" tick={{ fontSize: 12, fill: '#6b7280' }} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Tooltip formatter={(val) => [`Band ${val}`, '']} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* What to improve */}
          <div className="card p-5 bg-amber-50 border-amber-100">
            <h4 className="font-semibold text-amber-800 text-sm mb-3">📌 Key Areas to Improve</h4>
            <ul className="space-y-2 text-xs text-amber-700">
              {[
                feedback.task_achievement < 7 && '→ Task Achievement: Address all task requirements',
                feedback.coherence_cohesion < 7 && '→ Cohesion: Use more discourse markers',
                feedback.lexical_resource < 7 && '→ Vocabulary: Increase academic word variety',
                feedback.grammatical_range < 7 && '→ Grammar: Reduce errors, add complex structures',
              ].filter(Boolean).map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
              {[feedback.task_achievement, feedback.coherence_cohesion, feedback.lexical_resource, feedback.grammatical_range].every(s => s >= 7) && (
                <li>🎉 Excellent work! All criteria above Band 7.</li>
              )}
            </ul>
          </div>

          {/* Sidebar Ad */}
          <AdPlaceholder label="Sponsored" size="sidebar" />
        </div>
      </div>
    </div>
  )
}
