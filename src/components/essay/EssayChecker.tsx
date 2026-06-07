import { useState, useCallback, useRef } from 'react'
import { PenLine, Send, RotateCcw, BookOpen, Save, Lightbulb } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../hooks/useAuth'
import { supabase } from '../../lib/supabase'
import { analyzeVocabulary, analyzeReadability, calculateBandScores, generateFeedback, countWords } from '../../utils/ieltsAnalysis'
import type { EssayFeedback, GrammarError, TaskType } from '../../types'
import EssayResults from './EssayResults'
import { AdPlaceholder } from '../ads/AdComponents'

const TASK1_PROMPTS = [
  'The graph below shows the percentage of households with internet access in four countries between 2000 and 2020. Summarize the information by selecting and reporting the main features and make comparisons where relevant.',
  'The diagram below shows the process of making chocolate. Summarize the information by selecting and reporting the main features.',
]

const TASK2_PROMPTS = [
  'Some people believe that unpaid community service should be a compulsory part of high school programs. To what extent do you agree or disagree?',
  'In many countries, the gap between the rich and the poor is increasing. What do you think are the causes of this? What solutions can you suggest?',
  'Some people argue that it is better to accept a bad situation, such as an unsatisfactory job or shortage of money. Others believe it is better to try to improve such situations. Discuss both views and give your own opinion.',
]

const LANGUAGETOOL_API = 'https://api.languagetool.org/v2/check'

export default function EssayChecker() {
  const { user } = useAuth()
  const [taskType, setTaskType] = useState<TaskType>('task2')
  const [prompt, setPrompt] = useState('')
  const [essay, setEssay] = useState('')
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState<EssayFeedback | null>(null)
  const [essayId, setEssayId] = useState<string | null>(null)
  const wordCount = countWords(essay)
  const minWords = taskType === 'task1' ? 150 : 250
  const abortRef = useRef<AbortController | null>(null)

  const checkGrammar = async (text: string): Promise<GrammarError[]> => {
    try {
      const controller = new AbortController()
      abortRef.current = controller
      const params = new URLSearchParams({
        text,
        language: 'en-GB',
        enabledOnly: 'false',
      })
      const res = await fetch(`${LANGUAGETOOL_API}?${params}`, {
        method: 'GET',
        signal: controller.signal,
      })
      if (!res.ok) throw new Error('LanguageTool API error')
      const data = await res.json()
      return (data.matches || []).map((m: any) => ({
        message: m.message,
        offset: m.offset,
        length: m.length,
        rule: m.rule?.id || '',
        replacements: m.replacements?.slice(0, 3).map((r: any) => r.value) || [],
        context: m.context?.text || '',
        severity: m.rule?.issueType === 'misspelling' ? 'error'
          : m.rule?.category?.id === 'TYPOS' ? 'error'
          : m.rule?.category?.id === 'PUNCTUATION' ? 'warning'
          : 'suggestion',
      }))
    } catch (err) {
      console.warn('Grammar check failed, continuing without it')
      return []
    }
  }

  const analyzeEssay = useCallback(async () => {
    if (wordCount < 50) {
      toast.error('Please write at least 50 words to analyze.')
      return
    }

    setLoading(true)
    setFeedback(null)

    try {
      toast.loading('Checking grammar...', { id: 'analyzing' })
      const grammarErrors = await checkGrammar(essay)

      toast.loading('Analyzing vocabulary & readability...', { id: 'analyzing' })
      const vocab = analyzeVocabulary(essay)
      const readability = analyzeReadability(essay)

      toast.loading('Calculating IELTS band scores...', { id: 'analyzing' })
      const bands = calculateBandScores(essay, taskType, vocab, readability, grammarErrors, prompt.length)
      const feedbackTexts = generateFeedback(bands, vocab, readability, taskType)

      const essayFeedback: EssayFeedback = {
        id: crypto.randomUUID(),
        essay_id: '',
        task_achievement: bands.task_achievement,
        coherence_cohesion: bands.coherence_cohesion,
        lexical_resource: bands.lexical_resource,
        grammatical_range: bands.grammatical_range,
        overall_band: bands.overall,
        ta_feedback: feedbackTexts.ta,
        cc_feedback: feedbackTexts.cc,
        lr_feedback: feedbackTexts.lr,
        gr_feedback: feedbackTexts.gr,
        grammar_errors: grammarErrors,
        vocabulary_analysis: vocab,
        readability_data: readability,
        created_at: new Date().toISOString(),
      }

      // Save to Supabase if user is logged in
      if (user) {
        const essayTitle = title || `${taskType === 'task1' ? 'Task 1' : 'Task 2'} Essay — ${new Date().toLocaleDateString()}`

        const { data: savedEssay, error: essayError } = await supabase
          .from('essays')
          .insert({
            user_id: user.id,
            title: essayTitle,
            task_type: taskType,
            prompt,
            content: essay,
            word_count: wordCount,
            status: 'analyzed',
            band_score: bands.overall,
          })
          .select()
          .single()

        if (!essayError && savedEssay) {
          setEssayId(savedEssay.id)
          essayFeedback.essay_id = savedEssay.id

          await supabase.from('essay_feedback').insert({
            essay_id: savedEssay.id,
            ...bands,
            overall_band: bands.overall,
            ta_feedback: feedbackTexts.ta,
            cc_feedback: feedbackTexts.cc,
            lr_feedback: feedbackTexts.lr,
            gr_feedback: feedbackTexts.gr,
            grammar_errors: JSON.stringify(grammarErrors),
            vocabulary_analysis: JSON.stringify(vocab),
            readability_data: JSON.stringify(readability),
          })

          // Update essays count
          await supabase
            .from('profiles')
            .update({ essays_count: (user.essays_count || 0) + 1 })
            .eq('id', user.id)
        }
      }

      setFeedback(essayFeedback)
      toast.success('Analysis complete!', { id: 'analyzing' })
    } catch (err) {
      toast.error('Analysis failed. Please try again.', { id: 'analyzing' })
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [essay, taskType, prompt, title, user, wordCount])

  const reset = () => {
    setEssay('')
    setPrompt('')
    setTitle('')
    setFeedback(null)
    setEssayId(null)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-gray-900">IELTS Writing Checker</h1>
          <p className="text-gray-500 text-sm mt-1">Get instant feedback on your IELTS essay</p>
        </div>
        {feedback && (
          <button onClick={reset} className="btn-ghost text-sm">
            <RotateCcw className="w-4 h-4" />
            New Essay
          </button>
        )}
      </div>

      {/* Top Banner Ad */}
      <AdPlaceholder label="Advertisement Banner" size="banner" />

      <div className="mt-6 grid lg:grid-cols-3 gap-6">
        {/* Main panel */}
        <div className="lg:col-span-2 space-y-5">
          {/* Task type selector */}
          <div className="card p-5">
            <label className="text-sm font-semibold text-gray-700 mb-3 block">Select Task Type</label>
            <div className="grid grid-cols-2 gap-3">
              {(['task1', 'task2'] as TaskType[]).map(t => (
                <button
                  key={t}
                  onClick={() => { setTaskType(t); setFeedback(null) }}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    taskType === t
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <div className="font-semibold text-sm">
                    {t === 'task1' ? '📊 Task 1' : '✍️ Task 2'}
                  </div>
                  <div className="text-xs mt-1 text-gray-500">
                    {t === 'task1' ? 'Graphs, charts, diagrams (150+ words)' : 'Argumentative essay (250+ words)'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Essay title */}
          <div className="card p-5">
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Essay Title <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Remote Work Essay — Practice #3"
              className="input-field text-sm"
            />
          </div>

          {/* Prompt */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-gray-700">Essay Prompt</label>
              <button
                onClick={() => {
                  const prompts = taskType === 'task1' ? TASK1_PROMPTS : TASK2_PROMPTS
                  setPrompt(prompts[Math.floor(Math.random() * prompts.length)])
                }}
                className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                Use sample prompt
              </button>
            </div>
            <textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="Paste the essay question / task prompt here..."
              rows={3}
              className="textarea-field text-sm"
            />
          </div>

          {/* Essay input */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-gray-700">Your Essay</label>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-mono font-semibold px-2 py-1 rounded-lg ${
                  wordCount >= minWords ? 'bg-emerald-100 text-emerald-700' :
                  wordCount >= minWords * 0.8 ? 'bg-amber-100 text-amber-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {wordCount} / {minWords}+ words
                </span>
              </div>
            </div>
            <textarea
              value={essay}
              onChange={e => setEssay(e.target.value)}
              placeholder={`Write or paste your IELTS ${taskType === 'task1' ? 'Task 1 (minimum 150 words)' : 'Task 2 essay (minimum 250 words)'} here...`}
              rows={16}
              className="textarea-field text-sm leading-7"
            />
            {wordCount > 0 && wordCount < minWords && (
              <p className="text-xs text-amber-600 mt-2 flex items-center gap-1">
                ⚠️ {minWords - wordCount} more words needed to meet IELTS minimum
              </p>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={analyzeEssay}
              disabled={loading || wordCount < 50}
              className="btn-primary flex-1 justify-center py-3.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Analyze My Essay
                </>
              )}
            </button>
            {user && (
              <button onClick={() => toast.success('Draft saved!')} className="btn-secondary px-4">
                <Save className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Tips card */}
          <div className="card p-5 bg-gradient-to-br from-primary-50 to-accent-50 border-primary-100">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-primary-600" />
              <span className="font-semibold text-primary-800 text-sm">
                {taskType === 'task1' ? 'Task 1 Tips' : 'Task 2 Tips'}
              </span>
            </div>
            <ul className="space-y-2 text-xs text-gray-600">
              {taskType === 'task2' ? [
                '✦ Write 250–300 words minimum',
                '✦ Start with a clear thesis statement',
                '✦ Include 2-3 body paragraphs',
                '✦ Use cohesive devices (However, Furthermore)',
                '✦ End with a strong conclusion',
                '✦ Avoid informal language',
              ] : [
                '✦ Write at least 150 words',
                '✦ Include an overview paragraph',
                '✦ Report main trends, not every detail',
                '✦ Use appropriate tenses (past for past data)',
                '✦ Compare and contrast where relevant',
                '✦ Avoid personal opinions',
              ].map(tip => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          {/* Sidebar Ad */}
          <AdPlaceholder label="Advertisement" size="sidebar" />

          {/* What we check */}
          <div className="card p-5">
            <h3 className="font-semibold text-gray-800 text-sm mb-3">What We Analyze</h3>
            <ul className="space-y-2.5 text-xs text-gray-600">
              {[
                ['🎯', 'Task Achievement', 'Position, coverage, examples'],
                ['🔗', 'Coherence & Cohesion', 'Flow, structure, linking'],
                ['📚', 'Lexical Resource', 'Vocabulary range, accuracy'],
                ['✏️', 'Grammatical Range', 'Structures, error count'],
                ['📖', 'Readability', 'Sentence length, clarity'],
                ['💡', 'Vocabulary', 'Diversity, academic words'],
              ].map(([icon, title, detail]) => (
                <li key={title as string} className="flex items-start gap-2">
                  <span>{icon}</span>
                  <div>
                    <div className="font-medium text-gray-800">{title as string}</div>
                    <div className="text-gray-500">{detail as string}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Results */}
      {feedback && (
        <div className="mt-8">
          <EssayResults feedback={feedback} essay={essay} taskType={taskType} />
        </div>
      )}
    </div>
  )
}
