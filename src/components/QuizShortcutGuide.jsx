import React, { useState } from 'react';
import { Eye, EyeOff, Keyboard, RotateCcw } from 'lucide-react';
import { DEFAULT_QUIZ_KEYS } from '../utils/quizKeys';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizShortcutGuide({
  keys,
  onChangeKey,
  onResetKeys,
  storageKey = 'connectivity3_guide_hidden',
  extraNotes = []
}) {
  const [hidden, setHidden] = useState(() => {
    try { return localStorage.getItem(storageKey) === '1'; } catch { return false; }
  });

  const toggle = () => {
    setHidden((prev) => {
      const next = !prev;
      try { localStorage.setItem(storageKey, next ? '1' : '0'); } catch { /* Storage can be disabled. */ }
      return next;
    });
  };

  return (
    <div className="card" style={{ background: 'var(--surface-alt)' }}>
      <div className="row" style={{ justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div className="row" style={{ gap: '0.45rem' }}>
          <Keyboard size={17} />
          <strong>Hướng dẫn làm bài &amp; phím tắt</strong>
        </div>
        <button className="btn btn-sm" onClick={toggle} aria-expanded={!hidden}>
          {hidden ? <Eye size={14} /> : <EyeOff size={14} />}
          {hidden ? 'Hiện hướng dẫn' : 'Ẩn hướng dẫn'}
        </button>
      </div>

      {!hidden && (
        <div style={{ marginTop: '0.7rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.86rem' }}>
          <ul style={{ margin: 0, paddingLeft: '1.15rem', lineHeight: 1.7 }}>
            <li>Chọn đáp án trắc nghiệm bằng chuột hoặc bấm phím tắt tương ứng với A, B, C, D.</li>
            <li>
              Phím mặc định:{' '}
              <strong>1 → A · 2 → B · 3 → C · 4 → D</strong>. Câu đang làm có viền sáng; sau khi trả lời sẽ tự chuyển sang câu chưa làm tiếp theo.
            </li>
            <li>Câu điền từ / viết lại câu: gõ đầy đủ nội dung rồi bấm <strong>Kiểm tra đáp án</strong> (hoặc nhấn Enter) — hệ thống mới chấm, không chấm khi bạn vừa gõ ký tự đầu tiên.</li>
            <li>Khi con trỏ đang ở trong ô nhập câu trả lời, phím tắt trắc nghiệm tạm thời không kích hoạt để bạn gõ tự nhiên.</li>
            {extraNotes.map((note) => <li key={note}>{note}</li>)}
          </ul>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.6rem' }}>
            <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <strong>Tùy chỉnh phím tắt trắc nghiệm</strong>
              <button className="btn btn-sm" onClick={onResetKeys}>
                <RotateCcw size={13} /> Đặt lại {DEFAULT_QUIZ_KEYS.join('-')}
              </button>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {LETTERS.map((letter, index) => (
                <label key={letter} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span className="pill">Đáp án {letter}</span>
                  <input
                    type="text"
                    maxLength={1}
                    value={(keys[index] || '').toUpperCase()}
                    aria-label={`Phím cho đáp án ${letter}`}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => onChangeKey(index, e.target.value)}
                    style={{
                      width: 44,
                      textAlign: 'center',
                      fontWeight: 700,
                      padding: '0.35rem 0.3rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      background: 'var(--surface)',
                      color: 'var(--text)',
                      font: 'inherit'
                    }}
                  />
                </label>
              ))}
            </div>
            <p className="muted" style={{ margin: '0.4rem 0 0', fontSize: '0.78rem' }}>
              Mỗi phím là 1 ký tự (vd: 1, 2, 3, 4 hoặc a, b, c, d). Lưu tự động trên máy này.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
