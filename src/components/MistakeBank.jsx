import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Trash2 } from 'lucide-react';
import { ALL_GRAMMAR_QUESTIONS } from '../data/allGrammarQuestions';
import { gradeAnswer } from '../utils/grammarEngine';
import { useQuizKeys, matchOptionKey, matchNavKey, formatKeyLabel } from '../utils/quizKeys';
import QuizShortcutGuide from './QuizShortcutGuide';

export default function MistakeBank({ mistakeIds, onResolveMistake, onClearAll }) {
  const [attempts, setAttempts] = useState({});
  const [activeIndex, setActiveIndex] = useState(0);
  const { keys, updateKey, resetKeys, navKeys, updateNavKey } = useQuizKeys();
  const mistakeQuestions = ALL_GRAMMAR_QUESTIONS.filter((q) => mistakeIds.includes(q.id));
  const isChoice = (q) => q.type !== 'fill' && q.type !== 'transform';

  const handleRetry = (q, value) => {
    setAttempts((prev) => ({ ...prev, [q.id]: value }));
    const correct = q.type === 'fill' || q.type === 'transform'
      ? gradeAnswer(q, value)
      : value === q.correctIndex;
    if (correct) {
      setTimeout(() => onResolveMistake(q.id), 700);
    }
  };

  useEffect(() => {
    if (!mistakeQuestions.length) return undefined;
    const moveTo = (index) => {
      const bounded = Math.max(0, Math.min(mistakeQuestions.length - 1, index));
      setActiveIndex(bounded);
      document.getElementById(`mistake-question-${mistakeQuestions[bounded].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
      const q = mistakeQuestions[Math.min(activeIndex, mistakeQuestions.length - 1)];
      if (!q || !isChoice(q)) return;
      if (!Array.isArray(q.options) || optionIndex >= q.options.length) return;
      event.preventDefault();
      handleRetry(q, optionIndex);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <div className="card">
      <div className="section-header">
        <div>
          <h2>Mistake Bank — Sổ tay câu từng làm sai</h2>
          <p className="muted" style={{ fontSize: '0.88rem' }}>
            Làm đúng lại câu hỏi ở đây để xóa khỏi danh sách lỗi sai trước giờ thi.
          </p>
        </div>
        {mistakeQuestions.length > 0 && (
          <button className="btn btn-sm btn-danger-outline" onClick={onClearAll}>
            <Trash2 size={14} /> Xóa tất cả
          </button>
        )}
      </div>

      {mistakeQuestions.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
          <CheckCircle2 size={38} color="var(--success)" />
          <h3 style={{ marginTop: '0.6rem' }}>Tuyệt vời! Bạn chưa có câu sai nào cần xử lý.</h3>
          <p className="muted" style={{ fontSize: '0.88rem' }}>
            Khi làm sai trong Grammar Lab hoặc bài practice, câu hỏi sẽ tự động được gom về đây.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mistakeQuestions.map((q, qIndex) => {
            const chosen = attempts[q.id];
            const isFill = q.type === 'fill' || q.type === 'transform';
            const isCorrect =
              chosen !== undefined &&
              (isFill ? gradeAnswer(q, chosen) : chosen === q.correctIndex);
            const unit = q.unitId || q.unit;
            const isActive = isChoice(q) && !isCorrect && qIndex === Math.min(activeIndex, mistakeQuestions.length - 1);

            return (
              <div
                key={q.id}
                id={`mistake-question-${q.id}`}
                onClick={() => { if (isChoice(q)) setActiveIndex(qIndex); }}
                style={{
                  border: `1px solid ${isActive ? 'var(--primary)' : 'var(--danger)'}`,
                  boxShadow: isActive ? '0 0 0 2px var(--primary-soft)' : undefined,
                  borderRadius: '12px',
                  padding: '1rem',
                  background: 'var(--danger-soft)'
                }}
              >
                <div className="row" style={{ marginBottom: '0.45rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <span className="pill pill-danger">
                    <AlertTriangle size={13} /> Unit {unit}
                  </span>
                  {q.topicTitle && <span className="pill">{q.topicTitle}</span>}
                  {isActive && <span className="pill pill-success">Đang chọn</span>}
                </div>
                <p style={{ fontWeight: 600, margin: '0 0 0.7rem' }}>{q.question}</p>

                {isFill ? (
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <input
                      type="text"
                      placeholder="Type your answer..."
                      value={chosen !== undefined ? String(chosen) : ''}
                      onChange={(e) => handleRetry(q, e.target.value)}
                      style={{
                        flex: '1 1 260px',
                        padding: '0.55rem 0.7rem',
                        borderRadius: '8px',
                        border: '1px solid var(--border)',
                        background: 'var(--surface)'
                      }}
                    />
                  </div>
                ) : (
                  <div className="grid-2" style={{ gap: '0.55rem' }}>
                    {q.options.map((opt, idx) => {
                      let cls = 'option-btn';
                      if (chosen !== undefined) {
                        if (idx === q.correctIndex && isCorrect) cls += ' correct';
                        else if (idx === chosen && !isCorrect) cls += ' wrong';
                      }
                      return (
                        <button
                          key={idx}
                          className={cls}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex(qIndex);
                            handleRetry(q, idx);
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

                {chosen !== undefined && (
                  <p
                    style={{
                      margin: '0.6rem 0 0',
                      fontSize: '0.84rem',
                      color: isCorrect ? 'var(--success)' : 'var(--danger)'
                    }}
                  >
                    {isCorrect
                      ? 'Chính xác! Đã gỡ khỏi Mistake Bank.'
                      : `Vẫn chưa đúng — gợi ý: ${q.explanationVi || q.explanation}`}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      <QuizShortcutGuide
        keys={keys}
        onChangeKey={updateKey}
        onResetKeys={resetKeys}
        navKeys={navKeys}
        onChangeNavKey={updateNavKey}
        storageKey="connectivity3_mistakes_guide_hidden"
        extraNotes={[
          'Mistake Bank: câu đang chọn có viền sáng; bấm phím để chọn lại đáp án, đúng sẽ tự gỡ khỏi danh sách lỗi.',
          `Dùng ${formatKeyLabel(navKeys.prev)} / ${formatKeyLabel(navKeys.next)} để chuyển giữa các câu sai.`
        ]}
      />
    </div>
  );
}
