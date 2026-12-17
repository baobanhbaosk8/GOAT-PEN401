import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Download, Eye, FileUp, Highlighter, RotateCcw, Save, Target, XCircle } from 'lucide-react';
import { READING_PASSAGES } from '../data/reading';
import { ADDITIONAL_READING_PASSAGES } from '../data/readingSupplemental';
import { READING_SKILLS } from '../data/readingSkills';
import { shuffleArray } from '../utils/random';
import { useQuizKeys, matchOptionKey, matchNavKey, formatKeyLabel } from '../utils/quizKeys';
import QuizShortcutGuide from './QuizShortcutGuide';

const SKILL_TYPES = ['Main Idea', 'Specific Information', 'Inference', 'Vocabulary in Context', 'Reference Words', 'True / False / Not Given', 'Paragraph Matching', "Author's Purpose"];
const BASE_PASSAGES = [...READING_PASSAGES, ...ADDITIONAL_READING_PASSAGES];
const formatTime = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
const accuracy = (correct, total) => total ? Math.round((correct / total) * 100) : 0;

function sentenceParts(text, paraId, highlights, evidence) {
  const sentences = text.match(/[^.!?]+[.!?]+(?:\s|$)/g) || [text];
  return sentences.map((sentence, index) => {
    const key = `${paraId}-${index}`;
    const target = evidence?.quote?.toLowerCase();
    const evidenceMatch = evidence?.paragraph === paraId && target && sentence.toLowerCase().includes(target.slice(0, Math.min(28, target.length)));
    return { key, sentence, marked: Boolean(highlights[key]), evidenceMatch };
  });
}

function EvidencePassage({ passage, evidence }) {
  return <div className="passage-pane">{passage.paragraphs.map((paragraph) => <p className="passage-para" key={paragraph.id}>{sentenceParts(paragraph.text, paragraph.id, {}, evidence).map((part) => <span key={part.key} className={part.evidenceMatch ? 'highlight-evidence' : ''}>{part.sentence}</span>)}</p>)}</div>;
}

function QuestionCard({ question, index, selected, onSelect, submitted, onEvidence, active = false, keys = [], onActivate }) {
  const isCorrect = selected === question.correctIndex;
  return (
    <section
      id={`reading-question-${question.id}`}
      className="reading-question"
      onClick={onActivate}
      style={{
        border: `1px solid ${active && !submitted ? 'var(--primary)' : 'var(--border)'}`,
        boxShadow: active && !submitted ? '0 0 0 2px var(--primary-soft)' : undefined,
        borderRadius: 12,
        padding: '0.85rem'
      }}
    >
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span className="pill">{index + 1}. {question.type || 'Reading'}</span>
        <span className="row">{active && !submitted && <span className="pill pill-success">Đang chọn</span>}{question.difficulty && <span className="pill">{question.difficulty}</span>}{submitted && <span style={{ color: isCorrect ? 'var(--success)' : 'var(--danger)', fontWeight: 700 }}>{isCorrect ? 'Correct' : 'Review'}</span>}</span>
      </div>
      <p style={{ fontWeight: 600, margin: '0 0 0.65rem', whiteSpace: 'pre-line' }}>{question.question}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {(question.options || []).map((option, optionIndex) => {
          let className = 'option-btn';
          if (submitted && optionIndex === question.correctIndex) className += ' correct';
          else if (submitted && optionIndex === selected) className += ' wrong';
          return <button key={optionIndex} className={className} disabled={submitted} style={!submitted && selected === optionIndex ? { borderColor: 'var(--primary)', background: 'var(--primary-soft)' } : undefined} onClick={(event) => { event.stopPropagation(); onActivate?.(); onSelect(optionIndex); }}><strong>{String.fromCharCode(65 + optionIndex)}.</strong><span>{option}</span><span className="pill" style={{ marginLeft: 'auto', fontSize: '0.68rem' }}>{formatKeyLabel(keys[optionIndex])}</span></button>;
        })}
      </div>
      {submitted && (
        <div style={{ marginTop: '0.65rem', padding: '0.65rem', borderRadius: 8, background: isCorrect ? 'var(--success-soft)' : 'var(--danger-soft)', fontSize: '0.84rem' }}>
          <div className="row" style={{ fontWeight: 700 }}>{isCorrect ? <CheckCircle2 size={15} /> : <XCircle size={15} />}<span>{isCorrect ? 'Correct answer' : `Correct answer: ${question.options?.[question.correctIndex]}`}</span></div>
          {question.explanation && <p style={{ margin: '0.35rem 0' }}>{question.explanation}</p>}
          {question.evidenceQuote && <p style={{ margin: '0.35rem 0' }}><strong>Evidence:</strong> <mark className="highlight-evidence">“{question.evidenceQuote}”</mark></p>}
          {!isCorrect && <div style={{ margin: '0.35rem 0' }}><strong>Why the other options do not fit:</strong><ul style={{ margin: '0.2rem 0', paddingLeft: '1.2rem' }}>{question.options?.map((option, optionIndex) => optionIndex !== question.correctIndex && <li key={optionIndex}><strong>{String.fromCharCode(65 + optionIndex)}.</strong> {question.distractorExplanations?.[optionIndex] || (question.evidenceQuote ? 'The passage does not support this choice; compare it with the cited evidence.' : 'This choice is not supported by the passage.')}</li>)}</ul></div>}
          {question.evidenceParagraph && <button className="btn btn-sm" onClick={() => onEvidence({ paragraph: question.evidenceParagraph, quote: question.evidenceQuote })}><Eye size={14} /> Show evidence in passage</button>}
        </div>
      )}
    </section>
  );
}

export default function ReadingLab({ progress, onMarkReadingCompleted, onSaveReadingResult, onAddCustomVocab, onSaveCustomReadingPassages, onSaveReadingOverrides }) {
  const passages = useMemo(() => [
    ...BASE_PASSAGES.map((item) => ({ ...item, ...(progress.readingOverrides || {})[item.id] })),
    ...(progress.customReadingPassages || [])
  ], [progress.customReadingPassages, progress.readingOverrides]);
  const [mode, setMode] = useState('dashboard');
  const [passageId, setPassageId] = useState(READING_PASSAGES[0]?.id);
  const [unitFilter, setUnitFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [topicFilter, setTopicFilter] = useState('all');
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [startedAt, setStartedAt] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState((READING_PASSAGES[0]?.recommendedMinutes || 7) * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [highlightMode, setHighlightMode] = useState(false);
  const [userHighlights, setUserHighlights] = useState({});
  const [activeEvidence, setActiveEvidence] = useState(null);
  const [skillType, setSkillType] = useState(SKILL_TYPES[0]);
  const [skillAnswers, setSkillAnswers] = useState({});
  const [skillSubmitted, setSkillSubmitted] = useState(false);
  const [timedCount, setTimedCount] = useState(2);
  const [timedPassages, setTimedPassages] = useState([]);
  const [timedAnswers, setTimedAnswers] = useState({});
  const [timedStarted, setTimedStarted] = useState(false);
  const [timedSubmitted, setTimedSubmitted] = useState(false);
  const [timedSeconds, setTimedSeconds] = useState(0);
  const [managerText, setManagerText] = useState('');
  const [managerNotice, setManagerNotice] = useState('');
  const [editingPassageId, setEditingPassageId] = useState('');
  const [activeQuestionId, setActiveQuestionId] = useState('');
  const { keys, updateKey, resetKeys, navKeys, updateNavKey } = useQuizKeys();

  const passage = passages.find((item) => item.id === passageId) || passages[0];
  const history = progress.readingHistory || [];
  const completedIds = progress.completedReadingIds || [];
  const recentPassages = new Set(history.flatMap((entry) => entry.passageIds || (entry.passageId ? [entry.passageId] : [])));
  const recentScores = history;
  const averageScore = recentScores.length ? Math.round(recentScores.reduce((sum, item) => sum + item.pct, 0) / recentScores.length) : 0;
  const timedHistory = history.filter((item) => item.mode !== 'skills' && item.durationSec > 0);
  const averageTime = timedHistory.length ? Math.round(timedHistory.reduce((sum, item) => sum + (item.durationSec || 0), 0) / timedHistory.length) : 0;
  const typeAccuracy = history.reduce((stats, item) => {
    Object.entries(item.typeStats || {}).forEach(([type, value]) => {
      stats[type] ||= { correct: 0, total: 0 };
      stats[type].correct += value.correct;
      stats[type].total += value.total;
    });
    return stats;
  }, {});
  const weakestType = Object.entries(typeAccuracy).filter(([, data]) => data.total).sort((a, b) => accuracy(a[1].correct, a[1].total) - accuracy(b[1].correct, b[1].total))[0]?.[0];
  const weakPracticeIds = new Set(READING_SKILLS.filter((question) => question.type === weakestType).map((question) => question.passageId));
  const recommended = [...passages].sort((a, b) => Number(!weakPracticeIds.has(a.id)) - Number(!weakPracticeIds.has(b.id)) || Number(recentPassages.has(a.id)) - Number(recentPassages.has(b.id))).slice(0, 3);

  useEffect(() => {
    if (!timerRunning || submitted) return undefined;
    if (secondsLeft <= 0) { setTimerRunning(false); return undefined; }
    const timer = setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [timerRunning, secondsLeft, submitted]);

  useEffect(() => {
    if (!timedStarted || timedSubmitted) return undefined;
    if (timedSeconds <= 0) { submitTimedTest(); return undefined; }
    const timer = setTimeout(() => setTimedSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [timedStarted, timedSubmitted, timedSeconds]);

  const passageQuestions = passage?.questions || [];
  const passageScore = passageQuestions.filter((question) => answers[question.id] === question.correctIndex).length;
  const resetPassage = (nextPassage) => {
    setPassageId(nextPassage.id); setAnswers({}); setSubmitted(false); setUserHighlights({}); setActiveEvidence(null);
    setSecondsLeft((nextPassage.recommendedMinutes || 7) * 60); setTimerRunning(false); setStartedAt(null);
  };
  const startPassageTimer = () => {
    if (!timerRunning && !startedAt) setStartedAt(Date.now());
    setTimerRunning((value) => !value);
  };
  const saveResult = (questions, responseMap, resultMode, durationSec, passageIds) => {
    const correct = questions.filter((question) => responseMap[question.id] === question.correctIndex).length;
    const byType = {};
    questions.forEach((question) => {
      const type = question.type || 'Reading';
      byType[type] ||= { correct: 0, total: 0 };
      byType[type].total += 1;
      if (responseMap[question.id] === question.correctIndex) byType[type].correct += 1;
    });
    const title = resultMode === 'passage' ? passage?.title : resultMode === 'timed' ? `${timedCount === 2 ? 'Standard' : 'Marathon'} timed practice` : `Question Type: ${questions[0]?.type || 'Reading'}`;
    onSaveReadingResult?.({ id: `reading-${Date.now()}`, mode: resultMode, passageIds, title, correct, total: questions.length, pct: accuracy(correct, questions.length), durationSec, typeStats: byType, date: new Date().toLocaleString('vi-VN') });
  };
  const submitPassage = () => {
    if (submitted || !passage) return;
    const elapsed = Math.max(0, (passage.recommendedMinutes || 7) * 60 - secondsLeft);
    setSubmitted(true); setTimerRunning(false); onMarkReadingCompleted?.(passage.id);
    saveResult(passageQuestions, answers, 'passage', elapsed, [passage.id]);
  };
  const toggleHighlight = (key) => { if (highlightMode) setUserHighlights((previous) => ({ ...previous, [key]: !previous[key] })); };
  const saveWord = (word) => {
    const id = `reading-${word.word.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    const alreadySaved = (progress.customVocab || []).some((item) => item.id === id);
    if (!alreadySaved) onAddCustomVocab?.([{ id, unit: passage.unit || 1, word: word.word, meaningVi: word.meaningVi, pos: word.pos, ipa: word.ipa, example: word.example, collocation: (word.collocations || []).join(', '), category: 'vocab', isCustom: true }]);
  };
  const startTimedTest = () => {
    const selected = shuffleArray(passages).slice(0, timedCount);
    setTimedPassages(selected); setTimedAnswers({}); setTimedSubmitted(false); setTimedStarted(true); setTimedSeconds(timedCount === 2 ? 18 * 60 : 27 * 60);
  };
  const allTimedQuestions = timedPassages.flatMap((item) => item.questions.map((question) => ({ ...question, passageTitle: item.title })));
  const submitTimedTest = () => {
    if (timedSubmitted) return;
    const initial = timedCount === 2 ? 18 * 60 : 27 * 60;
    setTimedSubmitted(true); setTimedStarted(false);
    saveResult(allTimedQuestions, timedAnswers, 'timed', initial - timedSeconds, timedPassages.map((item) => item.id));
    timedPassages.forEach((item) => onMarkReadingCompleted?.(item.id));
  };
  const difficultyOrder = { Easy: 0, Medium: 1, Hard: 2 };
  const skillQuestions = READING_SKILLS.filter((item) => item.type === skillType)
    .sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
  const submitSkills = () => setSkillSubmitted(true);
  const startSkillPractice = () => { setSkillAnswers({}); setSkillSubmitted(false); };
  const recordSkillResult = () => {
    const questionList = skillQuestions;
    if (skillSubmitted) saveResult(questionList, skillAnswers, 'skills', 0, [...new Set(questionList.map((question) => question.passageId))]);
  };

  const filteredPassages = passages.filter((item) => (unitFilter === 'all' || String(item.unit) === unitFilter) && (difficultyFilter === 'all' || (difficultyFilter === 'B1' ? item.level?.includes('B1') && !item.level?.includes('B1+') : item.level?.includes('B1+'))) && (topicFilter === 'all' || item.topic === topicFilter));
  const topics = [...new Set(passages.map((item) => item.topic).filter(Boolean))];
  const exportPassages = () => {
    const editedBuiltIns = Object.entries(progress.readingOverrides || {}).map(([id, override]) => ({ id, ...override }));
    const blob = new Blob([JSON.stringify([...editedBuiltIns, ...(progress.customReadingPassages || [])], null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'connectivity-reading-materials.json'; link.click(); URL.revokeObjectURL(url);
  };
  const importPassages = () => {
    try {
      const value = JSON.parse(managerText);
      const imported = Array.isArray(value) ? value : [value];
      const valid = (item) => item?.title && Array.isArray(item.paragraphs) && item.paragraphs.length && item.paragraphs.every((paragraph) => paragraph.id && paragraph.text?.trim()) && Array.isArray(item.questions) && item.questions.length && item.questions.every((question) => question.id && question.question && Array.isArray(question.options) && question.options.length >= 3 && question.options.length <= 4 && Number.isInteger(question.correctIndex) && question.correctIndex >= 0 && question.correctIndex < question.options.length && item.paragraphs.some((paragraph) => paragraph.id === question.evidenceParagraph && paragraph.text.includes(question.evidenceQuote)) && question.explanation);
      if (!imported.length || imported.some((item) => !valid(item))) throw new Error('Each passage needs paragraphs and questions with 3–4 options, a valid answer, evidence, and a Vietnamese explanation.');
      const ids = new Set((progress.customReadingPassages || []).map((item) => item.id));
      const normalized = imported.map((item, index) => {
        const currentId = item.id || `custom-reading-${Date.now()}-${index}`;
        const isExistingBaseEdit = BASE_PASSAGES.some((base) => base.id === currentId) && currentId === editingPassageId;
        const id = BASE_PASSAGES.some((base) => base.id === currentId) && !ids.has(currentId) && !isExistingBaseEdit ? `custom-reading-${Date.now()}-${index}` : currentId;
        return { ...item, id, sourceType: item.sourceType === 'textbook' ? 'textbook' : 'supplemental', topic: item.topic || 'General practice', level: item.level || 'B1 (supplemental)', unit: Math.min(10, Math.max(1, Number(item.unit) || 1)) };
      });
      const baseIds = new Set(BASE_PASSAGES.map((item) => item.id));
      const customItems = normalized.filter((item) => !baseIds.has(item.id));
      const nextCustom = [...(progress.customReadingPassages || []).filter((item) => !customItems.some((incoming) => incoming.id === item.id)), ...customItems];
      const nextOverrides = { ...(progress.readingOverrides || {}) };
      normalized.filter((item) => baseIds.has(item.id)).forEach((item) => { const { id, ...override } = item; nextOverrides[id] = override; });
      onSaveCustomReadingPassages?.(nextCustom); onSaveReadingOverrides?.(nextOverrides); setManagerText(''); setEditingPassageId(''); setManagerNotice(`Saved ${imported.length} reading material${imported.length === 1 ? '' : 's'}. Imported passages default to supplemental unless explicitly labeled textbook.`);
    } catch (error) { setManagerNotice(error.message || 'Could not read that JSON.'); }
  };
  const editPassage = (item) => { setEditingPassageId(item?.id || ''); setManagerText(JSON.stringify(item || { id: `custom-reading-${Date.now()}`, unit: 1, unitLabel: 'Unit 1 • Supplemental practice', title: '', topic: 'Education', level: 'B1 (supplemental)', sourceType: 'supplemental', recommendedMinutes: 7, paragraphs: [{ id: 'p1', text: '' }], questions: [] }, null, 2)); setManagerNotice(''); };
  const removeCustomPassage = (id) => onSaveCustomReadingPassages?.((progress.customReadingPassages || []).filter((item) => item.id !== id));

  // Keyboard answering for every reading mode that shows multiple-choice questions.
  const readingVisibleQuestions = mode === 'skills'
    ? skillQuestions
    : mode === 'timed'
      ? (timedStarted && !timedSubmitted ? allTimedQuestions : [])
      : mode === 'passages' ? passageQuestions : [];
  const readingSubmitted = mode === 'passages'
    ? submitted
    : mode === 'skills'
      ? skillSubmitted
      : mode === 'timed' ? timedSubmitted : true;
  const readingAnswerMap = mode === 'skills' ? skillAnswers : mode === 'timed' ? timedAnswers : answers;
  const setReadingAnswer = (questionId, value) => {
    if (mode === 'skills') setSkillAnswers((previous) => ({ ...previous, [questionId]: value }));
    else if (mode === 'timed') setTimedAnswers((previous) => ({ ...previous, [questionId]: value }));
    else setAnswers((previous) => ({ ...previous, [questionId]: value }));
  };
  const activeReadingIndex = (() => {
    const currentIndex = readingVisibleQuestions.findIndex((item) => item.id === activeQuestionId);
    if (currentIndex >= 0) return currentIndex;
    const firstOpen = readingVisibleQuestions.findIndex((item) => readingAnswerMap[item.id] === undefined);
    return firstOpen >= 0 ? firstOpen : 0;
  })();
  const activeReadingId = readingVisibleQuestions[activeReadingIndex]?.id || activeQuestionId;

  useEffect(() => {
    if (readingSubmitted || !readingVisibleQuestions.length) return undefined;
    const moveTo = (index) => {
      const bounded = Math.max(0, Math.min(readingVisibleQuestions.length - 1, index));
      const target = readingVisibleQuestions[bounded];
      setActiveQuestionId(target.id);
      document.getElementById(`reading-question-${target.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const handleKeyDown = (event) => {
      const nav = matchNavKey(event, navKeys);
      if (nav) {
        event.preventDefault();
        moveTo(activeReadingIndex + (nav === 'next' ? 1 : -1));
        return;
      }
      const optionIndex = matchOptionKey(event, keys);
      if (optionIndex < 0) return;
      const question = readingVisibleQuestions[activeReadingIndex];
      if (!question || readingAnswerMap[question.id] !== undefined) return;
      if (!Array.isArray(question.options) || optionIndex >= question.options.length) return;
      event.preventDefault();
      setReadingAnswer(question.id, optionIndex);
      for (let i = activeReadingIndex + 1; i < readingVisibleQuestions.length; i += 1) {
        const candidate = readingVisibleQuestions[i];
        if (candidate.id !== question.id && readingAnswerMap[candidate.id] === undefined) {
          moveTo(i);
          break;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <div className="card">
      <div className="section-header" style={{ marginBottom: '0.75rem' }}>
        <div><h2 style={{ marginBottom: '0.25rem' }}>Reading Practice</h2><p className="muted" style={{ margin: 0 }}>B1–B1+ reading practice • Original supplemental passages are labeled clearly.</p></div>
        <span className="pill pill-primary"><BookOpen size={14} /> {passages.length} passages</span>
      </div>
      <div className="row" style={{ flexWrap: 'wrap' }}>
        {[['dashboard', 'Overview'], ['passages', 'Passage Practice'], ['skills', 'Question Type'], ['timed', 'Timed Test'], ['manage', 'Content Library']].map(([id, label]) => <button key={id} className={`btn btn-sm ${mode === id ? 'btn-primary' : ''}`} onClick={() => setMode(id)}>{label}</button>)}
      </div>
    </div>

    {mode === 'dashboard' && <>
      <div className="grid-4">
        {[["Total passages", passages.length], ['Completed', completedIds.length], ['Average score', `${averageScore}%`], ['Reading accuracy', `${accuracy(history.reduce((sum, item) => sum + item.correct, 0), history.reduce((sum, item) => sum + item.total, 0))}%`]].map(([label, value]) => <div className="card" key={label}><span className="pill pill-primary">{label}</span><h2 style={{ margin: '0.65rem 0 0' }}>{value}</h2></div>)}
      </div>
      <div className="grid-2">
        <div className="card"><h3>Recommended for you</h3>{weakestType && <p className="muted">Recent results suggest reviewing <strong>{weakestType}</strong> questions.</p>}{recommended.map((item) => <div key={item.id} className="row" style={{ justifyContent: 'space-between', borderTop: '1px solid var(--border)', padding: '0.6rem 0' }}><span><strong>{item.title}</strong><br /><small className="muted">Unit {item.unit} • {item.level} • {item.topic} • {item.sourceType === 'textbook' ? 'Textbook passage' : 'Supplemental practice'}</small></span><button className="btn btn-sm" onClick={() => { resetPassage(item); setMode('passages'); }}>Practice</button></div>)}</div>
        <div className="card"><h3>Recent practice</h3>{history.length ? history.slice(0, 6).map((item) => <div key={item.id} className="row" style={{ justifyContent: 'space-between', borderTop: '1px solid var(--border)', padding: '0.55rem 0' }}><span>{item.title}<br /><small className="muted">{item.date} • {formatTime(item.durationSec || 0)}</small></span><span className="pill pill-success">{item.correct}/{item.total} ({item.pct}%)</span></div>) : <p className="muted">No reading practice recorded yet.</p>}<p className="muted" style={{ marginBottom: 0 }}>Average completion time: {timedHistory.length ? formatTime(averageTime) : 'No timed results yet'}</p></div>
      </div>
      <div className="card"><h3>Score improvement over time</h3>{history.length > 0 ? <div aria-label="Reading scores across recent attempts" style={{ display: 'flex', alignItems: 'end', gap: '0.5rem', height: 130, paddingTop: '0.5rem' }}>{history.slice(0, 10).reverse().map((entry, index) => <div key={entry.id} title={entry.title + ': ' + entry.pct + '%'} style={{ flex: 1, minWidth: 24, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'end', gap: 4 }}><small>{entry.pct}%</small><div style={{ width: '100%', height: Math.max(entry.pct, 3) + '%', background: 'linear-gradient(180deg, #38bdf8, #4f46e5)', borderRadius: '5px 5px 0 0' }} /><small className="muted">{index + 1}</small></div>)}</div> : <p className="muted">Complete a reading activity to begin tracking your scores.</p>}<small className="muted">Attempts are shown from oldest to newest.</small></div>
      <div className="card"><h3>Accuracy by question type</h3>{Object.keys(typeAccuracy).length ? <div className="grid-4">{Object.entries(typeAccuracy).map(([type, value]) => <span className="pill" key={type}>{type}: {accuracy(value.correct, value.total)}% ({value.total})</span>)}</div> : <p className="muted">Complete practice to see your strengths and areas to review.</p>}</div>
    </>}

    {mode === 'passages' && passage && <>
      <div className="card"><div className="row" style={{ flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        <select value={unitFilter} onChange={(event) => setUnitFilter(event.target.value)}><option value="all">All units</option>{Array.from({ length: 10 }, (_, index) => <option key={index + 1} value={String(index + 1)}>Unit {index + 1}</option>)}</select>
        <select value={difficultyFilter} onChange={(event) => setDifficultyFilter(event.target.value)}><option value="all">All levels</option><option value="B1">B1</option><option value="B1+">B1+</option></select>
        <select value={topicFilter} onChange={(event) => setTopicFilter(event.target.value)}><option value="all">All topics</option>{topics.map((topic) => <option key={topic}>{topic}</option>)}</select>
      </div><div className="unit-chips">{filteredPassages.map((item) => <button key={item.id} className={`unit-chip ${item.id === passage.id ? 'active' : ''}`} onClick={() => resetPassage(item)}>{item.unitLabel || `Unit ${item.unit}`} {completedIds.includes(item.id) ? '✓' : ''}</button>)}</div></div>
      <div className="split-reading">
        <div className="card passage-pane">
          <div className="row" style={{ justifyContent: 'space-between' }}><span className="pill pill-primary">Unit {passage.unit} • {passage.topic}</span><span className="pill">{passage.level}</span></div>
          <p className="muted" style={{ fontSize: '0.8rem' }}>{passage.sourceType === 'textbook' ? 'Textbook passage' : 'Supplemental practice • original study text'}</p>
          <h3>{passage.title}</h3>
          {highlightMode && <p className="pill pill-warning">Select a sentence to highlight it.</p>}
          {passage.paragraphs.map((paragraph) => <p key={paragraph.id} className="passage-para">{sentenceParts(paragraph.text, paragraph.id, userHighlights, activeEvidence).map((part) => <span key={part.key} className={part.evidenceMatch ? 'highlight-evidence' : part.marked ? 'highlight-user' : ''} style={{ cursor: highlightMode ? 'pointer' : 'text' }} onClick={() => toggleHighlight(part.key)}>{part.sentence}</span>)}</p>)}
          {passage.vocabulary?.length > 0 && <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.8rem' }}><h4>Vocabulary from this passage</h4>{passage.vocabulary.map((word) => { const saved = (progress.customVocab || []).some((item) => item.word?.toLowerCase() === word.word.toLowerCase()); return <div key={word.word} style={{ padding: '0.55rem 0', borderTop: '1px solid var(--border)' }}><div className="row" style={{ justifyContent: 'space-between' }}><strong>{word.word}</strong><small>{word.ipa} • {word.pos}</small><button className="btn btn-sm" onClick={() => saveWord(word)} disabled={saved}><Save size={13} /> {saved ? 'Saved' : 'Save word'}</button></div><div>{word.meaningVi}</div><small className="muted">Example: {word.example} • Collocations: {(word.collocations || []).join(', ')}</small></div>; })}</div>}
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="row" style={{ justifyContent: 'space-between' }}><h3 style={{ margin: 0 }}>Questions ({passageQuestions.length})</h3><span className="pill pill-warning"><Clock size={14} />{formatTime(secondsLeft)}</span></div>
          <div className="row" style={{ flexWrap: 'wrap' }}><button className="btn btn-sm" onClick={startPassageTimer}>{timerRunning ? 'Pause timer' : 'Start timer'}</button><button className={`btn btn-sm ${highlightMode ? 'btn-primary' : ''}`} onClick={() => setHighlightMode((value) => !value)}><Highlighter size={14} /> Highlight</button></div>
          <div className="unit-chips">{passageQuestions.map((question, index) => <button key={question.id} className="unit-chip" onClick={() => document.getElementById(`reading-question-${question.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>{index + 1}{answers[question.id] !== undefined ? ' ✓' : ''}</button>)}</div>
          {passageQuestions.map((question, index) => <QuestionCard key={question.id} question={question} index={index} selected={answers[question.id]} onSelect={(value) => setAnswers((previous) => ({ ...previous, [question.id]: value }))} submitted={submitted} onEvidence={setActiveEvidence} active={!submitted && activeReadingId === question.id} keys={keys} onActivate={() => setActiveQuestionId(question.id)} />)}
          {!submitted ? <button className="btn btn-primary" onClick={submitPassage}>Submit answers</button> : <div className="card"><h3>Result: {passageScore}/{passageQuestions.length} ({accuracy(passageScore, passageQuestions.length)}%)</h3><p>Time spent: {formatTime(startedAt ? Math.max(0, Math.round((Date.now() - startedAt) / 1000)) : 0)}</p><button className="btn" onClick={() => resetPassage(passage)}><RotateCcw size={14} /> Try again</button></div>}
        </div>
      </div>
    </>}

    {mode === 'skills' && <div className="card"><h3>Practice by question type</h3><p className="muted">Original supplemental exercises increase from easy to hard and use the passages above as evidence.</p><div className="row" style={{ flexWrap: 'wrap' }}>{SKILL_TYPES.map((type) => <button key={type} className={`btn btn-sm ${skillType === type ? 'btn-primary' : ''}`} onClick={() => { setSkillType(type); startSkillPractice(); }}>{type}</button>)}</div><div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>{skillQuestions.map((question, index) => <QuestionCard key={question.id} question={question} index={index} selected={skillAnswers[question.id]} onSelect={(value) => setSkillAnswers((previous) => ({ ...previous, [question.id]: value }))} submitted={skillSubmitted} active={!skillSubmitted && activeReadingId === question.id} keys={keys} onActivate={() => setActiveQuestionId(question.id)} onEvidence={(evidence) => { const item = passages.find((p) => p.id === question.passageId); if (item) { resetPassage(item); setActiveEvidence(evidence); setMode('passages'); } }} />)}</div>{!skillSubmitted ? <button className="btn btn-primary" style={{ marginTop: '0.8rem' }} onClick={submitSkills}>Check answers</button> : <div className="row" style={{ marginTop: '0.8rem' }}><span className="pill pill-success">Score {skillQuestions.filter((q) => skillAnswers[q.id] === q.correctIndex).length}/{skillQuestions.length}</span><button className="btn btn-sm" onClick={recordSkillResult}>Save result</button><button className="btn btn-sm" onClick={startSkillPractice}>Try again</button></div>}</div>}

    {mode === 'timed' && <div className="card"><h3>Timed Reading Test</h3><p className="muted">Standard: 2 passages / 18 minutes. Marathon: 3 passages / 27 minutes. Each test uses available passages; all are labeled as supplemental practice or textbook material.</p>{!timedStarted && !timedSubmitted && <div className="row"><select value={timedCount} onChange={(event) => setTimedCount(Number(event.target.value))}><option value={2}>Standard — 2 passages, 18 minutes</option><option value={3} disabled={passages.length < 3}>Marathon — 3 passages, 27 minutes</option></select><button className="btn btn-primary" onClick={startTimedTest}>Start timed test</button></div>}{timedStarted && <div><div className="pill pill-warning"><Clock size={14} /> {formatTime(timedSeconds)} remaining</div>{timedPassages.map((item) => <div key={item.id} style={{ marginTop: '1rem' }}><h4>{item.title} <small className="muted">{item.sourceType === 'textbook' ? 'Textbook' : 'Supplemental practice'}</small></h4><p>{item.paragraphs.map((part) => part.text).join(' ')}</p>{item.questions.map((question, index) => <QuestionCard key={question.id} question={{ ...question, passageTitle: item.title }} index={index} selected={timedAnswers[question.id]} onSelect={(value) => setTimedAnswers((previous) => ({ ...previous, [question.id]: value }))} submitted={false} active={activeReadingId === question.id} keys={keys} onActivate={() => setActiveQuestionId(question.id)} onEvidence={setActiveEvidence} />)}</div>)}<button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={submitTimedTest}>Submit timed test</button></div>}{timedSubmitted && <div><h3>Result: {allTimedQuestions.filter((q) => timedAnswers[q.id] === q.correctIndex).length}/{allTimedQuestions.length} ({accuracy(allTimedQuestions.filter((q) => timedAnswers[q.id] === q.correctIndex).length, allTimedQuestions.length)}%)</h3><p>Time used: {formatTime((timedCount === 2 ? 18 * 60 : 27 * 60) - timedSeconds)}</p>{timedPassages.map((item) => <div key={item.id}><h4>{item.title}</h4><EvidencePassage passage={item} evidence={activeEvidence} />{item.questions.map((question, index) => <QuestionCard key={question.id} question={question} index={index} selected={timedAnswers[question.id]} onSelect={() => {}} submitted onEvidence={setActiveEvidence} />)}</div>)}<button className="btn" onClick={() => { setTimedSubmitted(false); setTimedStarted(false); }}>New test</button></div>}</div>}

    {mode === 'manage' && <div className="card"><h3>Reading Content Library</h3><p className="muted">Add or edit passages and questions as JSON. Imported and newly written materials are marked supplemental by default; mark a passage “textbook” only when you have verified its source.</p><div className="row" style={{ flexWrap: 'wrap', marginBottom: '0.75rem' }}><select value={editingPassageId} onChange={(event) => { const item = passages.find((passageItem) => passageItem.id === event.target.value); if (item) editPassage(item); else { setEditingPassageId(''); setManagerText(''); } }}><option value="">Choose a passage to edit…</option>{passages.map((item) => <option value={item.id} key={item.id}>{item.title}</option>)}</select><button className="btn btn-sm" onClick={() => editPassage(null)}>New passage</button><button className="btn btn-sm" onClick={exportPassages}><Download size={14} /> Export custom materials</button><label className="btn btn-sm"><FileUp size={14} /> Import JSON<input type="file" accept="application/json,.json" hidden onChange={(event) => { const file = event.target.files?.[0]; if (file) { const reader = new FileReader(); reader.onload = () => setManagerText(String(reader.result)); reader.readAsText(file); } }} /></label></div><textarea className="essay-textarea" style={{ minHeight: 280 }} value={managerText} onChange={(event) => setManagerText(event.target.value)} placeholder="Paste passage JSON here, or start a new passage."/><div className="row" style={{ marginTop: '0.7rem' }}><button className="btn btn-primary" onClick={importPassages}>Save / import passage JSON</button>{(progress.customReadingPassages || []).some((item) => item.id === editingPassageId) && <button className="btn btn-danger-outline" onClick={() => { removeCustomPassage(editingPassageId); setEditingPassageId(''); setManagerText(''); }}>Delete custom passage</button>}</div>{managerNotice && <p role="status" className="muted">{managerNotice}</p>}<h4>Materials by source</h4>{passages.map((item) => <div key={item.id} className="row" style={{ justifyContent: 'space-between', borderTop: '1px solid var(--border)', padding: '0.5rem 0' }}><span>{item.title} <small className="muted">Unit {item.unit} • {item.level}</small></span><div className="row"><span className="pill">{item.sourceType === 'textbook' ? 'Textbook' : 'Supplemental practice'}</span><button className="btn btn-sm" onClick={() => editPassage(item)}>Edit</button></div></div>)}</div>}
    {(mode === 'passages' || mode === 'skills' || mode === 'timed') && (
      <QuizShortcutGuide
        keys={keys}
        onChangeKey={updateKey}
        onResetKeys={resetKeys}
        navKeys={navKeys}
        onChangeNavKey={updateNavKey}
        storageKey="connectivity3_reading_guide_hidden"
        extraNotes={[
          'Đọc hiểu: câu đang chọn có viền sáng; bấm phím đáp án để chọn, hệ thống tự chuyển sang câu chưa trả lời tiếp theo.',
          'Dùng phím câu trước / câu sau để nhảy giữa các câu trong bài đang làm.'
        ]}
      />
    )}
  </div>;
}
