import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Clipboard, Clock, LoaderCircle, Play, Trophy, Users } from 'lucide-react';
import { useQuizKeys, matchOptionKey, matchNavKey, formatKeyLabel } from '../utils/quizKeys';
import QuizShortcutGuide from './QuizShortcutGuide';
import {
  COMPETITION_CATEGORIES,
  buildCompetitionDeck,
  scoreWritingCompetition
} from '../utils/competition';
import {
  clearCompetitionInviteUrl,
  competitionInviteUrl,
  createCompetitionRoom,
  joinCompetitionRoom,
  saveCompetitionAttempt,
  subscribeCompetitionAttempts
} from '../utils/firebaseCompetition';

const makeAttemptId = () => globalThis.crypto?.randomUUID?.()
  || `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;

function getFirebaseHelp(error) {
  const code = error?.code || '';
  if (code.includes('auth/operation-not-allowed')) {
    return 'Firebase đang tắt đăng nhập ẩn danh. Hãy bật Authentication → Sign-in method → Anonymous trong dự án Firebase.';
  }
  if (code.includes('permission-denied') || code.includes('firestore/permission-denied')) {
    return 'Firestore đã kết nối nhưng từ chối quyền. Hãy tạo Firestore Database và áp dụng tệp firestore.rules đi kèm source.';
  }
  if (code.includes('unavailable') || code.includes('network')) {
    return 'Không kết nối được Firebase lúc này. Kiểm tra mạng hoặc thử lại sau.';
  }
  return error?.message || 'Không kết nối được Firebase. Kiểm tra Firestore, Anonymous Auth và quy tắc bảo mật.';
}

function formatTime(seconds) {
  const total = Math.max(0, Math.floor(seconds || 0));
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function sortAttempts(items) {
  return [...items].sort((a, b) => (b.pct || 0) - (a.pct || 0)
    || (b.score || 0) - (a.score || 0)
    || (a.timeSec || 0) - (b.timeSec || 0)
    || (a.submittedAt?.toMillis?.() || 0) - (b.submittedAt?.toMillis?.() || 0));
}

function summarizeAttempts(items) {
  const best = new Map();
  for (const attempt of items) {
    const key = attempt.uid || attempt.name || attempt.id;
    const current = best.get(key);
    if (!current) {
      best.set(key, { ...attempt, attempts: 1 });
      continue;
    }
    const better = (attempt.pct || 0) > (current.pct || 0)
      || ((attempt.pct || 0) === (current.pct || 0) && (attempt.timeSec || 0) < (current.timeSec || 0));
    best.set(key, {
      ...(better ? attempt : current),
      attempts: current.attempts + 1
    });
  }
  return sortAttempts([...best.values()]);
}

export default function CompetitionHub({ studentName = '', initialRoomCode = '', initialCategory = '' }) {
  const [category, setCategory] = useState(
    initialCategory && COMPETITION_CATEGORIES.some((item) => item.id === initialCategory)
      ? initialCategory
      : 'vocabulary'
  );
  const [unit, setUnit] = useState('all');
  const [questionCount, setQuestionCount] = useState(10);
  const [displayName, setDisplayName] = useState(() => {
    if (studentName) return studentName;
    try { return localStorage.getItem('connectivity3-display-name') || ''; } catch { return ''; }
  });
  const [boardMode, setBoardMode] = useState('best');
  const [joinCode, setJoinCode] = useState(initialRoomCode || '');
  const [room, setRoom] = useState(null);
  const [stage, setStage] = useState('setup');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [attempts, setAttempts] = useState([]);
  const [deck, setDeck] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [result, setResult] = useState(null);
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);
  const [attemptId, setAttemptId] = useState('');
  const [attemptRecord, setAttemptRecord] = useState(null);
  const autoJoinStarted = useRef(false);
  const { keys, updateKey, resetKeys, navKeys, updateNavKey } = useQuizKeys();

  const activeCategory = COMPETITION_CATEGORIES.find((item) => item.id === room?.category);
  const currentQuestion = deck[currentIndex];
  const rankedAttempts = useMemo(() => sortAttempts(attempts), [attempts]);
  const bestAttempts = useMemo(() => summarizeAttempts(attempts), [attempts]);
  const averagePct = useMemo(() => {
    if (!attempts.length) return 0;
    return Math.round(attempts.reduce((sum, item) => sum + (item.pct || 0), 0) / attempts.length);
  }, [attempts]);

  useEffect(() => {
    if (studentName && !displayName) setDisplayName(studentName);
  }, [studentName, displayName]);

  useEffect(() => {
    if (!displayName.trim()) return;
    try { localStorage.setItem('connectivity3-display-name', displayName.trim().slice(0, 32)); } catch { /* Storage can be disabled. */ }
  }, [displayName]);

  useEffect(() => {
    if (initialCategory && COMPETITION_CATEGORIES.some((item) => item.id === initialCategory)) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    if (!initialRoomCode || autoJoinStarted.current) return;
    autoJoinStarted.current = true;
    setJoinCode(initialRoomCode);
    handleJoinRoom(initialRoomCode);
    // The invite code is intentionally read only once when this screen opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialRoomCode]);

  useEffect(() => {
    if (!room?.code) return undefined;
    let active = true;
    let unsubscribe;
    subscribeCompetitionAttempts(room.code, (items) => {
      if (active) setAttempts(items);
    }, (subscriptionError) => {
      if (active) setError(getFirebaseHelp(subscriptionError));
    }).then((stop) => {
      if (active) unsubscribe = stop;
      else stop();
    }).catch((subscriptionError) => {
      if (active) setError(getFirebaseHelp(subscriptionError));
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [room?.code]);

  useEffect(() => {
    if (stage !== 'challenge') return undefined;
    const id = window.setInterval(() => setElapsed(Math.floor((Date.now() - startedAt) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, [stage, startedAt]);

  useEffect(() => {
    if (stage !== 'challenge' || !room || room.category === 'writing' || !currentQuestion) return undefined;
    const handleKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target?.isContentEditable) return;
      const nav = matchNavKey(event, navKeys);
      if (nav) {
        event.preventDefault();
        setCurrentIndex((value) => Math.max(0, Math.min(deck.length - 1, value + (nav === 'next' ? 1 : -1))));
        return;
      }
      const optionIndex = matchOptionKey(event, keys);
      if (optionIndex >= 0) {
        if (!Array.isArray(currentQuestion.choices) || optionIndex >= currentQuestion.choices.length) return;
        event.preventDefault();
        setAnswers((previous) => ({ ...previous, [currentIndex]: optionIndex }));
        return;
      }
      if (event.key === 'Enter' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        if (currentIndex < deck.length - 1) {
          setCurrentIndex((value) => value + 1);
        } else if (Object.keys(answers).length === deck.length) {
          finishChoiceQuiz();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  async function handleCreateRoom(overrides = {}) {
    if (!displayName.trim()) {
      setError('Nhập tên hiển thị để bạn bè nhận ra kết quả của bạn.');
      return;
    }
    const nextCategory = overrides.category || category;
    const nextUnit = overrides.unit || unit;
    const nextQuestionCount = overrides.questionCount || questionCount;
    setBusy(true);
    setError('');
    try {
      const nextRoom = await createCompetitionRoom({ category: nextCategory, unit: nextUnit, questionCount: nextCategory === 'writing' ? 1 : Number(nextQuestionCount) });
      setCategory(nextCategory);
      setUnit(nextUnit);
      setQuestionCount(nextQuestionCount);
      setRoom(nextRoom);
      setStage('lobby');
      setAttempts([]);
      setJoinCode(nextRoom.code);
      window.history.replaceState({}, '', competitionInviteUrl(nextRoom.code));
    } catch (createError) {
      setError(getFirebaseHelp(createError));
    } finally {
      setBusy(false);
    }
  }

  async function handleJoinRoom(code = joinCode) {
    if (!displayName.trim()) {
      setError('Nhập tên hiển thị trước khi vào phòng.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const joinedRoom = await joinCompetitionRoom(code);
      setRoom(joinedRoom);
      setCategory(joinedRoom.category);
      setUnit(joinedRoom.unit || 'all');
      setQuestionCount(joinedRoom.questionCount || 10);
      setStage('lobby');
      setAttempts([]);
      setJoinCode(joinedRoom.code);
      window.history.replaceState({}, '', competitionInviteUrl(joinedRoom.code));
    } catch (joinError) {
      setError(getFirebaseHelp(joinError));
    } finally {
      setBusy(false);
    }
  }

  function startChallenge() {
    if (!room) return;
    const questions = buildCompetitionDeck({
      category: room.category,
      unit: room.unit || 'all',
      questionCount: room.questionCount || 10,
      roomCode: room.code
    });
    if (!questions.length) {
      setError('Chưa có đủ câu hỏi cho lựa chọn này. Hãy mở phòng mới với Unit khác.');
      return;
    }
    setDeck(questions);
    setCurrentIndex(0);
    setAnswers({});
    setP1('');
    setP2('');
    setElapsed(0);
    setStartedAt(Date.now());
    setResult(null);
    setSaveError('');
    setAttemptRecord(null);
    setAttemptId(makeAttemptId());
    setStage('challenge');
    setError('');
  }

  async function persistResult(record) {
    if (!room || !attemptId) return;
    setSaving(true);
    setSaveError('');
    try {
      await saveCompetitionAttempt(room.code, { ...record, name: displayName }, attemptId);
    } catch (saveFailure) {
      setSaveError(getFirebaseHelp(saveFailure));
    } finally {
      setSaving(false);
    }
  }

  async function finishChoiceQuiz() {
    const correct = deck.reduce((sum, question, index) => sum + (answers[index] === question.correctIndex ? 1 : 0), 0);
    const total = deck.length;
    const record = {
      category: room.category,
      unit: room.unit || 'all',
      score: correct,
      total,
      pct: total ? (correct / total) * 100 : 0,
      timeSec: elapsed
    };
    setResult(record);
    setAttemptRecord(record);
    setStage('result');
    await persistResult(record);
  }

  async function finishWriting() {
    if (!p1.trim() || !p2.trim()) {
      setError('Hãy hoàn thành cả hai đoạn trước khi gửi kết quả.');
      return;
    }
    if (p1.trim().split(/\n\s*\n/).length > 1 || p2.trim().split(/\n\s*\n/).length > 1) {
      setError('Mỗi ô chỉ dành cho một đoạn. Hãy giữ bài viết đúng hai đoạn.');
      return;
    }
    const rubric = scoreWritingCompetition(p1, p2);
    const record = {
      category: room.category,
      unit: room.unit || 'all',
      score: rubric.score,
      total: rubric.total,
      pct: (rubric.score / rubric.total) * 100,
      timeSec: elapsed,
      rubric: rubric.checks
    };
    setResult(record);
    setAttemptRecord(record);
    setStage('result');
    await persistResult(record);
  }

  async function retrySave() {
    if (attemptRecord) await persistResult(attemptRecord);
  }

  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(competitionInviteUrl(room.code));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError('Không thể tự sao chép liên kết. Bạn vẫn có thể chép mã phòng bên dưới.');
    }
  }

  function backToSetup() {
    setStage('setup');
    setRoom(null);
    setDeck([]);
    setAttempts([]);
    setResult(null);
    setError('');
    clearCompetitionInviteUrl();
  }

  return (
    <div className="competition-hub" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <section className="card">
        <div className="section-header">
          <div>
            <span className="pill pill-primary"><Users size={14} /> Thi đấu cùng lớp</span>
            <h1 style={{ marginTop: '0.55rem' }}>Phòng thi & bảng xếp hạng</h1>
            <p className="muted" style={{ margin: 0, maxWidth: 760 }}>
              Tạo phòng, gửi mã cho bạn bè và xem điểm từng lượt cập nhật trực tiếp. Có Từ vựng, Ngữ pháp, Đọc hiểu, Writing theo rubric và Thi hỗn hợp.
            </p>
          </div>
          {room && <span className="pill pill-success">Phòng {room.code}</span>}
        </div>

        {stage === 'setup' && (
          <div>
            <div className="row" style={{ marginBottom: '0.9rem' }}>
              <span className="muted" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Tạo nhanh phòng 10 câu:</span>
              {COMPETITION_CATEGORIES.map((item) => (
                <button
                  key={item.id}
                  className="btn btn-sm"
                  onClick={() => handleCreateRoom({ category: item.id })}
                  disabled={busy}
                >
                  <Play size={13} /> {item.title}
                </button>
              ))}
            </div>
            <div className="grid-2">
            <div className="card" style={{ background: 'var(--surface-alt)' }}>
              <h2 style={{ fontSize: '1.1rem' }}>Tạo phòng mới</h2>
              <label className="field-label" htmlFor="competition-name">Tên hiển thị</label>
              <input id="competition-name" value={displayName} maxLength={32} onChange={(event) => setDisplayName(event.target.value)} placeholder="Tên bạn bè sẽ thấy" />
              <label className="field-label" htmlFor="competition-category">Nội dung thi</label>
              <select id="competition-category" value={category} onChange={(event) => setCategory(event.target.value)}>
                {COMPETITION_CATEGORIES.map((item) => <option value={item.id} key={item.id}>{item.title}</option>)}
              </select>
              <div className="grid-2" style={{ marginTop: '0.65rem' }}>
                <div>
                  <label className="field-label" htmlFor="competition-unit">Unit</label>
                  <select id="competition-unit" value={unit} onChange={(event) => setUnit(event.target.value)}>
                    <option value="all">Tất cả Units</option>
                    {Array.from({ length: 10 }, (_, index) => <option value={index + 1} key={index}>Unit {index + 1}</option>)}
                  </select>
                </div>
                <div>
                  <label className="field-label" htmlFor="competition-count">Số câu</label>
                  <select id="competition-count" value={questionCount} disabled={category === 'writing'} onChange={(event) => setQuestionCount(Number(event.target.value))}>
                    {[10, 15, 20].map((count) => <option value={count} key={count}>{count} câu</option>)}
                  </select>
                </div>
              </div>
              {category === 'writing' && <p className="muted" style={{ fontSize: '0.82rem' }}>Writing dùng một đề chung và chấm 10 tiêu chí về cấu trúc, độ dài, liên kết, ví dụ và câu Overall. Bảng chỉ lưu điểm, không lưu bài viết.</p>}
              <button className="btn btn-primary" style={{ marginTop: '0.75rem' }} onClick={() => handleCreateRoom()} disabled={busy}>
                {busy ? <LoaderCircle size={16} className="spin" /> : <Play size={16} />} Tạo phòng thi
              </button>
            </div>
            <div className="card">
              <h2 style={{ fontSize: '1.1rem' }}>Vào phòng bạn bè</h2>
              <p className="muted" style={{ fontSize: '0.88rem' }}>Nhập mã phòng hoặc mở liên kết mời. Tất cả người chơi làm cùng một bộ câu hỏi đã được trộn giống nhau.</p>
              <label className="field-label" htmlFor="competition-join-code">Mã phòng</label>
              <div className="row">
                <input id="competition-join-code" value={joinCode} onChange={(event) => setJoinCode(event.target.value.toUpperCase())} placeholder="C3-AB12" maxLength={16} />
                <button className="btn btn-primary" onClick={() => handleJoinRoom()} disabled={busy}>{busy ? 'Đang vào…' : 'Vào phòng'}</button>
              </div>
              <p className="muted" style={{ fontSize: '0.82rem', marginTop: '1rem' }}>Mỗi lượt thi lưu tên, nội dung, điểm, phần trăm và thời gian để xếp hạng trong phòng.</p>
            </div>
            </div>
          </div>
        )}

        {stage === 'lobby' && room && (
          <div className="grid-2">
            <div className="card" style={{ background: 'var(--surface-alt)' }}>
              <h2 style={{ fontSize: '1.1rem' }}>Mời bạn vào phòng</h2>
              <p className="muted">Gửi mã hoặc liên kết cho cả lớp. Người chơi mở liên kết, nhập tên, rồi bắt đầu khi sẵn sàng.</p>
              <div className="row">
                <span className="pill pill-primary" style={{ fontSize: '1.1rem' }}>{room.code}</span>
                <button className="btn btn-sm" onClick={copyInvite}><Clipboard size={14} /> {copied ? 'Đã sao chép liên kết' : 'Sao chép liên kết'}</button>
              </div>
              <p className="muted" style={{ fontSize: '0.84rem', overflowWrap: 'anywhere' }}>{competitionInviteUrl(room.code)}</p>
              <p><strong>{activeCategory?.title || room.category}</strong> · {room.unit === 'all' ? 'Tất cả Units' : `Unit ${room.unit}`} · {room.category === 'writing' ? '1 đề' : `${room.questionCount} câu`}</p>
              <div className="row">
                <button className="btn btn-primary" onClick={startChallenge}><Play size={15} /> Bắt đầu thi</button>
                <button className="btn" onClick={backToSetup}>Rời phòng</button>
              </div>
            </div>
            <Leaderboard
              attempts={rankedAttempts}
              best={bestAttempts}
              mode={boardMode}
              onModeChange={setBoardMode}
              category={activeCategory}
              averagePct={averagePct}
              totalAttempts={attempts.length}
            />
          </div>
        )}

        {stage === 'challenge' && room && (
          <>
          <div className="card" style={{ background: 'var(--surface-alt)' }}>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.8rem' }}>
              <span className="pill pill-primary">{activeCategory?.title || room.category}</span>
              <span className="pill"><Clock size={14} /> {formatTime(elapsed)}</span>
              {room.category !== 'writing' && <span className="pill">Câu {currentIndex + 1}/{deck.length}</span>}
              {room.category !== 'writing' && <span className="pill">Phím: {keys.map((k, i) => `${formatKeyLabel(k)}=${String.fromCharCode(65 + i)}`).join(' · ')} · {formatKeyLabel(navKeys.prev)}/{formatKeyLabel(navKeys.next)} = Câu · Enter = Tiếp theo</span>}
            </div>
            {room.category === 'writing' && deck[0] ? (
              <div>
                <h2 style={{ fontSize: '1.1rem' }}>{deck[0].title}</h2>
                <p>{deck[0].prompt}</p>
                <div className="grid-2">
                  <label>Paragraph 1 — Advantages<textarea className="essay-textarea" value={p1} onChange={(event) => setP1(event.target.value)} placeholder="Write the advantages in one paragraph…" /></label>
                  <label>Paragraph 2 — Disadvantages + Overall<textarea className="essay-textarea" value={p2} onChange={(event) => setP2(event.target.value)} placeholder="Write the disadvantages and end with Overall,…" /></label>
                </div>
                <p className="muted" style={{ fontSize: '0.82rem' }}>Rubric tự động đánh giá cấu trúc B1–B1+, không thay thế nhận xét của giáo viên.</p>
                <button className="btn btn-primary" onClick={finishWriting}>Nộp bài Writing</button>
              </div>
            ) : currentQuestion ? (
              <div>
                {currentQuestion.context && <details style={{ marginBottom: '0.75rem' }}><summary>{currentQuestion.skill === 'reading' ? `Đọc đoạn: ${currentQuestion.passageTitle}` : 'Ngữ cảnh'}</summary><p style={{ whiteSpace: 'pre-line', lineHeight: 1.7 }}>{currentQuestion.context}</p></details>}
                <h2 style={{ fontSize: '1.1rem', whiteSpace: 'pre-line' }}>{currentQuestion.prompt}</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: '0.85rem' }}>
                  {currentQuestion.choices.map((choice, index) => <button className={`option-btn ${answers[currentIndex] === index ? 'selected' : ''}`} aria-pressed={answers[currentIndex] === index} key={`${currentQuestion.id}-${index}`} onClick={() => setAnswers((previous) => ({ ...previous, [currentIndex]: index }))}><strong>{String.fromCharCode(65 + index)}.</strong><span>{choice}</span><span className="pill" style={{ marginLeft: 'auto', fontSize: '0.68rem' }}>{(keys[index] || '?').toUpperCase()}</span></button>)}
                </div>
                <div className="row" style={{ justifyContent: 'space-between', marginTop: '1rem' }}>
                  <button className="btn" disabled={currentIndex === 0} onClick={() => setCurrentIndex((value) => Math.max(0, value - 1))}>Trước</button>
                  {currentIndex < deck.length - 1
                    ? <button className="btn btn-primary" onClick={() => setCurrentIndex((value) => value + 1)}>Tiếp theo</button>
                    : <button className="btn btn-primary" onClick={finishChoiceQuiz} disabled={Object.keys(answers).length !== deck.length}>Nộp và lưu kết quả</button>}
                </div>
                {Object.keys(answers).length < deck.length && <p className="muted" role="status">Còn {deck.length - Object.keys(answers).length} câu chưa trả lời.</p>}
              </div>
            ) : <p>Đang tải câu hỏi…</p>}
          </div>
          {room.category !== 'writing' && (
            <QuizShortcutGuide
              keys={keys}
              onChangeKey={updateKey}
              onResetKeys={resetKeys}
              navKeys={navKeys}
              onChangeNavKey={updateNavKey}
              storageKey="connectivity3_competition_guide_hidden"
              extraNotes={[
                'Trong phòng thi đấu: bấm phím chọn đáp án cho câu hiện tại, bấm Enter để sang câu tiếp theo; ở câu cuối, Enter để nộp bài khi đã trả lời đủ.',
                'Dùng phím câu trước / câu sau để chuyển câu và chọn lại đáp án trước khi nộp.'
              ]}
            />
          )}
          </>
        )}

        {stage === 'result' && room && result && (
          <div className="grid-2">
            <div className="card" style={{ background: 'var(--surface-alt)' }}>
              <span className="pill pill-success"><CheckCircle2 size={14} /> Đã hoàn thành</span>
              <h2 style={{ marginTop: '0.65rem' }}>{result.score}/{result.total} điểm · {Math.round(result.pct)}%</h2>
              <p className="muted">Thời gian: {formatTime(result.timeSec)} · {activeCategory?.title || room.category}</p>
              {saving && <p role="status" className="muted">Đang lưu kết quả lên bảng chung…</p>}
              {saveError && <div className="notice notice-warning" role="alert"><p>{saveError}</p><button className="btn btn-sm" onClick={retrySave} disabled={saving}>Thử lưu lại</button></div>}
              {room.category === 'writing' && result.rubric && <ul>{result.rubric.map((item) => <li key={item.label}>{item.ok ? '✓' : '—'} {item.label}</li>)}</ul>}
              {room.category !== 'writing' && <div className="review-list">{deck.map((question, index) => <div className="card" key={question.id} style={{ marginTop: '0.55rem', padding: '0.75rem' }}><strong>{index + 1}. {question.prompt}</strong><p className="muted" style={{ margin: '0.25rem 0' }}>Bạn chọn: {answers[index] === undefined ? 'Bỏ trống' : question.choices[answers[index]]}</p><p style={{ margin: 0, color: answers[index] === question.correctIndex ? 'var(--success)' : 'var(--danger)' }}>Đáp án: {question.choices[question.correctIndex]}</p></div>)}</div>}
              <div className="row" style={{ marginTop: '0.85rem' }}><button className="btn btn-primary" onClick={startChallenge}>Thi lượt mới</button><button className="btn" onClick={backToSetup}>Về màn hình phòng</button></div>
            </div>
            <Leaderboard
              attempts={rankedAttempts}
              best={bestAttempts}
              mode={boardMode}
              onModeChange={setBoardMode}
              category={activeCategory}
              averagePct={averagePct}
              totalAttempts={attempts.length}
            />
          </div>
        )}

        {error && <div className="notice notice-warning" role="alert" style={{ marginTop: '0.75rem' }}><p>{error}</p>{error.includes('Firestore') || error.includes('Firebase') ? <a href="https://console.firebase.google.com/project/pen401/overview" target="_blank" rel="noreferrer">Mở Firebase Console</a> : null}</div>}
      </section>
    </div>
  );
}

function Leaderboard({ attempts, best, mode, onModeChange, category, averagePct, totalAttempts }) {
  const rows = mode === 'best' ? best : attempts;
  const players = best.length;
  return (
    <section className="card" aria-live="polite">
      <div className="section-header" style={{ marginBottom: '0.6rem' }}>
        <div><h2 style={{ fontSize: '1.1rem' }}><Trophy size={17} /> Bảng xếp hạng trực tiếp</h2><p className="muted" style={{ margin: 0, fontSize: '0.84rem' }}>{category?.title || 'Kết quả từng lượt'} · xếp theo % đúng, thời gian là tiêu chí phụ.</p></div>
        <span className="pill">{players} người chơi</span>
      </div>
      <div className="row" style={{ marginBottom: '0.7rem' }}>
        <button className={`btn btn-sm ${mode === 'best' ? 'btn-primary' : ''}`} onClick={() => onModeChange('best')} aria-pressed={mode === 'best'}>Tốt nhất mỗi người</button>
        <button className={`btn btn-sm ${mode === 'all' ? 'btn-primary' : ''}`} onClick={() => onModeChange('all')} aria-pressed={mode === 'all'}>Mọi lượt ({totalAttempts})</button>
        <span className="pill">Điểm TB {averagePct}%</span>
      </div>
      {rows.length ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {rows.map((attempt, index) => <div key={attempt.id} className="leaderboard-row">
            <strong>#{index + 1} {attempt.name || 'Học viên'}{mode === 'best' && attempt.attempts > 1 ? <span className="muted" style={{ fontWeight: 500 }}> · {attempt.attempts} lượt</span> : null}</strong>
            <span>{attempt.score}/{attempt.total} · {attempt.pct}%</span>
            <span className="muted">{formatTime(attempt.timeSec)}</span>
          </div>)}
        </div>
      ) : <p className="muted" style={{ margin: 0 }}>Chưa có lượt thi. Kết quả sẽ hiện ở đây ngay khi người chơi nộp bài.</p>}
    </section>
  );
}
