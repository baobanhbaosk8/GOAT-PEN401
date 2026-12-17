import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Lightbulb,
  RotateCcw,
  XCircle
} from 'lucide-react';
import { gradeAnswer } from '../utils/grammarEngine';
import { useQuizKeys, matchOptionKey, matchNavKey, formatKeyLabel } from '../utils/quizKeys';
import QuizShortcutGuide from './QuizShortcutGuide';

const TYPE_LABEL = {
  mcq: 'Trắc nghiệm',
  completion: 'Hoàn thành',
  fill: 'Điền từ',
  transform: 'Chuyển câu',
  error: 'Tìm lỗi sai'
};

function optionText(ex, idx) {
  return ex.options ? ex.options[idx] : '';
}

export default function LessonViewer({ topic, onClose, onFinish }) {
  const [tab, setTab] = useState('learn');
  const [answers, setAnswers] = useState({});
  const [drafts, setDrafts] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const { keys, updateKey, resetKeys, navKeys, updateNavKey } = useQuizKeys();

  const total = topic.exercises.length;
  const answered = Object.keys(answers).length;

  const result = useMemo(() => {
    const rows = topic.exercises.map((ex) => {
      const value = answers[ex.id];
      const isCorrect = value !== undefined && gradeAnswer(ex, value);
      return { ex, value, isCorrect };
    });
    const correctCount = rows.filter((r) => r.isCorrect).length;
    return {
      rows,
      correctCount,
      pct: total ? Math.round((correctCount / total) * 100) : 0
    };
  }, [answers, topic, total]);

  const setAnswer = (ex, value) => {
    setAnswers((prev) => (prev[ex.id] !== undefined ? prev : { ...prev, [ex.id]: value }));
  };

  const isChoiceExercise = (ex) => ex.type === 'mcq' || ex.type === 'completion' || ex.type === 'error';

  const answerChoice = (ex, idx, exIndex) => {
    if ((answers[ex.id] !== undefined) || !isChoiceExercise(ex)) return;
    const nextAnswers = { ...answers, [ex.id]: idx };
    setAnswers(nextAnswers);
    const list = topic.exercises;
    let nextIndex = exIndex;
    for (let i = exIndex + 1; i < list.length; i += 1) {
      if (nextAnswers[list[i].id] === undefined) { nextIndex = i; break; }
    }
    if (nextIndex === exIndex) {
      for (let i = 0; i < exIndex; i += 1) {
        if (nextAnswers[list[i].id] === undefined) { nextIndex = i; break; }
      }
    }
    setActiveIndex(nextIndex);
    if (nextIndex !== exIndex) {
      document.getElementById(`lesson-question-${list[nextIndex].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  useEffect(() => {
    if (tab !== 'practice' || submitted) return undefined;
    const moveTo = (index) => {
      const list = topic.exercises;
      const bounded = Math.max(0, Math.min(list.length - 1, index));
      setActiveIndex(bounded);
      document.getElementById(`lesson-question-${list[bounded].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
      const ex = topic.exercises[activeIndex];
      if (!ex || answers[ex.id] !== undefined || !isChoiceExercise(ex)) return;
      if (!Array.isArray(ex.options) || optionIndex >= ex.options.length) return;
      event.preventDefault();
      answerChoice(ex, optionIndex, activeIndex);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const reset = () => {
    setAnswers({});
    setDrafts({});
    setSubmitted(false);
    setActiveIndex(0);
  };

  const submit = () => {
    setSubmitted(true);
    if (onFinish) onFinish({ ...result, total });
  };

  const tabs = [
    { id: 'learn', label: 'Learn', icon: Lightbulb },
    { id: 'examples', label: 'Examples', icon: BookOpenIcon },
    { id: 'mistakes', label: 'Common Mistakes', icon: AlertTriangle },
    { id: 'practice', label: 'Practice', icon: ClipboardCheck },
    { id: 'summary', label: 'Summary', icon: CheckCircle2 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
          <div style={{ minWidth: 0 }}>
            <button className="btn btn-sm" onClick={onClose} style={{ marginBottom: '0.5rem' }}>
              <ArrowLeft size={14} /> Quay lại danh sách
            </button>
            <span className="pill pill-primary">Unit {topic.unitId} • Topic {topic.order}</span>
            <h2 style={{ margin: '0.5rem 0 0.25rem' }}>{topic.title}</h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.9rem' }}>
              {topic.viSubtitle}
            </p>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Practice</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              {answered}/{total}
            </div>
            <div className="muted" style={{ fontSize: '0.75rem' }}>câu đã làm</div>
          </div>
        </div>

        <div className="unit-chips" style={{ marginTop: '0.9rem' }}>
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`unit-chip ${tab === id ? 'active' : ''}`}
              onClick={() => setTab(id)}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'learn' && (
        <>
          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Lightbulb size={18} color="var(--accent)" /> Grammar Explanation
            </h3>
            <p style={{ margin: '0.4rem 0 0', whiteSpace: 'pre-line' }}>{topic.explanation}</p>
          </div>

          <div className="grid-3">
            {Object.entries(topic.formulas).map(([key, value]) => (
              <div
                key={key}
                style={{
                  border: '1px solid var(--primary-soft)',
                  background: 'var(--surface-alt)',
                  borderRadius: '12px',
                  padding: '0.85rem'
                }}
              >
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {key}
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '0.3rem' }}>{value}</div>
              </div>
            ))}
          </div>

          {topic.comparison && (
            <div className="card">
              <h3 style={{ fontSize: '1.05rem' }}>{topic.comparison.title}</h3>
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ background: 'var(--surface-alt)' }}>
                      {topic.comparison.headers.map((h) => (
                        <th key={h} style={{ textAlign: 'left', padding: '0.55rem 0.65rem', borderBottom: '1px solid var(--border)' }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {topic.comparison.rows.map((row, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                        {row.map((cell, j) => (
                          <td key={j} style={{ padding: '0.55rem 0.65rem', verticalAlign: 'top' }}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {tab === 'examples' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {topic.examples.map((ex, i) => (
            <div key={i} className="card" style={{ background: 'var(--surface-alt)' }}>
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <span className="pill pill-primary">Example {i + 1}</span>
              </div>
              <p style={{ margin: 0, fontWeight: 600 }}>{ex.en}</p>
              <p className="muted" style={{ margin: '0.25rem 0 0' }}>{ex.vi}</p>
              <p style={{ margin: '0.45rem 0 0', fontSize: '0.84rem', color: 'var(--warning)' }}>{ex.note}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'mistakes' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {topic.commonMistakes.map((item, i) => (
            <div key={i} className="card" style={{ borderColor: 'var(--danger)', background: 'var(--danger-soft)' }}>
              <div className="row" style={{ marginBottom: '0.4rem' }}>
                <span className="pill pill-danger">Mistake {i + 1}</span>
              </div>
              <p style={{ margin: 0, textDecoration: 'line-through', color: 'var(--danger)' }}>{item.wrong}</p>
              <p style={{ margin: '0.3rem 0 0', color: 'var(--success)', fontWeight: 600 }}>{item.correct}</p>
              <p className="muted" style={{ margin: '0.45rem 0 0', fontSize: '0.88rem' }}>{item.explanationVi}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'summary' && (
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <CheckCircle2 size={18} color="var(--success)" /> Quick Summary
          </h3>
          <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.1rem' }}>
            {topic.summary.map((s, i) => (
              <li key={i} style={{ marginBottom: '0.4rem' }}>{s}</li>
            ))}
          </ul>
          <div className="row" style={{ marginTop: '1rem' }}>
            <button className="btn btn-primary" onClick={() => setTab('practice')}>
              Luyện tập ngay <ChevronRight size={16} />
            </button>
            <button className="btn" onClick={onClose}>Quay lại</button>
          </div>
        </div>
      )}

      {tab === 'practice' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="card">
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <strong>Practice — {topic.title}</strong>
              <span className="muted" style={{ fontSize: '0.82rem' }}>
                {answered}/{total} đã trả lời • {result.pct}% đúng
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${total ? (answered / total) * 100 : 0}%` }} />
            </div>
            <p className="muted" style={{ fontSize: '0.8rem', margin: '0.5rem 0 0' }}>
              Chọn đáp án hoặc điền câu trả lời; hệ thống chấm ngay và lưu câu sai vào Mistake Bank.
            </p>
          </div>

          {submitted ? (
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                  <h3 style={{ margin: 0 }}>Kết quả bài practice</h3>
                  <p className="muted" style={{ margin: '0.25rem 0 0' }}>
                    Bạn đúng {result.correctCount}/{total} câu ({result.pct}%).
                  </p>
                </div>
                <div className="row">
                  <button className="btn btn-sm" onClick={reset}>
                    <RotateCcw size={14} /> Làm lại
                  </button>
                  <button className="btn btn-primary btn-sm" onClick={onClose}>
                    Hoàn thành & quay lại
                  </button>
                </div>
              </div>

              <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {result.rows.map(({ ex, value, isCorrect }, i) => (
                  <div
                    key={ex.id}
                    style={{
                      border: `1px solid ${isCorrect ? 'var(--success)' : 'var(--danger)'}`,
                      background: isCorrect ? 'var(--success-soft)' : 'var(--danger-soft)',
                      borderRadius: '10px',
                      padding: '0.7rem 0.85rem'
                    }}
                  >
                    <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                      <span className="pill">Câu {i + 1} • {TYPE_LABEL[ex.type] || ex.type}</span>
                      <span style={{ color: isCorrect ? 'var(--success)' : 'var(--danger)', fontWeight: 700, fontSize: '0.85rem' }}>
                        {isCorrect ? <><CheckCircle2 size={15} /> Đúng</> : <><XCircle size={15} /> Sai</>}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>{ex.question}</p>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.86rem' }}>
                      Đáp án của bạn:{' '}
                      <strong>
                        {ex.type === 'fill' || ex.type === 'transform'
                          ? value || '(trống)'
                          : optionText(ex, value) || '(trống)'}
                      </strong>{' '}
                      • Đáp án đúng:{' '}
                      <strong>
                        {ex.type === 'fill' || ex.type === 'transform'
                          ? ex.correctAnswer
                          : optionText(ex, ex.correctIndex)}
                      </strong>
                    </p>
                    <p style={{ margin: '0.3rem 0 0', fontSize: '0.84rem' }}>{ex.explanationVi}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {topic.exercises.map((ex, i) => {
                const answeredQ = answers[ex.id];
                const isAnswered = answeredQ !== undefined;
                const isCorrect = isAnswered && gradeAnswer(ex, answeredQ);
                return (
                  <div
                    key={ex.id}
                    id={`lesson-question-${ex.id}`}
                    onClick={() => { if (!isAnswered) setActiveIndex(i); }}
                    className="card"
                    style={{
                      background: 'var(--surface)',
                      borderColor: !isAnswered && activeIndex === i ? 'var(--primary)' : undefined,
                      boxShadow: !isAnswered && activeIndex === i ? '0 0 0 2px var(--primary-soft)' : undefined
                    }}
                  >
                    <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                      <div className="row">
                        <span className="pill pill-primary">Câu {i + 1}</span>
                        <span className="pill">{TYPE_LABEL[ex.type] || ex.type}</span>
                        {!isAnswered && activeIndex === i && isChoiceExercise(ex) && <span className="pill pill-success">Đang chọn</span>}
                      </div>
                      {isAnswered && (
                        <span style={{ color: isCorrect ? 'var(--success)' : 'var(--danger)', fontWeight: 700, fontSize: '0.82rem' }}>
                          {isCorrect ? <><CheckCircle2 size={15} /> Đúng</> : <><XCircle size={15} /> Sai</>}
                        </span>
                      )}
                    </div>

                    <p style={{ fontWeight: 600, margin: '0 0 0.7rem', whiteSpace: 'pre-line' }}>{ex.question}</p>

                    {(ex.type === 'mcq' || ex.type === 'completion' || ex.type === 'error') && (
                      <div className="grid-2" style={{ gap: '0.55rem' }}>
                        {ex.options.map((opt, idx) => {
                          let cls = 'option-btn';
                          if (isAnswered) {
                            if (idx === ex.correctIndex) cls += ' correct';
                            else if (idx === answeredQ) cls += ' wrong';
                          }
                          return (
                            <button
                              key={idx}
                              className={cls}
                              disabled={isAnswered}
                              onClick={(e) => {
                                e.stopPropagation();
                                answerChoice(ex, idx, i);
                              }}
                            >
                              <strong>{String.fromCharCode(65 + idx)}.</strong>
                              <span>{opt}</span>
                              <span className="pill" style={{ marginLeft: 'auto', fontSize: '0.68rem' }}>
                                {formatKeyLabel(keys[idx])}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {(ex.type === 'fill' || ex.type === 'transform') && (
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <input
                          key={`${ex.id}-${isAnswered ? 'done' : 'open'}`}
                          type="text"
                          disabled={isAnswered}
                          placeholder="Type your answer..."
                          value={isAnswered ? String(answers[ex.id] ?? '') : drafts[ex.id] || ''}
                          onChange={(e) => setDrafts((prev) => ({ ...prev, [ex.id]: e.target.value }))}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !isAnswered && drafts[ex.id]?.trim()) {
                              setAnswer(ex, drafts[ex.id]);
                            }
                          }}
                          style={{
                            flex: '1 1 240px',
                            padding: '0.55rem 0.7rem',
                            borderRadius: '8px',
                            border: '1px solid var(--border)',
                            background: 'var(--surface)'
                          }}
                        />
                        <button
                          className="btn btn-sm"
                          disabled={isAnswered || !String(drafts[ex.id] || '').trim()}
                          onClick={() => setAnswer(ex, drafts[ex.id])}
                        >
                          {isAnswered ? 'Đã trả lời' : 'Kiểm tra'}
                        </button>
                      </div>
                    )}

                    {isAnswered && (
                      <div
                        style={{
                          marginTop: '0.65rem',
                          padding: '0.6rem 0.8rem',
                          borderRadius: '8px',
                          background: isCorrect ? 'var(--success-soft)' : 'var(--danger-soft)',
                          fontSize: '0.85rem'
                        }}
                      >
                        <strong>{isCorrect ? 'Chính xác!' : 'Chưa đúng.'}</strong>{' '}
                        {ex.explanationVi}
                        {!isCorrect && (
                          <div style={{ marginTop: '0.25rem' }}>
                            Đáp án đúng: <strong>{ex.correctAnswer || optionText(ex, ex.correctIndex)}</strong>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <span className="muted" style={{ fontSize: '0.85rem' }}>
                  {answered === total
                    ? 'Bạn đã trả lời tất cả các câu. Có thể nộp bài để xem kết quả.'
                    : `Còn ${total - answered} câu chưa trả lời. Phím tắt: ${keys.map((k, i) => `${(k || '?').toUpperCase()}=${String.fromCharCode(65 + i)}`).join(' · ')}`}
                </span>
                <div className="row">
                  <button className="btn" onClick={reset}>
                    <RotateCcw size={14} /> Đặt lại
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={submit}
                    disabled={answered < total}
                  >
                    <ClipboardCheck size={16} /> Nộp bài
                  </button>
                </div>
              </div>

              <QuizShortcutGuide
                keys={keys}
                onChangeKey={updateKey}
                onResetKeys={resetKeys}
                navKeys={navKeys}
                onChangeNavKey={updateNavKey}
                storageKey="connectivity3_lesson_guide_hidden"
                extraNotes={[
                  'Bấm phím để chọn đáp án cho câu đang chọn (câu có viền sáng), sau đó hệ thống chuyển sang câu chưa làm tiếp theo.',
                  `Dùng ${formatKeyLabel(navKeys.prev)} / ${formatKeyLabel(navKeys.next)} để chuyển câu trước / câu sau. Câu điền từ / chuyển câu: gõ nội dung rồi nhấn Enter hoặc bấm Kiểm tra.`
                ]}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}

function BookOpenIcon(props) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
