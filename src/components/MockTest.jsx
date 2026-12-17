import React, { useEffect, useMemo, useState } from 'react';
import { Award, Check, Clock, Copy, Play, RotateCcw, Trophy, Flag, Download, Upload, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { GRAMMAR_QUESTIONS } from '../data/grammar';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { READING_PASSAGES } from '../data/reading';
import { MOCK_VOCAB_CONTEXTS, MOCK_VOCAB_DISTRACTORS } from '../data/mockVocabularyContexts';
import { useQuizKeys, matchOptionKey, matchNavKey } from '../utils/quizKeys';
import QuizShortcutGuide from './QuizShortcutGuide';

const GENERIC_VOCAB_CONTEXT = /in unit\s+\d+|key term related to|understanding what is|people often .+ as part of|people choose to .+ when dealing with|these .+ are especially relevant|many people choose to|before making big changes|many students .+ topics related to/i;

function shuffleWith(list, rand = Math.random) {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

// Repeated shuffles of the same seed always produce the same paper, so every
// student sitting "Final Paper 3" gets exactly the same questions.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildEnglishVocabCloze(item, allVocab, rand = Math.random) {
  const escaped = item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\b${escaped}\\b`, 'i');
  if (!regex.test(item.example)) return null;

  const blanked = item.example.replace(regex, '________');
  const matches = (v) => v.id !== item.id && v.word !== item.word;
  const sameUnitAndPos = allVocab.filter((v) => matches(v) && v.unit === item.unit && v.pos === item.pos);
  const sameUnit = allVocab.filter((v) => matches(v) && v.unit === item.unit);
  const samePos = allVocab.filter((v) => matches(v) && v.pos === item.pos);
  const categoryPool = allVocab.filter((v) => matches(v) && (v.category || 'vocab') === (item.category || 'vocab'));
  const fallbackPool = allVocab.filter(matches);
  const source = sameUnitAndPos.length >= 3 ? sameUnitAndPos : samePos.length >= 3 ? samePos : sameUnit.length >= 3 ? sameUnit : categoryPool.length >= 3 ? categoryPool : fallbackPool;
  const handPickedDistractors = MOCK_VOCAB_DISTRACTORS[item.word.toLowerCase()];
  const distractors = handPickedDistractors || shuffleWith(source, rand).slice(0, 3).map((d) => d.word);
  const options = shuffleWith([item.word, ...distractors], rand);

  return {
    id: `mv-${item.id}`,
    part: 'Part 1: Vocabulary in Context',
    badge: `Unit ${item.unit}`,
    question: `Choose the best word or phrase to complete the sentence:\n"${blanked}"`,
    options,
    correctIndex: options.indexOf(item.word),
    explanation: `Correct word: "${item.word}" (${item.pos}) — ${item.meaningVi}.`
  };
}

function shuffleQuestionOptions(question, rand = Math.random) {
  if (question.type === 'error' || !Array.isArray(question.options) || question.options.length < 2) return question;
  const shuffled = shuffleWith(question.options.map((text, index) => ({ text, correct: index === question.correctIndex })), rand);
  return { ...question, options: shuffled.map((item) => item.text), correctIndex: shuffled.findIndex((item) => item.correct) };
}

function chooseReadingPassages(passages, count, minQuestions, maxQuestions, rand = Math.random) {
  const candidates = [];
  const randomized = shuffleWith(passages, rand);
  const visit = (startIndex, chosen) => {
    if (chosen.length === count) {
      const questionCount = chosen.reduce((sum, passage) => sum + passage.questions.length, 0);
      if (questionCount >= minQuestions && questionCount <= maxQuestions) candidates.push(chosen);
      return;
    }
    for (let i = startIndex; i <= randomized.length - (count - chosen.length); i += 1) {
      visit(i + 1, [...chosen, randomized[i]]);
    }
  };
  visit(0, []);
  return candidates.length ? candidates[Math.floor(rand() * candidates.length)] : randomized.slice(0, count);
}

// Two random presets + eight fixed final papers. Fixed papers use a seed, so
// "Final Paper 3" is always the same test on every device and every attempt.
export const EXAM_PRESETS = [
  {
    id: 'standard',
    label: 'Standard Final Exam',
    tag: 'Random',
    minutes: 35,
    vocabCount: 12,
    grammarCount: 15,
    readingCount: 2,
    minReadingQuestions: 7,
    maxReadingQuestions: 8,
    description: 'Randomly mixed every time · 12 Vocabulary + 15 Grammar / Error ID + 2 passages'
  },
  {
    id: 'marathon',
    label: 'Full Marathon Exam',
    tag: 'Random',
    minutes: 45,
    vocabCount: 15,
    grammarCount: 20,
    readingCount: 3,
    minReadingQuestions: 10,
    maxReadingQuestions: 11,
    description: 'Randomly mixed every time · 15 Vocabulary + 20 Grammar / Error ID + 3 passages'
  },
  {
    id: 'paper1',
    label: 'Final Paper 1 · Mixed Skills A',
    tag: 'Fixed paper',
    minutes: 40,
    vocabCount: 15,
    grammarCount: 18,
    readingCount: 2,
    minReadingQuestions: 7,
    maxReadingQuestions: 8,
    seed: 5101,
    description: '15 Vocabulary + 18 Grammar / Error ID + 2 passages · 40 minutes'
  },
  {
    id: 'paper2',
    label: 'Final Paper 2 · Mixed Skills B',
    tag: 'Fixed paper',
    minutes: 42,
    vocabCount: 15,
    grammarCount: 20,
    readingCount: 2,
    minReadingQuestions: 7,
    maxReadingQuestions: 8,
    seed: 5102,
    description: '15 Vocabulary + 20 Grammar / Error ID + 2 passages · 42 minutes'
  },
  {
    id: 'paper3',
    label: 'Final Paper 3 · Full-length',
    tag: 'Fixed paper',
    minutes: 45,
    vocabCount: 15,
    grammarCount: 22,
    readingCount: 3,
    minReadingQuestions: 10,
    maxReadingQuestions: 11,
    seed: 5103,
    description: '15 Vocabulary + 22 Grammar / Error ID + 3 passages · 45 minutes'
  },
  {
    id: 'paper4',
    label: 'Final Paper 4 · Units 1–5',
    tag: 'Fixed paper',
    minutes: 40,
    vocabCount: 15,
    grammarCount: 22,
    readingCount: 2,
    minReadingQuestions: 7,
    maxReadingQuestions: 8,
    seed: 5104,
    unitIds: [1, 2, 3, 4, 5],
    description: 'Mid-course check · vocabulary and grammar from Units 1–5 + 2 passages · 40 minutes'
  },
  {
    id: 'paper5',
    label: 'Final Paper 5 · Units 6–10',
    tag: 'Fixed paper',
    minutes: 40,
    vocabCount: 15,
    grammarCount: 22,
    readingCount: 2,
    minReadingQuestions: 7,
    maxReadingQuestions: 8,
    seed: 5105,
    unitIds: [6, 7, 8, 9, 10],
    description: 'Second-half check · vocabulary and grammar from Units 6–10 + 2 passages · 40 minutes'
  },
  {
    id: 'paper6',
    label: 'Final Paper 6 · Vocabulary & Collocations',
    tag: 'Fixed paper',
    minutes: 35,
    vocabCount: 30,
    grammarCount: 8,
    readingCount: 1,
    minReadingQuestions: 3,
    maxReadingQuestions: 4,
    seed: 5106,
    description: '30 Vocabulary in Context + 8 Grammar + 1 passage · 35 minutes'
  },
  {
    id: 'paper7',
    label: 'Final Paper 7 · Grammar & Error ID',
    tag: 'Fixed paper',
    minutes: 40,
    vocabCount: 10,
    grammarCount: 30,
    readingCount: 1,
    minReadingQuestions: 3,
    maxReadingQuestions: 4,
    seed: 5107,
    description: '10 Vocabulary + 30 Grammar / Error ID + 1 passage · 40 minutes'
  },
  {
    id: 'paper8',
    label: 'Final Paper 8 · Reading Intensive',
    tag: 'Fixed paper',
    minutes: 45,
    vocabCount: 10,
    grammarCount: 12,
    readingCount: 4,
    minReadingQuestions: 12,
    maxReadingQuestions: 20,
    seed: 5108,
    description: '10 Vocabulary + 12 Grammar + 4 reading passages · 45 minutes'
  }
];

export function getExamPreset(presetId) {
  return EXAM_PRESETS.find((item) => item.id === presetId) || EXAM_PRESETS[0];
}

function buildExamSet(vocabList = VOCABULARY_ITEMS, presetId = 'standard', customQuestions = []) {
  const config = getExamPreset(presetId);
  const rand = config.seed ? mulberry32(config.seed) : Math.random;
  const shuffle = (list) => shuffleWith(list, rand);
  const inScope = (item) => !config.unitIds || config.unitIds.includes(Number(item.unit));
  const scopedVocab = vocabList.filter(inScope);

  // Build 100% English Vocabulary-in-Context questions
  const contextualVocab = scopedVocab.map((item) => ({
    ...item,
    example: MOCK_VOCAB_CONTEXTS[item.word.toLowerCase()] || item.example
  }));
  const generatedVocab = shuffle(contextualVocab)
    .map((item) => buildEnglishVocabCloze(item, scopedVocab, rand))
    .filter((question) => question && !GENERIC_VOCAB_CONTEXT.test(question.question));
  const customVocab = customQuestions.filter((q) => q.category === 'vocabulary').map((q) => ({
    ...q, part: 'Part 1: Vocabulary in Context', badge: `Unit ${q.unit}`, type: 'mcq'
  }));
  const eligibleVocab = shuffle([...generatedVocab, ...customVocab])
    .slice(0, config.vocabCount)
    .map((question) => shuffleQuestionOptions(question, rand));

  const scopedGrammar = GRAMMAR_QUESTIONS.filter(inScope);
  const grammarQuestions = shuffle([...scopedGrammar, ...customQuestions.filter((q) => q.category === 'grammar')])
    .slice(0, config.grammarCount)
    .map((q) => shuffleQuestionOptions({
      ...q,
      part: 'Part 2: Grammar & Error Identification',
      badge: `Unit ${q.unit} • ${q.type === 'error' ? 'Error ID' : 'Grammar'}`
    }, rand));

  const selectedPassages = chooseReadingPassages(
    READING_PASSAGES.filter(inScope),
    config.readingCount,
    config.minReadingQuestions,
    config.maxReadingQuestions,
    rand
  );
  const readingQuestions = selectedPassages.flatMap((passage, pIdx) =>
    passage.questions.map((q) => shuffleQuestionOptions({
      ...q,
      part: `Part 3: Reading Comprehension — Passage ${pIdx + 1}`,
      badge: `Passage ${pIdx + 1}`,
      passageId: passage.id
    }, rand))
  );

  return {
    preset: config.id,
    minutes: config.minutes,
    vocabQuestions: eligibleVocab,
    grammarQuestions,
    passages: selectedPassages,
    readingQuestions,
    allQuestions: [...eligibleVocab, ...grammarQuestions, ...readingQuestions]
  };
}

const ACTIVE_EXAM_KEY = 'connectivity3_mock_active_v1';
const QUESTION_BANK_KEY = 'connectivity3_mock_custom_questions_v1';

function getErrorSentenceParts(question) {
  const sentence = question.question.match(/"([^"]+)"/)?.[1];
  if (!sentence) return null;
  const parts = [];
  let cursor = 0;
  for (let index = 0; index < question.options.length; index += 1) {
    const option = question.options[index];
    const start = sentence.indexOf(option, cursor);
    if (start < 0) return null;
    if (start > cursor) parts.push({ text: sentence.slice(cursor, start) });
    parts.push({ text: option, index });
    cursor = start + option.length;
  }
  if (cursor < sentence.length) parts.push({ text: sentence.slice(cursor) });
  return parts;
}

export default function MockTest({ progress, allVocab = VOCABULARY_ITEMS, onSaveMockResult }) {
  const [preset, setPreset] = useState('standard');
  const [started, setStarted] = useState(false);
  const [exam, setExam] = useState(() => buildExamSet(allVocab, 'standard'));
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(35 * 60);
  const [deadline, setDeadline] = useState(0);
  const [copiedResult, setCopiedResult] = useState(false);
  const [showViNotes, setShowViNotes] = useState(false);
  const [markedForReview, setMarkedForReview] = useState({});
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [showQuestionBank, setShowQuestionBank] = useState(false);
  const [customQuestions, setCustomQuestions] = useState(() => {
    try { return JSON.parse(localStorage.getItem(QUESTION_BANK_KEY) || '[]'); } catch { return []; }
  });
  const [questionDraft, setQuestionDraft] = useState({ unit: '1', question: '', options: ['', '', '', ''], correctIndex: 0, explanation: '' });
  const [bankMessage, setBankMessage] = useState('');
  const { keys, updateKey, resetKeys, navKeys, updateNavKey } = useQuizKeys();

  useEffect(() => {
    if (!started || submitted) return;
    const remaining = deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : secondsLeft;
    if (remaining <= 0) {
      setSecondsLeft(0);
      handleFinish(true);
      return;
    }
    const id = setTimeout(() => setSecondsLeft(deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : (s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [started, submitted, secondsLeft, deadline]);

  useEffect(() => {
    try {
      localStorage.setItem(QUESTION_BANK_KEY, JSON.stringify(customQuestions));
    } catch { /* local storage can be unavailable or full */ }
  }, [customQuestions]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(ACTIVE_EXAM_KEY) || 'null');
      if (saved?.started && saved?.exam?.allQuestions?.length && saved?.secondsLeft > 0) {
        setPreset(saved.preset || 'standard');
        setExam(saved.exam);
        setAnswers(saved.answers || {});
        setMarkedForReview(saved.markedForReview || {});
        const restoredDeadline = saved.deadline || (Date.now() + saved.secondsLeft * 1000);
        setDeadline(restoredDeadline);
        setSecondsLeft(Math.max(0, Math.ceil((restoredDeadline - Date.now()) / 1000)));
        setStarted(true);
      }
    } catch { /* ignore malformed saved attempt */ }
  }, []);

  useEffect(() => {
    try {
      if (started && !submitted) {
        localStorage.setItem(ACTIVE_EXAM_KEY, JSON.stringify({ started, preset, exam, answers, markedForReview, secondsLeft, deadline }));
      } else if (submitted) {
        localStorage.removeItem(ACTIVE_EXAM_KEY);
      }
    } catch { /* the exam remains usable when storage is unavailable */ }
  }, [started, submitted, preset, exam, answers, markedForReview, secondsLeft, deadline]);

  const totalQuestions = exam.allQuestions.length;
  const answeredCount = exam.allQuestions.filter((q) => answers[q.id] !== undefined).length;

  const goToQuestion = (index) => {
    const bounded = Math.max(0, Math.min(totalQuestions - 1, index));
    setActiveQuestionIndex(bounded);
    document.getElementById(`mock-question-${exam.allQuestions[bounded]?.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  useEffect(() => {
    if (!started || submitted) return undefined;
    const handleKeyDown = (event) => {
      const nav = matchNavKey(event, navKeys);
      if (nav) {
        event.preventDefault();
        goToQuestion(activeQuestionIndex + (nav === 'next' ? 1 : -1));
        return;
      }
      const optionIndex = matchOptionKey(event, keys);
      if (optionIndex < 0) return;
      const q = exam.allQuestions[activeQuestionIndex];
      if (!q || answers[q.id] !== undefined) return;
      if (!Array.isArray(q.options) || optionIndex >= q.options.length) return;
      event.preventDefault();
      const nextAnswers = { ...answers, [q.id]: optionIndex };
      setAnswers(nextAnswers);
      const list = exam.allQuestions;
      for (let i = activeQuestionIndex + 1; i < list.length; i += 1) {
        if (nextAnswers[list[i].id] === undefined) {
          goToQuestion(i);
          break;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const score = useMemo(() => {
    return exam.allQuestions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
  }, [exam, answers]);

  const handleStart = (chosenPreset = preset) => {
    const nextExam = buildExamSet(allVocab, chosenPreset, customQuestions);
    setPreset(chosenPreset);
    setExam(nextExam);
    setAnswers({});
    setSubmitted(false);
    setShowViNotes(false);
    setMarkedForReview({});
    setSecondsLeft(nextExam.minutes * 60);
    setDeadline(Date.now() + nextExam.minutes * 60 * 1000);
    setStarted(true);
  };

  const handleFinish = (timedOut = false) => {
    if (submitted) return;
    if (!timedOut && !window.confirm('Submit your exam now? You cannot change your answers after submission.')) return;
    const elapsedSeconds = Math.max(0, exam.minutes * 60 - secondsLeft);
    setSubmitted(true);
    setShowViNotes(true);
    onSaveMockResult({
      id: Date.now(),
      name: progress.studentName,
      score,
      total: totalQuestions,
      preset,
      durationSec: elapsedSeconds,
      unanswered: totalQuestions - answeredCount,
      date: new Date().toLocaleString('vi-VN')
    });
  };

  const saveQuestionDraft = () => {
    const options = questionDraft.options.map((value) => value.trim());
    if (!questionDraft.question.trim() || options.some((value) => !value)) {
      setBankMessage('Add a question and all four answer choices before saving.');
      return;
    }
    const next = {
      ...questionDraft,
      id: questionDraft.id || `custom-${Date.now()}`,
      unit: Number(questionDraft.unit),
      category: questionDraft.category || 'grammar',
      question: questionDraft.question.trim(),
      options,
      correctIndex: Number(questionDraft.correctIndex),
      explanation: questionDraft.explanation.trim(),
      source: 'Supplemental practice'
    };
    setCustomQuestions((prev) => questionDraft.id ? prev.map((q) => q.id === questionDraft.id ? next : q) : [...prev, next]);
    setQuestionDraft({ unit: '1', category: 'grammar', question: '', options: ['', '', '', ''], correctIndex: 0, explanation: '' });
    setBankMessage('Question saved on this device.');
  };

  const importQuestionBank = async (file) => {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const rows = Array.isArray(parsed) ? parsed : parsed.questions;
      if (!Array.isArray(rows)) throw new Error('Expected a JSON array or an object with a questions array.');
      const valid = rows.filter((q) => q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length === 4 && Number.isInteger(Number(q.correctIndex)) && Number(q.correctIndex) >= 0 && Number(q.correctIndex) < 4)
        .map((q, i) => ({ ...q, id: q.id || `import-${Date.now()}-${i}`, category: q.category === 'vocabulary' ? 'vocabulary' : 'grammar', unit: Number(q.unit) || 1, source: q.source || 'Supplemental practice' }));
      setCustomQuestions((prev) => {
        const usedIds = new Set(prev.map((q) => q.id));
        const unique = valid.map((q, index) => {
          let id = q.id;
          if (usedIds.has(id)) id = `import-${Date.now()}-${index}`;
          usedIds.add(id);
          return { ...q, id };
        });
        return [...prev, ...unique];
      });
      setBankMessage(`Imported ${valid.length} valid question(s).`);
    } catch (error) {
      setBankMessage(`Import failed: ${error.message}`);
    }
  };

  const exportQuestionBank = () => {
    const blob = new Blob([JSON.stringify({ title: 'Connectivity Level 3 Supplemental Practice', questions: customQuestions }, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'connectivity-3-question-bank.json';
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const copyShareScore = async () => {
    const pct = Math.round((score / totalQuestions) * 100);
    const text = `[Connectivity 3 Final Mock] ${progress.studentName}: ${score}/${totalQuestions} (${pct}%)`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedResult(true);
      setTimeout(() => setCopiedResult(false), 2000);
    } catch {
      window.prompt('Copy your score to share:', text);
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  if (!started) {
    return (
      <div className="grid-2">
        <div className="card">
          <span className="pill pill-primary" style={{ marginBottom: '0.6rem' }}>
            100% English Exam Simulation
          </span>
          <h2>Final Mock Test — Connectivity Level 3</h2>
          <p className="muted" style={{ fontSize: '0.9rem' }}>
            Đề thi thử hoàn toàn bằng <strong>tiếng Anh 100%</strong> (từ đề bài, câu hỏi ngữ pháp đến bài đọc)
            để mô phỏng sát kỳ thi thật:
          </p>

          <p className="muted" style={{ fontSize: '0.8rem' }}>Supplemental practice only; this is not an official Pearson exam.</p>
          <p className="muted" style={{ fontSize: '0.82rem', margin: '0.4rem 0 0' }}>
            2 đề ngẫu nhiên (mỗi lần một khác) + <strong>8 đề thi cố định</strong>: mọi người làm cùng một đề sẽ thấy đúng cùng một bộ câu hỏi.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', margin: '0.85rem 0 1rem', maxHeight: '23rem', overflowY: 'auto', paddingRight: '0.3rem' }}>
            {EXAM_PRESETS.map((item) => {
              const active = preset === item.id;
              return (
                <label
                  key={item.id}
                  style={{
                    border: `2px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: '10px',
                    padding: '0.6rem 0.75rem',
                    cursor: 'pointer',
                    background: active ? 'var(--primary-soft)' : 'var(--surface)'
                  }}
                >
                  <input
                    type="radio"
                    name="preset"
                    checked={active}
                    onChange={() => setPreset(item.id)}
                    style={{ marginRight: '0.5rem' }}
                  />
                  <strong>{item.label}</strong>
                  <span className="pill" style={{ marginLeft: '0.45rem', fontSize: '0.68rem' }}>{item.tag}</span>
                  <div className="muted" style={{ fontSize: '0.8rem', marginLeft: '1.35rem' }}>
                    {item.description}
                  </div>
                </label>
              );
            })}
          </div>

          <button className="btn btn-primary" onClick={() => handleStart(preset)}>
            <Play size={16} /> Start {getExamPreset(preset).minutes}-minute exam
          </button>
          <div style={{ marginTop: '1rem' }}>
            <button className="btn btn-sm" onClick={() => setShowQuestionBank((value) => !value)}>
              {showQuestionBank ? 'Close question bank' : `Manage supplemental question bank (${customQuestions.length})`}
            </button>
            {showQuestionBank && <div style={{ marginTop: '0.85rem', padding: '0.85rem', border: '1px solid var(--border)', borderRadius: 12 }}>
              <strong>Supplemental questions · saved on this device</strong>
              <p className="muted" style={{ fontSize: '0.8rem' }}>Practice questions added here are not official textbook or exam questions.</p>
              <div className="row" style={{ marginBottom: '0.65rem' }}>
                <label className="btn btn-sm"><Upload size={14} /> Import JSON<input type="file" accept="application/json,.json" hidden onChange={(e) => importQuestionBank(e.target.files?.[0])} /></label>
                <button className="btn btn-sm" onClick={exportQuestionBank}><Download size={14} /> Export JSON</button>
              </div>
              <div className="grid-2" style={{ gap: '0.5rem' }}>
                <select className="essay-textarea" style={{ minHeight: 42, padding: '0.45rem' }} value={questionDraft.category || 'grammar'} onChange={(e) => setQuestionDraft((d) => ({ ...d, category: e.target.value }))}>
                  <option value="grammar">Grammar / Error Identification</option><option value="vocabulary">Vocabulary in Context</option>
                </select>
                <select className="essay-textarea" style={{ minHeight: 42, padding: '0.45rem' }} value={questionDraft.unit} onChange={(e) => setQuestionDraft((d) => ({ ...d, unit: e.target.value }))}>{Array.from({ length: 10 }, (_, i) => <option key={i + 1} value={i + 1}>Unit {i + 1}</option>)}</select>
              </div>
              <textarea className="essay-textarea" rows="3" value={questionDraft.question} placeholder="Question and sentence in English" onChange={(e) => setQuestionDraft((d) => ({ ...d, question: e.target.value }))} />
              {questionDraft.options.map((option, index) => <input key={index} className="essay-textarea" style={{ minHeight: 42, marginTop: '0.4rem', padding: '0.5rem' }} value={option} placeholder={`Option ${String.fromCharCode(65 + index)}`} onChange={(e) => setQuestionDraft((d) => ({ ...d, options: d.options.map((value, i) => i === index ? e.target.value : value) }))} />)}
              <select className="essay-textarea" style={{ minHeight: 42, marginTop: '0.45rem', padding: '0.45rem' }} value={questionDraft.correctIndex} onChange={(e) => setQuestionDraft((d) => ({ ...d, correctIndex: Number(e.target.value) }))}>{questionDraft.options.map((_, index) => <option key={index} value={index}>Correct answer: {String.fromCharCode(65 + index)}</option>)}</select>
              <textarea className="essay-textarea" rows="2" style={{ marginTop: '0.45rem' }} value={questionDraft.explanation} placeholder="Explanation (shown after submission)" onChange={(e) => setQuestionDraft((d) => ({ ...d, explanation: e.target.value }))} />
              <button className="btn btn-primary btn-sm" style={{ marginTop: '0.55rem' }} onClick={saveQuestionDraft}><Plus size={14} /> {questionDraft.id ? 'Update question' : 'Add question'}</button>
              {bankMessage && <p className="muted" role="status" style={{ fontSize: '0.82rem' }}>{bankMessage}</p>}
              {customQuestions.map((q) => <div key={q.id} className="row" style={{ justifyContent: 'space-between', borderTop: '1px solid var(--border)', padding: '0.45rem 0', fontSize: '0.8rem' }}>
                <span><b>U{q.unit} · {q.category}</b> {q.question}</span>
                <span className="row"><button className="btn btn-sm" onClick={() => setQuestionDraft({ ...q, unit: String(q.unit) })}>Edit</button><button className="btn btn-sm btn-danger-outline" onClick={() => setCustomQuestions((prev) => prev.filter((item) => item.id !== q.id))}>Delete</button></span>
              </div>)}
            </div>}
          </div>
        </div>

        <div className="card">
          <div className="row" style={{ marginBottom: '0.6rem' }}>
            <Trophy size={18} color="var(--warning)" />
            <h3 style={{ margin: 0 }}>Lịch sử điểm thi thử</h3>
          </div>
          {progress.mockHistory.length === 0 ? (
            <p className="muted" style={{ fontSize: '0.88rem' }}>
              Chưa có lượt thi nào. Hãy chọn một gói đề bên trái để làm thử!
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {progress.mockHistory.slice(0, 8).map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '10px',
                    background: 'var(--surface-alt)',
                    fontSize: '0.86rem'
                  }}
                >
                  <span>
                    <strong>{item.name}</strong> <span className="muted" style={{fontSize: "0.74rem"}}>{getExamPreset(item.preset).label}{item.durationSec != null ? ` · ${Math.floor(item.durationSec / 60)} min` : ""}</span> • <span className="muted">{item.date}</span>
                  </span>
                  <span className="pill pill-success">
                    {item.score}/{item.total} ({Math.round((item.score / item.total) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          )}
          {progress.mockHistory.length > 1 && <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
            <strong style={{ fontSize: '0.85rem' }}>Score history</strong>
            <div style={{ display: 'flex', alignItems: 'end', gap: '0.45rem', height: 100, marginTop: '0.55rem' }}>
              {[...progress.mockHistory].slice(0, 10).reverse().map((item, index) => {
                const pct = item.total ? Math.round(item.score / item.total * 100) : 0;
                return <div key={item.id} title={`${item.date}: ${pct}%`} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'end', height: '100%', gap: 4 }}>
                  <span style={{ fontSize: '0.68rem' }}>{pct}%</span><div style={{ width: '100%', height: `${Math.max(4, pct)}%`, background: 'linear-gradient(180deg, #818cf8, #4f46e5)', borderRadius: '5px 5px 0 0' }} /><span className="muted" style={{ fontSize: '0.65rem' }}>{index + 1}</span>
                </div>;
              })}
            </div>
            <span className="muted" style={{ fontSize: '0.72rem' }}>Attempts shown from oldest to newest.</span>
          </div>}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* 100% English Exam Header */}
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ margin: 0 }}>Connectivity Level 3 — Final Practice Examination</h2>
            <span className="muted" style={{ fontSize: '0.85rem' }}>
              Answered {answeredCount} / {totalQuestions} questions • Choose the best answer (A, B, C, or D) • Keys: {keys.map((k, i) => `${(k || '?').toUpperCase()}=${String.fromCharCode(65 + i)}`).join(' · ')}
            </span>
          </div>
          <div className="row">
            <span className="pill pill-warning">
              <Clock size={14} /> Time Remaining: {mins}:{secs}
            </span>
            {!submitted ? (
                <button className="btn btn-primary" onClick={() => handleFinish(false)}>
                Submit Exam
              </button>
            ) : (
              <>
                <button className="btn btn-sm" onClick={() => setShowViNotes((v) => !v)}>
                  {showViNotes ? 'Hide Explanations' : 'Show Explanations'}
                </button>
                <button className="btn btn-sm" onClick={copyShareScore}>
                  {copiedResult ? <Check size={15} /> : <Copy size={15} />}
                  {copiedResult ? 'Copied!' : 'Share Score'}
                </button>
                <button className="btn btn-primary btn-sm" onClick={() => handleStart(preset)}>
                  <RotateCcw size={15} /> New Exam
                </button>
              </>
            )}
          </div>
        </div>

        {submitted && (
          <div
            style={{
              marginTop: '1rem',
              padding: '0.9rem 1rem',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, var(--success-soft) 0%, var(--primary-soft) 100%)',
              border: '1px solid var(--success)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}
          >
            <Award size={26} color="var(--success)" />
            <div>
              <strong>
                Final Score: {score} / {totalQuestions} (
                {Math.round((score / totalQuestions) * 100)}%)
              </strong>
              <div className="muted" style={{ fontSize: '0.84rem' }}>
                Correct {score} · Incorrect {answeredCount - score} · Unanswered {totalQuestions - answeredCount} · Time used {Math.floor((exam.minutes * 60 - secondsLeft) / 60)}:{String((exam.minutes * 60 - secondsLeft) % 60).padStart(2, '0')}.
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="card" style={{ position: 'sticky', top: 76, zIndex: 20, padding: '0.85rem 1rem' }}>
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.55rem' }}>
          <strong>Question Navigator</strong>
          {!submitted && <span className="muted" style={{ fontSize: '0.82rem' }}>{answeredCount}/{totalQuestions} answered</span>}
        </div>
        <div style={{ height: 7, background: 'var(--surface-alt)', borderRadius: 99, overflow: 'hidden', marginBottom: '0.65rem' }}>
          <div style={{ width: `${Math.round((submitted ? totalQuestions : answeredCount) / totalQuestions * 100)}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.2s' }} />
        </div>
        <div className="row" style={{ gap: '0.35rem', flexWrap: 'wrap' }}>
          {exam.allQuestions.map((q, index) => {
            const answered = answers[q.id] !== undefined;
            return <button key={q.id} className={`btn btn-sm ${activeQuestionIndex === index ? 'btn-primary' : ''}`} title={`${q.part || q.badge || ''}${markedForReview[q.id] ? ' · Marked for review' : ''}`} onClick={() => goToQuestion(index)} style={{ minWidth: 38, padding: '0.3rem 0.55rem', background: activeQuestionIndex === index ? undefined : markedForReview[q.id] ? 'var(--warning-soft)' : answered ? 'var(--success-soft)' : 'var(--surface)', borderColor: markedForReview[q.id] ? 'var(--warning)' : answered ? 'var(--success)' : undefined }}>
              {index + 1}{markedForReview[q.id] ? ' ⚑' : ''}
            </button>;
          })}
        </div>
        {!submitted && <div className="row" style={{ justifyContent: 'space-between', marginTop: '0.65rem' }}>
          <button className="btn btn-sm" disabled={activeQuestionIndex === 0} onClick={() => goToQuestion(activeQuestionIndex - 1)}>Previous</button>
          <button className="btn btn-sm" onClick={() => { const q = exam.allQuestions[activeQuestionIndex]; if (q) setMarkedForReview((prev) => ({ ...prev, [q.id]: !prev[q.id] })); }}>{markedForReview[exam.allQuestions[activeQuestionIndex]?.id] ? 'Unmark for Review' : 'Mark for Review'}</button>
          <button className="btn btn-sm" disabled={activeQuestionIndex >= totalQuestions - 1} onClick={() => goToQuestion(activeQuestionIndex + 1)}>Next</button>
        </div>}
      </div>

      {submitted && <div className="card">
        <h3>Performance by section</h3>
        <div className="grid-3">
          {['Part 1: Vocabulary in Context', 'Part 2: Grammar & Error Identification', 'Part 3: Reading Comprehension'].map((section) => {
            const sectionQuestions = exam.allQuestions.filter((q) => (q.part || '').startsWith(section));
            const correct = sectionQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
            return <div key={section} className="pill" style={{ padding: '0.6rem 0.8rem', justifyContent: 'space-between' }}><span>{section.replace(/^Part \d: /, '')}</span><strong>{correct}/{sectionQuestions.length}</strong></div>;
          })}
        </div>
      </div>}

      {/* Part 1 & Part 2 */}
      {[...exam.vocabQuestions, ...exam.grammarQuestions].map((q, idx) => {
        const chosen = answers[q.id];
        return (
          <div key={q.id} id={`mock-question-${q.id}`} className="card">
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.45rem' }}>
              <span className="pill pill-primary">{q.part}</span>
              <span className="muted" style={{ fontSize: '0.8rem' }}>
                Question {idx + 1} • {q.badge}
              </span>
              {!submitted && <button className="btn btn-sm" onClick={() => setMarkedForReview((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}>{markedForReview[q.id] ? '⚑ Review' : 'Mark'}</button>}
            </div>
            {q.type === 'error' && getErrorSentenceParts(q) ? <>
              <p style={{ fontWeight: 600, margin: '0 0 0.35rem' }}>Identify the incorrect section in this sentence:</p>
              <p style={{ lineHeight: 2, fontSize: '1rem', margin: '0 0 0.7rem' }}>
                {getErrorSentenceParts(q).map((part, partIndex) => part.index === undefined ? <span key={partIndex}>{part.text}</span> : <button key={partIndex} disabled={submitted} onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: part.index }))} style={{ border: 0, borderRadius: 5, padding: '0.1rem 0.2rem', font: 'inherit', cursor: submitted ? 'default' : 'pointer', background: submitted ? part.index === q.correctIndex ? 'var(--success-soft)' : part.index === chosen ? 'var(--danger-soft)' : 'transparent' : chosen === part.index ? 'var(--primary-soft)' : 'var(--warning-soft)' }}><sup style={{ fontWeight: 800 }}>{String.fromCharCode(65 + part.index)}</sup> {part.text}</button>)}
              </p>
            </> : <p style={{ fontWeight: 600, margin: '0 0 0.7rem', whiteSpace: 'pre-line' }}>{q.question}</p>}
            {q.type !== 'error' && <div className="grid-2" style={{ gap: '0.55rem' }}>
              {q.options.map((opt, optIdx) => {
                let cls = 'option-btn';
                if (submitted) {
                  if (optIdx === q.correctIndex) cls += ' correct';
                  else if (optIdx === chosen) cls += ' wrong';
                }
                return (
                  <button
                    key={optIdx}
                    className={cls}
                    disabled={submitted}
                    style={{
                      borderColor: !submitted && chosen === optIdx ? 'var(--primary)' : undefined,
                      background: !submitted && chosen === optIdx ? 'var(--primary-soft)' : undefined
                    }}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                  >
                    <strong>{String.fromCharCode(65 + optIdx)}.</strong>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>}
            {submitted && (
              <p style={{ marginTop: '0.65rem', marginBottom: 0, fontSize: '0.85rem', color: 'var(--text)' }}>
                <strong>Your answer:</strong> {chosen === undefined ? 'Unanswered' : `${String.fromCharCode(65 + chosen)}. ${q.options[chosen]}`} · <strong>Answer Key:</strong> {String.fromCharCode(65 + q.correctIndex)}.{' '}
                {q.options[q.correctIndex]}
                {showViNotes ? ` — ${q.explanation || 'No explanation supplied.'} (Unit ${q.unit || '—'}; ${q.type === 'error' ? 'Error identification' : q.category || 'Practice'})` : ''}
              </p>
            )}
          </div>
        );
      })}

      {/* Part 3: Reading Passages & Questions */}
      {exam.passages.map((passage, pIdx) => {
        const pQuestions = exam.readingQuestions.filter((rq) => rq.passageId === passage.id);
        const baseNum = exam.vocabQuestions.length + exam.grammarQuestions.length;
        const offset = exam.passages
          .slice(0, pIdx)
          .reduce((acc, p) => acc + p.questions.length, 0);

        return (
          <div key={passage.id} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card" style={{ background: 'var(--surface-alt)' }}>
              <span className="pill pill-warning" style={{ marginBottom: '0.5rem' }}>
                Part 3: Reading Comprehension — Passage {pIdx + 1}
              </span>
              <h3 style={{ marginBottom: '0.6rem' }}>{passage.title}</h3>
              {passage.paragraphs.map((p) => (
                <p key={p.id} style={{ fontSize: '0.95rem', lineHeight: 1.72 }}>
                  {p.text}
                </p>
              ))}
            </div>

            {pQuestions.map((q, qIdx) => {
              const chosen = answers[q.id];
              const qNumber = baseNum + offset + qIdx + 1;
              return (
                <div key={q.id} id={`mock-question-${q.id}`} className="card" style={!submitted && activeQuestionIndex === qNumber - 1 ? { borderColor: 'var(--primary)', boxShadow: '0 0 0 2px var(--primary-soft)' } : undefined}>
                  <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                    <span className="pill">{q.part}</span>
                    <span className="muted" style={{ fontSize: '0.8rem' }}>
                      Question {qNumber}
                    </span>
                    {!submitted && <button className="btn btn-sm" onClick={() => setMarkedForReview((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}>{markedForReview[q.id] ? '⚑ Review' : 'Mark'}</button>}
                  </div>
                  <p style={{ fontWeight: 600, margin: '0 0 0.7rem' }}>{q.question}</p>
                  <div className="grid-2" style={{ gap: '0.55rem' }}>
                    {q.options.map((opt, optIdx) => {
                      let cls = 'option-btn';
                      if (submitted) {
                        if (optIdx === q.correctIndex) cls += ' correct';
                        else if (optIdx === chosen) cls += ' wrong';
                      }
                      return (
                        <button
                          key={optIdx}
                          className={cls}
                          disabled={submitted}
                          style={{
                            borderColor: !submitted && chosen === optIdx ? 'var(--primary)' : undefined,
                            background: !submitted && chosen === optIdx ? 'var(--primary-soft)' : undefined
                          }}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        >
                          <strong>{String.fromCharCode(65 + optIdx)}.</strong>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p style={{ marginTop: '0.65rem', marginBottom: 0, fontSize: '0.85rem', color: 'var(--text)' }}>
                      <strong>Your answer:</strong> {chosen === undefined ? 'Unanswered' : `${String.fromCharCode(65 + chosen)}. ${q.options[chosen]}`} · <strong>Answer Key:</strong> {String.fromCharCode(65 + q.correctIndex)}.{' '}
                      {q.options[q.correctIndex]}
                      {showViNotes ? ` — ${q.explanation || 'No explanation supplied.'}` : ''}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        );
      })}

      <QuizShortcutGuide
        keys={keys}
        onChangeKey={updateKey}
        onResetKeys={resetKeys}
        navKeys={navKeys}
        onChangeNavKey={updateNavKey}
        storageKey="connectivity3_mock_guide_hidden"
        extraNotes={[
          'Trong đề thi thử tất cả câu đều là trắc nghiệm: chọn đáp án và tự chuyển sang câu chưa làm tiếp theo.',
          'Nhấn phím câu trước / câu sau hoặc dùng nút Previous / Next để di chuyển giữa các câu.'
        ]}
      />
    </div>
  );
}
