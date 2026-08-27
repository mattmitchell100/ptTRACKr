import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Logo } from './Logo';

type LandingPageProps = {
  primaryLabel: string;
  onPrimaryAction: () => void;
  helperText?: string | null;
};

/* ---------- Icons ---------- */

type IconName =
  | 'arrow'
  | 'check'
  | 'chart'
  | 'clock'
  | 'close'
  | 'shield'
  | 'sparkle'
  | 'swap'
  | 'users'
  | 'whistle';

const ICON_PATHS: Record<IconName, React.ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="M5 13l4 4L19 7" />,
  chart: <path d="M3 21h18M5 21V10m4 11V6m4 15V13m4 8V8m4 13V4" />,
  clock: <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
  close: <path d="M6 18L18 6M6 6l12 12" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  sparkle: <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />,
  swap: <path d="M7 4l-4 4 4 4M3 8h13M17 20l4-4-4-4M21 16H8" />,
  users: <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />,
  whistle: <path d="M3 12h7l-2-2 4-4 7 7-4 4-2-2v7H3z" />
};

const Icon: React.FC<{ name: IconName; className?: string; stroke?: number }> = ({
  name,
  className = 'h-5 w-5',
  stroke = 2
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {ICON_PATHS[name]}
  </svg>
);

/* ---------- Court motifs ---------- */

const CourtMotif: React.FC<{ className?: string; opacity?: number }> = ({
  className = '',
  opacity = 0.18
}) => (
  <svg
    viewBox="0 0 1200 800"
    preserveAspectRatio="xMidYMid slice"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
    style={{ opacity }}
  >
    <defs>
      <radialGradient id="court-center-glow" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor="var(--accent-500)" stopOpacity="0.6" />
        <stop offset="60%" stopColor="var(--accent-500)" stopOpacity="0.05" />
        <stop offset="100%" stopColor="var(--accent-500)" stopOpacity="0" />
      </radialGradient>
    </defs>
    <g fill="none" className="court-stroke" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="60" y="60" width="1080" height="680" rx="4" />
      <line x1="600" y1="60" x2="600" y2="740" />
      <circle cx="600" cy="400" r="80" />
      <circle cx="600" cy="400" r="22" />
      <rect x="60" y="280" width="190" height="240" />
      <line x1="250" y1="280" x2="250" y2="520" />
      <circle cx="250" cy="400" r="80" strokeDasharray="6 6" />
      <path d="M 60 140 L 160 140 A 260 260 0 0 1 160 660 L 60 660" />
      <circle cx="105" cy="400" r="14" />
      <line x1="120" y1="380" x2="120" y2="420" />
      <rect x="950" y="280" width="190" height="240" />
      <line x1="950" y1="280" x2="950" y2="520" />
      <circle cx="950" cy="400" r="80" strokeDasharray="6 6" />
      <path d="M 1140 140 L 1040 140 A 260 260 0 0 0 1040 660 L 1140 660" />
      <circle cx="1095" cy="400" r="14" />
      <line x1="1080" y1="380" x2="1080" y2="420" />
    </g>
    <circle cx="600" cy="400" r="180" fill="url(#court-center-glow)" />
  </svg>
);

const KeyMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className} fill="none">
    <g className="court-stroke" strokeWidth="1.5" opacity="0.35">
      <rect x="60" y="20" width="80" height="120" />
      <circle cx="100" cy="140" r="40" strokeDasharray="4 4" />
      <line x1="60" y1="140" x2="140" y2="140" />
      <circle cx="100" cy="20" r="6" />
    </g>
  </svg>
);

/* ---------- Atoms ---------- */

const Eyebrow: React.FC<{ children: React.ReactNode; accent?: boolean; className?: string }> = ({
  children,
  accent = false,
  className = ''
}) => (
  <span
    className={`inline-block text-xs font-bold uppercase tracking-[0.18em] ${
      accent ? 'text-accent-300' : 'text-slate-400'
    } ${className}`}
  >
    {children}
  </span>
);

type DisplayProps = {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
};
const Display: React.FC<DisplayProps> = ({ children, className = '', as: Tag = 'h2' }) => (
  <Tag className={`font-oswald uppercase italic text-white leading-[1.05] ${className}`}>
    {children}
  </Tag>
);

type ButtonProps = {
  children: React.ReactNode;
  tone?: 'primary' | 'ghost' | 'outline' | 'quiet';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
};

const Button: React.FC<ButtonProps> = ({
  children,
  tone = 'primary',
  size = 'md',
  glow = false,
  onClick,
  className = '',
  type = 'button'
}) => {
  const base = 'inline-flex items-center justify-center gap-2 font-bold uppercase tracking-[0.12em] rounded-xl transition-all duration-200';
  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'px-3 py-2 text-xs',
    md: 'px-5 py-3 text-sm',
    lg: 'px-7 py-4 text-sm'
  };
  const tones: Record<NonNullable<ButtonProps['tone']>, string> = {
    primary: `bg-accent-600 hover:bg-accent-500 text-white ${glow ? 'shadow-accent-glow' : ''}`,
    ghost: 'bg-slate-800/60 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500',
    quiet: 'bg-transparent text-slate-300 hover:text-white',
    outline: 'bg-transparent text-white border-2 border-slate-700 hover:border-accent-500'
  };
  return (
    <button type={type} onClick={onClick} className={`${base} ${sizes[size]} ${tones[tone]} ${className}`}>
      {children}
    </button>
  );
};

type CardProps = {
  children: React.ReactNode;
  className?: string;
  tone?: 'default' | 'soft' | 'accent' | 'ghost';
};

const Card: React.FC<CardProps> = ({ children, className = '', tone = 'default' }) => {
  const tones: Record<NonNullable<CardProps['tone']>, string> = {
    default: 'bg-slate-800/60 border border-slate-700',
    soft: 'bg-slate-800/40 border border-slate-800',
    accent: 'bg-accent-tint-05 border border-accent-tint-40',
    ghost: 'bg-transparent border border-slate-800'
  };
  return <div className={`rounded-3xl ${tones[tone]} ${className}`}>{children}</div>;
};

type PillProps = {
  children: React.ReactNode;
  tone?: 'neutral' | 'outline' | 'accent' | 'success' | 'live';
  className?: string;
};
const Pill: React.FC<PillProps> = ({ children, tone = 'neutral', className = '' }) => {
  const tones: Record<NonNullable<PillProps['tone']>, string> = {
    neutral: 'bg-slate-800 text-slate-300 border border-slate-700',
    outline: 'bg-transparent text-slate-300 border border-slate-700',
    accent: 'bg-accent-tint-10 text-accent-300 border border-accent-tint-40',
    success: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30',
    live: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/40'
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
};

type AvatarTone = 'neutral' | 'on' | 'incoming' | 'outgoing' | 'bench';
const NumberAvatar: React.FC<{ number: number | string; size?: 'sm' | 'md'; tone?: AvatarTone }> = ({
  number,
  size = 'md',
  tone = 'neutral'
}) => {
  const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-10 h-10 text-base' };
  const tones: Record<AvatarTone, string> = {
    neutral: 'bg-slate-700 text-white',
    on: 'bg-accent-tint-20 text-accent-300 ring-1 ring-[var(--accent-tint-40)]',
    incoming: 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40',
    outgoing: 'bg-red-500/20 text-red-300 ring-1 ring-red-500/40',
    bench: 'bg-slate-800 text-slate-400 ring-1 ring-slate-700'
  };
  return (
    <span
      className={`flex items-center justify-center rounded-full font-oswald font-semibold tab-num ${sizes[size]} ${tones[tone]}`}
    >
      {number}
    </span>
  );
};

/* ---------- Scroll reveal ---------- */

const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className = ''
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('in');
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

/* ---------- Live Game Mockup ---------- */

type RosterEntry = { id: number; num: number; name: string };
const ROSTER: RosterEntry[] = [
  { id: 1, num: 23, name: 'Reyes' },
  { id: 2, num: 11, name: 'Carter' },
  { id: 3, num: 7, name: 'Brooks' },
  { id: 4, num: 32, name: 'Diaz' },
  { id: 5, num: 4, name: 'Hill' },
  { id: 6, num: 14, name: 'Park' },
  { id: 7, num: 21, name: 'Ortega' },
  { id: 8, num: 9, name: 'Webb' }
];

const fmtClock = (s: number) => {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const ss = (s % 60).toString().padStart(2, '0');
  return `${m}:${ss}`;
};

const LiveGameMockup: React.FC = () => {
  const [seconds, setSeconds] = useState(7 * 60 + 42);
  const [period, setPeriod] = useState(2);
  const [running, setRunning] = useState(true);
  const [onCourt, setOnCourt] = useState<number[]>([1, 2, 3, 4, 5]);
  const [lastSub, setLastSub] = useState<{ out: number | null; in: number | null; t: number }>({
    out: null,
    in: null,
    t: 0
  });
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSeconds((s) => (s <= 0 ? 9 * 60 + 30 : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setOnCourt((prev) => {
        const benchIds = ROSTER.map((p) => p.id).filter((id) => !prev.includes(id));
        if (benchIds.length === 0) return prev;
        const outIdx = Math.floor(Math.random() * prev.length);
        const inIdx = Math.floor(Math.random() * benchIds.length);
        const outId = prev[outIdx];
        const inId = benchIds[inIdx];
        setLastSub({ out: outId, in: inId, t: Date.now() });
        const next = [...prev];
        next[outIdx] = inId;
        return next;
      });
    }, 9000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    const id = window.setInterval(() => setPeriod((p) => (p % 4) + 1), 22000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, []);

  const onCourtPlayers = ROSTER.filter((p) => onCourt.includes(p.id));
  const benchPlayers = ROSTER.filter((p) => !onCourt.includes(p.id));

  const minutes = useMemo(() => {
    const m: Record<number, number> = {};
    ROSTER.forEach((p) => {
      m[p.id] = 8 + ((p.id * 37) % 11) * 30 + ((p.id * 13) % 60);
    });
    return m;
  }, []);

  const subStillFlashing = lastSub.in !== null && now - lastSub.t < 3500;

  return (
    <div className="relative">
      <div className="absolute -inset-3 rounded-[28px] bg-accent-tint-05 blur-2xl pointer-events-none" />
      <Card className="relative p-5 sm:p-6 backdrop-blur">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-md"
              style={{ background: 'linear-gradient(135deg,var(--accent-500),var(--accent-600))' }}
            />
            <span className="text-white text-sm font-bold tracking-wide">Tigers · Varsity</span>
          </div>
          <Pill tone="live">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            Live
          </Pill>
        </div>

        <div className="flex flex-col items-center py-4 mb-5 rounded-2xl border border-slate-700 bg-slate-900/60 relative overflow-hidden">
          <KeyMotif className="absolute -bottom-6 -right-4 w-32 h-32" />
          <div className="text-[11px] font-bold text-accent-500 uppercase tracking-[0.2em] mb-2">
            Quarter {period} · 4:00 length
          </div>
          <div className="flex items-center justify-center gap-1.5 mb-3">
            {[1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === period ? 'w-6 bg-accent-500' : 'w-2 bg-slate-600/70'
                }`}
              />
            ))}
          </div>
          <div className="font-oswald text-6xl sm:text-7xl text-white tab-num leading-none mb-4">
            {fmtClock(seconds)}
          </div>
          <button
            onClick={() => setRunning((r) => !r)}
            className={`w-44 px-6 py-2.5 rounded-full font-bold uppercase tracking-[0.18em] text-xs transition-all flex items-center justify-center gap-2 ${
              running
                ? 'bg-red-500 hover:bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]'
                : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]'
            }`}
          >
            {running ? 'Stop' : 'Start'}
          </button>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between">
            <Eyebrow accent>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                On Court · 5
              </span>
            </Eyebrow>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">Tap to swap</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {onCourtPlayers.map((p) => {
              const isIncoming = p.id === lastSub.in && now - lastSub.t < 4000;
              return (
                <div
                  key={p.id}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all duration-300 ${
                    isIncoming
                      ? 'border-emerald-500/60 bg-emerald-500/10'
                      : 'border-accent-tint-40 bg-accent-tint-05'
                  }`}
                >
                  <NumberAvatar number={p.num} size="md" tone={isIncoming ? 'incoming' : 'on'} />
                  <span className="text-[10px] font-bold uppercase tracking-wide text-slate-300 truncate w-full text-center">
                    {p.name}
                  </span>
                  <span className="text-[10px] font-oswald tab-num text-accent-300">{fmtClock(minutes[p.id])}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Eyebrow>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                Bench · {benchPlayers.length}
              </span>
            </Eyebrow>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {benchPlayers.map((p) => {
              const isOutgoing = p.id === lastSub.out && now - lastSub.t < 4000;
              return (
                <div
                  key={p.id}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all duration-300 ${
                    isOutgoing ? 'border-red-500/40 bg-red-500/10' : 'border-slate-800 bg-slate-900/40'
                  }`}
                >
                  <NumberAvatar number={p.num} size="md" tone={isOutgoing ? 'outgoing' : 'bench'} />
                  <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400 truncate w-full text-center">
                    {p.name}
                  </span>
                  <span className="text-[10px] font-oswald tab-num text-slate-500">{fmtClock(minutes[p.id])}</span>
                </div>
              );
            })}
            {Array.from({ length: Math.max(0, 5 - benchPlayers.length) }).map((_, i) => (
              <div key={`e${i}`} className="rounded-xl border border-dashed border-slate-800/60" />
            ))}
          </div>
        </div>

        {subStillFlashing && (
          <div
            className="absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-slate-900/95 border border-slate-700 text-[10px] font-bold uppercase tracking-[0.18em] text-white flex items-center gap-2 fade-up backdrop-blur"
            style={{ animationDuration: '.4s' }}
          >
            <Icon name="swap" className="w-3 h-3 text-accent-500" />
            <span className="text-red-300">#{ROSTER.find((p) => p.id === lastSub.out)?.num}</span>
            <span className="text-slate-500">→</span>
            <span className="text-emerald-300">#{ROSTER.find((p) => p.id === lastSub.in)?.num}</span>
          </div>
        )}
      </Card>
    </div>
  );
};

/* ---------- Sections ---------- */

const TopNav: React.FC<{ onSignIn: () => void; onSignUp: () => void; primaryLabel: string }> = ({
  onSignIn,
  onSignUp,
  primaryLabel
}) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled ? 'bg-slate-900/85 backdrop-blur-md border-b border-slate-800' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Logo className="h-8" />
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how" className="hover:text-white transition-colors">How it works</a>
            <a href="#built-for" className="hover:text-white transition-colors">For coaches</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onSignIn}
            className="px-3 sm:px-4 py-2 text-sm font-bold uppercase tracking-wide text-slate-300 hover:text-white transition-colors"
          >
            Sign In
          </button>
          <Button tone="primary" size="md" onClick={onSignUp} glow>
            {primaryLabel}
          </Button>
        </div>
      </div>
    </header>
  );
};

const Hero: React.FC<{ onPrimaryAction: () => void; primaryLabel: string }> = ({
  onPrimaryAction,
  primaryLabel
}) => (
  <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-28 overflow-hidden">
    <CourtMotif className="absolute inset-0 w-full h-full pointer-events-none" opacity={0.16} />
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900 pointer-events-none" />
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid gap-10 items-center lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-7 fade-up">
          <Pill tone="accent">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-500 pulse-dot" />
            It's Game Day
          </Pill>
          <Display as="h1" className="text-5xl sm:text-6xl lg:text-7xl">
            Run the rotation.
            <br />
            <span className="text-accent-500">We'll handle the math.</span>
          </Display>
          <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
            ptTRACKr is the game-day rotation tracker for basketball coaches. Set the format, tap to sub, and walk
            off the court with a complete minutes report — and AI insights — already done.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button tone="primary" size="lg" onClick={onPrimaryAction} glow className="text-base">
              {primaryLabel} <Icon name="arrow" className="w-4 h-4" />
            </Button>
            <Button
              tone="outline"
              size="lg"
              onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-base"
            >
              Watch the Live Demo
            </Button>
          </div>
          <div className="flex items-center gap-6 pt-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
            <span className="flex items-center gap-2">
              <Icon name="check" className="w-4 h-4 text-emerald-400" />
              Free forever
            </span>
            <span className="flex items-center gap-2">
              <Icon name="check" className="w-4 h-4 text-emerald-400" />
              Works offline
            </span>
            <span className="hidden sm:flex items-center gap-2">
              <Icon name="check" className="w-4 h-4 text-emerald-400" />
              No credit card
            </span>
          </div>
        </div>
        <div className="relative fade-up" style={{ animationDelay: '.15s' }}>
          <LiveGameMockup />
        </div>
      </div>
    </div>
  </section>
);

const StatStrip: React.FC = () => {
  const items = [
    { value: '< 60s', label: 'From open to tip-off' },
    { value: '0', label: 'Spreadsheets after the game' },
    { value: '100%', label: 'Offline-capable' },
    { value: 'AI', label: 'Post-game insights' }
  ];
  return (
    <section className="border-y border-slate-800 bg-slate-900/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-800">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 80} className="px-4 sm:px-6 first:pl-0 last:pr-0">
            <div className="font-oswald italic uppercase text-3xl sm:text-4xl text-white tab-num">{it.value}</div>
            <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-slate-500 mt-1">
              {it.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

const ClockMini: React.FC = () => (
  <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4 flex flex-col items-center">
    <div className="text-[9px] font-bold text-accent-500 uppercase tracking-[0.2em] mb-1">Quarter 3</div>
    <div className="font-oswald text-3xl text-white tab-num leading-none">06:21</div>
    <div className="flex gap-1 mt-2">
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className={`h-1.5 rounded-full ${i === 3 ? 'w-4 bg-accent-500' : 'w-1.5 bg-slate-600/70'}`} />
      ))}
    </div>
  </div>
);

const SubMini: React.FC = () => (
  <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-3">
    <div className="flex items-center justify-between mb-2">
      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">3 Out · 3 In</span>
      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-emerald-400">Confirm</span>
    </div>
    <div className="grid grid-cols-3 gap-1.5">
      <NumberAvatar number={23} size="sm" tone="outgoing" />
      <NumberAvatar number={11} size="sm" tone="outgoing" />
      <NumberAvatar number={7} size="sm" tone="outgoing" />
      <NumberAvatar number={14} size="sm" tone="incoming" />
      <NumberAvatar number={9} size="sm" tone="incoming" />
      <NumberAvatar number={21} size="sm" tone="incoming" />
    </div>
  </div>
);

const ReportMini: React.FC = () => (
  <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-3 space-y-1.5">
    {[
      { name: 'Reyes', mins: '24:30', pct: '85%' },
      { name: 'Carter', mins: '19:15', pct: '64%' },
      { name: 'Brooks', mins: '12:48', pct: '42%' }
    ].map((p) => (
      <React.Fragment key={p.name}>
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide pt-1 first:pt-0">
          <span className="text-slate-400">{p.name}</span>
          <span className="text-white tab-num font-oswald text-base">{p.mins}</span>
        </div>
        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-accent-500 rounded-full" style={{ width: p.pct }} />
        </div>
      </React.Fragment>
    ))}
  </div>
);

const AIMini: React.FC = () => (
  <div className="rounded-2xl border border-accent-tint-40 bg-accent-tint-05 p-3 space-y-1.5">
    <div className="flex items-center gap-2">
      <Icon name="sparkle" className="w-3 h-3 text-accent-300" />
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent-300">AI Insight</span>
    </div>
    <p className="text-[11px] text-slate-200 leading-snug">
      Bench minutes skewed toward Carter. Try rotating the third unit in earlier in Q3 to fight late-game fatigue.
    </p>
  </div>
);

type FeatureCardProps = {
  icon: IconName;
  eyebrow: string;
  title: string;
  body: string;
  mock: React.ReactNode;
  delay?: number;
};
const FeatureCard: React.FC<FeatureCardProps> = ({ icon, eyebrow, title, body, mock, delay = 0 }) => (
  <Reveal delay={delay}>
    <Card className="p-6 sm:p-7 h-full flex flex-col gap-5 hover:border-accent-tint-40 transition-colors group">
      <div className="flex items-start justify-between">
        <div className="w-11 h-11 rounded-xl bg-accent-tint-10 border border-accent-tint-40 flex items-center justify-center text-accent-300 group-hover:scale-105 transition-transform">
          <Icon name={icon} className="w-5 h-5" />
        </div>
        <Eyebrow accent>{eyebrow}</Eyebrow>
      </div>
      <div className="space-y-2">
        <Display as="h3" className="text-2xl">{title}</Display>
        <p className="text-sm text-slate-400 leading-relaxed">{body}</p>
      </div>
      <div className="mt-auto pt-2">{mock}</div>
    </Card>
  </Reveal>
);

const Features: React.FC = () => (
  <section id="features" className="py-20 sm:py-28">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
        <Eyebrow accent>Built for the bench</Eyebrow>
        <Display as="h2" className="text-4xl sm:text-5xl">
          Everything a coach needs.
          <br />
          Nothing more.
        </Display>
        <p className="text-slate-400 leading-relaxed">
          ptTRACKr runs lean — one screen, one whistle, one number that matters. Set it up before tip-off and stay in
          the game.
        </p>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <FeatureCard
          icon="clock"
          eyebrow="Live"
          title="Game Clock"
          delay={0}
          body="Tabular MM:SS clock with period dots. Tap to start, tap to stop. Manual seconds adjust if the ref calls a do-over."
          mock={<ClockMini />}
        />
        <FeatureCard
          icon="swap"
          eyebrow="Tap"
          title="One-tap Subs"
          delay={80}
          body="Mass substitute multiple players in seconds. Outgoing in red, incoming in green — confirm and the clock keeps rolling."
          mock={<SubMini />}
        />
        <FeatureCard
          icon="chart"
          eyebrow="Auto"
          title="Minutes Report"
          delay={160}
          body="Per-player, per-period totals tracked automatically. Export a clean PDF with team metadata after the final buzzer."
          mock={<ReportMini />}
        />
        <FeatureCard
          icon="sparkle"
          eyebrow="Smart"
          title="AI Post-Game"
          delay={240}
          body="Get a plain-English breakdown of rotation balance, fatigue risk, and matchup tendencies. Drop it in the team group chat."
          mock={<AIMini />}
        />
      </div>
    </div>
  </section>
);

const Demo: React.FC = () => (
  <section id="demo" className="py-20 sm:py-28 bg-slate-950/60 border-y border-slate-800 relative overflow-hidden">
    <CourtMotif className="absolute inset-0 w-full h-full pointer-events-none" opacity={0.1} />
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
        <Reveal className="space-y-5">
          <Pill tone="live">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            Live Preview
          </Pill>
          <Display as="h2" className="text-4xl sm:text-5xl">
            Watch a quarter run
            <br />
            in real time.
          </Display>
          <p className="text-slate-400 leading-relaxed text-lg">
            This is the actual game screen. The clock is ticking. Subs auto-fire every few seconds. The minutes column
            updates with the clock. Click <span className="text-white font-semibold">Stop</span> if you need a break.
          </p>
          <ul className="space-y-3 pt-2">
            {[
              'Live clock with period dots and one-tap start/stop',
              'On-court / bench split with running per-player minutes',
              "Sub flash banner so the assistant on the clipboard doesn't miss a swap"
            ].map((line) => (
              <li key={line} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-accent-tint-10 border border-accent-tint-40 flex items-center justify-center flex-shrink-0">
                  <Icon name="check" className="w-3 h-3 text-accent-300" />
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <LiveGameMockup />
        </Reveal>
      </div>
    </div>
  </section>
);

const HowItWorks: React.FC = () => {
  const steps = [
    { n: '01', title: 'Set the format', body: 'Pick quarters or halves, period length, your team, and the opponent. 30 seconds, tops.' },
    { n: '02', title: 'Pick your starting 5', body: 'Tap five players from the roster. Drag the clock. Tip-off.' },
    {
      n: '03',
      title: 'Run the rotation',
      body: 'Sub players in and out as you go. Walk off with a complete minutes report and AI insights.'
    }
  ];
  return (
    <section id="how" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <Eyebrow accent>From open to tip-off</Eyebrow>
          <Display as="h2" className="text-4xl sm:text-5xl">
            Three taps to the whistle.
          </Display>
          <p className="text-slate-400 leading-relaxed">
            No spreadsheets. No setup ritual. The fewest possible steps between you and a tracked game.
          </p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 100}>
              <Card className="p-7 h-full flex flex-col gap-5 relative overflow-hidden">
                <div
                  className="absolute -top-6 -right-6 font-oswald italic text-[140px] leading-none pointer-events-none select-none"
                  style={{ color: 'var(--accent-tint-10)' }}
                >
                  {step.n}
                </div>
                <div className="relative space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-accent-500 text-white font-oswald text-base flex items-center justify-center font-bold tab-num">
                      {step.n}
                    </span>
                  </div>
                  <Display as="h3" className="text-2xl">{step.title}</Display>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.body}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const BuiltFor: React.FC = () => {
  const audiences: Array<{ who: string; icon: IconName; body: string; tag: string }> = [
    {
      who: 'Head Coaches',
      icon: 'whistle',
      body: 'Run the live game from the sideline. Quick subs, balanced minutes, no clipboard.',
      tag: 'On the bench'
    },
    {
      who: 'Assistants',
      icon: 'users',
      body: 'Track minutes for the head coach. Hand them a clean PDF before the team finishes lacing up.',
      tag: 'On the clipboard'
    },
    {
      who: 'Parents',
      icon: 'shield',
      body: 'Volunteer to keep the book at travel-team games. Get the same numbers the high-school staff has.',
      tag: 'In the stands'
    }
  ];
  return (
    <section id="built-for" className="py-20 sm:py-28 bg-slate-950/60 border-y border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <Eyebrow accent>Built for</Eyebrow>
          <Display as="h2" className="text-4xl sm:text-5xl">
            If you count minutes,
            <br />
            ptTRACKr counts them with you.
          </Display>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {audiences.map((a, i) => (
            <Reveal key={a.who} delay={i * 100}>
              <Card className="p-7 h-full flex flex-col gap-5 relative overflow-hidden hover:border-accent-tint-40 transition-colors">
                <KeyMotif className="absolute -bottom-4 -right-4 w-32 h-32" />
                <div className="relative space-y-5">
                  <Pill tone="outline">{a.tag}</Pill>
                  <div className="w-12 h-12 rounded-xl bg-accent-tint-10 border border-accent-tint-40 flex items-center justify-center text-accent-300">
                    <Icon name={a.icon} className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <Display as="h3" className="text-2xl">{a.who}</Display>
                    <p className="text-sm text-slate-400 leading-relaxed">{a.body}</p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  const quotes = [
    {
      quote:
        "Two minutes of setup. Then I just coach. The PDF that comes out the other end is exactly what I'd build by hand — but I don't have to.",
      name: 'Marcus Reyes',
      role: 'Head Coach · Westside HS Tigers',
      stat: '14-2 record'
    },
    {
      quote:
        "I track minutes for my husband. The mass-sub screen is the killer feature — three out, three in, done. Don't miss a swap anymore.",
      name: 'Diane Carter',
      role: 'Assistant · Riverside JV',
      stat: '3 seasons'
    },
    {
      quote:
        "The AI summary at the end of the game is the part the parents quote back to me. It's clear, it's blunt, and it's always right.",
      name: 'Jordan Brooks',
      role: 'Coach · 14U Travel Team',
      stat: '38 games tracked'
    }
  ];
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <Eyebrow accent>From the sideline</Eyebrow>
          <Display as="h2" className="text-4xl sm:text-5xl">
            Coaches don't write reviews.
            <br />
            These do.
          </Display>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 100}>
              <Card className="p-7 h-full flex flex-col gap-5">
                <div className="flex gap-0.5 text-accent-300">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <svg key={j} viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-200 leading-relaxed">"{q.quote}"</p>
                <div className="mt-auto pt-5 border-t border-slate-800 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-white">{q.name}</div>
                    <div className="text-xs text-slate-500">{q.role}</div>
                  </div>
                  <Pill tone="accent">{q.stat}</Pill>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing: React.FC<{ onPrimaryAction: () => void; primaryLabel: string }> = ({
  onPrimaryAction,
  primaryLabel
}) => (
  <section
    id="pricing"
    className="py-20 sm:py-28 bg-slate-950/60 border-y border-slate-800 relative overflow-hidden"
  >
    <CourtMotif className="absolute inset-0 w-full h-full pointer-events-none" opacity={0.08} />
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
        <Eyebrow accent>Pricing</Eyebrow>
        <Display as="h2" className="text-4xl sm:text-5xl">
          One free tier.
          <br />
          Everything you need.
        </Display>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-2 max-w-4xl mx-auto">
        <Reveal>
          <Card className="p-8 h-full flex flex-col gap-6 relative overflow-hidden border-2 border-accent-500 bg-accent-tint-05">
            <div className="absolute top-4 right-4">
              <Pill tone="accent">Available now</Pill>
            </div>
            <div className="space-y-2">
              <Eyebrow accent>Coach</Eyebrow>
              <div className="flex items-baseline gap-2">
                <Display as="span" className="text-6xl">Free</Display>
                <span className="text-sm text-slate-400">forever</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Everything ptTRACKr does today. No trial, no cap, no card.
              </p>
            </div>
            <ul className="space-y-3 flex-1">
              {[
                'Unlimited games and rosters',
                'Live clock + one-tap subs',
                'Per-player minutes report (PDF)',
                'AI post-game analysis',
                'Cloud sync across devices',
                'Works offline at the gym'
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-slate-200">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-accent-tint-10 border border-accent-tint-40 flex items-center justify-center flex-shrink-0">
                    <Icon name="check" className="w-3 h-3 text-accent-300" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Button tone="primary" size="lg" onClick={onPrimaryAction} glow className="w-full">
              {primaryLabel}
            </Button>
          </Card>
        </Reveal>
        <Reveal delay={100}>
          <Card tone="ghost" className="p-8 h-full flex flex-col gap-6 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <Pill tone="outline">Coming soon</Pill>
            </div>
            <div className="space-y-2">
              <Eyebrow>Pro</Eyebrow>
              <div className="flex items-baseline gap-2">
                <Display as="span" className="text-6xl text-slate-500">Pro</Display>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                For programs running multiple teams. We're building it with the coaches in our beta.
              </p>
            </div>
            <ul className="space-y-3 flex-1">
              {[
                'Everything in Coach',
                'Multi-team programs',
                'Season-long minute tracking',
                'Shared rosters across staff',
                'Custom branded PDF reports',
                'Priority support'
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-slate-400">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
                    <Icon name="check" className="w-3 h-3 text-slate-500" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Button tone="ghost" size="lg" onClick={onPrimaryAction} className="w-full">
              Join the waitlist
            </Button>
          </Card>
        </Reveal>
      </div>
    </div>
  </section>
);

const FinalCTA: React.FC<{ onPrimaryAction: () => void; primaryLabel: string }> = ({
  onPrimaryAction,
  primaryLabel
}) => (
  <section className="py-20 sm:py-28 relative overflow-hidden">
    <CourtMotif className="absolute inset-0 w-full h-full pointer-events-none" opacity={0.18} />
    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900 pointer-events-none" />
    <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <Reveal className="space-y-7">
        <Pill tone="accent" className="mx-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-500 pulse-dot" />
          Tip-off in 60 seconds
        </Pill>
        <Display as="h2" className="text-5xl sm:text-6xl lg:text-7xl">
          Game day's coming.
          <br />
          <span className="text-accent-500">Be ready.</span>
        </Display>
        <p className="text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
          Create a free account, configure your team, and walk into your next game with the rotation under control.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Button tone="primary" size="lg" onClick={onPrimaryAction} glow className="text-base">
            {primaryLabel} <Icon name="arrow" className="w-4 h-4" />
          </Button>
        </div>
      </Reveal>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="border-t border-slate-800 bg-slate-950">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-[2fr_1fr_1fr_1fr]">
      <div className="space-y-4">
        <Logo className="h-8" />
        <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
          Game-day rotation tracker for basketball coaches, assistants, and parents.
        </p>
      </div>
      {[
        { title: 'Product', items: ['Features', 'Pricing', 'Changelog', 'Status'] },
        { title: 'Coaches', items: ['Help Center', 'Playbook', 'Templates', 'Contact'] },
        { title: 'Company', items: ['About', 'Privacy', 'Terms', 'Twitter / X'] }
      ].map((col) => (
        <div key={col.title}>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">{col.title}</div>
          <ul className="space-y-2">
            {col.items.map((item) => (
              <li key={item}>
                <a href="#" className="text-sm text-slate-300 hover:text-white transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="border-t border-slate-900 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between text-xs text-slate-600">
      <span>© 2026 ptTRACKr. All whistles reserved.</span>
      <span className="font-bold uppercase tracking-[0.16em]">Made for game day</span>
    </div>
  </footer>
);

/* ---------- Main export ---------- */

export const LandingPage: React.FC<LandingPageProps> = ({ primaryLabel, onPrimaryAction, helperText = null }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 overflow-x-hidden">
      <TopNav onSignIn={onPrimaryAction} onSignUp={onPrimaryAction} primaryLabel={primaryLabel} />
      <main>
        <Hero onPrimaryAction={onPrimaryAction} primaryLabel={primaryLabel} />
        <StatStrip />
        <Features />
        <Demo />
        <HowItWorks />
        <BuiltFor />
        <Testimonials />
        <Pricing onPrimaryAction={onPrimaryAction} primaryLabel={primaryLabel} />
        <FinalCTA onPrimaryAction={onPrimaryAction} primaryLabel={primaryLabel} />
        {helperText ? (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 mb-12 text-center">
            <p className="text-xs text-slate-500">{helperText}</p>
          </div>
        ) : null}
      </main>
      <Footer />
    </div>
  );
};
