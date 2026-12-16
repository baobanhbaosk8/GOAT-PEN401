import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Lightbulb,
  Sparkles
} from 'lucide-react';
import { PHRASE_BANK, WRITING_PROMPTS } from '../data/writing';
import { analyzeTwoParagraphEssay, buildGradingPrompt } from '../utils/writingAnalyzer';
import { requestWritingFeedback, WRITING_AI_PROVIDERS } from '../utils/writingAi';

export default function WritingLab({ progress, onSaveEssay }) {
  const [promptIdx, setPromptIdx] = useState(0);
  const currentPrompt = WRITING_PROMPTS[promptIdx];

  const saved = progress.savedEssays[currentPrompt.id] || { p1: '', p2: '' };
  const [p1, setP1] = useState(saved.p1);
  const [p2, setP2] = useState(saved.p2);
  const [outline, setOutline] = useState(saved.outline || { p1: {}, p2: {} });
  const [showPlanning, setShowPlanning] = useState(true);
  const [showIdeas, setShowIdeas] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [colorizeModel, setColorizeModel] = useState(true);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Self-check rubric
  const [rubric, setRubric] = useState({
    topicSentences: false,
    twoIdeasEach: false,
    examples: false,
    formalTone: false
  });

  // API keys stay in component state and are not written into shared app progress.
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [aiProvider, setAiProvider] = useState('gemini');
  const [aiModel, setAiModel] = useState(WRITING_AI_PROVIDERS.gemini.models[0]);
  const [apiKey, setApiKey] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState('');
  const [aiError, setAiError] = useState('');

  const selectPrompt = (idx) => {
    setPromptIdx(idx);
    const nextPrompt = WRITING_PROMPTS[idx];
    const nextSaved = progress.savedEssays[nextPrompt.id] || { p1: '', p2: '' };
    setP1(nextSaved.p1);
    setP2(nextSaved.p2);
    setOutline(nextSaved.outline || { p1: {}, p2: {} });
    setAiResult('');
    setAiError('');
    setShowModel(false);
  };

  const handleP1Change = (val) => {
    const oneParagraph = val.replace(/\s*\n+\s*/g, ' ');
    setP1(oneParagraph);
    onSaveEssay(currentPrompt.id, oneParagraph, p2, outline);
  };

  const handleP2Change = (val) => {
    const oneParagraph = val.replace(/\s*\n+\s*/g, ' ');
    setP2(oneParagraph);
    onSaveEssay(currentPrompt.id, p1, oneParagraph, outline);
  };

  const updateOutline = (paragraph, key, value) => {
    const next = { ...outline, [paragraph]: { ...(outline[paragraph] || {}), [key]: value } };
    setOutline(next);
    onSaveEssay(currentPrompt.id, p1, p2, next);
  };

  const insertPhrase = (target, text) => {
    if (target === 'p1') {
      const next = p1 ? `${p1.trimEnd()} ${text}` : text;
      handleP1Change(next);
    } else {
      const next = p2 ? `${p2.trimEnd()} ${text}` : text;
      handleP2Change(next);
    }
  };

  const analysis = useMemo(() => analyzeTwoParagraphEssay(p1, p2), [p1, p2]);
  const buildTwoParagraphPrompt = () => `${buildGradingPrompt(currentPrompt.prompt, p1, p2)}

Required structure: exactly two paragraphs. Paragraph 1 must discuss exactly two advantages only, with explanations and examples where appropriate. Paragraph 2 must discuss exactly two disadvantages, then end with a balanced sentence beginning “Overall,”. Keep that Overall sentence in Paragraph 2 with no line break before it. Do not create a third paragraph or introduce a new argument in the Overall sentence.`;

  const planGroups = [
    { paragraph: 'p1', title: 'Paragraph 1 · Two Advantages', color: 'var(--success)', fields: [['topic', 'Topic sentence'], ['idea1', 'Advantage 1'], ['explanation1', 'Why / how it helps'], ['example1', 'Example'], ['idea2', 'Advantage 2'], ['explanation2', 'Why / how it helps'], ['example2', 'Example']] },
    { paragraph: 'p2', title: 'Paragraph 2 · Two Disadvantages + Overall', color: 'var(--danger)', fields: [['topic', 'Topic sentence'], ['idea1', 'Disadvantage 1'], ['explanation1', 'Effects / why it matters'], ['example1', 'Example'], ['idea2', 'Disadvantage 2'], ['explanation2', 'Effects / why it matters'], ['example2', 'Example'], ['overall', 'Final Overall statement · both sides']] }
  ];

  const handleCopyPrompt = async () => {
    const promptText = buildTwoParagraphPrompt();
    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2200);
    } catch {
      // Fallback if clipboard blocked
      window.prompt('Copy đoạn prompt bên dưới và dán vào Gemini / ChatGPT:', promptText);
    }
  };

  const handleGradeWithApi = async () => {
    if (!apiKey.trim()) {
      setAiError(`Vui lòng nhập API key của ${WRITING_AI_PROVIDERS[aiProvider].label}.`);
      return;
    }
    if (!p1.trim() && !p2.trim()) {
      setAiError('Hãy viết ít nhất vài câu trước khi gửi chấm.');
      return;
    }
    setAiLoading(true);
    setAiError('');
    setAiResult('');
    try {
      const promptText = buildTwoParagraphPrompt();
      setAiResult(await requestWritingFeedback({
        provider: aiProvider,
        model: aiModel.trim(),
        apiKey: apiKey.trim(),
        prompt: promptText
      }));
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="card">
        <div className="section-header" style={{ marginBottom: '0.75rem' }}>
          <div>
            <h2>Writing Studio — Advantage &amp; Disadvantage (2 Paragraphs)</h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.88rem' }}>
              Cấu trúc chuẩn: <strong>Paragraph 1 = Advantages</strong> •{' '}
              <strong>Paragraph 2 = Two Disadvantages + Overall</strong>. Tự kiểm tra từ nối &amp; cân bằng độ dài 0 đồng.
            </p>
          </div>
          <span className="pill pill-primary">{currentPrompt.targetWordsPerPara}</span>
        </div>

        <div className="unit-chips" style={{ marginBottom: '0.85rem' }}>
          {WRITING_PROMPTS.map((item, idx) => (
            <button
              key={item.id}
              className={`unit-chip ${promptIdx === idx ? 'active' : ''}`}
              onClick={() => selectPrompt(idx)}
            >
              Đề {idx + 1} ({item.unit})
            </button>
          ))}
        </div>

        <div
          style={{
            background: 'var(--surface-alt)',
            border: '1px solid var(--primary-soft)',
            borderRadius: '12px',
            padding: '0.95rem 1rem'
          }}
        >
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <strong style={{ color: 'var(--accent)' }}>{currentPrompt.topic}</strong>
            <div className="row">
              <button className="btn btn-sm" onClick={() => setShowIdeas((s) => !s)}>
                <Lightbulb size={14} /> {showIdeas ? 'Ẩn gợi ý ý tưởng' : 'Gợi ý ý tưởng'}
              </button>
              {currentPrompt.model && (
                <button className="btn btn-sm" onClick={() => setShowModel((s) => !s)}>
                  {showModel ? 'Ẩn bài mẫu 2 đoạn' : 'Xem bài mẫu phân tích màu'}
                </button>
              )}
            </div>
          </div>
          <p style={{ margin: 0, fontSize: '0.96rem' }}>{currentPrompt.prompt}</p>

          {showIdeas && (
            <div className="grid-2" style={{ marginTop: '0.85rem' }}>
              <div style={{ background: 'var(--success-soft)', padding: '0.75rem', borderRadius: '10px' }}>
                <strong style={{ color: 'var(--success)', fontSize: '0.86rem' }}>
                  Ý gợi ý cho Đoạn 1 (Advantages):
                </strong>
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.84rem' }}>
                  {currentPrompt.ideas.advantages.map((idea, i) => (
                    <li key={i}>{idea}</li>
                  ))}
                </ul>
              </div>
              <div style={{ background: 'var(--danger-soft)', padding: '0.75rem', borderRadius: '10px' }}>
                <strong style={{ color: 'var(--danger)', fontSize: '0.86rem' }}>
                  Ý gợi ý cho Đoạn 2 (Disadvantages):
                </strong>
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.84rem' }}>
                  {currentPrompt.ideas.disadvantages.map((idea, i) => (
                    <li key={i}>{idea}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {showModel && currentPrompt.model && (
            <div
              style={{
                marginTop: '0.85rem',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                padding: '0.9rem'
              }}
            >
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                <strong style={{ fontSize: '0.9rem' }}>Bài mẫu 2 Paragraph tham khảo</strong>
                <label className="row" style={{ fontSize: '0.8rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={colorizeModel}
                    onChange={(e) => setColorizeModel(e.target.checked)}
                  />
                  Tô màu cấu trúc câu
                </label>
              </div>
              {colorizeModel && (
                <div className="row" style={{ marginBottom: '0.35rem', fontSize: '0.76rem' }}>
                  <span className="model-topic">Topic Sentence</span>
                  <span className="model-idea">Idea</span>
                  <span className="model-explain">Explanation</span>
                  <span className="model-effect">Effect / Result</span>
                  <span className="model-example">Example</span>
                  <span className="model-overall">Overall</span>
                </div>
              )}
              <p className="muted" style={{ margin: '0 0 0.6rem', fontSize: '0.76rem' }}>
                Mỗi ý trong bài mẫu đều đi đủ 4 bước: <strong>Idea → Explanation → Effect → Example</strong>. Đoạn 1 có 2 ý (Advantages), Đoạn 2 có 2 ý (Disadvantages) và kết bằng câu Overall.
              </p>
              <p style={{ margin: '0 0 0.75rem', fontSize: '0.92rem', lineHeight: 1.7 }}>
                <strong>Paragraph 1 (Advantages): </strong>
                {currentPrompt.model.p1.map((seg, i) => (
                  <span key={i} className={colorizeModel ? `model-${seg.role}` : ''}>
                    {seg.text}{' '}
                  </span>
                ))}
              </p>
              <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.7 }}>
                <strong>Paragraph 2 (Two Disadvantages + Overall): </strong>
                {currentPrompt.model.p2.map((seg, i) => (
                  <span key={i} className={colorizeModel ? `model-${seg.role}` : ''}>
                    {seg.text}{' '}
                  </span>
                ))}
                <span className={colorizeModel ? 'model-overall' : ''}>
                  {currentPrompt.model.overall || 'Overall, although this topic has some drawbacks, its benefits can still be significant when people make informed choices.'}
                </span>
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div><h3 style={{ margin: 0 }}>Plan before you write</h3><p className="muted" style={{ margin: 0, fontSize: '0.82rem' }}>Build an outline first. Develop exactly two advantages and two disadvantages clearly, with explanations and examples.</p></div>
          <button className="btn btn-sm" onClick={() => setShowPlanning((value) => !value)}>{showPlanning ? 'Hide outline' : 'Show outline'}</button>
        </div>
        {showPlanning && <div className="grid-2" style={{ marginTop: '0.8rem', gap: '0.8rem' }}>
          {planGroups.map((group) => <section key={group.paragraph} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: '0.75rem' }}>
            <h4 style={{ color: group.color }}>{group.title}</h4>
            {group.fields.map(([key, label]) => <label key={key} style={{ display: 'block', marginTop: '0.55rem', fontSize: '0.8rem', fontWeight: 600 }}>{label}
              <textarea className="essay-textarea" rows="2" style={{ minHeight: 56, marginTop: '0.25rem', padding: '0.55rem', fontSize: '0.85rem' }} value={outline[group.paragraph]?.[key] || ''} onChange={(e) => updateOutline(group.paragraph, key, e.target.value)} />
            </label>)}
          </section>)}
        </div>}
        <div style={{ marginTop: '0.8rem', padding: '0.75rem', borderRadius: 10, background: 'var(--primary-soft)' }}>
          <strong>Balanced Overall statement patterns</strong>
          <p style={{ margin: '0.35rem 0', fontSize: '0.84rem' }}>These final-sentence patterns weigh both sides. Choose the one that fits your topic; “outweigh” is only one option.</p>
          <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.2rem', fontSize: '0.83rem' }}>
            <li><code>Overall, although [disadvantage], [advantages] make it worthwhile.</code> <span className="muted">Although nêu hạn chế, sau đó vế chính giải thích vì sao lợi ích vẫn đáng giá. Ví dụ: Overall, although online classes require self-discipline, they make education more accessible.</span></li>
            <li><code>Overall, despite [disadvantages], [advantages] can outweigh the drawbacks.</code> <span className="muted">Dùng khi bạn đánh giá lợi ích lớn hơn bất tiện. Ví dụ: Overall, despite the cost, the benefits of public transport can outweigh its inconvenience.</span></li>
            <li><code>Overall, while [advantages], [disadvantages] should also be taken into consideration.</code> <span className="muted">Dùng khi muốn ghi nhận lợi ích nhưng vẫn nhắc người đọc cân nhắc hạn chế. Ví dụ: Overall, while e-books are convenient, screen time should also be considered.</span></li>
            <li><code>Overall, although there are some drawbacks, the benefits of [topic] are still significant.</code> <span className="muted">Cách viết đơn giản, cân bằng; không cần dùng “outweigh”. Ví dụ: Overall, although there are some drawbacks, the benefits of volunteering are still significant.</span></li>
          </ul>
          <p className="muted" style={{ fontSize: '0.8rem', marginBottom: 0 }}>Lưu ý: câu Overall nằm cuối Paragraph 2, tóm tắt hai mặt và không nêu luận điểm hoàn toàn mới. Hãy thay phần trong ngoặc bằng ý của đề bài.</p>
        </div>
      </div>

      <div className="split-reading">
        {/* Left: 2-Paragraph Editor */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Paragraph 1 */}
          <div className="card">
            <p className="muted" style={{ fontSize: '0.8rem', margin: '0 0 0.55rem' }}>Advantages only: introduce the benefits, develop exactly two advantages, explain each one, and include relevant examples. Do not add an Overall sentence here.</p>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <h3 style={{ margin: 0, color: 'var(--success)' }}>Paragraph 1 — Advantages (Ưu điểm)</h3>
              <span className="pill pill-success">{analysis.p1Words} từ</span>
            </div>
            <div className="row" style={{ marginBottom: '0.6rem' }}>
              {PHRASE_BANK.advantages.map((item, idx) => (
                <button
                  key={idx}
                  className="btn btn-sm"
                  style={{ fontSize: '0.76rem' }}
                  onClick={() => insertPhrase('p1', item.text)}
                  title={item.text}
                >
                  + {item.label}
                </button>
              ))}
            </div>
            <textarea
              className="essay-textarea"
              value={p1}
              onChange={(e) => handleP1Change(e.target.value)}
              placeholder="Viết đoạn 1 nêu đúng 2 ưu điểm, giải thích và minh họa..."
            />
          </div>

          {/* Paragraph 2 */}
          <div className="card">
            <p className="muted" style={{ fontSize: '0.8rem', margin: '0 0 0.55rem' }}>Keep this as one paragraph: develop exactly two disadvantages, explain each one, then end with one balanced Overall sentence. The Overall sentence stays here, with no line break before it.</p>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <h3 style={{ margin: 0, color: 'var(--danger)' }}>Paragraph 2 — Two Disadvantages + Overall (Nhược điểm)</h3>
              <span className="pill pill-danger">{analysis.p2Words} từ</span>
            </div>
            <div className="row" style={{ marginBottom: '0.6rem' }}>
              {PHRASE_BANK.disadvantages.map((item, idx) => (
                <button
                  key={idx}
                  className="btn btn-sm"
                  style={{ fontSize: '0.76rem' }}
                  onClick={() => insertPhrase('p2', item.text)}
                  title={item.text}
                >
                  + {item.label}
                </button>
              ))}
            </div>
            <textarea
              className="essay-textarea"
              value={p2}
              onChange={(e) => handleP2Change(e.target.value)}
              placeholder="Viết đoạn 2 nêu đúng 2 nhược điểm, giải thích, minh họa và Overall..."
            />
          </div>
        </div>

        {/* Right: Instant Offline Analyzer + AI 0-cost Grading */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.65rem' }}>
              <h3 style={{ margin: 0 }}>Kiểm tra tự động (0đ Offline)</h3>
              <span className="pill pill-primary">Tổng: {analysis.totalWords} từ</span>
            </div>

            <div
              style={{
                padding: '0.65rem 0.85rem',
                borderRadius: '10px',
                fontSize: '0.86rem',
                marginBottom: '0.85rem',
                background:
                  analysis.balanceStatus === 'balanced'
                    ? 'var(--success-soft)'
                    : analysis.balanceStatus === 'unbalanced'
                    ? 'var(--warning-soft)'
                    : 'var(--surface-alt)',
                color:
                  analysis.balanceStatus === 'balanced'
                    ? 'var(--success)'
                    : analysis.balanceStatus === 'unbalanced'
                    ? 'var(--warning)'
                    : 'var(--text-muted)'
              }}
            >
              <strong>Cân đối 2 đoạn:</strong> {analysis.balanceLabel}
            </div>

            <div style={{ padding: '0.6rem 0.8rem', borderRadius: 10, marginBottom: '0.85rem', background: analysis.overallAtEnd ? 'var(--success-soft)' : 'var(--warning-soft)', color: analysis.overallAtEnd ? 'var(--success)' : 'var(--warning)', fontSize: '0.84rem' }}>
              <strong>Overall sentence:</strong> {analysis.overallLabel}
            </div>

            <div style={{ marginBottom: '0.85rem' }}>
              <strong style={{ fontSize: '0.85rem' }}>
                Từ nối (Cohesive devices) đã dùng ({analysis.usedConnectors.length}):
              </strong>
              <div className="row" style={{ marginTop: '0.4rem' }}>
                {analysis.usedConnectors.length > 0 ? (
                  analysis.usedConnectors.map((c) => (
                    <span key={c} className="pill pill-success">
                      {c}
                    </span>
                  ))
                ) : (
                  <span className="muted" style={{ fontSize: '0.82rem' }}>
                    Chưa phát hiện từ nối học thuật (hãy dùng nút chèn nhanh bên trái!).
                  </span>
                )}
              </div>
            </div>

            {analysis.repeatedWords.length > 0 && (
              <div style={{ marginBottom: '0.85rem' }}>
                <strong style={{ fontSize: '0.85rem', color: 'var(--warning)' }}>
                  Cảnh báo lặp từ (nên paraphrase để tăng điểm từ vựng):
                </strong>
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.82rem' }}>
                  {analysis.repeatedWords.map((item) => (
                    <li key={item.word}>
                      <strong>{item.word}</strong> ({item.count} lần)
                      {item.suggestion ? ` → thử thay bằng: ${item.suggestion}` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {analysis.contractions.length > 0 && (
              <div
                style={{
                  padding: '0.55rem 0.75rem',
                  borderRadius: '8px',
                  background: 'var(--danger-soft)',
                  fontSize: '0.82rem',
                  color: 'var(--danger)',
                  marginBottom: '0.85rem'
                }}
              >
                <AlertTriangle size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                Tránh viết tắt trong văn học thuật: <strong>{analysis.contractions.join(', ')}</strong>
              </div>
            )}

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
              <strong style={{ fontSize: '0.85rem' }}>Checklist trước khi nộp:</strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.4rem', fontSize: '0.83rem' }}>
                {[
                  ['topicSentences', 'Mỗi đoạn đều có Topic Sentence mở đầu rõ ràng'],
                  ['twoIdeasEach', 'Đoạn 1 có exactly 2 ưu điểm, Đoạn 2 có exactly 2 nhược điểm'],
                  ['examples', 'Có ít nhất 1 ví dụ cụ thể (For instance / For example)'],
                  ['formalTone', 'Không viết tắt, không dùng tiếng lóng']
                ].map(([key, label]) => (
                  <label key={key} className="row" style={{ cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={rubric[key]}
                      onChange={(e) => setRubric((r) => ({ ...r, [key]: e.target.checked }))}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* 0-cost AI Grading */}
          <div className="card" style={{ background: 'var(--surface-alt)' }}>
            <h3 style={{ margin: '0 0 0.4rem' }}>Chấm bài bằng AI (0 đồng)</h3>
            <p className="muted" style={{ fontSize: '0.83rem', margin: '0 0 0.75rem' }}>
              Chọn nhà cung cấp và model, rồi dùng API key của bạn để nhận góp ý trực tiếp. Bạn cũng có thể copy prompt để chấm bằng ứng dụng AI.
            </p>
            <div className="row">
              <button className="btn btn-primary" onClick={handleCopyPrompt}>
                {copiedPrompt ? <Check size={16} /> : <Copy size={16} />}
                {copiedPrompt ? 'Đã copy Prompt!' : 'Copy Prompt chấm bài'}
              </button>
              <button className="btn" onClick={() => setShowAiPanel((s) => !s)}>
                <KeyRound size={15} /> Cấu hình AI API
              </button>
            </div>

            {showAiPanel && (
              <div style={{ marginTop: '0.85rem', paddingTop: '0.75rem', borderTop: '1px dashed var(--border)' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.3rem' }}>Nhà cung cấp</label>
                <select
                  value={aiProvider}
                  onChange={(e) => {
                    const nextProvider = e.target.value;
                    setAiProvider(nextProvider);
                    setAiModel(WRITING_AI_PROVIDERS[nextProvider].models[0]);
                    setAiError('');
                  }}
                  style={{ width: '100%', padding: '0.55rem', borderRadius: '8px', border: '1px solid var(--border)', marginBottom: '0.6rem' }}
                >
                  {Object.entries(WRITING_AI_PROVIDERS).map(([id, provider]) => <option key={id} value={id}>{provider.label}</option>)}
                </select>
                <label style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.3rem' }}>Model (có thể nhập model ID khác)</label>
                <input
                  list={`writing-models-${aiProvider}`}
                  value={aiModel}
                  onChange={(e) => setAiModel(e.target.value)}
                  placeholder="Chọn hoặc nhập model ID"
                  style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border)', marginBottom: '0.6rem' }}
                />
                <datalist id={`writing-models-${aiProvider}`}>
                  {WRITING_AI_PROVIDERS[aiProvider].models.map((model) => <option key={model} value={model} />)}
                </datalist>
                <div style={{ fontSize: '0.8rem', marginBottom: '0.6rem' }}>
                  Lấy key tại <a href={WRITING_AI_PROVIDERS[aiProvider].keyUrl} target="_blank" rel="noreferrer">trang nhà cung cấp</a>.
                </div>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  autoComplete="off"
                  placeholder={`Dán API key của ${WRITING_AI_PROVIDERS[aiProvider].label}...`}
                  style={{
                    width: '100%',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    marginBottom: '0.55rem'
                  }}
                />
                <button
                  className="btn btn-sm btn-primary"
                  disabled={aiLoading}
                  onClick={handleGradeWithApi}
                >
                  <Sparkles size={14} /> {aiLoading ? 'Đang chấm bài...' : `Gửi tới ${WRITING_AI_PROVIDERS[aiProvider].label}`}
                </button>
                <p className="muted" style={{ fontSize: '0.76rem', marginTop: '0.55rem' }}>
                  Key chỉ được giữ tạm trong trang đang mở và gửi trực tiếp tới nhà cung cấp đã chọn. Trình duyệt của bạn gọi API trực tiếp, nên hãy chỉ dùng key cá nhân có giới hạn chi phí; không nhập key dùng chung trên máy công cộng.
                </p>
                {aiError && (
                  <p style={{ color: 'var(--danger)', fontSize: '0.82rem', marginTop: '0.5rem' }}>
                    {aiError}
                  </p>
                )}
                {aiResult && (
                  <div
                    style={{
                      marginTop: '0.75rem',
                      padding: '0.85rem',
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      borderRadius: '10px',
                      whiteSpace: 'pre-wrap',
                      fontSize: '0.85rem'
                    }}
                  >
                    {aiResult}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
