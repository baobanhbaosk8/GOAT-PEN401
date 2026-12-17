import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Play, RotateCcw, Swords, Trophy, Users } from 'lucide-react';
import { useQuizKeys, matchOptionKey, formatKeyLabel } from '../utils/quizKeys';
import QuizShortcutGuide from './QuizShortcutGuide';

function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seedStr) {
  let state = hashSeed(seedStr) || 123456789;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function shuffleWithRng(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildBattleDeck(pool, allVocab, count, seedStr) {
  const rng = seedStr ? createRng(seedStr) : Math.random;
  const source = pool.length >= 4 ? pool : allVocab;
  const picked = shuffleWithRng(source, rng).slice(0, Math.min(count, source.length));

  return picked.map((target) => {
    const distractors = shuffleWithRng(
      allVocab.filter((w) => w.id !== target.id && w.meaningVi !== target.meaningVi),
      rng
    ).slice(0, 3);
    const options = shuffleWithRng([target, ...distractors], rng);
    return {
      target,
      options,
      correctIdx: options.findIndex((o) => o.id === target.id)
    };
  });
}

export default function VocabBattle({ allVocab, selectedUnit, playerName }) {
  const [battleMode, setBattleMode] = useState('duel'); // duel | room

  // 1v1 Local Duel state
  const [p1Name, setP1Name] = useState(playerName || 'Player 1');
  const [p2Name, setP2Name] = useState('Player 2');
  const [questionCount, setQuestionCount] = useState(12);
  const [duelActive, setDuelActive] = useState(false);
  const [duelFinished, setDuelFinished] = useState(false);
  const [duelDeck, setDuelDeck] = useState([]);
  const [duelIdx, setDuelIdx] = useState(0);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [lockedPlayers, setLockedPlayers] = useState({ p1: false, p2: false });
  const [roundNotice, setRoundNotice] = useState('');

  // Seeded Room Challenge state
  const [roomCode, setRoomCode] = useState(() => `C3-${Math.floor(1000 + Math.random() * 9000)}`);
  const [roomActive, setRoomActive] = useState(false);
  const [roomFinished, setRoomFinished] = useState(false);
  const [roomDeck, setRoomDeck] = useState([]);
  const [roomIdx, setRoomIdx] = useState(0);
  const [roomScore, setRoomScore] = useState(0);
  const [roomElapsed, setRoomElapsed] = useState(0);
  const [copiedRoomResult, setCopiedRoomResult] = useState(false);
  const [boardInput, setBoardInput] = useState('');
  const [leaderboard, setLeaderboard] = useState([]);
  const { keys, updateKey, resetKeys } = useQuizKeys();

  const pool = useMemo(() => {
    return selectedUnit === 'all' ? allVocab : allVocab.filter((w) => w.unit === selectedUnit);
  }, [allVocab, selectedUnit]);

  const startDuel = () => {
    const deck = buildBattleDeck(pool, allVocab, questionCount, null);
    setDuelDeck(deck);
    setDuelIdx(0);
    setP1Score(0);
    setP2Score(0);
    setLockedPlayers({ p1: false, p2: false });
    setRoundNotice('');
    setDuelFinished(false);
    setDuelActive(true);
  };

  const currentDuelQ = duelDeck[duelIdx] || null;

  const submitDuelChoice = (player, optIdx) => {
    if (!duelActive || duelFinished || !currentDuelQ) return;
    if (lockedPlayers[player]) return;

    const isRight = optIdx === currentDuelQ.correctIdx;
    if (isRight) {
      if (player === 'p1') setP1Score((s) => s + 10);
      else setP2Score((s) => s + 10);

      const winnerLabel = player === 'p1' ? p1Name : p2Name;
      setRoundNotice(`${winnerLabel} trả lời đúng nhanh nhất! (+10đ) — "${currentDuelQ.target.word}"`);
      setLockedPlayers({ p1: true, p2: true });

      setTimeout(() => {
        if (duelIdx + 1 >= duelDeck.length) {
          setDuelActive(false);
          setDuelFinished(true);
        } else {
          setDuelIdx((i) => i + 1);
          setLockedPlayers({ p1: false, p2: false });
          setRoundNotice('');
        }
      }, 850);
    } else {
      if (player === 'p1') setP1Score((s) => Math.max(0, s - 3));
      else setP2Score((s) => Math.max(0, s - 3));

      const nextLocks = { ...lockedPlayers, [player]: true };
      setLockedPlayers(nextLocks);
      const loserLabel = player === 'p1' ? p1Name : p2Name;
      setRoundNotice(`${loserLabel} chọn sai (-3đ)!`);

      if (nextLocks.p1 && nextLocks.p2) {
        setRoundNotice(`Cả 2 đều sai! Đáp án đúng: ${currentDuelQ.target.meaningVi}`);
        setTimeout(() => {
          if (duelIdx + 1 >= duelDeck.length) {
            setDuelActive(false);
            setDuelFinished(true);
          } else {
            setDuelIdx((i) => i + 1);
            setLockedPlayers({ p1: false, p2: false });
            setRoundNotice('');
          }
        }, 1100);
      }
    }
  };

  // Keyboard shortcuts for 1v1 Duel: P1 (1-4), P2 (7-0)
  useEffect(() => {
    if (!duelActive || duelFinished) return;
    const onKeyDown = (e) => {
      const p1Keys = { '1': 0, '2': 1, '3': 2, '4': 3 };
      const p2Keys = { '7': 0, '8': 1, '9': 2, '0': 3 };
      if (e.key in p1Keys) submitDuelChoice('p1', p1Keys[e.key]);
      if (e.key in p2Keys) submitDuelChoice('p2', p2Keys[e.key]);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Keyboard shortcuts for the room challenge (same configurable keys as other quizzes)
  useEffect(() => {
    if (battleMode !== 'room' || !roomActive || !roomDeck[roomIdx]) return undefined;
    const onKeyDown = (e) => {
      const optionIndex = matchOptionKey(e, keys);
      if (optionIndex < 0) return;
      if (optionIndex >= roomDeck[roomIdx].options.length) return;
      e.preventDefault();
      handleRoomAnswer(optionIndex);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Room Challenge timer
  useEffect(() => {
    if (!roomActive || roomFinished) return;
    const id = setTimeout(() => setRoomElapsed((t) => t + 1), 1000);
    return () => clearTimeout(id);
  }, [roomActive, roomFinished, roomElapsed]);

  const startRoomChallenge = () => {
    const cleanCode = roomCode.trim().toUpperCase() || 'C3-1000';
    setRoomCode(cleanCode);
    const deck = buildBattleDeck(pool, allVocab, 15, `${cleanCode}-U${selectedUnit}`);
    setRoomDeck(deck);
    setRoomIdx(0);
    setRoomScore(0);
    setRoomElapsed(0);
    setRoomFinished(false);
    setRoomActive(true);
  };

  const handleRoomAnswer = (optIdx) => {
    const q = roomDeck[roomIdx];
    if (!q || !roomActive) return;
    const isRight = optIdx === q.correctIdx;
    const nextScore = isRight ? roomScore + 10 : roomScore;
    setRoomScore(nextScore);

    if (roomIdx + 1 >= roomDeck.length) {
      setRoomActive(false);
      setRoomFinished(true);
      const myEntry = {
        id: `${Date.now()}-me`,
        room: roomCode,
        name: playerName || 'Người chơi',
        score: nextScore,
        time: roomElapsed
      };
      setLeaderboard((prev) =>
        [...prev.filter((x) => x.name !== myEntry.name), myEntry].sort(
          (a, b) => b.score - a.score || a.time - b.time
        )
      );
    } else {
      setRoomIdx((i) => i + 1);
    }
  };

  const myResultString = `${roomCode}|${playerName || 'Người chơi'}|${roomScore}|${roomElapsed}s`;

  const copyRoomCode = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedRoomResult(true);
      setTimeout(() => setCopiedRoomResult(false), 2000);
    } catch {
      window.prompt('Copy chuỗi bên dưới gửi bạn bè:', text);
    }
  };

  const addFriendResults = () => {
    const lines = boardInput
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const parsed = [];
    lines.forEach((line, idx) => {
      const parts = line.split('|').map((p) => p.trim());
      if (parts.length < 4) return;
      const scoreNum = parseInt(parts[2], 10);
      const timeNum = parseInt(parts[3].replace(/[^0-9]/g, ''), 10);
      if (Number.isNaN(scoreNum)) return;
      parsed.push({
        id: `${Date.now()}-${idx}`,
        room: parts[0],
        name: parts[1],
        score: scoreNum,
        time: Number.isNaN(timeNum) ? 999 : timeNum
      });
    });
    if (parsed.length > 0) {
      setLeaderboard((prev) =>
        [...prev, ...parsed].sort((a, b) => b.score - a.score || a.time - b.time)
      );
      setBoardInput('');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="row">
        <button
          className={`btn btn-sm ${battleMode === 'duel' ? 'btn-primary' : ''}`}
          onClick={() => setBattleMode('duel')}
        >
          <Swords size={15} /> Đấu 1v1 trực tiếp (cùng máy)
        </button>
        <button
          className={`btn btn-sm ${battleMode === 'room' ? 'btn-primary' : ''}`}
          onClick={() => setBattleMode('room')}
        >
          <Users size={15} /> Đấu theo Mã Đề Nhóm (khác máy)
        </button>
      </div>

      {battleMode === 'duel' && (
        <div className="card" style={{ background: 'var(--surface-alt)' }}>
          {!duelActive && !duelFinished && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div>
                <h3 style={{ margin: '0 0 0.25rem' }}>Đấu tay đôi 1v1 — Ai nhanh hơn?</h3>
                <p className="muted" style={{ margin: 0, fontSize: '0.86rem' }}>
                  Hai bạn ngồi cùng máy thi phản xạ từ vựng (hoặc bấm phím: <strong>{p1Name} dùng 1-2-3-4</strong>,{' '}
                  <strong>{p2Name} dùng 7-8-9-0</strong>). Đúng trước được +10đ, sai -3đ!
                </p>
              </div>
              <div className="grid-3">
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Tên Người chơi 1:</label>
                  <input
                    type="text"
                    value={p1Name}
                    onChange={(e) => setP1Name(e.target.value)}
                    style={{ width: '100%', padding: '0.45rem 0.7rem', borderRadius: '8px', border: '1px solid var(--border)', marginTop: '0.25rem' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Tên Người chơi 2:</label>
                  <input
                    type="text"
                    value={p2Name}
                    onChange={(e) => setP2Name(e.target.value)}
                    style={{ width: '100%', padding: '0.45rem 0.7rem', borderRadius: '8px', border: '1px solid var(--border)', marginTop: '0.25rem' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Số câu đấu:</label>
                  <select
                    value={questionCount}
                    onChange={(e) => setQuestionCount(Number(e.target.value))}
                    style={{ width: '100%', padding: '0.45rem 0.7rem', borderRadius: '8px', border: '1px solid var(--border)', marginTop: '0.25rem' }}
                  >
                    <option value={10}>10 câu nhanh</option>
                    <option value={12}>12 câu chuẩn</option>
                    <option value={20}>20 câu dài</option>
                  </select>
                </div>
              </div>
              <div>
                <button className="btn btn-primary" onClick={startDuel}>
                  <Play size={16} /> Bắt đầu trận đấu 1v1
                </button>
              </div>
            </div>
          )}

          {duelActive && currentDuelQ && (
            <div>
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <span className="pill pill-primary" style={{ fontSize: '0.92rem' }}>
                  {p1Name}: {p1Score}đ
                </span>
                <span className="pill">
                  Câu {duelIdx + 1} / {duelDeck.length} • Unit {currentDuelQ.target.unit}
                </span>
                <span className="pill pill-success" style={{ fontSize: '0.92rem' }}>
                  {p2Name}: {p2Score}đ
                </span>
              </div>

              <div style={{ textAlign: 'center', padding: '0.75rem 0 1rem' }}>
                <span className="pill">{currentDuelQ.target.pos}</span>
                <h2 style={{ fontSize: '2rem', margin: '0.4rem 0' }}>{currentDuelQ.target.word}</h2>
                {roundNotice && (
                  <p style={{ fontWeight: 700, color: 'var(--accent)', margin: '0.35rem 0 0' }}>{roundNotice}</p>
                )}
              </div>

              <div className="grid-2">
                {/* Player 1 Column */}
                <div className="card" style={{ borderColor: 'var(--primary)', background: 'var(--surface-alt)' }}>
                  <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <strong style={{ color: 'var(--accent)' }}>{p1Name}</strong>
                    <span className="muted" style={{ fontSize: '0.76rem' }}>Phím 1 – 4</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {currentDuelQ.options.map((opt, i) => (
                      <button
                        key={opt.id}
                        className="option-btn"
                        disabled={lockedPlayers.p1}
                        onClick={() => submitDuelChoice('p1', i)}
                      >
                        <strong>[{i + 1}]</strong> <span>{opt.meaningVi}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Player 2 Column */}
                <div className="card" style={{ borderColor: 'var(--success)', background: 'var(--success-soft)' }}>
                  <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <strong style={{ color: 'var(--success)' }}>{p2Name}</strong>
                    <span className="muted" style={{ fontSize: '0.76rem' }}>Phím 7, 8, 9, 0</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {currentDuelQ.options.map((opt, i) => {
                      const k = ['7', '8', '9', '0'][i];
                      return (
                        <button
                          key={opt.id}
                          className="option-btn"
                          disabled={lockedPlayers.p2}
                          onClick={() => submitDuelChoice('p2', i)}
                        >
                          <strong>[{k}]</strong> <span>{opt.meaningVi}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {duelFinished && (
            <div style={{ textAlign: 'center', padding: '1.25rem 0' }}>
              <Trophy size={42} color="var(--warning)" />
              <h2 style={{ marginTop: '0.5rem' }}>
                {p1Score === p2Score
                  ? 'Hòa nhau kịch tính!'
                  : `${p1Score > p2Score ? p1Name : p2Name} giành chiến thắng!`}
              </h2>
              <div className="row" style={{ justifyContent: 'center', margin: '0.75rem 0 1.15rem' }}>
                <span className="pill pill-primary" style={{ fontSize: '0.95rem' }}>
                  {p1Name}: {p1Score} điểm
                </span>
                <span className="pill pill-success" style={{ fontSize: '0.95rem' }}>
                  {p2Name}: {p2Score} điểm
                </span>
              </div>
              <button className="btn btn-primary" onClick={startDuel}>
                <RotateCcw size={15} /> Đấu lại trận mới
              </button>
            </div>
          )}
        </div>
      )}

      {battleMode === 'room' && (
        <div className="grid-2">
          <div className="card" style={{ background: 'var(--surface-alt)' }}>
            {!roomActive && !roomFinished && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div>
                  <h3 style={{ margin: '0 0 0.25rem' }}>Đấu theo Mã Đề Nhóm (0đ khác máy)</h3>
                  <p className="muted" style={{ margin: 0, fontSize: '0.85rem' }}>
                    Gửi cùng 1 <strong>Mã phòng</strong> cho bạn bè (nhớ chọn cùng Unit) — mọi máy sẽ nhận{' '}
                    <strong>đúng bộ 15 câu giống hệt nhau</strong> để so điểm &amp; thời gian!
                  </p>
                </div>
                <div className="row">
                  <input
                    type="text"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value)}
                    placeholder="Nhập mã phòng..."
                    style={{ padding: '0.45rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border)', fontWeight: 700 }}
                  />
                  <button
                    className="btn btn-sm"
                    onClick={() => setRoomCode(`C3-${Math.floor(1000 + Math.random() * 9000)}`)}
                  >
                    Tạo mã mới
                  </button>
                </div>
                <button className="btn btn-primary" onClick={startRoomChallenge}>
                  <Play size={16} /> Vào thi 15 câu (Mã: {roomCode})
                </button>
              </div>
            )}

            {roomActive && roomDeck[roomIdx] && (
              <div>
                <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className="pill pill-primary">Phòng {roomCode}</span>
                  <span className="pill">Câu {roomIdx + 1}/{roomDeck.length}</span>
                  <span className="pill pill-warning">{roomElapsed}s</span>
                  <span className="pill pill-success">{roomScore}đ</span>
                </div>
                <h2 style={{ fontSize: '1.85rem', textAlign: 'center', margin: '0.6rem 0 1rem' }}>
                  {roomDeck[roomIdx].target.word}
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {roomDeck[roomIdx].options.map((opt, idx) => (
                    <button key={opt.id} className="option-btn" onClick={() => handleRoomAnswer(idx)}>
                      <strong>{String.fromCharCode(65 + idx)}.</strong>
                      <span>{opt.meaningVi}</span>
                      <span className="pill" style={{ marginLeft: 'auto', fontSize: '0.68rem' }}>
                        {formatKeyLabel(keys[idx])}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {roomFinished && (
              <div style={{ textAlign: 'center' }}>
                <Trophy size={36} color="var(--success)" />
                <h3 style={{ marginTop: '0.4rem' }}>
                  Hoàn thành phòng {roomCode}: {roomScore}/150đ trong {roomElapsed} giây!
                </h3>
                <p className="muted" style={{ fontSize: '0.84rem' }}>
                  Copy mã kết quả dưới đây gửi nhóm chat để dán vào Bảng xếp hạng bên cạnh:
                </p>
                <div
                  style={{
                    padding: '0.55rem 0.75rem',
                    borderRadius: '8px',
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    fontFamily: 'monospace',
                    fontSize: '0.88rem',
                    marginBottom: '0.75rem'
                  }}
                >
                  {myResultString}
                </div>
                <div className="row" style={{ justifyContent: 'center' }}>
                  <button className="btn btn-primary btn-sm" onClick={() => copyRoomCode(myResultString)}>
                    {copiedRoomResult ? <Check size={14} /> : <Copy size={14} />}
                    {copiedRoomResult ? 'Đã copy!' : 'Copy kết quả gửi nhóm'}
                  </button>
                  <button className="btn btn-sm" onClick={startRoomChallenge}>
                    <RotateCcw size={14} /> Thi lại mã này
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Room Leaderboard */}
          <div className="card">
            <h3 style={{ margin: '0 0 0.4rem' }}>Bảng xếp hạng Phòng đấu</h3>
            <p className="muted" style={{ fontSize: '0.83rem', margin: '0 0 0.65rem' }}>
              Dán các dòng kết quả từ bạn bè (dạng <code>Mã|Tên|Điểm|Thời gian</code>) để xếp hạng tự động:
            </p>
            <textarea
              className="essay-textarea"
              style={{ minHeight: '80px', marginBottom: '0.5rem' }}
              value={boardInput}
              onChange={(e) => setBoardInput(e.target.value)}
              placeholder={`Ví dụ:\n${roomCode}|Linh|140|34s\n${roomCode}|Nam|130|29s`}
            />
            <button className="btn btn-sm" onClick={addFriendResults} style={{ marginBottom: '0.85rem' }}>
              Cập nhật bảng xếp hạng
            </button>

            {leaderboard.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {leaderboard.map((entry, idx) => (
                  <div
                    key={entry.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '8px',
                      background: idx === 0 ? 'var(--warning-soft)' : 'var(--surface-alt)',
                      fontSize: '0.86rem',
                      fontWeight: idx === 0 ? 700 : 500
                    }}
                  >
                    <span>
                      #{idx + 1} {entry.name} ({entry.room})
                    </span>
                    <span>
                      {entry.score}đ • {entry.time}s
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {battleMode === 'room' && (
        <QuizShortcutGuide
          keys={keys}
          onChangeKey={updateKey}
          onResetKeys={resetKeys}
          storageKey="connectivity3_battle_guide_hidden"
          extraNotes={[
            'Phòng đấu: bấm phím tương ứng để chọn đáp án cho câu hiện tại, hệ thống tự sang câu kế tiếp.',
            'Đấu 1v1 cùng máy: Người chơi 1 dùng 1-2-3-4, Người chơi 2 dùng 7-8-9-0 (cố định để hai người không trùng phím).'
          ]}
        />
      )}
    </div>
  );
}
