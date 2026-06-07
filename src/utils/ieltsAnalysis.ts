import type { GrammarError, VocabularyAnalysis, ReadabilityData, BandCriteria } from '../types'

// ─── Academic Word List (subset) ─────────────────────────────────────────────
const ACADEMIC_WORDS = new Set([
  'analyze', 'analyse', 'approach', 'area', 'assess', 'assume', 'authority', 'available',
  'benefit', 'concept', 'consist', 'constitute', 'context', 'contract', 'create', 'data',
  'define', 'derive', 'distribute', 'economic', 'environment', 'establish', 'evidence',
  'export', 'factor', 'financial', 'function', 'identify', 'income', 'indicate', 'individual',
  'interpret', 'involve', 'issue', 'labour', 'legal', 'major', 'method', 'occur', 'percent',
  'period', 'policy', 'principle', 'proceed', 'process', 'require', 'research', 'respond',
  'role', 'section', 'significant', 'similar', 'source', 'specific', 'structure', 'theory',
  'variable', 'whereas', 'furthermore', 'consequently', 'nevertheless', 'however', 'therefore',
  'moreover', 'subsequently', 'alternatively', 'demonstrate', 'illustrate', 'highlight',
  'emphasize', 'suggest', 'argue', 'claim', 'conclude', 'contend', 'maintain', 'propose',
  'impact', 'aspect', 'perspective', 'contribute', 'emerge', 'enhance', 'facilitate',
  'implement', 'incorporate', 'justify', 'obtain', 'reveal', 'sustain', 'underlying',
])

// ─── Common basic words to avoid ─────────────────────────────────────────────
const BASIC_WORDS_ALTERNATIVES: Record<string, string[]> = {
  'good': ['excellent', 'beneficial', 'advantageous', 'commendable'],
  'bad': ['detrimental', 'adverse', 'harmful', 'unfavorable'],
  'big': ['substantial', 'considerable', 'significant', 'extensive'],
  'small': ['minimal', 'negligible', 'minor', 'limited'],
  'very': ['considerably', 'substantially', 'remarkably', 'exceptionally'],
  'a lot': ['numerous', 'a considerable number of', 'a significant amount of'],
  'show': ['demonstrate', 'illustrate', 'reveal', 'indicate'],
  'think': ['believe', 'argue', 'contend', 'maintain', 'suggest'],
  'help': ['facilitate', 'assist', 'contribute to', 'enhance'],
  'use': ['utilize', 'employ', 'implement', 'apply'],
  'make': ['create', 'generate', 'produce', 'establish'],
  'get': ['obtain', 'acquire', 'achieve', 'attain'],
  'need': ['require', 'necessitate', 'demand'],
  'say': ['argue', 'claim', 'state', 'assert', 'contend'],
  'important': ['significant', 'crucial', 'vital', 'paramount', 'essential'],
  'problem': ['issue', 'challenge', 'concern', 'obstacle'],
  'change': ['transform', 'alter', 'modify', 'shift'],
  'increase': ['rise', 'grow', 'expand', 'surge', 'escalate'],
  'decrease': ['decline', 'fall', 'reduce', 'diminish', 'drop'],
}

// ─── Cohesion markers ─────────────────────────────────────────────────────────
const COHESION_MARKERS = [
  'furthermore', 'moreover', 'however', 'nevertheless', 'consequently', 'therefore',
  'in addition', 'on the other hand', 'in contrast', 'as a result', 'for instance',
  'for example', 'in conclusion', 'to summarize', 'firstly', 'secondly', 'finally',
  'meanwhile', 'subsequently', 'accordingly', 'thus', 'hence', 'nonetheless',
  'although', 'despite', 'while', 'whereas', 'even though', 'in spite of',
]

// ─── Vocabulary Analysis ──────────────────────────────────────────────────────
export function analyzeVocabulary(text: string): VocabularyAnalysis {
  const words = text.toLowerCase().match(/\b[a-z]+\b/g) || []
  const uniqueWords = new Set(words)

  const wordFreq: Record<string, number> = {}
  words.forEach(w => { wordFreq[w] = (wordFreq[w] || 0) + 1 })

  const stopWords = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been',
    'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
    'may', 'might', 'shall', 'can', 'need', 'dare', 'ought', 'used', 'to', 'of', 'in', 'for',
    'on', 'with', 'at', 'by', 'from', 'this', 'that', 'these', 'those', 'it', 'its', 'i',
    'you', 'he', 'she', 'we', 'they', 'my', 'your', 'his', 'her', 'our', 'their', 'and',
    'but', 'or', 'nor', 'so', 'yet', 'as', 'if', 'when', 'than', 'because', 'while',
    'not', 'also', 'just', 'more', 'some', 'about', 'which', 'what', 'who', 'how'])

  const meaningfulWords = words.filter(w => w.length > 3 && !stopWords.has(w))
  const repeated = Object.entries(wordFreq)
    .filter(([w, c]) => c > 2 && !stopWords.has(w) && w.length > 3)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([word, count]) => ({ word, count }))

  const academicFound = [...uniqueWords].filter(w => ACADEMIC_WORDS.has(w))
  const academicPct = meaningfulWords.length > 0
    ? (academicFound.length / meaningfulWords.length) * 100
    : 0

  const diversityScore = words.length > 0
    ? Math.min(100, (uniqueWords.size / words.length) * 100 * 1.5)
    : 0

  const advancedSuggestions = Object.entries(BASIC_WORDS_ALTERNATIVES)
    .filter(([word]) => wordFreq[word] && wordFreq[word] > 0)
    .map(([word, alternatives]) => ({ word, alternatives }))

  return {
    total_words: words.length,
    unique_words: uniqueWords.size,
    diversity_score: Math.round(diversityScore),
    academic_words: academicFound.slice(0, 20),
    academic_percentage: Math.round(academicPct * 10) / 10,
    repeated_words: repeated,
    advanced_suggestions: advancedSuggestions.slice(0, 8),
  }
}

// ─── Readability Analysis ─────────────────────────────────────────────────────
export function analyzeReadability(text: string): ReadabilityData {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 5)
  const words = text.match(/\b\w+\b/g) || []
  const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0)

  const avgSentenceLength = sentences.length > 0
    ? Math.round(words.length / sentences.length)
    : 0

  const syllableCount = (word: string) => {
    word = word.toLowerCase()
    if (word.length <= 3) return 1
    word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '')
    word = word.replace(/^y/, '')
    const matches = word.match(/[aeiouy]{1,2}/g)
    return matches ? matches.length : 1
  }

  const totalSyllables = words.reduce((acc, w) => acc + syllableCount(w), 0)
  const avgSyllables = words.length > 0 ? totalSyllables / words.length : 0
  const avgWordLength = words.length > 0
    ? words.reduce((a, w) => a + w.length, 0) / words.length
    : 0

  // Flesch Reading Ease
  const flesch = sentences.length > 0 && words.length > 0
    ? Math.round(206.835 - (1.015 * (words.length / sentences.length)) - (84.6 * avgSyllables))
    : 50
  const fleschClamped = Math.max(0, Math.min(100, flesch))

  const getReadingLevel = (score: number) => {
    if (score >= 80) return 'Easy (CEFR B1)'
    if (score >= 60) return 'Moderate (CEFR B2)'
    if (score >= 40) return 'Difficult (CEFR C1)'
    return 'Very Difficult (CEFR C2)'
  }

  const getComplexity = (avgLen: number): ReadabilityData['complexity_level'] => {
    if (avgLen <= 15) return 'Simple'
    if (avgLen <= 20) return 'Moderate'
    if (avgLen <= 25) return 'Complex'
    return 'Academic'
  }

  const clarityScore = Math.max(0, Math.min(100,
    100 - Math.max(0, avgSentenceLength - 20) * 2 - Math.max(0, avgWordLength - 6) * 5
  ))

  return {
    reading_level: getReadingLevel(fleschClamped),
    flesch_score: fleschClamped,
    avg_sentence_length: avgSentenceLength,
    avg_word_length: Math.round(avgWordLength * 10) / 10,
    sentence_count: sentences.length,
    paragraph_count: paragraphs.length,
    clarity_score: Math.round(clarityScore),
    complexity_level: getComplexity(avgSentenceLength),
  }
}

// ─── IELTS Band Score Calculation ────────────────────────────────────────────
export function calculateBandScores(
  text: string,
  taskType: 'task1' | 'task2',
  vocab: VocabularyAnalysis,
  readability: ReadabilityData,
  grammarErrors: GrammarError[],
  promptLength: number = 0
): BandCriteria {
  const wordCount = vocab.total_words
  const minWords = taskType === 'task1' ? 150 : 250

  // ── Task Achievement ─────────────────────────────────
  let ta = 5.0
  if (wordCount >= minWords * 1.5) ta += 1.0
  else if (wordCount >= minWords * 1.2) ta += 0.5
  else if (wordCount < minWords) ta -= 1.0

  // Check for key task2 features
  if (taskType === 'task2') {
    const hasOpinion = /\b(i believe|i think|in my opinion|i argue|it is my view)\b/i.test(text)
    const hasConclusion = /\b(in conclusion|to conclude|in summary|to summarize)\b/i.test(text)
    const hasExample = /\b(for example|for instance|such as|to illustrate)\b/i.test(text)
    if (hasOpinion) ta += 0.5
    if (hasConclusion) ta += 0.5
    if (hasExample) ta += 0.5
  } else {
    const hasOverview = /\b(overall|in general|the main|it is clear|it can be seen)\b/i.test(text)
    if (hasOverview) ta += 0.5
  }
  if (promptLength > 0 && wordCount > 0) ta += 0.5

  // ── Coherence & Cohesion ────────────────────────────
  let cc = 5.0
  const lowerText = text.toLowerCase()
  const markersUsed = COHESION_MARKERS.filter(m => lowerText.includes(m)).length
  if (markersUsed >= 8) cc += 1.5
  else if (markersUsed >= 5) cc += 1.0
  else if (markersUsed >= 3) cc += 0.5
  else if (markersUsed < 2) cc -= 0.5

  if (readability.paragraph_count >= 4) cc += 0.5
  if (readability.avg_sentence_length >= 15 && readability.avg_sentence_length <= 25) cc += 0.5

  // ── Lexical Resource ─────────────────────────────────
  let lr = 5.0
  if (vocab.diversity_score >= 70) lr += 1.5
  else if (vocab.diversity_score >= 55) lr += 1.0
  else if (vocab.diversity_score >= 40) lr += 0.5
  else lr -= 0.5

  if (vocab.academic_percentage >= 15) lr += 1.0
  else if (vocab.academic_percentage >= 10) lr += 0.5

  if (vocab.repeated_words.length > 5) lr -= 0.5
  if (vocab.advanced_suggestions.length > 5) lr -= 0.5

  // ── Grammatical Range & Accuracy ────────────────────
  let gr = 5.0
  const errorRate = wordCount > 0 ? grammarErrors.length / wordCount : 0
  if (errorRate < 0.01) gr += 2.0
  else if (errorRate < 0.02) gr += 1.5
  else if (errorRate < 0.04) gr += 1.0
  else if (errorRate < 0.06) gr += 0.5
  else if (errorRate > 0.1) gr -= 1.0

  // Complex sentence structures
  const complexStructures = (text.match(/\b(although|while|despite|not only|not just|whether|unless|provided that|given that|in order to)\b/gi) || []).length
  if (complexStructures >= 5) gr += 0.5
  if (readability.complexity_level === 'Academic' || readability.complexity_level === 'Complex') gr += 0.5

  // ── Normalize all to .5 increments, range 4-9 ───────
  const normalize = (score: number) => {
    const clamped = Math.max(4, Math.min(9, score))
    return Math.round(clamped * 2) / 2
  }

  const taN = normalize(ta)
  const ccN = normalize(cc)
  const lrN = normalize(lr)
  const grN = normalize(gr)
  const overall = normalize((taN + ccN + lrN + grN) / 4)

  return {
    task_achievement: taN,
    coherence_cohesion: ccN,
    lexical_resource: lrN,
    grammatical_range: grN,
    overall,
  }
}

// ─── Generate Detailed Feedback Text ─────────────────────────────────────────
export function generateFeedback(
  band: BandCriteria,
  vocab: VocabularyAnalysis,
  readability: ReadabilityData,
  taskType: 'task1' | 'task2'
): { ta: string; cc: string; lr: string; gr: string } {
  const taskLabel = taskType === 'task1' ? 'Task 1' : 'Task 2'

  const ta = band.task_achievement >= 7
    ? `Excellent task achievement for ${taskLabel}. Your response fully addresses all parts of the task with well-developed ideas and appropriate examples.`
    : band.task_achievement >= 6
    ? `Good task achievement. Your response addresses the main points but could benefit from more developed supporting details and specific examples.`
    : band.task_achievement >= 5
    ? `Adequate task achievement, though some aspects of the task are only partially addressed. Ensure you cover all bullet points and provide clearer position statements.`
    : `Task achievement needs improvement. Ensure you fully address the task requirements with clear positions, specific examples, and sufficient development of ideas.`

  const cc = band.coherence_cohesion >= 7
    ? `Strong coherence and cohesion. Your essay is logically organized with effective use of cohesive devices and clear progression of ideas throughout.`
    : band.coherence_cohesion >= 6
    ? `Good organization overall. Try to vary your cohesive devices more and ensure each paragraph has a clear central idea with supporting details.`
    : band.coherence_cohesion >= 5
    ? `Some organizational structure is evident, but the flow between paragraphs could be smoother. Use more discourse markers like "furthermore," "however," and "consequently."`
    : `The essay lacks clear organization. Focus on developing a clear introduction, body paragraphs with topic sentences, and a conclusion with appropriate linking words.`

  const lr = band.lexical_resource >= 7
    ? `Excellent lexical resource with ${vocab.diversity_score}% vocabulary diversity and ${vocab.academic_percentage}% academic vocabulary usage. You demonstrate a wide range of vocabulary with natural and flexible use.`
    : band.lexical_resource >= 6
    ? `Good vocabulary range with ${vocab.academic_percentage}% academic word usage. Reduce repetition of common words${vocab.repeated_words.length > 0 ? ` (e.g., "${vocab.repeated_words[0]?.word}")` : ''} and incorporate more topic-specific terminology.`
    : band.lexical_resource >= 5
    ? `Vocabulary is adequate but limited. Increase your academic vocabulary (currently ${vocab.academic_percentage}%) and avoid overusing basic words like "${vocab.advanced_suggestions[0]?.word || 'very'}."  `
    : `Vocabulary needs significant improvement. Focus on learning academic collocations, topic-specific vocabulary, and reducing repetition of basic words.`

  const errorNote = readability.sentence_count > 0
    ? `Your average sentence length is ${readability.avg_sentence_length} words.`
    : ''

  const gr = band.grammatical_range >= 7
    ? `Excellent grammatical range and accuracy. You use a variety of complex structures with few errors. ${errorNote}`
    : band.grammatical_range >= 6
    ? `Good grammatical control with a mix of simple and complex sentences. ${errorNote} Aim for more variety in sentence structures including conditionals and passive voice.`
    : band.grammatical_range >= 5
    ? `Grammar is generally adequate but with noticeable errors. ${errorNote} Focus on subject-verb agreement, article usage, and tense consistency.`
    : `Grammatical errors are frequent and impede communication. Review basic grammar rules, particularly tense usage, articles (a/an/the), and sentence structure.`

  return { ta, cc, lr, gr }
}

// ─── Cohesion Marker Check ────────────────────────────────────────────────────
export function countCohesionMarkers(text: string): number {
  const lower = text.toLowerCase()
  return COHESION_MARKERS.filter(m => lower.includes(m)).length
}

// ─── Word Count ───────────────────────────────────────────────────────────────
export function countWords(text: string): number {
  return (text.match(/\b\w+\b/g) || []).length
}

// ─── Band to Color ────────────────────────────────────────────────────────────
export function bandToColor(band: number): string {
  if (band >= 7.5) return '#10b981'
  if (band >= 6.5) return '#6366f1'
  if (band >= 5.5) return '#f59e0b'
  return '#f43f5e'
}

export function bandToLabel(band: number): string {
  if (band >= 8.5) return 'Expert'
  if (band >= 7.5) return 'Very Good'
  if (band >= 7.0) return 'Good'
  if (band >= 6.5) return 'Competent'
  if (band >= 6.0) return 'Competent'
  if (band >= 5.5) return 'Modest'
  if (band >= 5.0) return 'Modest'
  return 'Limited'
}
