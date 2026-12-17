const STORAGE_KEY = 'connectivity3_prep_state_v1';

const DEFAULT_STATE = {
  studentName: '',
  // Preserved Vocab / Reading / Writing / Mock fields
  knownVocabIds: [],
  reviewVocabIds: [],
  customVocab: [],
  bestSprintScore: 0,
  solvedGrammarIds: [],
  mistakeIds: [],
  completedReadingIds: [],
  readingHistory: [],
  customReadingPassages: [],
  readingOverrides: {},
  savedEssays: {},
  mockHistory: [],
  streakDays: 1,

  // Complete Grammar Learning System fields
  completedTopicIds: [], // e.g. ['u1-t1', 'u1-t2', ...]
  recentTopicIds: [], // ordered most-recent first
  lastTopicId: 'u1-t1',
  topicStats: {}, // { [topicId]: { attempts: number, answered: number, correct: number, bestPct: number, lastPct: number } }
  grammarMistakes: [], // [{ questionId, topicId, unitId, userAnswer, timestamp }]
  grammarTestHistory: [] // [{ id, kind: 'unit'|'progress1'|'progress2'|'full', title, score, total, pct, durationSec, unitBreakdown, topicBreakdown, date }]
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    const merged = {
      ...DEFAULT_STATE,
      ...parsed,
      topicStats: parsed.topicStats || {},
      completedTopicIds: parsed.completedTopicIds || [],
      recentTopicIds: parsed.recentTopicIds || [],
      grammarMistakes: parsed.grammarMistakes || [],
      grammarTestHistory: parsed.grammarTestHistory || [],
      readingHistory: parsed.readingHistory || [],
      customReadingPassages: parsed.customReadingPassages || [],
      readingOverrides: parsed.readingOverrides || {}
    };
    const savedName = String(merged.studentName || '').trim();
    if (!savedName || savedName === 'Bạn học') merged.studentName = '';
    else merged.studentName = savedName;
    return merged;
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveProgress(nextState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function resetProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return { ...DEFAULT_STATE };
}
