import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  RotateCcw,
  Settings,
  Star,
  Volume2,
  X
} from 'lucide-react';
import { speakEnglish } from '../utils/speech';
import { shuffleArray } from '../utils/random';

const stripVietnamese = (value) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

const normalizeEn = (value) =>
  stripVietnamese(value)
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const compactEn = (value) => normalizeEn(value).replace(/[\s'-]/g, '');

const normalizeVi = (value) =>
  stripVietnamese(value)
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const editDistance = (a, b) => {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      row[j] = Math.min(
        prev[j] + 1,
        row[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    prev = row;
  }
  return prev[b.length];
};

const isEnglishMatch = (answer, item) => {
  const typed = compactEn(answer);
  if (!typed) return false;
  const targets = [item.word, item.collocation]
    .filter(Boolean)
    .map(compactEn)
    .filter(Boolean);
  return targets.some((target) => {
    if (typed === target) return true;
    const tolerance =
      target.length <= 4 ? 0 : target.length <= 7 ? 1 : target.length <= 12 ? 2 : 3;
    return editDistance(typed, target) <= tolerance;
  });
};

const isVietnameseMatch = (answer, item) => {
  const typed = normalizeVi(answer);
  if (!typed) return false;
  const full = normalizeVi(item.meaningVi);
  if (!full) return false;
  if (typed === full) return true;
  if (full.includes(typed) && typed.length >= 4) return true;
  if (typed.includes(full) && full.length >= 4) return true;

  const expectedTokens = [...new Set(full.split(' ').filter((t) => t.length >= 2))];
  const typedTokens = [...new Set(typed.split(' ').filter((t) => t.length >= 2))];
  if (!expectedTokens.length) return false;
  const hits = expectedTokens.filter((token) =>
    typedTokens.some((t) => t === token || (token.length >= 4 && t.includes(token)) || (t.length >= 4 && token.includes(t)))
  ).length;
  return hits / expectedTokens.length >= 0.5;
};

const hasRealCollocation = (item) =>
  Boolean(item.collocation) &&
  item.collocation !== item.word &&
  !/^Unit \d+\s*[•·-]?\s*Vocabulary$/i.test(item.collocation);

const hasRealExample = (item) =>
  Boolean(item.example) &&
  !/is a key term related to|Understanding what is .* is essential when discussing/i.test(item.example);

const hintFor = (word) =>
  word
    .split(/(\s+|-)/)
    .map((part) => (/\s/.test(part) || part === '-' ? part : `${part[0]}${'_'.repeat(Math.max(0, part.length - 1))}`))
    .join('');

export default function VocabTyping({
  items = [],
  unitLabel = 'Tất cả Units',
  knownVocabIds = [],
  onToggleKnown,
  sessionKey = 'all'
}) {
  const [direction, setDirection] = useState('vi-en'); // vi-en: hiện nghĩa, gõ từ | en-vi: hiện từ, gõ nghĩa
  const [cursor, setCursor] = useState(0);
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null); // correct | wrong | reveal
  const [missed, setMissed] = useState([]);
  const [showHint, setShowHint] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [skipKnown, setSkipKnown] = useState(false);
  const [includeExpressions, setIncludeExpressions] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [stats, setStats] = useState({ correct: 0, wrong: 0, streak: 0, bestStreak: 0 });
  const inputRef = useRef(null);

  const pool = useMemo(() => {
    const seen = new Set();
    return items.filter((item) => {
      if (!includeExpressions && (item.pos === 'expression' || /\.\.\.|…/.test(item.word))) {
        return false;
      }
      const key = item.word.toLowerCase().replace(/\s+/g, ' ').trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return !skipKnown || !knownVocabIds.includes(item.id);
    });
  }, [items, skipKnown, includeExpressions, knownVocabIds]);
  const poolKey = `${sessionKey}|${items.length}|${skipKnown}|${includeExpressions ? 'exp' : 'noexp'}`;

  const [queue, setQueue] = useState(() => shuffleArray(pool));

  const startSession = () => {
    setQueue(shuffleArray(pool));
    setCursor(0);
    setInput('');
    setResult(null);
    setMissed([]);
    setShowHint(false);
    setStats({ correct: 0, wrong: 0, streak: 0, bestStreak: 0 });
    setTimeout(() => inputRef.current?.focus(), 30);
  };

  useEffect(() => {
    setQueue(pool.length ? shuffleArray(pool) : []);
    setCursor(0);
    setInput('');
    setResult(null);
    setMissed([]);
    setShowHint(false);
    setStats({ correct: 0, wrong: 0, streak: 0, bestStreak: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [poolKey]);

  const current = queue[cursor] || null;
  const total = queue.length;
  const finished = total > 0 && cursor >= total;
  const answeredPct = total > 0 ? Math.round((cursor / total) * 100) : 0;
  const segments = Math.min(24, Math.max(total, 1));
  const isKnown = current ? knownVocabIds.includes(current.id) : false;

  const prompt =
    direction === 'vi-en' ? (current ? current.meaningVi : '') : current ? current.word : '';

  const submit = (event) => {
    event?.preventDefault();
    if (!current) return;
    if (result) {
      next();
      return;
    }
    if (!input.trim()) {
      inputRef.current?.focus();
      return;
    }
    const ok =
      direction === 'vi-en'
        ? isEnglishMatch(input, current)
        : isVietnameseMatch(input, current);

    if (ok) {
      setResult('correct');
      setStats((prev) => {
        const streak = prev.streak + 1;
        return {
          correct: prev.correct + 1,
          wrong: prev.wrong,
          streak,
          bestStreak: Math.max(prev.bestStreak, streak)
        };
      });
    } else {
      setResult('wrong');
      setMissed((prev) => (prev.some((item) => item.id === current.id) ? prev : [...prev, current]));
      setStats((prev) => ({ ...prev, wrong: prev.wrong + 1, streak: 0 }));
    }
  };

  const next = () => {
    setCursor((c) => c + 1);
    setInput('');
    setResult(null);
    setShowHint(false);
    setTimeout(() => inputRef.current?.focus(), 30);
  };

  useEffect(() => {
    if (!autoSpeak || finished || !current?.word) return;
    speakEnglish(current.word);
  }, [autoSpeak, finished, cursor, current?.word, direction]);

  useEffect(() => {
    if (finished || !current || !result) return undefined;
    const handleKeyDown = (event) => {
      if (event.key !== 'Enter' || event.repeat || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      event.preventDefault();
      next();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, finished, cursor, total]);

  const skip = () => {
    if (!current) return;
    setResult('reveal');
    setMissed((prev) => (prev.some((item) => item.id === current.id) ? prev : [...prev, current]));
    setStats((prev) => ({ ...prev, wrong: prev.wrong + 1, streak: 0 }));
  };

  const retryMissed = () => {
    setQueue(shuffleArray(missed));
    setCursor(0);
    setMissed([]);
    setInput('');
    setResult(null);
    setShowHint(false);
    setStats({ correct: 0, wrong: 0, streak: 0, bestStreak: 0 });
    setTimeout(() => inputRef.current?.focus(), 30);
  };

  if (items.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <h3 style={{ marginTop: 0 }}>Chưa có từ nào trong bộ lọc này</h3>
        <p className="muted">Chọn Unit khác hoặc bỏ lọc “chỉ từ chưa thuộc”.</p>
      </div>
    );
  }

  if (!finished && !current) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <h3 style={{ marginTop: 0 }}>Bộ này không còn từ nào để gõ</h3>
        <p className="muted" style={{ marginBottom: '0.8rem' }}>
          Tất cả từ đã được đánh dấu thuộc, hoặc bộ lọc hiện chỉ còn mẫu câu giao tiếp đang bị ẩn.
        </p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <button className="btn btn-sm" onClick={() => setSkipKnown(false)}>
            Bỏ lọc “đã thuộc”
          </button>
          <button className="btn btn-sm" onClick={() => setIncludeExpressions(true)}>
            Hiện mẫu câu giao tiếp
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    const answered = stats.correct + stats.wrong;
    const accuracy = answered > 0 ? Math.round((stats.correct / answered) * 100) : 0;
    return (
      <div className="typing-wrap">
        <div className="card typing-card">
          <div style={{ textAlign: 'center' }}>
            <p className="muted" style={{ margin: 0, fontSize: '0.85rem' }}>
              {unitLabel}
            </p>
            <h2 style={{ margin: '0.35rem 0 0.15rem' }}>Xong {total} từ</h2>
            <div style={{ fontSize: '2.4rem', fontWeight: 800, color: accuracy >= 70 ? 'var(--success)' : 'var(--danger)' }}>
              {accuracy}%
            </div>
            <p className="muted" style={{ marginTop: 0 }}>
              Đúng {stats.correct} · Sai {stats.wrong} · Chuỗi đúng dài nhất {stats.bestStreak}
            </p>
          </div>

          {missed.length > 0 && (
            <div style={{ marginTop: '1rem' }}>
              <h4 style={{ margin: '0 0 0.5rem' }}>Cần ôn lại ({missed.length} từ)</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '280px', overflowY: 'auto' }}>
                {missed.map((item) => (
                  <div key={item.id} className="typing-miss-row">
                    <div>
                      <strong>{item.word}</strong>{' '}
                      <span className="muted" style={{ fontSize: '0.85rem' }}>
                        {item.pos ? `(${item.pos}) · ` : ''}
                        {item.meaningVi}
                      </span>
                    </div>
                    <button
                      className="btn btn-sm"
                      onClick={() => speakEnglish(item.word)}
                      title="Nghe phát âm"
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="row" style={{ marginTop: '1.1rem', justifyContent: 'center' }}>
            {missed.length > 0 && (
              <button className="btn btn-primary" onClick={retryMissed}>
                <RotateCcw size={15} /> Luyện lại từ sai
              </button>
            )}
            <button className="btn" onClick={startSession}>
              <RotateCcw size={15} /> Làm lại cả bộ
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="typing-wrap">
      <div className="typing-topbar">
        <div className="typing-progress" aria-label={`Tiến độ ${answeredPct}%`}>
          {Array.from({ length: segments }).map((_, index) => {
            const segmentEnd = Math.ceil(((index + 1) / segments) * total);
            const segmentStart = Math.floor((index / segments) * total);
            return (
              <span
                key={index}
                className={`typing-seg ${cursor >= segmentEnd ? 'done' : cursor > segmentStart ? 'active' : ''}`}
              />
            );
          })}
        </div>
        <span className="typing-remaining">Còn {Math.max(0, total - cursor)} từ</span>
      </div>

      <div className="card typing-card">
        <div className="typing-toolbar">
          <button
            className="typing-pill"
            onClick={() => {
              setDirection((d) => (d === 'vi-en' ? 'en-vi' : 'vi-en'));
              setInput('');
              setResult(null);
              setShowHint(false);
              setTimeout(() => inputRef.current?.focus(), 30);
            }}
            title="Đổi chiều hỏi đáp"
          >
            {direction === 'vi-en' ? 'Việt → Anh' : 'Anh → Việt'}
          </button>

          <label className="typing-switch" title="Bật/tắt gợi ý">
            <input type="checkbox" checked={showHint} onChange={(e) => setShowHint(e.target.checked)} />
            <span className="typing-switch-track" />
            <span className="typing-switch-label">Gợi ý</span>
          </label>

          <div className="row" style={{ marginLeft: 'auto', gap: '0.35rem' }}>
            <button
              className="typing-icon-btn"
              onClick={() => current && speakEnglish(current.word)}
              title="Nghe phát âm"
            >
              <Volume2 size={18} />
            </button>
            <button
              className={`typing-icon-btn ${isKnown ? 'is-on' : ''}`}
              onClick={() => current && onToggleKnown?.(current.id)}
              title={isKnown ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc'}
            >
              <Star size={18} fill={isKnown ? 'currentColor' : 'none'} />
            </button>
            <button
              className="typing-icon-btn"
              onClick={() => setShowSettings((s) => !s)}
              title="Cài đặt"
            >
              <Settings size={18} />
            </button>
          </div>
        </div>

        {showSettings && (
          <div className="typing-settings">
            <label className="row" style={{ gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
              <input type="checkbox" checked={skipKnown} onChange={(e) => setSkipKnown(e.target.checked)} />
              Bỏ qua từ đã đánh dấu thuộc
            </label>
            <label className="row" style={{ gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
              <input
                type="checkbox"
                checked={includeExpressions}
                onChange={(e) => setIncludeExpressions(e.target.checked)}
              />
              Gồm cả mẫu câu giao tiếp (mặc định ẩn)
            </label>
            <label className="row" style={{ gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
              <input
                type="checkbox"
                checked={autoSpeak}
                onChange={(e) => setAutoSpeak(e.target.checked)}
              />
              Tự động đọc khi từ mới xuất hiện
            </label>
            <span className="muted" style={{ fontSize: '0.82rem' }}>
              {direction === 'vi-en'
                ? 'Bạn gõ từ tiếng Anh, không phân biệt hoa thường, chấp nhận lỗi gõ nhỏ.'
                : 'Bạn gõ nghĩa tiếng Việt, không cần dấu, chấm theo từ khóa.'}
            </span>
          </div>
        )}

        <div style={{ marginTop: '0.6rem' }}>
          <div className="typing-meta">
            <span>Unit {current.unit}</span>
            {current.category === 'phrase' && <span>cụm từ</span>}
            {isKnown && <span className="typing-known">đã thuộc</span>}
          </div>

          <div className={`typing-prompt ${direction === 'vi-en' ? 'is-vi' : ''}`}>{prompt}</div>

          {direction === 'en-vi' && current.ipa && (
            <div className="typing-ipa">{current.ipa}</div>
          )}

          {direction === 'vi-en' && (
            <div className="typing-ipa">
              {current.ipa ? `${current.pos} · ${current.ipa}` : current.pos}
            </div>
          )}

          {showHint && direction === 'vi-en' && (
            <div className="typing-hint">
              <Eye size={14} /> {hintFor(current.word)}
            </div>
          )}
          {showHint && direction === 'en-vi' && (
            <div className="typing-hint">
              <Eye size={14} /> {hintFor(current.meaningVi)}
            </div>
          )}
        </div>

        <form onSubmit={submit} style={{ marginTop: '1rem' }}>
          <input
            ref={inputRef}
            type="text"
            className={`typing-input ${result === 'correct' ? 'is-correct' : result ? 'is-wrong' : ''}`}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (result === 'wrong') setResult(null);
            }}
            placeholder={direction === 'vi-en' ? 'Nhập từ tiếng Anh...' : 'Nhập nghĩa tiếng Việt...'}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            disabled={result === 'correct'}
          />

          {result === 'correct' && (
            <div className="typing-feedback is-correct">
              <div className="row" style={{ gap: '0.4rem', fontWeight: 700 }}>
                <Check size={16} /> Chính xác
              </div>
              <div style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>
                <strong>{current.word}</strong>
                {current.ipa ? ` ${current.ipa}` : ''} · {current.meaningVi}
              </div>
              {hasRealExample(current) && (
                <div className="muted" style={{ fontSize: '0.86rem', marginTop: '0.3rem' }}>
                  “{current.example}”
                </div>
              )}
              <button type="button" className="btn btn-primary" style={{ marginTop: '0.6rem' }} onClick={next} title="Nhấn Enter để qua từ tiếp theo">
                Tiếp (Enter) <ArrowRight size={15} />
              </button>
            </div>
          )}

          {(result === 'wrong' || result === 'reveal') && (
            <div className="typing-feedback is-wrong">
              <div className="row" style={{ gap: '0.4rem', fontWeight: 700 }}>
                <X size={16} /> {result === 'reveal' ? 'Đáp án' : 'Chưa đúng'}
              </div>
              <div style={{ fontSize: '0.95rem', marginTop: '0.3rem' }}>
                <strong>{current.word}</strong>
                {current.ipa ? ` ${current.ipa}` : ''} · {current.meaningVi}
              </div>
              {hasRealCollocation(current) && (
                <div style={{ fontSize: '0.86rem', color: 'var(--success)', marginTop: '0.2rem' }}>
                  Collocation: <strong>{current.collocation}</strong>
                </div>
              )}
              {hasRealExample(current) && (
                <div className="muted" style={{ fontSize: '0.86rem', marginTop: '0.3rem' }}>
                  “{current.example}”
                </div>
              )}
              <button type="button" className="btn btn-primary" style={{ marginTop: '0.6rem' }} onClick={next} title="Nhấn Enter để qua từ tiếp theo">
                Tiếp (Enter) <ArrowRight size={15} />
              </button>
            </div>
          )}

          {!result && (
            <div className="typing-actions">
              <button type="submit" className="btn btn-primary">
                Kiểm tra
              </button>
              <button type="button" className="btn" onClick={skip}>
                Tôi không biết
              </button>
            </div>
          )}
        </form>

        <div className="typing-foot">
          <span>
            Đúng {stats.correct} · Sai {stats.wrong}
            {stats.streak >= 2 ? ` · Chuỗi ${stats.streak}` : ''}
          </span>
          <span>
            {cursor + 1} / {total}
          </span>
        </div>
      </div>
    </div>
  );
}
