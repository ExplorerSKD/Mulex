/**
 * LandingPage.jsx — Unique Creative Homepage
 * ════════════════════════════════════════════
 * NOT your typical centered-text-on-dark-bg landing page.
 * 
 * Design philosophy:
 *  - Asymmetric / editorial layouts
 *  - Left-aligned hero with animated right-side visual
 *  - Animated cyber-grid network effect (CSS-only)
 *  - Horizontal scrolling feature showcase
 *  - Bento-grid layout for capabilities
 *  - Split-screen sections
 *  - Mixed typography sizes / weights
 *  - Real depth with layered glassmorphism panels
 */
import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useInView,
} from 'framer-motion';
import {
  ArrowRight, ShieldCheck, Zap, Lock, Network, Eye, BarChart3,
  Terminal, Cpu, Activity, TrendingUp, Fingerprint, Star, Quote,
  Shield, Play, Sparkles, Layers, ChevronRight, CheckCircle2,
  ArrowUpRight, MousePointer2, Scan, Radar,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const H = { fontFamily: 'Outfit, sans-serif' };
const B = { fontFamily: 'Sora, sans-serif' };

/* ─── helpers ──────────────────────────────────────────────── */
const Reveal = ({ children, dir = 'up', delay = 0, className = '' }) => {
  const ref = useRef(null);
  const iv = useInView(ref, { once: true, margin: '-60px' });
  const d = { up: { y: 60 }, down: { y: -60 }, left: { x: 60 }, right: { x: -60 } };
  return (
    <motion.div ref={ref} initial={{ opacity: 0, ...d[dir] }}
      animate={iv ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}>{children}</motion.div>
  );
};

const Counter = ({ target, suffix = '' }) => {
  const [c, setC] = useState(0);
  const ref = useRef(null);
  const iv = useInView(ref, { once: true });
  useEffect(() => {
    if (!iv) return;
    let v = 0; const s = target / 120;
    const id = setInterval(() => { v += s; if (v >= target) { setC(target); clearInterval(id); } else setC(Math.floor(v)); }, 16);
    return () => clearInterval(id);
  }, [iv, target]);
  return <span ref={ref}>{c.toLocaleString()}{suffix}</span>;
};

/* ─── Animated Network Graph (CSS/SVG) ─────────────────────── */
const CyberGrid = () => {
  const nodes = useMemo(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      cx: 15 + Math.random() * 70,
      cy: 10 + Math.random() * 80,
      r: Math.random() * 4 + 2,
      color: ['#818cf8', '#a855f7', '#ec4899', '#34d399', '#38bdf8'][i % 5],
      delay: Math.random() * 3,
    })), []);
  const edges = useMemo(() => {
    const e = [];
    nodes.forEach((n, i) => {
      const j = (i + 1) % nodes.length;
      const k = (i + 3) % nodes.length;
      e.push({ x1: n.cx, y1: n.cy, x2: nodes[j].cx, y2: nodes[j].cy, d: Math.random() * 2 });
      if (i % 3 === 0) e.push({ x1: n.cx, y1: n.cy, x2: nodes[k].cx, y2: nodes[k].cy, d: Math.random() * 3 });
    });
    return e;
  }, [nodes]);

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <filter id="glow"><feGaussianBlur stdDeviation="1.5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {edges.map((e, i) => (
        <motion.line key={i} x1={`${e.x1}%`} y1={`${e.y1}%`} x2={`${e.x2}%`} y2={`${e.y2}%`}
          stroke="rgba(129,140,248,0.12)" strokeWidth="0.15"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 0.3, 0.1] }}
          transition={{ duration: 3, delay: e.d, repeat: Infinity, repeatType: 'reverse' }} />
      ))}
      {nodes.map(n => (
        <motion.circle key={n.id} cx={`${n.cx}%`} cy={`${n.cy}%`} r={n.r} fill={n.color} filter="url(#glow)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0.3, 0.8, 0.3], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 4, delay: n.delay, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      {/* Animated "scanning" line */}
      <motion.line x1="0" y1="0%" x2="100%" y2="0%"
        stroke="url(#scanGrad)" strokeWidth="0.3"
        animate={{ y1: ['0%', '100%', '0%'], y2: ['0%', '100%', '0%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} />
      <defs>
        <linearGradient id="scanGrad" x1="0" x2="1"><stop offset="0" stopColor="transparent" /><stop offset="0.5" stopColor="rgba(129,140,248,0.3)" /><stop offset="1" stopColor="transparent" /></linearGradient>
      </defs>
    </svg>
  );
};

/* ═══════════════════════════════════════════════════════════════
   ① NAVBAR — Minimal, blurred
   ═══════════════════════════════════════════════════════════════ */
const Nav = () => {
  const nav = useNavigate();
  const { scrollY } = useScroll();
  const [s, setS] = useState(false);
  useEffect(() => { const u = scrollY.on('change', v => setS(v > 40)); return u; }, [scrollY]);

  return (
    <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${s ? 'bg-[#07070a]/80 backdrop-blur-2xl border-b border-white/[0.04]' : ''}`}>
      <div className="max-w-[1400px] mx-auto px-8 h-[70px] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
            <Radar size={16} className="text-white" />
          </div>
          <span className="text-white font-bold text-[17px] tracking-tight" style={H}>FraudShield</span>
        </div>
        <div className="hidden md:flex items-center gap-1">
          {['Features', 'Process', 'Showcase'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="px-4 py-2 text-[13px] text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.04] transition-all" style={B}>{l}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => nav('/login')}
            className="px-5 py-2 text-[13px] font-semibold text-white rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:shadow-[0_0_25px_rgba(139,92,246,0.35)] transition-all cursor-pointer" style={B}>
            Get Started
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

/* ═══════════════════════════════════════════════════════════════
   ② HERO — LEFT-ALIGNED text + RIGHT animated network graph
   ═══════════════════════════════════════════════════════════════ */
const Hero = () => {
  const nav = useNavigate();
  const { scrollY } = useScroll();
  const opc = useTransform(scrollY, [0, 500], [1, 0]);
  const yC = useTransform(scrollY, [0, 500], [0, -80]);

  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } };
  const child = {
    hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#07070a]" style={{ minHeight: '100vh' }}>
      {/* ── FULL-SCREEN BACKGROUND VIDEO ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <style>{`
          @keyframes heroZoom {
            0% { transform: scale(1); }
            50% { transform: scale(1.15); }
            100% { transform: scale(1); }
          }
        `}</style>
        <video
          src="/WhatsApp Video 2026-02-20 at 3.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{ animation: 'heroZoom 20s ease-in-out infinite' }}
        />
        {/* Lighter overlays — video stays clearly visible */}
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/60 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a]/80 via-transparent to-transparent" />
      </div>

      {/* Gradient accent orbs */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/[0.07] blur-[180px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-fuchsia-600/[0.06] blur-[150px]" />
        <div className="absolute top-[30%] right-[20%] w-[300px] h-[300px] rounded-full bg-cyan-500/[0.04] blur-[100px]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 z-[1] opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Scan line effect over the whole hero */}
      <motion.div
        animate={{ top: ['-5%', '105%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        className="absolute left-0 right-0 h-[2px] z-[2] pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.3), rgba(236,72,153,0.2), transparent)' }} />

      <motion.div style={{ opacity: opc, y: yC }}
        className="relative z-10 max-w-[1400px] mx-auto px-8 pt-32 pb-20 flex flex-col lg:flex-row items-center gap-12 min-h-screen">

        {/* ── LEFT: Text content ─────────────────── */}
        <motion.div variants={stagger} initial="hidden" animate="visible"
          className="w-full lg:w-[60%] text-left">
          {/* Pill */}
          <motion.div variants={child}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 backdrop-blur-sm mb-8">
            <motion.div animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
            <span className="text-[12px] text-violet-300 font-medium tracking-wider uppercase" style={B}>
              Fraud Detection Engine v2.0
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div variants={child} className="mb-8">
            <h1 style={H}>
              <span className="block text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[5.5rem] font-black text-white leading-[0.95] tracking-[-0.04em] drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
                Uncover
              </span>
              <span className="block text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[5.5rem] font-black leading-[0.95] tracking-[-0.04em]">
                <motion.span
                  animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                  className="text-transparent bg-clip-text bg-[length:200%_auto] drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
                  style={{ backgroundImage: 'linear-gradient(90deg, #818cf8, #a855f7, #ec4899, #818cf8)' }}>
                  Hidden Fraud
                </motion.span>
              </span>
              <span className="block text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[5.5rem] font-black text-white leading-[0.95] tracking-[-0.04em] drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
                Networks<motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-violet-400">.</motion.span>
              </span>
            </h1>
          </motion.div>

          {/* Sub-text */}
          <motion.p variants={child}
            className="text-[15px] md:text-[17px] text-slate-300 leading-relaxed max-w-lg mb-10 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]" style={B}>
            Graph-powered AI that analyzes millions of transactions in real-time.
            Detect money muling rings that traditional systems miss entirely.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={child} className="flex flex-wrap items-center gap-4">
            <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(139,92,246,0.4)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => nav('/login')}
              className="group px-8 py-3.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold text-[14px] rounded-xl cursor-pointer shadow-[0_4px_20px_rgba(139,92,246,0.25)]"
              style={B}>
              <span className="flex items-center gap-2">
                Start Analyzing
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
            <button className="group flex items-center gap-2.5 px-6 py-3.5 text-slate-300 hover:text-white font-medium text-[14px] rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/[0.03] backdrop-blur-sm transition-all cursor-pointer" style={B}>
              <Play size={15} className="text-violet-400" />
              Watch Demo
            </button>
          </motion.div>

          {/* Mini stats row */}
          <StatsRow />
        </motion.div>

        {/* ── RIGHT: Floating info cards over the video ───────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-[40%] relative hidden lg:block" style={{ minHeight: '400px' }}>

          {/* Floating card — Threat Alert */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: -20 }}
            animate={{ opacity: 1, x: 0, y: [-8, 8, -8] }}
            transition={{ opacity: { duration: 0.6, delay: 1.2 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
            className="absolute top-8 right-8 z-30 px-4 py-3 bg-black/60 backdrop-blur-2xl rounded-xl border border-red-500/20 shadow-[0_8px_30px_rgba(0,0,0,0.4),0_0_15px_rgba(239,68,68,0.1)]">
            <div className="flex items-center gap-2 mb-1.5">
              <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
              <span className="text-[10px] text-white font-mono tracking-wider font-bold">THREAT DETECTED</span>
            </div>
            <div className="text-[9px] text-red-400/60 font-mono">Ring #847 · 12 linked accounts</div>
            <div className="flex items-center gap-1 mt-2">
              <div className="h-1 flex-1 rounded-full bg-red-500/20 overflow-hidden">
                <motion.div animate={{ width: ['0%', '85%'] }}
                  transition={{ duration: 2, delay: 1.5, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full" />
              </div>
              <span className="text-[9px] text-red-400/80 font-mono font-bold">85%</span>
            </div>
          </motion.div>

          {/* Floating card — Accuracy */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: [6, -6, 6] }}
            transition={{ opacity: { duration: 0.6, delay: 1.4 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
            className="absolute bottom-12 left-4 z-30 px-5 py-4 bg-black/60 backdrop-blur-2xl rounded-xl border border-emerald-500/20 shadow-[0_8px_30px_rgba(0,0,0,0.4),0_0_15px_rgba(52,211,153,0.1)]">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 size={14} className="text-emerald-400" />
              <span className="text-white text-sm font-bold" style={H}>94.8%</span>
            </div>
            <div className="text-[10px] text-emerald-400/50 uppercase tracking-wider mb-2" style={B}>Detection Accuracy</div>
            <svg viewBox="0 0 80 20" className="w-20 h-5">
              <motion.polyline
                points="0,18 8,14 16,16 24,10 32,12 40,6 48,8 56,3 64,5 72,2 80,4"
                fill="none" stroke="rgba(52,211,153,0.5)" strokeWidth="1.5" strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1.6, ease: 'easeOut' }} />
              <defs>
                <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="rgba(52,211,153,0.3)" />
                  <stop offset="1" stopColor="rgba(52,211,153,0)" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Floating card — Transactions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0, y: [-5, 5, -5] }}
            transition={{ opacity: { duration: 0.6, delay: 1.6 }, y: { duration: 7, repeat: Infinity, ease: 'easeInOut' } }}
            className="absolute top-1/2 right-4 -translate-y-1/2 z-30 px-4 py-3 bg-black/60 backdrop-blur-2xl rounded-xl border border-violet-500/20 shadow-[0_8px_30px_rgba(0,0,0,0.4),0_0_15px_rgba(139,92,246,0.1)]">
            <div className="flex items-center gap-2 mb-1">
              <Activity size={12} className="text-violet-400" />
              <span className="text-[10px] text-white font-mono tracking-wider">PRECISION</span>
            </div>
            <div className="text-lg font-black text-white" style={H}>83%</div>
            <div className="text-[9px] text-violet-400/50 font-mono">Precision & Recall</div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   STATS ROW — Animated count-up on scroll
   ═══════════════════════════════════════════════════════════════ */
const StatsRow = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const stats = [
    { target: 94.8, suffix: '%', label: 'Accuracy', color: 'from-emerald-400 to-emerald-500', dot: 'bg-emerald-400', glow: 'shadow-[0_0_10px_rgba(52,211,153,0.6)]' },
    { target: 60, prefix: '<', suffix: 'ms', label: 'Response', color: 'from-amber-400 to-orange-400', dot: 'bg-amber-400', glow: 'shadow-[0_0_10px_rgba(251,191,36,0.6)]' },
    { target: 83, prefix: '<', suffix: '%', label: 'Precision & Recall', color: 'from-violet-400 to-fuchsia-400', dot: 'bg-violet-400', glow: 'shadow-[0_0_10px_rgba(167,139,250,0.6)]' },
  ];
  return (
    <motion.div ref={ref} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
      className="flex flex-wrap gap-8 mt-6">
      {stats.map((s, i) => (
        <motion.div key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: i * 0.15 }}
          className="flex items-center gap-3">
          <div className={`w-2.5 h-2.5 rounded-full ${s.dot} ${s.glow}`} />
          <div>
            <div className="text-xl font-black text-white" style={H}>
              {isInView ? <CountUp target={s.target} prefix={s.prefix} suffix={s.suffix} /> : '0'}
            </div>
            <div className="text-[10px] text-slate-500 uppercase tracking-[0.15em]" style={B}>{s.label}</div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

/* Count-up number animation */
const CountUp = ({ target, prefix = '', suffix = '' }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = target;
    const dur = 1500;
    const step = end / (dur / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setVal(end); clearInterval(timer); }
      else setVal(Math.round(start * 10) / 10);
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  const display = Number.isInteger(target) ? Math.round(val) : val.toFixed(1);
  return <>{prefix}{display}{suffix}</>;
};

/* ═══════════════════════════════════════════════════════════════
   ③ TRUSTED BY — Fintech & fraud-related companies
   ═══════════════════════════════════════════════════════════════ */
const TrustedBy = () => {
  const logos = [
    { name: 'Stripe', url: 'https://cdn.worldvectorlogo.com/logos/stripe-4.svg' },
    { name: 'Visa', url: 'https://cdn.worldvectorlogo.com/logos/visa-2.svg' },
    { name: 'Mastercard', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2019_logo.svg' },
    { name: 'PayPal', url: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' },
    { name: 'AWS', url: 'https://cdn.worldvectorlogo.com/logos/aws-2.svg' },
    { name: 'Google Cloud', url: 'https://cdn.worldvectorlogo.com/logos/google-cloud-1.svg' },
    { name: 'Microsoft', url: 'https://cdn.worldvectorlogo.com/logos/microsoft-5.svg' },
    { name: 'Shopify', url: 'https://cdn.worldvectorlogo.com/logos/shopify.svg' },
  ];
  return (
    <section className="py-6 bg-[#07070a] overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#07070a] to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#07070a] to-transparent z-20 pointer-events-none" />
      <div className="flex items-center justify-center gap-3 mb-5">
        <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
        <span className="text-[10px] text-slate-500 uppercase tracking-[0.3em]" style={B}>Trusted by industry leaders</span>
        <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      </div>
      <motion.div className="flex whitespace-nowrap items-center gap-16" animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 25 }}>
        {[0, 1, 2].map(j => (
          <div key={j} className="flex items-center gap-16">
            {logos.map((l, i) => (
              <motion.img key={`${j}-${i}`}
                src={l.url} alt={l.name} loading="lazy"
                whileHover={{ scale: 1.15, opacity: 1 }}
                className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-500 flex-shrink-0"
              />
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   ④ FEATURES — Premium Bento Grid with Glow Effects
   ═══════════════════════════════════════════════════════════════ */
const FeatureCard = ({ children, color, delay = 0, className = '' }) => {
  const glowMap = {
    violet: 'rgba(139,92,246,0.15)',
    amber: 'rgba(245,158,11,0.15)',
    emerald: 'rgba(52,211,153,0.15)',
    cyan: 'rgba(34,211,238,0.15)',
  };
  const borderMap = {
    violet: 'rgba(139,92,246,0.25)',
    amber: 'rgba(245,158,11,0.25)',
    emerald: 'rgba(52,211,153,0.25)',
    cyan: 'rgba(34,211,238,0.25)',
  };
  return (
    <Reveal delay={delay} className={className}>
      <motion.div
        whileHover={{ y: -4, boxShadow: `0 20px 60px ${glowMap[color]}, 0 0 30px ${glowMap[color]}` }}
        transition={{ duration: 0.3 }}
        className="group relative h-full rounded-2xl overflow-hidden"
        style={{
          border: `1px solid rgba(255,255,255,0.06)`,
          background: 'rgba(255,255,255,0.015)',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = borderMap[color]; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
      >
        {children}
        {/* Bottom glow line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(90deg, transparent, ${borderMap[color]}, transparent)` }} />
        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{ background: `radial-gradient(circle at top right, ${glowMap[color]}, transparent 70%)` }} />
      </motion.div>
    </Reveal>
  );
};

const BentoFeatures = () => {
  return (
    <section id="features" className="py-16 px-8 bg-[#07070a] relative overflow-hidden">
      {/* Background glow orbs */}
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-violet-600 blur-[200px] rounded-full pointer-events-none" />
      <motion.div animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.02, 0.05, 0.02] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-fuchsia-600 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <motion.span
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.25em] font-semibold text-transparent bg-clip-text bg-[length:200%_auto] border border-violet-500/20"
              style={{ ...B, backgroundImage: 'linear-gradient(90deg, #818cf8, #a855f7, #ec4899, #818cf8)' }}>
              Capabilities
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-4 tracking-[-0.03em]" style={H}>
              What makes us{' '}
              <motion.span
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                className="text-transparent bg-clip-text bg-[length:200%_auto]"
                style={{ backgroundImage: 'linear-gradient(90deg, #818cf8, #c084fc, #e879f9, #818cf8)' }}>
                different
              </motion.span>
            </h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto mt-4 leading-relaxed" style={B}>
              Built from the ground up with graph theory and machine learning — not retrofitted rule engines.
            </p>
          </div>
        </Reveal>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* ── Large card — Graph Analysis ── */}
          <FeatureCard color="violet" delay={0} className="lg:col-span-2 lg:row-span-2">
            <div className="absolute inset-0">
              <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop"
                alt="" loading="lazy" className="w-full h-full object-cover opacity-[0.1] group-hover:opacity-[0.2] group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/70 to-transparent" />
            </div>
            <div className="relative z-10 p-8 md:p-10 flex flex-col justify-end h-full min-h-[420px]">
              {/* Floating stats in top-right */}
              <div className="absolute top-6 right-6 flex flex-col gap-2">
                <motion.div animate={{ y: [-3, 3, -3] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="px-3 py-2 bg-black/50 backdrop-blur-xl rounded-lg border border-violet-500/20">
                  <div className="text-[10px] text-violet-400/60 font-mono" style={B}>NODES ANALYZED</div>
                  <div className="text-lg font-black text-white" style={H}>2.8M</div>
                </motion.div>
                <motion.div animate={{ y: [3, -3, 3] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="px-3 py-2 bg-black/50 backdrop-blur-xl rounded-lg border border-fuchsia-500/20">
                  <div className="text-[10px] text-fuchsia-400/60 font-mono" style={B}>RINGS FOUND</div>
                  <div className="text-lg font-black text-white" style={H}>847</div>
                </motion.div>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-violet-500/25 group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(139,92,246,0.35)] transition-all duration-300">
                <Network size={26} />
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-white mb-3 tracking-tight" style={H}>Graph-Powered Analysis</h3>
              <p className="text-slate-400 text-[15px] leading-relaxed max-w-lg" style={B}>
                Our engine builds real-time transaction graphs, revealing circular flow patterns, mule networks,
                and anomalous velocity patterns that rule-based systems can never detect.
              </p>
              <div className="flex flex-wrap gap-2 mt-6">
                {['Circular Flows', 'Mule Detection', 'Velocity Analysis', 'Ring Clustering'].map(t => (
                  <span key={t} className="px-3 py-1.5 text-[11px] text-violet-300 bg-violet-500/10 rounded-full border border-violet-500/15 group-hover:bg-violet-500/15 group-hover:border-violet-500/25 transition-all" style={B}>{t}</span>
                ))}
              </div>
            </div>
          </FeatureCard>

          {/* ── Small card — Real-time Scoring ── */}
          <FeatureCard color="amber" delay={0.1}>
            <div className="absolute inset-0">
              <img src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=600&auto=format&fit=crop"
                alt="" loading="lazy" className="w-full h-full object-cover opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-[#07070a]/50" />
            </div>
            <div className="relative z-10 p-7">
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/20 group-hover:shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all">
                  <Zap size={22} />
                </div>
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span className="text-[9px] text-amber-400 font-mono font-bold">LIVE</span>
                </motion.div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2" style={H}>Real-time Scoring</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6" style={B}>
                Sub-50ms ML-powered risk assessment for every single transaction.
              </p>
              <div className="flex items-end gap-3">
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400" style={H}>&lt;50ms</div>
                <span className="text-[10px] text-amber-400/40 pb-1 uppercase tracking-wider" style={B}>avg latency</span>
              </div>
              {/* Mini performance bars */}
              <div className="flex items-end gap-1 mt-4 h-6">
                {[30, 45, 25, 60, 35, 50, 40, 55, 30, 65, 45, 35, 50, 40, 55].map((h, i) => (
                  <motion.div key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.04 }}
                    className="flex-1 rounded-sm bg-gradient-to-t from-amber-500/40 to-amber-500/10" />
                ))}
              </div>
            </div>
          </FeatureCard>

          {/* ── Small card — Security ── */}
          <FeatureCard color="emerald" delay={0.15}>
            <div className="absolute inset-0">
              <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop"
                alt="" loading="lazy" className="w-full h-full object-cover opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-[#07070a]/50" />
            </div>
            <div className="relative z-10 p-7">
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:shadow-[0_0_30px_rgba(52,211,153,0.3)] transition-all">
                  <Lock size={22} />
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <ShieldCheck size={10} className="text-emerald-400" />
                  <span className="text-[9px] text-emerald-400 font-mono font-bold">SOC2</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2" style={H}>Zero-Trust Security</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6" style={B}>
                Enterprise-grade encryption. Your data never leaves your infrastructure.
              </p>
              {/* Security checklist */}
              <div className="space-y-2.5">
                {[
                  { label: 'End-to-end encryption', done: true },
                  { label: 'On-premise deployment', done: true },
                  { label: 'GDPR compliant', done: true },
                ].map((item, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                      <CheckCircle2 size={10} className="text-emerald-400" />
                    </div>
                    <span className="text-[12px] text-slate-400" style={B}>{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   ⑤ PROCESS — Premium timeline steps
   ═══════════════════════════════════════════════════════════════ */
const Process = () => {
  const steps = [
    { icon: Terminal, title: 'Upload Data', desc: 'Drop CSV files into the secure portal or connect via API.', img: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=600&auto=format&fit=crop', color: 'from-violet-500 to-indigo-600', glow: 'rgba(139,92,246,0.2)' },
    { icon: Cpu, title: 'Build Graph', desc: 'Engine builds transaction relationship graphs in real-time.', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop', color: 'from-fuchsia-500 to-pink-600', glow: 'rgba(217,70,239,0.2)' },
    { icon: Eye, title: 'Detect Anomalies', desc: 'ML scans for mule patterns, fraud rings & velocity anomalies.', img: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=600&auto=format&fit=crop', color: 'from-cyan-500 to-blue-600', glow: 'rgba(34,211,238,0.2)' },
    { icon: BarChart3, title: 'Get Reports', desc: 'Interactive dashboards with exportable compliance reports.', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop', color: 'from-emerald-500 to-teal-600', glow: 'rgba(52,211,153,0.2)' },
  ];

  return (
    <section id="process" className="py-20 bg-[#07070a] relative overflow-hidden">
      {/* Background effects */}
      <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.02, 0.05, 0.02] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[20%] left-[40%] w-[500px] h-[500px] bg-fuchsia-600 blur-[200px] rounded-full pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <motion.span
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.25em] font-semibold text-transparent bg-clip-text bg-[length:200%_auto] border border-fuchsia-500/20"
              style={{ ...B, backgroundImage: 'linear-gradient(90deg, #e879f9, #a855f7, #818cf8, #e879f9)' }}>
              Process
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-4 tracking-[-0.03em]" style={H}>
              Four steps to{' '}
              <motion.span
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                className="text-transparent bg-clip-text bg-[length:200%_auto]"
                style={{ backgroundImage: 'linear-gradient(90deg, #e879f9, #c084fc, #818cf8, #e879f9)' }}>
                fraud-free
              </motion.span>
            </h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto mt-4 leading-relaxed" style={B}>
              From data upload to actionable insights — in under 60 seconds.
            </p>
          </div>
        </Reveal>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6, boxShadow: `0 20px 50px ${s.glow}` }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden transition-all duration-500 h-full"
                style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.015)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = s.glow.replace('0.2', '0.4'); }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}>
                {/* Image header */}
                <div className="h-40 overflow-hidden relative">
                  <img src={s.img} alt="" loading="lazy"
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#07070a]/40 to-[#07070a]" />
                  {/* Step number badge */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`absolute top-4 left-5 w-9 h-9 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg`}
                    style={{ boxShadow: `0 4px 15px ${s.glow}` }}>
                    <span className="text-[14px] font-black text-white" style={H}>{i + 1}</span>
                  </motion.div>
                  {/* Connector arrow (desktop) */}
                  {i < 3 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-3 w-6 items-center z-20 -translate-y-1/2">
                      <motion.div animate={{ x: [0, 4, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
                        <ChevronRight size={18} className="text-white/20" />
                      </motion.div>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 group-hover:shadow-[0_0_25px_${s.glow}] transition-all duration-300`}
                    style={{ boxShadow: `0 4px 15px ${s.glow}` }}>
                    <s.icon size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2" style={H}>{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed" style={B}>{s.desc}</p>
                </div>
                {/* Bottom glow line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${s.glow.replace('0.2', '0.5')}, transparent)` }} />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   ⑥ SHOWCASE — Full-width image with overlay panels
   ═══════════════════════════════════════════════════════════════ */
const Showcase = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="showcase" ref={ref} className="py-20 bg-[#07070a] relative overflow-hidden">
      {/* Background glow orbs */}
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.02, 0.06, 0.02] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[10%] right-[20%] w-[500px] h-[500px] bg-cyan-600 blur-[200px] rounded-full pointer-events-none" />
      <motion.div animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute bottom-[10%] left-[10%] w-[400px] h-[400px] bg-violet-600 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <Reveal>
          <div className="text-center mb-14">
            <motion.span
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.25em] font-semibold text-transparent bg-clip-text bg-[length:200%_auto] border border-cyan-500/20"
              style={{ ...B, backgroundImage: 'linear-gradient(90deg, #22d3ee, #818cf8, #e879f9, #22d3ee)' }}>
              Visualization
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-4 tracking-[-0.03em]" style={H}>
              See what others{' '}
              <motion.span
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-transparent bg-clip-text bg-[length:200%_auto]"
                style={{ backgroundImage: 'linear-gradient(90deg, #22d3ee, #818cf8, #ec4899, #22d3ee)' }}>
                can't see
              </motion.span>
            </h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto mt-4 leading-relaxed" style={B}>
              Our interactive graph visualization reveals hidden fraud patterns in your transaction data.
            </p>
          </div>
        </Reveal>

        {/* Large showcase image */}
        <Reveal>
          <motion.div
            whileHover={{ boxShadow: '0 30px 80px rgba(34,211,238,0.12), 0 0 40px rgba(139,92,246,0.08)' }}
            className="relative rounded-2xl overflow-hidden group shadow-2xl shadow-cyan-500/5 transition-all duration-700"
            style={{ y: imgY, border: '1px solid rgba(34,211,238,0.1)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.25)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.1)'; }}>
            <div className="aspect-[21/9] relative overflow-hidden">
              <img src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2600&auto=format&fit=crop"
                alt="Dashboard" loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-[1.2s]" />


              {/* Left overlay panel */}
              <div className="absolute left-6 bottom-6 top-auto md:top-6 max-w-[240px]">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="p-5 bg-black/70 backdrop-blur-2xl rounded-2xl border border-white/[0.08] hover:border-cyan-500/20 transition-colors duration-500">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_12px_rgba(239,68,68,0.7)]" />
                    <span className="text-white text-[10px] font-mono tracking-[0.15em] uppercase">Live Threat Monitor</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: 'Suspicious Accounts', value: '23', color: 'text-red-400', bg: 'bg-red-500/10' },
                      { label: 'Active Fraud Rings', value: '3', color: 'text-amber-400', bg: 'bg-amber-500/10' },
                      { label: 'Blocked Transactions', value: '847', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="text-[11px] text-slate-400" style={B}>{item.label}</span>
                        <span className={`text-[13px] font-bold font-mono ${item.color} ${item.bg} px-2 py-0.5 rounded`}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Right floating chips */}
              <div className="absolute right-6 top-6 flex flex-col gap-3">
                <motion.div animate={{ y: [-4, 4, -4] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="px-4 py-2.5 bg-black/70 backdrop-blur-xl rounded-xl border border-violet-500/20 shadow-xl hover:border-violet-500/40 transition-colors">
                  <div className="flex items-center gap-2">
                    <Radar size={13} className="text-violet-400" />
                    <span className="text-white text-[11px] font-mono">NODES: 2,847</span>
                  </div>
                </motion.div>
                <motion.div animate={{ y: [4, -4, 4] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="px-4 py-2.5 bg-black/70 backdrop-blur-xl rounded-xl border border-cyan-500/20 shadow-xl hover:border-cyan-500/40 transition-colors">
                  <div className="flex items-center gap-2">
                    <Activity size={13} className="text-cyan-400" />
                    <span className="text-white text-[11px] font-mono">EDGES: 14.2K</span>
                  </div>
                </motion.div>
              </div>
            </div>
            {/* Bottom glow line */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.4), rgba(139,92,246,0.4), transparent)' }} />
          </motion.div>
        </Reveal>

        {/* Feature pills below */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {[
            { icon: Activity, text: 'Live Node Updates', color: 'text-cyan-400', border: 'hover:border-cyan-500/30' },
            { icon: Fingerprint, text: 'Ring Clustering', color: 'text-violet-400', border: 'hover:border-violet-500/30' },
            { icon: TrendingUp, text: 'Flow Tracing', color: 'text-fuchsia-400', border: 'hover:border-fuchsia-500/30' },
            { icon: Eye, text: 'Anomaly Alerts', color: 'text-emerald-400', border: 'hover:border-emerald-500/30' },
          ].map((f, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <motion.div whileHover={{ y: -2, scale: 1.05 }} transition={{ duration: 0.2 }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.06] ${f.border} transition-all cursor-default`}>
                <f.icon size={14} className={f.color} />
                <span className="text-[12px] text-slate-300 font-medium" style={B}>{f.text}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   ⑦ TESTIMONIALS — Premium review cards
   ═══════════════════════════════════════════════════════════════ */
const Testimonials = () => {
  const glowMap = {
    'from-violet-500 to-fuchsia-600': 'rgba(139,92,246,0.15)',
    'from-amber-500 to-orange-600': 'rgba(245,158,11,0.15)',
    'from-emerald-500 to-teal-600': 'rgba(52,211,153,0.15)',
  };
  const borderMap = {
    'from-violet-500 to-fuchsia-600': 'rgba(139,92,246,0.3)',
    'from-amber-500 to-orange-600': 'rgba(245,158,11,0.3)',
    'from-emerald-500 to-teal-600': 'rgba(52,211,153,0.3)',
  };
  const reviews = [
    { name: 'Sarah Chen', role: 'Head of Compliance, FinCorp', text: 'Detected a fraud ring our legacy system missed for 8 months. The graph visualization made it immediately obvious.', avatar: 'SC', grad: 'from-violet-500 to-fuchsia-600' },
    { name: 'Marcus W.', role: 'CTO, PaySecure', text: 'False positive rate dropped 60%. Sub-50ms response time is incredible for our transaction volume.', avatar: 'MW', grad: 'from-amber-500 to-orange-600' },
    { name: 'Dr. Priya S.', role: 'Risk Director, GlobalBank', text: 'Trace mule accounts in minutes not days. An absolute game-changer for our AML compliance.', avatar: 'PS', grad: 'from-emerald-500 to-teal-600' },
  ];

  return (
    <section className="py-20 bg-[#07070a] relative overflow-hidden">
      {/* Background glow */}
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.02, 0.05, 0.02] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[600px] h-[400px] bg-amber-600 blur-[200px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <Reveal>
          <div className="text-center mb-14">
            <motion.span
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.25em] font-semibold text-transparent bg-clip-text bg-[length:200%_auto] border border-amber-500/20"
              style={{ ...B, backgroundImage: 'linear-gradient(90deg, #f59e0b, #f97316, #ef4444, #f59e0b)' }}>
              Social Proof
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-4 tracking-[-0.03em]" style={H}>
              What our users{' '}
              <motion.span
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                className="text-transparent bg-clip-text bg-[length:200%_auto]"
                style={{ backgroundImage: 'linear-gradient(90deg, #f59e0b, #f97316, #fbbf24, #f59e0b)' }}>
                say
              </motion.span>
            </h2>
            <div className="flex items-center justify-center gap-1.5 mt-5">
              {[1, 2, 3, 4, 5].map(i => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }} transition={{ delay: 0.1 * i, type: 'spring', stiffness: 300 }}>
                  <Star size={18} className="text-amber-400 fill-amber-400 drop-shadow-[0_0_4px_rgba(245,158,11,0.5)]" />
                </motion.div>
              ))}
              <span className="text-sm text-slate-400 ml-3 font-medium" style={B}>4.9/5 average</span>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6, boxShadow: `0 20px 50px ${glowMap[r.grad]}` }}
                transition={{ duration: 0.3 }}
                className="group p-7 rounded-2xl h-full flex flex-col relative overflow-hidden transition-all duration-500"
                style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = borderMap[r.grad]; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}>
                {/* Top gradient line */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${r.grad} opacity-0 group-hover:opacity-70 transition-opacity duration-500`} />
                {/* Corner glow */}
                <div className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ background: `radial-gradient(circle at top right, ${glowMap[r.grad]}, transparent 70%)` }} />

                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${r.grad} flex items-center justify-center mb-5 opacity-20 group-hover:opacity-40 transition-opacity`}>
                  <Quote size={18} className="text-white" />
                </div>
                <p className="text-slate-300 text-[15px] leading-relaxed mb-8 flex-1" style={B}>"{r.text}"</p>
                <div className="flex items-center gap-3 pt-5 border-t border-white/[0.05]">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${r.grad} flex items-center justify-center text-white text-[12px] font-bold shadow-lg`}
                    style={{ boxShadow: `0 4px 15px ${glowMap[r.grad]}` }}>
                    {r.avatar}
                  </div>
                  <div>
                    <p className="text-white text-[14px] font-semibold" style={H}>{r.name}</p>
                    <p className="text-slate-500 text-[12px]" style={B}>{r.role}</p>
                  </div>
                </div>
                {/* Bottom glow line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${borderMap[r.grad]}, transparent)` }} />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   ⑧ CTA — Premium card with glow effects
   ═══════════════════════════════════════════════════════════════ */
const CTA = () => {
  const nav = useNavigate();
  return (
    <section className="py-24 relative overflow-hidden bg-[#07070a]">
      {/* Background glow orbs */}
      <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-violet-600 blur-[200px] rounded-full pointer-events-none" />
      <motion.div animate={{ scale: [1.1, 0.8, 1.1], opacity: [0.02, 0.06, 0.02] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-fuchsia-600 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-8 relative z-10">
        <Reveal>
          <motion.div
            whileHover={{ boxShadow: '0 30px 80px rgba(139,92,246,0.15), 0 0 40px rgba(236,72,153,0.08)' }}
            className="relative rounded-3xl overflow-hidden transition-all duration-700"
            style={{ border: '1px solid rgba(139,92,246,0.15)', background: 'rgba(255,255,255,0.02)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.15)'; }}>

            {/* Inner glow background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-900/15 via-transparent to-transparent pointer-events-none" />

            {/* Floating accent dots */}
            <motion.div animate={{ y: [-8, 8, -8], x: [-4, 4, -4] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-8 left-10 w-2 h-2 rounded-full bg-violet-500/40 blur-[1px]" />
            <motion.div animate={{ y: [6, -6, 6], x: [3, -3, 3] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute top-12 right-16 w-1.5 h-1.5 rounded-full bg-fuchsia-500/40 blur-[1px]" />
            <motion.div animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute bottom-14 left-20 w-1.5 h-1.5 rounded-full bg-cyan-500/30 blur-[1px]" />

            {/* Card content */}
            <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
              {/* Badge */}
              <motion.div
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.25em] font-semibold text-transparent bg-clip-text bg-[length:200%_auto] border border-violet-500/20 mb-6"
                style={{ ...B, backgroundImage: 'linear-gradient(90deg, #818cf8, #a855f7, #ec4899, #818cf8)' }}>
                <Zap size={12} className="text-violet-400" />
                <span>Get Started</span>
              </motion.div>

              <motion.h2
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="text-3xl md:text-5xl lg:text-6xl font-black mb-5 tracking-[-0.03em] text-transparent bg-clip-text bg-[length:200%_auto]"
                style={{ ...H, backgroundImage: 'linear-gradient(90deg, #fff, #a78bfa, #f472b6, #fff)' }}>
                Ready to stop fraud?
              </motion.h2>
              <p className="text-base text-slate-400 mb-10 max-w-lg mx-auto leading-relaxed" style={B}>
                Start analyzing your transaction data in minutes. No credit card required. Free tier available.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 60px rgba(139,92,246,0.4)' }} whileTap={{ scale: 0.97 }}
                  onClick={() => nav('/login')}
                  className="group px-10 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold text-[15px] rounded-xl cursor-pointer shadow-[0_4px_30px_rgba(139,92,246,0.3)]"
                  style={B}>
                  <span className="flex items-center gap-2">
                    Get Started Free <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </motion.button>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="group px-8 py-4 bg-white/[0.04] border border-white/[0.08] hover:border-violet-500/30 text-white font-bold text-[15px] rounded-xl cursor-pointer transition-all"
                  style={B}>
                  <span className="flex items-center gap-2">
                    <Play size={16} className="text-violet-400" /> Watch Demo
                  </span>
                </motion.button>
              </div>

              {/* Trust signals */}
              <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
                {[
                  { icon: ShieldCheck, text: 'SOC2 Certified' },
                  { icon: Lock, text: 'Bank-grade encryption' },
                  { icon: Zap, text: 'Setup in 5 min' },
                ].map((item, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-2 text-slate-500">
                    <item.icon size={14} className="text-violet-400/60" />
                    <span className="text-[12px] font-medium" style={B}>{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Top gradient line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] opacity-50"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.5), rgba(236,72,153,0.5), transparent)' }} />
            {/* Bottom gradient line */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent)' }} />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════
   ⑨ FOOTER
   ═══════════════════════════════════════════════════════════════ */
const Footer = () => (
  <footer className="bg-[#07070a] py-12 border-t border-white/[0.04]">
    <div className="max-w-[1400px] mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
          <Radar size={14} className="text-white" />
        </div>
        <span className="text-white font-bold text-sm" style={H}>FraudShield</span>
      </div>
      <div className="flex gap-6">
        {['Features', 'Pricing', 'Docs', 'Contact'].map(l => (
          <a key={l} href="#" className="text-slate-500 hover:text-white text-xs transition-colors" style={B}>{l}</a>
        ))}
      </div>
      <p className="text-slate-600 text-[11px]" style={B}>© {new Date().getFullYear()} FraudShield. All rights reserved.</p>
    </div>
  </footer>
);

/* ═══════════════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════════════ */
export default function LandingPage() {
  return (
    <div className="bg-[#07070a] min-h-screen text-white selection:bg-violet-500/30" style={B}>
      <Nav />
      <Hero />
      <TrustedBy />
      <BentoFeatures />
      <Process />
      <Showcase />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
