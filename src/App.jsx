import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Moon,
  PenTool,
  RotateCcw,
  Sun,
  Target,
  Trophy
} from 'lucide-react';
import { loadProgress, resetProgress, saveProgress } from './utils/storage';
import { VOCABULARY_ITEMS } from './data/vocabulary';
import Dashboard from './components/Dashboard';
import VocabLab from './components/VocabLab';
import GrammarLab from './components/GrammarLab';
import ReadingLab from './components/ReadingLab';
import WritingLab from './components/WritingLab';
import MockTest from './components/MockTest';
import TestCenter from './components/TestCenter';
import MistakeBank from './components/MistakeBank';
import CompetitionHub from './components/CompetitionHub';
import NameGate from './components/NameGate';

export default function App() {
  const initialRoomCode = new URLSearchParams(window.location.search).get('room') || '';
  const [tab, setTab] = useState(() => initialRoomCode ? 'competition' : 'dashboard');
  const [selectedUnit, setSelectedUnit] = useState('all');
  const [progress, setProgress] = useState(() => loadProgress());
  const [needsName, setNeedsName] = useState(() => !String(progress.studentName || '').trim());
  const [grammarMode, setGrammarMode] = useState('quiz');
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem('connectivity3-theme') === 'dark'; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
    try { localStorage.setItem('connectivity3-theme', darkMode ? 'dark' : 'light'); } catch { /* Storage can be disabled. */ }
  }, [darkMode]);

  // Mini Pomodoro timer in topbar
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoActive, setPomoActive] = useState(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    if (!pomoActive) return;
    if (pomoSeconds <= 0) {
      setPomoActive(false);
      return;
    }
    const id = setTimeout(() => setPomoSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [pomoActive, pomoSeconds]);

  const handleToggleKnownVocab = (vocabId) => {
    setProgress((prev) => {
      const exists = prev.knownVocabIds.includes(vocabId);
      const knownVocabIds = exists
        ? prev.knownVocabIds.filter((id) => id !== vocabId)
        : [...prev.knownVocabIds, vocabId];
      return { ...prev, knownVocabIds };
    });
  };

  const handleUpdateSprintBest = (score) => {
    setProgress((prev) => ({
      ...prev,
      bestSprintScore: Math.max(prev.bestSprintScore, score)
    }));
  };

  const handleRecordGrammarAnswer = (questionId, isCorrect) => {
    setProgress((prev) => {
      const solvedGrammarIds = isCorrect
        ? Array.from(new Set([...prev.solvedGrammarIds, questionId]))
        : prev.solvedGrammarIds;
      const mistakeIds = isCorrect
        ? prev.mistakeIds.filter((id) => id !== questionId)
        : Array.from(new Set([...prev.mistakeIds, questionId]));
      return { ...prev, solvedGrammarIds, mistakeIds };
    });
  };

  const handleResolveMistake = (questionId) => {
    setProgress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
      solvedGrammarIds: Array.from(new Set([...prev.solvedGrammarIds, questionId]))
    }));
  };

  const handleMarkReadingCompleted = (passageId) => {
    setProgress((prev) => ({
      ...prev,
      completedReadingIds: Array.from(new Set([...prev.completedReadingIds, passageId]))
    }));
  };

  const handleSaveReadingResult = (entry) => {
    setProgress((prev) => ({
      ...prev,
      readingHistory: [entry, ...(prev.readingHistory || [])].slice(0, 100)
    }));
  };

  const handleSaveCustomReadingPassages = (customReadingPassages) => {
    setProgress((prev) => ({ ...prev, customReadingPassages }));
  };

  const handleSaveReadingOverrides = (readingOverrides) => {
    setProgress((prev) => ({ ...prev, readingOverrides }));
  };

  const handleSaveEssay = (promptId, p1, p2, outline) => {
    setProgress((prev) => ({
      ...prev,
      savedEssays: {
        ...prev.savedEssays,
        [promptId]: { p1, p2, outline, updatedAt: new Date().toISOString() }
      }
    }));
  };

  const handleSaveMockResult = (entry) => {
    setProgress((prev) => ({
      ...prev,
      mockHistory: [entry, ...prev.mockHistory].slice(0, 20)
    }));
  };

  const handleSaveTestResult = (entry) => {
    setProgress((prev) => ({
      ...prev,
      grammarTestHistory: [entry, ...(prev.grammarTestHistory || [])].slice(0, 30)
    }));
  };

  const handleClearTestHistory = () => {
    setProgress((prev) => ({ ...prev, grammarTestHistory: [] }));
  };

  const handleUpdateTopic = (topicId, result) => {
    setProgress((prev) => {
      const pct = result.pct || 0;
      const completedTopicIds =
        pct >= 70 && !(prev.completedTopicIds || []).includes(topicId)
          ? [...prev.completedTopicIds, topicId]
          : prev.completedTopicIds || [];

      const prevStats = (prev.topicStats && prev.topicStats[topicId]) || {
        attempts: 0,
        answered: 0,
        correct: 0,
        bestPct: 0,
        lastPct: 0
      };
      const topicStats = {
        ...(prev.topicStats || {}),
        [topicId]: {
          attempts: prevStats.attempts + 1,
          answered: result.total || 0,
          correct: result.correctCount || 0,
          bestPct: Math.max(prevStats.bestPct || 0, pct),
          lastPct: pct
        }
      };
      const recentTopicIds = [
        topicId,
        ...((prev.recentTopicIds || []).filter((id) => id !== topicId))
      ].slice(0, 20);

      const correctIds = (result.rows || []).filter((r) => r.isCorrect).map((r) => r.ex.id);
      const wrongIds = (result.rows || []).filter((r) => !r.isCorrect).map((r) => r.ex.id);
      const mistakeIds = Array.from(
        new Set([...(prev.mistakeIds || []), ...wrongIds])
      ).filter((id) => !correctIds.includes(id));

      return {
        ...prev,
        completedTopicIds,
        topicStats,
        recentTopicIds,
        lastTopicId: topicId,
        mistakeIds
      };
    });
  };

  const handleSelectUnitAndGo = (unitId, targetTab) => {
    setSelectedUnit(unitId);
    setTab(targetTab);
  };

  const handleAddCustomVocab = (newItems) => {
    setProgress((prev) => ({
      ...prev,
      customVocab: [...(prev.customVocab || []), ...newItems]
    }));
  };

  const handleRemoveCustomVocab = (vocabId) => {
    setProgress((prev) => ({
      ...prev,
      customVocab: (prev.customVocab || []).filter((item) => item.id !== vocabId),
      knownVocabIds: prev.knownVocabIds.filter((id) => id !== vocabId)
    }));
  };

  const allVocab = [...VOCABULARY_ITEMS, ...(progress.customVocab || [])];

  const pomoMins = String(Math.floor(pomoSeconds / 60)).padStart(2, '0');
  const pomoSecs = String(pomoSeconds % 60).padStart(2, '0');

  return (
    <div className="app-shell">
      {needsName && (
        <NameGate
          onSubmit={(name) => {
            setProgress((prev) => ({ ...prev, studentName: name }));
            setNeedsName(false);
          }}
        />
      )}
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand" style={{ cursor: 'pointer' }} onClick={() => setTab('dashboard')}>
            <div className="brand-badge">
              <GraduationCap size={20} />
            </div>
            <div>
              <div>Connectivity 3 Prep</div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Team GOAT
              </div>
            </div>
          </div>

          <nav className="nav-tabs">
            <button
              className={`nav-tab ${tab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setTab('dashboard')}
            >
              <LayoutDashboard size={15} /> Tổng quan
            </button>
            <button
              className={`nav-tab ${tab === 'vocab' ? 'active' : ''}`}
              onClick={() => setTab('vocab')}
            >
              <BookOpen size={15} /> Vocab
            </button>
            <button
              className={`nav-tab ${tab === 'grammar' ? 'active' : ''}`}
              onClick={() => setTab('grammar')}
            >
              <CheckCircle2 size={15} /> Grammar
            </button>
            <button
              className={`nav-tab ${tab === 'reading' ? 'active' : ''}`}
              onClick={() => setTab('reading')}
            >
              <FileText size={15} /> Reading
            </button>
            <button
              className={`nav-tab ${tab === 'writing' ? 'active' : ''}`}
              onClick={() => setTab('writing')}
            >
              <PenTool size={15} /> Writing 2-Para
            </button>
            <button
              className={`nav-tab ${tab === 'mock' ? 'active' : ''}`}
              onClick={() => setTab('mock')}
            >
              <Target size={15} /> Mock Test
            </button>
            <button
              className={`nav-tab ${tab === 'competition' ? 'active' : ''}`}
              onClick={() => setTab('competition')}
            >
              <Trophy size={15} /> Thi đấu
            </button>
            <button
              className={`nav-tab ${tab === 'tests' ? 'active' : ''}`}
              onClick={() => setTab('tests')}
            >
              <ClipboardCheck size={15} /> Bài thi
            </button>
            <button
              className={`nav-tab ${tab === 'mistakes' ? 'active' : ''}`}
              onClick={() => setTab('mistakes')}
            >
              <AlertTriangle size={15} /> Lỗi sai
              {progress.mistakeIds.length > 0 && (
                <span className="badge-count">{progress.mistakeIds.length}</span>
              )}
            </button>
          </nav>

          <div className="row">
            <button
              className="btn btn-sm"
              onClick={() => setDarkMode((mode) => !mode)}
              aria-label={darkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              title={darkMode ? 'Giao diện sáng' : 'Giao diện tối'}
            >
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
              {darkMode ? 'Sáng' : 'Tối'}
            </button>
            <button
              className="btn btn-sm"
              onClick={() => setPomoActive((a) => !a)}
              title="Đồng hồ tập trung 25 phút học nhóm"
            >
              <Clock size={14} /> {pomoMins}:{pomoSecs} {pomoActive ? '⏸' : '▶'}
            </button>
            <button
              className="btn btn-sm"
              title="Đặt lại tiến độ học"
              onClick={() => {
                if (window.confirm('Bạn muốn xóa toàn bộ tiến độ lưu trên máy này?')) {
                  setProgress(resetProgress());
                  setNeedsName(true);
                }
              }}
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>
      </header>

      <main className="main-container">
        {tab === 'dashboard' && (
          <Dashboard
            progress={progress}
            allVocab={allVocab}
            onNavigate={setTab}
            onSelectUnitAndGo={handleSelectUnitAndGo}
            onUpdateName={(name) => setProgress((prev) => ({ ...prev, studentName: name }))}
            onOpenGrammar={(mode) => {
              setGrammarMode(mode);
              setTab('grammar');
            }}
          />
        )}
        {tab === 'vocab' && (
          <VocabLab
            selectedUnit={selectedUnit}
            onChangeUnit={setSelectedUnit}
            progress={progress}
            allVocab={allVocab}
            onToggleKnown={handleToggleKnownVocab}
            onUpdateSprintBest={handleUpdateSprintBest}
            onAddCustomVocab={handleAddCustomVocab}
            onRemoveCustomVocab={handleRemoveCustomVocab}
          />
        )}
        {tab === 'grammar' && (
          <GrammarLab
            selectedUnit={selectedUnit}
            onChangeUnit={setSelectedUnit}
            progress={progress}
            onRecordGrammarAnswer={handleRecordGrammarAnswer}
            onUpdateTopic={handleUpdateTopic}
          />
        )}
        {tab === 'reading' && (
          <ReadingLab
            progress={progress}
            onMarkReadingCompleted={handleMarkReadingCompleted}
            onSaveReadingResult={handleSaveReadingResult}
            onAddCustomVocab={handleAddCustomVocab}
            onSaveCustomReadingPassages={handleSaveCustomReadingPassages}
            onSaveReadingOverrides={handleSaveReadingOverrides}
          />
        )}
        {tab === 'writing' && (
          <WritingLab progress={progress} onSaveEssay={handleSaveEssay} />
        )}
        {tab === 'mock' && (
          <MockTest progress={progress} allVocab={allVocab} onSaveMockResult={handleSaveMockResult} />
        )}
        {tab === 'competition' && (
          <CompetitionHub studentName={progress.studentName} initialRoomCode={initialRoomCode} />
        )}
        {tab === 'tests' && (
          <TestCenter
            progress={progress}
            onSaveTestResult={handleSaveTestResult}
            onClearTestHistory={handleClearTestHistory}
          />
        )}
        {tab === 'mistakes' && (
          <MistakeBank
            mistakeIds={progress.mistakeIds}
            onResolveMistake={handleResolveMistake}
            onClearAll={() => setProgress((prev) => ({ ...prev, mistakeIds: [] }))}
          />
        )}
      </main>
    </div>
  );
}
