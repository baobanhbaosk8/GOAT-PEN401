import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Lightbulb, RotateCcw, XCircle, BookOpen, GraduationCap, Play, ArrowRight } from 'lucide-react';
import { CONNECTIVITY_UNITS } from '../data/units';
import { GRAMMAR_QUESTIONS } from '../data/grammar';
import { GRAMMAR_TOPICS, TOPICS_BY_UNIT } from '../data/grammarCurriculum';
import { useQuizKeys, matchOptionKey, matchNavKey, formatKeyLabel } from '../utils/quizKeys';
import QuizShortcutGuide from './QuizShortcutGuide';
import LessonViewer from './LessonViewer';

export default function GrammarLab({
  selectedUnit,
  onChangeUnit,
  progress,
  onRecordGrammarAnswer,
  onUpdateTopic,
  mode: modeProp,
  onModeChange
}) {
  const [modeState, setModeState] = useState('quiz');
  const mode = modeProp || modeState;
  const setMode = (next) => {
    if (onModeChange) onModeChange(next);
    else setModeState(next);
  };
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [answers, setAnswers] = useState({});
  const [showCheatSheet, setShowCheatSheet] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const { keys, updateKey, resetKeys, navKeys, updateNavKey } = useQuizKeys();

  const visibleUnits = useMemo(() => {
    return selectedUnit === 'all'
      ? CONNECTIVITY_UNITS
      : CONNECTIVITY_UNITS.filter((u) => u.id === selectedUnit);
  }, [selectedUnit]);

  const questions = useMemo(() => {
    return selectedUnit === 'all'
      ? GRAMMAR_QUESTIONS
      : GRAMMAR_QUESTIONS.filter((q) => q.unit === selectedUnit);
  }, [selectedUnit]);

  const visibleTopics = useMemo(() => {
    if (selectedTopicId) return GRAMMAR_TOPICS.filter((t) => t.id === selectedTopicId);
    return selectedUnit === 'all'
      ? GRAMMAR_TOPICS
      : GRAMMAR_TOPICS.filter((t) => t.unitId === selectedUnit);
  }, [selectedUnit, selectedTopicId]);

  const selectedTopic = useMemo(
    () => GRAMMAR_TOPICS.find((t) => t.id === selectedTopicId) || null,
    [selectedTopicId]
  );

  const handleSelect = (q, idx, qIndex) => {
    if (answers[q.id] !== undefined) return;
    const nextAnswers = { ...answers, [q.id]: idx };
    setAnswers(nextAnswers);
    onRecordGrammarAnswer(q.id, idx === q.correctIndex);
    let nextIndex = qIndex;
    for (let i = qIndex + 1; i < questions.length; i += 1) {
      if (nextAnswers[questions[i].id] === undefined) { nextIndex = i; break; }
    }
    if (nextIndex === qIndex) {
      for (let i = 0; i < qIndex; i += 1) {
        if (nextAnswers[questions[i].id] === undefined) { nextIndex = i; break; }
      }
    }
    setActiveIndex(nextIndex);
    if (nextIndex !== qIndex) {
      document.getElementById(`grammar-question-${questions[nextIndex].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  useEffect(() => {
    const firstOpen = questions.findIndex((q) => answers[q.id] === undefined);
    setActiveIndex(firstOpen >= 0 ? firstOpen : 0);
    // Only re-anchor the cursor when the unit filter changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedUnit]);

  useEffect(() => {
    if (mode !== 'quiz' || selectedTopic) return undefined;
    const moveTo = (index) => {
      const bounded = Math.max(0, Math.min(questions.length - 1, index));
      setActiveIndex(bounded);
      document.getElementById(`grammar-question-${questions[bounded].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
      const q = questions[activeIndex];
      if (!q || answers[q.id] !== undefined) return;
      if (!Array.isArray(q.options) || optionIndex >= q.options.length) return;
      event.preventDefault();
      handleSelect(q, optionIndex, activeIndex);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleTopicFinish = (result) => {
    if (onUpdateTopic) onUpdateTopic(selectedTopicId, result);
  };

  const openTopic = (topicId) => {
    const topic = GRAMMAR_TOPICS.find((t) => t.id === topicId);
    if (topic) {
      onChangeUnit(topic.unitId);
      setSelectedTopicId(topicId);
    }
  };

  const backToTopics = () => setSelectedTopicId(null);

  if (selectedTopic) {
    return (
      <LessonViewer
        key={selectedTopic.id}
        topic={selectedTopic}
        onClose={backToTopics}
        onFinish={handleTopicFinish}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="card">
        <div className="section-header" style={{ marginBottom: '0.75rem' }}>
          <div>
            <h2>Grammar Lab — Ngữ pháp trọng tâm &amp; Bẫy đề thi</h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.88rem' }}>
              {mode === 'lessons'
                ? 'Học theo từng chủ đề: giải thích, ví dụ, lỗi thường gặp và practice 10 câu.'
                : 'Bảng tóm tắt + Trắc nghiệm & Tìm lỗi sai. Câu làm sai tự động lưu vào Mistake Bank.'}
            </p>
          </div>
          <div className="row">
            <button
              className={`btn btn-sm ${mode === 'lessons' ? 'btn-primary' : ''}`}
              onClick={() => setMode('lessons')}
            >
              <BookOpen size={15} /> Học bài
            </button>
            <button
              className={`btn btn-sm ${mode === 'quiz' ? 'btn-primary' : ''}`}
              onClick={() => setMode('quiz')}
            >
              <GraduationCap size={15} /> Luyện nhanh
            </button>
          </div>
        </div>

        {mode === 'lessons' ? (
          <LessonsBrowser
            selectedUnit={selectedUnit}
            onChangeUnit={onChangeUnit}
            topics={visibleTopics}
            progress={progress}
            onOpenTopic={openTopic}
            onContinue={() => {
              if (progress.lastTopicId) openTopic(progress.lastTopicId);
            }}
          />
        ) : (
          <>
            <div className="unit-chips">
              <button
                className={`unit-chip ${selectedUnit === 'all' ? 'active' : ''}`}
                onClick={() => onChangeUnit('all')}
              >
                Tất cả ({GRAMMAR_QUESTIONS.length} câu)
              </button>
              {CONNECTIVITY_UNITS.map((u) => (
                <button
                  key={u.id}
                  className={`unit-chip ${selectedUnit === u.id ? 'active' : ''}`}
                  onClick={() => onChangeUnit(u.id)}
                >
                  {u.code}
                </button>
              ))}
            </div>

            {showCheatSheet && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', margin: '1rem 0' }}>
                {visibleUnits.map((u) => (
                  <div
                    key={u.id}
                    style={{
                      border: '1px solid var(--primary-soft)',
                      borderRadius: '12px',
                      padding: '0.9rem 1rem',
                      background: 'var(--surface-alt)'
                    }}
                  >
                    <div className="row" style={{ marginBottom: '0.4rem' }}>
                      <span className="pill pill-primary">{u.code}: {u.title}</span>
                      <strong style={{ fontSize: '0.92rem' }}>{u.grammarFocus}</strong>
                    </div>
                    <div className="grid-2">
                      {u.grammarNotes.map((note, i) => (
                        <div
                          key={i}
                          style={{
                            background: 'var(--surface)',
                            border: '1px solid var(--border)',
                            borderRadius: '10px',
                            padding: '0.7rem 0.85rem'
                          }}
                        >
                          <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent)' }}>
                            {note.pattern}
                          </div>
                          <div style={{ fontSize: '0.84rem', fontWeight: 600, margin: '0.2rem 0' }}>
                            {note.formula}
                          </div>
                          <div className="muted" style={{ fontSize: '0.82rem', fontStyle: 'italic' }}>
                            VD: {note.example}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--warning)', marginTop: '0.25rem' }}>
                            Mẹo thi: {note.tip}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {questions.map((q, qIdx) => {
                const chosen = answers[q.id];
                const isAnswered = chosen !== undefined;
                const isSolvedBefore = progress.solvedGrammarIds.includes(q.id);

                return (
                  <div
                    key={q.id}
                    id={`grammar-question-${q.id}`}
                    onClick={() => { if (!isAnswered) setActiveIndex(qIdx); }}
                    style={{
                      border: `1px solid ${!isAnswered && activeIndex === qIdx ? 'var(--primary)' : 'var(--border)'}`,
                      boxShadow: !isAnswered && activeIndex === qIdx ? '0 0 0 2px var(--primary-soft)' : undefined,
                      borderRadius: '12px',
                      padding: '1rem',
                      background: 'var(--surface)'
                    }}
                  >
                    <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.35rem' }}>
                      <div className="row">
                        <span className="pill pill-primary">Unit {q.unit}</span>
                        <span className="pill">{q.type === 'error' ? 'Tìm lỗi sai' : 'Trắc nghiệm'}</span>
                        {isSolvedBefore && <span className="pill pill-success">Đã vượt qua</span>}
                        {!isAnswered && activeIndex === qIdx && <span className="pill pill-success">Đang chọn</span>}
                      </div>
                      <span className="muted" style={{ fontSize: '0.8rem' }}>Câu {qIdx + 1}</span>
                    </div>

                    <p style={{ fontWeight: 600, fontSize: '0.98rem', margin: '0 0 0.75rem' }}>
                      {q.question}
                    </p>

                    <div className="grid-2" style={{ gap: '0.6rem' }}>
                      {q.options.map((opt, idx) => {
                        let cls = 'option-btn';
                        if (isAnswered) {
                          if (idx === q.correctIndex) cls += ' correct';
                          else if (idx === chosen) cls += ' wrong';
                        }
                        return (
                          <button
                            key={idx}
                            className={cls}
                            disabled={isAnswered}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelect(q, idx, qIdx);
                            }}
                          >
                            <strong style={{ minWidth: '20px' }}>{String.fromCharCode(65 + idx)}.</strong>
                            <span>{opt}</span>
                            <span className="pill" style={{ marginLeft: 'auto', fontSize: '0.68rem' }}>
                              {formatKeyLabel(keys[idx])}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        style={{
                          marginTop: '0.75rem',
                          padding: '0.65rem 0.85rem',
                          borderRadius: '8px',
                          background: chosen === q.correctIndex ? 'var(--success-soft)' : 'var(--danger-soft)',
                          fontSize: '0.86rem',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem'
                        }}
                      >
                        {chosen === q.correctIndex ? (
                          <CheckCircle2 size={18} color="var(--success)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        ) : (
                          <XCircle size={18} color="var(--danger)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        )}
                        <div>
                          <strong>{chosen === q.correctIndex ? 'Chính xác!' : 'Chưa đúng (đã lưu vào Mistake Bank).'}</strong>{' '}
                          {q.explanation}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <QuizShortcutGuide
              keys={keys}
              onChangeKey={updateKey}
              onResetKeys={resetKeys}
              navKeys={navKeys}
              onChangeNavKey={updateNavKey}
              storageKey="connectivity3_grammar_guide_hidden"
              extraNotes={[
                'Bấm phím để chọn đáp án cho câu đang chọn (câu có viền sáng), sau đó tự chuyển sang câu chưa làm tiếp theo.',
                `Dùng ${formatKeyLabel(navKeys.prev)} / ${formatKeyLabel(navKeys.next)} để chuyển câu trước / câu sau.`
              ]}
            />
          </>
        )}
      </div>
    </div>
  );
}

function LessonsBrowser({ selectedUnit, onChangeUnit, topics, progress, onOpenTopic, onContinue }) {
  const completed = new Set(progress.completedTopicIds || []);
  const lastTopicId = progress.lastTopicId;
  const lastTopic = GRAMMAR_TOPICS.find((t) => t.id === lastTopicId);

  return (
    <div>
      <div className="unit-chips" style={{ marginBottom: '0.9rem' }}>
        <button
          className={`unit-chip ${selectedUnit === 'all' ? 'active' : ''}`}
          onClick={() => onChangeUnit('all')}
        >
          Tất cả ({topics.length} chủ đề)
        </button>
        {CONNECTIVITY_UNITS.map((u) => (
          <button
            key={u.id}
            className={`unit-chip ${selectedUnit === u.id ? 'active' : ''}`}
            onClick={() => onChangeUnit(u.id)}
          >
            {u.code}
          </button>
        ))}
      </div>

      <div className="row" style={{ marginBottom: '0.85rem' }}>
        <span className="pill pill-success">
          <CheckCircle2 size={14} /> {completed.size}/{GRAMMAR_TOPICS.length} chủ đề đã hoàn thành
        </span>
        {lastTopic && (
          <button className="btn btn-sm" onClick={onContinue}>
            <Play size={14} /> Tiếp tục: {lastTopic.title}
            <ArrowRight size={14} />
          </button>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        {CONNECTIVITY_UNITS.filter((u) => selectedUnit === 'all' || u.id === selectedUnit).map((u) => {
          const unitTopics = topics.filter((t) => t.unitId === u.id);
          if (!unitTopics.length) return null;
          const doneCount = unitTopics.filter((t) => completed.has(t.id)).length;
          return (
            <div key={u.id}>
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                <div>
                  <span className="pill pill-primary">{u.code}</span>
                  <strong style={{ marginLeft: '0.45rem' }}>{u.title}</strong>
                </div>
                <span className="muted" style={{ fontSize: '0.8rem' }}>
                  {doneCount}/{unitTopics.length} chủ đề
                </span>
              </div>
              <div className="grid-2">
                {unitTopics.map((t) => {
                  const isDone = completed.has(t.id);
                  return (
                    <div
                      key={t.id}
                      style={{
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                        padding: '0.8rem 0.9rem',
                        background: isDone ? 'var(--success-soft)' : 'var(--surface)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.4rem'
                      }}
                    >
                      <div className="row" style={{ justifyContent: 'space-between' }}>
                        <span className="pill">Topic {t.order}</span>
                        {isDone && <CheckCircle2 size={16} color="var(--success)" />}
                      </div>
                      <strong style={{ fontSize: '0.94rem' }}>{t.title}</strong>
                      <span className="muted" style={{ fontSize: '0.78rem' }}>
                        {t.examples.length} ví dụ • {t.exercises.length} câu practice
                      </span>
                      <button className="btn btn-sm" onClick={() => onOpenTopic(t.id)}>
                        {isDone ? 'Học lại' : 'Học bài'} <ArrowRight size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
