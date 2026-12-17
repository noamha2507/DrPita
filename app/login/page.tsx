'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Logo from '../components/Logo';

const demoUsers = [
  { name: 'avi', role: 'מנהל' },
  { name: 'ahmad', role: 'ייצור' },
  { name: 'ronen', role: 'מחסן' },
  { name: 'mohamad', role: 'נהג' },
];

const fieldBox =
  'flex items-center gap-2.5 h-12 rounded-[10px] border border-[var(--ht-border)] bg-white px-3.5 focus-within:border-[var(--ht-accent)] focus-within:ring-4 focus-within:ring-[var(--ht-accent-soft)]';

// The global :focus-visible outline is unlayered and beats utilities; the wrapper shows focus instead.
const inputStyle: React.CSSProperties = { outline: 'none' };

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'שם משתמש או סיסמה שגויים'); return; }
      if (remember) localStorage.setItem('drpita_last_user', username);
      localStorage.setItem('user', JSON.stringify(data));
      router.push('/dashboard');
    } catch { setError('שגיאת חיבור לשרת'); }
    finally { setLoading(false); }
  };

  const quickLogin = (name: string) => {
    setUsername(name);
    setPassword('1234');
    setError('');
  };

  return (
    <div className="min-h-screen flex bg-white" dir="rtl" style={{ color: 'var(--ht-primary)' }}>

      {/* ===== form side (right in RTL) ===== */}
      <main id="main-content" className="w-full lg:w-[500px] shrink-0 flex flex-col justify-between gap-8 px-6 sm:px-11 py-8">
        <div className="flex items-center gap-3">
          <Logo size={64} />
          <div>
            <p className="text-[22px] font-bold leading-tight">ד״ר פיתה</p>
            <p className="text-xs opacity-60">מערכת לניהול המפעל</p>
          </div>
        </div>

        <div className="w-full max-w-[360px] mx-auto flex flex-col gap-5">
          <div>
            <h1 className="text-[32px] font-bold leading-tight">כניסה לחשבון</h1>
            <p className="mt-1.5 text-base opacity-65">התחברו כדי להמשיך לעבודה</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="username" className="text-sm font-bold">שם משתמש</label>
              <div className={fieldBox}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="shrink-0 opacity-45" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" /><path d="M4.5 20c.8-4 4-6 7.5-6s6.7 2 7.5 6" />
                </svg>
                <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                  className="flex-1 min-w-0 bg-transparent text-base text-right" style={inputStyle}
                  placeholder="הקלידו שם משתמש" required autoComplete="username" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-bold">סיסמה</label>
              <div className={fieldBox}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="shrink-0 opacity-45" aria-hidden="true">
                  <rect x="4.5" y="10.5" width="15" height="10" rx="3" /><path d="M8 10.5v-3a4 4 0 0 1 8 0v3" />
                </svg>
                <input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 min-w-0 bg-transparent text-base text-right" style={inputStyle}
                  placeholder="הקלידו סיסמה" required autoComplete="current-password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="h-9 min-w-10 text-[13px] font-bold cursor-pointer" style={{ color: 'var(--ht-accent)' }}>
                  {showPassword ? 'הסתר' : 'הצג'}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm opacity-70 cursor-pointer select-none">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4" style={{ accentColor: 'var(--ht-accent)' }} />
              זכרו אותי
            </label>

            <button type="submit" disabled={loading}
              className="h-[50px] rounded-[10px] text-base font-bold text-white flex items-center justify-center gap-2 cursor-pointer bg-[var(--ht-accent)] hover:bg-[var(--ht-accent-hover)] disabled:opacity-60 shadow-[0_8px_20px_rgba(36,86,232,0.25)]">
              {loading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                  מתחבר...
                </>
              ) : 'התחברות'}
            </button>

            {error && (
              <p role="alert" className="text-[13px] font-bold" style={{ color: 'var(--ht-danger)' }}>{error}</p>
            )}
          </form>

          <div className="flex items-center gap-3 text-[13px] opacity-65">
            <span className="flex-1 h-px bg-[var(--ht-border)]" />
            כניסה לדמו לפי תפקיד
            <span className="flex-1 h-px bg-[var(--ht-border)]" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {demoUsers.map(u => {
              const selected = username === u.name;
              return (
                <button key={u.name} type="button" onClick={() => quickLogin(u.name)} aria-pressed={selected}
                  className={`h-10 rounded-[10px] border text-sm font-bold cursor-pointer hover:border-[var(--ht-accent)] ${selected
                    ? 'border-[var(--ht-accent)] bg-[var(--ht-info-bg)] text-[var(--ht-accent)]'
                    : 'border-[var(--ht-border)] bg-white'}`}>
                  {u.role}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-2 text-xs opacity-55">
          <span>© 2026 ד״ר פיתה</span>
          <span>בעיה בכניסה? פנו למנהל המערכת</span>
        </div>
      </main>

      {/* ===== product preview (desktop only) ===== */}
      <aside className="hidden lg:block flex-1 relative overflow-hidden my-3.5 ml-3.5 rounded-[22px] px-14 pt-14 text-white"
        style={{ background: 'var(--ht-primary)' }}>
        <div className="absolute w-[640px] h-[640px] rounded-full -top-[300px] -left-[200px]" aria-hidden="true"
          style={{ background: 'radial-gradient(circle, rgba(36,86,232,0.55), transparent 68%)' }} />
        <h2 className="relative text-4xl font-bold leading-tight">
          מההזמנה ועד המשלוח,<br />
          <span style={{ color: 'var(--brand-gold)' }}>הכול במקום אחד.</span>
        </h2>
        <p className="relative mt-3 text-[16.5px] text-[#b7c2da]">
          הזמנות לקוחות, תוכניות ייצור, מלאי חומרי גלם ומסלולי חלוקה.
        </p>
        <div className="absolute top-[250px] right-10 w-[820px] rounded-[14px] overflow-hidden bg-[var(--ht-surface-container)] shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
          <div className="h-[34px] flex items-center gap-[7px] px-3.5 bg-[#e9ecf3]" aria-hidden="true">
            {[0, 1, 2].map(i => <span key={i} className="w-2.5 h-2.5 rounded-full bg-[#c3cad8]" />)}
          </div>
          <Image src="/dashboard-preview.jpg" alt="לוח הבקרה של המערכת" width={1600} height={1126}
            className="block w-full h-auto" unoptimized />
        </div>
      </aside>
    </div>
  );
}
