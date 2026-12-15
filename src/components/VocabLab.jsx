import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Flame,
  Keyboard,
  Plus,
  Search,
  Swords,
  Trash2,
  Volume2,
  Zap
} from 'lucide-react';
import { CONNECTIVITY_UNITS } from '../data/units';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { speakEnglish } from '../utils/speech';
import { shuffleArray } from '../utils/random';
import VocabBattle from './VocabBattle';
import VocabTyping from './VocabTyping';

export default function VocabLab({
  selectedUnit,
  onChangeUnit,
  progress,
  allVocab = VOCABULARY_ITEMS,
  onToggleKnown,
  onUpdateSprintBest,
  onAddCustomVocab,
  onRemoveCustomVocab
}) {
  const [mode, setMode] = useState('flashcard'); // flashcard | typing | sprint | cloze | import
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [onlyReview, setOnlyReview] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all'); // all | vocab | phrase
  const [searchQuery, setSearchQuery] = useState('');

  // Word Sprint state (60s speed game)
  const [sprintActive, setSprintActive] = useState(false);
  const [sprintTime, setSprintTime] = useState(60);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintItem, setSprintItem] = useState(null);
  const [sprintOptions, setSprintOptions] = useState([]);
  const [sprintFeedback, setSprintFeedback] = useState(null);

  // Cloze state
  const [clozeIndex, setClozeIndex] = useState(0);
  const [clozeInput, setClozeInput] = useState('');
  const [clozeResult, setClozeResult] = useState(null);

  // Custom Vocab Importer state
  const [bulkText, setBulkText] = useState('');
  const [defaultUnit, setDefaultUnit] = useState(1);
  const [importNotice, setImportNotice] = useState('');

  const filteredWords = useMemo(() => {
    let list =
      selectedUnit === 'all' ? allVocab : allVocab.filter((w) => w.unit === selectedUnit);
    if (categoryFilter !== 'all') {
      list = list.filter((w) => (w.category || 'vocab') === categoryFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (w) => w.word.toLowerCase().includes(q) || w.meaningVi.toLowerCase().includes(q)
      );
    }
    if (onlyReview) {
      list = list.filter((w) => !progress.knownVocabIds.includes(w.id));
    }
    return list;
  }, [allVocab, selectedUnit, categoryFilter, searchQuery, onlyReview, progress.knownVocabIds]);

  useEffect(() => {
    setCardIndex(0);
    setFlipped(false);
    setClozeIndex(0);
    setClozeInput('');
    setClozeResult(null);
  }, [selectedUnit, categoryFilter, searchQuery, onlyReview]);

  const safeCardIdx = filteredWords.length > 0 ? cardIndex % filteredWords.length : 0;
  const safeClozeIdx = filteredWords.length > 0 ? clozeIndex % filteredWords.length : 0;
  const currentCard = filteredWords[safeCardIdx] || null;
  const clozeWord = filteredWords[safeClozeIdx] || null;

  const generateSprintQuestion = () => {
    const pool =
      selectedUnit === 'all' ? allVocab : allVocab.filter((w) => w.unit === selectedUnit);
    const source = pool.length >= 4 ? pool : allVocab;
    const target = source[Math.floor(Math.random() * source.length)];
    const distractors = shuffleArray(allVocab.filter((w) => w.id !== target.id)).slice(0, 3);
    const opts = shuffleArray([target, ...distractors]);
    setSprintItem(target);
    setSprintOptions(opts);
  };

  useEffect(() => {
    if (!sprintActive) return;
    if (sprintTime <= 0) {
      setSprintActive(false);
      onUpdateSprintBest(sprintScore);
      return;
    }
    const timer = setTimeout(() => setSprintTime((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [sprintActive, sprintTime, sprintScore, onUpdateSprintBest]);

  const startSprint = () => {
    setSprintScore(0);
    setSprintTime(60);
    setSprintFeedback(null);
    setSprintActive(true);
    generateSprintQuestion();
  };

  const handleSprintAnswer = (option) => {
    if (!sprintActive || !sprintItem) return;
    if (option.id === sprintItem.id) {
      setSprintScore((s) => s + 10);
      setSprintFeedback({ ok: true, msg: `Chính xác! "${sprintItem.word}"` });
    } else {
      setSprintScore((s) => Math.max(0, s - 5));
      setSprintFeedback({ ok: false, msg: `Sai rồi! Đáp án đúng: ${sprintItem.meaningVi}` });
    }
    generateSprintQuestion();
  };

  const renderClozeSentence = (item) => {
    const escaped = item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}(?:s|es|ed|d|ing)?\\b`, 'i');
    if (regex.test(item.example)) {
      return item.example.replace(regex, '________');
    }
    return `${item.example} (Điền từ: ________)`;
  };

  const checkCloze = (e) => {
    e.preventDefault();
    if (!clozeWord) return;
    const normalized = clozeInput.trim().toLowerCase();
    const target = clozeWord.word.toLowerCase();
    const isOk =
      normalized === target ||
      normalized === `${target}s` ||
      normalized === `${target}ed` ||
      normalized === `${target}d`;
    setClozeResult(isOk ? 'correct' : 'wrong');
  };

  const handleImportBulk = () => {
    const lines = bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) {
      setImportNotice('Hãy dán ít nhất 1 dòng từ vựng trước khi thêm.');
      return;
    }

    const parsed = [];
    lines.forEach((line, idx) => {
      const parts = line.split('|').map((p) => p.trim());
      if (parts.length < 2 || !parts[0] || !parts[1]) return;
      const unitNum = parts[2] ? Math.min(10, Math.max(1, parseInt(parts[2], 10) || defaultUnit)) : defaultUnit;
      parsed.push({
        id: `custom-${Date.now()}-${idx}`,
        unit: unitNum,
        word: parts[0],
        ipa: '',
        pos: parts[3] || 'vocab',
        meaningVi: parts[1],
        collocation: parts[0],
        example: parts[4] || `Review the word "${parts[0]}" (${parts[1]}) for Unit ${unitNum}.`,
        isCustom: true
      });
    });

    if (parsed.length === 0) {
      setImportNotice('Định dạng chưa khớp. Hãy viết dạng: từ tiếng Anh | nghĩa tiếng Việt');
      return;
    }

    onAddCustomVocab(parsed);
    setBulkText('');
    setImportNotice(`Đã thêm thành công ${parsed.length} từ mới vào kho ôn tập!`);
  };

  const handleExportCustomJson = () => {
    const data = JSON.stringify(progress.customVocab || [], null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'connectivity3-custom-vocab.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="card">
        <div className="section-header" style={{ marginBottom: '0.75rem' }}>
          <div>
            <h2>Vocabulary Lab — Từ vựng Connectivity 3 ({allVocab.length} mục)</h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.88rem' }}>
              Đầy đủ {VOCABULARY_ITEMS.length} từ vựng, phrasal verbs &amp; collocations Unit 1–10 + kho tự thêm của lớp bạn.
            </p>
          </div>
          <div className="row">
            <button
              className={`btn btn-sm ${mode === 'flashcard' ? 'btn-primary' : ''}`}
              onClick={() => setMode('flashcard')}
            >
              Flashcards
            </button>
            <button
              className={`btn btn-sm ${mode === 'typing' ? 'btn-primary' : ''}`}
              onClick={() => setMode('typing')}
            >
              <Keyboard size={14} /> Gõ từ
            </button>
            <button
              className={`btn btn-sm ${mode === 'sprint' ? 'btn-primary' : ''}`}
              onClick={() => setMode('sprint')}
            >
              <Zap size={14} /> Word Sprint 60s
            </button>
            <button
              className={`btn btn-sm ${mode === 'cloze' ? 'btn-primary' : ''}`}
              onClick={() => setMode('cloze')}
            >
              Điền từ ngữ cảnh
            </button>
            <button
              className={`btn btn-sm ${mode === 'battle' ? 'btn-primary' : ''}`}
              onClick={() => setMode('battle')}
            >
              <Swords size={14} /> Thi đấu nhóm
            </button>
            <button
              className={`btn btn-sm ${mode === 'import' ? 'btn-primary' : ''}`}
              onClick={() => setMode('import')}
            >
              <Plus size={14} /> Thêm từ vựng
            </button>
          </div>
        </div>

        <div className="unit-chips">
          <button
            className={`unit-chip ${selectedUnit === 'all' ? 'active' : ''}`}
            onClick={() => onChangeUnit('all')}
          >
            Tất cả 10 Units ({allVocab.length})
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

        {mode !== 'import' && mode !== 'battle' && (
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.9rem' }}>
            <div className="row">
              {[
                ['all', 'Tất cả'],
                ['vocab', 'Từ vựng (Vocab)'],
                ['phrase', 'Phrasal Verbs & Collocations']
              ].map(([key, label]) => (
                <button
                  key={key}
                  className={`btn btn-sm ${categoryFilter === key ? 'btn-primary' : ''}`}
                  onClick={() => setCategoryFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div style={{ position: 'relative', minWidth: '230px' }}>
              <Search
                size={14}
                style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm từ tiếng Anh / tiếng Việt..."
                style={{
                  width: '100%',
                  padding: '0.38rem 0.75rem 0.38rem 2rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  fontSize: '0.84rem'
                }}
              />
            </div>
          </div>
        )}

        {mode === 'flashcard' && (
          <div>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.85rem' }}>
              <label className="row" style={{ fontSize: '0.86rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={onlyReview}
                  onChange={(e) => setOnlyReview(e.target.checked)}
                />
                Chỉ hiện từ chưa thuộc ({Math.max(0, allVocab.length - progress.knownVocabIds.length)} từ)
              </label>
              <span className="pill">
                Thẻ {filteredWords.length > 0 ? safeCardIdx + 1 : 0} / {filteredWords.length}
              </span>
            </div>

            {currentCard ? (
              <>
                <div className="flashcard" onClick={() => setFlipped((f) => !f)}>
                  <div className="row" style={{ marginBottom: '0.65rem' }}>
                    <span className="pill pill-primary">Unit {currentCard.unit}</span>
                    <span className="pill">{currentCard.pos}</span>
                    {currentCard.isCustom && <span className="pill pill-warning">Tự thêm</span>}
                    {progress.knownVocabIds.includes(currentCard.id) && (
                      <span className="pill pill-success">Đã thuộc</span>
                    )}
                  </div>

                  <h2 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{currentCard.word}</h2>
                  {currentCard.ipa && (
                    <div className="muted" style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                      {currentCard.ipa}
                    </div>
                  )}

                  <button
                    className="btn btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakEnglish(currentCard.word);
                    }}
                  >
                    <Volume2 size={15} /> Nghe phát âm
                  </button>

                  {flipped ? (
                    <div
                      style={{
                        marginTop: '1.25rem',
                        paddingTop: '1rem',
                        borderTop: '1px dashed var(--border)',
                        maxWidth: '600px'
                      }}
                    >
                      <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)' }}>
                        {currentCard.meaningVi}
                      </div>
                      {currentCard.collocation && (
                        <div style={{ fontSize: '0.86rem', color: 'var(--success)', margin: '0.35rem 0' }}>
                          Collocation: <strong>{currentCard.collocation}</strong>
                        </div>
                      )}
                      <p className="muted" style={{ fontSize: '0.92rem', margin: '0.4rem 0 0' }}>
                        “{currentCard.example}”
                      </p>
                      <button
                        className="btn btn-sm"
                        style={{ marginTop: '0.6rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          speakEnglish(currentCard.example);
                        }}
                      >
                        <Volume2 size={14} /> Đọc cả câu ví dụ
                      </button>
                    </div>
                  ) : (
                    <p className="muted" style={{ marginTop: '1.15rem', fontSize: '0.85rem' }}>
                      (Bấm vào thẻ để lật xem nghĩa tiếng Việt, collocation và ví dụ)
                    </p>
                  )}
                </div>

                <div className="row" style={{ justifyContent: 'space-between', marginTop: '1rem' }}>
                  <div className="row">
                    <button
                      className="btn"
                      onClick={() => {
                        setCardIndex((i) => (i - 1 + filteredWords.length) % filteredWords.length);
                        setFlipped(false);
                      }}
                    >
                      <ChevronLeft size={16} /> Trước
                    </button>
                    <button
                      className="btn"
                      onClick={() => {
                        setCardIndex((i) => (i + 1) % filteredWords.length);
                        setFlipped(false);
                      }}
                    >
                      Tiếp <ChevronRight size={16} />
                    </button>
                  </div>
                  <button
                    className={`btn ${
                      progress.knownVocabIds.includes(currentCard.id) ? 'btn-success' : 'btn-primary'
                    }`}
                    onClick={() => onToggleKnown(currentCard.id)}
                  >
                    <CheckCircle2 size={16} />
                    {progress.knownVocabIds.includes(currentCard.id)
                      ? 'Đã thuộc (Bấm để bỏ đánh dấu)'
                      : 'Đánh dấu Đã thuộc'}
                  </button>
                </div>
              </>
            ) : (
              <div className="card" style={{ textAlign: 'center', background: 'var(--success-soft)' }}>
                <h3>Bạn đã đánh dấu thuộc hết từ vựng trong bộ lọc này!</h3>
                <button className="btn btn-sm" onClick={() => setOnlyReview(false)}>
                  Xem lại toàn bộ từ vựng
                </button>
              </div>
            )}
          </div>
        )}

        {mode === 'typing' && (
          <VocabTyping
            items={filteredWords}
            unitLabel={selectedUnit === 'all' ? 'Tất cả 10 Units' : `Unit ${selectedUnit}`}
            knownVocabIds={progress.knownVocabIds}
            onToggleKnown={onToggleKnown}
            sessionKey={`${selectedUnit}|${categoryFilter}|${searchQuery}|${onlyReview ? 'review' : 'all'}`}
          />
        )}

        {mode === 'sprint' && (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div className="row" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
              <span className="pill pill-primary">
                <Flame size={14} /> Kỷ lục: {progress.bestSprintScore} điểm
              </span>
              <span className="pill pill-warning">Thời gian: {sprintTime}s</span>
              <span className="pill pill-success">Điểm hiện tại: {sprintScore}</span>
            </div>

            {!sprintActive ? (
              <div style={{ maxWidth: '480px', margin: '0 auto' }}>
                <h3>Thử thách 60 giây (+10đ mỗi câu đúng, -5đ nếu sai)</h3>
                <p className="muted" style={{ fontSize: '0.9rem' }}>
                  Rèn phản xạ nhận diện nghĩa từ vựng Connectivity 3 trước giờ vào phòng thi!
                </p>
                {sprintTime === 0 && (
                  <p style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '1.1rem' }}>
                    Hết giờ! Bạn đạt {sprintScore} điểm.
                  </p>
                )}
                <button className="btn btn-primary" onClick={startSprint}>
                  <Zap size={16} /> {sprintTime === 0 ? 'Chơi lại' : 'Bắt đầu ngay'}
                </button>
              </div>
            ) : (
              sprintItem && (
                <div style={{ maxWidth: '580px', margin: '0 auto' }}>
                  <span className="pill">Unit {sprintItem.unit} • {sprintItem.pos}</span>
                  <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>{sprintItem.word}</h2>
                  <p className="muted" style={{ fontSize: '0.88rem', marginBottom: '1rem' }}>
                    Chọn nghĩa tiếng Việt đúng nhất:
                  </p>
                  <div className="grid-2">
                    {sprintOptions.map((opt) => (
                      <button
                        key={opt.id}
                        className="option-btn"
                        style={{ justifyContent: 'center', textAlign: 'center', fontWeight: 600 }}
                        onClick={() => handleSprintAnswer(opt)}
                      >
                        {opt.meaningVi}
                      </button>
                    ))}
                  </div>
                  {sprintFeedback && (
                    <p
                      style={{
                        marginTop: '0.85rem',
                        fontWeight: 600,
                        color: sprintFeedback.ok ? 'var(--success)' : 'var(--danger)'
                      }}
                    >
                      {sprintFeedback.msg}
                    </p>
                  )}
                </div>
              )
            )}
          </div>
        )}

        {mode === 'cloze' && clozeWord && (
          <div style={{ maxWidth: '660px', margin: '0 auto', padding: '0.5rem 0' }}>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span className="pill pill-primary">
                Câu {safeClozeIdx + 1} / {filteredWords.length} (Unit {clozeWord.unit})
              </span>
              <span className="pill">Gợi ý nghĩa: {clozeWord.meaningVi} ({clozeWord.pos})</span>
            </div>

            <div className="card" style={{ background: 'var(--surface-alt)' }}>
              <p style={{ fontSize: '1.08rem', fontWeight: 500, margin: '0 0 1rem' }}>
                {renderClozeSentence(clozeWord)}
              </p>
              <form onSubmit={checkCloze} className="row">
                <input
                  type="text"
                  value={clozeInput}
                  onChange={(e) => {
                    setClozeInput(e.target.value);
                    setClozeResult(null);
                  }}
                  placeholder="Gõ từ tiếng Anh vào đây..."
                  style={{
                    flex: 1,
                    minWidth: '220px',
                    padding: '0.55rem 0.85rem',
                    borderRadius: '10px',
                    border: '1px solid var(--border)'
                  }}
                />
                <button type="submit" className="btn btn-primary">
                  Kiểm tra
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setClozeInput(clozeWord.word);
                    setClozeResult('reveal');
                  }}
                >
                  Hiện đáp án
                </button>
              </form>

              {clozeResult === 'correct' && (
                <p style={{ color: 'var(--success)', fontWeight: 600, marginTop: '0.75rem' }}>
                  Chính xác! Collocation: {clozeWord.collocation}
                </p>
              )}
              {clozeResult === 'wrong' && (
                <p style={{ color: 'var(--danger)', fontWeight: 600, marginTop: '0.75rem' }}>
                  Chưa đúng rồi. Gợi ý chữ đầu: “{clozeWord.word.slice(0, 2)}...”
                </p>
              )}
              {clozeResult === 'reveal' && (
                <p style={{ color: 'var(--accent)', fontWeight: 600, marginTop: '0.75rem' }}>
                  Đáp án: <strong>{clozeWord.word}</strong> — {clozeWord.example}
                </p>
              )}
            </div>

            <div className="row" style={{ justifyContent: 'space-between', marginTop: '0.85rem' }}>
              <button
                className="btn btn-sm"
                onClick={() => {
                  setClozeIndex((i) => (i - 1 + filteredWords.length) % filteredWords.length);
                  setClozeInput('');
                  setClozeResult(null);
                }}
              >
                <ChevronLeft size={14} /> Câu trước
              </button>
              <button
                className="btn btn-sm"
                onClick={() => {
                  setClozeIndex((i) => (i + 1) % filteredWords.length);
                  setClozeInput('');
                  setClozeResult(null);
                }}
              >
                Câu tiếp <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}

        {mode === 'import' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card" style={{ background: 'var(--surface-alt)' }}>
              <h3 style={{ margin: '0 0 0.4rem' }}>Nhập nhanh danh sách từ vựng của lớp bạn</h3>
              <p className="muted" style={{ fontSize: '0.85rem', margin: '0 0 0.75rem' }}>
                Mỗi dòng 1 từ theo mẫu: <code>từ tiếng Anh | nghĩa tiếng Việt</code> (hoặc đầy đủ{' '}
                <code>từ | nghĩa | số Unit | từ loại | câu ví dụ</code>). Từ thêm vào sẽ tự động xuất hiện ở
                Flashcards, Word Sprint, Điền từ và Mock Test!
              </p>
              <div className="row" style={{ marginBottom: '0.6rem' }}>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Unit mặc định nếu bỏ trống:</label>
                <select
                  value={defaultUnit}
                  onChange={(e) => setDefaultUnit(Number(e.target.value))}
                  style={{ padding: '0.35rem 0.6rem', borderRadius: '8px', border: '1px solid var(--border)' }}
                >
                  {CONNECTIVITY_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.code}: {u.title}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                className="essay-textarea"
                style={{ minHeight: '140px', background: 'var(--surface)' }}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder={`Ví dụ:\nmake small talk | trò chuyện xã giao | 1 | phrase | It is easy to make small talk about the weather.\nhospitable | hiếu khách | 7 | adj`}
              />
              <div className="row" style={{ marginTop: '0.75rem', justifyContent: 'space-between' }}>
                <button className="btn btn-primary" onClick={handleImportBulk}>
                  <Plus size={16} /> Thêm vào kho từ vựng
                </button>
                {(progress.customVocab || []).length > 0 && (
                  <button className="btn btn-sm" onClick={handleExportCustomJson}>
                    <Download size={14} /> Xuất JSON chia sẻ nhóm
                  </button>
                )}
              </div>
              {importNotice && (
                <p style={{ marginTop: '0.6rem', fontWeight: 600, color: 'var(--accent)', fontSize: '0.88rem' }}>
                  {importNotice}
                </p>
              )}
            </div>

            {(progress.customVocab || []).length > 0 && (
              <div>
                <h4 style={{ marginBottom: '0.5rem' }}>
                  Từ vựng bạn đã tự thêm ({progress.customVocab.length} từ)
                </h4>
                <div className="grid-2">
                  {progress.customVocab.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.6rem 0.85rem',
                        borderRadius: '10px',
                        border: '1px solid var(--border)',
                        background: 'var(--surface)'
                      }}
                    >
                      <div>
                        <strong>{item.word}</strong> — {item.meaningVi}{' '}
                        <span className="pill" style={{ marginLeft: '0.3rem' }}>
                          Unit {item.unit}
                        </span>
                      </div>
                      <button
                        className="btn btn-sm btn-danger-outline"
                        onClick={() => onRemoveCustomVocab(item.id)}
                        title="Xóa từ này"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {mode === 'battle' && (
          <VocabBattle
            allVocab={allVocab}
            selectedUnit={selectedUnit}
            playerName={progress.studentName}
          />
        )}
      </div>
    </div>
  );
}
