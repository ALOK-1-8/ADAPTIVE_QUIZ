import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setDomain, resetQuiz } from '../features/quiz/quizSlice';
import { Cpu, Trophy, History, Leaf } from 'lucide-react';
import Layout from '../components/Common/Layout';

const DOMAINS = [
  { id: 18, name: 'Computers', sub: 'Hardware · Software · Web', Icon: Cpu, accent: '#00f5c4' },
  { id: 21, name: 'Sports', sub: 'Records · Athletes · Teams', Icon: Trophy, accent: '#ffb830' },
  { id: 23, name: 'History', sub: 'Empires · Events · People', Icon: History, accent: '#c084fc' },
  { id: 17, name: 'Science', sub: 'Physics · Biology · Space', Icon: Leaf, accent: '#34d399' },
];

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { history } = useSelector(state => state.quiz);
  const topics = Object.entries(history.reduce((acc, item) => {
    const name = item.topic || 'General';
    acc[name] ||= { correct: 0, total: 0 };
    acc[name].total += 1;
    if (item.correct) acc[name].correct += 1;
    return acc;
  }, {})).map(([name, stats]) => ({ name, ...stats, accuracy: Math.round(stats.correct / stats.total * 100) }));
  const weakest = [...topics].filter(topic => topic.total >= 2).sort((a, b) => a.accuracy - b.accuracy)[0];

  const start = domain => {
    dispatch(resetQuiz());
    dispatch(setDomain({ id: domain.id, name: domain.name }));
    navigate('/quiz');
  };

  return <Layout>
    <div className="anim-fade-up" style={{ textAlign: 'center', marginBottom: '3rem', paddingTop: '1rem' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'Rajdhani, sans-serif', color: 'var(--neon)', background: 'rgba(0,245,196,0.08)', border: '1px solid rgba(0,245,196,0.2)', padding: '5px 14px', borderRadius: 99, marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: '0.75rem' }}><span className="anim-neon-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--neon)' }} /> Adaptive difficulty engine</div>
      <h1 style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 1.05, color: 'var(--text)', marginBottom: '1.25rem' }}>Ready to <span className="glow-neon" style={{ color: 'var(--neon)' }}>Level Up?</span></h1>
      <p style={{ color: 'var(--muted)', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>Pick a domain and learn at your pace. Questions adjust to your answers, while your topic insights guide what to practice next.</p>
    </div>
    {weakest && <div style={{ maxWidth: 860, margin: '-1.5rem auto 2rem', padding: '1rem 1.25rem', borderRadius: 14, border: '1px solid rgba(0,245,196,0.2)', background: 'rgba(0,245,196,0.05)', color: 'var(--muted)', lineHeight: 1.6 }}><strong style={{ color: 'var(--neon)' }}>Recommended focus:</strong> {weakest.name} · {weakest.accuracy}% accuracy across {weakest.total} questions. Choose a related domain below to practice more.</div>}
    <div className="anim-fade-up stagger-5" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 860, margin: '0 auto' }}>
      {DOMAINS.map(({ Icon, ...domain }) => <button key={domain.id} onClick={() => start(domain)} style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid var(--border)', borderRadius: 20, padding: '1.75rem', textAlign: 'left', cursor: 'pointer', color: 'var(--text)', transition: 'transform 0.2s, border-color 0.2s' }} onMouseEnter={event => { event.currentTarget.style.transform = 'translateY(-4px)'; event.currentTarget.style.borderColor = domain.accent; }} onMouseLeave={event => { event.currentTarget.style.transform = 'translateY(0)'; event.currentTarget.style.borderColor = 'var(--border)'; }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: `${domain.accent}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}><Icon size={22} color={domain.accent} /></div>
        <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: '1.4rem', marginBottom: 4 }}>{domain.name}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{domain.sub}</div>
        <div style={{ marginTop: '1.5rem', fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: '0.8rem', color: domain.accent, letterSpacing: '0.08em' }}>START QUIZ →</div>
      </button>)}
    </div>
    <p style={{ textAlign: 'center', marginTop: '3rem', fontSize: '0.78rem', color: 'var(--muted)' }}>Three correct answers in a row raises difficulty · repeated mistakes ease it back</p>
  </Layout>;
}
