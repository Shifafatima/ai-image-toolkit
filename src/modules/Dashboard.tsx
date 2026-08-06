import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Zap, Cpu } from 'lucide-react';
import { MODULES } from '@/lib/modules';
import { GlassCard } from '@/components/ui/GlassCard';

const STATS = [
  { icon: ShieldCheck, label: 'Privacy', value: '100% on-device' },
  { icon: Zap, label: 'Speed', value: 'Instant, no upload' },
  { icon: Cpu, label: 'Engine', value: 'WebGPU + WASM' },
  { icon: Sparkles, label: 'Tools', value: `${MODULES.length} modules` },
];

export function Dashboard() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-8 overflow-hidden rounded-3xl border border-white/30 bg-gradient-to-br from-brand-600/90 via-brand-500/80 to-accent-500/80 p-8 text-white shadow-glow sm:p-10"
      >
        <div className="absolute -right-10 -top-10 h-48 w-48 animate-float rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-accent-400/20 blur-3xl" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Powered by in-browser AI
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            Your all-in-one image studio.
            <br />
            No uploads. No limits.
          </h1>
          <p className="mt-3 max-w-xl text-sm text-white/80 sm:text-base">
            A full creative suite that lives inside your browser. Cut out
            backgrounds, upscale, compress, convert and brand in seconds — no
            sign-ups, no servers, no waiting. Your photos never leave this tab.
          </p>
          <Link
            to="/tool/background-remover"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-700 shadow-lg transition hover:scale-[1.02] active:scale-95"
          >
            Start removing backgrounds <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.05} className="flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-600 dark:text-brand-300">
              <s.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">{s.label}</p>
              <p className="font-display text-sm font-bold text-slate-800 dark:text-slate-100">
                {s.value}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Tool grid */}
      <div className="mb-4 flex items-end justify-between">
        <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
          All tools
        </h2>
        <span className="text-sm text-slate-400">{MODULES.length} modules</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((m, i) => (
          <motion.div
            key={m.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Link to={`/tool/${m.slug}`}>
              <div className="glass group h-full p-5 transition hover:-translate-y-1 hover:shadow-glow">
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${m.gradient} text-white shadow-glow transition group-hover:scale-110`}
                >
                  <m.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {m.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {m.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 opacity-0 transition group-hover:opacity-100 dark:text-brand-300">
                  Open tool <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
