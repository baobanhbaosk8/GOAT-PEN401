import React, { useState } from 'react';
import { GraduationCap, UserRound } from 'lucide-react';

export default function NameGate({ onSubmit }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const submit = (event) => {
    event.preventDefault();
    const cleaned = name.trim().slice(0, 32);
    if (!cleaned) {
      setError('Vui lòng nhập tên người chơi để bắt đầu.');
      return;
    }
    if (cleaned.toLowerCase() === 'bạn học') {
      setError('Đừng để tên mặc định "Bạn học" nhé — hãy nhập tên của bạn.');
      return;
    }
    onSubmit(cleaned);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="name-gate-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(15, 23, 42, 0.72)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <form
        onSubmit={submit}
        className="card"
        style={{ maxWidth: 440, width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
      >
        <div className="row" style={{ gap: '0.5rem' }}>
          <div className="brand-badge"><GraduationCap size={20} /></div>
          <div>
            <div style={{ fontWeight: 800 }}>Connectivity 3 Prep</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Team GOAT</div>
          </div>
        </div>
        <h2 id="name-gate-title" style={{ margin: '0.25rem 0 0', fontSize: '1.25rem' }}>
          Nhập tên người chơi
        </h2>
        <p className="muted" style={{ margin: 0, fontSize: '0.86rem' }}>
          Tên của bạn sẽ hiển thị trên bảng điểm, lịch sử bài thi và phần thi đấu.
        </p>
        <input
          autoFocus
          type="text"
          value={name}
          maxLength={32}
          placeholder="Tên của bạn..."
          aria-label="Tên người chơi"
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError('');
          }}
          style={{
            padding: '0.65rem 0.8rem',
            borderRadius: '10px',
            border: `1px solid ${error ? 'var(--danger)' : 'var(--border)'}`,
            background: 'var(--surface)',
            font: 'inherit'
          }}
        />
        {error && <p role="alert" style={{ margin: 0, color: 'var(--danger)', fontSize: '0.84rem' }}>{error}</p>}
        <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
          <UserRound size={16} /> Bắt đầu học
        </button>
      </form>
    </div>
  );
}
