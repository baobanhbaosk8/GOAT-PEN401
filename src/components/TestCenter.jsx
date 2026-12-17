import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  RotateCcw,
  Target,
  Trophy
} from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammarCurriculum';
import { pickBalancedQuestions, gradeAnswer } from '../utils/grammarEngine';
import { useQuizKeys, matchOptionKey, matchNavKey, formatKeyLabel } from '../utils/quizKeys';
import QuizShortcutGuide from './QuizShortcutGuide';

const isChoiceQuestion = (q) => q.type === 'mcq' || q.type === 'completion' || q.type === 'error';
const isTypedQuestion = (q) => q.type === 'fill' || q.type === 'transform';

const TEST_CONFIGS = [
  {
    id: 'unit',
    kind: 'unit',
    title: 'Unit Test',
    description: '20 câu trộn từ các chủ đề của một Unit • 20 phút • chấm tự động',
    minutes: 20,
    count: 20,
    unitMode: true
  },
  {
    id: 'progress1',
    kind: 'progress1',
    title: 'Progress Test 1',
    description: 'Units 1–5 • 40 câu • 40 phút',
    minutes: 40,
    count: 40,
    unitIds: [1, 2, 3, 4, 5]
  },
  {
    id: 'progress2',
    kind: 'progress2',
    title: 'Progress Test 2',
    description: 'Units 6–10 • 40 câu • 40 phút',
    minutes: 40,
    count: 40,
    unitIds: [6, 7, 8, 9, 10]
  },
  {
    id: 'full',
    kind: 'full',
    title: 'Full Grammar Test',
    description: 'Toàn bộ Units 1–10 • 50 câu • 50 phút',
    minutes: 50,
    count: 50,
    unitIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  }
];

function buildExam(config, unitId) {
  const unitIds = config.unitMode ? [Number(unitId)] : config.unitIds;
  const topics = GRAMMAR_TOPICS.filter((t) => unitIds.includes(t.unitId));
  const questions = pickBalancedQuestions(topics, unitIds, config.count);
  return {
    config,
    unitId: config.unitMode ? Number(unitId) : null,
    questions,
    minutes: config.minutes
  };
}

function answerText(q, value) {
  if (value === undefined || value === null || value === '') return '(chưa trả lời)';
  if (q.type === 'fill' || q.type === 'transform') return String(value);
  return q.options[value] ?? '(không hợp lệ)';
}

function correctText(q) {
  if (q.type === 'fill' || q.type === 'transform') return q.correctAnswer;
  return q.options[q.correctIndex];
}

// Shared grading helper (also used by the result breakdown helpers below).
function isAnswerCorrect(q, value) {
  if (value === undefined || value === null || value === '') return false;
  if (q.type === 'fill' || q.type === 'transform') return gradeAnswer(q, value);
  return value === q.correctIndex;
}

export default function TestCenter({ progress, onSaveTestResult, onClearTestHistory }) {
  const [selectedConfig, setSelectedConfig] = useState(null);
  const [unitId, setUnitId] = useState(1);
  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [startedAt, setStartedAt] = useState(null);
  const [showReview, setShowReview] = useState(true);
  const [checkedIds, setCheckedIds] = useState({});
  const [activeIndex, setActiveIndex] = useState(0);
  const { keys, updateKey, resetKeys, navKeys, updateNavKey } = useQuizKeys();

  const isCorrect = (q, value) => {
    if (value === undefined || value === null || String(value).trim() === '') return false;
    if (q.type === 'fill' || q.type === 'transform') {
      return gradeAnswer(q, value);
    }
    return value === q.correctIndex;
  };

  const isLocked = (q) => {
    if (!q) return false;
    if (isTypedQuestion(q)) return Boolean(checkedIds[q.id]);
    return answers[q.id] !== undefined;
  };

  useEffect(() => {
    if (!exam || submitted) return;
    if (secondsLeft <= 0) {
      finishExam();
      return;
    }
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  });

  const start = (config, unit = 1) => {
    const next = buildExam(config, unit);
    setSelectedConfig(config);
    setExam(next);
    setAnswers({});
    setCheckedIds({});
    setActiveIndex(0);
    setSubmitted(false);
    setShowReview(true);
    setDurationSec(0);
    setSecondsLeft(next.minutes * 60);
    setStartedAt(Date.now());
  };

  const finishExam = () => {
    if (submitted || !exam) return;
    setSubmitted(true);
    const score = exam.questions.filter((q) => isCorrect(q, answers[q.id])).length;
    const elapsed = startedAt ? Math.max(0, Math.round((Date.now() - startedAt) / 1000)) : 0;
    setDurationSec(elapsed);
    const unitBreakdown = {};
    const topicBreakdown = {};
    exam.questions.forEach((q) => {
      const correct = answers[q.id] !== undefined && answers[q.id] !== '' && isCorrect(q, answers[q.id]);
      unitBreakdown[q.unitId] = unitBreakdown[q.unitId] || { correct: 0, total: 0 };
      unitBreakdown[q.unitId].total += 1;
      if (correct) unitBreakdown[q.unitId].correct += 1;
      topicBreakdown[q.topicId] = topicBreakdown[q.topicId] || { correct: 0, total: 0, title: q.topicTitle };
      topicBreakdown[q.topicId].total += 1;
      if (correct) topicBreakdown[q.topicId].correct += 1;
    });
    const pct = exam.questions.length ? Math.round((score / exam.questions.length) * 100) : 0;
    const entry = {
      id: Date.now(),
      kind: selectedConfig ? selectedConfig.kind : 'full',
      title: selectedConfig ? selectedConfig.title : 'Full Grammar Test',
      score,
      total: exam.questions.length,
      pct,
      durationSec: elapsed,
      unitBreakdown,
      topicBreakdown,
      date: new Date().toLocaleString('vi-VN')
    };
    if (onSaveTestResult) onSaveTestResult(entry);
  };

  const reset = () => {
    setExam(null);
    setSelectedConfig(null);
    setAnswers({});
    setCheckedIds({});
    setActiveIndex(0);
    setSubmitted(false);
    setShowReview(true);
  };

  const scrollToQuestion = (index) => {
    document.getElementById(`test-question-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  // Move to the next multiple-choice question that has not been answered yet.
  const nextOpenChoiceIndex = (fromIndex, nextAnswers) => {
    if (!exam) return fromIndex;
    const list = exam.questions;
    const isOpen = (q) => isChoiceQuestion(q) && nextAnswers[q.id] === undefined;
    for (let i = fromIndex + 1; i < list.length; i += 1) {
      if (isOpen(list[i])) return i;
    }
    for (let i = 0; i < fromIndex; i += 1) {
      if (isOpen(list[i])) return i;
    }
    return fromIndex;
  };

  const chooseOption = (q, optIdx, qIndex) => {
    if (submitted || isLocked(q)) return;
    const nextAnswers = { ...answers, [q.id]: optIdx };
    setAnswers(nextAnswers);
    const nextIndex = nextOpenChoiceIndex(qIndex, nextAnswers);
    setActiveIndex(nextIndex);
    if (nextIndex !== qIndex) scrollToQuestion(nextIndex);
  };

  const checkTypedAnswer = (q) => {
    if (submitted || isLocked(q)) return;
    const value = String(answers[q.id] ?? '').trim();
    if (!value) return;
    setCheckedIds((prev) => ({ ...prev, [q.id]: true }));
  };

  useEffect(() => {
    if (!exam || submitted) return undefined;
    const moveTo = (targetIndex) => {
      const bounded = Math.max(0, Math.min(exam.questions.length - 1, targetIndex));
      setActiveIndex(bounded);
      scrollToQuestion(bounded);
    };
    const handleKeyDown = (event) => {
      const nav = matchNavKey(event, navKeys);
      if (nav) {
        event.preventDefault();
        moveTo(activeIndex + (nav === 'next' ? 1 : -1));
        return;
      }
      const optionIndex = matchOptionKey(event, keys);
      if (optionIndex < 0) return;
      const q = exam.questions[activeIndex];
      if (!q || isLocked(q) || !isChoiceQuestion(q)) return;
      if (!Array.isArray(q.options) || optionIndex >= q.options.length) return;
      event.preventDefault();
      chooseOption(q, optionIndex, activeIndex);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (!exam) {
    return <TestStartScreen unitId={unitId} setUnitId={setUnitId} onStart={start} progress={progress} onClearTestHistory={onClearTestHistory} />;
  }

  if (submitted) {
    const score = exam.questions.filter((q) => isCorrect(q, answers[q.id])).length;
    const pct = exam.questions.length ? Math.round((score / exam.questions.length) * 100) : 0;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="card" style={{ background: 'linear-gradient(135deg, var(--success-soft) 0%, var(--primary-soft) 100%)', borderColor: 'var(--success)' }}>
          <div className="row" style={{ justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <span className="pill pill-success" style={{ marginBottom: '0.4rem' }}>
                <Award size={14} /> Kết quả
              </span>
              <h2 style={{ margin: 0 }}>{exam.config.title}</h2>
              <p className="muted" style={{ margin: '0.25rem 0 0' }}>
                {exam.unitId ? `Unit ${exam.unitId}` : 'Toàn bộ Units'} • {exam.questions.length} câu
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1 }}>
                {score}/{exam.questions.length}
              </div>
              <div className="muted">
                {pct}% • {Math.floor(durationSec / 60)}:{String(durationSec % 60).padStart(2, '0')} thời lượng
              </div>
            </div>
          </div>
          <div className="progress-track" style={{ marginTop: '0.9rem' }}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="row" style={{ marginTop: '0.9rem' }}>
            <button className="btn btn-primary" onClick={() => start(exam.config, exam.unitId || 1)}>
              <RotateCcw size={16} /> Làm lại
            </button>
            <button className="btn" onClick={reset}>Chọn đề khác</button>
          </div>
        </div>

        <div className="grid-2">
          <BreakdownCard title="Điểm theo Unit" data={breakdownUnits(exam.questions, answers)} />
          <BreakdownCard title="Điểm theo chủ đề" data={breakdownTopics(exam.questions, answers)} />
        </div>

        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h3>Xem chi tiết</h3>
            <button className="btn btn-sm" onClick={() => setShowReview((v) => !v)}>
              {showReview ? 'Ẩn chi tiết' : 'Hiện chi tiết'}
            </button>
          </div>
          {showReview && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.75rem' }}>
              {exam.questions.map((q, i) => {
                const correct = isCorrect(q, answers[q.id]);
                return (
                  <div
                    key={q.id}
                    style={{
                      border: `1px solid ${correct ? 'var(--success)' : 'var(--danger)'}`,
                      background: correct ? 'var(--success-soft)' : 'var(--danger-soft)',
                      borderRadius: '10px',
                      padding: '0.7rem 0.85rem'
                    }}
                  >
                    <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                      <span className="pill">Câu {i + 1} • Unit {q.unitId} • {q.topicTitle}</span>
                      <span style={{ color: correct ? 'var(--success)' : 'var(--danger)', fontWeight: 700, fontSize: '0.85rem' }}>
                        {correct ? 'Đúng' : 'Sai'}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>{q.question}</p>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.85rem' }}>
                      Bạn chọn: <strong>{answerText(q, answers[q.id])}</strong> • Đáp án:{' '}
                      <strong>{correctText(q)}</strong>
                    </p>
                    <p style={{ margin: '0.3rem 0 0', fontSize: '0.84rem' }}>{q.explanationVi}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const answeredCount = exam.questions.filter((q) => {
    const value = answers[q.id];
    return value !== undefined && value !== null && String(value).trim() !== '';
  }).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <span className="pill pill-warning"><Clock size={14} /> {mins}:{secs}</span>
            <h2 style={{ margin: '0.45rem 0 0.15rem' }}>{exam.config.title}</h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.86rem' }}>
              Đã trả lời {answeredCount}/{exam.questions.length} • Chọn đáp án đúng nhất • Phím tắt: {keys.map((k, i) => `${(k || '?').toUpperCase()}=${String.fromCharCode(65 + i)}`).join(' · ')}
            </p>
          </div>
          <button className="btn btn-primary" onClick={finishExam}>
            <Award size={16} /> Nộp bài
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {exam.questions.map((q, i) => {
          const chosen = answers[q.id];
          const typed = isTypedQuestion(q);
          const hasText = typed && String(chosen ?? '').trim() !== '';
          const locked = isLocked(q);
          const correct = locked && isCorrect(q, chosen);
          const isActive = !submitted && activeIndex === i;
          return (
            <div
              key={q.id}
              id={`test-question-${i}`}
              className="card"
              onClick={() => { if (!submitted) setActiveIndex(i); }}
              style={{
                background: 'var(--surface)',
                borderColor: isActive ? 'var(--primary)' : undefined,
                boxShadow: isActive ? '0 0 0 2px var(--primary-soft)' : undefined
              }}
            >
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                <div className="row">
                  <span className="pill pill-primary">Câu {i + 1}</span>
                  <span className="pill">Unit {q.unitId} • {q.topicTitle}</span>
                  {isActive && !typed && <span className="pill pill-success">Đang chọn</span>}
                </div>
                {locked && (
                  <span style={{ color: correct ? 'var(--success)' : 'var(--danger)', fontWeight: 700, fontSize: '0.82rem' }}>
                    {correct ? 'Đúng' : 'Sai'}
                  </span>
                )}
              </div>

              <p style={{ fontWeight: 600, margin: '0 0 0.7rem', whiteSpace: 'pre-line' }}>{q.question}</p>

              {isChoiceQuestion(q) && (
                <div className="grid-2" style={{ gap: '0.55rem' }}>
                  {q.options.map((opt, idx) => {
                    let cls = 'option-btn';
                    if (locked) {
                      if (idx === q.correctIndex) cls += ' correct';
                      else if (idx === chosen) cls += ' wrong';
                    }
                    return (
                      <button
                        key={idx}
                        className={cls}
                        disabled={locked}
                        onClick={(e) => {
                          e.stopPropagation();
                          chooseOption(q, idx, i);
                        }}
                      >
                        <strong>{String.fromCharCode(65 + idx)}.</strong>
                        <span>{opt}</span>
                        <span className="pill" style={{ marginLeft: 'auto', fontSize: '0.68rem' }}>
                          {(keys[idx] || '?').toUpperCase()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {typed && (
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <input
                    type="text"
                    disabled={locked}
                    placeholder="Type your answer..."
                    value={String(answers[q.id] ?? '')}
                    onClick={(e) => e.stopPropagation()}
                    onFocus={() => setActiveIndex(i)}
                    onChange={(e) => {
                      if (locked) return;
                      setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }));
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        checkTypedAnswer(q);
                      }
                    }}
                    style={{
                      flex: '1 1 260px',
                      padding: '0.55rem 0.7rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      background: locked ? 'var(--surface-alt)' : 'var(--surface)',
                      color: 'var(--text)',
                      font: 'inherit'
                    }}
                  />
                  {!locked && (
                    <button
                      className="btn btn-primary btn-sm"
                      disabled={!hasText}
                      onClick={(e) => {
                        e.stopPropagation();
                        checkTypedAnswer(q);
                      }}
                    >
                      <CheckCircle2 size={15} /> Kiểm tra đáp án
                    </button>
                  )}
                </div>
              )}

              {locked && (
                <div
                  style={{
                    marginTop: '0.6rem',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '8px',
                    background: correct ? 'var(--success-soft)' : 'var(--danger-soft)',
                    fontSize: '0.84rem'
                  }}
                >
                  {correct ? 'Chính xác!' : 'Chưa đúng.'} Đáp án:{' '}
                  <strong>{correctText(q)}</strong>
                  {!correct && <> • {q.explanationVi}</>}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <span className="muted" style={{ fontSize: '0.85rem' }}>
          Trắc nghiệm chấm ngay khi chọn đáp án; câu điền từ chỉ chấm sau khi bạn bấm “Kiểm tra đáp án”. Nhớ nộp bài khi hoàn tất.
        </span>
        <button className="btn btn-primary" onClick={finishExam}>
          <Award size={16} /> Nộp bài &amp; xem kết quả
        </button>
      </div>

      <QuizShortcutGuide
        keys={keys}
        onChangeKey={updateKey}
        onResetKeys={resetKeys}
        navKeys={navKeys}
        onChangeNavKey={updateNavKey}
        storageKey="connectivity3_test_guide_hidden"
        extraNotes={[
          'Câu trắc nghiệm được chấm ngay khi bạn chọn; muốn tránh bấm nhầm, hãy xem lại phím tắt trước khi làm.',
          'Bạn có thể bấm vào bất kỳ câu nào để đổi câu đang chọn cho bàn phím.'
        ]}
      />
    </div>
  );
}

function TestStartScreen({ unitId, setUnitId, onStart, progress, onClearTestHistory }) {
  const history = (progress.grammarTestHistory || []).slice(0, 6);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="card">
        <span className="pill pill-primary"><Target size={14} /> Final Tests</span>
        <h2 style={{ margin: '0.5rem 0 0.25rem' }}>Bài thi theo Unit &amp; chặng</h2>
        <p className="muted" style={{ margin: 0, maxWidth: '760px' }}>
          Chọn một bài thi để làm. Hệ thống trộn câu từ các chủ đề trong phạm vi chọn, bấm giờ tự động
          và chấm theo cấu trúc đúng/sai. Kết quả được lưu để theo dõi tiến bộ.
        </p>
      </div>

      <div className="grid-2">
        {TEST_CONFIGS.map((config) => (
          <div key={config.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span className="pill pill-primary">{config.count} câu</span>
              <span className="muted" style={{ fontSize: '0.8rem' }}>
                <Clock size={13} /> {config.minutes} phút
              </span>
            </div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{config.title}</h3>
            <p className="muted" style={{ margin: 0, fontSize: '0.85rem' }}>{config.description}</p>

            {config.unitMode ? (
              <div className="unit-chips" style={{ margin: '0.2rem 0' }}>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((u) => (
                  <button
                    key={u}
                    className={`unit-chip ${unitId === u ? 'active' : ''}`}
                    onClick={() => setUnitId(u)}
                  >
                    U{u}
                  </button>
                ))}
              </div>
            ) : (
              <span className="pill">Mixed units</span>
            )}

            <button className="btn btn-primary" onClick={() => onStart(config, unitId)}>
              Bắt đầu <ChevronRight size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <h3 style={{ margin: 0 }}>Lịch sử bài thi</h3>
          <div className="row">
            <Trophy size={18} color="var(--warning)" />
            {(progress.grammarTestHistory || []).length > 0 && (
              <button className="btn btn-sm" onClick={onClearTestHistory}>
                Xóa lịch sử
              </button>
            )}
          </div>
        </div>
        {history.length === 0 ? (
          <p className="muted" style={{ fontSize: '0.88rem', margin: 0 }}>
            Chưa có lượt bài thi nào. Hãy chọn một gói đề ở trên!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {history.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '10px',
                  background: 'var(--surface-alt)',
                  fontSize: '0.86rem'
                }}
              >
                <span>
                  <strong>{item.title}</strong> • <span className="muted">{item.date}</span>
                </span>
                <span className="pill pill-success">
                  {item.score}/{item.total} ({item.pct}%)
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BreakdownCard({ title, data }) {
  const entries = Object.entries(data).sort((a, b) => a[0] - b[0]);
  return (
    <div className="card">
      <h3 style={{ fontSize: '1rem', marginBottom: '0.6rem' }}>{title}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {entries.map(([key, value]) => {
          const pct = value.total ? Math.round((value.correct / value.total) * 100) : 0;
          return (
            <div key={key}>
              <div className="row" style={{ justifyContent: 'space-between', fontSize: '0.84rem' }}>
                <span>{title.startsWith('Điểm theo Unit') ? `Unit ${key}` : (data[key].title || key)}</span>
                <span className="muted">
                  {value.correct}/{value.total} • {pct}%
                </span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${pct}%`, background: pct >= 70 ? 'var(--success)' : pct >= 50 ? 'var(--warning)' : 'var(--danger)' }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function breakdownUnits(questions, answers) {
  const map = {};
  questions.forEach((q) => {
    map[q.unitId] = map[q.unitId] || { correct: 0, total: 0 };
    const ok = isAnswerCorrect(q, answers[q.id]);
    map[q.unitId].total += 1;
    if (ok) map[q.unitId].correct += 1;
  });
  return map;
}

function breakdownTopics(questions, answers) {
  const map = {};
  questions.forEach((q) => {
    map[q.topicId] = map[q.topicId] || { correct: 0, total: 0, title: q.topicTitle };
    const ok = isAnswerCorrect(q, answers[q.id]);
    map[q.topicId].total += 1;
    if (ok) map[q.topicId].correct += 1;
  });
  return map;
}
