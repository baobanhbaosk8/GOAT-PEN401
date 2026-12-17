import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  FileText,
  Flame,
  GraduationCap,
  PenTool,
  Target,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { CONNECTIVITY_UNITS } from '../data/units';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { GRAMMAR_QUESTIONS } from '../data/grammar';
import { READING_PASSAGES } from '../data/reading';
import { ADDITIONAL_READING_PASSAGES } from '../data/readingSupplemental';
import { GRAMMAR_TOPICS } from '../data/grammarCurriculum';

export default function Dashboard({
  progress,
  allVocab = VOCABULARY_ITEMS,
  onNavigate,
  onSelectUnitAndGo,
  onUpdateName,
  onOpenGrammar
}) {
  const vocabPct = Math.round((progress.knownVocabIds.length / Math.max(1, allVocab.length)) * 100);
  const grammarPct = Math.round((progress.solvedGrammarIds.length / GRAMMAR_QUESTIONS.length) * 100);
  const totalReadingPassages = READING_PASSAGES.length + ADDITIONAL_READING_PASSAGES.length + (progress.customReadingPassages || []).length;
  const completedReadingCount = (progress.completedReadingIds || []).length;
  const readingPct = totalReadingPassages ? Math.min(100, Math.round((completedReadingCount / totalReadingPassages) * 100)) : 0;
  const essayCount = Object.values(progress.savedEssays).filter(
    (e) => (e.p1 || '').trim().length > 20 || (e.p2 || '').trim().length > 20
  ).length;

  const totalTopics = GRAMMAR_TOPICS.length;
  const completedTopicCount = (progress.completedTopicIds || []).length;
  const topicEntries = Object.entries(progress.topicStats || {}).map(([id, s]) => ({
    id,
    ...s,
    topic: GRAMMAR_TOPICS.find((t) => t.id === id)
  }));
  const answeredTotal = topicEntries.reduce((sum, t) => sum + (t.answered || 0), 0);
  const correctTotal = topicEntries.reduce((sum, t) => sum + (t.correct || 0), 0);
  const avgPct = topicEntries.length
    ? Math.round(topicEntries.reduce((sum, t) => sum + (t.lastPct || 0), 0) / topicEntries.length)
    : 0;
  const accuracy = answeredTotal ? Math.round((correctTotal / answeredTotal) * 100) : 0;
  const ranked = [...topicEntries].sort((a, b) => (b.lastPct || 0) - (a.lastPct || 0));
  const weakest = ranked.slice(-3).reverse();
  const strongest = ranked.slice(0, 3);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div
        className="card dashboard-hero"
        style={{
          background: 'linear-gradient(135deg, var(--primary-soft) 0%, var(--surface-alt) 100%)',
          borderColor: 'var(--primary)'
        }}
      >
        <div className="section-header" style={{ marginBottom: '0.75rem' }}>
          <div>
            <span className="pill pill-primary" style={{ marginBottom: '0.5rem' }}>
              <GraduationCap size={14} /> Pearson Connectivity Level 3 • CEFR B1
            </span>
            <h1 style={{ fontSize: '1.55rem' }}>
              Chào {progress.studentName || 'bạn'}! Sẵn sàng bứt phá kỳ thi Final tuần tới
            </h1>
            <p className="muted" style={{ margin: 0, maxWidth: '720px' }}>
              Lộ trình ôn tập 0 đồng bao trọn <strong>Unit 1 – Unit 10</strong>: Từ vựng phát âm chuẩn,
              Ngữ pháp sát đề, Đọc hiểu chia đôi màn hình, và Luyện Writing{' '}
              <strong>Advantage &amp; Disadvantage (2 Paragraphs)</strong>.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', minWidth: '210px' }}>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              Tên của bạn (hiện trên Bảng điểm):
            </label>
            <input
              type="text"
              value={progress.studentName}
              onChange={(e) => onUpdateName(e.target.value)}
              placeholder="Nhập tên..."
              style={{
                padding: '0.45rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                background: 'var(--surface)'
              }}
            />
          </div>
        </div>

        <div className="row" style={{ marginTop: '0.5rem' }}>
          <button className="btn btn-primary" onClick={() => onNavigate('mock')}>
            <Target size={16} /> Làm Đề Thi Thử Tổng Hợp
          </button>
          <button className="btn" onClick={() => onNavigate('writing')}>
            <PenTool size={16} /> Luyện Writing 2 Paragraphs
          </button>
          {progress.mistakeIds.length > 0 && (
            <button className="btn btn-danger-outline" onClick={() => onNavigate('mistakes')}>
              <AlertTriangle size={16} /> Ôn lại {progress.mistakeIds.length} câu từng làm sai
            </button>
          )}
        </div>
      </div>

      {/* 4 Skill Cards */}
      <div className="grid-4">
        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span className="pill pill-primary">Vocabulary</span>
            <BookOpen size={18} color="var(--accent)" />
          </div>
          <h3 style={{ fontSize: '1.35rem' }}>
            {progress.knownVocabIds.length}/{allVocab.length} từ
          </h3>
          <div className="progress-track" style={{ margin: '0.5rem 0' }}>
            <div className="progress-fill" style={{ width: `${vocabPct}%` }} />
          </div>
          <p className="muted" style={{ fontSize: '0.82rem', margin: '0 0 0.75rem' }}>
            Kỷ lục Word Sprint: <strong>{progress.bestSprintScore} điểm</strong>
          </p>
          <button className="btn btn-sm" style={{ width: '100%' }} onClick={() => onNavigate('vocab')}>
            Vào học Từ vựng <ArrowRight size={14} />
          </button>
        </div>

        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span className="pill pill-success">Grammar</span>
            <CheckCircle2 size={18} color="var(--success)" />
          </div>
          <h3 style={{ fontSize: '1.35rem' }}>
            {completedTopicCount}/{totalTopics} chủ đề
          </h3>
          <div className="progress-track" style={{ margin: '0.5rem 0' }}>
            <div
              className="progress-fill"
              style={{ width: `${totalTopics ? (completedTopicCount / totalTopics) * 100 : 0}%` }}
            />
          </div>
          <p className="muted" style={{ fontSize: '0.82rem', margin: '0 0 0.75rem' }}>
            {progress.solvedGrammarIds.length}/{GRAMMAR_QUESTIONS.length} câu quiz • TB {avgPct}%
            • Đúng {accuracy}%
          </p>
          <div className="row" style={{ gap: '0.4rem' }}>
            <button className="btn btn-sm" style={{ flex: 1 }} onClick={() => onOpenGrammar('lessons')}>
              <BookOpen size={14} /> Học bài
            </button>
            <button className="btn btn-sm" style={{ flex: 1 }} onClick={() => onOpenGrammar('quiz')}>
              <GraduationCap size={14} /> Luyện nhanh
            </button>
          </div>
        </div>

        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span className="pill pill-warning">Reading</span>
            <FileText size={18} color="var(--warning)" />
          </div>
          <h3 style={{ fontSize: '1.35rem' }}>
            {completedReadingCount}/{totalReadingPassages} bài
          </h3>
          <div className="progress-track" style={{ margin: '0.5rem 0' }}>
            <div className="progress-fill" style={{ width: `${readingPct}%` }} />
          </div>
          <p className="muted" style={{ fontSize: '0.82rem', margin: '0 0 0.75rem' }}>
            Có Highlight &amp; Chỉ dẫn chứng
          </p>
          <button className="btn btn-sm" style={{ width: '100%' }} onClick={() => onNavigate('reading')}>
            Luyện Đọc hiểu <ArrowRight size={14} />
          </button>
        </div>

        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span className="pill pill-primary">Writing 2-Para</span>
            <Flame size={18} color="var(--accent)" />
          </div>
          <h3 style={{ fontSize: '1.35rem' }}>{essayCount} bài nháp</h3>
          <p className="muted" style={{ fontSize: '0.82rem', margin: '0.65rem 0 0.95rem' }}>
            Đoạn 1: Advantages • Đoạn 2: Disadvantages • Check từ nối &amp; Copy Prompt chấm AI 0đ
          </p>
          <button className="btn btn-sm" style={{ width: '100%' }} onClick={() => onNavigate('writing')}>
            Mở Writing Studio <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* 10 Units Map */}
      <div className="card">
        <div className="section-header">
          <div>
            <h2>Bản đồ ôn tập 10 Units — Connectivity Level 3</h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.88rem' }}>
              Bấm vào từng Unit để nhảy thẳng tới phần Từ vựng hoặc Ngữ pháp của Unit đó.
            </p>
          </div>
        </div>

        <div className="grid-2">
          {CONNECTIVITY_UNITS.map((u) => (
            <div
              key={u.id}
              style={{
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '0.95rem',
                background: 'var(--surface-alt)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.55rem'
              }}
            >
              <div>
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <span className="pill pill-primary">{u.code}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {u.grammarFocus}
                  </span>
                </div>
                <h4 style={{ marginTop: '0.45rem', fontSize: '1rem' }}>
                  {u.title} <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>— {u.viTitle}</span>
                </h4>
              </div>
              <div className="row">
                <button
                  className="btn btn-sm"
                  onClick={() => onSelectUnitAndGo(u.id, 'vocab')}
                >
                  Từ vựng
                </button>
                <button
                  className="btn btn-sm"
                  onClick={() => onSelectUnitAndGo(u.id, 'grammar')}
                >
                  Ngữ pháp &amp; Quiz
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="section-header">
          <div>
            <h2>Thống kê học tập</h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.88rem' }}>
              Từ practice theo chủ đề: trung bình, độ chính xác và điểm mạnh/yếu.
            </p>
          </div>
          <span className="pill pill-primary">
            <CheckCircle2 size={14} /> {completedTopicCount}/{totalTopics} lessons
          </span>
        </div>

        <div className="grid-4" style={{ margin: '0.75rem 0' }}>
          <div style={{ background: 'var(--surface-alt)', borderRadius: '10px', padding: '0.7rem' }}>
            <div className="muted" style={{ fontSize: '0.74rem' }}>Topics completed</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>
              {completedTopicCount}/{totalTopics}
            </div>
            <div className="muted" style={{ fontSize: '0.72rem' }}>
              Chưa học: {totalTopics - completedTopicCount}
            </div>
          </div>
          <div style={{ background: 'var(--surface-alt)', borderRadius: '10px', padding: '0.7rem' }}>
            <div className="muted" style={{ fontSize: '0.74rem' }}>Avg lesson score</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{avgPct}%</div>
          </div>
          <div style={{ background: 'var(--surface-alt)', borderRadius: '10px', padding: '0.7rem' }}>
            <div className="muted" style={{ fontSize: '0.74rem' }}>Questions answered</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{answeredTotal}</div>
          </div>
          <div style={{ background: 'var(--surface-alt)', borderRadius: '10px', padding: '0.7rem' }}>
            <div className="muted" style={{ fontSize: '0.74rem' }}>Accuracy</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{accuracy}%</div>
          </div>
        </div>

        <div className="grid-2">
          <div>
            <h4 style={{ fontSize: '0.95rem' }}>Weakest topics</h4>
            {weakest.length ? (
              weakest.map((t) => (
                <div key={t.id} style={{ marginBottom: '0.55rem' }}>
                  <div className="row" style={{ justifyContent: 'space-between', fontSize: '0.82rem' }}>
                    <span>{t.topic ? t.topic.title : t.id}</span>
                    <span className="muted">{t.lastPct || 0}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${t.lastPct || 0}%`, background: 'var(--danger)' }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="muted" style={{ fontSize: '0.85rem' }}>
                Chưa có dữ liệu practice. Hoàn thành một bài học để xem điểm yếu.
              </p>
            )}
          </div>
          <div>
            <h4 style={{ fontSize: '0.95rem' }}>Strongest topics</h4>
            {strongest.length ? (
              strongest.map((t) => (
                <div key={t.id} style={{ marginBottom: '0.55rem' }}>
                  <div className="row" style={{ justifyContent: 'space-between', fontSize: '0.82rem' }}>
                    <span>{t.topic ? t.topic.title : t.id}</span>
                    <span className="muted">{t.lastPct || 0}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${t.lastPct || 0}%`, background: 'var(--success)' }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="muted" style={{ fontSize: '0.85rem' }}>
                Hoàn thành bài học đầu tiên để khám phá điểm mạnh.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
