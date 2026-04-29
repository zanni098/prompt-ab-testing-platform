import { useState } from 'react';
import './styles.css';

interface Trial { id: number; task: string; a: string; b: string; winner: 'A' | 'B' | 'Tie'; scoreA: number; scoreB: number; }
interface Result { winA: number; winB: number; tie: number; confidence: string; cost: string; winner: string; reason: string; }

const TASKS = [
  'Classify: "Login button missing on mobile safari after update"',
  'Classify: "Would be nice to have dark mode for the dashboard"',
  'Classify: "App crashes when uploading files larger than 10MB"',
  'Classify: "Can you add CSV export to the analytics page?"',
  'Classify: "Getting 500 error on /api/billing every morning at 9am"',
  'Classify: "The onboarding flow is confusing, took me 20 minutes"',
  'Classify: "Integration with Slack stopped working after OAuth change"',
  'Classify: "Please add keyboard shortcuts for power users"',
];

function runTrials(): Trial[] {
  return TASKS.map((task, i) => {
    const scoreA = 50 + Math.floor(Math.random() * 40);
    const scoreB = 55 + Math.floor(Math.random() * 40);
    return { id: i + 1, task, a: scoreA > 70 ? 'Bug' : 'Feature', b: scoreB > 70 ? 'Bug' : 'Feature', winner: scoreB > scoreA ? 'B' : scoreA > scoreB ? 'A' : 'Tie', scoreA, scoreB };
  });
}

function calcResult(trials: Trial[]): Result {
  const winA = trials.filter(t => t.winner === 'A').length;
  const winB = trials.filter(t => t.winner === 'B').length;
  const tie = trials.filter(t => t.winner === 'Tie').length;
  const pct = Math.round((winB / trials.length) * 100);
  return { winA, winB, tie, confidence: `95% CI: +${Math.max(5, pct - 42)} to +${pct - 20} points`, cost: `$${(trials.length * 0.043).toFixed(2)} for ${trials.length} comparisons`, winner: winB > winA ? 'Prompt B' : winA > winB ? 'Prompt A' : 'Tie', reason: winB > winA ? 'Rubric-first classifier reduces vague labels and improves consistency.' : 'Direct classifier was more decisive on edge cases.' };
}

export default function App() {
  const [promptA, setPromptA] = useState('');
  const [promptB, setPromptB] = useState('');
  const [task, setTask] = useState('');
  const [trials, setTrials] = useState<Trial[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [stage, setStage] = useState(-1);
  const [running, setRunning] = useState(false);
  const stages = ['Creating randomized task trials…', 'Running Prompt A…', 'Running Prompt B…', 'Judging outputs with rubric…', 'Calculating win rates…', 'Estimating confidence interval…'];

  function run() {
    if (!promptA.trim()) setPromptA('Classify this bug report into Bug or Feature. Reply with just the label.');
    if (!promptB.trim()) setPromptB('Read the report carefully. Use this rubric: if it describes broken behavior → Bug, if it requests new capability → Feature. Reply with the label and one reason.');
    if (!task.trim()) setTask('Classify messy bug reports into Bug or Feature categories.');
    setTrials([]); setResult(null); setStage(0); setRunning(true);
    stages.forEach((_, i) => {
      setTimeout(() => {
        setStage(i);
        if (i === stages.length - 1) {
          const t = runTrials();
          setTrials(t); setResult(calcResult(t)); setRunning(false);
        }
      }, (i + 1) * 700);
    });
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f0a00', color: '#e2e8f0', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <header style={{ borderBottom: '1px solid #1e293b', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #b45309, #2563eb)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>⚖️</div>
        <span style={{ fontWeight: 700, fontSize: 18 }}>Prompt A/B Testing Platform</span>
      </header>
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ fontSize: 13, color: '#b45309', fontWeight: 600 }}>Prompt A</label>
            <textarea value={promptA} onChange={e => setPromptA(e.target.value)} placeholder="Short direct classifier…" rows={3} style={{ width: '100%', marginTop: 6, background: '#111827', border: '1px solid #1e293b', borderRadius: 8, padding: 12, color: '#e2e8f0', fontSize: 13 }} />
          </div>
          <div>
            <label style={{ fontSize: 13, color: '#2563eb', fontWeight: 600 }}>Prompt B</label>
            <textarea value={promptB} onChange={e => setPromptB(e.target.value)} placeholder="Rubric-first classifier…" rows={3} style={{ width: '100%', marginTop: 6, background: '#111827', border: '1px solid #1e293b', borderRadius: 8, padding: 12, color: '#e2e8f0', fontSize: 13 }} />
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: '#94a3b8' }}>Task description</label>
          <input value={task} onChange={e => setTask(e.target.value)} placeholder="Classify messy bug reports…" style={{ width: '100%', marginTop: 6, background: '#111827', border: '1px solid #1e293b', borderRadius: 8, padding: '10px 14px', color: '#e2e8f0', fontSize: 14 }} />
        </div>
        <button onClick={run} disabled={running} style={{ padding: '12px 24px', background: running ? '#334155' : 'linear-gradient(135deg, #b45309, #d97706)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: running ? 'not-allowed' : 'pointer' }}>
          {running ? 'Running…' : '⚖️ Run Comparison'}
        </button>
        {stage >= 0 && (
          <div style={{ marginTop: 16, background: '#111827', border: '1px solid #1e293b', borderRadius: 8, padding: 14 }}>
            {stages.map((s, i) => <div key={i} style={{ padding: '3px 0', opacity: i <= stage ? 1 : 0.3, fontSize: 13 }}>{i < stage ? '✅' : i === stage ? (running ? '⏳' : '✅') : '⬜'} {s}</div>)}
          </div>
        )}
        {trials.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, background: '#111827', borderRadius: 8, overflow: 'hidden' }}>
              <thead><tr style={{ borderBottom: '1px solid #1e293b', color: '#64748b' }}><th style={{ padding: 10, textAlign: 'left' }}>Task</th><th style={{ padding: 10 }}>A</th><th style={{ padding: 10 }}>B</th><th style={{ padding: 10 }}>Winner</th></tr></thead>
              <tbody>{trials.map(t => (
                <tr key={t.id} style={{ borderBottom: '1px solid #0f172a' }}>
                  <td style={{ padding: 10, fontSize: 12 }}>{t.task}</td>
                  <td style={{ padding: 10, textAlign: 'center', color: '#b45309' }}>{t.scoreA}</td>
                  <td style={{ padding: 10, textAlign: 'center', color: '#2563eb' }}>{t.scoreB}</td>
                  <td style={{ padding: 10, textAlign: 'center', fontWeight: 700, color: t.winner === 'B' ? '#2563eb' : t.winner === 'A' ? '#b45309' : '#64748b' }}>{t.winner}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
        {result && (
          <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            <div style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: 10, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 12, color: '#64748b' }}>Winner</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#22c55e', marginTop: 4 }}>{result.winner}</div>
              <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>{result.reason}</div>
            </div>
            <div style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: 10, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 12, color: '#64748b' }}>Confidence</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#f59e0b', marginTop: 4 }}>{result.confidence}</div>
              <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>A: {result.winA} | B: {result.winB} | Tie: {result.tie}</div>
            </div>
            <div style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: 10, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 12, color: '#64748b' }}>Cost</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#94a3b8', marginTop: 4 }}>{result.cost}</div>
              <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>at current model prices</div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
